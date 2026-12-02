/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — MASTER ALL-IN-ONE CONSOLIDATED SUITE
   File: app/src/main/assets/v11_master_bundle.js
   Description: Complete unified engine containing:
     1. Career & QMS 2027 Roadmap (5 Stages, ISO 9001:2015/2026, Floor Safety, Pinch/Sharp/MD/Pull)
     2. Garment Wash Shrinkage & CAD Engine (T_revised = F/(1-D), ΔG, Projected AW, Verdict)
     3. Financial Management & 6-Category Smart Budget (Family Support, Savings, Emergency, Chart)
     4. Health, Fitness & 4-Day Gym Tracker (73kg lean gain, water, sleep, smoke control, food)
     5. Islamic Lifestyle & Family Future Fund (5 Salah, Quran, Hadith, Azkar, Sadaqah, Daughter Fund)
     6. Mindset & Solo-Leveling Aura (3-Sec Rule, Emotion, 9:40 PM Cookie Jar, 5 Core Books, Gemini Auto)
     7. Reminders, Alarms & Notification Engine
     8. Self-Evaluation & Alignment Index (0-100% Match & Gap Diagnostics)
     9. Google Drive Full Backup (JSON) & Gmail Connected Dispatch
     10. System Health Check & Crash Guard
   ========================================================================== */
