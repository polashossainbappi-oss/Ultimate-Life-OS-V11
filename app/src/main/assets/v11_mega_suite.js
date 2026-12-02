/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — COMPLETE MEGA SUITE (v11_mega_suite.js)
   Zero-Edit Full System: QMS Lessons/5-Q Quiz/Stats | Career 5-Stage Roadmap
   Full Finance & Budget & Chart | 4-Day Gym/Weight/Food/Smoke | Family
   Mindset (3-Sec Rule/Emotion/Focus/9:40 PM Cookie Jar) | Reminders & Reports
   EN/BN Toggle | Dark/Light Theme | Search/Filter | Edit & Delete Confirm
   ========================================================================== */
(function (global) {
  "use strict";

  const QMS_LESSONS = [
    {
      id: "L1",
      titleEn: "ISO 9001:2015 & 2026 Process & Risk Thinking",
      titleBn: "ISO 9001:2015 ও 2026 প্রসেস ও রিস্ক থিংকিং",
      noteEn: "Map inputs, activities, outputs, KPIs, and prevent non-conformities at source.",
      noteBn: "ইনপুট, প্রসেস, আউটপুট ও KPI নির্ধারণ করে শুরুতেই নন-কনফরমিটি প্রতিরোধ করুন।"
    },
    {
      id: "L2",
      titleEn: "CAPA: 5-Why, Fishbone & 8D Root Cause",
      titleBn: "CAPA: ৫-হোয়াই, ফিশবোন ও ৮ডি রুট কজ",
      noteEn: "Separate containment, true root cause, corrective action, and effectiveness check.",
      noteBn: "তাৎক্ষণিক কন্টেইনমেন্ট, আসল রুট কজ, কারেক্টিভ অ্যাকশন ও কার্যকারিতা যাচাই আলাদা রাখুন।"
    },
    {
      id: "L3",
      titleEn: "Product Safety: Metal Detector, Needle & Pull Test",
      titleBn: "প্রোডাক্ট সেফটি: মেটাল ডিটেক্টর, নিডল ও পুল টেস্ট",
      noteEn: "Verify sensitivity with test pieces, enforce 1-for-1 broken needle control, and log pull force.",
      noteBn: "টেস্ট পিস দিয়ে সেনসিটিভিটি যাচাই, ১-ফর-১ নিডল কন্ট্রোল এবং পুল ফোর্স লগ রাখুন।"
    },
    {
      id: "L4",
      titleEn: "Compliance: AQL 2859-1, CPSIA, REACH & EN 14682",
      titleBn: "কমপ্লায়েন্স: AQL 2859-1, CPSIA, REACH ও EN 14682",
      noteEn: "Apply sampling plans, chemical/heavy-metal limits, and cord safety rules accurately.",
      noteBn: "স্যাম্পলিং প্ল্যান, কেমিক্যাল সীমা ও কর্ড সেফটি নিয়ম সঠিকভাবে প্রয়োগ করুন।"
    }
  ];

  const DAILY_FIVE_QUIZ = [
    {
      qEn: "Which is essential before closing a CAPA?",
      qBn: "CAPA ক্লোজ করার আগে কোনটি অপরিহার্য?",
      optsEn: ["Effectiveness verification", "Deleting old logs", "Skipping root cause"],
      optsBn: ["কার্যকারিতা যাচাই (Effectiveness Check)", "পুরোনো লগ মোছা", "রুট কজ বাদ দেওয়া"],
      ans: 0
    },
    {
      qEn: "If a broken needle part is missing, what must happen first?",
      qBn: "ভাঙা নিডলের অংশ না পাওয়া গেলে প্রথম কাজ কী?",
      optsEn: ["Quarantine & scan lot", "Ignore till weekend", "Continue sewing"],
      optsBn: ["লট কোয়ারেন্টাইন ও স্ক্যান করা", "সপ্তাহান্ত পর্যন্ত অপেক্ষা", "সেলাই চালিয়ে যাওয়া"],
      ans: 0
    },
    {
      qEn: "Best way to control impulse spending?",
      qBn: "ইমপাল্স খরচ নিয়ন্ত্রণের কার্যকর উপায় কী?",
      optsEn: ["Budget + cooling-off & savings target", "Spend first, count later", "No category tracking"],
      optsBn: ["বাজেট + কুলিং-অফ ও সেভিংস লক্ষ্য", "আগে খরচ পরে হিসাব", "ক্যাটাগরি ছাড়া খরচ"],
      ans: 0
    },
    {
      qEn: "What helps consistency in habits & mindset?",
      qBn: "অভ্যাস ও মাইন্ডসেটে ধারাবাহিকতা আনে কী?",
      optsEn: ["Small daily steps + 9:40 PM reflection", "Irregular bursts only", "Ignoring weak areas"],
      optsBn: ["ছোট দৈনিক ধাপ + রাত ৯:৪০-এ রিফ্লেকশন", "শুধু হঠাৎ বেশি কাজ", "দুর্বল দিক উপেক্ষা"],
      ans: 0
    },
    {
      qEn: "Key trait for advancing toward QMS Manager?",
      qBn: "QMS ম্যানেজার হওয়ার পথে মূল শক্তি কী?",
      optsEn: ["Data-backed audits, coaching & system reliability", "Guesswork & blame", "Avoiding documentation"],
      optsBn: ["ডেটাভিত্তিক অডিট, কোচিং ও সিস্টেম নির্ভরযোগ্যতা", "অনুমান ও দোষারোপ", "ডকুমেন্টেশন এড়ানো"],
      ans: 0
    }
  ];

  const CAREER_STAGES = [
    "Executive Product Safety",
    "Senior Executive",
    "Assistant Manager",
    "Manager",
    "QMS Manager"
  ];

  const EXP_CATEGORIES = [
    "Family Support",
    "Personal Expenses",
    "Food Expenses",
    "Transport",
    "Savings",
    "Emergency Fund"
  ];

  let activeMegaSection = "qms";
  let lang = "bn";
  let lightMode = false;
  let searchFilter = "";
  let quizIndex = 0;
  let quizScore = 0;
  let quizFeedback = "";
  let editingId = null;
  let editingType = null;

  const MOTIVATIONS = [
    { bn: "আজকের ছোট শৃঙ্খলাই আগামী দিনের বড় সাফল্য ও শান্তি তৈরি করে।", en: "Small daily discipline today builds tomorrow's mastery and peace." },
    { bn: "নিয়ত পরিষ্কার রাখুন, সিস্টেম মেনে চলুন এবং ধৈর্যের সাথে এগিয়ে যান।", en: "Keep intentions pure, follow the system, and progress with patience." },
    { bn: "রাত ৯:৪০-এ নিজের কাজের হিসাব নিন—নিজেকে আরও উন্নত করুন।", en: "At 9:40 PM, review your day and sharpen your next step." }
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

  function t(bnText, enText) {
    return lang === "bn" ? bnText : enText;
  }

  function ensureMegaState() {
    const s = ULOS.state;
    if (!s.mega) {
      s.mega = {
        completedLessons: [],
        learningNotes: [],
        quizHistory: [],
        careerStageIdx: 0,
        careerTargetNote: "QMS Manager by 2027",
        salary: 0,
        extraIncome: 0,
        monthlyBudget: 0,
        savingsGoal: 200000,
        daughterGoal: 200000,
        financeEntries: [],
        fitnessLogs: [],
        familyLogs: [],
        mindsetLogs: [],
        reminders: [
          { id: "rem_1", title: "Daily Routine & Salah", time: "06:30", enabled: true },
          { id: "rem_2", title: "QMS Learning & Safety Check", time: "10:00", enabled: true },
          { id: "rem_3", title: "Workout & Reading", time: "20:30", enabled: true },
          { id: "rem_4", title: "9:40 PM Cookie Jar & Reflection", time: "21:40", enabled: true }
        ],
        monthlyReviews: []
      };
    }
    const m = s.mega;
    if (!Array.isArray(m.completedLessons)) m.completedLessons = [];
    if (!Array.isArray(m.learningNotes)) m.learningNotes = [];
    if (!Array.isArray(m.quizHistory)) m.quizHistory = [];
    if (!Array.isArray(m.financeEntries)) m.financeEntries = [];
    if (!Array.isArray(m.fitnessLogs)) m.fitnessLogs = [];
    if (!Array.isArray(m.familyLogs)) m.familyLogs = [];
    if (!Array.isArray(m.mindsetLogs)) m.mindsetLogs = [];
    if (!Array.isArray(m.reminders)) m.reminders = [];
    if (!Array.isArray(m.monthlyReviews)) m.monthlyReviews = [];
  }

  function typingInside(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function notifyUser(title, msg) {
    if (global.ULOS && ULOS.bus) {
      ULOS.bus.emit("toast", { title, msg });
    }
    if (global.ULOS && ULOS.native && typeof ULOS.native.notify === "function") {
      try { ULOS.native.notify(title, msg); } catch (_) {}
    }
  }

  function calcFinanceSummary() {
    const m = ULOS.state.mega;
    const baseInc = Number(m.salary || 0) + Number(m.extraIncome || 0);
    let entryIncome = 0;
    let expenseByCat = {};
    EXP_CATEGORIES.forEach(c => { expenseByCat[c] = 0; });

    let totalExpense = 0;
    let totalSavingsAdded = 0;

    (m.financeEntries || []).forEach(item => {
      const amt = Number(item.amount || 0);
      if (item.kind === "income") {
        entryIncome += amt;
      } else {
        totalExpense += amt;
        const cat = EXP_CATEGORIES.includes(item.category) ? item.category : "Personal Expenses";
        expenseByCat[cat] = (expenseByCat[cat] || 0) + amt;
        if (cat === "Savings" || cat === "Emergency Fund") {
          totalSavingsAdded += amt;
        }
      }
    });

    const totalIncome = baseInc + entryIncome;
    const remaining = totalIncome - totalExpense;
    const budget = Number(m.monthlyBudget || 0);
    const budgetDiff = budget > 0 ? budget - totalExpense : 0;

    return {
      totalIncome,
      totalExpense,
      remaining,
      budget,
      budgetDiff,
      totalSavingsAdded,
      expenseByCat
    };
  }

  function applyThemeVisual() {
    document.body.style.filter = lightMode ? "invert(0.92) hue-rotate(180deg)" : "";
  }

  function renderTopControlsCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingInside("ulosMegaTopBar")) return;
    ensureMegaState();

    let box = document.getElementById("ulosMegaTopBar");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMegaTopBar";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      home.insertBefore(box, home.firstChild);
    }

    const dayIdx = new Date().getDate() % MOTIVATIONS.length;
    const mot = MOTIVATIONS[dayIdx];
    const doneTasks = (ULOS.state.tasks || []).filter(x => x.done).length;
    const totalTasks = (ULOS.state.tasks || []).length;
    const autoPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    box.innerHTML = `
      <div class="card-title">
        <span>${t("⚡ মাস্টার কন্ট্রোল ও প্রোগ্রেস", "⚡ Master Control & Progress")}</span>
        <span class="pill">${t("দৈনিক অগ্রগতি", "Daily Progress")}: ${autoPct}%</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">💡 ${esc(lang === "bn" ? mot.bn : mot.en)}</div>
      <div class="grid-2">
        <button class="btn btn-sm btn-sec" onclick="ULOS_MEGA.toggleLang()">
          ${lang === "bn" ? "🌐 Switch to English" : "🌐 বাংলায় পরিবর্তন"}
        </button>
        <button class="btn btn-sm btn-sec" onclick="ULOS_MEGA.toggleTheme()">
          ${lightMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>
      <div class="grid-2" style="margin-top:6px;">
        <button class="btn btn-sm btn-green" onclick="ULOS_MEGA.refreshDashboard()">🔄 ${t("ড্যাশবোর্ড রিফ্রেশ", "Refresh Dashboard")}</button>
        <button class="btn btn-sm btn-purple" onclick="ULOS_MEGA.requestNotifPerm()">🔔 ${t("নোটিফিকেশন অনুমতি", "Notification Perm")}</button>
      </div>
    `;
  }

  function renderMegaWorkspaceCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingInside("ulosMegaWorkspace")) return;
    ensureMegaState();

    let box = document.getElementById("ulosMegaWorkspace");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMegaWorkspace";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      hub.appendChild(box);
    }

    const m = ULOS.state.mega;
    const fin = calcFinanceSummary();
    const quizItem = DAILY_FIVE_QUIZ[quizIndex % DAILY_FIVE_QUIZ.length];
    const lessonPct = Math.round((m.completedLessons.length / QMS_LESSONS.length) * 100);
    const goalPct = Math.min(100, Math.round((Math.max(0, fin.totalSavingsAdded) / Math.max(1, Number(m.savingsGoal || 200000))) * 100));

    const tabsHtml = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px;">
        <button class="btn btn-sm ${activeMegaSection === "qms" ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.setSec('qms')">📘 QMS & Quiz</button>
        <button class="btn btn-sm ${activeMegaSection === "career" ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.setSec('career')">🚀 Career 2027</button>
        <button class="btn btn-sm ${activeMegaSection === "finance" ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.setSec('finance')">💰 Finance</button>
        <button class="btn btn-sm ${activeMegaSection === "fitness" ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.setSec('fitness')">🏋️ Fitness</button>
        <button class="btn btn-sm ${activeMegaSection === "family" ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.setSec('family')">👨‍👩‍👧 Family & Mind</button>
        <button class="btn btn-sm ${activeMegaSection === "report" ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.setSec('report')">📑 Reminders & Rep</button>
      </div>
      <input id="megaSearchInp" value="${esc(searchFilter)}" oninput="ULOS_MEGA.setSearch(this.value)" placeholder="${t("রেকর্ড সার্চ বা ফিল্টার করুন...", "Search or filter records...")}" />
    `;

    let bodyHtml = "";

    if (activeMegaSection === "qms") {
      const filteredNotes = m.learningNotes.filter(n => !searchFilter || n.text.toLowerCase().includes(searchFilter.toLowerCase()));
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">
            ${t("লেসন ট্র্যাকিং", "Lesson Tracking")} (${m.completedLessons.length}/${QMS_LESSONS.length} • ${lessonPct}%)
          </div>
          ${QMS_LESSONS.map(ls => {
            const done = m.completedLessons.includes(ls.id);
            const title = lang === "bn" ? ls.titleBn : ls.titleEn;
            const note = lang === "bn" ? ls.noteBn : ls.noteEn;
            return `
              <div style="padding:6px;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:4px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong style="font-size:12px;">${done ? "✅" : "⬜"} ${esc(ls.id)}: ${esc(title)}</strong>
                  <button class="btn btn-sm ${done ? "btn-sec" : "btn-green"}" onclick="ULOS_MEGA.toggleLesson('${ls.id}')">
                    ${done ? t("সম্পন্ন", "Done") : t("টিক দিন", "Complete")}
                  </button>
                </div>
                <div class="muted" style="margin-top:3px;">${esc(note)}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:4px;">${t("লার্নিং নোটস", "Learning Notes")}</div>
          <div class="grid-2">
            <input id="megaNoteInp" placeholder="${t("নতুন QMS/সেফটি নোট লিখুন...", "Write QMS/safety note...")}" />
            <button class="btn btn-sm btn-green" onclick="ULOS_MEGA.saveNote()">${editingId && editingType === "note" ? t("আপডেট নোট", "Update Note") : t("নোট সংরক্ষণ", "Save Note")}</button>
          </div>
          ${filteredNotes.length ? filteredNotes.slice(0, 5).map(n => `
            <div class="list-item">
              <span style="font-size:12px;">📝 ${esc(n.text)} <span class="muted">(${esc(n.date)})</span></span>
              <span style="display:flex;gap:4px;">
                <button class="btn btn-sm btn-sec" onclick="ULOS_MEGA.startEditNote('${n.id}')">✏️</button>
                <button class="btn btn-sm btn-red" onclick="ULOS_MEGA.confirmDelete('note','${n.id}')">🗑️</button>
              </span>
            </div>
          `).join("") : `<div class="muted">${t("কোনো লার্নিং নোট নেই।", "No learning notes yet.")}</div>`}
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:4px;">
            ${t("দৈনিক ৫-প্রশ্ন কুইজ", "Daily 5-Question Quiz")} (${t("স্কোর", "Score")}: ${quizScore}/${DAILY_FIVE_QUIZ.length} • ${t("হিস্ট্রি", "History")}: ${m.quizHistory.length})
          </div>
          <div style="font-size:12px;margin-bottom:6px;"><strong>Q${quizIndex + 1}:</strong> ${esc(lang === "bn" ? quizItem.qBn : quizItem.qEn)}</div>
          ${(lang === "bn" ? quizItem.optsBn : quizItem.optsEn).map((op, idx) => `
            <button class="btn btn-sm btn-sec btn-full" style="text-align:left;margin-bottom:4px;" onclick="ULOS_MEGA.answerFiveQuiz(${idx})">
              ${String.fromCharCode(65 + idx)}. ${esc(op)}
            </button>
          `).join("")}
          <div class="muted" style="margin-top:4px;">${esc(quizFeedback || t("উত্তর নির্বাচন করুন।", "Select an answer."))}</div>
          <button class="btn btn-sm" style="margin-top:6px;" onclick="ULOS_MEGA.nextFiveQuiz()">${t("পরবর্তী প্রশ্ন", "Next Question")} →</button>
        </div>
      `;
    } else if (activeMegaSection === "career") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">
            ${t("ক্যারিয়ার রোডম্যাপ (২০২৭ QMS ম্যানেজার)", "Career Roadmap (QMS Manager)")}
          </div>
          ${CAREER_STAGES.map((st, idx) => {
            const active = idx <= m.careerStageIdx;
            return `
              <div class="list-item" onclick="ULOS_MEGA.setCareerStage(${idx})" style="cursor:pointer;">
                <span style="font-size:12px;">${active ? "🏆" : "⬜"} ${idx + 1}. ${esc(st)}</span>
                <span class="pill">${idx === m.careerStageIdx ? t("বর্তমান", "Current") : (active ? t("অর্জিত", "Cleared") : t("পরবর্তী", "Next"))}</span>
              </div>
            `;
          }).join("")}
          <input id="megaCareerNote" value="${esc(m.careerTargetNote)}" onchange="ULOS_MEGA.saveCareerNote(this.value)" placeholder="${t("ক্যারিয়ার লক্ষ্য বা অডিট টার্গেট...", "Career target or audit goal...")}" />
        </div>
      `;
    } else if (activeMegaSection === "finance") {
      const filteredFin = m.financeEntries.filter(f => !searchFilter || (f.title + " " + f.category).toLowerCase().includes(searchFilter.toLowerCase()));
      bodyHtml = `
        <div class="grid-4" style="margin-bottom:8px;">
          <div class="stat-box"><div class="stat-val">৳${fin.totalIncome}</div><div class="stat-lbl">${t("মোট আয়", "Income")}</div></div>
          <div class="stat-box"><div class="stat-val">৳${fin.totalExpense}</div><div class="stat-lbl">${t("মোট ব্যয়", "Expense")}</div></div>
          <div class="stat-box"><div class="stat-val">৳${fin.remaining}</div><div class="stat-lbl">${t("অবশিষ্ট", "Balance")}</div></div>
          <div class="stat-box"><div class="stat-val">${goalPct}%</div><div class="stat-lbl">${t("সেভিংস গোল", "Goal")}</div></div>
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("মাসিক বেতন, অতিরিক্ত আয় ও বাজেট", "Monthly Salary, Extra Income & Budget")}</div>
          <div class="grid-2">
            <input id="finSalaryInp" type="number" value="${esc(m.salary)}" placeholder="${t("মাসিক বেতন (৳)", "Monthly Salary")}" />
            <input id="finExtraInp" type="number" value="${esc(m.extraIncome)}" placeholder="${t("অতিরিক্ত আয় (৳)", "Additional Income")}" />
          </div>
          <div class="grid-2">
            <input id="finBudgetInp" type="number" value="${esc(m.monthlyBudget)}" placeholder="${t("মাসিক বাজেট (৳)", "Monthly Budget")}" />
            <input id="finGoalInp" type="number" value="${esc(m.savingsGoal)}" placeholder="${t("সেভিংস গোল (৳)", "Savings Goal")}" />
          </div>
          <button class="btn btn-sm btn-full" onclick="ULOS_MEGA.saveFinanceConfig()">${t("আয় ও বাজেট আপডেট করুন", "Save Salary & Budget")}</button>
          <div class="muted" style="margin-top:4px;">
            ${fin.budget > 0 ? `${t("বাজেট অবশিষ্ট", "Budget Left")}: <strong>৳${fin.budgetDiff}</strong>` : t("বাজেট নির্ধারণ করলে অবশিষ্ট বাজেট দেখাবে।", "Set monthly budget to track remaining budget.")}
          </div>
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("আয় / ব্যয় এন্ট্রি (ক্যাটাগরি অনুযায়ী)", "Income / Expense Entry")}</div>
          <div class="grid-2">
            <select id="finKindSel">
              <option value="expense">${t("ব্যয় (Expense)", "Expense")}</option>
              <option value="income">${t("আয় (Income)", "Income")}</option>
            </select>
            <select id="finCatSel">
              ${EXP_CATEGORIES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
            </select>
          </div>
          <div class="grid-2">
            <input id="finTitleInp" placeholder="${t("বিবরণ (যেমন: রিক্সা/বাস, বাজার, আম্মা-আব্বা)", "Description")}" />
            <input id="finAmtInp" type="number" placeholder="${t("পরিমাণ (৳)", "Amount")}" />
          </div>
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MEGA.saveFinanceEntry()">
            ${editingId && editingType === "fin" ? t("এন্ট্রি আপডেট করুন", "Update Entry") : t("এন্ট্রি যুক্ত করুন", "Add Entry")}
          </button>
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:4px;">${t("আয় বনাম ব্যয় ও ক্যাটাগরি চার্ট", "Income vs Expense & Category Breakdown")}</div>
          <div class="muted">
            Income (৳${fin.totalIncome}) vs Expense (৳${fin.totalExpense})<br>
            ${EXP_CATEGORIES.map(c => `• ${esc(c)}: <strong>৳${fin.expenseByCat[c] || 0}</strong>`).join(" | ")}
          </div>
        </div>

        ${filteredFin.length ? filteredFin.slice(0, 6).map(item => `
          <div class="list-item">
            <span style="font-size:12px;">${item.kind === "income" ? "🟢 +" : "🔴 -"}৳${esc(item.amount)} [${esc(item.category)}] — ${esc(item.title)}</span>
            <span style="display:flex;gap:4px;">
              <button class="btn btn-sm btn-sec" onclick="ULOS_MEGA.startEditFin('${item.id}')">✏️</button>
              <button class="btn btn-sm btn-red" onclick="ULOS_MEGA.confirmDelete('fin','${item.id}')">🗑️</button>
            </span>
          </div>
        `).join("") : `<div class="muted">${t("কোনো ফিন্যান্স এন্ট্রি নেই।", "No finance records yet.")}</div>`}
      `;
    } else if (activeMegaSection === "fitness") {
      const filteredFit = m.fitnessLogs.filter(f => !searchFilter || f.summary.toLowerCase().includes(searchFilter.toLowerCase()));
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("৪-দিনের জিম, ওজন, পানি, ঘুম, ধূমপান ও খাবার লগ", "4-Day Gym, Weight, Water, Sleep, Smoking & Food Log")}</div>
          <div class="grid-2">
            <select id="fitDaySel">
              <option value="Day 1 (Push/Upper)">Day 1 (Push / Upper)</option>
              <option value="Day 2 (Pull/Back)">Day 2 (Pull / Back)</option>
              <option value="Day 3 (Legs/Core)">Day 3 (Legs / Core)</option>
              <option value="Day 4 (Full/Conditioning)">Day 4 (Full / Conditioning)</option>
            </select>
            <input id="fitWeightInp" type="number" step="0.1" placeholder="${t("ওজন (কেজি, যেমন 73)", "Weight (kg)")}" />
          </div>
          <div class="grid-2">
            <input id="fitSleepInp" type="number" step="0.5" placeholder="${t("ঘুম (ঘণ্টা, যেমন 7)", "Sleep (hrs)")}" />
            <input id="fitSmokeInp" type="number" placeholder="${t("ধূমপান সংখ্যা (0 = Best)", "Smoking count")}" />
          </div>
          <input id="fitFoodInp" placeholder="${t("আজকের খাবার ও প্রোটিন নোট...", "Daily food & protein note...")}" />
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MEGA.saveFitnessLog()">${t("ফিটনেস লগ সংরক্ষণ (+15 XP)", "Save Fitness Log (+15 XP)")}</button>
          <div style="margin-top:8px;">
            ${filteredFit.length ? filteredFit.slice(0, 5).map(x => `
              <div class="list-item">
                <span style="font-size:12px;">🏋️ ${esc(x.summary)} <span class="muted">(${esc(x.date)})</span></span>
                <button class="btn btn-sm btn-red" onclick="ULOS_MEGA.confirmDelete('fit','${x.id}')">🗑️</button>
              </div>
            `).join("") : `<div class="muted">${t("কোনো ওয়ার্কআউট/ফিটনেস হিস্ট্রি নেই।", "No workout history yet.")}</div>`}
          </div>
        </div>
      `;
    } else if (activeMegaSection === "family") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("পরিবার ও সন্তানের ভবিষ্যৎ সেভিংস", "Family & Daughter Future Savings")}</div>
          <div class="grid-2">
            <input id="famGoalAmtInp" type="number" value="${esc(m.daughterGoal)}" placeholder="${t("মেয়ের ফিউচার লক্ষ্য (৳)", "Daughter Goal (৳)")}" />
            <input id="famActInp" placeholder="${t("পরিবারের সময় / দায়িত্ব / বিশেষ দিন...", "Family time / date / note...")}" />
          </div>
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MEGA.saveFamilyLog()">${t("পরিবার লগ সংরক্ষণ", "Save Family Entry")}</button>
          ${m.familyLogs.slice(0, 4).map(f => `
            <div class="list-item">
              <span style="font-size:12px;">❤️ ${esc(f.text)} <span class="muted">(${esc(f.date)})</span></span>
              <button class="btn btn-sm btn-red" onclick="ULOS_MEGA.confirmDelete('fam','${f.id}')">🗑️</button>
            </div>
          `).join("")}
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("মাইন্ডসেট (৩-সেকেন্ড রুল, ইমোশন, ফোকাস ও ৯:৪০ PM)", "Mindset (3-Sec Rule, Emotion, Focus & 9:40 PM)")}</div>
          <div class="grid-2">
            <select id="mindTypeSel">
              <option value="3-Second Rule">3-Second Rule</option>
              <option value="Emotion Control">Emotion Control</option>
              <option value="Deep Focus">Deep Focus</option>
              <option value="9:40 PM Cookie Jar">9:40 PM Cookie Jar</option>
              <option value="Weekly Self-Review">Weekly Self-Review</option>
            </select>
            <input id="mindTextInp" placeholder="${t("রিফ্লেকশন বা অর্জন লিখুন...", "Reflection or win note...")}" />
          </div>
          <button class="btn btn-sm btn-purple btn-full" onclick="ULOS_MEGA.saveMindsetLog()">${t("মাইন্ডসেট লগ সংরক্ষণ (+15 XP)", "Save Mindset Log (+15 XP)")}</button>
          ${m.mindsetLogs.slice(0, 4).map(k => `
            <div class="list-item">
              <span style="font-size:12px;">🧠 [${esc(k.type)}] ${esc(k.text)} <span class="muted">(${esc(k.date)})</span></span>
              <button class="btn btn-sm btn-red" onclick="ULOS_MEGA.confirmDelete('mind','${k.id}')">🗑️</button>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("রিমাইন্ডার ও কাস্টম অ্যালার্ট সেটিংস", "Reminders & Custom Alert Settings")}</div>
          ${m.reminders.map(r => `
            <div class="list-item">
              <span style="font-size:12px;">⏰ ${esc(r.title)} (${esc(r.time)})</span>
              <button class="btn btn-sm ${r.enabled ? "btn-green" : "btn-sec"}" onclick="ULOS_MEGA.toggleReminder('${r.id}')">
                ${r.enabled ? "ON" : "OFF"}
              </button>
            </div>
          `).join("")}
          <div class="grid-2" style="margin-top:6px;">
            <input id="remTitleInp" placeholder="${t("নতুন রিমাইন্ডার...", "New reminder title...")}" />
            <input id="remTimeInp" type="time" />
          </div>
          <button class="btn btn-sm btn-full" onclick="ULOS_MEGA.addReminder()">${t("রিমাইন্ডার যোগ করুন", "Add Reminder")}</button>
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;">
          <div style="font-weight:700;font-size:12px;margin-bottom:6px;">${t("মাসিক সমন্বিত রিপোর্ট (হ্যাবিট, QMS, অর্থ, ফিটনেস, ক্যারিয়ার)", "Comprehensive Monthly Report")}</div>
          <input id="repImproveInp" placeholder="${t("পরবর্তী মাসের উন্নয়ন পরিকল্পনা...", "Next month improvement plan...")}" />
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MEGA.generateFullMonthlyReport()">${t("মাসিক রিপোর্ট তৈরি ও কপি করুন", "Generate & Copy Monthly Report")}</button>
          <div id="megaMonthlyBox" class="muted" style="margin-top:8px;white-space:pre-wrap;">${esc(m.lastGeneratedReport || t("রিপোর্ট তৈরি করতে উপরের বাটনে চাপুন।", "Tap button above to generate monthly report."))}</div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="card-title">
        <span>🧩 ${t("আল্টিমেট লাইফ ওএস সম্পূর্ণ স্যুট", "Ultimate Life OS Complete Suite")}</span>
        <span class="pill">V11.0</span>
      </div>
      ${tabsHtml}
      ${bodyHtml}
    `;
  }

  function mountMegaSuite() {
    if (!global.ULOS || !ULOS.state) return;
    ensureMegaState();
    applyThemeVisual();
    renderTopControlsCard();
    renderMegaWorkspaceCard();
  }

  const ULOS_MEGA = {
    setSec(sec) {
      activeMegaSection = sec;
      renderMegaWorkspaceCard();
    },
    setSearch(val) {
      searchFilter = val || "";
      renderMegaWorkspaceCard();
    },
    toggleLang() {
      lang = lang === "bn" ? "en" : "bn";
      mountMegaSuite();
      notifyUser("Language", lang === "bn" ? "বাংলা সক্রিয় হয়েছে" : "English active");
    },
    toggleTheme() {
      lightMode = !lightMode;
      applyThemeVisual();
      mountMegaSuite();
      notifyUser("Theme", lightMode ? "Light Mode ON" : "Dark Mode ON");
    },
    refreshDashboard() {
      ULOS.save(false);
      if (global.render) global.render();
      mountMegaSuite();
      notifyUser("Refreshed", t("ডেটা অক্ষত রেখে ড্যাশবোর্ড রিফ্রেশ হয়েছে!", "Dashboard refreshed without data loss!"));
    },
    requestNotifPerm() {
      if ("Notification" in global) {
        Notification.requestPermission().then(perm => {
          notifyUser("Notification", "Permission: " + perm);
        }).catch(() => {
          notifyUser("Notification", t("অ্যান্ড্রয়েড সেটিংস থেকে নোটিফিকেশন অনুমতি দিন।", "Check Android app notification settings."));
        });
      } else {
        notifyUser("Notification", t("ইন-অ্যাপ রিমাইন্ডার সক্রিয় আছে।", "In-app reminders are active."));
      }
    },
    toggleLesson(id) {
      ensureMegaState();
      const arr = ULOS.state.mega.completedLessons;
      const pos = arr.indexOf(id);
      if (pos > -1) {
        arr.splice(pos, 1);
        ULOS.save();
      } else {
        arr.push(id);
        ULOS.addXP(15, "Lesson Completed");
      }
      renderMegaWorkspaceCard();
    },
    saveNote() {
      ensureMegaState();
      const inp = document.getElementById("megaNoteInp");
      const text = (inp?.value || "").trim();
      if (!text) return notifyUser("Validation", t("নোট খালি রাখা যাবে না।", "Note cannot be empty."));
      if (editingId && editingType === "note") {
        const target = ULOS.state.mega.learningNotes.find(x => x.id === editingId);
        if (target) target.text = text;
        editingId = null;
        editingType = null;
        ULOS.save();
      } else {
        ULOS.state.mega.learningNotes.unshift({
          id: "note_" + Date.now(),
          text,
          date: new Date().toLocaleDateString("en-GB")
        });
        ULOS.addXP(10, "Learning Note");
      }
      if (inp) inp.value = "";
      renderMegaWorkspaceCard();
    },
    startEditNote(id) {
      const target = ULOS.state.mega.learningNotes.find(x => x.id === id);
      if (!target) return;
      editingId = id;
      editingType = "note";
      renderMegaWorkspaceCard();
      const inp = document.getElementById("megaNoteInp");
      if (inp) inp.value = target.text;
    },
    answerFiveQuiz(idx) {
      ensureMegaState();
      const item = DAILY_FIVE_QUIZ[quizIndex % DAILY_FIVE_QUIZ.length];
      if (idx === item.ans) {
        quizScore++;
        quizFeedback = t("✅ সঠিক উত্তর!", "✅ Correct answer!");
        ULOS.addXP(10, "Quiz Point");
      } else {
        quizFeedback = t("❌ সঠিক উত্তর ছিল A।", "❌ Correct answer was A.");
      }
      if ((quizIndex % DAILY_FIVE_QUIZ.length) === DAILY_FIVE_QUIZ.length - 1) {
        ULOS.state.mega.quizHistory.unshift({
          score: quizScore,
          total: DAILY_FIVE_QUIZ.length,
          date: new Date().toISOString().slice(0, 10)
        });
        ULOS.save();
      }
      renderMegaWorkspaceCard();
    },
    nextFiveQuiz() {
      quizIndex = (quizIndex + 1) % DAILY_FIVE_QUIZ.length;
      if (quizIndex === 0) quizScore = 0;
      quizFeedback = "";
      renderMegaWorkspaceCard();
    },
    setCareerStage(idx) {
      ensureMegaState();
      ULOS.state.mega.careerStageIdx = idx;
      ULOS.addXP(20, "Career Stage Updated");
      renderMegaWorkspaceCard();
    },
    saveCareerNote(val) {
      ensureMegaState();
      ULOS.state.mega.careerTargetNote = (val || "").trim();
      ULOS.save();
    },
    saveFinanceConfig() {
      ensureMegaState();
      const m = ULOS.state.mega;
      m.salary = Math.max(0, Number(document.getElementById("finSalaryInp")?.value || 0));
      m.extraIncome = Math.max(0, Number(document.getElementById("finExtraInp")?.value || 0));
      m.monthlyBudget = Math.max(0, Number(document.getElementById("finBudgetInp")?.value || 0));
      m.savingsGoal = Math.max(1, Number(document.getElementById("finGoalInp")?.value || 200000));
      ULOS.save();
      renderMegaWorkspaceCard();
      notifyUser("Finance", t("আয়, বাজেট ও লক্ষ্য সংরক্ষিত হয়েছে।", "Salary, budget & goal saved."));
    },
    saveFinanceEntry() {
      ensureMegaState();
      const kind = document.getElementById("finKindSel")?.value || "expense";
      const category = document.getElementById("finCatSel")?.value || "Personal Expenses";
      const title = (document.getElementById("finTitleInp")?.value || "").trim();
      const amount = Number(document.getElementById("finAmtInp")?.value || 0);
      if (!title || amount <= 0) {
        return notifyUser("Validation", t("সঠিক বিবরণ ও টাকার পরিমাণ দিন।", "Enter valid description and positive amount."));
      }
      if (editingId && editingType === "fin") {
        const rec = ULOS.state.mega.financeEntries.find(x => x.id === editingId);
        if (rec) { rec.kind = kind; rec.category = category; rec.title = title; rec.amount = amount; }
        editingId = null;
        editingType = null;
        ULOS.save();
      } else {
        ULOS.state.mega.financeEntries.unshift({
          id: "fin_" + Date.now(),
          kind,
          category,
          title,
          amount,
          date: new Date().toLocaleDateString("en-GB")
        });
        ULOS.addXP(10, "Finance Log");
      }
      document.getElementById("finTitleInp").value = "";
      document.getElementById("finAmtInp").value = "";
      renderMegaWorkspaceCard();
    },
    startEditFin(id) {
      const rec = ULOS.state.mega.financeEntries.find(x => x.id === id);
      if (!rec) return;
      editingId = id;
      editingType = "fin";
      renderMegaWorkspaceCard();
      document.getElementById("finKindSel").value = rec.kind;
      document.getElementById("finCatSel").value = rec.category;
      document.getElementById("finTitleInp").value = rec.title;
      document.getElementById("finAmtInp").value = rec.amount;
    },
    saveFitnessLog() {
      ensureMegaState();
      const day = document.getElementById("fitDaySel")?.value || "Day 1";
      const wt = document.getElementById("fitWeightInp")?.value || "-";
      const sl = document.getElementById("fitSleepInp")?.value || "-";
      const sm = document.getElementById("fitSmokeInp")?.value || "0";
      const fd = (document.getElementById("fitFoodInp")?.value || "").trim() || "Balanced meal";
      const summary = `${day} | Wt:${wt}kg | Sleep:${sl}h | Smoke:${sm} | ${fd}`;
      ULOS.state.mega.fitnessLogs.unshift({
        id: "fit_" + Date.now(),
        summary,
        date: new Date().toLocaleDateString("en-GB")
      });
      document.getElementById("fitFoodInp").value = "";
      ULOS.addXP(15, "Fitness Logged");
      renderMegaWorkspaceCard();
    },
    saveFamilyLog() {
      ensureMegaState();
      const goalAmt = Number(document.getElementById("famGoalAmtInp")?.value || 0);
      if (goalAmt > 0) ULOS.state.mega.daughterGoal = goalAmt;
      const text = (document.getElementById("famActInp")?.value || "").trim();
      if (!text) return notifyUser("Validation", t("পরিবারের নোট বা সময় লিখুন।", "Enter family note or time."));
      ULOS.state.mega.familyLogs.unshift({
        id: "fam_" + Date.now(),
        text,
        date: new Date().toLocaleDateString("en-GB")
      });
      document.getElementById("famActInp").value = "";
      ULOS.addXP(10, "Family Log");
      renderMegaWorkspaceCard();
    },
    saveMindsetLog() {
      ensureMegaState();
      const type = document.getElementById("mindTypeSel")?.value || "3-Second Rule";
      const text = (document.getElementById("mindTextInp")?.value || "").trim();
      if (!text) return notifyUser("Validation", t("মাইন্ডসেট নোট লিখুন।", "Enter mindset reflection."));
      ULOS.state.mega.mindsetLogs.unshift({
        id: "mind_" + Date.now(),
        type,
        text,
        date: new Date().toLocaleDateString("en-GB")
      });
      document.getElementById("mindTextInp").value = "";
      ULOS.addXP(15, "Mindset Log");
      renderMegaWorkspaceCard();
    },
    toggleReminder(id) {
      const r = ULOS.state.mega.reminders.find(x => x.id === id);
      if (r) {
        r.enabled = !r.enabled;
        ULOS.save();
        renderMegaWorkspaceCard();
      }
    },
    addReminder() {
      const title = (document.getElementById("remTitleInp")?.value || "").trim();
      const time = document.getElementById("remTimeInp")?.value || "21:40";
      if (!title) return notifyUser("Validation", t("রিমাইন্ডারের নাম লিখুন।", "Enter reminder title."));
      ULOS.state.mega.reminders.push({
        id: "rem_" + Date.now(),
        title,
        time,
        enabled: true
      });
      document.getElementById("remTitleInp").value = "";
      ULOS.addXP(10, "Reminder Added");
      renderMegaWorkspaceCard();
    },
    generateFullMonthlyReport() {
      ensureMegaState();
      const s = ULOS.state;
      const m = s.mega;
      const fin = calcFinanceSummary();
      const plan = (document.getElementById("repImproveInp")?.value || "").trim() || t("ধারাবাহিক অডিট, সেভিংস ও ৯:৪০ PM রিভিউ বজায় রাখা।", "Consistent audit, savings & 9:40 PM review.");
      const text =
        `=== MONTHLY EXECUTIVE REPORT (${new Date().toLocaleDateString("en-GB")}) ===\n` +
        `• Habit & Streak: XP ${s.rpg?.xp || 0}, Streak ${s.rpg?.streak || 1}d, Namaz ${s.habits?.namaz || 0}/5\n` +
        `• QMS Learning: Lessons ${m.completedLessons.length}/${QMS_LESSONS.length}, Notes ${m.learningNotes.length}, Quiz Runs ${m.quizHistory.length}\n` +
        `• Finance: Income ৳${fin.totalIncome}, Expense ৳${fin.totalExpense}, Balance ৳${fin.remaining}, Savings Goal ৳${m.savingsGoal}\n` +
        `• Fitness & Family: Fitness Logs ${m.fitnessLogs.length}, Family Logs ${m.familyLogs.length}, Daughter Goal ৳${m.daughterGoal}\n` +
        `• Career Roadmap: Current Stage -> ${CAREER_STAGES[m.careerStageIdx] || CAREER_STAGES[0]}\n` +
        `• Best Achievement: ${(s.mindset?.cookieJar?.[0]?.text) || m.mindsetLogs?.[0]?.text || "Daily consistency"}\n` +
        `• Weak Area: ${fin.remaining < 0 ? "Expense exceeded income" : "Maintain daily review discipline"}\n` +
        `• Next Month Plan: ${plan}`;
      m.lastGeneratedReport = text;
      ULOS.save();
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      renderMegaWorkspaceCard();
      notifyUser("Monthly Report", t("মাসিক রিপোর্ট তৈরি ও কপি হয়েছে।", "Monthly report generated & copied."));
    },
    confirmDelete(kind, id) {
      const ok = confirm(t("আপনি কি নিশ্চিতভাবে এই রেকর্ডটি মুছে ফেলতে চান?", "Are you sure you want to delete this record?"));
      if (!ok) return;
      const m = ULOS.state.mega;
      if (kind === "note") m.learningNotes = m.learningNotes.filter(x => x.id !== id);
      if (kind === "fin") m.financeEntries = m.financeEntries.filter(x => x.id !== id);
      if (kind === "fit") m.fitnessLogs = m.fitnessLogs.filter(x => x.id !== id);
      if (kind === "fam") m.familyLogs = m.familyLogs.filter(x => x.id !== id);
      if (kind === "mind") m.mindsetLogs = m.mindsetLogs.filter(x => x.id !== id);
      ULOS.save();
      renderMegaWorkspaceCard();
      notifyUser("Deleted", t("রেকর্ড মুছে ফেলা হয়েছে।", "Record deleted."));
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountMegaSuite);
    ULOS.bus.on("state:updated", mountMegaSuite);
  }
  setTimeout(mountMegaSuite, 1000);

  global.ULOS_MEGA = ULOS_MEGA;
})(window);
