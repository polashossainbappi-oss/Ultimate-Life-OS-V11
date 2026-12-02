/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — LEARNING ZONE & SOLO-LEVELING AURA SYSTEM
   File: app/src/main/assets/v11_learning_aura.js
   Zero-edit module: 5 Core Books Deep Learning | Built-in Gemini Auto Respond
   Skill Setup, Reminders & Achievements | Solo Leveling Rank & Aura Growth
   ========================================================================== */
(function (global) {
  "use strict";

  const BOOKS_CURRICULUM = [
    {
      id: "b_48laws",
      bookBn: "দ্য ৪৮ লজ অফ পাওয়ার (রবার্ট গ্রিন)",
      auraTag: "Strategic Authority Aura",
      skillName: "Power Dynamics & Strategic Restraint",
      detailBn: "ক্ষমতার গতিশীলতা বোঝা, আবেগের বশে সিদ্ধান্ত না নেওয়া, কথা কম বলে পর্যবেক্ষণ বাড়ানো এবং সিনিয়র বা স্টেকহোল্ডারদের সাথে কৌশলগত ভারসাম্য বজায় রাখা। ফ্যাক্টরি ও QMS নেতৃত্বে নিজের অবস্থান সুসংহত করতে এটি অত্যন্ত কার্যকর।",
      drillBn: "আজ অফিসে বা ফ্লোরে অপ্রয়োজনীয় তর্ক এড়িয়ে আগে তথ্য ও পর্যবেক্ষণ সংগ্রহ করুন; নিজের পরবর্তী পদক্ষেপ গোপন রেখে ফলাফলে দেখান।"
    },
    {
      id: "b_humannature",
      bookBn: "দ্য লজ অফ হিউম্যান ন্যাচার (রবার্ট গ্রিন)",
      auraTag: "Rational Observer Aura",
      skillName: "Behavioral Reading & Irrationality Control",
      detailBn: "মানুষের যুক্তির আড়ালে লুকিয়ে থাকা অহংকার, ভয়, ঈর্ষা ও স্বার্থ বোঝার বিজ্ঞান। নিজের ভেতরের ইমোশনাল ট্রিগার চিনে আত্ম-নিয়ন্ত্রণ বাড়ানো এবং অন্যের আচরণের পেছনের আসল কারণ বিশ্লেষণ করা।",
      drillBn: "কারও আচরণে বিরক্ত হওয়ার আগে ৩ সেকেন্ড থেমে ভাবুন—তার এই আচরণের পেছনে কোন ভয়, চাপ বা স্বার্থ কাজ করছে?"
    },
    {
      id: "b_psychopaths",
      bookBn: "টকিং উইথ সাইকোপ্যাথ অ্যান্ড স্যাভেজেস (ক্রিস্টোফার বেরি-ডি)",
      auraTag: "Cold Steel Composure Aura",
      skillName: "Threat Detection & Emotional Armor",
      detailBn: "ঠান্ডা মাথার, ম্যানিপুলেটিভ বা চরম কঠিন মানুষের মানসিকতা চিনে নেওয়া। চাপের মুখে বা প্ররোচনার সামনে না ভেঙে ঠান্ডা মাথায় সীমানা (Boundary) নির্ধারণ ও আত্মরক্ষা করা।",
      drillBn: "কঠিন পরিস্থিতিতে কণ্ঠস্বর শান্ত ও স্থির রাখুন; অযথা ব্যাখ্যা না দিয়ে স্পষ্ট সীমা ও প্রমাণভিত্তিক কথা বলুন।"
    },
    {
      id: "b_persuasion",
      bookBn: "দ্য আর্ট অব পারসুয়েশন (বব বার্গ)",
      auraTag: "Influence & Trust Aura",
      skillName: "Ethical Influence & Win-Win Alignment",
      detailBn: "ভয় বা জোরাজুরি ছাড়া সহানুভূতি, বিশ্বাস ও পারস্পরিক স্বার্থের ভিত্তিতে মানুষকে রাজি করানোর কৌশল। টিম, লাইন লিডার বা ম্যানেজমেন্টকে নতুন QMS বা সেফটি স্ট্যান্ডার্ডে যুক্ত করতে এটি দারুণ কাজ করে।",
      drillBn: "কোনো নিয়ম চাপিয়ে দেওয়ার বদলে সেটি মানলে অপর পক্ষের কী সুবিধা ও ঝুঁকি কমে তা পরিষ্কারভাবে তুলে ধরুন।"
    },
    {
      id: "b_courage",
      bookBn: "দ্য কারেজ টু বি ডিসলাইকড (কিশিমি ও কোগা)",
      auraTag: "Unshakeable Sovereign Aura",
      skillName: "Task Separation & Inner Freedom",
      detailBn: "অন্যের অনুমোদন বা অপছন্দের ভয় থেকে মুক্ত হয়ে নিজের দায়িত্ব ও নিজের পছন্দের পথে অটল থাকার সাহস। কাজের দায়িত্ব (Task Separation) আলাদা করে বোঝা যে অন্যের প্রতিক্রিয়া আপনার নিয়ন্ত্রণে নয়, কিন্তু আপনার কাজ ও নীতি আপনার নিয়ন্ত্রণে।",
      drillBn: "সবাইকে খুশি করার চেষ্টা বাদ দিয়ে যা সঠিক ও নৈতিকভাবে দায়িত্বশীল, সেটুকু নির্ভার মনে সম্পন্ন করুন।"
    }
  ];

  let selectedBookId = BOOKS_CURRICULUM[0].id;
  let autoGeminiReply = "";
  let geminiBusy = false;

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureAuraState() {
    const s = ULOS.state;
    if (!s.learningAura) {
      s.learningAura = {
        completedBookIds: [],
        unlockedSkills: [],
        achievements: [],
        targetSummary: "৫টি বইয়ের গভীর জ্ঞান অর্জন, QMS ম্যানেজার ২০২৭ প্রস্তুতি ও অরা আপগ্রেড",
        reminderTime: "20:30",
        reminderEnabled: true,
        customNotes: {}
      };
    }
    const la = s.learningAura;
    if (!Array.isArray(la.completedBookIds)) la.completedBookIds = [];
    if (!Array.isArray(la.unlockedSkills)) la.unlockedSkills = [];
    if (!Array.isArray(la.achievements)) la.achievements = [];
    if (!la.customNotes || typeof la.customNotes !== "object") la.customNotes = {};
  }

  function getSoloRank(auraPower) {
    if (auraPower >= 500) return { rank: "S-RANK", title: "Shadow Sovereign Aura" };
    if (auraPower >= 350) return { rank: "A-RANK", title: "Apex Commander Aura" };
    if (auraPower >= 220) return { rank: "B-RANK", title: "Iron Strategist Aura" };
    if (auraPower >= 120) return { rank: "C-RANK", title: "Awakened Tactician Aura" };
    if (auraPower >= 50)  return { rank: "D-RANK", title: "Rising Initiate Aura" };
    return { rank: "E-RANK", title: "Novice Hunter Aura" };
  }

  function calcAuraPower() {
    ensureAuraState();
    const la = ULOS.state.learningAura;
    const baseXp = Number(ULOS.state?.rpg?.xp || 0);
    const bookPts = la.completedBookIds.length * 45;
    const skillPts = la.unlockedSkills.length * 35;
    const achPts = la.achievements.length * 25;
    return Math.round(baseXp * 0.4 + bookPts + skillPts + achPts);
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function buildFallbackCoaching(book, customPrompt) {
    const extra = customPrompt ? `\n• আপনার প্রশ্ন/ফোকাস: "${customPrompt}"` : "";
    return [
      `⚡ [Aura & Knowledge Brief — ${book.bookBn}]`,
      `• অরা টাইপ: ${book.auraTag} | স্কিল: ${book.skillName}${extra}`,
      `• মূল জ্ঞান: ${book.detailBn}`,
      `• আজকের প্র্যাকটিক্যাল মিশন: ${book.drillBn}`,
      `• রাত ৯:৪০ PM রিভিউতে লিখুন আজ কোন মুহূর্তে আপনি এই শিক্ষা প্রয়োগ করেছেন।`
    ].join("\n");
  }

  function triggerAutoGeminiForBook(book, userPrompt) {
    if (!global.ULOS || !ULOS.native || typeof ULOS.native.askGemini !== "function") {
      autoGeminiReply = buildFallbackCoaching(book, userPrompt);
      renderLearningZoneCard();
      return;
    }

    geminiBusy = true;
    autoGeminiReply = "⏳ Built-in Gemini বিস্তারিত লেসন ও অরা গাইড তৈরি করছে...";
    renderLearningZoneCard();

    const sysPrompt =
      "You are a high-level mentor combining deep mastery of The 48 Laws of Power, The Laws of Human Nature, Talking with Psychopaths and Savages, The Art of Persuasion, The Courage to Be Disliked, and Solo Leveling-style disciplined self-growth for a Garment Product Safety & QMS professional in Bangladesh. Respond clearly in Bangla.";

    const q = userPrompt && userPrompt.trim()
      ? `${book.bookBn} প্রসঙ্গে বিস্তারিত ব্যাখ্যা, বাস্তব উদাহরণ ও অ্যাকশন স্টেপ দিন। প্রশ্ন: ${userPrompt.trim()}`
      : `${book.bookBn} (${book.skillName})-এর মূল শিক্ষা, বাস্তব কর্মক্ষেত্রে প্রয়োগ, এবং অরা/আত্মবিশ্বাস বাড়ানোর ৩টি ধাপ বিস্তারিতভাবে বুঝিয়ে দিন।`;

    ULOS.native.askGemini(sysPrompt, q, function (res) {
      geminiBusy = false;
      if (res && res.ok && res.text) {
        autoGeminiReply = res.text;
      } else {
        autoGeminiReply = buildFallbackCoaching(book, userPrompt);
      }
      renderLearningZoneCard();
    });
  }

  function renderLearningZoneCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosLearningAuraZone")) return;
    ensureAuraState();

    let box = document.getElementById("ulosLearningAuraZone");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosLearningAuraZone";
      box.className = "card";
      box.style.borderColor = "var(--purple)";
      home.appendChild(box);
    }

    const la = ULOS.state.learningAura;
    const auraPower = calcAuraPower();
    const rankInfo = getSoloRank(auraPower);
    const activeBook = BOOKS_CURRICULUM.find(b => b.id === selectedBookId) || BOOKS_CURRICULUM[0];
    const isCompleted = la.completedBookIds.includes(activeBook.id);
    const isSkillUnlocked = la.unlockedSkills.includes(activeBook.skillName);

    box.innerHTML = `
      <div class="card-title">
        <span>⚔️ Learning Zone & Solo Aura</span>
        <span class="pill">${esc(rankInfo.rank)} • ${auraPower} PWR</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;">👑 ${esc(rankInfo.title)}</div>
        <div class="muted">
          বই সম্পন্ন: <strong>${la.completedBookIds.length}/${BOOKS_CURRICULUM.length}</strong> |
          অর্জিত স্কিল: <strong>${la.unlockedSkills.length}</strong> |
          অ্যাচিভমেন্ট: <strong>${la.achievements.length}</strong>
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📚 ৫টি মূল বইয়ের ডিপ লার্নিং ও স্কিল সেটআপ</div>
        <select id="lzBookSelect" onchange="ULOS_AURA.selectBook(this.value)">
          ${BOOKS_CURRICULUM.map(b => `
            <option value="${esc(b.id)}" ${b.id === activeBook.id ? "selected" : ""}>
              ${la.completedBookIds.includes(b.id) ? "✅ " : "📖 "}${esc(b.bookBn)}
            </option>
          `).join("")}
        </select>

        <div style="font-size:12px;margin-bottom:4px;">
          <strong>টার্গেট স্কিল:</strong> ${esc(activeBook.skillName)} (${esc(activeBook.auraTag)})
        </div>
        <div class="muted" style="margin-bottom:6px;">${esc(activeBook.detailBn)}</div>
        <div class="muted" style="margin-bottom:8px;"><strong>দৈনিক ড্রিল:</strong> ${esc(activeBook.drillBn)}</div>

        <div class="grid-2">
          <button class="btn btn-sm ${isCompleted ? "btn-sec" : "btn-green"}" onclick="ULOS_AURA.toggleBookDone('${activeBook.id}')">
            ${isCompleted ? "✓ বই সম্পন্ন (+45 PWR)" : "✔ বই সম্পন্ন করুন (+45 PWR)"}
          </button>
          <button class="btn btn-sm ${isSkillUnlocked ? "btn-sec" : "btn-purple"}" onclick="ULOS_AURA.unlockSkill('${esc(activeBook.skillName)}')">
            ${isSkillUnlocked ? "⚡ স্কিল অর্জিত" : "⚡ নতুন স্কিল অর্জন (+35 PWR)"}
          </button>
        </div>

        <input id="lzCustomNote" value="${esc(la.customNotes[activeBook.id] || "")}" onchange="ULOS_AURA.saveBookNote('${activeBook.id}', this.value)" placeholder="এই বই নিয়ে আপনার নিজস্ব নোট বা প্রশ্ন..." />
        <div class="grid-2">
          <button class="btn btn-sm" onclick="ULOS_AURA.askAutoGemini()">${geminiBusy ? "⏳ Gemini..." : "🤖 Built-in Gemini ব্যাখ্যা"}</button>
          <button class="btn btn-sm btn-green" onclick="ULOS_AURA.deployAuraTask()">📌 টাস্কে যুক্ত করুন</button>
        </div>

        ${autoGeminiReply ? `
          <div style="background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.12);padding:8px;border-radius:8px;font-size:12px;white-space:pre-wrap;margin-top:8px;">${esc(autoGeminiReply)}</div>
        ` : ""}
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">⏰ লার্নিং রিমাইন্ডার সেটআপ</div>
        <div class="grid-2">
          <input id="lzRemTime" type="time" value="${esc(la.reminderTime || "20:30")}" />
          <button class="btn btn-sm btn-green" onclick="ULOS_AURA.saveReminder()">রিমাইন্ডার সেভ ও টাস্ক</button>
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🏆 অ্যাচিভমেন্ট ও অর্জিত স্কিল লগ</div>
        <div class="grid-2">
          <input id="lzAchInput" placeholder="নতুন অ্যাচিভমেন্ট বা জয় লিখুন..." />
          <button class="btn btn-sm btn-purple" onclick="ULOS_AURA.addAchievement()">+ অ্যাচিভমেন্ট (+25 PWR)</button>
        </div>
        <div class="muted" style="margin-top:6px;">
          <strong>Unlocked Skills:</strong> ${la.unlockedSkills.length ? esc(la.unlockedSkills.join(" • ")) : "এখনো কোনো স্কিল আনলক হয়নি।"}<br>
          <strong>Achievements:</strong> ${la.achievements.length ? la.achievements.slice(0, 4).map(a => `🏆 ${esc(a.title)} (${esc(a.date)})`).join(" | ") : "নতুন অর্জন যুক্ত করলে এখানে দেখাবে।"}
        </div>
      </div>
    `;
  }

  const ULOS_AURA = {
    selectBook(id) {
      selectedBookId = id;
      const book = BOOKS_CURRICULUM.find(b => b.id === id) || BOOKS_CURRICULUM[0];
      triggerAutoGeminiForBook(book, ULOS.state?.learningAura?.customNotes?.[id] || "");
      renderLearningZoneCard();
    },
    toggleBookDone(id) {
      ensureAuraState();
      const arr = ULOS.state.learningAura.completedBookIds;
      const idx = arr.indexOf(id);
      if (idx > -1) {
        arr.splice(idx, 1);
        ULOS.save();
      } else {
        arr.push(id);
        ULOS.addXP(25, "Book Mastery");
      }
      renderLearningZoneCard();
    },
    unlockSkill(skillName) {
      ensureAuraState();
      const arr = ULOS.state.learningAura.unlockedSkills;
      if (!arr.includes(skillName)) {
        arr.push(skillName);
        ULOS.addXP(20, "New Skill Unlocked");
        ULOS.bus.emit("toast", { title: "Skill Unlocked!", msg: skillName });
      }
      renderLearningZoneCard();
    },
    saveBookNote(id, val) {
      ensureAuraState();
      ULOS.state.learningAura.customNotes[id] = val || "";
      ULOS.save();
    },
    askAutoGemini() {
      ensureAuraState();
      const book = BOOKS_CURRICULUM.find(b => b.id === selectedBookId) || BOOKS_CURRICULUM[0];
      const noteInp = document.getElementById("lzCustomNote");
      const q = (noteInp && noteInp.value ? noteInp.value : "").trim();
      if (q) ULOS.state.learningAura.customNotes[book.id] = q;
      triggerAutoGeminiForBook(book, q);
    },
    deployAuraTask() {
      const book = BOOKS_CURRICULUM.find(b => b.id === selectedBookId) || BOOKS_CURRICULUM[0];
      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      ULOS.state.tasks.unshift({
        id: "aura_t_" + Date.now(),
        title: `⚔️ [${book.skillName}] ${book.drillBn.slice(0, 68)}`,
        done: false,
        createdAt: new Date().toISOString()
      });
      ULOS.save();
      if (global.render) global.render();
      ULOS.bus.emit("toast", { title: "Aura Task Added", msg: "Active Tasks-এ যুক্ত হয়েছে!" });
    },
    saveReminder() {
      ensureAuraState();
      const tVal = document.getElementById("lzRemTime")?.value || "20:30";
      ULOS.state.learningAura.reminderTime = tVal;
      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      ULOS.state.tasks.unshift({
        id: "aura_rem_" + Date.now(),
        title: `[⏰ ${tVal}] Learning Zone & Aura Practice`,
        alarmTime: tVal,
        alarmDate: new Date().toISOString().slice(0, 10),
        alarmFired: false,
        done: false,
        createdAt: new Date().toISOString()
      });
      ULOS.addXP(10, "Learning Reminder Set");
      if (global.render) global.render();
      renderLearningZoneCard();
      ULOS.bus.emit("toast", { title: "Reminder Set", msg: `${tVal}-এ লার্নিং রিমাইন্ডার সেট হয়েছে!` });
    },
    addAchievement() {
      ensureAuraState();
      const inp = document.getElementById("lzAchInput");
      const title = (inp?.value || "").trim();
      if (!title) {
        return ULOS.bus.emit("toast", { title: "Achievement", msg: "আগে একটি অর্জন বা জয় লিখুন।" });
      }
      ULOS.state.learningAura.achievements.unshift({
        title,
        date: new Date().toLocaleDateString("en-GB")
      });
      if (inp) inp.value = "";
      ULOS.addXP(20, "Aura Achievement");
      renderLearningZoneCard();
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", renderLearningZoneCard);
    ULOS.bus.on("state:updated", renderLearningZoneCard);
  }
  setTimeout(renderLearningZoneCard, 1500);

  global.ULOS_AURA = ULOS_AURA;
})(window);
