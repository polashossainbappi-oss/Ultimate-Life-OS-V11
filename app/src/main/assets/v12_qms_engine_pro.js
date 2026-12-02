/* ==========================================================================
   ULTIMATE LIFE OS V12.9 — QMS & APPAREL PRODUCT SAFETY MASTER ENGINE
   File: app/src/main/assets/v12_qms_engine_pro.js
   Tailored for Palash Hossain Bappi (Executive Product Safety, SF Jeans Ltd. -> QMS Manager 2027)
   ISO 9001:2026 Ready • Apparel Product Safety • 8D CAPA • 5-Why & Fishbone • Auditor Defense
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY_QMS = "ulos_qms_safety_engine_v1";

  // --- Curriculum & ISO 9001:2026 Lessons ---
  const QMS_LESSONS = [
    {
      id: "les_1",
      title: "ISO 9001:2026 Transition & Climate/Risk Amendments",
      category: "ISO Standards",
      clause: "Clause 4 & 6",
      summary: "IAF/ISO যৌথ নির্দেশিকা অনুযায়ী ক্লজ ৪.১ ও ৪.২-এ জলবায়ু পরিবর্তন ও সাপ্লাই চেইনের ঝুঁকি বাধ্যতামূলক বিবেচনা। প্রসেস অ্যাপ্রোচ ও রিস্ক-বেসড থিংকিং (RPN = Severity × Occurrence × Detection)।",
      keyPoints: [
        "Clause 4.1: প্রতিষ্ঠানে পরিবেশগত ও জলবায়ু ঝুঁকি নির্ধারণ আবশ্যক।",
        "Clause 6.1: রিস্কের তীব্রতা অনুযায়ী প্রিভেন্টিভ অ্যাকশন প্ল্যান।",
        "IAF ট্রানজিশন অডিটে রিস্ক ম্যাট্রিক্স ও সুযোগের প্রমাণপত্র প্রদর্শন।"
      ]
    },
    {
      id: "les_2",
      title: "Apparel Product Safety & Child Safety Standards",
      category: "Product Safety",
      clause: "CPSIA / EN 14682 / ASTM F963",
      summary: "বাচ্চাদের পোশাকে কর্ড/ড্রস্ট্রিং নিরাপত্তা (EN 14682), ছোট পার্টসের বিষাক্ততা ও চোকিং হ্যাজার্ড (16 CFR 1501 Small Parts Cylinder Test), এবং লেড/থ্যালেটস কমপ্লায়েন্স।",
      keyPoints: [
        "EN 14682 Zone A (Head/Neck): বাচ্চাদের কাপড়ে কোনো ফ্রি ড্রস্ট্রিং বা কর্ড রাখা সম্পূর্ণ নিষিদ্ধ।",
        "ASTM F963: বাটনে ছোট পার্টস টেস্টে বাটন খুলে সিলিন্ডারে প্রবেশ করলে রিকল ঝুঁকি।",
        "CPSIA: ট্রিমসে লেড ১০০ পিপিএম ও থ্যালেটস ১০০০ পিপিএম-এর নিচে হতে হবে।"
      ]
    },
    {
      id: "les_3",
      title: "Broken Needle Control & 9-Point Metal Detection (MD)",
      category: "Floor Safety",
      clause: "ISO 9001:2015 Clause 7.1.5",
      summary: "১-টু-১ নিডল এক্সচেঞ্জ রেজিস্টার, ভাঙা সুইয়ের টুকরা ম্যাচিং ও মেটাল ডিটেক্টর ১.০ মিমি Fe টেস্ট হেডের ৯-পয়েন্ট ক্যালিব্রেশন প্রটোকল।",
      keyPoints: [
        "১০০% ভাঙা সুঁচের টুকরা মিলিয়ে বোর্ডে টেপ দিয়ে লাগানো না পর্যন্ত নতুন সুই দেওয়া যাবে না।",
        "টুকরা না পাওয়া গেলে পুরো বান্ডেল/লট কোয়ারেন্টাইন ও হ্যান্ড মেটাল ডিটেক্টর দিয়ে সার্চ আবশ্যক।",
        "প্যাকিং কনভেয়ার মেটাল ডিটেক্টর শিফটে ৩ বার (সকাল, দুপুর, বিকাল) ৯-পয়েন্ট টেস্ট করতে হবে।"
      ]
    },
    {
      id: "les_4",
      title: "SafGuard Mechanical Pull Test & Button Pinch Setting",
      category: "Mechanical Safety",
      clause: "ASTM D7142 / 16 CFR 1500.51-53",
      summary: "স্ন্যাপ ও বাটন পুল টেস্ট (ন্যূনতম ৭০ নিউটন বা ৯০ নিউটন / ২১ পাউন্ড শক্তি ১০ সেকেন্ড ধরে রাখা) এবং পিঞ্চ গেজ দিয়ে স্ন্যাপ সেটিং পর্যবেক্ষণ।",
      keyPoints: [
        "SafGuard মেশিনে লোড সেল প্রতি শিফটে জিরো ব্যালেন্স যাচাই করা।",
        "প্রতিটি কালার ও সাইজ সেটের ৫ পিস করে গার্মেন্টস ওয়াশের আগে ও পরে পুল টেস্ট করা।",
        "বাটন কাস্টমার স্ট্যান্ডার্ড অনুযায়ী ২১ পাউন্ড বা ৯০ নিউটন ১০ সেকেন্ড ধরে রাখলে PASS।"
      ]
    },
    {
      id: "les_5",
      title: "8D CAPA & Ishikawa Fishbone Root Cause Analysis",
      category: "CAPA Methodology",
      clause: "Clause 10.2 Nonconformity & Corrective Action",
      summary: "নন-কনফরমিটি দেখা দিলে ডি১ থেকে ডি৮ পর্যন্ত কাঠামোগত সমাধান: কন্টেনমেন্ট, ৫-হোয়াই রুট কজ, ফিশবোন (Man, Machine, Material, Method, Measurement, Environment)।",
      keyPoints: [
        "D3 কন্টেনমেন্ট: তাৎক্ষণিক কোয়ারেন্টাইন ও চলমান ফ্লোরে ডিফেক্ট ছড়ানো বন্ধ করা।",
        "D4 রুট কজ: ৫ বার 'কেন' প্রশ্ন করে মূল টেকনিক্যাল ও সিস্টেমিক ত্রুটি বের করা।",
        "D7 প্রিভেনশন: এসওপি ও চেকলিস্ট আপডেট করে ভবিষ্যতে পুনরাবৃত্তি ঠেকানো।"
      ]
    },
    {
      id: "les_6",
      title: "Measurement Tape Verification & Lux Meter Inspection",
      category: "Quality Inspection",
      clause: "Calibration Standards",
      summary: "স্টিল রুলার দিয়ে ফাইবারগ্লাস ফিতা যাচাই (+/-১ মিমি টলারেন্স) ও ৯০ দিনের এক্সপায়ারি টোকেন ইস্যু। কোয়ালিটি টেবিলে ন্যূনতম ৭৫০ থেকে ১০০০ লাক্স আলো নিশ্চিত করা।",
      keyPoints: [
        "প্রতিটি টেপ ফিতার মেয়াদ সর্বোচ্চ ৩ মাস (৯০ দিন)। টোকেনবিহীন টেপ ব্যবহার নিষিদ্ধ।",
        "লাইটিং: নরমাল সুইংয়ে ৫০০ লাক্স, কিউসি ও শেড শেকিং টেবিলে ১০০০ লাক্স আলো জরুরি।"
      ]
    }
  ];

  // Presets for Real-life Floor Incidents
  const INCIDENT_PRESETS = [
    {
      id: "broken_needle",
      title: "Sewing Line 04: Broken Needle tip missing during kidswear fleece run",
      dept: "Sewing Floor - Module 04",
      buyer: "Wrangler / Kontoor",
      style: "KIDS-FL-2026",
      severity: "CRITICAL",
      rawText: "আজ সকাল ১০:৩০ এ সুইং লাইন ৪ এ বাচ্চা ছেলেদের ডেনিম প্যান্ট সেলাই করার সময় সুঁচ ভেঙ্গে যায়। কিন্তু অপারেটর ভাঙ্গা সুঁচের অগ্রভাগ (tip) খুঁজে পায় নি। ইতিমধ্যে ২০০ পিস প্যান্ট তৈরি হয়ে মেটাল চেকিং এর জন্য গিয়েছে। বায়ার রিকোয়ারমেন্ট অনুযায়ী 100% কোয়ারেন্টাইন ও মেটাল ডিটেকশন দরকার।"
    },
    {
      id: "pull_fail",
      title: "Wash Plant / Snap Pull Test: 64N Failure (Target 90N / 21 lbs)",
      dept: "Finishing & Wash Quality",
      buyer: "H&M",
      style: "HM-DNM-88",
      severity: "HIGH",
      rawText: "আজ বিকাল ৩:০০ টায় ওয়াশ পরবর্তী সাইজ-সেট স্ন্যাপ বাটনে SafGuard পুল টেস্ট করার সময় ৬৪ নিউটন বলে বাটন খুলে গেছে। যেখানে বায়ার স্পেক ন্যূনতম ৯০ নিউটন / ২১ পাউন্ড ১০ সেকেন্ড। অটো বাটন অ্যাটাচিং মেশিনের প্রেসার গেজ আনক্যালিব্রেটেড থাকার সন্দেহ হচ্ছে।"
    },
    {
      id: "metal_detector",
      title: "Packing 9-Point Metal Detector false tripping & uncalibrated test ring",
      dept: "Packing & Finishing Section",
      buyer: "C&A",
      style: "CA-SHIRT-02",
      severity: "HIGH",
      rawText: "প্যাকিং কনভেয়ার মেটাল ডিটেক্টরে ৯-পয়েন্ট ক্যালিব্রেশন টেস্ট করার সময় মাঝের ৫ ও ৬ নম্বর জোনে ১.০ মিমি Fe টেস্ট ব্লকে বিপ বা সিগন্যাল দিতে ব্যর্থ হয়েছে। সেন্সিটিভিটি কমে গেছে অথবা কনভেয়ার বেল্টে মেটাল ডাস্ট জমেছে।"
    },
    {
      id: "shrinkage_variance",
      title: "Bulk Fabric Relaxation & Shrinkage length out of tolerance (-4.5%)",
      dept: "Cutting & CAD Section",
      buyer: "Zara Kids",
      style: "ZR-TSHIRT-04",
      severity: "MEDIUM",
      rawText: "রোল নং R-102 কাটিং করার পর ওয়াশ ট্রায়ালে দেখা গেছে লম্বায় স্রিঙ্কেজ টলারেন্স ছাড়িয়ে গেছে (প্রকৃত -৭.২%, যেখানে স্পেক ছিল -৪.৫%)। ফলে ধোয়ার পর ইনসিম মাপ বায়ারের মিনিমাম লিমিটের চেয়ে ১.২ সেমি ছোট আসছে।"
    }
  ];

  // Auditor Defense Scenarios
  const AUDITOR_SCENARIOS = [
    {
      id: "aud_1",
      topic: "Broken Needle Protocol Challenge",
      auditorQuestion: "If an operator breaks a needle at 11:00 AM and cannot find the tip, what exact physical action occurs on the line within the next 15 minutes?",
      defenseAnswerBn: "১. অপারেটর সাথে সাথে মেশিন বন্ধ করবে এবং সুপারভাইজারকে জানাবে।\n২. সুপারভাইজার ভাঙা সুই রেজিস্টার বুকে এন্ট্রি করে ১-টু-১ বোর্ড চেক করবে।\n৩. সুইয়ের পুরো অংশ না মেলা পর্যন্ত নতুন সুই দেওয়া হবে না।\n৪. ঐ মেশিনের শেষ ১০ পিস গার্মেন্টস এবং আশেপাশের ৩ ফুট এলাকা হ্যান্ড মেটাল ডিটেক্টর ও ম্যাগনেট বার দিয়ে সুইপ করা হবে।\n৫. সম্পূর্ণ গার্মেন্টস কোয়ারেন্টাইন বক্সে লক করা হবে এবং কনভেয়ার এমডিতে পাস করিয়ে ছাড়পত্র দেওয়া হবে।",
      isoClause: "ISO 9001:2015 Clause 8.7 (Nonconforming Outputs)"
    },
    {
      id: "aud_2",
      topic: "SafGuard Pull Tester Calibration Validity",
      auditorQuestion: "Show me how you ensure this SafGuard mechanical pull tester does not give false pass readings due to worn-out springs or load-cell drift?",
      defenseAnswerBn: "১. আমাদের কাছে আন্তর্জাতিক এনবিএল/অনুমোদিত ল্যাব কর্তৃক বার্ষিক ক্যালিব্রেশন সার্টিফিকেট সংরক্ষিত আছে।\n২. আমরা প্রতি শিফটের শুরুতে সার্টিফাইড ৫ কেজি ও ১০ কেজি স্ট্যান্ডার্ড ডেড-ওয়েট ঝুলিয়ে জিরো রিডিং ও অ্যাকুরেসি ভেরিফাই করি।\n৩. টোকেন ও লক-ইন রেজিস্টারে প্রতিদিনের ভেরিফিকেশন সাইন-অফ থাকে। কোনো ধরনের ৫% বিচ্যুতির ক্ষেত্রে মেশিন সরাসরি 'UNDER MAINTENANCE' ঘোষণা করা হয়।",
      isoClause: "ISO 9001:2015 Clause 7.1.5 (Monitoring and Measuring Resources)"
    },
    {
      id: "aud_3",
      topic: "ISO 9001:2026 Climate & Risk Integration",
      auditorQuestion: "Under the updated ISO 9001:2026 requirements, how does your Product Safety department address Climate Change risks in fabric storage and trim durability?",
      defenseAnswerBn: "১. ক্লজ ৪.১ ও ৪.২ অনুযায়ী আমরা চরম আর্দ্রতা ও তাপমাত্রার প্রভাবকে আমাদের কোয়ালিটি রিস্ক ম্যাট্রিক্সে অন্তর্ভুক্ত করেছি।\n২. অতিরিক্ত আর্দ্রতার কারণে মেটাল ট্রিমসে অক্সিডেশন/মরিচা এবং ওয়াশ শ্রিঙ্কেজের ফ্ল্যাকচুয়েশন মনিটর করার জন্য ফেব্রিক গোডাউনে হাইগ্রোমিটার ও ডিহিউমিডিফায়ার স্থাপন করা হয়েছে।\n৩. প্যাকেজিংয়ে সিলিকা জেল ব্যবহারের এসওপি এবং ড্রয়িং টাইমে ক্লাইমেট অ্যাডাপ্টেশন প্রটোকল চালু রয়েছে।",
      isoClause: "ISO 9001:2026 Clause 4.1 & 6.1 (Climate Action Amendments)"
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
  function getDefaultQmsState() {
    return {
      xp: 150,
      streak: 5,
      completedLessons: ["les_1", "les_3"],
      dailyTaskDone: false,
      dailyTaskText: "Line 4 Calibration Walk: Verify SafGuard mechanical pull tester zero gauge error & record 9-Point Needle Detector calibration sheet with 1.0mm Fe head.",
      generatedDocs: [], // { id, type: 'NCR'|'8D'|'SOP', date, title, dept, buyer, style, contentHtml, contentTxt }
      activeDocType: "NCR",
      activeTab: "generator", // 'generator' | 'curriculum' | 'solver' | 'rca'
      rcaWorkspaces: [
        {
          id: "rca_demo_1",
          problem: "Wash snap button pulling out under 70N force in fleece line",
          whys: [
            "বাটন কেন ৬০ নিউটনে খুলে গেল? -> বাটনের ডায়ামিটার ফেব্রিক গ্রিপে আলগা ছিল।",
            "গ্রিপ কেন আলগা ছিল? -> অটো পিঞ্চ অ্যাটাচিং প্রেসার কম ছিল (৪.৫ বার এর বদলে ৩.০ বার)।",
            "প্রেসার কেন কম ছিল? -> এয়ার কম্প্রেশার লাইনে লিকেজ ছিল।",
            "লিকেজ কেন ধরা পড়েনি? -> ডেইলি পিঞ্চ গেজ চেকলিস্ট শিফটের শুরুতে ভেরিফাই করা হয়নি।",
            "কেন ভেরিফাই করা হয়নি (Root Cause)? -> প্রিভেন্টিভ মেইনটেন্যান্স এসওপিতে শিফট শুরুর পূর্বে এয়ার প্রেসার লক-আউট চেকিংয়ের বাধ্যতামূলক সাইন-অফ ছিল না।"
          ],
          fishbone: {
            man: "অপারেটরের পিঞ্চ সেটিং ভেরিফিকেশন ট্রেনিং অভাব",
            machine: "অটো বাটন মেশিনের নিউমেটিক প্রেসার লিকেজ",
            material: "৩০০ জিএসএম হেভি ফ্লিস ফ্যাব্রিকে লং প্রং স্ন্যাপের বদলে শর্ট প্রং ব্যবহার",
            method: "প্রি-প্রোডাকশন পুল ট্রায়াল লক ছাড়া বাল্ক সুইং চালু",
            measurement: " SafGuard গেজের উইকলি জিরো-এরর ক্যালিব্রেশন মিসিং",
            environment: "ওয়াশিং তাপমাত্রা অতিরিক্ত থাকায় ফেব্রিক ফাইবারে ফাটল"
          }
        }
      ]
    };
  }

  function ensureQmsState() {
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
          toast("+" + pts + " XP", label || "QMS Progress");
        },
        bus: { _e: {}, on: function (k, f) { (this._e[k] = this._e[k] || []).push(f); }, emit: function (k, d) { (this._e[k] || []).forEach(function (f) { try { f(d); } catch (_) {} }); } },
        native: {}
      };
    }
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};

    if (!ULOS.state.qmsEngine || typeof ULOS.state.qmsEngine !== "object") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_QMS);
        ULOS.state.qmsEngine = saved ? JSON.parse(saved) : getDefaultQmsState();
      } catch (_) {
        ULOS.state.qmsEngine = getDefaultQmsState();
      }
    }

    const qe = ULOS.state.qmsEngine;
    if (!Array.isArray(qe.completedLessons)) qe.completedLessons = ["les_1", "les_3"];
    if (!Array.isArray(qe.generatedDocs)) qe.generatedDocs = [];
    if (!Array.isArray(qe.rcaWorkspaces)) qe.rcaWorkspaces = [];
    if (!qe.activeDocType) qe.activeDocType = "NCR";
    if (!qe.activeTab) qe.activeTab = "generator";
  }

  function saveQms() {
    ensureQmsState();
    try {
      localStorage.setItem(STORAGE_KEY_QMS, JSON.stringify(ULOS.state.qmsEngine));
    } catch (_) {}
    if (typeof ULOS.save === "function") ULOS.save();
  }

  // ========================================================================
  // 2. DOCUMENT GENERATION LOGIC (NCR, 8D CAPA, SOP)
  // ========================================================================
  function generateQmsDocument(rawText, docType, dept, buyer, style, severity) {
    const docId = docType + "-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + Math.floor(100 + Math.random() * 900);
    const dateStr = new Date().toLocaleDateString("en-GB");

    let title = "";
    let contentTxt = "";
    let contentHtml = "";

    if (docType === "NCR") {
      title = "NON-CONFORMANCE REPORT (NCR) — " + docId;
      contentTxt = [
        "SF JEANS LTD. | QUALITY MANAGEMENT SYSTEM",
        "STANDARD: ISO 9001:2015 / ISO 9001:2026 READY | CLAUSE 8.7",
        "----------------------------------------------------------------",
        "REPORT ID: " + docId + " | DATE: " + dateStr + " | SEVERITY: " + severity,
        "DEPARTMENT: " + dept + " | BUYER: " + buyer + " | STYLE: " + style,
        "----------------------------------------------------------------",
        "1. DESCRIPTION OF NON-CONFORMANCE (অনিয়মের বিবরণ):",
        rawText,
        "",
        "2. IMMEDIATE CONTAINMENT ACTIONS (তাৎক্ষণিক কন্টেনমেন্ট):",
        "- All running pieces immediately quarantined in red bins.",
        "- 100% inspection initiated using SafGuard / Hand Metal Detector.",
        "- Notification sent to Production Manager & QMS Lead.",
        "",
        "3. ROOT CAUSE SUMMARY (মূল কারণ):",
        "- Process deviation and verification gap identified on the floor.",
        "",
        "4. DISPOSITION & CORRECTIVE ACTION (নিষ্পত্তি ও সংশোধন):",
        "- Complete 100% sort, segregation, and re-inspection required.",
        "- Authorized signatory re-inspection before lot release.",
        "----------------------------------------------------------------",
        "ISSUED BY: Executive Product Safety Officer | STATUS: OPEN - PENDING CAPA"
      ].join("\n");

      contentHtml = `
        <div style="border:2px solid #ef4444;border-radius:10px;padding:12px;background:rgba(239,68,68,0.05);font-size:12px;">
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid #ef4444;padding-bottom:6px;margin-bottom:8px;">
            <div>
              <strong style="color:#ef4444;font-size:13px;">${esc(title)}</strong>
              <div class="muted">Standard: ISO 9001:2026 Clause 8.7 | Severity: <span style="color:#ef4444;font-weight:700;">${esc(severity)}</span></div>
            </div>
            <div style="text-align:right;">
              <div>Date: ${esc(dateStr)}</div>
              <div class="muted">Dept: ${esc(dept)}</div>
            </div>
          </div>
          <div style="margin-bottom:8px;">
            <strong>১. অনিয়মের পূর্ণ বিবরণ (Incident Description):</strong>
            <p style="background:rgba(255,255,255,0.03);padding:6px;border-radius:6px;margin-top:3px;">${esc(rawText)}</p>
          </div>
          <div style="margin-bottom:8px;">
            <strong>২. তাৎক্ষণিক কন্টেনমেন্ট (D3 Containment Actions):</strong>
            <ul style="padding-left:16px;margin-top:3px;" class="muted">
              <li>চলমান লটের সমস্ত পিস লাল কন্টেনমেন্ট বক্সে তাৎক্ষণিক কোয়ারেন্টাইন করা হলো।</li>
              <li>১০০% পিস হ্যান্ড মেটাল ডিটেক্টর ও রি-পুল টেস্টের আওতায় আনা হয়েছে।</li>
              <li>উৎপাদন লাইন সাময়িকভাবে স্থগিত রেখে কিউএমএস ম্যানেজারকে রিপোর্ট করা হয়েছে।</li>
            </ul>
          </div>
          <div style="display:flex;justify-content:space-between;border-top:1px dashed rgba(255,255,255,0.1);padding-top:6px;margin-top:6px;" class="muted">
            <span>Buyer: <strong>${esc(buyer)}</strong> | Style: <strong>${esc(style)}</strong></span>
            <span style="color:#10b981;font-weight:700;">Status: OFFICIAL AUDIT NCR READY</span>
          </div>
        </div>
      `;
    } else if (docType === "8D") {
      title = "8D CAPA REPORT — " + docId;
      contentTxt = [
        "SF JEANS LTD. | 8D PROBLEM SOLVING METHODOLOGY",
        "STANDARD: ISO 9001:2015 CLAUSE 10.2 / APPAREL SAFETY STANDARDS",
        "----------------------------------------------------------------",
        "FILE ID: " + docId + " | DATE: " + dateStr + " | SEVERITY: " + severity,
        "DEPARTMENT: " + dept + " | BUYER: " + buyer + " | STYLE: " + style,
        "----------------------------------------------------------------",
        "D1 - TEAM FORMATION: Product Safety Exec, QMS Lead, Line Supervisor, Maintenance Tech",
        "D2 - PROBLEM DESCRIPTION: " + rawText,
        "D3 - INTERIM CONTAINMENT ACTIONS: 100% quarantine, 3-foot magnetic floor search, batch re-inspection.",
        "D4 - ROOT CAUSE ANALYSIS (5-Why & Fishbone): Operator bypass & pneumatic line pressure deviation.",
        "D5 - PERMANENT CORRECTIVE ACTION (PCA): Install digital pressure interlock & mandatory 1-to-1 logbook sign-off.",
        "D6 - IMPLEMENTATION & VALIDATION: Pilot run 300 pieces tested with 100% pass result.",
        "D7 - SYSTEMIC PREVENTIVE ACTION: SOP & preventive maintenance schedule updated across all factory lines.",
        "D8 - TEAM CLOSURE & RECOGNITION: Audit closure confirmed by QMS Manager.",
        "----------------------------------------------------------------",
        "STATUS: FORMAL 8D CLOSED & AUDIT COMPLIANT"
      ].join("\n");

      contentHtml = `
        <div style="border:2px solid #38bdf8;border-radius:10px;padding:12px;background:rgba(56,189,248,0.05);font-size:12px;">
          <div style="display:flex;justify-content:space-between;border-bottom:1px solid #38bdf8;padding-bottom:6px;margin-bottom:8px;">
            <div>
              <strong style="color:#38bdf8;font-size:13px;">${esc(title)}</strong>
              <div class="muted">ISO 9001:2026 Clause 10.2 | Buyer: ${esc(buyer)} (${esc(style)})</div>
            </div>
            <div style="text-align:right;">
              <div>Date: ${esc(dateStr)}</div>
              <span class="pill" style="color:#38bdf8;">8D CAPA FILE</span>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
            <div style="background:rgba(255,255,255,0.03);padding:6px;border-radius:6px;">
              <strong>D1 Team:</strong> Safety Exec, Maintenance, QMS Lead<br>
              <strong>D2 Problem:</strong> ${esc(rawText.slice(0, 100))}...
            </div>
            <div style="background:rgba(255,255,255,0.03);padding:6px;border-radius:6px;">
              <strong>D3 Conta
