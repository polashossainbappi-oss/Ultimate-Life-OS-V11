/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — SELF-EVALUATION & ALIGNMENT ENGINE (v11_self_eval.js)
   Zero-Edit Module: Match & Evaluate Self Across Deen, QMS 2027, Finance,
   Fitness/Mindset & Daily Execution with Gap Diagnostics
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

  function ensureEvalState() {
    const s = ULOS.state;
    if (!s.selfEval) {
      s.selfEval = {
        targetMatchPct: 85,
        history: [],
        lastEvaluation: null
      };
    }
    if (!Array.isArray(s.selfEval.history)) s.selfEval.history = [];
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function computeFullAlignment() {
    const s = ULOS.state || {};
    const m = s.mega || {};
    const qms = s.qms || {};
    const lf = s.lifelines || {};
    const la = s.learningAura || {};

    // Pillar 1: Deen & Spiritual Discipline (20 pts)
    const namaz = Math.min(5, Number(s.habits?.namaz || 0));
    const quran = Math.min(30, Number(s.islamic?.quranMin || 0));
    const hadis = Math.min(20, Number(s.islamic?.hadisMin || 0));
    const deenScore = Math.round(
      (namaz / 5) * 10 + (quran / 30) * 5 + (hadis / 20) * 5
    );

    // Pillar 2: QMS, Product Safety & 2027 Career Growth (25 pts)
    const lessonsDone = (m.completedLessons || []).length;
    const floorLogs =
      (qms.mdLogs?.length || 0) +
      (qms.needleLogs?.length || 0) +
      (qms.pullLogs?.length || 0) +
      (qms.tapes?.length || 0) +
      (qms.audits5S?.length || 0) +
      (lf.safetyChecks?.length || 0);
    const qmsPct = Number(lf.qms2027Pct || 25);
    const qmsScore = Math.min(
      25,
      Math.round((lessonsDone / 4) * 8 + Math.min(1, floorLogs / 5) * 9 + (qmsPct / 100) * 8)
    );

    // Pillar 3: Financial Control & Future Savings (20 pts)
    const finEntries = m.financeEntries || [];
    const saved = finEntries
      .filter(x => x.kind === "expense" && (x.category === "Savings" || x.category === "Emergency Fund"))
      .reduce((acc, cur) => acc + Number(cur.amount || 0), 0);
    const goal = Math.max(1, Number(m.savingsGoal || 200000));
    const finScore = Math.min(20, Math.round((saved / goal) * 20));

    // Pillar 4: Fitness, Mindset & 9:40 PM Consistency (20 pts)
    const fitCount = (m.fitnessLogs || []).length + (lf.gymSessions || 0);
    const cookieCount = (s.mindset?.cookieJar || []).length + (m.mindsetLogs || []).length;
    const auraBooks = (la.completedBookIds || []).length;
    const fitMindScore = Math.min(
      20,
      Math.round(Math.min(1, fitCount / 4) * 8 + Math.min(1, cookieCount / 2) * 6 + (auraBooks / 5) * 6)
    );

    // Pillar 5: Daily Task & Execution Follow-through (15 pts)
    const tasks = s.tasks || [];
    const doneTasks = tasks.filter(x => x.done).length;
    const taskScore = tasks.length > 0 ? Math.round((doneTasks / tasks.length) * 15) : 7;

    const totalMatch = Math.min(100, deenScore + qmsScore + finScore + fitMindScore + taskScore);

    const gaps = [];
    if (deenScore < 14) gaps.push("৫ ওয়াক্ত নামাজ ও কুরআন/হাদিস সময় বাড়ান");
    if (qmsScore < 16) gaps.push("QMS লেসন, ফ্লোর সেফটি লগ ও ২০২৭ রোডম্যাপ আপডেট করুন");
    if (finScore < 12) gaps.push("সেভিংস/ইমার্জেন্সি ফান্ডে নিয়মিত অর্থ যুক্ত করুন");
    if (fitMindScore < 12) gaps.push("জিম/ফিটনেস, বইয়ের লেসন ও ৯:৪০ PM Cookie Jar বজায় রাখুন");
    if (taskScore < 9) gaps.push("Active Tasks সম্পন্ন করে দৈনিক অগ্রগতি বাড়ান");

    return {
      totalMatch,
      deenScore,
      qmsScore,
      finScore,
      fitMindScore,
      taskScore,
      gaps
    };
  }

  function renderSelfEvalCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosSelfEvalBox")) return;
    ensureEvalState();

    let box = document.getElementById("ulosSelfEvalBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosSelfEvalBox";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      home.insertBefore(box, home.firstChild);
    }

    const ev = computeFullAlignment();
    const target = Number(ULOS.state.selfEval.targetMatchPct || 85);
    const delta = ev.totalMatch - target;
    const matchBadge =
      delta >= 0 ? "🟢 TARGET MATCHED" :
      delta >= -15 ? "🟡 NEAR TARGET" :
      "🔴 GAP DETECTED";

    box.innerHTML = `
      <div class="card-title">
        <span>🎯 Self-Evaluation & Life Alignment</span>
        <span class="pill">${ev.totalMatch}% Match</span>
      </div>

      <div class="muted" style="margin-bottom:6px;">
        Benchmark Target: <strong>${target}%</strong> | Status: <strong>${matchBadge}</strong> (${delta >= 0 ? "+" : ""}${delta}%)
      </div>

      <div class="grid-2" style="margin-bottom:8px;">
        <input id="evalTargetInp" type="number" min="10" max="100" value="${esc(target)}" placeholder="Target % (e.g. 85)" />
        <button class="btn btn-sm btn-green" onclick="ULOS_EVAL.runEvaluation()">📊 Evaluate & Match Now</button>
      </div>

      <div class="grid-4" style="margin-bottom:8px;">
        <div class="stat-box"><div class="stat-val">${ev.deenScore}/20</div><div class="stat-lbl">Deen</div></div>
        <div class="stat-box"><div class="stat-val">${ev.qmsScore}/25</div><div class="stat-lbl">QMS 2027</div></div>
        <div class="stat-box"><div class="stat-val">${ev.finScore}/20</div><div class="stat-lbl">Finance</div></div>
        <div class="stat-box"><div class="stat-val">${ev.fitMindScore}/20</div><div class="stat-lbl">Mind/Fit</div></div>
      </div>

      <div class="muted">
        ${ev.gaps.length
          ? `<strong>Priority Gaps to Fix:</strong><br>• ${ev.gaps.map(esc).join("<br>• ")}`
          : `<strong>Excellent Alignment:</strong> সব মূল স্তম্ভে আপনি শক্ত অবস্থানে আছেন।`}
      </div>
    `;
  }

  const ULOS_EVAL = {
    runEvaluation() {
      ensureEvalState();
      const tVal = Math.max(10, Math.min(100, Number(document.getElementById("evalTargetInp")?.value || 85)));
      ULOS.state.selfEval.targetMatchPct = tVal;
      const res = computeFullAlignment();
      const snapshot = {
        date: new Date().toLocaleString("en-GB"),
        target: tVal,
        match: res.totalMatch,
        gapsCount: res.gaps.length
      };
      ULOS.state.selfEval.lastEvaluation = snapshot;
      ULOS.state.selfEval.history.unshift(snapshot);
      if (ULOS.state.selfEval.history.length > 20) {
        ULOS.state.selfEval.history.length = 20;
      }
      ULOS.addXP(15, "Self Evaluation");
      renderSelfEvalCard();
      ULOS.bus.emit("toast", {
        title: "Self-Evaluation",
        msg: `Alignment Score: ${res.totalMatch}% (Target: ${tVal}%)`
      });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", renderSelfEvalCard);
    ULOS.bus.on("state:updated", renderSelfEvalCard);
  }
  setTimeout(renderSelfEvalCard, 600);

  global.ULOS_EVAL = ULOS_EVAL;
})(window);
