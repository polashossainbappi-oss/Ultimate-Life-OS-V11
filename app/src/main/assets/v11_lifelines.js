/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — LIFELINES & CAREER/FAMILY EXPANSION
   File: app/src/main/assets/v11_lifelines.js
   Zero-edit module: Safety Pinch/Sharp Tools | QMS 2027 Tracker | Family & Gym
   ========================================================================== */
(function (global) {
  "use strict";

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureLifelineState() {
    const s = ULOS.state;
    if (!s.lifelines) {
      s.lifelines = {
        safetyChecks: [],
        gymSessions: 0,
        booksReadMin: 0,
        familyNotes: [],
        qms2027Pct: 25
      };
    }
    if (!Array.isArray(s.lifelines.safetyChecks)) s.lifelines.safetyChecks = [];
    if (!Array.isArray(s.lifelines.familyNotes)) s.lifelines.familyNotes = [];
  }

  function isTypingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function renderLifelineHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || isTypingIn("ulosLifelineHomeCard")) return;
    ensureLifelineState();

    let box = document.getElementById("ulosLifelineHomeCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosLifelineHomeCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      home.appendChild(box);
    }

    const lf = ULOS.state.lifelines;

    box.innerHTML = `
      <div class="card-title">
        <span>🌱 Life Lines: Gym, Reading & Family</span>
        <span class="pill">Gym: ${lf.gymSessions || 0} | Read: ${lf.booksReadMin || 0}m</span>
      </div>
      <div class="grid-2">
        <button class="btn btn-green btn-sm" onclick="ULOS_LIFE.logGym40()">🏋️ +1 Gym Session (40m)</button>
        <button class="btn btn-sec btn-sm" onclick="ULOS_LIFE.logBook25()">📖 +25m Book Reading</button>
      </div>
      <div class="grid-2">
        <input id="famNoteInput" placeholder="Family / Daughter note বা goal..." />
        <button class="btn btn-purple btn-sm" onclick="ULOS_LIFE.addFamilyNote()">❤️ Save Family Note</button>
      </div>
      <div class="muted" style="margin-top:6px;">
        ${(lf.familyNotes || []).slice(0, 3).map(n => `• ${esc(n.text)} <span style="opacity:.7">(${esc(n.date)})</span>`).join("<br>") || "পরিবার ও সন্তানের ভবিষ্যৎ পরিকল্পনার নোট এখানে সংরক্ষণ করুন।"}
      </div>
    `;
  }

  function renderLifelineHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || isTypingIn("ulosLifelineHubCard")) return;
    ensureLifelineState();

    let box = document.getElementById("ulosLifelineHubCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosLifelineHubCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      hub.appendChild(box);
    }

    const lf = ULOS.state.lifelines;
    const pct = Math.max(0, Math.min(100, Number(lf.qms2027Pct || 25)));

    box.innerHTML = `
      <div class="card-title">
        <span>🏭 Pinch / Sharp Tools & QMS 2027</span>
        <span class="pill">2027 Goal: ${pct}%</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🎯 QMS Manager 2027 Readiness (${pct}%)</div>
        <input id="qms2027Range" type="range" min="0" max="100" step="5" value="${pct}" oninput="ULOS_LIFE.updateQms2027(this.value)" style="width:100%;" />
        <div class="muted">ISO 9001:2015/2026, 5S/TQM, Audit & CAPA প্রস্তুতির হার আপডেট করুন।</div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🔧 Pinch Setting & Sharp Tools Check</div>
        <div class="grid-2">
          <input id="sfArea" placeholder="Area / Line (e.g. Cutting / Sewing)" />
          <select id="sfType">
            <option value="Pinch Setting">Pinch Setting</option>
            <option value="Sharp Tools Control">Sharp Tools Control</option>
            <option value="Lux / Light Check">Lux / Light Check</option>
          </select>
        </div>
        <button class="btn btn-sm btn-full" onclick="ULOS_LIFE.logSafetyCheck()">Log Safety Check (+10 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${(lf.safetyChecks || []).slice(0, 3).map(x => `• <strong>${esc(x.area)}</strong> [${esc(x.type)}] — ${esc(x.time)}`).join("<br>") || "কোনো Safety Check লগ নেই।"}
        </div>
      </div>
    `;
  }

  function mountLifelines() {
    if (!global.ULOS || !ULOS.state) return;
    ensureLifelineState();
    renderLifelineHomeCard();
    renderLifelineHubCard();
  }

  const ULOS_LIFE = {
    logGym40() {
      ensureLifelineState();
      ULOS.state.lifelines.gymSessions = (ULOS.state.lifelines.gymSessions || 0) + 1;
      ULOS.state.habits.gymDone = true;
      ULOS.addXP(25, "Gym 40m");
      if (global.render) global.render();
      mountLifelines();
    },
    logBook25() {
      ensureLifelineState();
      ULOS.state.lifelines.booksReadMin = (ULOS.state.lifelines.booksReadMin || 0) + 25;
      ULOS.state.habits.readMin = (ULOS.state.habits.readMin || 0) + 25;
      ULOS.addXP(15, "Book Reading 25m");
      mountLifelines();
    },
    addFamilyNote() {
      ensureLifelineState();
      const inp = document.getElementById("famNoteInput");
      const text = (inp?.value || "").trim();
      if (!text) return ULOS.bus.emit("toast", { title: "Family", msg: "আগে একটি নোট লিখুন।" });
      ULOS.state.lifelines.familyNotes.unshift({
        text,
        date: new Date().toLocaleDateString("en-GB")
      });
      if (inp) inp.value = "";
      ULOS.addXP(10, "Family Plan");
      mountLifelines();
    },
    updateQms2027(val) {
      ensureLifelineState();
      ULOS.state.lifelines.qms2027Pct = Number(val) || 0;
      ULOS.save();
      renderLifelineHubCard();
    },
    logSafetyCheck() {
      ensureLifelineState();
      const area = (document.getElementById("sfArea")?.value || "").trim() || "SF Jeans Floor";
      const type = document.getElementById("sfType")?.value || "Pinch Setting";
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.lifelines.safetyChecks.unshift({ area, type, time });
      ULOS.addXP(10, type);
      const inp = document.getElementById("sfArea");
      if (inp) inp.value = "";
      renderLifelineHubCard();
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountLifelines);
    ULOS.bus.on("state:updated", mountLifelines);
  }
  setTimeout(mountLifelines, 950);

  global.ULOS_LIFE = ULOS_LIFE;
})(window);
