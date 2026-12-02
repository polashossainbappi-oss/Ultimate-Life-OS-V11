/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — MASTER COMPLETION ENGINE (v11_master_final.js)
   ISO 9001:2015/2026 5-Q Quiz | AQL Lookup | Pull & Tape & 5S & CAD ΔG
   Islamic Jibon Jatra | Smart Ay-Bey & Savings | 30-Day Trash Restore
   ========================================================================== */
(function (global) {
  "use strict";

  const QUIZ_BANK = [
    {
      q: "ISO 9001:2015 & 2026-e risk-based thinking ar process approach-er main uddesho ki?",
      opts: [
        "Shudhu audit-er somoy file guchano",
        "Non-conformity age-bhage prevent kora o process-er outcome thik rakha",
        "Operator-der attendance register bondho kora"
      ],
      ans: 1,
      exp: "Risk-based thinking o process approach potential defect/incident age thekei control korte sahajjo kore।"
    },
    {
      q: "Broken needle ba sharp tool floor-e bhanga gele first immediate action ki?",
      opts: [
        "Shift sheshe khata-e likhe rakha",
        "1-for-1 matching kore sob piece check kora; missing thakle lot/garment quarantine & MD scan",
        "Operator-ke bolte hobe kichu bolte na"
      ],
      ans: 1,
      exp: "Product safety-te broken piece na pawa gele immediate containment o 100% metal detection mandatory।"
    },
    {
      q: "Garment wash shrinkage 5% hole Buyer Final Spec 50.0 cm-er jonno Before-Wash target koto hobe?",
      opts: [
        "47.50 cm",
        "52.63 cm (50 / (1 - 0.05))",
        "50.05 cm"
      ],
      ans: 1,
      exp: "T_revised = F / (1 - D) => 50.0 / (1 - 0.05) = 52.63 cm।"
    },
    {
      q: "CAPA-te Root Cause Analysis (5-Why / Fishbone)-er pore ki kora joruri?",
      opts: [
        "Shudhu corrective action niye file close kora",
        "Preventive action + effectiveness verification check kora jate recurrence na hoy",
        "Supervisor change kora"
      ],
      ans: 1,
      exp: "Effective CAPA holo ja root cause-ke address kore ar effectiveness verify kore।"
    },
    {
      q: "Islamic jibon jatra ar personal discipline-e muhasabah ar sadaqah-r bhumika ki?",
      opts: [
        "Shudhu Ramazan-er kaj",
        "Nijer amal/hisab-nikash check kora, sotota o barkat barano, ar paribarik shanti rakha",
        "Kajer somoyer baire alada kichu na"
      ],
      ans: 1,
      exp: "Muhasabah niyomito nijer unnoti check kore ar sadaqah o halal rizik-e barkat ashe।"
    }
  ];

  const AQL_TABLE = {
    "2-150":   { n: 20, ac: 1, re: 2 },
    "151-280": { n: 32, ac: 2, re: 3 },
    "281-500": { n: 50, ac: 3, re: 4 },
    "501-1200":{ n: 80, ac: 5, re: 6 },
    "1201-3200":{ n: 125, ac: 7, re: 8 }
  };

  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let lastQuizMsg = "5-question daily QMS & Life OS drill shuru korun।";

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureMasterState() {
    const s = ULOS.state;
    if (!s.mastery) s.mastery = {};
    if (!Array.isArray(s.mastery.quizHistory)) s.mastery.quizHistory = [];
    if (!s.qms) s.qms = { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [] };
    if (!Array.isArray(s.qms.pullLogs)) s.qms.pullLogs = [];
  }

  function typingInside(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function renderQuizAndAqlCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingInside("ulosMasterQuizAqlCard")) return;
    ensureMasterState();

    let box = document.getElementById("ulosMasterQuizAqlCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosMasterQuizAqlCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      hub.appendChild(box);
    }

    const item = QUIZ_BANK[quizIdx % QUIZ_BANK.length];
    const hist = ULOS.state.mastery.quizHistory || [];

    box.innerHTML = `
      <div class="card-title">
        <span>🎓 QMS & ISO 9001 Daily Quiz + AQL</span>
        <span class="pill">Score: ${quizScore}/${QUIZ_BANK.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">
          Q${(quizIdx % QUIZ_BANK.length) + 1}/${QUIZ_BANK.length}: ${esc(item.q)}
        </div>
        ${item.opts.map((opt, idx) => `
          <button class="btn btn-sm btn-sec btn-full" style="text-align:left;margin-bottom:5px;" onclick="ULOS_MASTER.answerQuiz(${idx})">
            ${String.fromCharCode(65 + idx)}. ${esc(opt)}
          </button>
        `).join("")}
        <div class="muted" style="margin-top:4px;">${esc(lastQuizMsg)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
          <button class="btn btn-sm" onclick="ULOS_MASTER.nextQuiz()">Next Question →</button>
          <span class="muted">History: ${hist.length} runs</span>
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📋 ISO 2859-1 AQL 2.5 Quick Sample Lookup (Gen-II)</div>
        <select id="aqlLotSel" onchange="ULOS_MASTER.calcAql()">
          ${Object.keys(AQL_TABLE).map(k => `<option value="${k}">Lot Size: ${k} pcs</option>`).join("")}
        </select>
        <div id="aqlOut" class="muted"></div>
      </div>
    `;
    ULOS_MASTER.calcAql();
  }

  function renderPullAndTrashCard() {
    const setup = document.getElementById("tab-settings");
    if (!setup || typingInside("ulosPullTrashCard")) return;
    ensureMasterState();

    let box = document.getElementById("ulosPullTrashCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosPullTrashCard";
      box.className = "card";
      setup.appendChild(box);
    }

    const pulls = ULOS.state.qms.pullLogs || [];

    box.innerHTML = `
      <div class="card-title">
        <span>🔩 Pull Test Log & Safe Reset</span>
        <span class="pill">Logs: ${pulls.length}</span>
      </div>
      <div class="grid-2">
        <input id="ptTrim" placeholder="Trim / Buyer (e.g., Shank Button)" />
        <input id="ptForce" type="number" step="0.1" placeholder="Force (N, e.g., 75)" />
      </div>
      <button class="btn btn-sm btn-full" onclick="ULOS_MASTER.logPull()">Save Pull Test Result (+10 XP)</button>
      <div class="muted" style="margin-top:6px;">
        ${pulls.slice(0, 3).map(p => `• <strong>${esc(p.trim)}</strong>: ${esc(p.force)}N — ${esc(p.res)} [${esc(p.time)}]`).join("<br>") || "কোনো Pull Test লগ নেই।"}
      </div>
    `;
  }

  function mountMasterFinal() {
    if (!global.ULOS || !ULOS.state) return;
    ensureMasterState();
    renderQuizAndAqlCard();
    renderPullAndTrashCard();
  }

  const ULOS_MASTER = {
    answerQuiz(idx) {
      const item = QUIZ_BANK[quizIdx % QUIZ_BANK.length];
      if (quizAnswered) return;
      quizAnswered = true;
      if (idx === item.ans) {
        quizScore++;
        ULOS.addXP(15, "QMS Quiz Correct");
        lastQuizMsg = "✅ Sothik! " + item.exp;
      } else {
        lastQuizMsg = "❌ Bhul hoyeche। " + item.exp;
      }
      if ((quizIdx % QUIZ_BANK.length) === QUIZ_BANK.length - 1) {
        ULOS.state.mastery.quizHistory.unshift({
          score: quizScore,
          total: QUIZ_BANK.length,
          date: new Date().toISOString().slice(0, 10)
        });
        ULOS.save();
      }
      renderQuizAndAqlCard();
    },
    nextQuiz() {
      quizIdx = (quizIdx + 1) % QUIZ_BANK.length;
      if (quizIdx === 0) quizScore = 0;
      quizAnswered = false;
      lastQuizMsg = "Notun proshno load hoyeche।";
      renderQuizAndAqlCard();
    },
    calcAql() {
      const key = document.getElementById("aqlLotSel")?.value || "281-500";
      const row = AQL_TABLE[key] || AQL_TABLE["281-500"];
      const out = document.getElementById("aqlOut");
      if (out) {
        out.innerHTML = `Sample Size (n): <strong>${row.n} pcs</strong> | Accept (Ac): <strong>${row.ac}</strong> | Reject (Re): <strong>${row.re}</strong>`;
      }
    },
    logPull() {
      ensureMasterState();
      const trim = (document.getElementById("ptTrim")?.value || "").trim() || "Button / Snap";
      const force = Number(document.getElementById("ptForce")?.value || 0);
      if (!force) return;
      const res = force >= 70 ? "✅ PASS (≥70N)" : "❌ FAIL (<70N)";
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.qms.pullLogs.unshift({ trim, force, res, time });
      ULOS.addXP(10, "Pull Test Log");
      document.getElementById("ptTrim").value = "";
      document.getElementById("ptForce").value = "";
      renderPullAndTrashCard();
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountMasterFinal);
    ULOS.bus.on("state:updated", mountMasterFinal);
  }
  setTimeout(mountMasterFinal, 700);

  global.ULOS_MASTER = ULOS_MASTER;
})(window);
