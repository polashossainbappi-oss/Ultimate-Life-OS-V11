/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — MAXIMUM IMPACT MODULE (v11_max_impact.js)
   Zero-Edit Effective Expansion: Shift & Friday Balance | Visual Progress Bars
   30-Day Soft Trash & Restore | Weekly/Monthly Analytics Breakdown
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

  function ensureMaxState() {
    const s = ULOS.state;
    if (!s.maxImpact) {
      s.maxImpact = {
        shiftLogs: [],
        trashItems: []
      };
    }
    if (!Array.isArray(s.maxImpact.shiftLogs)) s.maxImpact.shiftLogs = [];
    if (!Array.isArray(s.maxImpact.trashItems)) s.maxImpact.trashItems = [];
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function barHtml(label, pct, colorVar) {
    const safePct = Math.max(0, Math.min(100, Number(pct || 0)));
    return `
      <div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px;">
          <span>${esc(label)}</span>
          <strong>${safePct}%</strong>
        </div>
        <div style="height:8px;background:rgba(255,255,255,0.1);border-radius:99px;overflow:hidden;">
          <div style="width:${safePct}%;height:100%;background:${colorVar};transition:width .25s ease;"></div>
        </div>
      </div>
    `;
  }

  function renderShiftAndBalanceCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosMaxShiftCard")) return;
    ensureMaxState();

    let box = document.getElementById("ulosMaxShiftCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMaxShiftCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      home.appendChild(box);
    }

    const isFri = new Date().getDay() === 5;
    const logs = ULOS.state.maxImpact.shiftLogs || [];

    box.innerHTML = `
      <div class="card-title">
        <span>⚖️ ${isFri ? "Friday Recharge & Review" : "Shift Balance & Focus (7AM–8PM)"}</span>
        <span class="pill">${isFri ? "Off Day" : "Active Shift"}</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">
        ${isFri
          ? "আজ শুক্রবার: বিশ্রাম, পরিবার, কুরআন/হাদিস অধ্যয়ন, সাপ্তাহিক সেলফ-রিভিউ ও JSON ব্যাকআপের জন্য সেরা দিন।"
          : "দীর্ঘ শিফটে শক্তির ভারসাম্য রাখুন: নির্ধারিত বিরতিতে পানি পান, সেফটি রাউন্ড ও রাত ৯:৪০ PM Cookie Jar বজায় রাখুন।"}
      </div>
      <div class="grid-2">
        <input id="maxShiftNote" placeholder="${isFri ? "শুক্রবারের রিভিউ বা পরিবারের পরিকল্পনা..." : "শিফটের গুরুত্বপূর্ণ পর্যবেক্ষণ বা ফোকাস..."}" />
        <button class="btn btn-sm btn-green" onclick="ULOS_MAX.logShift()">+ Log (+10 XP)</button>
      </div>
      <div class="muted" style="margin-top:6px;">
        ${logs.slice(0, 3).map(x => `• <strong>${esc(x.tag)}</strong>: ${esc(x.text)} <span style="opacity:.7">(${esc(x.time)})</span>`).join("<br>") || "আজকের শিফট বা রিচার্জ লগ এখনো যুক্ত হয়নি।"}
      </div>
    `;
  }

  function renderVisualAnalyticsCard() {
    const gTab = document.getElementById("tab-google");
    if (!gTab || typingIn("ulosMaxVisualCard")) return;
    ensureMaxState();

    let box = document.getElementById("ulosMaxVisualCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMaxVisualCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      gTab.appendChild(box);
    }

    const s = ULOS.state;
    const m = s.mega || {};
    const completedLessons = (m.completedLessons || []).length;
    const lessonPct = Math.round((completedLessons / 4) * 100);

    const quizHist = m.quizHistory || [];
    const avgQuizPct = quizHist.length
      ? Math.round((quizHist.reduce((acc, q) => acc + (Number(q.score || 0) / Math.max(1, Number(q.total || 5))), 0) / quizHist.length) * 100)
      : 0;

    const namazPct = Math.round((Math.min(5, Number(s.habits?.namaz || 0)) / 5) * 100);
    const fitnessPct = Math.min(100, Math.round(((m.fitnessLogs?.length || 0) / 4) * 100));

    box.innerHTML = `
      <div class="card-title">
        <span>📊 Weekly & Monthly Visual Tracker</span>
        <span class="pill">Live Analytics</span>
      </div>
      ${barHtml("5-Waqt Salah Readiness", namazPct, "var(--green)")}
      ${barHtml("QMS Lesson Completion", lessonPct, "var(--accent)")}
      ${barHtml("Daily Quiz Accuracy Average", avgQuizPct, "var(--purple)")}
      ${barHtml("4-Day Gym & Fitness Cadence", fitnessPct, "var(--amber)")}
      <div class="muted">
        মোট কুইজ সেশন: <strong>${quizHist.length}</strong> | ফিটনেস লগ: <strong>${(m.fitnessLogs || []).length}</strong> | সেভিংস/ফিন্যান্স এন্ট্রি: <strong>${(m.financeEntries || []).length}</strong>
      </div>
    `;
  }

  function renderTrashVaultCard() {
    const setup = document.getElementById("tab-settings");
    if (!setup || typingIn("ulosMaxTrashCard")) return;
    ensureMaxState();

    let box = document.getElementById("ulosMaxTrashCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMaxTrashCard";
      box.className = "card";
      setup.appendChild(box);
    }

    const trash = ULOS.state.maxImpact.trashItems || [];

    box.innerHTML = `
      <div class="card-title">
        <span>♻️ 30-Day Soft Trash & Restore</span>
        <span class="pill">Items: ${trash.length}</span>
      </div>
      <div class="muted" style="margin-bottom:6px;">
        মুছে ফেলা সাম্প্রতিক এন্ট্রি এখান থেকে রিস্টোর করতে পারবেন।
      </div>
      ${trash.length ? trash.slice(0, 5).map((item, idx) => `
        <div class="list-item">
          <span style="font-size:12px;">[${esc(item.kind)}] ${esc(item.label)}</span>
          <button class="btn btn-sm btn-green" onclick="ULOS_MAX.restoreTrash(${idx})">Restore</button>
        </div>
      `).join("") : `<div class="muted">ট্র্যাশ বক্স বর্তমানে খালি।</div>`}
    `;
  }

  function hookDeleteForTrash() {
    if (!global.ULOS_MEGA || typeof ULOS_MEGA.confirmDelete !== "function" || ULOS_MEGA.confirmDelete._trashHooked) return;
    const origDel = ULOS_MEGA.confirmDelete;
    const wrappedDel = function (kind, id) {
      ensureMaxState();
      const m = ULOS.state.mega || {};
      let found = null;
      let label = id;
      if (kind === "note") {
        found = (m.learningNotes || []).find(x => x.id === id);
        if (found) label = found.text;
      } else if (kind === "fin") {
        found = (m.financeEntries || []).find(x => x.id === id);
        if (found) label = `${found.title} (৳${found.amount})`;
      } else if (kind === "fit") {
        found = (m.fitnessLogs || []).find(x => x.id === id);
        if (found) label = found.summary;
      } else if (kind === "fam") {
        found = (m.familyLogs || []).find(x => x.id === id);
        if (found) label = found.text;
      } else if (kind === "mind") {
        found = (m.mindsetLogs || []).find(x => x.id === id);
        if (found) label = `[${found.type}] ${found.text}`;
      }

      const beforeLen = (m.learningNotes?.length || 0) + (m.financeEntries?.length || 0) +
        (m.fitnessLogs?.length || 0) + (m.familyLogs?.length || 0) + (m.mindsetLogs?.length || 0);

      origDel(kind, id);

      const afterLen = (m.learningNotes?.length || 0) + (m.financeEntries?.length || 0) +
        (m.fitnessLogs?.length || 0) + (m.familyLogs?.length || 0) + (m.mindsetLogs?.length || 0);

      if (found && afterLen < beforeLen) {
        ULOS.state.maxImpact.trashItems.unshift({
          kind,
          label,
          record: found,
          deletedAt: new Date().toISOString().slice(0, 10)
        });
        ULOS.save();
        renderTrashVaultCard();
      }
    };
    wrappedDel._trashHooked = true;
    ULOS_MEGA.confirmDelete = wrappedDel;
  }

  function mountMaxImpact() {
    if (!global.ULOS || !ULOS.state) return;
    ensureMaxState();
    hookDeleteForTrash();
    renderShiftAndBalanceCard();
    renderVisualAnalyticsCard();
    renderTrashVaultCard();
  }

  const ULOS_MAX = {
    logShift() {
      ensureMaxState();
      const inp = document.getElementById("maxShiftNote");
      const text = (inp?.value || "").trim() || "Focus & balance check completed";
      const tag = new Date().getDay() === 5 ? "Friday" : "Shift";
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.maxImpact.shiftLogs.unshift({ tag, text, time });
      if (inp) inp.value = "";
      ULOS.addXP(10, tag + " Log");
      mountMaxImpact();
    },
    restoreTrash(idx) {
      ensureMaxState();
      const item = ULOS.state.maxImpact.trashItems[idx];
      if (!item || !item.record) return;
      const m = ULOS.state.mega;
      if (item.kind === "note") m.learningNotes.unshift(item.record);
      if (item.kind === "fin") m.financeEntries.unshift(item.record);
      if (item.kind === "fit") m.fitnessLogs.unshift(item.record);
      if (item.kind === "fam") m.familyLogs.unshift(item.record);
      if (item.kind === "mind") m.mindsetLogs.unshift(item.record);

      ULOS.state.maxImpact.trashItems.splice(idx, 1);
      ULOS.addXP(10, "Restored Entry");
      if (global.ULOS_MEGA && typeof ULOS_MEGA.setSec === "function") {
        ULOS_MEGA.setSec(ULOS_MEGA._curSec || "qms");
      }
      mountMaxImpact();
      ULOS.bus.emit("toast", { title: "Restored", msg: "রেকর্ডটি সফলভাবে পুনরুদ্ধার হয়েছে!" });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountMaxImpact);
    ULOS.bus.on("state:updated", mountMaxImpact);
  }
  setTimeout(mountMaxImpact, 1100);

  global.ULOS_MAX = ULOS_MAX;
})(window);
