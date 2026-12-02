/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — INDIVIDUAL REPORT STUDIO (reports_v11.js)
   On-Demand Reports: Islamic Deen | Finance & Savings | MD & Needle | DHU
   ========================================================================== */
(function (global) {
  "use strict";

  let selectedReport = "islamic";
  let mounted = false;

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function buildReport(type) {
    const s = ULOS.state || {};
    const isl = s.islamic || {};
    const qms = s.qms || {};
    const m = s.mastery || {};
    const today = new Date().toLocaleDateString("en-GB");

    if (type === "islamic") {
      return {
        title: "ইসলামিক জীবনযাত্রা রিপোর্ট",
        text:
          `=== ইসলামিক জীবনযাত্রা রিপোর্ট (${today}) ===\n` +
          `• নামাজ: ${s.habits?.namaz || 0}/5 ওয়াক্ত\n` +
          `• কুরআন অধ্যয়ন: ${isl.quranMin || 0} মিনিট\n` +
          `• হাদিস অধ্যয়ন: ${isl.hadisMin || 0} মিনিট\n` +
          `• সকালের আজকার: ${isl.azkarMorning ? "সম্পন্ন" : "বাকি"} | সন্ধ্যার আজকার: ${isl.azkarEvening ? "সম্পন্ন" : "বাকি"}\n` +
          `• সদকা / দান: ৳${isl.sadaqahTotal || 0}\n` +
          `• মুহাসabah: ${isl.muhasabahNote || "নেই"}`
      };
    }

    if (type === "finance") {
      const ledger = m.smartLedger || [];
      const inc = ledger.filter(x => x.type === "income").reduce((a, b) => a + Number(b.amount || 0), 0);
      const exp = ledger.filter(x => x.type === "expense").reduce((a, b) => a + Number(b.amount || 0), 0);
      const sav = (m.familyGoals || []).reduce((a, g) => a + Number(g.saved || 0), 0);
      return {
        title: "স্মার্ট আয়-ব্যয় ও ফিউচার সেভিংস রিপোর্ট",
        text:
          `=== স্মার্ট ফাইন্যান্স ও সেভিংস রিপোর্ট (${today}) ===\n` +
          `• মোট আয়: ৳${inc}\n` +
          `• মোট ব্যয়: ৳${exp}\n` +
          `• ফিউচার ফান্ড (Daughter & Family): ৳${sav}\n` +
          `• মোট এন্ট্রি: ${ledger.length} টি`
      };
    }

    if (type === "safety") {
      const mds = qms.mdLogs || [];
      const nds = qms.needleLogs || [];
      return {
        title: "MD 9-Point ও Broken Needle রিপোর্ট",
        text:
          `=== প্রোডাক্ট সেফটি রিপোর্ট (${today}) ===\n` +
          `• MD 9-Point Checks: ${mds.length} টি\n` +
          (mds.slice(0, 5).map(x => `  - ${x.machine} (${x.sens}): ${x.passed}/9 [${x.time}]`).join("\n") || "  - কোনো লগ নেই") +
          `\n• Broken Needle Logs: ${nds.length} টি\n` +
          (nds.slice(0, 5).map(n => `  - ${n.line} (${n.op}): ${n.status} [${n.time}]`).join("\n") || "  - কোনো লগ নেই")
      };
    }

    return {
      title: "ওভারঅল সামারি রিপোর্ট",
      text:
        `=== ULTIMATE LIFE OS V11.0 সামারি (${today}) ===\n` +
        `• Level: Lv.${s.rpg?.level || 1} | XP: ${s.rpg?.xp || 100} | Streak: ${s.rpg?.streak || 1}d\n` +
        `• Open Tasks: ${(s.tasks || []).filter(t => !t.done).length} টি\n` +
        `• নামাজ: ${s.habits?.namaz || 0}/5 | কুরআন: ${isl.quranMin || 0}m | হাদিস: ${isl.hadisMin || 0}m`
    };
  }

  function renderStudio() {
    if (!global.ULOS || !ULOS.state) return;
    const gTab = document.getElementById("tab-google");
    if (!gTab) return;

    let box = document.getElementById("ulosReportStudioV11");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosReportStudioV11";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      gTab.insertBefore(box, gTab.firstChild);
    }

    const activeEl = document.activeElement;
    const keepingFocus = activeEl && activeEl.id === "repSelectV11";
    const curVal = keepingFocus ? activeEl.value : selectedReport;

    box.innerHTML = `
      <div class="card-title">
        <span>📑 আলাদা রিপোর্ট স্টুডিও</span>
        <span class="pill">V11.0</span>
      </div>
      <select id="repSelectV11" onchange="ULOS_REP11.change(this.value)">
        <option value="islamic" ${curVal === "islamic" ? "selected" : ""}>🕌 ইসলামিক জীবনযাত্রা রিপোর্ট</option>
        <option value="finance" ${curVal === "finance" ? "selected" : ""}>💎 স্মার্ট আয়-ব্যয় ও সেভিংস রিপোর্ট</option>
        <option value="safety" ${curVal === "safety" ? "selected" : ""}>🧲 MD 9-Point ও Broken Needle রিপোর্ট</option>
        <option value="summary" ${curVal === "summary" ? "selected" : ""}>📊 ওভারঅল সামারি রিপোর্ট</option>
      </select>
      <div id="repBoxV11" style="background:var(--card2);padding:10px;border-radius:8px;font-size:12px;white-space:pre-wrap;margin-bottom:8px;">${esc(buildReport(curVal).text)}</div>
      <button class="btn btn-green btn-full btn-sm" onclick="ULOS_REP11.copy()">📋 রিপোর্ট কপি করুন</button>
    `;
    mounted = true;
  }

  const ULOS_REP11 = {
    change(val) {
      selectedReport = val;
      const box = document.getElementById("repBoxV11");
      if (box) box.textContent = buildReport(selectedReport).text;
    },
    copy() {
      const rep = buildReport(selectedReport);
      if (navigator.clipboard) navigator.clipboard.writeText(rep.text);
      ULOS.bus.emit("toast", { title: "Copied", msg: rep.title + " কপি হয়েছে!" });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", renderStudio);
    ULOS.bus.on("state:updated", renderStudio);
  }
  setTimeout(() => { if (!mounted) renderStudio(); }, 500);

  global.ULOS_REP11 = ULOS_REP11;
})(window);
