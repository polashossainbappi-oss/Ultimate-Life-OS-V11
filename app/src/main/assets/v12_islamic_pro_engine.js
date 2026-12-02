/* ==========================================================================
   ULTIMATE LIFE OS V12.8 — ISLAMIC LIFE PRO & MUHASABAH MASTER ENGINE
   File: app/src/main/assets/v12_islamic_pro_engine.js
   Upgraded from "ইসলামী জিন্দেগী প্রো" blueprint with research-backed
   lifetime amal, workplace ethics, and deep spiritual tracking:
     1. Live Taqwa Score % & Daily Deen Progress Bar
     2. 5-Waqt Salah Tracker (জামাতে / একাকী / কাজা / কাযা/ছুটেছে) + Auto Qaza Counter
     3. 5 Sunnah/Nafl Prayers (তাহাজ্জুদ, ইশরাক, চাশত, আওওয়াবীন, বিতর)
     4. Daily Sunnah, Akhlaq & Huququl Ibad Checklist (Customizable Categories)
     5. Islamic Action & Decision Evaluator (Pre-Decision Filter & Post-Action Verdict)
     6. Interactive Tasbih Counter with Presets & Audio Beep/Vibration
     7. Masnun Dua Vault + Quran & Tafsir Study Tracker
     8. 9:40 PM Muhasabah (আত্মসমালোচনা) synced with Cookie Jar & RPG XP
     9. Built-in Gemini Islamic Advisor Integration
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY_ISLAMIC = "ulos_islamic_pro_v1";

  const SALAH_NAMES = [
    { id: "fajr", name: "ফজর (Fajr)" },
    { id: "dhuhr", name: "জোহর (Dhuhr)" },
    { id: "asr", name: "আসর (Asr)" },
    { id: "maghrib", name: "মাগরিব (Maghrib)" },
    { id: "isha", name: "ইশা (Isha)" }
  ];

  const NAFL_SALAH = [
    { id: "tahajjud", name: "তাহাজ্জুদ" },
    { id: "ishraq", name: "ইশরাক" },
    { id: "chasht", name: "চাশত (দুহা)" },
    { id: "awwabin", name: "আওওয়াবীন" },
    { id: "witr", name: "বিতর" }
  ];

  const DEFAULT_AMALS = [
    { id: "am_1", text: "সকাল-সন্ধ্যার মাসনুন আজকার পাঠ", cat: "ইবাদত", done: false },
    { id: "am_2", text: "কমপক্ষে ২০ মিনিট অর্থসহ কুরআন তিলাওয়াত", cat: "ইলম ও সদকা", done: false },
    { id: "am_3", text: "কর্মক্ষেত্রে সততা ও পরিমাপে নিখুঁত থাকা (SF Jeans)", cat: "হক্কুল ইবাদ", done: false },
    { id: "am_4", text: "মা-বাবা ও পরিবারের খোঁজ নেওয়া ও খেদমত", cat: "হক্কুল ইবাদ", done: false },
    { id: "am_5", text: "রাগ নিয়ন্ত্রণ ও জবান হেফাজত (গীবত বর্জন)", cat: "আখলাক", done: false },
    { id: "am_6", text: "গোপনে কিছু সদকা বা কাউকে সাহায্য করা", cat: "ইলম ও সদকা", done: false }
  ];

  const DEFAULT_TASBIH_PRESETS = [
    { id: "subhanallah", name: "সুবহানাল্লাহ (SubhanAllah)", target: 33 },
    { id: "alhamdulillah", name: "আলহামদুলিল্লাহ (Alhamdulillah)", target: 33 },
    { id: "allahuakbar", name: "আল্লাহু আকবার (Allahu Akbar)", target: 34 },
    { id: "astaghfirullah", name: "আস্তাগফিরুল্লাহ (Astaghfirullah)", target: 100 },
    { id: "lailaha", name: "লা ইলাহা ইল্লাল্লাহ (Kalimah Tawheed)", target: 100 },
    { id: "durood", name: "সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম (দরুদ)", target: 100 },
    { id: "lahawla", name: "লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ", target: 40 }
  ];

  const DEFAULT_DUAS = [
    {
      id: "d_work",
      title: "কাজের শুরুতে বরকত ও সহজ হওয়ার দোয়া",
      arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
      bangla: "হে আমার পালনকর্তা! আমার বক্ষ প্রশস্ত করে দিন এবং আমার কাজ সহজ করে দিন। (সূরা ত্বা-হা: ২৫-২৬)"
    },
    {
      id: "d_worry",
      title: "দুশ্চিন্তা, ঋণ ও অলসতা থেকে মুক্তির দোয়া",
      arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ",
      bangla: "হে আল্লাহ! আমি আপনার আশ্রয় চাই দুশ্চিন্তা, পেরেশানি, অক্ষমতা ও অলসতা থেকে। (বুখারী)"
    },
    {
      id: "d_istikhara",
      title: "যেকোনো সিদ্ধান্ত নেওয়ার দোয়া (ইস্তিখারা সারসংক্ষেপ)",
      arabic: "اللَّهُمَّ خِرْ لِي وَاخْتَرْ لِي",
      bangla: "হে আল্লাহ! আপনি আমার জন্য কল্যাণ নির্ধারণ করুন এবং উত্তমটি বেছে দিন। (তিরমিযী)"
    }
  ];

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function toast(title, msg) {
    if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
      ULOS.bus.emit("toast", { title: title, msg: msg });
    }
    if (global.ULOS && ULOS.native && typeof ULOS.native.notify === "function") {
      try { ULOS.native.notify(title, msg); } catch (_) {}
    }
  }

  // ========================================================================
  // 1. STATE INITIALIZATION & PERSISTENCE
  // ========================================================================
  function getDefaultIslamicState() {
    return {
      currentDate: todayStr(),
      salahToday: {
        fajr: "none", dhuhr: "none", asr: "none", maghrib: "none", isha: "none"
      },
      naflToday: {},       // { tahajjud: true, witr: true }
      qazaUmriTotal: {     // Auto Qaza Tracker
        fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0
      },
      amals: DEFAULT_AMALS.map(function (a) { return Object.assign({}, a); }),
      tasbihPresets: DEFAULT_TASBIH_PRESETS.map(function (t) { return Object.assign({}, t); }),
      activeTasbihIdx: 0,
      currentTasbihCount: 0,
      totalZikrToday: 0,
      quranProgress: { surah: "সূরা বাকারা", ayah: 1, minutes: 20, note: "তাকওয়া ও সততা" },
      duas: DEFAULT_DUAS.map(function (d) { return Object.assign({}, d); }),
      evalHistory: [],     // { id, date, type, text, verdict, advice }
      muhasabahHistory: [] // { date, good, bad, plan }
    };
  }

  function ensureIslamicState() {
    if (!global.ULOS) {
      global.ULOS = {
        state: {},
        save: function () {
          try { localStorage.setItem("ULOS_STATE_V11", JSON.stringify(ULOS.state)); } catch (_) {}
        },
        addXP: function (pts, label) {
          if (!ULOS.state.rpg) ULOS.state.rpg = { xp: 0, level: 1, streak: 1 };
          ULOS.state.rpg.xp = (ULOS.state.rpg.xp || 0) + pts;
          ULOS.state.rpg.level = Math.floor(ULOS.state.rpg.xp / 100) + 1;
          ULOS.save();
          toast("+" + pts + " XP", label || "আমল সংরক্ষিত");
        },
        bus: { _e: {}, on: function (k, f) { (this._e[k] = this._e[k] || []).push(f); }, emit: function (k, d) { (this._e[k] || []).forEach(function (f) { try { f(d); } catch (_) {} }); } },
        native: {}
      };
    }
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};

    if (!ULOS.state.islamicPro || typeof ULOS.state.islamicPro !== "object") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_ISLAMIC);
        ULOS.state.islamicPro = saved ? JSON.parse(saved) : getDefaultIslamicState();
      } catch (_) {
        ULOS.state.islamicPro = getDefaultIslamicState();
      }
    }

    const ip = ULOS.state.islamicPro;
    // Daily Auto-Reset Check
    if (ip.currentDate !== todayStr()) {
      ip.currentDate = todayStr();
      ip.salahToday = { fajr: "none", dhuhr: "none", asr: "none", maghrib: "none", isha: "none" };
      ip.naflToday = {};
      ip.totalZikrToday = 0;
      ip.currentTasbihCount = 0;
      if (Array.isArray(ip.amals)) {
        ip.amals.forEach(function (a) { a.done = false; });
      }
    }

    if (!ip.salahToday || typeof ip.salahToday !== "object") ip.salahToday = {};
    if (!ip.naflToday || typeof ip.naflToday !== "object") ip.naflToday = {};
    if (!ip.qazaUmriTotal || typeof ip.qazaUmriTotal !== "object") {
      ip.qazaUmriTotal = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
    }
    if (!Array.isArray(ip.amals)) ip.amals = DEFAULT_AMALS.slice();
    if (!Array.isArray(ip.tasbihPresets)) ip.tasbihPresets = DEFAULT_TASBIH_PRESETS.slice();
    if (!Array.isArray(ip.duas)) ip.duas = DEFAULT_DUAS.slice();
    if (!Array.isArray(ip.evalHistory)) ip.evalHistory = [];
    if (!Array.isArray(ip.muhasabahHistory)) ip.muhasabahHistory = [];
    if (!ip.quranProgress || typeof ip.quranProgress !== "object") {
      ip.quranProgress = { surah: "সূরা বাকারা", ayah: 1, minutes: 20, note: "তাকওয়া ও সততা" };
    }
  }

  function saveIslamic() {
    ensureIslamicState();
    try {
      localStorage.setItem(STORAGE_KEY_ISLAMIC, JSON.stringify(ULOS.state.islamicPro));
    } catch (_) {}

    // Sync back to Legacy ULOS Habits for compatibility
    const ip = ULOS.state.islamicPro;
    const farzCompleted = Object.values(ip.salahToday).filter(function (v) {
      return v === "jamat" || v === "alone";
    }).length;

    if (!ULOS.state.habits) ULOS.state.habits = {};
    ULOS.state.habits.namaz = farzCompleted;

    if (typeof ULOS.save === "function") ULOS.save();
  }

  // ========================================================================
  // 2. TAQWA SCORE & ANALYTICS ENGINE
  // ========================================================================
  function calcTaqwaScore() {
    ensureIslamicState();
    const ip = ULOS.state.islamicPro;

    // 1. Farz Salah (50 Pts max: Jamat = 10, Alone = 7, Qaza = 3)
    let salahPts = 0;
    SALAH_NAMES.forEach(function (s) {
      const mode = ip.salahToday[s.id] || "none";
      if (mode === "jamat") salahPts += 10;
      else if (mode === "alone") salahPts += 7;
      else if (mode === "qaza") salahPts += 3;
    });

    // 2. Nafl Prayers (15 Pts max: 3 pts each)
    let naflPts = 0;
    NAFL_SALAH.forEach(function (n) {
      if (ip.naflToday[n.id]) naflPts += 3;
    });
    naflPts = Math.min(15, naflPts);

    // 3. Daily Amals (20 Pts max)
    const amals = ip.amals || [];
    const doneAmals = amals.filter(function (a) { return !!a.done; }).length;
    const amalPts = amals.length > 0 ? Math.round((doneAmals / amals.length) * 20) : 0;

    // 4. Zikr & Quran (15 Pts max: Zikr >= 100 = 8 pts, Quran >= 20m = 7 pts)
    const zikrPts = Math.min(8, Math.round(((ip.totalZikrToday || 0) / 100) * 8));
    const quranPts = Math.min(7, Math.round(((ip.quranProgress?.minutes || 0) / 20) * 7));

    const totalScore = Math.min(100, salahPts + naflPts + amalPts + zikrPts + quranPts);

    return {
      totalScore: totalScore,
      salahPts: salahPts,
      farzCount: Object.values(ip.salahToday).filter(function (v) { return v === "jamat" || v === "alone"; }).length,
      doneAmals: doneAmals,
      totalAmals: amals.length,
      zikrCount: ip.totalZikrToday || 0,
      quranMins: ip.quranProgress?.minutes || 0
    };
  }

  // ========================================================================
  // 3. ISLAMIC ACTION & DECISION EVALUATION ENGINE
  // ========================================================================
  function evaluateActionLogic(actionText, category, niyyah, harm) {
    const text = (actionText || "").toLowerCase();
    let verdictType = "mubah"; // 'good' | 'mubah' | 'warn' | 'bad'
    let title = "মুবাহ / সাধারণ অনুমোদিত কাজ";
    let detail = "কাজটিতে কোনো স্পষ্ট পাপ নেই। তবে এটিকে আল্লাহর সন্তুষ্টির নিয়তে করলে আখিরাতের নেকি মিলবে।";
    let advice = "নিয়ত পরিশুদ্ধ করুন এবং সর্বদা আল্লাহর জিকিরে থাকুন।";

    // Keywords Detection
    const hasSinKeywords = text.includes("মিথ্যা") || text.includes("রাগ") || text.includes("খারাপ কথা") ||
      text.includes("গীবত") || text.includes("সুদ") || text.includes("প্রতারণা") || text.includes("ফাঁকি") ||
      text.includes("কড়া কথা") || text.includes("হারাম") || text.includes("নামাজ কাজা");

    const hasGoodKeywords = text.includes("নামাজ") || text.includes("কুরআন") || text.includes("সদকা") ||
      text.includes("সাহায্য") || text.includes("মা-বাবা") || text.includes("ধৈর্য") || text.includes("জিকির") ||
      text.includes("মাফ") || text.includes("সততা");

    if (harm === "yes" || hasSinKeywords) {
      verdictType = "bad";
      title = "🔴 গুনাহ / কারো হক নষ্টের ঝুঁকি";
      detail = "কাজটিতে অন্যের হক নষ্ট, অন্যায্য ক্ষোভ বা শরিয়তের নিষেধ লঙ্ঘনের উপাদান আছে।";
      advice = "তাৎক্ষণিক তওবা করুন (আস্তাগফিরুল্লাহ), সংশ্লিষ্ট ব্যক্তির কাছে ক্ষমা চান বা হক ফিরিয়ে দিন, এবং ২টি ভালো আমল দিয়ে এর ক্ষতিপূরণ করুন।";
    } else if (harm === "doubt" || niyyah === "ego") {
      verdictType = "warn";
      title = "🟡 সন্দেহজনক / মাকরূহ / আত্মতুষ্টির ঝুঁকি";
      detail = "কাজটিতে নিয়তের অসততা (লোকদেখানো) অথবা সন্দেহজনক উপাদান আছে। হাদিসে সন্দেহজনক বিষয় এড়িয়ে চলার কড়া নির্দেশ রয়েছে।";
      advice = "সন্দেহজনক কাজ ছেড়ে নিশ্চিত হালালে থাকুন এবং খাঁটি মনে 'ইন্নামাল আমালু বিন নিয়্যাত' স্মরণ করুন।";
    } else if (niyyah === "allah" || hasGoodKeywords) {
      verdictType = "good";
      title = "🟢 উত্তম / মুস্তাহাব / নেক আমল";
      detail = "কাজটি শরিয়াহসম্মত এবং নিয়ত উত্তম হওয়ায় এটি আল্লাহর সন্তুষ্টি অর্জনের পথ তৈরি করবে।";
      advice = "আলহামদুলিল্লাহ পড়ুন এবং কাজের ধারাবাহিকতা বজায় রাখুন। রিয়া বা অহংকার থেকে অন্তরকে হেফাজত করুন।";
    }

    return { verdictType: verdictType, title: title, detail: detail, advice: advice };
  }

  // ========================================================================
  // 4. UI RENDERER (4 SUB-TABS: আমল | বিচারক | জিকির ও কুরআন | মুহাসাবা)
  // ========================================================================
  let activeIslamicTab = "amal"; // 'amal' | 'judge' | 'zikr' | 'muhasabah'

  function renderIslamicProCard() {
    const hub = document.getElementById("tab-home") || document.getElementById("tab-hub");
    if (!hub || typingIn("ulosV128IslamicProCard")) return;
    ensureIslamicState();

    let box = document.getElementById("ulosV128IslamicProCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV128IslamicProCard";
      box.className = "card";
      box.style.borderColor = "#10b981";
      hub.insertBefore(box, hub.firstChild);
    }

    const ip = ULOS.state.islamicPro;
    const stats = calcTaqwaScore();
    const curZikr = ip.tasbihPresets[ip.activeTasbihIdx % ip.tasbihPresets.length];

    let bodyHtml = "";

    // --- SUB-TAB 1: দৈনিক আমল ও ৫ ওয়াক্ত নামাজ ---
    if (activeIslamicTab === "amal") {
      bodyHtml = `
        <!-- Live Salah Tracker -->
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:6px;">🕌 ৫ ওয়াক্ত ফরজ নামাজ ট্র্যাকার</div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${SALAH_NAMES.map(function (s) {
              const cur = ip.salahToday[s.id] || "none";
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px dashed rgba(255,255,255,0.08);">
                  <span style="font-weight:700;">${esc(s.name)}</span>
                  <div style="display:flex;gap:3px;">
                    <button class="btn btn-sm ${cur === "jamat" ? "btn-green" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setSalah('${s.id}','jamat')">জামাত</button>
                    <button class="btn btn-sm ${cur === "alone" ? "btn-purple" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setSalah('${s.id}','alone')">একাকী</button>
                    <button class="btn btn-sm ${cur === "qaza" ? "btn-sec" : "btn-sec"}" style="${cur === "qaza" ? "background:#f59e0b;color:#000;" : ""}" onclick="ULOS_ISLAMIC_PRO.setSalah('${s.id}','qaza')">কাজা</button>
                    <button class="btn btn-sm ${cur === "missed" ? "btn-danger" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setSalah('${s.id}','missed')">কাযা</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <!-- Nafl Pills -->
          <div style="font-weight:700;margin:8px 0 4px;">✨ নফল ও সুন্নাহ নামাজ:</div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            ${NAFL_SALAH.map(function (n) {
              const on = !!ip.naflToday[n.id];
              return `<button class="btn btn-sm ${on ? "btn-green" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.toggleNafl('${n.id}')">${on ? "✅" : "⬜"} ${esc(n.name)}</button>`;
            }).join("")}
          </div>
        </div>

        <!-- Customizable Sunnah & Akhlaq Checklist -->
        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:6px;">
            <span>✅ সুন্নাহ, আখলাক ও হক্কুল ইবাদ (${stats.doneAmals}/${stats.totalAmals})</span>
            <button class="btn btn-sm btn-sec" onclick="ULOS_ISLAMIC_PRO.promptAddAmal()">+ যোগ করুন</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${ip.amals.map(function (a) {
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.02);padding:5px 8px;border-radius:6px;">
                  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
                    <input type="checkbox" ${a.done ? "checked" : ""} onchange="ULOS_ISLAMIC_PRO.toggleAmal('${a.id}')" />
                    <span style="${a.done ? "text-decoration:line-through;opacity:0.6;" : "font-weight:600;"}">${esc(a.text)}</span>
                  </label>
                  <span class="muted" style="font-size:10px;">${esc(a.cat)}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    // --- SUB-TAB 2: ইসলামী বিচারক ও সিদ্ধান্ত হেল্পার ---
    else if (activeIslamicTab === "judge") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">⚖️ কাজটি ইসলামী দৃষ্টিতে কেমন হয়েছে? (অ্যাকশন বিচারক)</div>
          <textarea id="islActionInput" placeholder="আজকের কোনো কাজ বা কথোপকথন লিখুন (যেমন: ফ্লোরে এক লাইনে বাটন পুল টেস্ট ফেইল হওয়া নিয়ে তর্ক হয়েছে / কাউকে সাহায্য করেছি...)"></textarea>
          <div class="grid-2">
            <div>
              <label class="muted" style="font-size:10px;">নিয়ত কী ছিল?</label>
              <select id="islNiyyah">
                <option value="allah">আল্লাহর সন্তুষ্টি / ন্যায়বিচার</option>
                <option value="neutral">স্বাভাবিক কাজ</option>
                <option value="ego">রাগ / খামখেয়ালি / লোকদেখানো</option>
              </select>
            </div>
            <div>
              <label class="muted" style="font-size:10px;">কারো ক্ষতি / অন্যায় হয়েছিল?</label>
              <select id="islHarm">
                <option value="no">না, সম্পূর্ণ ইনসাফপূর্ণ</option>
                <option value="doubt">সন্দেহজনক</option>
                <option value="yes">হ্যাঁ, অন্যায় বা ভুল হয়েছে</option>
              </select>
            </div>
          </div>
          <div class="grid-2" style="margin-top:6px;">
            <button class="btn btn-sm btn-green" onclick="ULOS_ISLAMIC_PRO.evalAction()">⚖️ ইসলামী মূল্যায়ন করুন</button>
            <button class="btn btn-sm btn-purple" onclick="ULOS_ISLAMIC_PRO.askGeminiJudge()">🤖 Ask Gemini Advisor</button>
          </div>
          <div id="islVerdictOutput" style="display:none;margin-top:8px;padding:8px;border-radius:8px;font-size:12px;"></div>
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">🧭 সিদ্ধান্ত নেওয়ার আগে ইসলামী ফিল্টার (Pre-Decision)</div>
          <input id="islDecisionTitle" placeholder="কোন সিদ্ধান্ত নিতে যাচ্ছেন? (যেমন: নতুন ট্রেনিং, লেনদেন, পারিবারিক দায়িত্ব)" />
          <div style="display:flex;flex-direction:column;gap:4px;margin:6px 0;">
            <label><input type="checkbox" id="idf_1" /> ১. কাজটি সম্পূর্ণ হালাল (সুদ, ধোঁকা বা অন্যায়মুক্ত)</label>
            <label><input type="checkbox" id="idf_2" /> ২. কারো হক (মা-বাবা, পরিবার, কর্মক্ষেত্র) নষ্ট হবে না</label>
            <label><input type="checkbox" id="idf_3" /> ৩. ফরজ নামাজ ও দ্বীন পালনে বিঘ্ন ঘটবে না</label>
            <label><input type="checkbox" id="idf_4" /> ৪. দুনিয়া ও আখিরাতে স্পষ্ট কল্যাণ আছে</label>
            <label><input type="checkbox" id="idf_5" /> ৫. আল্লাহর ওপর তাওয়াক্কুল ও ইস্তিখারা করতে প্রস্তুত</label>
          </div>
          <button class="btn btn-sm btn-sec btn-full" onclick="ULOS_ISLAMIC_PRO.evalDecision()">যাচাই করুন</button>
          <div id="islDecOutput" class="muted" style="margin-top:6px;"></div>
        </div>
      `;
    }

    // --- SUB-TAB 3: জিকির, মাসনুন দোয়া ও কুরআন তিলাওয়াত ---
    else if (activeIslamicTab === "zikr") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;text-align:center;margin-bottom:8px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>📿 লাইভ তাসবিহ কাউন্টার</strong>
            <button class="btn btn-sm btn-sec" onclick="ULOS_ISLAMIC_PRO.promptAddTasbih()">+ নতুন জিকির</button>
          </div>

          <select onchange="ULOS_ISLAMIC_PRO.selectTasbih(this.value)" style="margin-bottom:8px;">
            ${ip.tasbihPresets.map(function (tp, idx) {
              return `<option value="${idx}" ${idx === ip.activeTasbihIdx ? "selected" : ""}>${esc(tp.name)} (লক্ষ্য: ${tp.target})</option>`;
            }).join("")}
          </select>

          <button onclick="ULOS_ISLAMIC_PRO.countTasbih()" style="width:130px;height:130px;border-radius:50%;margin:0 auto;background:radial-gradient(circle at top,#10b981,#047857);color:#fff;border:3px solid #eab308;display:flex;flex-direction:column;justify-content:center;align-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(16,185,129,0.3);">
            <span style="font-size:32px;font-weight:900;line-height:1;">${ip.currentTasbihCount}</span>
            <span style="font-size:11px;opacity:0.9;">লক্ষ্য: ${curZikr.target}</span>
          </button>

          <div style="display:flex;gap:6px;justify-content:center;margin-top:8px;">
            <button class="btn btn-sm btn-sec" onclick="ULOS_ISLAMIC_PRO.resetTasbih()">রিসেট</button>
            <span class="muted" style="align-self:center;">আজকের মোট জিকির: <strong>${ip.totalZikrToday}</strong></span>
          </div>
        </div>

        <!-- Quran Study -->
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">📖 কুরআন ও দ্বীন শিক্ষা লগ</div>
          <div class="grid-2">
            <input id="qSurah" value="${esc(ip.quranProgress.surah)}" placeholder="সূরা / পারা" />
            <input id="qMins" type="number" step="5" value="${esc(ip.quranProgress.minutes)}" placeholder="মিনিট" />
          </div>
          <input id="qNote" value="${esc(ip.quranProgress.note)}" placeholder="আজকের শিক্ষা / তাফসির নোট..." />
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_ISLAMIC_PRO.saveQuran()">তিলাওয়াত আপডেট করুন (+15 XP)</button>
        </div>

        <!-- Masnun Dua Vault -->
        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:6px;">
            <span>🤲 মাসনুন দোয়া ভান্ডার</span>
            <button class="btn btn-sm btn-sec" onclick="ULOS_ISLAMIC_PRO.promptAddDua()">+ নতুন দোয়া</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${ip.duas.map(function (d) {
              return `
                <div style="background:rgba(255,255,255,0.02);padding:8px;border-radius:8px;border-left:3px solid #eab308;">
                  <div style="font-weight:700;color:#38bdf8;">${esc(d.title)}</div>
                  ${d.arabic ? `<div style="font-size:14px;color:#facc15;direction:rtl;text-align:right;margin:2px 0;">${esc(d.arabic)}</div>` : ""}
                  <div class="muted" style="font-size:11px;">${esc(d.bangla)}</div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    // --- SUB-TAB 4: মুহাসাবা ও অটো কাজা কাউন্টার ---
    else if (activeIslamicTab === "muhasabah") {
      const qaza = ip.qazaUmriTotal;
      bodyHtml = `
        <!-- Auto Qaza Umri Ledger -->
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">⏳ কাজা নামাজ ক্যালকুলেটর (আজীবন ট্র্যাক)</div>
          <div class="muted" style="margin-bottom:6px;">ফরজ নামাজ কাযা হলে স্বয়ংক্রিয়ভাবে এখানে যোগ হয়। আদায় করলে 'আদায় (-১)' চাপুন।</div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center;">
            ${SALAH_NAMES.map(function (s) {
              return `
                <div style="background:rgba(255,255,255,0.03);padding:6px 2px;border-radius:6px;">
                  <div style="font-size:10px;font-weight:700;">${esc(s.name.split(" ")[0])}</div>
                  <div style="font-size:15px;font-weight:900;color:#f87171;">${qaza[s.id] || 0}</div>
                  <button class="btn btn-sm btn-sec" style="font-size:9px;padding:2px 4px;margin-top:2px;" onclick="ULOS_ISLAMIC_PRO.decQaza('${s.id}')">-১</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- 9:40 PM Muhasabah -->
        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">🌙 ঘুমের আগের মুহাসাবা (৯:৪০ PM Cookie Jar-এর সাথে সংযুক্ত)</div>
          <textarea id="muhGood" placeholder="১. আজকের সেরা নেক আমল কী ছিল? (আলহামদুলিল্লাহ)"></textarea>
          <textarea id="muhBad" placeholder="২. আজ কোন ভুল/গুনাহ হয়েছিল? (আস্তাগফিরুল্লাহ ও তওবা)"></textarea>
          <textarea id="muhPlan" placeholder="৩. আগামীকাল কোন বিষয়ে নিজেকে আরও খাঁটি করব? (ইনশাআল্লাহ)"></textarea>
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_ISLAMIC_PRO.saveMuhasabah()">মুহাসাবা সংরক্ষণ করুন (+25 XP)</button>
        </div>

        <div style="margin-top:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">📜 পূর্ববর্তী মুহাসাবা রেকর্ড:</div>
          ${ip.muhasabahHistory.slice(0, 3).map(function (m) {
            return `
              <div style="background:var(--card2);padding:7px;border-radius:6px;margin-bottom:4px;" class="muted">
                <strong>${esc(m.date)}:</strong> নেক: ${esc(m.good)} | তওবা: ${esc(m.bad)} | সংকল্প: ${esc(m.plan)}
              </div>
            `;
          }).join("") || '<div class="muted">এখনো কোনো মুহাসাবা সংরক্ষিত হয়নি।</div>'}
        </div>
      `;
    }

    box.innerHTML = `
      <div class="card-title">
        <span>🌙 ইসলামী জিন্দেগী প্রো (আমল ও মুহাসাবা)</span>
        <span class="pill" style="color:#10b981;">তাকওয়া স্কোর: ${stats.totalScore}%</span>
      </div>

      <div style="height:7px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;margin-bottom:8px;">
        <div style="width:${stats.totalScore}%;height:100%;background:linear-gradient(90deg,#10b981,#eab308);"></div>
      </div>

      <div class="grid-4" style="margin-bottom:8px;">
        <div class="stat-box"><div class="stat-val">${stats.farzCount}/5</div><div class="stat-lbl">ফরজ সালাত</div></div>
        <div class="stat-box"><div class="stat-val">${stats.doneAmals}/${stats.totalAmals}</div><div class="stat-lbl">সুন্নাহ আমল</div></div>
        <div class="stat-box"><div class="stat-val">${stats.zikrCount}</div><div class="stat-lbl">জিকির</div></div>
        <div class="stat-box"><div class="stat-val">${stats.quranMins}m</div><div class="stat-lbl">কুরআন</div></div>
      </div>

      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
        <button class="btn btn-sm ${activeIslamicTab === "amal" ? "" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setTab('amal')">🕌 সালাত ও আমল</button>
        <button class="btn btn-sm ${activeIslamicTab === "judge" ? "" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setTab('judge')">⚖️ বিচারক ও সিদ্ধান্ত</button>
        <button class="btn btn-sm ${activeIslamicTab === "zikr" ? "" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setTab('zikr')">📿 জিকির ও দোয়া</button>
        <button class="btn btn-sm ${activeIslamicTab === "muhasabah" ? "" : "btn-sec"}" onclick="ULOS_ISLAMIC_PRO.setTab('muhasabah')">🌙 মুহাসাবা ও কাজা</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ========================================================================
  // 5. PUBLIC API (window.ULOS_ISLAMIC_PRO)
  // ========================================================================
  const ULOS_ISLAMIC_PRO = {
    setTab: function (t) { activeIslamicTab = t; renderIslamicProCard(); },

    setSalah: function (salahId, mode) {
      ensureIslamicState();
      const ip = ULOS.state.islamicPro;
      const prev = ip.salahToday[salahId];
      ip.salahToday[salahId] = mode;

      if ((mode === "missed" || mode === "qaza") && prev !== "missed" && prev !== "qaza") {
        ip.qazaUmriTotal[salahId] = (ip.qazaUmriTotal[salahId] || 0) + 1;
      }

      saveIslamic();
      const pts = mode === "jamat" ? 15 : (mode === "alone" ? 10 : (mode === "qaza" ? 5 : 0));
      if (pts > 0) ULOS.addXP(pts, salahId + " সালাত");
      renderIslamicProCard();
    },

    toggleNafl: function (naflId) {
      ensureIslamicState();
      const ip = ULOS.state.islamicPro;
      ip.naflToday[naflId] = !ip.naflToday[naflId];
      if (ip.naflToday[naflId]) ULOS.addXP(10, naflId + " নফল");
      saveIslamic();
      renderIslamicProCard();
    },

    toggleAmal: function (amalId) {
      ensureIslamicState();
      const a = ULOS.state.islamicPro.amals.find(function (x) { return x.id === amalId; });
      if (a) {
        a.done = !a.done;
        if (a.done) ULOS.addXP(5, a.cat);
        saveIslamic();
        renderIslamicProCard();
      }
    },

    promptAddAmal: function () {
      const txt = prompt("নতুন সুন্নাহ / আখলাক আমল লিখুন:");
      if (!txt || !txt.trim()) return;
      ensureIslamicState();
      ULOS.state.islamicPro.amals.push({
        id: "am_" + Date.now(), text: txt.trim(), cat: "আমল", done: false
      });
      saveIslamic();
      renderIslamicProCard();
      toast("আমল যোগ হয়েছে", txt.trim());
    },

    evalAction: function () {
      const act = (document.getElementById("islActionInput")?.value || "").trim();
      const niyyah = document.getElementById("islNiyyah")?.value || "neutral";
      const harm = document.getElementById("islHarm")?.value || "no";
      if (!act) return toast("ইসলামী বিচারক", "আগে কাজটি বর্ণনা করুন।");

      const res = evaluateActionLogic(act, "auto", niyyah, harm);
      const out = document.getElementById("islVerdictOutput");
      if (out) {
        out.style.display = "block";
        out.style.background = res.verdictType === "bad" ? "rgba(239,68,68,0.18)" : (res.verdictType === "warn" ? "rgba(245,158,11,0.18)" : "rgba(16,185,129,0.18)");
        out.style.border = "1px solid " + (res.verdictType === "bad" ? "#ef4444" : (res.verdictType === "warn" ? "#f59e0b" : "#10b981"));
        out.innerHTML = `<strong>${esc(res.title)}</strong><br>${esc(res.detail)}<br><div style="margin-top:4px;color:#38bdf8;"><strong>পরামর্শ:</strong> ${esc(res.advice)}</div>`;
      }
      ULOS.addXP(10, "আত্মসমালোচনা");
    },

    evalDecision: function () {
      const d1 = document.getElementById("idf_1")?.checked;
      const d2 = document.getElementById("idf_2")?.checked;
      const d3 = document.getElementById("idf_3")?.checked;
      const d4 = document.getElementById("idf_4")?.checked;
      const d5 = document.getElementById("idf_5")?.checked;
      const title = (document.getElementById("islDecisionTitle")?.value || "সিদ্ধান্ত").trim();

      const out = document.getElementById("islDecOutput");
      if (!out) return;

      if (d1 && d2 && d3 && d4 && d5) {
        out.innerHTML = `🟢 <strong>অনুমোদিত ও বরকতময়:</strong> '${esc(title)}' সিদ্ধান্তের ৫টি শরিয়াহ শর্তই পূরণ হয়েছে। বিসমিল্লাহ বলে তাওয়াক্কুল করুন ও ২ রাকাত ইস্তিখারা পড়ুন।`;
      } else if (!d1 || !d2 || !d3) {
        out.innerHTML = `🔴 <strong>সতর্কতা:</strong> হালাল নিশ্চিত না হওয়া বা কারো হক/ফরজ নামাজের ক্ষতি হওয়া পর্যন্ত এই সিদ্ধান্ত স্থগিত রাখুন।`;
      } else {
        out.innerHTML = `🟡 <strong>পর্যালোচনা প্রয়োজন:</strong> বাকি শর্তগুলো বিজ্ঞ কারো সাথে পরামর্শ করে নিশ্চিত হন।`;
      }
    },

    askGeminiJudge: function () {
      const act = (document.getElementById("islActionInput")?.value || "").trim();
      const promptTxt =
        "একজন সচেতন মুসলিম পেশাজীবী (Executive Product Safety Officer at SF Jeans Ltd.) হিসেবে কুরআন ও সুন্নাহর আলোকে এই কাজের চুলচেরা বিশ্লেষণ দিন: '" +
        (act || "আজকের কাজের মূল্যায়ন") +
        "'। এতে কোনো গুনাহ বা কারো হক নষ্ট হয়েছে কি না এবং এর ক্ষতিপূরণ ও তওবার উপায় কী?";

      if (global.ULOS_MICRO && typeof ULOS_MICRO.askGemini === "function") {
        const box = document.getElementById("v125GeminiPrompt");
        if (box) box.value = promptTxt;
        if (typeof global.switchTab === "function") global.switchTab("ai");
        ULOS_MICRO.askGemini();
      } else {
        const aiInput = document.getElementById("aiQuery");
        if (aiInput) aiInput.value = promptTxt;
        if (typeof global.switchTab === "function") global.switchTab("ai");
        toast("Gemini Advisor", "প্রম্পট প্রস্তুত হয়েছে!");
      }
    },

    selectTasbih: function (idx) {
      ensureIslamicState();
      ULOS.state.islamicPro.activeTasbihIdx = parseInt(idx, 10) || 0;
      ULOS.state.islamicPro.currentTasbihCount = 0;
      saveIslamic();
      renderIslamicProCard();
    },

    countTasbih: function () {
      ensureIslamicState();
      const ip = ULOS.state.islamicPro;
      const cur = ip.tasbihPresets[ip.activeTasbihIdx % ip.tasbihPresets.length];
      ip.currentTasbihCount += 1;
      ip.totalZikrToday = (ip.totalZikrToday || 0) + 1;

      if (ip.currentTasbihCount === cur.target) {
        try { if (navigator.vibrate) navigator.vibrate([150, 80, 150]); } catch (_) {}
        toast("মাশাআল্লাহ!", cur.name + " " + cur.target + " বার সম্পন্ন!");
        ULOS.addXP(10, "জিকির লক্ষ্য সম্পন্ন");
      }
      saveIslamic();
      renderIslamicProCard();
    },

    resetTasbih: function () {
      ensureIslamicState();
      ULOS.state.islamicPro.currentTasbihCount = 0;
      saveIslamic();
      renderIslamicProCard();
    },

    promptAddTasbih: function () {
      const name = prompt("নতুন জিকিরের নাম লিখুন:");
      if (!name || !name.trim()) return;
      const target = parseInt(prompt("লক্ষ্যমাত্রা কত? (যেমন: 33 বা 100)") || "33", 10);
      ensureIslamicState();
      ULOS.state.islamicPro.tasbihPresets.push({ id: "z_" + Date.now(), name: name.trim(), target: target });
      saveIslamic();
      renderIslamicProCard();
    },

    saveQuran: function () {
      ensureIslamicState();
      const surah = (document.getElementById("qSurah")?.value || "সূরা বাকারা").trim();
      const mins = parseFloat(document.getElementById("qMins")?.value || 20);
      const note = (document.getElementById("qNote")?.value || "").trim();

      ULOS.state.islamicPro.quranProgress = { surah: surah, ayah: 1, minutes: mins, note: note };
      saveIslamic();
      ULOS.addXP(15, "কুরআন তিলাওয়াত");
      renderIslamicProCard();
      toast("কুরআন স্টাডি", surah + " (" + mins + " মিনিট) সংরক্ষিত!");
    },

    promptAddDua: function () {
      const title = prompt("দোয়ার শিরোনাম লিখুন:");
      if (!title || !title.trim()) return;
      const bangla = prompt("দোয়ার বাংলা অর্থ বা উচ্চারণ লিখুন:") || "";
      ensureIslamicState();
      ULOS.state.islamicPro.duas.push({ id: "d_" + Date.now(), title: title.trim(), arabic: "", bangla: bangla.trim() });
      saveIslamic();
      renderIslamicProCard();
    },

    decQaza: function (salahId) {
      ensureIslamicState();
      const q = ULOS.state.islamicPro.qazaUmriTotal;
      if ((q[salahId] || 0) > 0) {
        q[salahId] -= 1;
        saveIslamic();
        ULOS.addXP(15, salahId + " কাজা আদায়");
        renderIslamicProCard();
        toast("আলহামদুলিল্লাহ!", salahId + " কাজা আদায় লগ করা হয়েছে।");
      }
    },

    saveMuhasabah: function () {
      ensureIslamicState();
      const good = (document.getElementById("muhGood")?.value || "").trim();
      const bad = (document.getElementById("muhBad")?.value || "").trim();
      const plan = (document.getElementById("muhPlan")?.value || "").trim();

      if (!good && !bad) return toast("মুহাসাবা", "কমপক্ষে একটি প্রশ্নের উত্তর লিখুন।");

      const rec = { date: todayStr(), good: good, bad: bad, plan: plan };
      ULOS.state.islamicPro.muhasabahHistory.unshift(rec);
      if (ULOS.state.islamicPro.muhasabahHistory.length > 60) ULOS.state.islamicPro.muhasabahHistory.length = 60;

      // Also push to Mindset Cookie Jar
      if (good) {
        if (!ULOS.state.mindset) ULOS.state.mindset = { cookieJar: [] };
        if (!Array.isArray(ULOS.state.mindset.cookieJar)) ULOS.state.mindset.cookieJar = [];
        ULOS.state.mindset.cookieJar.unshift({ text: "[মুহাসাবা নেক আমল] " + good, date: todayStr() });
      }

      saveIslamic();
      ULOS.addXP(25, "দৈনিক মুহাসাবা");
      renderIslamicProCard();
      toast("মুহাসাবা সংরক্ষিত", "Cookie Jar ও আমলনামায় রেকর্ড করা হয়েছে!");
    }
  };

  function hookHealthCheckIslamic() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._v128IslHooked) return;
    const next = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && out.innerHTML.indexOf("v12_islamic_pro_engine.js") === -1) {
        out.innerHTML = out.innerHTML + "<br>✅ v12_islamic_pro_engine.js (Taqwa Score + Salah/Nafl + Qaza Umri + Islamic Judge + Tasbih + Muhasabah)";
      }
    };
    next._v128IslHooked = true;
    global.runHealthCheck = next;
  }

  if (global.ULOS && ULOS.bus && typeof ULOS.bus.on === "function") {
    ULOS.bus.on("ready", renderIslamicProCard);
    ULOS.bus.on("state:updated", renderIslamicProCard);
  }
  setTimeout(function () {
    renderIslamicProCard();
    hookHealthCheckIslamic();
  }, 320);
  setInterval(renderIslamicProCard, 4500);

  global.ULOS_ISLAMIC_PRO = ULOS_ISLAMIC_PRO;
})(window);
