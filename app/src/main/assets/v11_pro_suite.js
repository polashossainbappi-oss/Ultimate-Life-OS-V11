/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — PRO SUITE ENGINE (v11_pro_suite.js)
   Zero-Edit Pro Features: 8D/5-Why CAPA Studio | Pull & Tape Expiry Alert
   Islamic & Barkat Readiness | Weekly Pro Snapshot & CSV Export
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

  function ensureProState() {
    const s = ULOS.state;
    if (!s.proSuite) {
      s.proSuite = {
        capa8D: [],
        lastSnapshot: ""
      };
    }
    if (!Array.isArray(s.proSuite.capa8D)) s.proSuite.capa8D = [];
    if (!s.qms) s.qms = { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [] };
    if (!Array.isArray(s.qms.tapes)) s.qms.tapes = [];
    if (!s.islamic) {
      s.islamic = { quranMin: 0, hadisMin: 0, azkarMorning: false, azkarEvening: false, sadaqahTotal: 0, muhasabahNote: "", waqtDone: [false, false, false, false, false], zikirCount: 0 };
    }
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function getTapeAlerts() {
    const tapes = ULOS.state?.qms?.tapes || [];
    const now = Date.now();
    const alerts = [];
    tapes.forEach(t => {
      if (!t || !t.expDate) return;
      const expMs = new Date(t.expDate + "T23:59:59").getTime();
      if (Number.isNaN(expMs)) return;
      const daysLeft = Math.ceil((expMs - now) / 86400000);
      if (daysLeft < 0) {
        alerts.push(`⛔ EXPIRED: ${t.code} (${t.holder}) — ${Math.abs(daysLeft)}d overdue`);
      } else if (daysLeft <= 7) {
        alerts.push(`⚠️ EXPIRING SOON (${daysLeft}d): ${t.code} (${t.holder}) — Exp ${t.expDate}`);
      }
    });
    return alerts;
  }

  function getIslamicIndex() {
    const isl = ULOS.state?.islamic || {};
    const namaz = Number(ULOS.state?.habits?.namaz || 0);
    let score = 0;
    score += Math.min(35, namaz * 7);
    score += Math.min(25, Math.round(((isl.quranMin || 0) / 20) * 25));
    score += Math.min(15, Math.round(((isl.hadisMin || 0) / 15) * 15));
    if (isl.azkarMorning) score += 10;
    if (isl.azkarEvening) score += 10;
    if ((isl.sadaqahTotal || 0) > 0) score += 5;
    return Math.min(100, score);
  }

  function renderProHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosPro8dCard")) return;
    ensureProState();

    let box = document.getElementById("ulosPro8dCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosPro8dCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      hub.appendChild(box);
    }

    const list8D = ULOS.state.proSuite.capa8D || [];
    const tapeAlerts = getTapeAlerts();

    box.innerHTML = `
      <div class="card-title">
        <span>🛡️ Pro 8D / 5-Why CAPA & Tape Guard</span>
        <span class="pill">8D: ${list8D.length}</span>
      </div>

      ${tapeAlerts.length ? `
        <div style="background:rgba(239,68,68,0.15);border:1px solid var(--red);padding:8px;border-radius:8px;margin-bottom:10px;font-size:12px;">
          <strong>Tape Calibration Alert:</strong><br>${tapeAlerts.map(esc).join("<br>")}
        </div>
      ` : ""}

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🧩 8D / 5-Why CAPA Builder</div>
        <input id="d8Problem" placeholder="Problem (e.g., Snap Pull Fail / MD Alarm / CAD Gap)" />
        <div class="grid-2">
          <input id="d8Containment" placeholder="D3 Containment (Immediate Action)" />
          <input id="d8RootCause" placeholder="D4 Root Cause (5-Why / Fishbone)" />
        </div>
        <div class="grid-2">
          <input id="d8Corrective" placeholder="D5 Corrective Action" />
          <input id="d8Preventive" placeholder="D6/D7 Preventive & System Lock" />
        </div>
        <button class="btn btn-green btn-full btn-sm" onclick="ULOS_PRO_SUITE.save8D()">Save 8D CAPA & Create 24h Task (+20 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${list8D.slice(0, 3).map(x => `• <strong>${esc(x.problem)}</strong> → RC: ${esc(x.rootCause)} | PA: ${esc(x.preventive)}`).join("<br>") || "কোনো 8D CAPA লগ নেই।"}
        </div>
      </div>
    `;
  }

  function renderProHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosProDeenIndexCard")) return;
    ensureProState();

    let box = document.getElementById("ulosProDeenIndexCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosProDeenIndexCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      home.appendChild(box);
    }

    const idx = getIslamicIndex();
    const s = ULOS.state;
    const sav = (s.mastery?.familyGoals || []).reduce((a, g) => a + Number(g.saved || 0), 0);
    const wins = (s.mindset?.cookieJar || []).length;

    box.innerHTML = `
      <div class="card-title">
        <span>🕌 Pro Deen, Savings & Cookie Index</span>
        <span class="pill">Deen Score: ${idx}%</span>
      </div>
      <div class="grid-4">
        <div class="stat-box"><div class="stat-val">${idx}%</div><div class="stat-lbl">Deen Index</div></div>
        <div class="stat-box"><div class="stat-val">৳${sav}</div><div class="stat-lbl">Future Fund</div></div>
        <div class="stat-box"><div class="stat-val">${wins}</div><div class="stat-lbl">Cookie Wins</div></div>
        <div class="stat-box"><div class="stat-val">Lv.${s.rpg?.level || 1}</div><div class="stat-lbl">Rank</div></div>
      </div>
      <div class="muted">
        আজকের লক্ষ্য: ৫ ওয়াক্ত নামাজ, কুরআন/হাদিস, হালাল আয়-ব্যয় ও সঞ্চয়, এবং রাত ৯:৪০ PM-এ Cookie Jar।
      </div>
    `;
  }

  function renderProExportCard() {
    const setup = document.getElementById("tab-settings");
    if (!setup || typingIn("ulosProSnapshotCard")) return;
    ensureProState();

    let box = document.getElementById("ulosProSnapshotCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosProSnapshotCard";
      box.className = "card";
      setup.appendChild(box);
    }

    box.innerHTML = `
      <div class="card-title">
        <span>📤 Pro Executive Snapshot & CSV Export</span>
        <span class="pill">V11 Pro</span>
      </div>
      <div class="grid-2">
        <button class="btn btn-sm" onclick="ULOS_PRO_SUITE.generateSnapshot('text')">📝 Generate Pro Report</button>
        <button class="btn btn-green btn-sm" onclick="ULOS_PRO_SUITE.generateSnapshot('csv')">📊 Export CSV Summary</button>
      </div>
      <textarea id="proSnapshotBox" placeholder="এখানে Pro Report বা CSV Summary তৈরি হবে এবং ক্লিপবোর্ডে কপি হবে...">${esc(ULOS.state.proSuite.lastSnapshot || "")}</textarea>
    `;
  }

  function mountProSuite() {
    if (!global.ULOS || !ULOS.state) return;
    ensureProState();
    renderProHomeCard();
    renderProHubCard();
    renderProExportCard();
  }

  const ULOS_PRO_SUITE = {
    save8D() {
      ensureProState();
      const problem = (document.getElementById("d8Problem")?.value || "").trim();
      if (!problem) {
        return ULOS.bus.emit("toast", { title: "8D CAPA", msg: "আগে Problem লিখুন।" });
      }
      const containment = (document.getElementById("d8Containment")?.value || "").trim() || "Immediate containment & quarantine";
      const rootCause = (document.getElementById("d8RootCause")?.value || "").trim() || "5-Why root cause pending";
      const corrective = (document.getElementById("d8Corrective")?.value || "").trim() || "Corrective action applied";
      const preventive = (document.getElementById("d8Preventive")?.value || "").trim() || "Standardized & verified";

      const rec = {
        id: "8d_" + Date.now(),
        problem,
        containment,
        rootCause,
        corrective,
        preventive,
        date: new Date().toISOString().slice(0, 10)
      };

      ULOS.state.proSuite.capa8D.unshift(rec);
      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      ULOS.state.tasks.unshift({
        id: "t8d_" + Date.now(),
        title: `24h 8D CAPA Verify: ${problem} (${rootCause.slice(0, 30)})`,
        done: false,
        createdAt: new Date().toISOString()
      });

      ULOS.addXP(20, "8D CAPA Logged");
      ["d8Problem", "d8Containment", "d8RootCause", "d8Corrective", "d8Preventive"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      if (global.render) global.render();
      mountProSuite();
    },
    generateSnapshot(mode) {
      ensureProState();
      const s = ULOS.state;
      const isl = s.islamic || {};
      const qms = s.qms || {};
      const sav = (s.mastery?.familyGoals || []).reduce((a, g) => a + Number(g.saved || 0), 0);
      const date = new Date().toISOString().slice(0, 10);

      let outText = "";
      if (mode === "csv") {
        outText =
          `Date,Level,XP,Streak,Namaz,QuranMin,HadisMin,Sadaqah,FutureFund,MD_Logs,Needle_Logs,8D_CAPA\n` +
          `${date},${s.rpg?.level || 1},${s.rpg?.xp || 0},${s.rpg?.streak || 1},${s.habits?.namaz || 0},${isl.quranMin || 0},${isl.hadisMin || 0},${isl.sadaqahTotal || 0},${sav},${(qms.mdLogs || []).length},${(qms.needleLogs || []).length},${(s.proSuite?.capa8D || []).length}`;
      } else {
        outText =
          `=== ULTIMATE LIFE OS V11.0 PRO SNAPSHOT (${date}) ===\n` +
          `• Status: Lv.${s.rpg?.level || 1} | XP: ${s.rpg?.xp || 0} | Streak: ${s.rpg?.streak || 1}d | Deen Index: ${getIslamicIndex()}%\n` +
          `• Deen: Namaz ${s.habits?.namaz || 0}/5 | Quran ${isl.quranMin || 0}m | Hadis ${isl.hadisMin || 0}m | Sadaqah ৳${isl.sadaqahTotal || 0}\n` +
          `• Finance & Mindset: Future Fund ৳${sav} | Cookie Wins ${(s.mindset?.cookieJar || []).length}\n` +
          `• QMS & Safety: MD ${(qms.mdLogs || []).length} | Needle ${(qms.needleLogs || []).length} | Pull ${(qms.pullLogs || []).length} | 8D ${(s.proSuite?.capa8D || []).length}`;
      }

      ULOS.state.proSuite.lastSnapshot = outText;
      ULOS.save();
      const box = document.getElementById("proSnapshotBox");
      if (box) box.value = outText;
      if (navigator.clipboard) navigator.clipboard.writeText(outText);
      ULOS.bus.emit("toast", { title: "Pro Export", msg: mode.toUpperCase() + " তৈরি ও কপি হয়েছে!" });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountProSuite);
    ULOS.bus.on("state:updated", mountProSuite);
  }
  setTimeout(mountProSuite, 800);

  global.ULOS_PRO_SUITE = ULOS_PRO_SUITE;
})(window);