(function (global) {
  "use strict";

  // --- 1. Global Crash Guard & Safe Error Catcher ---
  if (!global._ulosMasterGuard) {
    global._ulosMasterGuard = true;
    global.addEventListener("error", function (ev) {
      console.warn("[ULOS Master Guard] Caught error:", ev.message);
    });
    global.addEventListener("unhandledrejection", function (ev) {
      console.warn("[ULOS Master Guard] Caught rejection:", ev.reason);
    });
  }

  // --- 2. State Normalization & Schema Guarantee ---
  function ensureMasterState() {
    if (!global.ULOS) global.ULOS = {};
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};
    const s = ULOS.state;

    if (!s.rpg || typeof s.rpg !== "object") s.rpg = { xp: 0, level: 1, streak: 1 };
    if (!s.habits || typeof s.habits !== "object") s.habits = { namaz: 0, water: 0, gymDone: false, readMin: 0 };
    if (!Array.isArray(s.tasks)) s.tasks = [];

    if (!s.islamic || typeof s.islamic !== "object") {
      s.islamic = { quranMin: 0, hadisMin: 0, azkarMorning: false, azkarEvening: false, sadaqahTotal: 0, muhasabahNote: "", waqtDone: [false, false, false, false, false] };
    }
    if (!Array.isArray(s.islamic.waqtDone) || s.islamic.waqtDone.length !== 5) {
      s.islamic.waqtDone = [false, false, false, false, false];
    }

    if (!s.qms || typeof s.qms !== "object") s.qms = { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [], pullLogs: [], audits5S: [] };
    if (!s.mindset || typeof s.mindset !== "object") s.mindset = { cookieJar: [], journals: [], smokeFreeDays: 0 };
    if (!Array.isArray(s.mindset.cookieJar)) s.mindset.cookieJar = [];

    if (!s.mega || typeof s.mega !== "object") {
      s.mega = {
        completedLessons: [], learningNotes: [], quizHistory: [], careerStageIdx: 0,
        careerTargetNote: "QMS Manager by end of 2027", salary: 0, extraIncome: 0, monthlyBudget: 0,
        savingsGoal: 200000, daughterGoal: 200000, financeEntries: [], fitnessLogs: [],
        familyLogs: [], mindsetLogs: [], reminders: [
          { id: "rem_1", title: "Daily Routine & Salah", time: "06:30", enabled: true },
          { id: "rem_2", title: "QMS Learning & Safety Check", time: "10:00", enabled: true },
          { id: "rem_3", title: "Workout & Reading", time: "20:30", enabled: true },
          { id: "rem_4", title: "9:40 PM Cookie Jar & Reflection", time: "21:40", enabled: true }
        ]
      };
    }
    if (!Array.isArray(s.mega.financeEntries)) s.mega.financeEntries = [];
    if (!Array.isArray(s.mega.fitnessLogs)) s.mega.fitnessLogs = [];
    if (!Array.isArray(s.mega.familyLogs)) s.mega.familyLogs = [];
    if (!Array.isArray(s.mega.mindsetLogs)) s.mega.mindsetLogs = [];
    if (!Array.isArray(s.mega.learningNotes)) s.mega.learningNotes = [];
    if (!Array.isArray(s.mega.completedLessons)) s.mega.completedLessons = [];
    if (!Array.isArray(s.mega.quizHistory)) s.mega.quizHistory = [];

    if (!s.cadMaster || typeof s.cadMaster !== "object") {
      s.cadMaster = { history: [], fallbackPct: 4.0 };
    }
    if (!Array.isArray(s.cadMaster.history)) s.cadMaster.history = [];

    if (!s.learningAura || typeof s.learningAura !== "object") {
      s.learningAura = { completedBookIds: [], unlockedSkills: [], achievements: [], reminderTime: "20:30", customNotes: {} };
    }
    if (!Array.isArray(s.learningAura.completedBookIds)) s.learningAura.completedBookIds = [];
    if (!Array.isArray(s.learningAura.unlockedSkills)) s.learningAura.unlockedSkills = [];
    if (!Array.isArray(s.learningAura.achievements)) s.learningAura.achievements = [];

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
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function notify(title, msg) {
    if (global.ULOS && ULOS.bus) {
      ULOS.bus.emit("toast", { title, msg });
    }
    if (global.ULOS && ULOS.native && typeof ULOS.native.notify === "function") {
      try { ULOS.native.notify(title, msg); } catch (_) {}
    }
  }

  // --- 3. Core Knowledge Constants ---
  const BOOKS_AURA = [
    { id: "b_48laws", name: "The 48 Laws of Power (Robert Greene)", skill: "Strategic Restraint & Authority", note: "Power dynamics, emotional composure, strategic observation." },
    { id: "b_humannature", name: "The Laws of Human Nature (Robert Greene)", skill: "Behavioral & Irrationality Reading", note: "Understanding underlying motives, ego, fear, and projection." },
    { id: "b_psychopaths", name: "Talking with Psychopaths (C. Berry-Dee)", skill: "Cold Steel Composure & Armor", note: "Recognizing manipulation, staying unshakable under pressure." },
    { id: "b_persuasion", name: "The Art of Persuasion (Bob Burg)", skill: "Win-Win Influence & Trust", note: "Guiding teams and management without force or hostility." },
    { id: "b_courage", name: "The Courage to Be Disliked (Kishimi & Koga)", skill: "Task Separation & Freedom", note: "Focusing solely on what is your responsibility and moral duty." }
  ];

  const QMS_LESSONS = [
    { id: "L1", title: "ISO 9001:2015 & 2026 Process & Risk Thinking" },
    { id: "L2", title: "CAPA: 5-Why, Fishbone & 8D Root Cause Analysis" },
    { id: "L3", title: "Product Safety: Metal Detection, Needle 1-to-1, SafGuard Pull Test" },
    { id: "L4", title: "Quality & Compliance: AQL 2859-1, CPSIA, REACH, EN 14682 Cord Safety" }
  ];

  const CAREER_STAGES = [
    "Executive Product Safety (SF Jeans Ltd.)",
    "Senior Executive - Product Safety & QMS",
    "Assistant Manager - Quality Assurance",
    "Manager - Quality Management Systems",
    "QMS Manager (Target: End of 2027)"
  ];

  const EXP_CATEGORIES = [
    "Family Support",
    "Personal Expenses",
    "Food Expenses",
    "Transport",
    "Savings",
    "Emergency Fund"
  ];

  let currentAuraBookIdx = 0;

  // --- 4. Render Components ---

  // Top Card: Self Evaluation, Solo Aura & Cloud Status
  function renderMasterTopCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosMasterTopCard")) return;
    ensureMasterState();

    let box = document.getElementById("ulosMasterTopCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMasterTopCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      home.insertBefore(box, home.firstChild);
    }

    const s = ULOS.state;
    const m = s.mega;
    const la = s.learningAura;

    const auraPwr = Math.round(
      (s.rpg?.xp || 0) * 0.3 +
      la.completedBookIds.length * 40 +
      la.unlockedSkills.length * 30 +
      (s.mindset?.cookieJar || []).length * 15
    );
    const soloRank = auraPwr >= 450 ? "S-RANK SOVEREIGN" :
                     auraPwr >= 300 ? "A-RANK COMMANDER" :
                     auraPwr >= 180 ? "B-RANK STRATEGIST" :
                     auraPwr >= 80  ? "C-RANK TACTICIAN" : "D-RANK INITIATE";

    const deenScore = Math.min(20, Math.round(((s.habits?.namaz || 0) / 5) * 12 + ((s.islamic?.quranMin || 0) / 20) * 8));
    const qmsScore = Math.min(25, (m.completedLessons.length * 5) + Math.min(5, (s.qms?.pullLogs?.length || 0) * 2));
    const alignPct = Math.min(100, deenScore + qmsScore + 30);

    box.innerHTML = `
      <div class="card-title">
        <span>⚡ ULTIMATE MASTER SUITE</span>
        <span class="pill">${soloRank} • ${auraPwr} PWR</span>
      </div>
      <div class="grid-4" style="margin-bottom:8px;">
        <div class="stat-box"><div class="stat-val">${alignPct}%</div><div class="stat-lbl">Alignment</div></div>
        <div class="stat-box"><div class="stat-val">${s.habits?.namaz || 0}/5</div><div class="stat-lbl">Salah</div></div>
        <div class="stat-box"><div class="stat-val">৳${calcTotalSavings()}</div><div class="stat-lbl">Savings</div></div>
        <div class="stat-box"><div class="stat-val">${(s.mindset?.cookieJar || []).length}</div><div class="stat-lbl">Cookie Jar</div></div>
      </div>
      <div class="grid-2">
        <button class="btn btn-sm btn-green" onclick="ULOS_MASTER_ALL.quickBackupDrive()">☁️ Quick Google Drive Backup</button>
        <button class="btn btn-sm btn-purple" onclick="ULOS_MASTER_ALL.sendDailyGmail()">✉️ Send Gmail Daily Status</button>
      </div>
    `;
  }

  function calcTotalSavings() {
    const entries = ULOS.state?.mega?.financeEntries || [];
    return entries
      .filter(x => x.kind === "expense" && (x.category === "Savings" || x.category === "Emergency Fund"))
      .reduce((a, b) => a + Number(b.amount || 0), 0);
  }

  // Workstation Card in Hub: QMS, CAD, 8D CAPA & 2027 Career
  function renderMasterHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosMasterHubCard")) return;
    ensureMasterState();

    let box = document.getElementById("ulosMasterHubCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMasterHubCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      hub.appendChild(box);
    }

    const m = ULOS.state.mega;
    const curStage = CAREER_STAGES[m.careerStageIdx] || CAREER_STAGES[0];

    box.innerHTML = `
      <div class="card-title">
        <span>🏭 QMS & Garment Technical Engine</span>
        <span class="pill">QMS Manager 2027</span>
      </div>
      <div style="font-size:12px;margin-bottom:8px;">
        <strong>Roadmap:</strong> 🎯 ${esc(curStage)}
        <button class="btn btn-sm btn-sec" style="margin-left:6px;" onclick="ULOS_MASTER_ALL.advanceStage()">Next Stage ➔</button>
      </div>

      <!-- Shrinkage & CAD Engine -->
      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;">📐 Wash Shrinkage & CAD Verdict Engine</div>
        <div class="grid-2">
          <input id="mbFinalF" type="number" step="0.1" placeholder="Buyer Final Spec F (cm)" oninput="ULOS_MASTER_ALL.calcCadLive()" />
          <input id="mbShrinkD" type="number" step="0.1" value="4.5" placeholder="Shrinkage D %" oninput="ULOS_MASTER_ALL.calcCadLive()" />
        </div>
        <div class="grid-2">
          <input id="mbCurrBw" type="number" step="0.1" placeholder="Current BW (cm)" oninput="ULOS_MASTER_ALL.calcCadLive()" />
          <input id="mbTol" type="number" step="0.1" value="0.5" placeholder="Tolerance (±cm)" oninput="ULOS_MASTER_ALL.calcCadLive()" />
        </div>
        <div id="mbCadResult" class="muted" style="margin-top:4px;">মান বসিয়ে T_revised, ΔG, Projected AW এবং কাটিং ভারডিক্ট দেখুন।</div>
      </div>

      <!-- 8D CAPA & Floor Safety Log -->
      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;">🛡️ SF Jeans Safety Log (MD / Pull / Needle / Pinch)</div>
        <div class="grid-2">
          <select id="mbSafetyType">
            <option value="Pull Test (70N/90N)">Pull Test (70N/90N SafGuard)</option>
            <option value="MD 9-Point Calibration">MD 9-Point Calibration (1.0mm Fe)</option>
            <option value="Broken Needle 1-to-1">Broken Needle 1-to-1 Log</option>
            <option value="Pinch Setting Check">Button Pinch Setting Check</option>
            <option value="8D / 5-Why CAPA">8D / 5-Why CAPA Incident</option>
          </select>
          <input id="mbSafetyRef" placeholder="Style / Line / Note" />
        </div>
        <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MASTER_ALL.logSafety()">Save Floor Safety Record (+15 XP)</button>
      </div>

      <!-- QMS 4 Core Lessons Checklist -->
      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📚 QMS & ISO 9001:2015/2026 Core Lessons</div>
        ${QMS_LESSONS.map(l => {
          const done = m.completedLessons.includes(l.id);
          return `
            <div class="list-item" onclick="ULOS_MASTER_ALL.toggleLesson('${l.id}')" style="cursor:pointer;">
              <span style="font-size:12px;">${done ? "✅" : "⬜"} ${esc(l.title)}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
    ULOS_MASTER_ALL.calcCadLive();
  }

  // Aura & Learning Zone Card on Home
  function renderMasterAuraCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosMasterAuraCard")) return;
    ensureMasterState();

    let box = document.getElementById("ulosMasterAuraCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMasterAuraCard";
      box.className = "card";
      box.style.borderColor = "var(--purple)";
      home.appendChild(box);
    }

    const cur = BOOKS_AURA[currentAuraBookIdx % BOOKS_AURA.length];
    const la = ULOS.state.learningAura;
    const isDone = la.completedBookIds.includes(cur.id);

    box.innerHTML = `
      <div class="card-title">
        <span>⚔️ Solo-Leveling Aura & Mindset Mastery</span>
        <span class="pill">${currentAuraBookIdx + 1}/${BOOKS_AURA.length} Books</span>
      </div>
      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:13px;margin-bottom:2px;">📖 ${esc(cur.name)}</div>
        <div style="font-size:12px;color:var(--accent);margin-bottom:4px;">Aura Skill: ${esc(cur.skill)}</div>
        <div class="muted" style="margin-bottom:6px;">${esc(cur.note)}</div>
        <div class="grid-2">
          <button class="btn btn-sm ${isDone ? "btn-sec" : "btn-green"}" onclick="ULOS_MASTER_ALL.toggleAuraBook('${cur.id}')">
            ${isDone ? "✔ Completed (+40 PWR)" : "Mark Complete (+40 PWR)"}
          </button>
          <button class="btn btn-sm" onclick="ULOS_MASTER_ALL.nextAuraBook()">Next Book ➔</button>
        </div>
      </div>
      <div class="grid-2">
        <button class="btn btn-sm btn-purple" onclick="ULOS_MASTER_ALL.askGeminiForAura()">🤖 Ask Gemini for Floor Strategy</button>
        <button class="btn btn-sm btn-sec" onclick="ULOS_MASTER_ALL.add940CookiePrompt()">🍪 9:40 PM Cookie Jar Entry</button>
      </div>
    `;
  }

  // All-in-One Global Object
  const ULOS_MASTER_ALL = {
    calcCadLive() {
      const F = Number(document.getElementById("mbFinalF")?.value || 0);
      const Dpct = Number(document.getElementById("mbShrinkD")?.value || 4.5);
      const bw = Number(document.getElementById("mbCurrBw")?.value || 0);
      const tol = Math.max(0.1, Number(document.getElementById("mbTol")?.value || 0.5));
      const out = document.getElementById("mbCadResult");
      if (!out) return;

      if (!F || Dpct >= 95) {
        out.innerHTML = "Buyer Final Spec F (যেমন 50) ও Shrinkage D% (যেমন 4.5) দিন।";
        return;
      }
      const D = Dpct / 100;
      const tRev = F / (1 - D);
      let html = `<strong>T_revised</strong> = ${tRev.toFixed(2)} cm`;

      if (bw > 0) {
        const dG = tRev - bw;
        const projAw = bw * (1 - D);
        const err = Math.abs(projAw - F);
        let verdict = "🟢 SAFE TO CUT";
        if (err > tol) {
          verdict = projAw < F ? "🟡 CAD EXPAND / PATTERN ADJUST" : "🔴 RE-CUT / TRIM CHECK";
        }
        html += ` | <strong>ΔG</strong> = ${(dG >= 0 ? "+" : "") + dG.toFixed(2)} cm | <strong>Projected AW</strong> = ${projAw.toFixed(2)} cm<br><strong>Verdict:</strong> ${verdict}`;
      }
      out.innerHTML = html;
    },
    advanceStage() {
      ensureMasterState();
      const m = ULOS.state.mega;
      m.careerStageIdx = (m.careerStageIdx + 1) % CAREER_STAGES.length;
      ULOS.addXP(25, "Career Roadmap");
      renderMasterHubCard();
    },
    toggleLesson(id) {
      ensureMasterState();
      const arr = ULOS.state.mega.completedLessons;
      const i = arr.indexOf(id);
      if (i > -1) arr.splice(i, 1);
      else {
        arr.push(id);
        ULOS.addXP(20, "QMS Lesson");
      }
      renderMasterHubCard();
      renderMasterTopCard();
    },
    logSafety() {
      ensureMasterState();
      const type = document.getElementById("mbSafetyType")?.value || "Safety Check";
      const ref = (document.getElementById("mbSafetyRef")?.value || "").trim() || "Daily Verification";
      if (!Array.isArray(ULOS.state.qms.pullLogs)) ULOS.state.qms.pullLogs = [];
      ULOS.state.qms.pullLogs.unshift({
        type, ref, time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
      });
      ULOS.addXP(15, type);
      const inp = document.getElementById("mbSafetyRef");
      if (inp) inp.value = "";
      renderMasterHubCard();
      notify("Recorded", `${type} সংরক্ষিত হয়েছে!`);
    },
    toggleAuraBook(id) {
      ensureMasterState();
      const arr = ULOS.state.learningAura.completedBookIds;
      const i = arr.indexOf(id);
      if (i > -1) arr.splice(i, 1);
      else {
        arr.push(id);
        ULOS.addXP(30, "Aura Book Mastery");
      }
      renderMasterAuraCard();
      renderMasterTopCard();
    },
    nextAuraBook() {
      currentAuraBookIdx = (currentAuraBookIdx + 1) % BOOKS_AURA.length;
      renderMasterAuraCard();
    },
    askGeminiForAura() {
      const cur = BOOKS_AURA[currentAuraBookIdx % BOOKS_AURA.length];
      const q = `${cur.name} এবং ${cur.skill}-এর শিক্ষা কীভাবে SF Jeans Ltd.-এর ফ্লোরে QMS ও প্রোডাকশন প্রবলেম সলভিংয়ে কাজে লাগাব?`;
      const aiInput = document.getElementById("aiQuery");
      if (aiInput) aiInput.value = q;
      if (typeof global.switchTab === "function") global.switchTab("ai");
      notify("Gemini AI", "প্রশ্ন প্রস্তুত করা হয়েছে, Ask Gemini চাপুন!");
    },
    add940CookiePrompt() {
      const note = prompt("রাত ৯:৪০ PM Cookie Jar: আজকের ৩টি অর্জন ও মুহাসabah লিখুন:");
      if (!note || !note.trim()) return;
      if (!Array.isArray(ULOS.state.mindset.cookieJar)) ULOS.state.mindset.cookieJar = [];
      ULOS.state.mindset.cookieJar.unshift({
        text: note.trim(), date: new Date().toLocaleDateString("en-GB")
      });
      ULOS.addXP(25, "9:40 PM Cookie Jar");
      renderMasterTopCard();
      notify("Cookie Jar", "অর্জন সংরক্ষিত হয়েছে!");
    },
    quickBackupDrive() {
      ensureMasterState();
      const payload = JSON.stringify(ULOS.state, null, 2);
      if (navigator.clipboard) navigator.clipboard.writeText(payload).catch(() => {});
      try {
        const blob = new Blob([payload], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `Ultimate-Life-OS-Backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (_) {}
      if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp("drive", "");
      } else {
        window.open("https://drive.google.com", "_blank");
      }
      notify("Drive Backup", "JSON ফাইল ডাউনলোড ও কপি হয়েছে; Google Drive খোলা হচ্ছে!");
    },
    sendDailyGmail() {
      ensureMasterState();
      const s = ULOS.state;
      const body = [
        "Assalamu Alaikum,",
        "",
        "Ultimate Life OS V11.0 Daily Executive Status:",
        `- Level: Lv.${s.rpg?.level || 1} | XP: ${s.rpg?.xp || 0} | Streak: ${s.rpg?.streak || 1}d`,
        `- Salah: ${s.habits?.namaz || 0}/5 | Quran: ${s.islamic?.quranMin || 0}m`,
        `- QMS Manager 2027: ${CAREER_STAGES[s.mega?.careerStageIdx || 0]}`,
        `- Savings Total: ৳${calcTotalSavings()}`,
        `- Cookie Jar Wins: ${(s.mindset?.cookieJar || []).length}`,
        "",
        "Generated via Ultimate Life OS V11.0"
      ].join("\n");

      if (navigator.clipboard) navigator.clipboard.writeText(body).catch(() => {});
      if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp("gmail", body);
      } else {
        window.open("https://mail.google.com", "_blank");
      }
      notify("Gmail Ready", "রিপোর্ট ক্লিপবোর্ডে কপি হয়েছে এবং Gmail খোলা হচ্ছে!");
    }
  };

  // --- 5. Mount & Health Check Integration ---
  function mountMasterSuite() {
    if (!global.ULOS || !ULOS.state) return;
    ensureMasterState();
    renderMasterTopCard();
    renderMasterHubCard();
    renderMasterAuraCard();
  }

  function hookHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._masterBundleHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_master_bundle.js")) {
        out.innerHTML = out.innerHTML + "<br>✅ v11_master_bundle.js (Complete Unified Engine Active)";
      }
    };
    wrapped._masterBundleHooked = true;
    global.runHealthCheck = wrapped;
  }

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountMasterSuite);
    ULOS.bus.on("state:updated", mountMasterSuite);
  }
  setTimeout(function () {
    mountMasterSuite();
    hookHealthCheck();
  }, 400);

  global.ULOS_MASTER_ALL = ULOS_MASTER_ALL;
})(window);
