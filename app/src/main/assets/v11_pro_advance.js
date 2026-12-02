/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — PRO ADVANCE MODULE (v11_pro_advance.js)
   Zero-Edit Advance Features: CPSIA/REACH/EN14682 Inspector | Cooling Vault
   Monthly Progress Index & Report | Auto Advance Tasks
   ========================================================================== */
(function (global) {
  "use strict";

  const COMPLIANCE_PROFILES = {
    "CPSIA (Kids/US)": [
      "Lead content within safe limit verified",
      "Phthalates free / trim & print lab test checked",
      "Small parts / snap pull force & 1.0mm Fe MD verified"
    ],
    "REACH (EU Chemical)": [
      "SVHC / restricted azo dyes & heavy metals controlled",
      "Batch/lot traceability & test report reference logged",
      "Packaging & labeling compliant"
    ],
    "EN 14682 (Cord Safety)": [
      "Hood/neck area free of functional or decorative cords",
      "Waist/hem cord toggle & length limits verified",
      "Zero entanglement / snag hazard on floor"
    ]
  };

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureAdvanceState() {
    const s = ULOS.state;
    if (!s.proAdvance) {
      s.proAdvance = {
        complianceLogs: [],
        coolingItems: [],
        lastMonthlyReport: ""
      };
    }
    if (!Array.isArray(s.proAdvance.complianceLogs)) s.proAdvance.complianceLogs = [];
    if (!Array.isArray(s.proAdvance.coolingItems)) s.proAdvance.coolingItems = [];
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function computeMonthlyIndex() {
    const s = ULOS.state || {};
    const isl = s.islamic || {};
    const qms = s.qms || {};
    let pts = 0;

    pts += Math.min(25, (s.habits?.namaz || 0) * 5);
    pts += Math.min(15, Math.round(((isl.quranMin || 0) / 30) * 15));
    pts += Math.min(10, Math.round(((isl.hadisMin || 0) / 20) * 10));

    const qmsEvents = (qms.mdLogs?.length || 0) + (qms.needleLogs?.length || 0) +
      (qms.pullLogs?.length || 0) + (qms.tapes?.length || 0) + (qms.audits5S?.length || 0);
    pts += Math.min(25, qmsEvents * 5);

    const sav = (s.mastery?.familyGoals || []).reduce((a, g) => a + Number(g.saved || 0), 0);
    pts += Math.min(15, Math.round((sav / 10000) * 15));

    const wins = (s.mindset?.cookieJar || []).length;
    pts += Math.min(10, wins * 2);

    return Math.min(100, pts);
  }

  function renderComplianceHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosComplianceAdvCard")) return;
    ensureAdvanceState();

    let box = document.getElementById("ulosComplianceAdvCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosComplianceAdvCard";
      box.className = "card";
      box.style.borderColor = "var(--purple)";
      hub.appendChild(box);
    }

    const selEl = document.getElementById("advCompSel");
    const curKey = selEl ? selEl.value : Object.keys(COMPLIANCE_PROFILES)[0];
    const items = COMPLIANCE_PROFILES[curKey] || COMPLIANCE_PROFILES["CPSIA (Kids/US)"];
    const logs = ULOS.state.proAdvance.complianceLogs || [];

    box.innerHTML = `
      <div class="card-title">
        <span>📜 CPSIA / REACH / EN 14682 Inspector</span>
        <span class="pill">Logs: ${logs.length}</span>
      </div>
      <select id="advCompSel" onchange="ULOS_ADV.renderOnly()">
        ${Object.keys(COMPLIANCE_PROFILES).map(k => `<option value="${esc(k)}" ${k === curKey ? "selected" : ""}>${esc(k)}</option>`).join("")}
      </select>
      <div style="background:var(--card2);padding:8px;border-radius:8px;margin-bottom:8px;">
        ${items.map((txt, i) => `<div class="muted" style="margin-bottom:4px;">${i + 1}. ${esc(txt)}</div>`).join("")}
      </div>
      <div class="grid-2">
        <input id="advStyleRef" placeholder="Style / PO / Lot Ref" />
        <button class="btn btn-green btn-sm" onclick="ULOS_ADV.logCompliance()">Log Compliance Pass (+15 XP)</button>
      </div>
      <div class="muted" style="margin-top:6px;">
        ${logs.slice(0, 3).map(x => `• <strong>${esc(x.style)}</strong> [${esc(x.profile)}] — ${esc(x.date)}`).join("<br>") || "কোনো Compliance লগ নেই।"}
      </div>
    `;
  }

  function renderCoolingHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosCoolingVaultCard")) return;
    ensureAdvanceState();

    let box = document.getElementById("ulosCoolingVaultCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosCoolingVaultCard";
      box.className = "card";
      home.appendChild(box);
    }

    const items = ULOS.state.proAdvance.coolingItems || [];

    box.innerHTML = `
      <div class="card-title">
        <span>⏳ 48h Smart Cooling-Off Vault</span>
        <span class="pill">Held: ${items.length}</span>
      </div>
      <div class="grid-2">
        <input id="coolItemName" placeholder="Impulse Want (e.g. Gadget / Extra Buy)" />
        <input id="coolItemAmt" type="number" placeholder="Amount (৳)" />
      </div>
      <button class="btn btn-sec btn-full btn-sm" onclick="ULOS_ADV.addCoolingItem()">🔒 Lock in 48h Cooling Vault (+10 XP)</button>
      <div class="muted" style="margin-top:6px;">
        ${items.slice(0, 3).map(c => `• <strong>${esc(c.name)}</strong> (৳${esc(c.amount)}) — Release: ${esc(c.releaseDate)}`).join("<br>") || "অপ্রয়োজনীয় কেনাকাটা ৪৮ ঘণ্টা হোল্ড করে অযথা খরচ কমান।"}
      </div>
    `;
  }

  function renderMonthlyGoogleCard() {
    const gTab = document.getElementById("tab-google");
    if (!gTab || typingIn("ulosMonthlyIndexCard")) return;
    ensureAdvanceState();

    let box = document.getElementById("ulosMonthlyIndexCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMonthlyIndexCard";
      box.className = "card";
      box.style.borderColor = "var(--amber)";
      gTab.appendChild(box);
    }

    const idx = computeMonthlyIndex();

    box.innerHTML = `
      <div class="card-title">
        <span>📈 Monthly Growth & Habit Score</span>
        <span class="pill">${idx}/100</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">
        নামাজ, কুরআন/হাদিস, QMS/সেফটি অ্যাক্টিভিটি, সেভিংস ও Cookie Jar মিলিয়ে বর্তমান গ্রোথ স্কোর <strong>${idx}%</strong>।
      </div>
      <button class="btn btn-green btn-full btn-sm" onclick="ULOS_ADV.buildMonthlyReport()">📋 Generate & Copy Monthly Progress Report</button>
      ${ULOS.state.proAdvance.lastMonthlyReport ? `
        <div style="background:var(--card2);padding:8px;border-radius:8px;font-size:12px;white-space:pre-wrap;margin-top:8px;">${esc(ULOS.state.proAdvance.lastMonthlyReport)}</div>
      ` : ""}
    `;
  }

  function mountAdvance() {
    if (!global.ULOS || !ULOS.state) return;
    ensureAdvanceState();
    renderComplianceHubCard();
    renderCoolingHomeCard();
    renderMonthlyGoogleCard();
  }

  const ULOS_ADV = {
    renderOnly: renderComplianceHubCard,
    logCompliance() {
      ensureAdvanceState();
      const profile = document.getElementById("advCompSel")?.value || "CPSIA (Kids/US)";
      const style = (document.getElementById("advStyleRef")?.value || "").trim() || "Style-Ref";
      const date = new Date().toISOString().slice(0, 10);
      ULOS.state.proAdvance.complianceLogs.unshift({ profile, style, date });
      ULOS.addXP(15, "Compliance Check");
      const inp = document.getElementById("advStyleRef");
      if (inp) inp.value = "";
      mountAdvance();
    },
    addCoolingItem() {
      ensureAdvanceState();
      const name = (document.getElementById("coolItemName")?.value || "").trim();
      const amount = Number(document.getElementById("coolItemAmt")?.value || 0);
      if (!name || !amount) {
        return ULOS.bus.emit("toast", { title: "Cooling Vault", msg: "Item এবং Amount (৳) লিখুন।" });
      }
      const releaseDate = new Date(Date.now() + 48 * 3600 * 1000).toISOString().slice(0, 10);
      ULOS.state.proAdvance.coolingItems.unshift({ name, amount, releaseDate });
      ULOS.addXP(10, "Impulse Controlled");
      document.getElementById("coolItemName").value = "";
      document.getElementById("coolItemAmt").value = "";
      mountAdvance();
    },
    buildMonthlyReport() {
      ensureAdvanceState();
      const s = ULOS.state;
      const idx = computeMonthlyIndex();
      const sav = (s.mastery?.familyGoals || []).reduce((a, g) => a + Number(g.saved || 0), 0);
      const rep =
        `=== ULTIMATE LIFE OS V11.0 MONTHLY PROGRESS (${new Date().toLocaleDateString("en-GB")}) ===\n` +
        `• Growth & Habit Score: ${idx}/100 | Level: Lv.${s.rpg?.level || 1} | XP: ${s.rpg?.xp || 0}\n` +
        `• Deen: Salah ${s.habits?.namaz || 0}/5 | Quran ${s.islamic?.quranMin || 0}m | Hadis ${s.islamic?.hadisMin || 0}m\n` +
        `• QMS & Compliance: MD ${(s.qms?.mdLogs || []).length}, Needle ${(s.qms?.needleLogs || []).length}, Pull ${(s.qms?.pullLogs || []).length}, Compliance ${(s.proAdvance?.complianceLogs || []).length}\n` +
        `• Savings & Mindset: Future Fund ৳${sav} | Cookie Wins ${(s.mindset?.cookieJar || []).length}`;
      s.proAdvance.lastMonthlyReport = rep;
      ULOS.save();
      if (navigator.clipboard) navigator.clipboard.writeText(rep);
      mountAdvance();
      ULOS.bus.emit("toast", { title: "Monthly Report", msg: "মাসিক রিপোর্ট তৈরি ও কপি হয়েছে!" });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountAdvance);
    ULOS.bus.on("state:updated", mountAdvance);
  }
  setTimeout(mountAdvance, 900);

  global.ULOS_ADV = ULOS_ADV;
})(window);
