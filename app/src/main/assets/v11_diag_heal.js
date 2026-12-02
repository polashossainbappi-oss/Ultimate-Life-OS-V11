/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — DIAGNOSTIC, CRASH GUARD & ONE-TOUCH AUTO-FIX
   File: app/src/main/assets/v11_diag_heal.js
   Zero-edit module: Audits loaded modules/files, explains root causes,
   prevents crashes, and provides One-Touch Auto-Fix & Re-Sync
   ========================================================================== */
(function (global) {
  "use strict";

  const EXPECTED_MODULES = [
    { globalKey: "ULOS", label: "core.js (Core State & IndexedDB)" },
    { globalKey: "ULOS_V11", label: "v11_pro.js (5-Waqt / Shrinkage / Tape)" },
    { globalKey: "ULOS_COMP", label: "v11_complete.js (Gemini / CAD / 5S / Cookie)" },
    { globalKey: "ULOS_AUTO_TASK", label: "v11_auto_tasks.js (Daily Auto Tasks)" },
    { globalKey: "ULOS_MASTER", label: "v11_master_final.js (Quiz / AQL / Pull)" },
    { globalKey: "ULOS_STEP3", label: "v11_step3_guide.js (Step 3 Guide & Verdict)" },
    { globalKey: "ULOS_PRO_SUITE", label: "v11_pro_suite.js (8D CAPA / Tape Alert)" },
    { globalKey: "ULOS_GGT", label: "v11_gemini_google_tasks.js (Google / Gemini / AI Tasks)" },
    { globalKey: "ULOS_ALARM", label: "v11_alarm_engine.js (Task Alarm & Reminder)" },
    { globalKey: "ULOS_ADV", label: "v11_pro_advance.js (CPSIA/REACH/EN14682 / Vault)" },
    { globalKey: "ULOS_LIFE", label: "v11_lifelines.js (Gym / Reading / Family / QMS 2027)" },
    { globalKey: "ULOS_MEGA", label: "v11_mega_suite.js (Lessons / 5-Q Quiz / Finance / EN-BN)" },
    { globalKey: "ULOS_MAX", label: "v11_max_impact.js (Shift Balance / Bars / 30d Trash)" },
    { globalKey: "ULOS_SPEC", label: "v11_special_ops.js (Trim/Heat Seal / Wallet / Dates)" },
    { globalKey: "ULOS_QMS_PRO", label: "v11_qms_master_pro.js (ISO Audit / Pull-Lux / 9:40 PM)" },
    { globalKey: "ULOS_HIGH", label: "v11_high_demand_pro.js (CAD Fallback / Drill / Index)" },
    { globalKey: "ULOS_AURA", label: "v11_learning_aura.js (5 Books / Gemini / Solo Aura)" },
    { globalKey: "ULOS_EVAL", label: "v11_self_eval.js (Self-Evaluation & Alignment)" },
    { globalKey: "ULOS_GDSYNC", label: "v11_gmail_drive_sync.js (Drive Backup & Gmail)" }
  ];

  let caughtErrors = [];
  let lastAuditReport = "এখনো Audit চালানো হয়নি। নিচের 'Run Full Audit' বাটনে চাপুন।";

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function installCrashGuards() {
    if (global._v11CrashGuarded) return;
    global._v11CrashGuarded = true;

    global.addEventListener("error", function (ev) {
      const msg = ev?.message || "Unknown runtime error";
      const src = ev?.filename ? ev.filename.split("/").pop() : "inline";
      const line = ev?.lineno ? `:${ev.lineno}` : "";
      caughtErrors.unshift({
        time: new Date().toLocaleTimeString("en-GB"),
        detail: `${src}${line} -> ${msg}`
      });
      if (caughtErrors.length > 15) caughtErrors.length = 15;
    });

    global.addEventListener("unhandledrejection", function (ev) {
      const reason = ev?.reason?.message || String(ev?.reason || "Unhandled promise rejection");
      caughtErrors.unshift({
        time: new Date().toLocaleTimeString("en-GB"),
        detail: `Promise -> ${reason}`
      });
      if (caughtErrors.length > 15) caughtErrors.length = 15;
    });
  }

  function repairAllStateStructures() {
    if (!global.ULOS) return;
    if (!ULOS.state || typeof ULOS.state !== "object") {
      ULOS.state = {};
    }
    const s = ULOS.state;
    if (!s.meta || typeof s.meta !== "object") s.meta = {};
    if (!s.rpg || typeof s.rpg !== "object") s.rpg = { xp: 0, level: 1, streak: 1 };
    if (!s.habits || typeof s.habits !== "object") s.habits = { namaz: 0, water: 0, gymDone: false, readMin: 0, proteinG: 0 };
    if (!s.islamic || typeof s.islamic !== "object") {
      s.islamic = { quranMin: 0, hadisMin: 0, azkarMorning: false, azkarEvening: false, sadaqahTotal: 0, muhasabahNote: "", waqtDone: [false, false, false, false, false], zikirCount: 0 };
    }
    if (!Array.isArray(s.islamic.waqtDone) || s.islamic.waqtDone.length !== 5) {
      s.islamic.waqtDone = [false, false, false, false, false];
    }
    if (!Array.isArray(s.tasks)) s.tasks = [];
    if (!s.qms || typeof s.qms !== "object") s.qms = { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [], pullLogs: [], audits5S: [] };
    if (!s.mindset || typeof s.mindset !== "object") s.mindset = { cookieJar: [], journals: [], smokeFreeDays: 0 };
    if (!Array.isArray(s.mindset.cookieJar)) s.mindset.cookieJar = [];
    if (!s.mega || typeof s.mega !== "object") {
      s.mega = {
        completedLessons: [], learningNotes: [], quizHistory: [], careerStageIdx: 0,
        careerTargetNote: "QMS Manager by 2027", salary: 0, extraIncome: 0, monthlyBudget: 0,
        savingsGoal: 200000, daughterGoal: 200000, financeEntries: [], fitnessLogs: [],
        familyLogs: [], mindsetLogs: [], reminders: [], monthlyReviews: []
      };
    }
    if (!s.highDemand || typeof s.highDemand !== "object") s.highDemand = { rollFallbackPct: 4.0, cadHistory: [], smokeFreeStreak: 0, drillCompleted: 0 };
    if (!s.learningAura || typeof s.learningAura !== "object") {
      s.learningAura = { completedBookIds: [], unlockedSkills: [], achievements: [], reminderTime: "20:30", reminderEnabled: true, customNotes: {} };
    }
    if (!s.selfEval || typeof s.selfEval !== "object") s.selfEval = { targetMatchPct: 85, history: [], lastEvaluation: null };
    if (!s.cloudSync || typeof s.cloudSync !== "object") s.cloudSync = { driveBackups: [], gmailDispatches: [], defaultRecipient: "", lastBackupAt: null };
    if (!s.maxImpact || typeof s.maxImpact !== "object") s.maxImpact = { shiftLogs: [], trashItems: [] };
    if (!s.specialOps || typeof s.specialOps !== "object") s.specialOps = { trimAudits: [], walletNotes: [], milestones: [], careerPrep: {} };
    if (!s.qmsMasterPro || typeof s.qmsMasterPro !== "object") s.qmsMasterPro = { auditFindings: [], forceLuxLogs: [], shutdownDone: [] };
    if (!s.alarmEngine || typeof s.alarmEngine !== "object") s.alarmEngine = { activeAlarms: [], autoAlarmEnabled: true };
  }

  function remountAllModulesSafely() {
    repairAllStateStructures();
    if (global.ULOS && typeof ULOS.save === "function") {
      try { ULOS.save(false); } catch (_) {}
    }
    if (typeof global.render === "function") {
      try { global.render(); } catch (_) {}
    }
    if (global.ULOS && ULOS.bus) {
      try { ULOS.bus.emit("state:updated", ULOS.state); } catch (_) {}
    }
  }

  function runFullAudit() {
    repairAllStateStructures();
    const loaded = [];
    const missing = [];

    EXPECTED_MODULES.forEach(mod => {
      if (global[mod.globalKey]) {
        loaded.push("✅ " + mod.label);
      } else {
        missing.push("❌ " + mod.label + " (কারণ: ফাইল আপলোড হয়নি, নাম ভিন্ন, অথবা স্ক্রিপ্ট লোড হতে দেরি/বাধা পেয়েছে)");
      }
    });

    const lines = [
      `=== ULTIMATE LIFE OS V11.0 SYSTEM & FILE AUDIT ===`,
      `Loaded Modules: ${loaded.length}/${EXPECTED_MODULES.length}`,
      `Runtime Errors Caught: ${caughtErrors.length}`,
      ``,
      `[Loaded]`,
      ...loaded,
      ...(missing.length ? [``, `[Not Loaded / Needs Check]`, ...missing] : [``, `[Status] সব প্রত্যাশিত মডিউল সক্রিয় আছে!`]),
      ...(caughtErrors.length ? [``, `[Recent Errors & Why]`, ...caughtErrors.map(e => `• (${e.time}) ${e.detail}`)] : [])
    ];

    lastAuditReport = lines.join("\n");
    renderDiagCard();
    return lastAuditReport;
  }

  function renderDiagCard() {
    const setup = document.getElementById("tab-settings");
    if (!setup) return;

    let box = document.getElementById("ulosDiagHealCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosDiagHealCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      setup.insertBefore(box, setup.firstChild);
    }

    const loadedCount = EXPECTED_MODULES.filter(m => !!global[m.globalKey]).length;

    box.innerHTML = `
      <div class="card-title">
        <span>🩺 System Audit & One-Touch Auto-Fix</span>
        <span class="pill">${loadedCount}/${EXPECTED_MODULES.length} OK • Err: ${caughtErrors.length}</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">
        কোন মডিউল লোড হয়েছে, কোথায় বা কেন সমস্যা হতে পারে তা যাচাই করুন এবং এক ক্লিকে স্টেট রিপেয়ার ও রি-মাউন্ট করুন।
      </div>
      <div class="grid-2">
        <button class="btn btn-sm" onclick="ULOS_DIAG.runAudit()">🔍 Run Full Audit</button>
        <button class="btn btn-sm btn-green" onclick="ULOS_DIAG.oneTouchFix()">⚡ One-Touch Fix & Sync</button>
      </div>
      <div style="background:var(--card2);padding:8px;border-radius:8px;font-size:11px;white-space:pre-wrap;margin-top:8px;max-height:240px;overflow:auto;">${esc(lastAuditReport)}</div>
    `;
  }

  const ULOS_DIAG = {
    runAudit() {
      return runFullAudit();
    },
    oneTouchFix() {
      installCrashGuards();
      remountAllModulesSafely();
      runFullAudit();
      if (global.ULOS && ULOS.bus) {
        ULOS.bus.emit("toast", {
          title: "One-Touch Fix Done",
          msg: "সব স্টেট রিপেয়ার ও মডিউল রি-সিঙ্ক সম্পন্ন হয়েছে!"
        });
      }
    }
  };

  installCrashGuards();
  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", () => {
      repairAllStateStructures();
      renderDiagCard();
    });
    ULOS.bus.on("state:updated", renderDiagCard);
  }
  setTimeout(() => {
    repairAllStateStructures();
    renderDiagCard();
  }, 500);

  global.ULOS_DIAG = ULOS_DIAG;
})(window);
