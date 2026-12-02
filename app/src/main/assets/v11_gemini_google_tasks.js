/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — GOOGLE APPS, DIRECT GEMINI & AUTO-TASK AI
   File: app/src/main/assets/v11_gemini_google_tasks.js
   Zero-edit module: Full Google Suite Hub | Direct Gemini Chat/Solver
   Gemini-Powered Task Auto Generator & One-Click Deploy
   ========================================================================== */
(function (global) {
  "use strict";

  let lastAiResponseText = "";
  let generatedAiTasks = [];
  let aiStatusMsg = "প্রশ্ন বা লক্ষ্য লিখুন এবং Direct Gemini বা Auto-Generate Tasks চাপুন।";

  const GOOGLE_SUITE_APPS = [
    { key: "gemini", label: "✨ Gemini", extra: "" },
    { key: "gmail", label: "✉️ Gmail", extra: "Ultimate Life OS V11 Daily Report" },
    { key: "drive", label: "📁 Drive", extra: "" },
    { key: "calendar", label: "📅 Calendar", extra: "" },
    { key: "sheets", label: "📊 Sheets", extra: "" },
    { key: "docs", label: "📄 Docs", extra: "" },
    { key: "keep", label: "📝 Keep", extra: "" },
    { key: "maps", label: "🗺️ Maps", extra: "Shafipur Gazipur" },
    { key: "youtube", label: "▶️ YouTube", extra: "https://www.youtube.com" },
    { key: "translate", label: "🌐 Translate", extra: "https://translate.google.com" }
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

  function typingInside(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function parseTasksFromText(rawText, fallbackTopic) {
    const lines = String(rawText || "")
      .split(/\r?\n/)
      .map(l => l.replace(/^[\s\-*•\d.)]+/, "").trim())
      .filter(l => l.length >= 4 && l.length <= 120);

    const unique = [];
    const seen = new Set();
    for (const line of lines) {
      const key = line.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(line);
      }
      if (unique.length >= 5) break;
    }

    if (unique.length > 0) return unique;

    const topic = (fallbackTopic || "QMS & Daily Goal").slice(0, 35);
    return [
      `Plan & Action: ${topic} — Step 1 Containment/Setup`,
      `Verify & Audit: ${topic} — Step 2 Quality/Execution Check`,
      `Review & Log: ${topic} — Step 3 9:40 PM Cookie Jar & Update`
    ];
  }

  function buildLocalAiDraft(goalText) {
    const g = goalText.trim() || "QMS Manager 2027 & Daily Discipline";
    return [
      `🎯 লক্ষ্য: ${g}`,
      `1. আজকের প্রথম কাজ: "${g}"-এর জন্য প্রয়োজনীয় চেকলিস্ট ও রিসোর্স প্রস্তুত করুন (১৫ মিনিট)।`,
      `2. ফ্লোর / বাস্তবায়ন: প্রোডাক্ট সেফটি (MD, Pull Test, Broken Needle, Tape, CAD) বা দৈনন্দিন রুটিনে বাস্তবায়ন করুন।`,
      `3. ফলো-আপ: ২৪ ঘণ্টার মধ্যে CAPA/ভেরিফিকেশন সম্পন্ন করে লগ আপডেট করুন।`,
      `4. রাত ৯:৪০ PM: Cookie Jar ও মুহাসabah লিখে দিনের অর্জন সংরক্ষণ করুন।`
    ].join("\n");
  }

  function renderDirectGeminiCard() {
    const aiTab = document.getElementById("tab-ai");
    if (!aiTab || typingInside("ulosDirectGeminiAiCard")) return;

    let box = document.getElementById("ulosDirectGeminiAiCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosDirectGeminiAiCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      aiTab.insertBefore(box, aiTab.firstChild);
    }

    const hasKey = !!(global.ULOS && ULOS.state && ULOS.state.settings && ULOS.state.settings.geminiKey);

    box.innerHTML = `
      <div class="card-title">
        <span>🤖 Direct Gemini & Auto-Task Generator</span>
        <span class="pill">${hasKey ? "API Ready" : "Smart Fallback"}</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">${esc(aiStatusMsg)}</div>
      <div class="grid-2">
        <button class="btn btn-sm" onclick="ULOS_GGT.askDirectGemini()">⚡ Ask Gemini Direct</button>
        <button class="btn btn-green btn-sm" onclick="ULOS_GGT.generateAutoTasks()">🪄 Gemini Auto-Tasks</button>
      </div>
      <div class="grid-2">
        <button class="btn btn-sec btn-sm" onclick="ULOS_GGT.deployGeneratedTasks()">📌 Add All (${generatedAiTasks.length}) to Tasks</button>
        <button class="btn btn-sec btn-sm" onclick="ULOS_GGT.copyAiResult()">📋 Copy AI Output</button>
      </div>
      ${lastAiResponseText ? `
        <div style="background:var(--card2);padding:10px;border-radius:8px;font-size:12px;white-space:pre-wrap;margin-top:8px;">${esc(lastAiResponseText)}</div>
      ` : ""}
      ${generatedAiTasks.length ? `
        <div style="margin-top:8px;">
          <div class="muted" style="margin-bottom:4px;"><strong>তৈরিকৃত অটো-টাস্কসমূহ:</strong></div>
          ${generatedAiTasks.map((t, idx) => `
            <div class="list-item">
              <span style="font-size:12px;">${idx + 1}. ${esc(t)}</span>
              <button class="btn btn-sm btn-green" onclick="ULOS_GGT.deploySingleTask(${idx})">+ Add</button>
            </div>
          `).join("")}
        </div>
      ` : ""}
    `;
  }

  function renderGoogleFullConnectCard() {
    const gTab = document.getElementById("tab-google");
    if (!gTab || typingInside("ulosGoogleFullConnectCard")) return;

    let box = document.getElementById("ulosGoogleFullConnectCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosGoogleFullConnectCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      gTab.insertBefore(box, gTab.firstChild);
    }

    const s = ULOS.state || {};
    const quickSummary =
      `Ultimate Life OS V11.0 Summary (${new Date().toLocaleDateString("en-GB")}): ` +
      `Lv.${s.rpg?.level || 1}, XP ${s.rpg?.xp || 0}, Namaz ${s.habits?.namaz || 0}/5, ` +
      `Quran ${s.islamic?.quranMin || 0}m, Hadis ${s.islamic?.hadisMin || 0}m.`;

    box.innerHTML = `
      <div class="card-title">
        <span>🌐 Google Apps Full Connect</span>
        <span class="pill">${GOOGLE_SUITE_APPS.length} Apps</span>
      </div>
      <div class="grid-2">
        ${GOOGLE_SUITE_APPS.map(app => `
          <button class="btn btn-sec btn-sm" onclick="ULOS_GGT.openGoogle('${app.key}', '${esc(app.extra)}')">
            ${esc(app.label)}
          </button>
        `).join("")}
      </div>
      <button class="btn btn-sm btn-full" onclick="ULOS_GGT.sendSummaryToGmail()">✉️ Compose Summary in Gmail</button>
      <div class="muted" style="margin-top:6px;">${esc(quickSummary)}</div>
    `;
  }

  function mountAllGgt() {
    if (!global.ULOS || !ULOS.state) return;
    renderDirectGeminiCard();
    renderGoogleFullConnectCard();
  }

  const ULOS_GGT = {
    openGoogle(appKey, extraText) {
      if (extraText && extraText.startsWith("http")) {
        window.open(extraText, "_blank");
        return;
      }
      if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp(appKey, extraText || "");
      } else {
        window.open("https://www.google.com", "_blank");
      }
    },
    sendSummaryToGmail() {
      const s = ULOS.state || {};
      const body =
        `Assalamu Alaikum,\n\nUltimate Life OS V11.0 Status:\n` +
        `- Level: Lv.${s.rpg?.level || 1} | XP: ${s.rpg?.xp || 0} | Streak: ${s.rpg?.streak || 1}d\n` +
        `- Salah: ${s.habits?.namaz || 0}/5 | Quran: ${s.islamic?.quranMin || 0}m | Hadis: ${s.islamic?.hadisMin || 0}m\n` +
        `- Sadaqah: ৳${s.islamic?.sadaqahTotal || 0}\n\nSent via Ultimate Life OS V11.0`;
      this.openGoogle("gmail", body);
    },
    askDirectGemini() {
      const promptEl = document.getElementById("aiQuery");
      const q = (promptEl && promptEl.value ? promptEl.value : "").trim();
      if (!q) {
        ULOS.bus.emit("toast", { title: "Gemini", msg: "আগে প্রশ্ন বা বিষয় লিখুন।" });
        return;
      }
      aiStatusMsg = "⏳ Gemini-র সাথে সংযোগ হচ্ছে...";
      renderDirectGeminiCard();

      const sysPrompt =
        "You are the personal QMS, Product Safety, Islamic lifestyle, and productivity assistant for Polas Hossain Bappi in Bangladesh. " +
        "Give clear, practical, structured guidance in concise Bangla/Banglish.";

      ULOS.native.askGemini(sysPrompt, q, res => {
        if (res && res.ok && res.text) {
          lastAiResponseText = res.text;
          aiStatusMsg = "✅ Direct Gemini উত্তর এসেছে।";
        } else {
          lastAiResponseText = buildLocalAiDraft(q);
          aiStatusMsg = "ℹ️ API Key না থাকায় বা অফলাইনে স্মার্ট ড্রাফট তৈরি হয়েছে।";
        }
        renderDirectGeminiCard();
      });
    },
    generateAutoTasks() {
      const promptEl = document.getElementById("aiQuery");
      const q = (promptEl && promptEl.value ? promptEl.value : "").trim() ||
        "SF Jeans Product Safety, QMS Manager 2027, Islamic routine, and 9:40 PM Cookie Jar";

      aiStatusMsg = "⏳ Gemini দিয়ে টাস্ক তৈরি হচ্ছে...";
      renderDirectGeminiCard();

      const sysPrompt =
        "Generate 4 to 5 short, actionable daily task titles (one per line, no numbering or extra explanation) in Bangla/English for a Garment Product Safety & QMS professional.";
      const userPrompt = `Create actionable tasks for: ${q}`;

      ULOS.native.askGemini(sysPrompt, userPrompt, res => {
        if (res && res.ok && res.text) {
          lastAiResponseText = res.text;
          generatedAiTasks = parseTasksFromText(res.text, q);
          aiStatusMsg = `✅ Gemini থেকে ${generatedAiTasks.length}টি অটো-টাস্ক তৈরি হয়েছে।`;
        } else {
          const fallback = buildLocalAiDraft(q);
          lastAiResponseText = fallback;
          generatedAiTasks = parseTasksFromText(fallback, q);
          aiStatusMsg = `✅ ${generatedAiTasks.length}টি স্মার্ট অটো-টাস্ক তৈরি হয়েছে (Add All চাপুন)।`;
        }
        renderDirectGeminiCard();
      });
    },
    deploySingleTask(idx) {
      const title = generatedAiTasks[idx];
      if (!title) return;
      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      ULOS.state.tasks.unshift({
        id: "gemini_t_" + Date.now() + "_" + idx,
        title: "🤖 " + title,
        done: false,
        createdAt: new Date().toISOString()
      });
      ULOS.save();
      if (global.render) global.render();
      ULOS.bus.emit("toast", { title: "Task Added", msg: "Active Tasks-এ যুক্ত হয়েছে!" });
    },
    deployGeneratedTasks() {
      if (!generatedAiTasks.length) {
        ULOS.bus.emit("toast", { title: "Auto-Tasks", msg: "আগে Gemini Auto-Tasks চাপুন।" });
        return;
      }
      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      const count = generatedAiTasks.length;
      generatedAiTasks.slice().reverse().forEach((title, i) => {
        ULOS.state.tasks.unshift({
          id: "gemini_all_" + Date.now() + "_" + i,
          title: "🤖 " + title,
          done: false,
          createdAt: new Date().toISOString()
        });
      });
      ULOS.save();
      if (global.render) global.render();
      ULOS.bus.emit("toast", { title: "Deployed", msg: `${count}টি টাস্ক Active Tasks-এ যুক্ত হয়েছে!` });
    },
    copyAiResult() {
      if (!lastAiResponseText) return;
      if (navigator.clipboard) navigator.clipboard.writeText(lastAiResponseText);
      ULOS.bus.emit("toast", { title: "Copied", msg: "AI আউটপুট কপি হয়েছে!" });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountAllGgt);
    ULOS.bus.on("state:updated", mountAllGgt);
  }
  setTimeout(mountAllGgt, 850);

  global.ULOS_GGT = ULOS_GGT;
})(window);
