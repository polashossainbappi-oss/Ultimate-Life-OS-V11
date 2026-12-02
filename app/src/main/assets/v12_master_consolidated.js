/* ==========================================================================
   ULTIMATE LIFE OS V12.0 — MASTER CONSOLIDATED PRODUCTION SUITE
   File: app/src/main/assets/v12_master_consolidated.js
   Polished, expanded & fully unified engine for Palash Hossain Bappi
   ========================================================================== */
(function (global) {
  "use strict";

  // --- 1. Global Safe Crash Guard & Event Trap ---
  if (!global._ulosMasterGuardV12) {
    global._ulosMasterGuardV12 = true;
    global.addEventListener("error", function (ev) {
      console.warn("[ULOS V12 Guard] Handled error:", ev.message, "at", ev.filename, ":", ev.lineno);
    });
    global.addEventListener("unhandledrejection", function (ev) {
      console.warn("[ULOS V12 Guard] Handled promise rejection:", ev.reason);
    });
  }

  // --- 2. Master State Normalization & Schema Guarantee ---
  function ensureV12State() {
    if (!global.ULOS) {
      global.ULOS = {
        state: {},
        save: function () {
          try {
            if (global.localStorage) {
              localStorage.setItem("ULOS_STATE_V11", JSON.stringify(ULOS.state));
            }
          } catch (_) {}
        },
        addXP: function (amount, reason) {
          const s = ULOS.state;
          if (!s.rpg) s.rpg = { xp: 0, level: 1, streak: 1 };
          s.rpg.xp = (s.rpg.xp || 0) + amount;
          s.rpg.level = Math.floor(s.rpg.xp / 100) + 1;
          ULOS.save();
          if (ULOS.bus && typeof ULOS.bus.emit === "function") {
            ULOS.bus.emit("toast", { title: "+" + amount + " XP (" + (reason || "Task") + ")", msg: "Level " + s.rpg.level });
            ULOS.bus.emit("state:updated", s);
          }
        },
        bus: {
          _events: {},
          on: function (evt, fn) {
            (this._events[evt] = this._events[evt] || []).push(fn);
          },
          emit: function (evt, data) {
            (this._events[evt] || []).forEach(function (f) {
              try { f(data); } catch (e) { console.warn(e); }
            });
          }
        },
        native: {}
      };
    }

    if (!ULOS.state || typeof ULOS.state !== "object") {
      try {
        const local = localStorage.getItem("ULOS_STATE_V11");
        ULOS.state = local ? JSON.parse(local) : {};
      } catch (_) {
        ULOS.state = {};
      }
    }

    const s = ULOS.state;

    if (!s.rpg || typeof s.rpg !== "object") s.rpg = { xp: 0, level: 1, streak: 1 };
    if (!s.habits || typeof s.habits !== "object") {
      s.habits = { namaz: 0, water: 0, gymDone: false, readMin: 0, proteinG: 0, sleepHours: 7 };
    }
    if (!Array.isArray(s.tasks)) s.tasks = [];

    if (!s.islamic || typeof s.islamic !== "object") {
      s.islamic = {
        quranMin: 0, hadisMin: 0, azkarMorning: false, azkarEvening: false,
        sadaqahTotal: 0, muhasabahNote: "", waqtDone: [false, false, false, false, false], zikirCount: 0
      };
    }
    if (!Array.isArray(s.islamic.waqtDone) || s.islamic.waqtDone.length !== 5) {
      s.islamic.waqtDone = [false, false, false, false, false];
    }

    if (!s.qms || typeof s.qms !== "object") {
      s.qms = {
        capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [], pullLogs: [], audits5S: [], pinchChecks: []
      };
    }
    if (!Array.isArray(s.qms.capas)) s.qms.capas = [];
    if (!Array.isArray(s.qms.mdLogs)) s.qms.mdLogs = [];
    if (!Array.isArray(s.qms.needleLogs)) s.qms.needleLogs = [];
    if (!Array.isArray(s.qms.pullLogs)) s.qms.pullLogs = [];
    if (!Array.isArray(s.qms.tapes)) s.qms.tapes = [];
    if (!Array.isArray(s.qms.audits5S)) s.qms.audits5S = [];
    if (!Array.isArray(s.qms.pinchChecks)) s.qms.pinchChecks = [];

    if (!s.cadMaster || typeof s.cadMaster !== "object") {
      s.cadMaster = { history: [], fallbackPct: 4.5, defaultTol: 0.5 };
    }
    if (!Array.isArray(s.cadMaster.history)) s.cadMaster.history = [];

    if (!s.mindset || typeof s.mindset !== "object") {
      s.mindset = { cookieJar: [], journals: [], smokeFreeDays: 0, lastReflection: "" };
    }
    if (!Array.isArray(s.mindset.cookieJar)) s.mindset.cookieJar = [];

    if (!s.learningAura || typeof s.learningAura !== "object") {
      s.learningAura = {
        completedBookIds: [], unlockedSkills: [], achievements: [], reminderTime: "20:30", customNotes: {}
      };
    }
    if (!Array.isArray(s.learningAura.completedBookIds)) s.learningAura.completedBookIds = [];
    if (!Array.isArray(s.learningAura.unlockedSkills)) s.learningAura.unlockedSkills = [];
    if (!Array.isArray(s.learningAura.achievements)) s.learningAura.achievements = [];

    if (!s.mega || typeof s.mega !== "object") {
      s.mega = {
        completedLessons: [], learningNotes: [], quizHistory: [], careerStageIdx: 0,
        careerTargetNote: "QMS Manager by end of 2027", salary: 0, extraIncome: 0, monthlyBudget: 0,
        savingsGoal: 200000, daughterGoal: 200000, financeEntries: [], fitnessLogs: [],
        familyLogs: [], mindsetLogs: [], reminders: [
          { id: "rem_1", title: "Daily Salah & Deen Check", time: "06:30", enabled: true },
          { id: "rem_2", title: "SF Jeans Floor Safety & MD Calibration", time: "08:30", enabled: true },
          { id: "rem_3", title: "40-min Gym & Athletic Muscle Workout", time: "19:30", enabled: true },
          { id: "rem_4", title: "9:40 PM Cookie Jar & Daily Muhasabah", time: "21:40", enabled: true }
        ]
      };
    }
    if (!Array.isArray(s.mega.financeEntries)) s.mega.financeEntries = [];
    if (!Array.isArray(s.mega.completedLessons)) s.mega.completedLessons = [];
    if (!Array.isArray(s.mega.fitnessLogs)) s.mega.fitnessLogs = [];

    if (!s.cloudSync || typeof s.cloudSync !== "object") {
      s.cloudSync = { driveBackups: [], gmailDispatches: [], defaultRecipient: "", lastBackupAt: null };
    }
    if (!Array.isArray(s.cloudSync.driveBackups)) s.cloudSync.driveBackups = [];
    if (!Array.isArray(s.cloudSync.gmailDispatches)) s.cloudSync.gmailDispatches = [];

    if (!s.selfEval || typeof s.selfEval !== "object") {
      s.selfEval = { targetMatchPct: 85, lastEvaluation: null };
    }
  }

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function notify(title, msg) {
    if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
      ULOS.bus.emit("toast", { title: title, msg: msg });
    }
    if (global.ULOS && ULOS.native && typeof ULOS.native.notify === "function") {
      try { ULOS.native.notify(title, msg); } catch (_) {}
    }
  }

  const BOOKS_CURRICULUM = [
    {
      id: "b_48laws",
      title: "দ্য ৪৮ লজ অফ পাওয়ার (রবার্ট গ্রিন)",
      skill: "Strategic Restraint & Authority",
      tag: "Master of Power",
      core: "আবেগহীন পর্যবেক্ষণ, নিজের পরবর্তী পদক্ষেপ গোপন রেখে কাজে প্রমাণ দেওয়া, এবং সিনিয়র ম্যানেজমেন্ট ও অডিটরদের সাথে ভারসাম্য।"
    },
    {
      id: "b_humannature",
      title: "দ্য লজ অফ হিউম্যান ন্যাচার (রবার্ট গ্রিন)",
      skill: "Behavioral Insight & Ego Control",
      tag: "Rational Sovereign",
      core: "মানুষের বাহ্যিক আচরণ নয়, পেছনের অহংকার ও ভয় বোঝা; যেকোনো পরিস্থিতিতে ৩-সেকেন্ড থেমে ঠান্ডা মাথায় প্রতিক্রিয়া দেওয়া।"
    },
    {
      id: "b_psychopaths",
      title: "টকিং উইথ সাইকোপ্যাথ অ্যান্ড স্যাভেজেস (ক্রিস্টোফার বেরি-ডি)",
      skill: "Threat Detection & Boundary Armor",
      tag: "Cold Steel Composure",
      core: "ম্যানিপুলেশন ও অতিরিক্ত চাপের মুখে শান্ত থাকা, প্ররোচনায় পা না দিয়ে কেবল প্রমাণ ও নিয়মের ভিত্তিতে সীমানা বজায় রাখা।"
    },
    {
      id: "b_persuasion",
      title: "দ্য আর্ট অব পারসুয়েশন (বব বার্গ)",
      skill: "Ethical Influence & Win-Win Agreement",
      tag: "Master Influencer",
      core: "ভয় বা জোর না খাটিয়ে পারস্পরিক স্বার্থ স্পষ্ট করে টিম, লাইন লিডার ও সুপারভাইজরদের নতুন স্ট্যান্ডার্ড মানতে উদ্বুদ্ধ করা।"
    },
    {
      id: "b_courage",
      title: "দ্য কারেজ টু বি ডিসলাইকড (কিশিমি ও কোগা)",
      skill: "Task Separation & Inner Freedom",
      tag: "Unshakable Mind",
      core: "কারো অপছন্দের ভয় ছাড়া নিজের কাজ ও দায়িত্বকে আলাদা করা (Task Separation); যা আপনার নিয়ন্ত্রণে, কেবল সেখানে অটল থাকা।"
    }
  ];

  const CAREER_STAGES = [
    { title: "Executive Product Safety Officer (SF Jeans Ltd.)", focus: "ফ্লোর সেফটি, বাটন পুল টেস্ট, মেটাল ডিটেকশন ও নিডল কন্ট্রোল সম্পূর্ণ আয়ত্ত করা।" },
    { title: "Senior Executive - Product Safety & QMS", focus: "ISO 9001:2015 অডিট পরিচালনা ও CAPA (5-Why, Fishbone, 8D) লিড করা।" },
    { title: "Assistant Manager - Quality Systems & Compliance", focus: "ওয়াশ শ্রিঙ্কেজ ও CAD প্যাটার্ন রিশেপিং কো-অর্ডিনেশন এবং ক্লায়েন্ট কমপ্লায়েন্স।" },
    { title: "Manager - Quality Management Systems", focus: "কারখানার সমগ্র QMS ইন্টিগ্রেশন, রিস্ক অ্যাসেসমেন্ট ও ক্রস-ডিপার্টমেন্টাল লিডারশিপ।" },
    { title: "QMS Manager (Target: ২০২৭ সালের সমাপ্তি)", focus: "টপ ম্যানেজমেন্ট স্ট্যান্ডার্ড, টেকনিক্যাল অডিট ডিফেন্স ও সম্পূর্ণ সিস্টেমের একক কর্তৃত্ব।" }
  ];

  const QMS_MODULES = [
    { id: "qm1", name: "ISO 9001:2015 Clause 7.1.5 (Monitoring & Measuring Tools Calibration)", tag: "Calibration" },
    { id: "qm2", name: "ISO 9001:2026 Forward Readiness & Climate/Risk Amendments", tag: "Risk Thinking" },
    { id: "qm3", name: "CAPA 8D & Fishbone: Button Snap Failure & Broken Needle Root Causes", tag: "CAPA Master" },
    { id: "qm4", name: "Compliance Standards: AQL 2859-1, CPSIA, REACH, EN 14682 Cord Safety", tag: "Compliance" }
  ];

  let currentBookIdx = 0;

  function renderExecutiveHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosV12ExecCard")) return;
    ensureV12State();

    let box = document.getElementById("ulosV12ExecCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV12ExecCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      home.insertBefore(box, home.firstChild);
    }

    const s = ULOS.state;
    const la = s.learningAura;
    const m = s.mega;

    const auraPwr = Math.round(
      (s.rpg?.xp || 0) * 0.3 +
      la.completedBookIds.length * 45 +
      la.unlockedSkills.length * 35 +
      (s.mindset?.cookieJar || []).length * 15
    );
    const soloRank =
      auraPwr >= 500 ? "S-RANK (Shadow Sovereign)" :
      auraPwr >= 350 ? "A-RANK (Apex Commander)" :
      auraPwr >= 200 ? "B-RANK (Iron Strategist)" :
      auraPwr >= 90  ? "C-RANK (Awakened Tactician)" : "D-RANK (Initiate)";

    const deenPts = Math.min(25, Math.round(((s.habits?.namaz || 0) / 5) * 15 + ((s.islamic?.quranMin || 0) / 20) * 10));
    const qmsPts = Math.min(30, (m.completedLessons.length * 6) + Math.min(6, (s.qms?.pullLogs?.length || 0) * 2));
    const fitPts = Math.min(20, (m.fitnessLogs?.length ? 15 : 8) + (s.habits?.water >= 2.5 ? 5 : 2));
    const finPts = Math.min(25, calcTotalSavings() > 5000 ? 25 : 15);
    const alignScore = Math.min(100, deenPts + qmsPts + fitPts + finPts);

    box.innerHTML = `
      <div class="card-title">
        <span>👑 ULTIMATE LIFE OS V12 — EXECUTIVE COMMAND</span>
        <span class="pill">${soloRank}</span>
      </div>

      <div class="grid-4" style="margin-bottom:8px;">
        <div class="stat-box"><div class="stat-val">${alignScore}%</div><div class="stat-lbl">Life Alignment</div></div>
        <div class="stat-box"><div class="stat-val">${s.habits?.namaz || 0}/5</div><div class="stat-lbl">Salah Waqt</div></div>
        <div class="stat-box"><div class="stat-val">৳${calcTotalSavings()}</div><div class="stat-lbl">Savings Log</div></div>
        <div class="stat-box"><div class="stat-val">${(s.mindset?.cookieJar || []).length}</div><div class="stat-lbl">Cookie Jar</div></div>
      </div>

      <div class="muted" style="margin-bottom:8px;">
        <strong>Profile:</strong> Executive Product Safety Officer (SF Jeans Ltd.) • <strong>Goal:</strong> QMS Manager (2027)<br>
        <strong>Smoke-Free Streak:</strong> ${s.mindset?.smokeFreeDays || 0} দিন | <strong>Aura Power:</strong> ${auraPwr} PWR
      </div>

      <div class="grid-2">
        <button class="btn btn-sm btn-green" onclick="ULOS_MASTER_V12.backupGoogleDrive()">☁️ Google Drive Full JSON Backup</button>
        <button class="btn btn-sm btn-purple" onclick="ULOS_MASTER_V12.sendGmailStatus()">✉️ Gmail Executive Status</button>
      </div>
    `;
  }

  function calcTotalSavings() {
    const entries = ULOS.state?.mega?.financeEntries || [];
    return entries
      .filter(function (x) {
        return x.kind === "expense" && (x.category === "Savings" || x.category === "Emergency Fund" || x.category === "Daughter Future Fund");
      })
      .reduce(function (a, b) { return a + Number(b.amount || 0); }, 0);
  }

  function renderAuraHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosV12AuraCard")) return;
    ensureV12State();

    let box = document.getElementById("ulosV12AuraCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV12AuraCard";
      box.className = "card";
      box.style.borderColor = "var(--purple)";
      home.appendChild(box);
    }

    const cur = BOOKS_CURRICULUM[currentBookIdx % BOOKS_CURRICULUM.length];
    const la = ULOS.state.learningAura;
    const isCompleted = la.completedBookIds.includes(cur.id);

    box.innerHTML = `
      <div class="card-title">
        <span>⚔️ SOLO-LEVELING AURA & 5 CORE BOOKS MASTERY</span>
        <span class="pill">${currentBookIdx + 1}/${BOOKS_CURRICULUM.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:13px;margin-bottom:2px;">📖 ${esc(cur.title)}</div>
        <div style="font-size:12px;color:var(--accent);margin-bottom:4px;"><strong>Aura Skill:</strong> ${esc(cur.skill)} (${esc(cur.tag)})</div>
        <div class="muted" style="margin-bottom:8px;">${esc(cur.core)}</div>

        <div class="grid-2">
          <button class="btn btn-sm ${isCompleted ? "btn-sec" : "btn-green"}" onclick="ULOS_MASTER_V12.toggleAuraBook('${cur.id}')">
            ${isCompleted ? "✓ বই সম্পন্ন (+45 PWR)" : "✔ বই সম্পন্ন করুন (+45 PWR)"}
          </button>
          <button class="btn btn-sm" onclick="ULOS_MASTER_V12.nextAuraBook()">Next Book ➔</button>
        </div>
      </div>

      <div class="grid-2">
        <button class="btn btn-sm btn-purple" onclick="ULOS_MASTER_V12.generateGeminiAuraPrompt()">🤖 Ask Gemini for Floor Application</button>
        <button class="btn btn-sm btn-sec" onclick="ULOS_MASTER_V12.add940CookiePrompt()">🍪 রাত ৯:৪০ PM Cookie Jar লিখুন</button>
      </div>

      ${(s_mindset_recent(ULOS.state)) ? `
        <div class="muted" style="margin-top:6px;">
          <strong>Recent Cookie Jar:</strong> ${esc(s_mindset_recent(ULOS.state))}
        </div>
      ` : ""}
    `;
  }

  function s_mindset_recent(s) {
    const arr = s.mindset?.cookieJar || [];
    return arr.length ? (arr[0].text + " (" + arr[0].date + ")") : "";
  }

  function renderTechnicalHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosV12TechHubCard")) return;
    ensureV12State();

    let box = document.getElementById("ulosV12TechHubCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV12TechHubCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      hub.insertBefore(box, hub.firstChild);
    }

    const m = ULOS.state.mega;
    const stage = CAREER_STAGES[m.careerStageIdx] || CAREER_STAGES[0];

    box.innerHTML = `
      <div class="card-title">
        <span>🏭 GARMENT CAD, SHRINKAGE & QMS 2027 ENGINE</span>
        <span class="pill">SF Jeans Ltd.</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:2px;">🎯 Career Milestone (Stage ${m.careerStageIdx + 1}/5)</div>
        <div style="font-size:13px;font-weight:800;color:var(--accent);">${esc(stage.title)}</div>
        <div class="muted" style="margin-bottom:6px;">${esc(stage.focus)}</div>
        <button class="btn btn-sm btn-sec" onclick="ULOS_MASTER_V12.advanceCareerStage()">Next Career Stage ➔ (+25 XP)</button>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;">
          📐 Wash Shrinkage & CAD Formula Engine
        </div>
        <div class="muted" style="margin-bottom:6px;">
          $T_{\\text{revised}} = \\frac{F}{1 - D}$, $\\Delta G = T_{\\text{revised}} - \\text{Current BW}$, $\\text{Projected AW} = \\text{Current BW} \\times (1 - D)$
        </div>
        <div class="grid-2">
          <input id="v12FinalF" type="number" step="0.1" placeholder="Buyer Spec F (cm, e.g. 50)" oninput="ULOS_MASTER_V12.calcCadLive()" />
          <input id="v12ShrinkD" type="number" step="0.1" value="4.5" placeholder="Shrinkage D % (e.g. 4.5)" oninput="ULOS_MASTER_V12.calcCadLive()" />
        </div>
        <div class="grid-2">
          <input id="v12CurrBw" type="number" step="0.1" placeholder="Current Before Wash (cm)" oninput="ULOS_MASTER_V12.calcCadLive()" />
          <input id="v12Tol" type="number" step="0.1" value="0.5" placeholder="Tolerance (±cm, default 0.5)" oninput="ULOS_MASTER_V12.calcCadLive()" />
        </div>
        <div id="v12CadOut" class="muted" style="margin-top:4px;">মান বসালে T_revised, ΔG, Projected AW এবং কাটিং ভারডিক্ট দেখাবে।</div>
        <button class="btn btn-sm btn-green btn-full" style="margin-top:6px;" onclick="ULOS_MASTER_V12.saveCadCalculation()">Save CAD Shrinkage Log (+15 XP)</button>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;">🛡️ Floor Product Safety Log (MD / SafGuard Pull / Needle / Pinch)</div>
        <div class="grid-2">
          <select id="v12SafetyType">
            <option value="Pull Test (SafGuard 70N/90N)">Pull Test (SafGuard 70N/90N)</option>
            <option value="MD 9-Point Calibration (1.0mm Fe)">MD 9-Point Calibration (1.0mm Fe)</option>
            <option value="Broken Needle 1-to-1 Control">Broken Needle 1-to-1 Control</option>
            <option value="Button Pinch Setting Inspection">Button Pinch Setting Inspection</option>
            <option value="Measurement Tape Token Expiration">Measurement Tape Token Expiration</option>
            <option value="8D / 5-Why CAPA Incident">8D / 5-Why CAPA Incident</option>
          </select>
          <input id="v12SafetyRef" placeholder="Style / Line / Trims / Buyer" />
        </div>
        <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MASTER_V12.logFloorSafety()">Save Floor Record (+15 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${(ULOS.state.qms?.pullLogs || []).slice(0, 3).map(function (x) {
            return "• <strong>" + esc(x.type) + "</strong>: " + esc(x.ref) + " <span style='opacity:.7'>[" + esc(x.time) + "]</span>";
          }).join("<br>") || "কোনো সেফটি রেকর্ড লগ করা হয়নি।"}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📚 QMS & ISO 9001:2015/2026 Core Modules</div>
        ${QMS_MODULES.map(function (mItem) {
          const done = m.completedLessons.includes(mItem.id);
          return `
            <div class="list-item" onclick="ULOS_MASTER_V12.toggleQmsModule('${mItem.id}')" style="cursor:pointer;">
              <span style="font-size:12px;">${done ? "✅" : "⬜"} <strong>${esc(mItem.tag)}:</strong> ${esc(mItem.name)}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
    ULOS_MASTER_V12.calcCadLive();
  }

  const ULOS_MASTER_V12 = {
    calcCadLive: function () {
      const F = Number(document.getElementById("v12FinalF")?.value || 0);
      const Dpct = Number(document.getElementById("v12ShrinkD")?.value || 4.5);
      const bw = Number(document.getElementById("v12CurrBw")?.value || 0);
      const tol = Math.max(0.1, Number(document.getElementById("v12Tol")?.value || 0.5));
      const out = document.getElementById("v12CadOut");
      if (!out) return;

      if (!F || Dpct >= 95) {
        out.textContent = "মান বসালে T_revised, ΔG, Projected AW এবং কাটিং ভারডিক্ট দেখাবে।";
        return;
      }

      const D = Dpct / 100;
      const tRev = F / (1 - D);
      let html = `T_revised = <strong>${tRev.toFixed(2)} cm</strong>`;

      if (bw > 0) {
        const dG = tRev - bw;
        const projAw = bw * (1 - D);
        const err = Math.abs(projAw - F);
        let verdict = "🟢 SAFE TO CUT";
        if (err > tol) {
          verdict = projAw < F ? "🟡 CAD EXPAND / PATTERN REWORK" : "🔴 RE-CUT / SIZE TRIM CHECK";
        }
        const dGSign = dG >= 0 ? "+" : "";
        html += ` | ΔG = <strong>${dGSign}${dG.toFixed(2)} cm</strong> | Projected AW = <strong>${projAw.toFixed(2)} cm</strong><br>Verdict: <strong>${verdict}</strong>`;
      }
      out.innerHTML = html;
      out.dataset.tRev = tRev.toFixed(2);
      out.dataset.dG = (tRev - bw).toFixed(2);
    },

    saveCadCalculation: function () {
      ensureV12State();
      this.calcCadLive();
      const out = document.getElementById("v12CadOut");
      if (!out || !out.dataset.tRev) return;
      const tRev = out.dataset.tRev;
      const dG = out.dataset.dG;
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.cadMaster.history.unshift({ tRev: tRev, dG: dG, time: time });
      ULOS.addXP(15, "CAD Calculation");
      renderTechnicalHubCard();
      notify("CAD Saved", "T_revised: " + tRev + " cm সংরক্ষিত হয়েছে!");
    },

    advanceCareerStage: function () {
      ensureV12State();
      const m = ULOS.state.mega;
      m.careerStageIdx = (m.careerStageIdx + 1) % CAREER_STAGES.length;
      ULOS.addXP(25, "Career Roadmap");
      renderTechnicalHubCard();
      notify("Career Stage", CAREER_STAGES[m.careerStageIdx].title);
    },

    logFloorSafety: function () {
      ensureV12State();
      const type = document.getElementById("v12SafetyType")?.value || "Floor Safety Check";
      const ref = (document.getElementById("v12SafetyRef")?.value || "").trim() || "Daily Verification";
      ULOS.state.qms.pullLogs.unshift({
        type: type,
        ref: ref,
        time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
      });
      ULOS.addXP(15, type);
      const inp = document.getElementById("v12SafetyRef");
      if (inp) inp.value = "";
      renderTechnicalHubCard();
      renderExecutiveHomeCard();
      notify("Recorded", type + " সংরক্ষিত হয়েছে!");
    },

    toggleQmsModule: function (id) {
      ensureV12State();
      const arr = ULOS.state.mega.completedLessons;
      const idx = arr.indexOf(id);
      if (idx > -1) {
        arr.splice(idx, 1);
        ULOS.save();
      } else {
        arr.push(id);
        ULOS.addXP(20, "QMS Module");
      }
      renderTechnicalHubCard();
      renderExecutiveHomeCard();
    },

    toggleAuraBook: function (id) {
      ensureV12State();
      const arr = ULOS.state.learningAura.completedBookIds;
      const idx = arr.indexOf(id);
      if (idx > -1) {
        arr.splice(idx, 1);
        ULOS.save();
      } else {
        arr.push(id);
        ULOS.addXP(45, "Aura Mastery");
      }
      renderAuraHomeCard();
      renderExecutiveHomeCard();
    },

    nextAuraBook: function () {
      currentBookIdx = (currentBookIdx + 1) % BOOKS_CURRICULUM.length;
      renderAuraHomeCard();
    },

    generateGeminiAuraPrompt: function () {
      const cur = BOOKS_CURRICULUM[currentBookIdx % BOOKS_CURRICULUM.length];
      const q = `${cur.title} এবং এর স্কিল '${cur.skill}' কীভাবে SF Jeans Ltd.-এর ফ্লোরে কোয়ালিটি ও প্রোডাকশনের বাস্তব পরিস্থিতিতে কাজে লাগানো যায়?`;
      const aiInput = document.getElementById("aiQuery");
      if (aiInput) aiInput.value = q;
      if (typeof global.switchTab === "function") global.switchTab("ai");
      notify("Gemini AI", "প্রশ্ন প্রস্তুত করা হয়েছে, Ask Gemini চাপুন!");
    },

    add940CookiePrompt: function () {
      ensureV12State();
      const note = prompt("রাত ৯:৪০ PM Cookie Jar: আজকের ৩টি অর্জন ও মুহাসabah লিখুন:");
      if (!note || !note.trim()) return;
      ULOS.state.mindset.cookieJar.unshift({
        text: note.trim(),
        date: new Date().toLocaleDateString("en-GB")
      });
      ULOS.addXP(25, "9:40 PM Cookie Jar");
      renderAuraHomeCard();
      renderExecutiveHomeCard();
      notify("Cookie Jar", "অর্জন সংরক্ষিত হয়েছে!");
    },

    backupGoogleDrive: function () {
      ensureV12State();
      const payload = JSON.stringify({
        system: "Ultimate Life OS V12.0",
        user: "Palash Hossain Bappi",
        exportedAt: new Date().toISOString(),
        state: ULOS.state
      }, null, 2);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).catch(function () {});
      }

      try {
        const blob = new Blob([payload], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `Ultimate-Life-OS-V12-Backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (_) {}

      if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp("drive", "");
      } else {
        window.open("https://drive.google.com", "_blank");
      }
      notify("Drive Backup", "JSON ফাইল ডাউনলোড ও কপি হয়েছে; Drive খোলা হচ্ছে!");
    },

    sendGmailStatus: function () {
      ensureV12State();
      const s = ULOS.state;
      const body = [
        "Assalamu Alaikum,",
        "",
        "Ultimate Life OS V12 Executive Status Report:",
        "- Date: " + new Date().toLocaleDateString("en-GB"),
        "- Level: Lv." + (s.rpg?.level || 1) + " | XP: " + (s.rpg?.xp || 0),
        "- Salah: " + (s.habits?.namaz || 0) + "/5 | Quran: " + (s.islamic?.quranMin || 0) + "m",
        "- Career Target: QMS Manager (2027) | Current Stage: " + CAREER_STAGES[s.mega?.careerStageIdx || 0].title,
        "- Floor Product Safety Logs: " + (s.qms?.pullLogs?.length || 0),
        "- Total Savings: ৳" + calcTotalSavings(),
        "- Cookie Jar Entries: " + (s.mindset?.cookieJar?.length || 0),
        "",
        "Generated via Ultimate Life OS V12"
      ].join("\\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(body).catch(function () {});
      }

      if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp("gmail", body);
      } else {
        window.open("https://mail.google.com", "_blank");
      }
      notify("Gmail Ready", "রিপোর্ট ক্লিপবোর্ডে কপি হয়েছে এবং Gmail খোলা হচ্ছে!");
    }
  };

  function mountAllV12() {
    if (!global.ULOS || !ULOS.state) return;
    ensureV12State();
    renderExecutiveHomeCard();
    renderAuraHomeCard();
    renderTechnicalHubCard();
  }

  function hookHealthCheckV12() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._v12ConsolidatedHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v12_master_consolidated.js")) {
        out.innerHTML = out.innerHTML + "<br>✅ v12_master_consolidated.js (All Modules Unified & Active)";
      }
    };
    wrapped._v12ConsolidatedHooked = true;
    global.runHealthCheck = wrapped;
  }

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountAllV12);
    ULOS.bus.on("state:updated", mountAllV12);
  }

  setTimeout(function () {
    mountAllV12();
    hookHealthCheckV12();
  }, 300);

  setInterval(mountAllV12, 3000);

  global.ULOS_MASTER_V12 = ULOS_MASTER_V12;
})(window);
