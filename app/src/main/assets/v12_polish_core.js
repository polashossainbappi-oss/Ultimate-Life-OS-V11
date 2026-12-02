/* ==========================================================================
   ULTIMATE LIFE OS V12.0 POLISH — UNIFIED POLISH & SAFETY LAYER
   File: app/src/main/assets/v12_polish_core.js
   Zero-edit module: Polishes state sync, compact executive status,
   safe JSON backup/restore helper & one-click health verification
   ========================================================================== */
(function (global) {
  "use strict";

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function ensurePolishedState() {
    if (!global.ULOS) {
      global.ULOS = {
        state: {},
        save() {},
        addXP() {},
        bus: { on() {}, emit() {} },
        native: {}
      };
    }
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};
    const s = ULOS.state;

    if (!s.rpg || typeof s.rpg !== "object") s.rpg = { xp: 0, level: 1, streak: 1 };
    if (!s.habits || typeof s.habits !== "object") s.habits = { namaz: 0, water: 0, gymDone: false, readMin: 0 };
    if (!Array.isArray(s.tasks)) s.tasks = [];
    if (!s.islamic || typeof s.islamic !== "object") {
      s.islamic = { quranMin: 0, hadisMin: 0, azkarMorning: false, azkarEvening: false, sadaqahTotal: 0, muhasabahNote: "", waqtDone: [false, false, false, false, false] };
    }
    if (!s.qms || typeof s.qms !== "object") {
      s.qms = { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [], pullLogs: [], audits5S: [] };
    }
    if (!s.mindset || typeof s.mindset !== "object") s.mindset = { cookieJar: [], journals: [], smokeFreeDays: 0 };
    if (!Array.isArray(s.mindset.cookieJar)) s.mindset.cookieJar = [];
    if (!s.mega || typeof s.mega !== "object") {
      s.mega = {
        completedLessons: [], learningNotes: [], quizHistory: [], careerStageIdx: 0,
        careerTargetNote: "QMS Manager by end of 2027", salary: 0, extraIncome: 0, monthlyBudget: 0,
        savingsGoal: 200000, daughterGoal: 200000, financeEntries: [], fitnessLogs: [],
        familyLogs: [], mindsetLogs: [], reminders: []
      };
    }
    if (!s.v12Polish || typeof s.v12Polish !== "object") {
      s.v12Polish = { lastPolishedAt: null, notes: "" };
    }
  }

  function renderPolishSummaryCard() {
    const home = document.getElementById("tab-home");
    if (!home) return;
    ensurePolishedState();

    let card = document.getElementById("ulosV12PolishCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "ulosV12PolishCard";
      card.className = "card";
      card.style.borderColor = "var(--accent)";
      home.appendChild(card);
    }

    const s = ULOS.state;
    const activeTasks = (s.tasks || []).filter(t => !t.done).length;
    const doneTasks = (s.tasks || []).filter(t => !!t.done).length;
    const qmsLogs = (s.qms.mdLogs?.length || 0) + (s.qms.needleLogs?.length || 0) +
      (s.qms.pullLogs?.length || 0) + (s.qms.tapes?.length || 0) + (s.qms.audits5S?.length || 0);

    card.innerHTML = `
      <div class="card-title">
        <span>✨ V12 Polish & Integrity Check</span>
        <span class="pill">Lv.${esc(s.rpg.level || 1)} • ${esc(s.rpg.xp || 0)} XP</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">
        Active Tasks: <strong>${activeTasks}</strong> | Done: <strong>${doneTasks}</strong> |
        Salah: <strong>${esc(s.habits.namaz || 0)}/5</strong> | QMS Logs: <strong>${qmsLogs}</strong>
      </div>
      <div class="grid-2">
        <button class="btn btn-sm btn-green" onclick="ULOS_V12_POLISH.syncNow()">⚡ Sync & Verify State</button>
        <button class="btn btn-sm btn-sec" onclick="ULOS_V12_POLISH.exportBackupSafe()">💾 Safe JSON Backup</button>
      </div>
    `;
  }

  const ULOS_V12_POLISH = {
    syncNow() {
      ensurePolishedState();
      ULOS.state.v12Polish.lastPolishedAt = new Date().toLocaleString("en-GB");
      if (typeof ULOS.save === "function") ULOS.save();
      if (typeof global.render === "function") global.render();
      if (ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
        ULOS.bus.emit("toast", { title: "V12 Polish", msg: "State sync & integrity check complete!" });
      }
      renderPolishSummaryCard();
    },
    exportBackupSafe() {
      ensurePolishedState();
      try {
        const json = JSON.stringify({
          app: "Ultimate Life OS",
          version: "12.0-polish",
          exportedAt: new Date().toISOString(),
          state: ULOS.state
        }, null, 2);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(json).catch(() => {});
        }
        const blob = new Blob([json], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `Personal-Master-System-V12-Backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(a.href), 1200);
        if (ULOS.bus && typeof ULOS.bus.emit === "function") {
          ULOS.bus.emit("toast", { title: "Backup Ready", msg: "JSON backup downloaded & copied." });
        }
      } catch (_) {}
    }
  };

  if (global.ULOS && global.ULOS.bus && typeof global.ULOS.bus.on === "function") {
    global.ULOS.bus.on("ready", renderPolishSummaryCard);
    global.ULOS.bus.on("state:updated", renderPolishSummaryCard);
  }
  setTimeout(renderPolishSummaryCard, 500);

  global.ULOS_V12_POLISH = ULOS_V12_POLISH;
})(window);
