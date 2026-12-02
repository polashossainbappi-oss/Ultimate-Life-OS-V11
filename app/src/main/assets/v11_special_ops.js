/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — SPECIAL OPS & CAREER/WALLET MODULE
   File: app/src/main/assets/v11_special_ops.js
   Zero-Edit Special Module: Heat Seal/Trim Audit | QMS Career Prep
   BD Wallet/Bank Note Log | Family Milestone Log
   ========================================================================== */
(function (global) {
  "use strict";

  const CAREER_PREP_ITEMS = [
    { key: "cv_linkedin", label: "CV & LinkedIn updated with QMS, ISO 9001 & Safety metrics" },
    { key: "iso_2026_brief", label: "ISO 9001:2015 vs 2026 key clauses & risk-based audit notes ready" },
    { key: "capa_cases", label: "5-Why, Fishbone & 8D real floor case studies prepared" },
    { key: "eng_comm", label: "Daily English & audit presentation practice completed" }
  ];

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureSpecialState() {
    const s = ULOS.state;
    if (!s.specialOps) {
      s.specialOps = {
        trimAudits: [],
        walletNotes: [],
        milestones: [],
        careerPrep: {}
      };
    }
    if (!Array.isArray(s.specialOps.trimAudits)) s.specialOps.trimAudits = [];
    if (!Array.isArray(s.specialOps.walletNotes)) s.specialOps.walletNotes = [];
    if (!Array.isArray(s.specialOps.milestones)) s.specialOps.milestones = [];
    if (!s.specialOps.careerPrep || typeof s.specialOps.careerPrep !== "object") {
      s.specialOps.careerPrep = {};
    }
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function renderSpecialHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosSpecialHomeCard")) return;
    ensureSpecialState();

    let box = document.getElementById("ulosSpecialHomeCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosSpecialHomeCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      home.appendChild(box);
    }

    const sp = ULOS.state.specialOps;

    box.innerHTML = `
      <div class="card-title">
        <span>💳 BD Wallet Log & Family Milestones</span>
        <span class="pill">Wallet: ${sp.walletNotes.length} | Dates: ${sp.milestones.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🏦 NexusPay / bKash / Nagad / Rocket / Bank Note</div>
        <div class="grid-2">
          <select id="spWalletCh">
            <option value="NexusPay">NexusPay</option>
            <option value="bKash">bKash</option>
            <option value="Nagad">Nagad</option>
            <option value="Rocket">Rocket</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
          <input id="spWalletRef" placeholder="Ref / Purpose (No PIN/Pass)" />
        </div>
        <button class="btn btn-sm btn-green btn-full" onclick="ULOS_SPEC.addWalletNote()">Save Transaction Note (+10 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${sp.walletNotes.slice(0, 3).map(w => `• <strong>${esc(w.ch)}</strong>: ${esc(w.ref)} <span style="opacity:.7">(${esc(w.date)})</span>`).join("<br>") || "কোনো ওয়ালেট/ব্যাংক লেনদেন নোট নেই।"}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📅 Family Important Dates & Milestones</div>
        <div class="grid-2">
          <input id="spMileTitle" placeholder="Event / Date (e.g. Daughter / Family)" />
          <button class="btn btn-sm btn-purple" onclick="ULOS_SPEC.addMilestone()">+ Add Milestone</button>
        </div>
        <div class="muted" style="margin-top:6px;">
          ${sp.milestones.slice(0, 3).map(m => `• 📌 ${esc(m.title)} <span style="opacity:.7">(${esc(m.date)})</span>`).join("<br>") || "পরিবারের গুরুত্বপূর্ণ তারিখ বা মাইলস্টোন যুক্ত করুন।"}
        </div>
      </div>
    `;
  }

  function renderSpecialHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosSpecialHubCard")) return;
    ensureSpecialState();

    let box = document.getElementById("ulosSpecialHubCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosSpecialHubCard";
      box.className = "card";
      box.style.borderColor = "var(--purple)";
      hub.appendChild(box);
    }

    const sp = ULOS.state.specialOps;
    const donePrep = CAREER_PREP_ITEMS.filter(it => !!sp.careerPrep[it.key]).length;

    box.innerHTML = `
      <div class="card-title">
        <span>🔥 Heat Seal / Trim Audit & QMS Prep</span>
        <span class="pill">Prep: ${donePrep}/${CAREER_PREP_ITEMS.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🧷 Heat Seal / Trim / Button Safety Audit</div>
        <div class="grid-2">
          <input id="spTrimCode" placeholder="Trim / Style (e.g. Heat Seal / Button)" />
          <select id="spTrimStatus">
            <option value="PASS">✅ PASS</option>
            <option value="HOLD">⚠️ HOLD / RECHECK</option>
            <option value="REJECT">❌ REJECT</option>
          </select>
        </div>
        <button class="btn btn-sm btn-full" onclick="ULOS_SPEC.addTrimAudit()">Log Safety Audit (+15 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${sp.trimAudits.slice(0, 3).map(a => `• <strong>${esc(a.code)}</strong> → ${esc(a.status)} [${esc(a.time)}]`).join("<br>") || "কোনো Trim / Heat Seal অডিট লগ নেই।"}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🎓 QMS Manager 2027 Readiness Checklist</div>
        ${CAREER_PREP_ITEMS.map(it => {
          const checked = !!sp.careerPrep[it.key];
          return `
            <div class="list-item" onclick="ULOS_SPEC.togglePrep('${it.key}')" style="cursor:pointer;">
              <span style="font-size:12px;">${checked ? "✅" : "⬜"} ${esc(it.label)}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function mountSpecialOps() {
    if (!global.ULOS || !ULOS.state) return;
    ensureSpecialState();
    renderSpecialHomeCard();
    renderSpecialHubCard();
  }

  const ULOS_SPEC = {
    addWalletNote() {
      ensureSpecialState();
      const ch = document.getElementById("spWalletCh")?.value || "NexusPay";
      const ref = (document.getElementById("spWalletRef")?.value || "").trim();
      if (!ref) {
        return ULOS.bus.emit("toast", { title: "Wallet Log", msg: "রেফারেন্স বা উদ্দেশ্য লিখুন।" });
      }
      ULOS.state.specialOps.walletNotes.unshift({
        ch,
        ref,
        date: new Date().toLocaleDateString("en-GB")
      });
      document.getElementById("spWalletRef").value = "";
      ULOS.addXP(10, ch + " Log");
      mountSpecialOps();
    },
    addMilestone() {
      ensureSpecialState();
      const inp = document.getElementById("spMileTitle");
      const title = (inp?.value || "").trim();
      if (!title) {
        return ULOS.bus.emit("toast", { title: "Milestone", msg: "ইভেন্ট বা তারিখের তথ্য লিখুন।" });
      }
      ULOS.state.specialOps.milestones.unshift({
        title,
        date: new Date().toLocaleDateString("en-GB")
      });
      if (inp) inp.value = "";
      ULOS.addXP(10, "Family Milestone");
      mountSpecialOps();
    },
    addTrimAudit() {
      ensureSpecialState();
      const code = (document.getElementById("spTrimCode")?.value || "").trim() || "Trim / Heat Seal";
      const status = document.getElementById("spTrimStatus")?.value || "PASS";
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.specialOps.trimAudits.unshift({ code, status, time });
      document.getElementById("spTrimCode").value = "";
      ULOS.addXP(15, "Trim Safety Audit");
      mountSpecialOps();
    },
    togglePrep(key) {
      ensureSpecialState();
      ULOS.state.specialOps.careerPrep[key] = !ULOS.state.specialOps.careerPrep[key];
      ULOS.addXP(15, "QMS Career Prep");
      mountSpecialOps();
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountSpecialOps);
    ULOS.bus.on("state:updated", mountSpecialOps);
  }
  setTimeout(mountSpecialOps, 1200);

  global.ULOS_SPEC = ULOS_SPEC;
})(window);
