// Vercel Serverless Function: POST /api/kallisto-ai
// Keeps GROQ_API_KEY strictly server-side (configured via Vercel Environment Variables).
// Enforces same-origin protection, rate limiting, payload size caps, and safe error handling.

const rateBuckets = new Map();
const WINDOW_MS = 60_000;
const MAX_REQ_PER_MIN = 30;
const MAX_BODY_BYTES = 64_000;
const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

function setSecurityHeaders(res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
}

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) return fwd.split(",")[0].trim();
  return req.headers["x-real-ip"] || req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets.entries()) {
      if (now > v.reset) rateBuckets.delete(k);
    }
  }
  const bucket = rateBuckets.get(ip) || { count: 0, reset: now + WINDOW_MS };
  if (now > bucket.reset) {
    bucket.count = 0;
    bucket.reset = now + WINDOW_MS;
  }
  bucket.count += 1;
  rateBuckets.set(ip, bucket);
  return bucket.count > MAX_REQ_PER_MIN;
}

function isAllowedOrigin(req) {
  const origin = req.headers.origin;
  const referer = req.headers.referer;
  const host = (req.headers["x-forwarded-host"] || req.headers.host || "").toLowerCase();

  // Optional comma-separated allowlist for custom domains (e.g. "https://hub.kallisto.in")
  const extraAllowed = String(process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const checkUrl = (rawUrl) => {
    try {
      const u = new URL(rawUrl);
      const uHost = u.host.toLowerCase();
      const uOrigin = u.origin.toLowerCase();
      if (host && uHost === host) return true;
      if (u.hostname === "localhost" || u.hostname === "127.0.0.1") return true;
      if (extraAllowed.includes(uOrigin) || extraAllowed.includes(uHost)) return true;
      return false;
    } catch {
      return false;
    }
  };

  if (origin) return checkUrl(origin);
  if (referer) return checkUrl(referer);
  // Allow same-host direct server checks without Origin header
  return Boolean(host);
}

async function callGroq(messages) {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();
  if (!apiKey) {
    const err = new Error("AI assistant is not configured on this deployment.");
    err.status = 503;
    throw err;
  }

  let lastStatus = 502;
  for (const model of MODELS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 16_000);
    try {
      const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.25,
          max_tokens: 700,
          messages,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await resp.json().catch(() => ({}));
      const rawContent = data?.choices?.[0]?.message?.content;
      if (resp.ok && rawContent) {
        const cleaned = rawContent.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
        return {
          answer: cleaned || rawContent.trim(),
          model,
          provider: "groq",
        };
      }
      lastStatus = resp.status >= 400 && resp.status < 600 ? resp.status : 502;
    } catch {
      clearTimeout(timer);
      lastStatus = 504;
    }
  }

  const err = new Error("Unable to reach AI service right now. Please try again shortly.");
  err.status = lastStatus === 429 ? 429 : 502;
  throw err;
}

module.exports = async function handler(req, res) {
  setSecurityHeaders(res);

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: "Cross-origin requests are not allowed." });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Please wait a minute and try again." });
  }

  try {
    let body = req.body;
    if (typeof body === "string") {
      if (body.length > MAX_BODY_BYTES) return res.status(413).json({ error: "Payload too large." });
      body = JSON.parse(body || "{}");
    } else if (!body || typeof body !== "object") {
      body = {};
    }

    const serializedSize = JSON.stringify(body).length;
    if (serializedSize > MAX_BODY_BYTES) {
      return res.status(413).json({ error: "Payload too large." });
    }

    const mode = body.mode === "spotlight" ? "spotlight" : "selection";
    const audience = String(body.audience || "General").replace(/[^\w\s&/-]/g, "").slice(0, 40) || "General";
    const query = String(body.question || body.query || "").trim().slice(0, 1200);
    const selectedText = String(body.selectedText || "").trim().slice(0, 2000);
    const contextChunks = Array.isArray(body.contextChunks) ? body.contextChunks.slice(0, 6) : [];

    if (!query) {
      return res.status(400).json({ error: "Please enter a question." });
    }

    const contextText = contextChunks
      .map(
        (c, idx) =>
          `[${idx + 1}] ${String(c?.page || "").slice(0, 60)} > ${String(c?.tab || "").slice(0, 60)} (${String(c?.title || "").slice(0, 90)}): ${String(c?.text || "").slice(0, 650)}`
      )
      .join("\n\n");

    const systemPrompt = [
      "You are Kallisto's internal company reference assistant.",
      `Audience lens: ${audience}. Tailor clarity and depth for this audience.`,
      "Rules:",
      "- Answer strictly from the provided Kallisto reference passages. Never invent numbers, partnerships, launches, or claims not in the context.",
      "- Keep answers sharp, practical, scannable, and human (short direct paragraph + at most 3-4 crisp bullets when helpful). No generic corporate fluff.",
      "- Clearly distinguish what Kallisto is (a multi-sided built-environment services, software & commerce network with 9 wings and 3 separated systems: Main Platform, Business Ops, Workbench) from what it is not (not automatically the architect, contractor, supplier, or lender; Build is optional).",
      "- If asked about Malayalam content or Kerala market context, always explain clearly in English so non-Malayali tech/investor teams understand fully.",
      "- When relevant, cite the chapter name from the context so the reader knows where to go deeper.",
    ].join("\n");

    const userParts = [];
    if (selectedText) userParts.push(`Highlighted passage:\n"""\n${selectedText}\n"""`);
    if (contextText) userParts.push(`Relevant Kallisto reference excerpts:\n${contextText}`);
    userParts.push(`${mode === "spotlight" ? "Spotlight search query" : "Question"}: ${query}`);

    const result = await callGroq([
      { role: "system", content: systemPrompt },
      { role: "user", content: userParts.join("\n\n") },
    ]);

    return res.status(200).json(result);
  } catch (err) {
    const status = err && Number.isInteger(err.status) ? err.status : 502;
    const message = status === 400 ? "Invalid request body." : (err?.message || "AI service unavailable.");
    return res.status(status).json({ error: message });
  }
};
