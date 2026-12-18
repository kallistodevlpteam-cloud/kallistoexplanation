/* ============================================================================
   KALLISTO STUDIO CRAFT INTERACTIVE ENGINE (v3)
   Clean, authentic interactive explanations — zero meta prompt/debug chrome
   ============================================================================ */
(function () {
  "use strict";

  const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const esc = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const visibleMap = new WeakMap();
  const visObserver =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              visibleMap.set(e.target, e.isIntersecting);
              if (e.isIntersecting && typeof e.target.__kcWake === "function") {
                e.target.__kcWake();
              }
            });
          },
          { threshold: 0.04 }
        )
      : null;

  function observeEl(el, wakeFn) {
    if (!el) return;
    el.__kcWake = wakeFn;
    if (visObserver) visObserver.observe(el);
    visibleMap.set(el, true);
  }

  function isElVisible(el) {
    if (!el || !el.isConnected) return false;
    const page = el.closest(".ed-page");
    if (page && (page.hidden || !page.classList.contains("active"))) return false;
    const panel = el.closest(".ed-tabpanel");
    if (panel && (panel.hidden || !panel.classList.contains("active"))) return false;
    if (visObserver && visibleMap.has(el) && !visibleMap.get(el)) return false;
    return true;
  }

  // ---------- Desktop-Recommended Mobile Notice ----------
  function initDesktopAdvisory() {
    const el = document.getElementById("kcDesktopAdvisory");
    const btn = document.getElementById("kcDesktopDismiss");
    if (!el) return;
    try {
      if (sessionStorage.getItem("kallisto_desktop_advisory_dismissed") === "1") {
        el.classList.add("is-dismissed");
      }
    } catch {}
    if (btn) {
      btn.addEventListener("click", () => {
        el.classList.add("is-dismissed");
        try { sessionStorage.setItem("kallisto_desktop_advisory_dismissed", "1"); } catch {}
      });
    }
  }

  // ==========================================================================
  // BUSINESS LINES: OBSIDIAN ECOSYSTEM NETWORK STAGE (No Meta Prompt Copy!)
  // ==========================================================================
  function initEcosystemStage(container) {
    if (!container || container.dataset.kcMounted) return;
    container.dataset.kcMounted = "1";

    const nodes = [
      { id: "basics", label: "Basics", unit: 0, icon: '<path d="M4 6h16M4 12h10M4 18h14"/>', desc: "Outsourced drafting, 3D modelling, rendering & BOQ marketplace for firms." },
      { id: "atlas", label: "Atlas", unit: 1, icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', desc: "Canonical business-record graph and permitted data lineage." },
      { id: "hive", label: "Hive", unit: 2, icon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>', desc: "Internal team structure, SOPs, role onboarding, and operating rhythm." },
      { id: "hub", label: "Hub", unit: 3, icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/>', desc: "Material supply catalogue, BOQ enquiries, supplier quotes & orders." },
      { id: "hands", label: "Hands", unit: 4, icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>', desc: "Verified workforce, crews, trade contractors & explicit engagement terms." },
      { id: "wheels", label: "Wheels", unit: 5, icon: '<rect x="1" y="6" width="14" height="10" rx="2"/><path d="M15 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>', desc: "Approved material transport coordination & delivery proof." },
      { id: "greens", label: "Greens", unit: 6, icon: '<path d="M12 22V12M12 12C12 7 7 4 3 4c0 5 3 8 9 8zM12 12c0-5 5-8 9-8 0 5-3 8-9 8z"/>', desc: "Landscape design, planting, outdoor works & seasonal nursery links." },
      { id: "meetz", label: "Meetz", unit: 7, icon: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/>', desc: "Local walk-in consultations, physical touchpoints & partner hand-off." },
      { id: "build", label: "Build", unit: 8, icon: '<path d="M3 21h18M5 21V8l7-5 7 5v13"/>', desc: "Optional managed construction-delivery route under a separate contract." },
      { id: "clients", label: "Clients", unit: -1, icon: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>', desc: "Homeowners, clinics, offices & developers describing real space needs." },
      { id: "ondc", label: "ONDC", unit: 3, icon: '<path d="M6 12h12M12 6l6 6-6 6"/>', desc: "Open network interoperability for eligible supplier catalogues & orders." },
      { id: "banks", label: "Banks", unit: -1, icon: '<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 18h20M12 3l9 5H3l9-5z"/>', desc: "Partner banks & HFCs handling eligibility, sanction, and disbursal." },
      { id: "odin", label: "ODIN", unit: 1, icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3"/>', desc: "Structured brief assistant & research draft engine — always human-approved." },
      { id: "spatial", label: "Spatial", unit: 0, icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>', desc: "Measured 2D/3D authoring with object-linked quantities and revisions." },
      { id: "firms", label: "Firms", unit: 0, icon: '<rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="9" width="7" height="12" rx="1"/>', desc: "Independent studios & contractors operating in Business Operations." },
      { id: "bucket", label: "Bucket", unit: 0, icon: '<path d="M5 7h14l-1.5 12h-11L5 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>', desc: "Visual references saved by clients so briefs start from concrete intent." },
      { id: "records", label: "Records", unit: 1, icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>', desc: "Explicit owners on requests, proposals, decisions & payment references." },
      { id: "support", label: "Support", unit: 2, icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', desc: "Controlled escalation & audit boundaries across all external parties." },
      { id: "pilot", label: "Pilots", unit: 8, icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>', desc: "Every wing expands only after proving unit economics & real closure." },
      { id: "ledger", label: "Fees", unit: 1, icon: '<line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', desc: "Only contractual Kallisto fees count as revenue — never project value." }
    ];

    const slots = [];
    for (let r = 1; r <= 3; r++) {
      for (let c = 1; c <= 7; c++) {
        if (r === 2 && c === 4) continue;
        slots.push([c, r]);
      }
    }

    container.innerHTML = `
      <div class="kc-caustic-stage" id="kcCausticStage">
        <canvas class="kc-caustic-canvas" aria-hidden="true"></canvas>
        <div class="kc-caustic-topbar">
          <span>Kallisto Ecosystem Architecture</span>
          <span>9 Operating Wings · Partner Boundaries</span>
        </div>
        <div class="kc-caustic-matrix-wrap">
          <div class="kc-caustic-grid">
            ${nodes
              .slice(0, slots.length)
              .map(
                (n, i) => `
              <button type="button" class="kc-c-tile${i === 0 ? " is-selected" : ""}" data-node="${n.id}" data-unit="${n.unit}" style="grid-column:${slots[i][0]};grid-row:${slots[i][1]};">
                <svg viewBox="0 0 24 24" aria-hidden="true">${n.icon}</svg>
                <span>${esc(n.label)}</span>
              </button>`
              )
              .join("")}
            <button type="button" class="kc-c-center" aria-label="Kallisto Core">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <g stroke="#0A0A0D" stroke-width="2.6" stroke-linecap="round">
                  <line x1="8" y1="12" x2="12" y2="8"/>
                  <line x1="7" y1="19" x2="19" y2="7"/>
                  <line x1="10" y1="24" x2="24" y2="10"/>
                  <line x1="17" y1="25" x2="25" y2="17"/>
                </g>
              </svg>
            </button>
          </div>
        </div>
        <div class="kc-caustic-lockup">
          <h2 id="kcCausticTitle">Nine operating wings.<br/>Zero blurred responsibility.</h2>
          <p id="kcCausticDesc">Select any business line above to inspect its exact operating scope, legal boundary, and expansion gate below.</p>
        </div>
      </div>
    `;

    const stage = container.querySelector("#kcCausticStage");
    const canvas = stage.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const tiles = [...stage.querySelectorAll(".kc-c-tile")];
    const centerBtn = stage.querySelector(".kc-c-center");
    const titleEl = stage.querySelector("#kcCausticTitle");
    const descEl = stage.querySelector("#kcCausticDesc");

    let waves = [];
    let rafId = 0;
    let lastAuto = 0;
    let dpr = 1;
    let cw = 0;
    let ch = 0;
    let cx = 0;
    let cy = 0;
    let tileCenters = [];

    function measure() {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cRect = centerBtn.getBoundingClientRect();
      cx = cRect.left - rect.left + cRect.width / 2;
      cy = cRect.top - rect.top + cRect.height / 2;
      tileCenters = tiles.map((el) => {
        const tr = el.getBoundingClientRect();
        return { el, dist: Math.hypot(tr.left - rect.left + tr.width / 2 - cx, tr.top - rect.top + tr.height / 2 - cy) };
      });
    }

    function fireWave(now) {
      if (REDUCED_MOTION) return;
      waves.push({ start: now || performance.now(), duration: 2600 });
      if (waves.length > 3) waves.shift();
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function cubicOut(t) { return 1 - Math.pow(1 - clamp(t, 0, 1), 3.6); }

    function tick(now) {
      rafId = 0;
      if (!isElVisible(stage)) return;
      if (!cw) measure();

      if (now - lastAuto > 5200 && !REDUCED_MOTION) {
        lastAuto = now;
        waves.push({ start: now, duration: 2600 });
      }

      ctx.clearRect(0, 0, cw, ch);
      const restGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 240);
      restGrad.addColorStop(0, "rgba(255,255,255,0.07)");
      restGrad.addColorStop(0.55, "rgba(210,220,245,0.02)");
      restGrad.addColorStop(1, "rgba(5,5,6,0)");
      ctx.fillStyle = restGrad;
      ctx.fillRect(0, 0, cw, ch);

      const activeWaves = [];
      const tileBoost = new Float32Array(tileCenters.length);

      for (let i = 0; i < waves.length; i++) {
        const w = waves[i];
        const raw = (now - w.start) / w.duration;
        if (raw >= 1) continue;
        activeWaves.push(w);
        const p = cubicOut(raw);
        const radius = lerp(28, 420, p);
        const alpha = (1 - p) * (1 - p * 0.35) * 0.52;

        ctx.beginPath();
        const steps = 84;
        for (let s = 0; s <= steps; s++) {
          const ang = (s / steps) * Math.PI * 2;
          const petal = Math.sin(ang * 6 + raw * 2.8) * (3.5 * (1 - p) + 1.2);
          const r = radius + petal;
          const px = cx + Math.cos(ang) * r;
          const py = cy + Math.sin(ang) * r;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(240, 244, 255, ${alpha})`;
        ctx.lineWidth = lerp(2.2, 0.7, p);
        ctx.stroke();

        for (let j = 0; j < tileCenters.length; j++) {
          const d = Math.abs(radius - tileCenters[j].dist);
          if (d < 54) {
            const f = Math.cos((d / 54) * (Math.PI / 2));
            const val = f * f * (1 - p * 0.4);
            if (val > tileBoost[j]) tileBoost[j] = val;
          }
        }
      }
      waves = activeWaves;
      for (let j = 0; j < tileCenters.length; j++) {
        tileCenters[j].el.style.setProperty("--intensity", tileBoost[j].toFixed(3));
      }
      if (!REDUCED_MOTION) rafId = requestAnimationFrame(tick);
    }

    tiles.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        tiles.forEach((t) => t.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        const node = nodes[idx];
        if (node) {
          titleEl.textContent = node.label;
          descEl.textContent = node.desc;
          if (node.unit >= 0 && typeof window.selectUnit === "function") {
            window.selectUnit(node.unit);
          }
        }
        fireWave(performance.now());
      });
    });

    centerBtn.addEventListener("click", () => {
      titleEl.innerHTML = "Nine operating wings.<br/>Zero blurred responsibility.";
      descEl.textContent = "Each wing carries a separate customer, operating method, and commercial boundary.";
      fireWave(performance.now());
    });

    window.addEventListener("resize", measure, { passive: true });
    observeEl(stage, () => {
      measure();
      lastAuto = performance.now() - 4400;
      if (!rafId && !REDUCED_MOTION) rafId = requestAnimationFrame(tick);
    });
    setTimeout(() => { measure(); fireWave(performance.now()); }, 120);
  }

  // ==========================================================================
  // BUSINESS LINES: GOVERNANCE ACCORDION WIRING
  // ==========================================================================
  function upgradeBusinessLines() {
    const page = document.getElementById("page-business-lines");
    if (!page) return;
    const single = page.querySelector(".ed-singlepanel");
    if (single && !single.querySelector("#kcCausticMount")) {
      const mount = document.createElement("div");
      mount.id = "kcCausticMount";
      single.insertBefore(mount, single.firstChild);
      initEcosystemStage(mount);
    }

    if (!window.__kcUnitWired) {
      window.__kcUnitWired = true;
      window.addEventListener("kallisto:unit", (e) => {
        wireWingAccordion(typeof e.detail === "number" ? e.detail : 0);
      });
    }

    const activeAcc = page.querySelector("[data-kc-accordion]");
    if (activeAcc) wireWingAccordion(Number(activeAcc.dataset.kcAccordion || 0));
  }

  function wireWingAccordion(wingIdx) {
    const stage = document.querySelector(`[data-kc-accordion="${wingIdx}"]`);
    if (!stage) return;
    const items = [...stage.querySelectorAll(".kc-ob-item")];
    const titleEl = stage.querySelector(".kc-ob-title");
    const countEl = stage.querySelector(".kc-ob-count");
    const fillEl = stage.querySelector(".kc-ob-bar-fill");
    const toastEl = stage.querySelector(".kc-ob-toast");
    const defaultTitle = titleEl.textContent;
    const wingName = defaultTitle.replace(" governance checklist", "");

    function swapTitle(nextText) {
      if (titleEl.textContent === nextText) return;
      titleEl.classList.add("is-blurring");
      setTimeout(() => {
        titleEl.textContent = nextText;
        titleEl.classList.remove("is-blurring");
      }, REDUCED_MOTION ? 10 : 180);
    }

    function syncProgress() {
      const doneCount = items.filter((it) => it.classList.contains("is-done")).length;
      const pct = clamp(Math.round((doneCount / items.length) * 100), 0, 100);
      fillEl.style.width = pct + "%";
      countEl.textContent = `${doneCount} of ${items.length} reviewed`;
      if (doneCount === items.length) {
        swapTitle(`${wingName} governance reviewed`);
        setTimeout(() => toastEl.classList.add("is-visible"), REDUCED_MOTION ? 10 : 120);
      } else {
        swapTitle(defaultTitle);
        toastEl.classList.remove("is-visible");
      }
    }

    items.forEach((item) => {
      item.querySelector(".kc-ob-trigger").addEventListener("click", () => {
        const wasOpen = item.classList.contains("is-open");
        items.forEach((other) => other.classList.remove("is-open"));
        if (!wasOpen) item.classList.add("is-open");
      });

      const cta = item.querySelector(".kc-ob-cta");
      if (cta) {
        cta.addEventListener("click", () => {
          const isGate = cta.dataset.action === "complete-gate";
          const nowDone = !item.classList.contains("is-done");
          item.classList.toggle("is-done", nowDone);
          if (isGate) {
            cta.textContent = nowDone ? "Expansion gate reviewed ✓" : "Review expansion gate ›";
          } else {
            cta.textContent = nowDone ? "Reviewed ✓" : "Mark reviewed ›";
          }
          syncProgress();
        });
      }
    });

    const nextBtn = toastEl.querySelector("[data-next-wing]");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nxt = Number(nextBtn.dataset.nextWing || 0);
        if (typeof window.selectUnit === "function") window.selectUnit(nxt);
      });
    }
  }

  // ==========================================================================
  // MARKET TAB 1: BOTTOM-UP TAM / SAM / SOM INTERACTIVE FUNNEL
  // ==========================================================================
  function initScopeFunnel(root) {
    const tiers = [...root.querySelectorAll(".kc-scope-tier")];
    const titleEl = root.querySelector("#kcTamTitle");
    const bodyEl = root.querySelector("#kcTamBody");
    const ruleEl = root.querySelector("#kcTamRule");
    if (!tiers.length) return;

    const info = {
      tam: {
        title: "TAM — Count every relevant space job",
        body: "Annual room redesigns, homes, dental clinics, offices, retail fit-outs, landscapes, maintenance, and construction-related service transactions Kallisto could logically support in the long run.",
        rule: "Never multiply raw construction spending by a take rate — count actual service transactions."
      },
      sam: {
        title: "SAM — Filter to what the product can actually serve",
        body: "Constrained to approved service categories, launch geographies, supported languages, onboarded provider capacity, operational support bandwidth, and live partner relationships.",
        rule: "Categories without verified provider supply stay outside SAM until onboarded."
      },
      som: {
        title: "SOM — What the team can realistically win and support",
        body: "Qualified requests the team can acquire, providers who actively respond, scoped proposals that convert, and completed fee-bearing engagements the company can support cleanly.",
        rule: "Kallisto revenue = completed fee-bearing engagements × net fee + active paid subscriptions."
      }
    };

    tiers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.tier;
        tiers.forEach((t) => t.classList.toggle("is-active", t === btn));
        const d = info[k];
        if (d) {
          titleEl.textContent = d.title;
          bodyEl.textContent = d.body;
          ruleEl.textContent = d.rule;
        }
      });
    });
  }

  // ==========================================================================
  // MARKET TAB 2: REVENUE ROUTER (Silent Safe-Triangle Intent — Zero Debug Chrome!)
  // ==========================================================================
  const REVENUE_LINES = [
    { id: "virtual-office", group: "saas", name: "Virtual Office", stage: "Recurring SaaS", pays: "Independent studios & service firms", event: "Paid subscription for professional workspace, enquiries, proposals, revisions & team admin.", notRev: "Never includes the client's project value.", check: "Price and willingness to pay require pilot testing." },
    { id: "atlas", group: "saas", name: "Atlas", stage: "Internal first", pays: "Internal ops first; permitted analytics later", event: "Supports company reporting and decision quality; external revenue only for a defined paid product.", notRev: "Never monetises personal user data.", check: "Define entity ownership, access tiers & data lineage." },
    { id: "hive", group: "saas", name: "Hive", stage: "Internal efficiency", pays: "Internal business function", event: "Lowers internal operating cost and prevents execution failures via SOPs & team coordination.", notRev: "No assumed external SaaS revenue.", check: "Measured by lower support minutes per engagement." },
    { id: "basics", group: "market", name: "Basics production", stage: "MVP marketplace", pays: "Service providers & firms buying production packages", event: "Agreed transaction fee or commission only where accepted terms specify payer and fee event.", notRev: "Buyer is not automatically the end client.", check: "Validate seller approval, two-sided negotiation & tax treatment." },
    { id: "hub", group: "market", name: "Hub material supply", stage: "Future pilot", pays: "Supplier-side or procurement fee on completed orders", event: "Earned when an approved material order closes with clear seller of record & return process.", notRev: "Never books supplier invoice GMV as Kallisto revenue.", check: "Pilot narrow category & supplier cohort first." },
    { id: "hands", group: "market", name: "Hands workforce", stage: "Future legal gate", pays: "Agreed workforce or trade-coordination fee", event: "Earned under an explicit engagement model naming employer, supervisor, wage payer & safety duties.", notRev: "Does not make workers Kallisto employees or payroll.", check: "Workforce and labour legal model must be approved." },
    { id: "wheels", group: "market", name: "Wheels transport", stage: "Future logistics", pays: "Coordination fee with approved logistics partner", event: "Earned once movement & delivery proof model is contracted and tested.", notRev: "Kallisto does not own fleet or carry fleet liability.", check: "Pilot one geography and load type with written terms." },
    { id: "greens-meetz", group: "expand", name: "Greens / Meetz", stage: "Planned expansion", pays: "Landscape or local consultation / branch-linked fee", event: "Earned where service catalogue, supplier ownership & local branch unit economics are proven.", notRev: "No operating branch network or employee franchisees assumed.", check: "Validate one owned/partner touchpoint before scaling." },
    { id: "build", group: "expand", name: "Build module", stage: "Optional contract", pays: "Project-delivery fee when customer chooses Build", event: "Explicitly contracted construction-delivery scope with named entity, insurance & warranties.", notRev: "Optional route — never defines parent company Kallisto.", check: "Confirm contracting entity, insurance & dispute ownership." },
    { id: "loans", group: "expand", name: "Housing & construction loans", stage: "Partner finance", pays: "Authorised partner intake / referral arrangement", event: "Organised intake and authorised hand-off to partner banks or Housing Finance Companies (HFCs).", notRev: "Never books loan principal; Kallisto is not the lender.", check: "Bank/HFC owns eligibility, disclosures, sanction & disbursal." }
  ];

  function initRevenueRouter(root) {
    const stage = root.querySelector(".kc-safetri-stage");
    const mainMenu = root.querySelector(".kc-st-menu");
    const subMenu = root.querySelector(".kc-st-submenu");
    const inspTitle = root.querySelector("#kcRevTitle");
    const inspStage = root.querySelector("#kcRevStage");
    const inspPays = root.querySelector("#kcRevPays");
    const inspEvent = root.querySelector("#kcRevEvent");
    const inspNot = root.querySelector("#kcRevNot");
    const inspCheck = root.querySelector("#kcRevCheck");
    const ledgerRows = [...root.querySelectorAll(".kc-ledger-row")];
    if (!stage || !mainMenu || !subMenu) return;

    let activeGroup = "market";
    let selectedId = "basics";
    let entryPt = null;
    let idleTimer = 0;

    function renderSubmenu(group) {
      activeGroup = group;
      mainMenu.querySelectorAll("[data-group]").forEach((b) => b.classList.toggle("is-active", b.dataset.group === group));
      const items = REVENUE_LINES.filter((r) => r.group === group);
      subMenu.classList.add("is-swapping");
      subMenu.innerHTML = items
        .map(
          (r) => `
        <button type="button" class="kc-st-item${r.id === selectedId ? " is-active" : ""}" data-rev-id="${r.id}">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4"/></svg>
          <span class="kc-st-text">${esc(r.name)}</span>
          <span class="kc-st-meta">${esc(r.stage.split(" ")[0])}</span>
        </button>`
        )
        .join("");
      requestAnimationFrame(() => subMenu.classList.remove("is-swapping"));
      subMenu.querySelectorAll("[data-rev-id]").forEach((btn) => {
        btn.addEventListener("click", () => selectRevenue(btn.dataset.revId));
      });
    }

    function selectRevenue(id) {
      const item = REVENUE_LINES.find((r) => r.id === id) || REVENUE_LINES[0];
      selectedId = item.id;
      if (item.group !== activeGroup) renderSubmenu(item.group);
      subMenu.querySelectorAll("[data-rev-id]").forEach((b) => b.classList.toggle("is-active", b.dataset.revId === id));
      ledgerRows.forEach((r) => r.classList.toggle("is-selected", r.dataset.revId === id));
      inspTitle.textContent = item.name;
      inspStage.textContent = item.stage;
      inspPays.textContent = item.pays;
      inspEvent.textContent = item.event;
      inspNot.textContent = item.notRev;
      inspCheck.textContent = item.check;
    }

    // Silent safe-triangle diagonal hover protection under the hood (zero debug chrome)
    const sign = (p1, p2, p3) => (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
    function inTri(pt, v1, v2, v3) {
      const d1 = sign(pt, v1, v2), d2 = sign(pt, v2, v3), d3 = sign(pt, v3, v1);
      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
    }

    mainMenu.querySelectorAll("[data-group]").forEach((btn) => {
      btn.addEventListener("pointerenter", (e) => {
        const grp = btn.dataset.group;
        if (grp === activeGroup) return;
        const sr = stage.getBoundingClientRect();
        const cur = { x: e.clientX - sr.left, y: e.clientY - sr.top };
        if (entryPt) {
          const r = subMenu.getBoundingClientRect();
          const tl = { x: r.left - sr.left, y: r.top - sr.top - 6 };
          const bl = { x: r.left - sr.left, y: r.bottom - sr.top + 6 };
          if (inTri(cur, entryPt, tl, bl)) {
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => { entryPt = null; renderSubmenu(grp); }, 240);
            return;
          }
        }
        entryPt = null;
        renderSubmenu(grp);
      });
      btn.addEventListener("pointermove", (e) => {
        if (btn.dataset.group !== activeGroup) return;
        const sr = stage.getBoundingClientRect();
        entryPt = { x: e.clientX - sr.left, y: e.clientY - sr.top };
      });
      btn.addEventListener("click", () => { entryPt = null; renderSubmenu(btn.dataset.group); });
    });

    subMenu.addEventListener("pointerenter", () => { clearTimeout(idleTimer); entryPt = null; });
    ledgerRows.forEach((row) => row.addEventListener("click", () => selectRevenue(row.dataset.revId)));

    renderSubmenu("market");
    selectRevenue("basics");
  }

  // ==========================================================================
  // MARKET TAB 3: PARALLEL VERIFICATION FLOW (ONDC & Housing Loans)
  // ==========================================================================
  function initAgentTree(root) {
    const pill = root.querySelector(".kc-tree-pill");
    const branches = [...root.querySelectorAll(".kc-branch")];
    const ansItems = [...root.querySelectorAll(".kc-tree-answer li")];
    const ansLabel = root.querySelector(".kc-tree-answer-label");
    const timeEl = root.querySelector("[data-tel='time']");
    const nodesEl = root.querySelector("[data-tel='nodes']");
    const checksEl = root.querySelector("[data-tel='checks']");
    if (!pill || !branches.length) return;

    let timers = [];
    let ticker = 0;
    let running = false;
    let startTs = 0;

    function clearAll() {
      timers.forEach(clearTimeout);
      timers = [];
      clearInterval(ticker);
      running = false;
    }

    function runSequence() {
      clearAll();
      running = true;
      startTs = performance.now();
      let doneBranches = 0, nodesCount = 0, checksCount = 0;
      pill.classList.remove("is-done");
      pill.textContent = "• 3 checking";
      ansLabel.textContent = "Verifying commercial boundaries…";

      const schedule = (ms, fn) => { timers.push(setTimeout(() => { if (running) fn(); }, REDUCED_MOTION ? 10 : ms)); };
      ticker = setInterval(() => {
        if (!running || !isElVisible(root)) return;
        const sec = ((performance.now() - startTs) / 1000).toFixed(1);
        timeEl.textContent = sec + "s";
        branches.forEach((b) => { if (!b.classList.contains("is-done")) b.querySelector(".kc-branch-time").textContent = sec + "s"; });
      }, 100);

      const b0 = branches[0].querySelectorAll(".kc-b-step");
      schedule(250, () => { b0[0].classList.add("is-shown"); nodesCount += 2; checksCount += 3; nodesEl.textContent = nodesCount; checksEl.textContent = checksCount; });
      schedule(1050, () => { b0[1].classList.add("is-shown"); nodesCount += 2; checksCount += 4; nodesEl.textContent = nodesCount; checksEl.textContent = checksCount; });
      schedule(2000, () => completeBranch(0, "2.0s"));

      const b1 = branches[1].querySelectorAll(".kc-b-step");
      schedule(420, () => { b1[0].classList.add("is-shown"); nodesCount += 3; checksCount += 2; nodesEl.textContent = nodesCount; checksEl.textContent = checksCount; });
      schedule(1300, () => { b1[1].classList.add("is-shown"); checksCount += 2; checksEl.textContent = checksCount; });
      schedule(2050, () => { b1[1].classList.remove("is-warn"); b1[1].classList.add("is-recovered"); b1[1].firstChild.textContent = "Retried via verified dealer node"; });
      schedule(2800, () => { b1[2].classList.add("is-shown"); nodesCount += 4; checksCount += 5; nodesEl.textContent = nodesCount; checksEl.textContent = checksCount; });
      schedule(3500, () => completeBranch(1, "3.5s"));

      const b2 = branches[2].querySelectorAll(".kc-b-step");
      schedule(580, () => { b2[0].classList.add("is-shown"); nodesCount += 2; checksCount += 3; nodesEl.textContent = nodesCount; checksEl.textContent = checksCount; });
      schedule(1650, () => { b2[1].classList.add("is-shown"); nodesCount += 2; checksCount += 3; nodesEl.textContent = nodesCount; checksEl.textContent = checksCount; });
      schedule(2700, () => completeBranch(2, "2.7s"));

      function completeBranch(idx, finalTime) {
        const b = branches[idx];
        b.classList.add("is-done", "is-collapsed");
        b.querySelector(".kc-branch-dot").textContent = "✓";
        b.querySelector(".kc-branch-time").textContent = finalTime;
        doneBranches++;
        const rem = branches.length - doneBranches;
        if (rem > 0) {
          pill.textContent = `• ${rem} checking`;
        } else {
          ansLabel.textContent = "Verified commercial route:";
          schedule(240, () => ansItems[0] && ansItems[0].classList.add("is-shown"));
          schedule(500, () => ansItems[1] && ansItems[1].classList.add("is-shown"));
          schedule(760, () => {
            if (ansItems[2]) ansItems[2].classList.add("is-shown");
            pill.classList.add("is-done");
            pill.textContent = "✓ Verified";
            clearInterval(ticker);
            running = false;
          });
        }
      }
    }

    branches.forEach((b) => {
      b.querySelector(".kc-branch-head").addEventListener("click", () => b.classList.toggle("is-collapsed"));
    });

    observeEl(root, () => {
      if (!root.dataset.kcStarted) {
        root.dataset.kcStarted = "1";
        runSequence();
      }
    });
  }

  // ==========================================================================
  // MARKET TAB 4: PROOF LEDGER (Silent FLIP Grouping) & EXPANSION SEAL
  // ==========================================================================
  const PROOF_SIGNALS = [
    { id: "m1", title: "Qualified requests", area: "Demand quality", bucket: "Needs pilot baseline", preview: "Requests with service type, location, need, timing & scope detail — not website clicks.", formula: "Complete structured briefs / total submitted requests.", owner: "Product & Demand", notes: ["Baseline required before scaling paid acquisition.", "Filter out vague enquiries lacking location or space type."] },
    { id: "m2", title: "Request-to-shortlist time", area: "Customer value", bucket: "Needs pilot baseline", preview: "Elapsed time from complete client request to a relevant, client-ready shortlist.", formula: "Median hours from verified request to shortlist delivery.", owner: "Operations", notes: ["Tracks how fast ODIN + category filters turn intent into real matches."] },
    { id: "m3", title: "Provider response rate", area: "Supply response", bucket: "Needs pilot baseline", preview: "Share of routed enquiries receiving a real provider response in the agreed window.", formula: "Responded enquiries / total routed enquiries.", owner: "Supply & Partner Ops", notes: ["Low response rate means enquiries are unqualified or supply profiles are stale."] },
    { id: "m4", title: "Proposal acceptance", area: "Commercial conversion", bucket: "Active commercial check", preview: "Accepted proposals divided by proposals issued, tracked by category and price band.", formula: "Signed/accepted proposals ÷ proposals issued.", owner: "Commercial", notes: ["Primary signal that shortlisted professionals match client expectations."] },
    { id: "m5", title: "Time to first value", area: "Activation", bucket: "Active commercial check", preview: "Time from provider onboarding to first qualified enquiry or accepted job.", formula: "Median days from profile approval to first accepted engagement.", owner: "Provider Onboarding", notes: ["Keeps independent architects and contractors engaged after onboarding."] },
    { id: "m6", title: "Contribution per transaction", area: "Economics", bucket: "Active commercial check", preview: "Kallisto actual net fee less direct fulfilment, support, and payment costs.", formula: "Net Kallisto fee − (support + payment + direct fulfilment).", owner: "Finance", notes: ["Project GMV, supplier invoices, and bank loans are excluded from revenue."] },
    { id: "m7", title: "Repeat use and referrals", area: "Retention", bucket: "Scale gate", preview: "Clients and providers who return for a second service or refer another customer.", formula: "Repeat or referred closed engagements ÷ completed cohort.", owner: "Growth", notes: ["Required before opening new geographies or paid expansion."] },
    { id: "m8", title: "Issue and rework rate", area: "Quality", bucket: "Scale gate", preview: "Complaints, scope mismatch, refund, delay, and rework per completed engagement.", formula: "Escalated defects ÷ completed engagements.", owner: "Quality & Support", notes: ["Ensures growth never masks broken scope clarity."] },
    { id: "m9", title: "Support minutes & acquisition cost", area: "Operations", bucket: "Scale gate", preview: "Internal staff minutes per engagement paired with cost per qualified user by channel.", formula: "Manual ops minutes / engagement + CAC per qualified user.", owner: "Operations & Finance", notes: ["Confirms software is reducing manual coordination over time."] }
  ];

  function initPriorityInbox(root) {
    const listWrap = root.querySelector(".kc-inb-list");
    const detailWrap = root.querySelector(".kc-inb-detail");
    const groupBtn = root.querySelector(".kc-inb-group-btn");
    const dropdown = root.querySelector(".kc-inb-dropdown");
    const navBtns = [...root.querySelectorAll(".kc-inb-nav")];
    if (!listWrap || !groupBtn) return;

    let groupBy = "area", filterTab = "active", activeId = null;
    const cleared = new Set();

    function renderList(animateFlip) {
      const prevRects = new Map();
      if (animateFlip && !REDUCED_MOTION) {
        listWrap.querySelectorAll(".kc-inb-row").forEach((el) => prevRects.set(el.dataset.sigId, el.getBoundingClientRect()));
      }
      const items = PROOF_SIGNALS.filter((s) => (filterTab === "cleared" ? cleared.has(s.id) : !cleared.has(s.id)));
      let html = "";
      if (groupBy === "priority") {
        ["Needs pilot baseline", "Active commercial check", "Scale gate"].forEach((b) => {
          const sub = items.filter((x) => x.bucket === b);
          if (!sub.length) return;
          html += `<div class="kc-inb-bucket">${esc(b)} (${sub.length})</div>` + sub.map(rowHtml).join("");
        });
      } else {
        html = items.map(rowHtml).join("");
      }
      if (!items.length) html = `<div style="padding:28px;text-align:center;font-size:13px;color:var(--ed-muted)">All metrics reviewed in this view.</div>`;
      listWrap.innerHTML = html;

      if (animateFlip && !REDUCED_MOTION && prevRects.size) {
        listWrap.querySelectorAll(".kc-inb-row").forEach((el) => {
          const prev = prevRects.get(el.dataset.sigId);
          if (!prev) return;
          const dy = prev.top - el.getBoundingClientRect().top;
          if (Math.abs(dy) > 1 && typeof el.animate === "function") {
            el.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
          }
        });
      }
      listWrap.querySelectorAll(".kc-inb-row").forEach((row) => row.addEventListener("click", () => openDetail(row.dataset.sigId)));
    }

    const rowHtml = (s) => `
      <div class="kc-inb-row${cleared.has(s.id) ? " is-cleared" : ""}" data-sig-id="${s.id}">
        <span class="kc-inb-unread"></span>
        <div class="kc-inb-row-copy"><b>${esc(s.title)}</b><span>${esc(s.preview)}</span></div>
        <span class="kc-inb-tag">${esc(s.area)}</span>
      </div>`;

    function openDetail(id) {
      const s = PROOF_SIGNALS.find((x) => x.id === id);
      if (!s) return;
      activeId = id;
      listWrap.hidden = true;
      detailWrap.hidden = false;
      detailWrap.innerHTML = `
        <div class="kc-inb-detail-top">
          <button type="button" class="kc-inb-back">← All proof metrics</button>
          <button type="button" class="kc-inb-clear-btn">${cleared.has(id) ? "Restore" : "✓ Mark reviewed"}</button>
        </div>
        <div>
          <h4 style="margin:0 0 4px;font-size:17px">${esc(s.title)}</h4>
          <div style="font-size:12.5px;color:var(--ed-muted)">${esc(s.area)} · Owner: ${esc(s.owner)} · ${esc(s.bucket)}</div>
        </div>
        <div class="kc-inb-notes">
          <div class="kc-inb-msg"><strong>What it proves</strong>${esc(s.preview)}</div>
          <div class="kc-inb-msg"><strong>Measurement formula</strong>${esc(s.formula)}</div>
          ${s.notes.map((n) => `<div class="kc-inb-msg"><strong>Pilot note</strong>${esc(n)}</div>`).join("")}
        </div>
        <div class="kc-inb-composer">
          <input type="text" placeholder="Add a pilot observation or target threshold…" aria-label="Add pilot note"/>
          <button type="button">Add note</button>
        </div>`;
      detailWrap.querySelector(".kc-inb-back").addEventListener("click", () => { activeId = null; detailWrap.hidden = true; listWrap.hidden = false; renderList(false); });
      detailWrap.querySelector(".kc-inb-clear-btn").addEventListener("click", () => { if (cleared.has(id)) cleared.delete(id); else cleared.add(id); activeId = null; detailWrap.hidden = true; listWrap.hidden = false; renderList(true); });
      const inp = detailWrap.querySelector("input");
      const post = () => { const t = (inp.value || "").trim(); if (!t) return; s.notes.push(t); openDetail(id); };
      detailWrap.querySelector(".kc-inb-composer button").addEventListener("click", post);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); post(); } });
    }

    groupBtn.addEventListener("click", (e) => { e.stopPropagation(); dropdown.hidden = !dropdown.hidden; });
    dropdown.querySelectorAll("[data-group-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        groupBy = btn.dataset.groupMode;
        groupBtn.textContent = groupBy === "priority" ? "Group by: Priority Stage" : "Group by: Metric Area";
        dropdown.hidden = true;
        if (activeId) { activeId = null; detailWrap.hidden = true; listWrap.hidden = false; }
        renderList(true);
      });
    });
    document.addEventListener("click", () => { dropdown.hidden = true; });
    navBtns.forEach((b) => {
      b.addEventListener("click", () => {
        navBtns.forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        const mode = b.dataset.inbFilter;
        if (mode === "priority") { filterTab = "active"; groupBy = "priority"; groupBtn.textContent = "Group by: Priority Stage"; }
        else filterTab = mode;
        activeId = null; detailWrap.hidden = true; listWrap.hidden = false;
        renderList(true);
      });
    });
    renderList(false);
  }

  function initProSeal(root) {
    const card = root.querySelector(".kc-proseal-card");
    if (!card) return;
    observeEl(card, () => card.classList.add("is-played"));
  }

  // ==========================================================================
  // MARKET & BUSINESS COMPLETE UPGRADE (All 4 Tabs — Zero Gimmicks!)
  // ==========================================================================
  function upgradeMarketPage() {
    const page = document.getElementById("page-market");
    if (!page || page.dataset.kcUpgraded) return;
    page.dataset.kcUpgraded = "1";

    // TAB 1: WHY NOW & INDIA DATA
    const tab1 = page.querySelector('[data-tabpanel="market:evidence"]');
    if (tab1) {
      tab1.innerHTML = `
        <div class="kc-block">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">India Construction Evidence · MoSPI / NSO &amp; PMAY-U</span>
              <h2>Measurable built-environment demand — already in motion.</h2>
              <p>Official Indian statistics establish the scale of own-account household builds and small construction establishments, before even counting single-room redesigns, clinics, retail fit-outs, and ongoing maintenance.</p>
            </div>
          </div>
          <div class="kc-data-stage">
            <div class="kc-data-grid">
              <article class="kc-stat-card">
                <div class="kc-stat-top"><span class="kc-stat-idx">01</span><span class="kc-stat-tag">Own-Account Builds</span></div>
                <div>
                  <div class="kc-stat-val">98.54 lakh</div>
                  <div class="kc-stat-desc">Households undertaking own-account construction for own use during the 365-day NSO pilot period.</div>
                </div>
                <div class="kc-stat-bar-wrap">
                  <div class="kc-stat-bar"><span style="width:92%"></span></div>
                  <div class="kc-stat-foot"><span>MoSPI / NSO</span><span>Apr 2026</span></div>
                </div>
              </article>
              <article class="kc-stat-card">
                <div class="kc-stat-top"><span class="kc-stat-idx">02</span><span class="kc-stat-tag">Fragmented Supply</span></div>
                <div>
                  <div class="kc-stat-val">10.27 lakh</div>
                  <div class="kc-stat-desc">Unincorporated construction agencies operating across the sector; ~77% engage regular hired workers.</div>
                </div>
                <div class="kc-stat-bar-wrap">
                  <div class="kc-stat-bar"><span style="width:77%"></span></div>
                  <div class="kc-stat-foot"><span>~77% hired crew</span><span>NSO Survey</span></div>
                </div>
              </article>
              <article class="kc-stat-card">
                <div class="kc-stat-top"><span class="kc-stat-idx">03</span><span class="kc-stat-tag">Formal Housing</span></div>
                <div>
                  <div class="kc-stat-val">127.68 lakh</div>
                  <div class="kc-stat-desc">PMAY-U houses sanctioned — 121.03 lakh grounded and 99.07 lakh completed as of Dec 2026.</div>
                </div>
                <div class="kc-stat-bar-wrap">
                  <div class="kc-stat-bar"><span style="width:78%"></span></div>
                  <div class="kc-stat-foot"><span>99.07L completed</span><span>PMAY(U)</span></div>
                </div>
              </article>
              <article class="kc-stat-card">
                <div class="kc-stat-top"><span class="kc-stat-idx">04</span><span class="kc-stat-tag">Finance &amp; Growth</span></div>
                <div>
                  <div class="kc-stat-val">~23% · 7.4%</div>
                  <div class="kc-stat-desc">Only ~23% of rural own-account households used institutional funding · 7.4% H1 FY26 sector growth.</div>
                </div>
                <div class="kc-stat-bar-wrap">
                  <div class="kc-stat-bar"><span style="width:23%"></span></div>
                  <div class="kc-stat-foot"><span>77% informal finance</span><span>Econ Survey</span></div>
                </div>
              </article>
            </div>
            <div class="kc-ht-metrics-strip">
              <div class="kc-ht-mini"><b>4.3 workers / household</b><span>Average labourers engaged per household undertaking own-account construction (NSO pilot).</span></div>
              <div class="kc-ht-mini"><b>4.8 workers / agency</b><span>Average workers engaged per unincorporated construction establishment (NSO pilot).</span></div>
            </div>
          </div>

          <div class="kc-explain-strip">
            <div class="kc-explain-cell">
              <div class="kc-ec-head"><span class="kc-ec-dot" style="background:#12B76A"></span>What these numbers prove</div>
              <p>There is massive, recurring construction activity and a deep population of small independent establishments operating across India — even before counting single-room redesigns, dental clinics, office fit-outs, and repairs.</p>
            </div>
            <div class="kc-explain-cell">
              <div class="kc-ec-head"><span class="kc-ec-dot" style="background:#D97706"></span>What they do NOT prove</div>
              <p>They never prove that these households or agencies will automatically use Kallisto. Kallisto must earn proof through completed requests, accepted proposals, repeat use, and net fees earned on real services.</p>
            </div>
            <div class="kc-explain-cell">
              <div class="kc-ec-head"><span class="kc-ec-dot" style="background:#4F46E5"></span>In plain English</div>
              <p>Whether someone redesigns one bedroom, opens a dental clinic, or fits out a shop, they must coordinate separate designers, engineers, suppliers, and contractors. Kallisto organises that loop without having to build the space itself.</p>
            </div>
          </div>
        </div>

        <div class="kc-block" id="kcScopeRoot">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">Bottom-Up Market Sizing · TAM → SAM → SOM</span>
              <h2>Count only the jobs Kallisto can actually serve.</h2>
              <p>Select each layer to see how Kallisto filters total space demand down to obtainable fee-bearing engagements without inflating GMV.</p>
            </div>
          </div>
          <div class="kc-split">
            <div class="kc-scope-stage">
              <div class="kc-scope-tiers">
                <button type="button" class="kc-scope-tier is-active" data-tier="tam">
                  <div class="kc-st-tier-top"><b>TAM · Total Addressable</b><span>All relevant space work</span></div>
                  <p>Annual room, home, office, clinic, retail, landscape, maintenance, design &amp; construction service jobs.</p>
                  <div class="kc-scope-meter"><i style="width:100%"></i></div>
                </button>
                <button type="button" class="kc-scope-tier" data-tier="sam">
                  <div class="kc-st-tier-top"><b>SAM · Serviceable Market</b><span>Live categories &amp; supply</span></div>
                  <p>Filtered to approved categories, launch geographies, supported languages, and active verified providers.</p>
                  <div class="kc-scope-meter"><i style="width:62%"></i></div>
                </button>
                <button type="button" class="kc-scope-tier" data-tier="som">
                  <div class="kc-st-tier-top"><b>SOM · Obtainable Market</b><span>Completed net-fee jobs</span></div>
                  <p>Qualified requests acquired, responsive providers, accepted proposals, and closed fee-bearing engagements.</p>
                  <div class="kc-scope-meter"><i style="width:28%"></i></div>
                </button>
              </div>
            </div>
            <div class="kc-explain-panel">
              <div>
                <span class="kc-label" style="display:block;font-size:12px;color:var(--ed-muted);margin-bottom:6px">Disciplined bottom-up formula</span>
                <h3 id="kcTamTitle">TAM — Count every relevant space job</h3>
                <p id="kcTamBody" style="margin-top:10px">Annual room redesigns, homes, dental clinics, offices, retail fit-outs, landscapes, maintenance, and construction-related service transactions Kallisto could logically support in the long run.</p>
              </div>
              <div class="kc-kv-list">
                <div class="kc-kv-row"><span>Key rule</span><strong id="kcTamRule">Never multiply raw construction spending by a take rate — count actual service transactions.</strong></div>
                <div class="kc-kv-row"><span>Revenue math</span><strong>Completed fee-bearing engagements × net fee + active paid subscriptions + approved service fees.</strong></div>
                <div class="kc-kv-row"><span>Excluded GMV</span><strong>Customer project value, supplier invoices, and bank loan principal are kept strictly separate from Kallisto revenue.</strong></div>
              </div>
            </div>
          </div>
        </div>
      `;
      initScopeFunnel(tab1.querySelector("#kcScopeRoot"));
    }

    // TAB 2: 10 REVENUE LINES
    const tab2 = page.querySelector('[data-tabpanel="market:revenue"]');
    if (tab2) {
      tab2.innerHTML = `
        <div class="kc-block" id="kcRevenueRoot">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">10 Distinct Revenue Lines · Zero GMV Confusion</span>
              <h2>Different business lines. Different money events.</h2>
              <p>Select any category and revenue stream below to inspect who pays, which contractual event triggers revenue, and what is strictly excluded from Kallisto's books.</p>
            </div>
          </div>
          <div class="kc-split">
            <div class="kc-safetri-stage">
              <div class="kc-st-menus">
                <div class="kc-st-menu" role="menu">
                  <button type="button" class="kc-st-item" data-group="saas">
                    <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>
                    <span class="kc-st-text">Platform &amp; Internal</span>
                    <span class="kc-st-meta">3 ›</span>
                  </button>
                  <button type="button" class="kc-st-item is-active" data-group="market">
                    <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>
                    <span class="kc-st-text">Marketplace &amp; Supply</span>
                    <span class="kc-st-meta">4 ›</span>
                  </button>
                  <button type="button" class="kc-st-item" data-group="expand">
                    <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/></svg>
                    <span class="kc-st-text">Expansion &amp; Finance</span>
                    <span class="kc-st-meta">3 ›</span>
                  </button>
                </div>
                <div class="kc-st-submenu" role="menu"></div>
              </div>
            </div>

            <div class="kc-explain-panel">
              <div>
                <span class="kc-status-tag" id="kcRevStage" style="margin-bottom:10px">MVP marketplace</span>
                <h3 id="kcRevTitle">Basics production</h3>
              </div>
              <div class="kc-kv-list">
                <div class="kc-kv-row"><span>Who pays</span><strong id="kcRevPays"></strong></div>
                <div class="kc-kv-row"><span>Money event</span><strong id="kcRevEvent"></strong></div>
                <div class="kc-kv-row"><span>Excluded GMV</span><strong id="kcRevNot"></strong></div>
                <div class="kc-kv-row"><span>Validation gate</span><strong id="kcRevCheck"></strong></div>
              </div>
            </div>
          </div>

          <div class="kc-ledger-grid">
            ${REVENUE_LINES.map(
              (r, i) => `
              <article class="kc-ledger-row${r.id === "basics" ? " is-selected" : ""}" data-rev-id="${r.id}">
                <div class="kc-ledger-top">
                  <h4>${String(i + 1).padStart(2, "0")} · ${esc(r.name)}</h4>
                  <span>${esc(r.stage)}</span>
                </div>
                <p>${esc(r.event)}</p>
                <div class="kc-ledger-note">${esc(r.notRev)} ${esc(r.check)}</div>
              </article>`
            ).join("")}
          </div>
        </div>
      `;
      initRevenueRouter(tab2.querySelector("#kcRevenueRoot"));
    }

    // TAB 3: ONDC & HOUSING LOANS
    const tab3 = page.querySelector('[data-tabpanel="market:ondc-finance"]');
    if (tab3) {
      tab3.innerHTML = `
        <div class="kc-block" id="kcOndcRoot">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">ONDC Open Commerce &amp; Partner Housing Finance</span>
              <h2>Connect to external networks without confusing who is liable.</h2>
              <p>See how a space procurement and financing request passes through three separate checks — ONDC role ownership, verified dealer stock, and regulated lender hand-off. Click any step to inspect its underlying checks.</p>
            </div>
          </div>
          <div class="kc-split">
            <div class="kc-tree-stage">
              <div class="kc-tree-card">
                <div class="kc-tree-head">
                  <div class="kc-tree-head-left">
                    <span class="kc-tree-appicon"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
                    <div><b>Boundary verification flow</b><span>ONDC commerce + Partner bank hand-off</span></div>
                  </div>
                  <span class="kc-tree-pill">• 3 checking</span>
                </div>
                <div class="kc-tree-body">
                  <div class="kc-tree-prompt"><span class="kc-tree-prompt-dot"></span><span>Clinic fit-out in Kochi — material supply + partner loan hand-off</span></div>
                  <div class="kc-tree-split-note">Three independent compliance &amp; supply checks</div>
                  <div class="kc-tree-branches">
                    <div class="kc-branch">
                      <button type="button" class="kc-branch-head">
                        <span class="kc-branch-dot">·</span>
                        <span class="kc-branch-title">Verify ONDC participant role</span>
                        <span class="kc-branch-time">0.0s</span>
                      </button>
                      <div class="kc-branch-takeaway">✓ Buyer NP &amp; Seller-of-Record contractually separated</div>
                      <div class="kc-branch-steps-wrap"><div class="kc-branch-steps">
                        <div class="kc-b-step"><span>Checking Buyer NP vs Marketplace Seller Node</span><span>ONDC</span></div>
                        <div class="kc-b-step"><span>Confirming return, refund &amp; support owner</span><span>Policy</span></div>
                      </div></div>
                    </div>
                    <div class="kc-branch">
                      <button type="button" class="kc-branch-head">
                        <span class="kc-branch-dot">·</span>
                        <span class="kc-branch-title">Validate supplier catalogue &amp; stock</span>
                        <span class="kc-branch-time">0.0s</span>
                      </button>
                      <div class="kc-branch-takeaway">✓ 3 verified dealers confirmed stock &amp; delivery window</div>
                      <div class="kc-branch-steps-wrap"><div class="kc-branch-steps">
                        <div class="kc-b-step"><span>Querying Hub pilot catalogue for BOQ items</span><span>Hub</span></div>
                        <div class="kc-b-step is-warn"><span>! Unconfirmed stock on node #2, retrying</span><span>Retry</span></div>
                        <div class="kc-b-step"><span>Verified prices locked by dealer of record</span><span>Quotes</span></div>
                      </div></div>
                    </div>
                    <div class="kc-branch">
                      <button type="button" class="kc-branch-head">
                        <span class="kc-branch-dot">·</span>
                        <span class="kc-branch-title">Check partner Bank / HFC hand-off gate</span>
                        <span class="kc-branch-time">0.0s</span>
                      </button>
                      <div class="kc-branch-takeaway">✓ Authorised intake ready; lender owns sanction &amp; disbursal</div>
                      <div class="kc-branch-steps-wrap"><div class="kc-branch-steps">
                        <div class="kc-b-step"><span>Confirming explicit customer consent &amp; disclosures</span><span>DPDP</span></div>
                        <div class="kc-b-step"><span>Verifying Kallisto makes zero approval promises</span><span>RBI/HFC</span></div>
                      </div></div>
                    </div>
                  </div>
                  <div class="kc-tree-answer">
                    <div class="kc-tree-answer-label">Verifying commercial boundaries…</div>
                    <ol>
                      <li><strong>ONDC is an interoperability layer:</strong> it never verifies suppliers or replaces Kallisto's support and fulfilment accountability.</li>
                      <li><strong>Hub never assumes unconfirmed stock:</strong> the contractual seller of record carries price, warranty, and fulfilment duties.</li>
                      <li><strong>Kallisto is not a lender:</strong> partner banks and HFCs assess eligibility, issue disclosures, and disburse funds directly.</li>
                    </ol>
                  </div>
                </div>
                <div class="kc-tree-foot">
                  <div class="kc-tree-telemetry">
                    <span>Elapsed <strong data-tel="time">0.0s</strong></span>
                    <span>Nodes <strong data-tel="nodes">0</strong></span>
                    <span>Checks <strong data-tel="checks">0</strong></span>
                  </div>
                </div>
              </div>
            </div>

            <div class="kc-explain-panel">
              <div>
                <span class="kc-label" style="display:block;font-size:12px;color:var(--ed-muted);margin-bottom:6px">Four ONDC roles &amp; Lender separation</span>
                <h3>Know exactly which node owns the sale.</h3>
                <p style="margin-top:8px">Start with a small supplier cohort and validate catalogue accuracy, search, ordering, cancellation, and support before scaling across the open network.</p>
              </div>
              <div class="kc-kv-list">
                <div class="kc-kv-row"><span>Buyer NP</span><strong>Helps buyers discover eligible catalogues, compare offers, and initiate checkout.</strong></div>
                <div class="kc-kv-row"><span>Seller NP</span><strong>Digitises independent sellers and catalogues, receives orders, and updates fulfilment.</strong></div>
                <div class="kc-kv-row"><span>Marketplace vs Inventory</span><strong>Marketplace nodes represent independent sellers; inventory nodes sell own stock and change seller-of-record liability.</strong></div>
                <div class="kc-kv-row"><span>Housing Loans</span><strong>Kallisto organises intake and authorised hand-off to partner Banks / HFCs — never sanctions, underwrites, or promises approval.</strong></div>
              </div>
            </div>
          </div>
        </div>
      `;
      initAgentTree(tab3.querySelector("#kcOndcRoot"));
    }

    // TAB 4: PROOF & LONG-TERM
    const tab4 = page.querySelector('[data-tabpanel="market:measure-longterm"]');
    if (tab4) {
      const scallopPath =
        "M50 4 C54 4 57 9 61 10 C65 11 70 8 74 11 C78 14 78 20 81 23 C84 26 90 26 92 31 C94 35 91 40 92 44 C93 48 97 52 96 57 C95 61 90 64 89 68 C88 72 91 77 88 81 C85 85 79 85 76 88 C73 91 73 96 68 97 C64 98 60 94 56 95 C52 96 48 99 44 97 C40 96 38 91 34 90 C30 89 25 92 21 89 C17 86 17 80 14 77 C11 74 6 73 5 68 C4 64 8 60 7 56 C6 52 3 48 5 43 C6 39 11 37 12 33 C13 29 10 24 13 20 C16 16 22 16 25 13 C28 10 29 5 34 4 C38 3 42 7 46 6 C48 5 49 4 50 4 Z";

      tab4.innerHTML = `
        <div class="kc-block" id="kcInboxRoot">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">Proof Metrics · Measure Completed Work, Not Attention</span>
              <h2>Nine operating metrics that separate real traction from vanity clicks.</h2>
              <p>Group by Priority Stage to inspect baseline, commercial conversion, and scale-gate requirements. Open any metric to view its formula or record a pilot observation.</p>
            </div>
          </div>
          <div class="kc-inbox-frame">
            <div class="kc-inbox-win">
              <aside class="kc-inb-rail">
                <div class="kc-inb-rail-title">Proof Queue</div>
                <button type="button" class="kc-inb-nav is-active" data-inb-filter="active"><span>Active metrics</span><span>9</span></button>
                <button type="button" class="kc-inb-nav" data-inb-filter="priority"><span>Priority stages</span><span>3</span></button>
                <button type="button" class="kc-inb-nav" data-inb-filter="cleared"><span>Reviewed</span><span>✓</span></button>
                <div class="kc-inb-rail-title" style="margin-top:10px">Evidence Principle</div>
                <div style="padding:4px 10px;font-size:12px;line-height:1.5;color:var(--ed-muted)">Website clicks prove interest. Only accepted proposals, closed work, and positive contribution prove a business.</div>
              </aside>
              <div class="kc-inb-main">
                <div class="kc-inb-header">
                  <h4>Kallisto Proof Ledger</h4>
                  <div class="kc-inb-controls">
                    <button type="button" class="kc-inb-group-btn">Group by: Metric Area</button>
                    <div class="kc-inb-dropdown" hidden>
                      <button type="button" data-group-mode="area"><span>Metric Area</span><span>9</span></button>
                      <button type="button" data-group-mode="priority"><span>Priority Stage</span><span>3</span></button>
                    </div>
                  </div>
                </div>
                <div class="kc-inb-list"></div>
                <div class="kc-inb-detail" hidden></div>
              </div>
            </div>
          </div>
        </div>

        <div class="kc-block" id="kcSealRoot">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">The 7-Step Evidence Ladder · From Interest to Viable Economics</span>
              <h2>Scale only after every rung is earned.</h2>
            </div>
          </div>
          <div class="kc-split">
            <div class="kc-explain-panel">
              <h3>Seven gates before expansion</h3>
              <div class="kc-kv-list">
                <div class="kc-kv-row"><span>01 · Interest</span><strong>A person asks for information — treated as top-of-funnel curiosity only.</strong></div>
                <div class="kc-kv-row"><span>02 · Qualified</span><strong>Real need, location, timing, and realistic scope or budget range recorded.</strong></div>
                <div class="kc-kv-row"><span>03 · Response</span><strong>A suitable independent professional agrees to review the brief.</strong></div>
                <div class="kc-kv-row"><span>04 · Intent</span><strong>A clear scoped proposal is issued and formally accepted by the client.</strong></div>
                <div class="kc-kv-row"><span>05 · Outcome</span><strong>Contracted work is delivered, evidenced, and cleanly closed out.</strong></div>
                <div class="kc-kv-row"><span>06 · Repeat</span><strong>Client or provider returns for a second service, refers, or pays again.</strong></div>
                <div class="kc-kv-row"><span>07 · Viable</span><strong>Kallisto's actual net fee exceeds direct acquisition, support, and payment cost.</strong></div>
              </div>
            </div>
            <div class="kc-proseal-stage">
              <div class="kc-proseal-card">
                <div class="kc-proseal-hero">
                  <svg class="kc-bokeh-seal" style="left:22px;top:24px;width:46px;opacity:.62;--dur:4.6s" viewBox="0 0 100 100"><path d="${scallopPath}" fill="#F5B6D2"/></svg>
                  <svg class="kc-bokeh-seal" style="left:52px;bottom:26px;width:28px;opacity:.7;--dur:5.4s" viewBox="0 0 100 100"><path d="${scallopPath}" fill="#93C5FD"/></svg>
                  <svg class="kc-bokeh-seal" style="right:42px;top:20px;width:42px;opacity:.55;filter:blur(2px);--dur:4.9s" viewBox="0 0 100 100"><path d="${scallopPath}" fill="#C4B5FD"/></svg>
                  <svg class="kc-bokeh-seal" style="right:-18px;bottom:14px;width:78px;opacity:.45;filter:blur(5px);--dur:6.1s" viewBox="0 0 100 100"><path d="${scallopPath}" fill="#E9B8F7"/></svg>
                  <div class="kc-seal-center">
                    <svg viewBox="0 0 100 100" width="96" height="96">
                      <defs>
                        <linearGradient id="kcSealGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#D8EEFF"/>
                          <stop offset="50%" stop-color="#F8D8EB"/>
                          <stop offset="100%" stop-color="#CFC6FF"/>
                        </linearGradient>
                      </defs>
                      <path d="${scallopPath}" fill="url(#kcSealGrad)" stroke="rgba(255,255,255,0.92)" stroke-width="2.5"/>
                    </svg>
                    <svg class="kc-seal-check" viewBox="0 0 40 40" width="40" height="40" style="position:absolute">
                      <path pathLength="1" d="M11 21 L17.5 27.5 L29.5 13.5" fill="none" stroke="#18224B" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div class="kc-proseal-body">
                  <h4>Expansion Readiness Standard</h4>
                  <p>New cities, categories, and business wings unlock only after completed engagements prove positive net contribution margin.</p>
                  <span class="kc-proseal-standard">7 of 7 evidence gates required</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="kc-block">
          <div class="kc-block-head">
            <div>
              <span class="kc-label">Long-Term Company Direction · Beyond Residential</span>
              <h2>From individual spaces to complex built environments.</h2>
              <p>Kallisto's commercial network and object-based spatial pipelines scale cleanly across six built-environment sectors without abandoning legal separation.</p>
            </div>
          </div>
          <div class="kc-sector-grid">
            <article class="kc-sector-card"><span>01</span><h4>Homes &amp; residential communities</h4><p>Room redesign, renovation, homes, villas, apartments, housing societies, common areas, maintenance, and future upgrades.</p></article>
            <article class="kc-sector-card"><span>02</span><h4>Professional &amp; commercial spaces</h4><p>Dental clinics, hospitals, offices, studios, restaurants, retail, hospitality, laboratories, and specialised fit-outs.</p></article>
            <article class="kc-sector-card"><span>03</span><h4>Industrial &amp; logistics assets</h4><p>Factories, warehouses, production floors, plants, cold storage, loading areas, utilities, equipment layouts, and safety zones.</p></article>
            <article class="kc-sector-card"><span>04</span><h4>Institutional &amp; campus environments</h4><p>Schools, universities, healthcare campuses, public estates, sports facilities, and multi-building operations.</p></article>
            <article class="kc-sector-card"><span>05</span><h4>Infrastructure &amp; public realm</h4><p>Transit spaces, utilities, roads, drainage, mobility, municipal assets, and renewal programmes via authorised agencies.</p></article>
            <article class="kc-sector-card"><span>06</span><h4>Urban renewal &amp; city rebuilding</h4><p>Area studies, parcel context, public-realm alternatives, climate resilience, phased redevelopment, and coordinated urban assets.</p></article>
          </div>
        </div>
      `;
      initPriorityInbox(tab4.querySelector("#kcInboxRoot"));
      initProSeal(tab4.querySelector("#kcSealRoot"));
    }
  }

  // ==========================================================================
  // ROADMAP ROLLOUT SCHEDULE
  // ==========================================================================
  function initRoadmapCalendar(container) {
    if (!container || container.dataset.kcMounted) return;
    container.dataset.kcMounted = "1";

    const sprints = [
      {
        label: "Phase 1 · Launch Wedge (Weeks 1–12)",
        cols: [
          { num: "W1–3", day: "FOUNDATION", today: false, items: [
            { title: "Canonical Identity & Auth Split", time: "Platform · Backend", tags: ["EN", "AU"], cta: "" },
            { title: "Architect Profile & Brand ID", time: "Onboarding · 25 studios", tags: ["AR", "ON"], cta: "Start Onboarding", tone: "blue" }
          ]},
          { num: "W4–6", day: "MATCH LOOP", today: true, items: [
            { title: "Client Brief + Bucket + ODIN", time: "Client App · MVP", tags: ["PD", "AI"], cta: "Live Brief Flow", tone: "blue" },
            { title: "Service Provider Capability Review", time: "40 verified pros", tags: ["OP", "QA"], cta: "" }
          ]},
          { num: "W7–9", day: "PROPOSALS", today: false, items: [
            { title: "Scoped Proposal & Decision Log", time: "Workspace · Revisions", tags: ["EN", "LG"], cta: "" },
            { title: "Basics Seller Onboarding", time: "Drafting & 3D teams", tags: ["BS", "SL"], cta: "Seller Gate", tone: "orange" }
          ]},
          { num: "W10–12", day: "PILOT PROOF", today: false, items: [
            { title: "First Paid Engagements Closed", time: "Kerala wedge cohort", tags: ["FN", "OP"], cta: "Audit Metrics", tone: "orange" },
            { title: "DPDP Consent & Audit Export", time: "Privacy · Governance", tags: ["LG", "SC"], cta: "" }
          ]}
        ]
      },
      {
        label: "Phase 2 · ONDC & Commerce Pilot (Weeks 13–24)",
        cols: [
          { num: "W13–15", day: "ONDC SPEC", today: false, items: [
            { title: "Buyer NP & Seller Node Terms", time: "Network · Legal", tags: ["ON", "LG"], cta: "Confirm Role", tone: "blue" },
            { title: "Supplier Catalogue Quality Check", time: "Hub narrow category", tags: ["HB", "QA"], cta: "" }
          ]},
          { num: "W16–18", day: "FINANCE", today: true, items: [
            { title: "Bank / HFC Authorised Hand-off", time: "Housing loan intake", tags: ["BK", "FN"], cta: "Partner Gate", tone: "orange" },
            { title: "Spatial 2BHK Quantities Link", time: "BOQ · Material refs", tags: ["SP", "EN"], cta: "" }
          ]},
          { num: "W19–21", day: "WORKBENCH", today: false, items: [
            { title: "Workbench v2 Dept Queues", time: "20 internal functions", tags: ["HV", "OP"], cta: "" },
            { title: "ODIN Approval-Gated Briefs", time: "Human sign-off rule", tags: ["AI", "AU"], cta: "Review Policy", tone: "blue" }
          ]},
          { num: "W22–24", day: "SCALE GATE", today: false, items: [
            { title: "Contribution Economics Audit", time: "Fee > Direct ops cost", tags: ["FN", "LD"], cta: "Scale Check", tone: "orange" },
            { title: "Multi-City Supply Readiness", time: "Repeat & referral rate", tags: ["GR", "OP"], cta: "" }
          ]}
        ]
      }
    ];

    const unscheduled = [
      { title: "Hands Workforce Legal Model Sign-off", time: "Phase 3 · Compliance", tags: ["HD", "LG"], cta: "Legal Gate", tone: "orange" },
      { title: "Wheels Logistics Pilot in One District", time: "Phase 3 · Transport", tags: ["WH", "OP"], cta: "Pilot Route", tone: "blue" },
      { title: "Meetz Owned Consultation Studio Test", time: "Phase 3 · Touchpoint", tags: ["MZ", "GR"], cta: "" }
    ];

    let sprintIdx = 0;

    container.innerHTML = `
      <div class="kc-block">
        <div class="kc-block-head">
          <div>
            <span class="kc-label">Rollout Schedule · Build, Onboard &amp; Finish</span>
            <h2>Sequence the build by real onboarding gates.</h2>
            <p>Review Phase 1 (Launch Wedge) and Phase 2 (ONDC &amp; Commerce) milestones alongside the Phase 3 backlog.</p>
          </div>
        </div>
        <div class="kc-cal-stage">
          <div class="kc-cal-shell">
            <aside class="kc-cal-rail">
              <div class="kc-cal-tabs">
                <button type="button" class="kc-cal-tab is-active" data-rail-tab="checklist">Phase Checklist</button>
                <button type="button" class="kc-cal-tab" data-rail-tab="unscheduled">Phase 3 Queue</button>
              </div>
              <div class="kc-cal-checklist-body">
                <div class="kc-cal-group-head"><span>Phase 1 Core</span><span>3</span></div>
                <button type="button" class="kc-cal-task is-checked"><span class="kc-cal-box">✓</span><span>Isolate Platform, Business &amp; Workbench auth</span></button>
                <button type="button" class="kc-cal-task is-checked"><span class="kc-cal-box">✓</span><span>Onboard first 25 architects &amp; designers</span></button>
                <button type="button" class="kc-cal-task"><span class="kc-cal-box"></span><span>Validate 10 Basics seller production packages</span></button>
                <div class="kc-cal-group-head" style="margin-top:12px"><span>Phase 2 Pilot</span><span>2</span></div>
                <button type="button" class="kc-cal-task"><span class="kc-cal-box"></span><span>Sign ONDC Buyer/Seller node boundary</span></button>
                <button type="button" class="kc-cal-task"><span class="kc-cal-box"></span><span>Confirm Bank / HFC intake disclosure flow</span></button>
              </div>
              <div class="kc-cal-unsched-body" hidden>
                <div class="kc-cal-group-head"><span>Add to active sprint</span><span>+</span></div>
                ${unscheduled.map((u, idx) => `<button type="button" class="kc-cal-task" data-add-idx="${idx}"><span class="kc-cal-box">+</span><span>${esc(u.title)}</span></button>`).join("")}
              </div>
            </aside>
            <div class="kc-cal-main">
              <div class="kc-cal-topbar">
                <h4 id="kcCalHeading"></h4>
                <div class="kc-cal-nav">
                  <button type="button" id="kcCalPrev">‹ Phase 1</button>
                  <button type="button" id="kcCalNext" class="is-dark">Phase 2 ›</button>
                </div>
              </div>
              <div class="kc-cal-grid" id="kcCalGrid"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const heading = container.querySelector("#kcCalHeading");
    const grid = container.querySelector("#kcCalGrid");
    const prevBtn = container.querySelector("#kcCalPrev");
    const nextBtn = container.querySelector("#kcCalNext");
    const railTabs = [...container.querySelectorAll(".kc-cal-tab")];
    const checkBody = container.querySelector(".kc-cal-checklist-body");
    const unschedBody = container.querySelector(".kc-cal-unsched-body");

    function renderGrid() {
      const sp = sprints[sprintIdx];
      heading.textContent = sp.label;
      prevBtn.classList.toggle("is-dark", sprintIdx === 0);
      nextBtn.classList.toggle("is-dark", sprintIdx === 1);
      grid.innerHTML = sp.cols
        .map(
          (col) => `
        <div class="kc-cal-col${col.today ? " is-today" : ""}">
          <div class="kc-cal-col-head"><b>${esc(col.num)}</b><span>${esc(col.day)}</span></div>
          ${col.items
            .map(
              (ev) => `
            <article class="kc-cal-event">
              <b>${esc(ev.title)}</b>
              <small>${esc(ev.time)}</small>
              <div class="kc-cal-avatars">${ev.tags.map((t, ti) => `<i class="c${ti + 1}">${esc(t)}</i>`).join("")}</div>
              ${ev.cta ? `<span class="kc-cal-pill-cta${ev.tone === "orange" ? " is-orange" : ""}">${esc(ev.cta)}</span>` : ""}
            </article>`
            )
            .join("")}
        </div>`
        )
        .join("");
    }

    checkBody.querySelectorAll(".kc-cal-task").forEach((btn) => {
      btn.addEventListener("click", () => {
        const checked = btn.classList.toggle("is-checked");
        btn.querySelector(".kc-cal-box").textContent = checked ? "✓" : "";
      });
    });

    unschedBody.querySelectorAll("[data-add-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = unscheduled[Number(btn.dataset.addIdx)];
        if (!item || btn.dataset.scheduled) return;
        btn.dataset.scheduled = "1";
        btn.classList.add("is-checked");
        btn.querySelector(".kc-cal-box").textContent = "✓";
        sprints[sprintIdx].cols[3].items.push(item);
        renderGrid();
      });
    });

    railTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        railTabs.forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        const isCheck = tab.dataset.railTab === "checklist";
        checkBody.hidden = !isCheck;
        unschedBody.hidden = isCheck;
      });
    });

    prevBtn.addEventListener("click", () => { sprintIdx = 0; renderGrid(); });
    nextBtn.addEventListener("click", () => { sprintIdx = 1; renderGrid(); });
    renderGrid();
  }

  function upgradeRoadmapPage() {
    const tab = document.querySelector('[data-tabpanel="roadmap:phases"]');
    if (!tab || tab.querySelector("#kcRoadmapCalMount")) return;
    const mount = document.createElement("div");
    mount.id = "kcRoadmapCalMount";
    const firstChild = tab.querySelector(".kh-phase-board");
    if (firstChild && firstChild.nextSibling) tab.insertBefore(mount, firstChild.nextSibling);
    else tab.insertBefore(mount, tab.firstChild);
    initRoadmapCalendar(mount);
  }

  function wakeVisibleWidgets() {
    document.querySelectorAll("#kcCausticStage, #kcOndcRoot, .kc-proseal-card").forEach((el) => {
      if (isElVisible(el) && typeof el.__kcWake === "function") el.__kcWake();
    });
  }

  function boot() {
    initDesktopAdvisory();
    upgradeBusinessLines();
    upgradeMarketPage();
    upgradeRoadmapPage();
    wakeVisibleWidgets();

    window.addEventListener("hashchange", () => setTimeout(wakeVisibleWidgets, 60));
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-nav], [data-tab], .ed-subtab")) setTimeout(wakeVisibleWidgets, 60);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
