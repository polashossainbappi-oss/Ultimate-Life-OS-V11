/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — HIGH-DEMAND EXPANSION ENGINE
   File: app/src/main/assets/v11_high_demand_pro.js
   Zero-edit high-demand module: Full CAD/Shrinkage Fallback & Verdict |
   QMS 2027 Clause & Interview Drill | Strict Accountability & Savings Pace
   ========================================================================== */
(function (global) {
  "use strict";

  const QMS_DRILLS = [
    {
      clause: "ISO 9001 Clause 8.5.1 & 8.7 (Control of Production & Nonconforming Outputs)",
      q: "SF Jeans-এর ফ্লোরে যদি কোনো ব্যাচে Pull Test বা Metal Detector-এ Nonconformity ধরা পড়ে, QMS Manager হিসেবে আপনার প্রথম ৩টি ধাপ কী হবে?",
      ans: "১) তাৎক্ষণিক লট/গার্মেন্ট কোয়ারেন্টাইন ও রিলিজ হোল্ড; ২) ৫-Why / ফিশবোন দিয়ে রুট কজ বিশ্লেষণ ও CAPA নির্ধারণ; ৩) রি-টেস্ট ও ইফেক্টিভনেস ভেরিফিকেশন ছাড়া পরবর্তী প্রসেসে না পাঠানো।"
    },
    {
      clause: "ISO 9001:2015 vs 2026 (Risk-Based Thinking & Process Control)",
      q: "ওয়াশ শ্রিঙ্কেজ বা CAD প্যাটার্ন ভ্যারিয়েশনে পূর্বের হিসাব (ΔG) কীভাবে প্রোডাকশন লস কমাতে সাহায্য করে?",
      ans: "Current BW ও Shrinkage % থেকে T_revised ও Projected AW বের করে কাটিংয়ের আগেই Safe to Cut নাকি CAD/Pattern Adjustment লাগবে তা নির্ধারণ করলে রি-কাট ও রিজেকশন কমে।"
    },
    {
      clause: "Leadership & 5S / CAPA Sustainability",
      q: "ফ্লোরে SOP বা ৫এস নিয়ম শুধু অডিটের সময় নয়, সারাবছর সচল রাখার কার্যকর উপায় কী?",
      ans: "দৈনিক শর্ট ফ্লোর চেক, সহজ ভিজ্যুয়াল স্ট্যান্ডার্ড, অপারেটর ও লাইন লিডারদের সাথে স্পষ্ট কমিউনিকেশন, এবং সাপ্তাহিক KPI ও CAPA ক্লোজার রিভিউ।"
    }
  ];

  let drillIdx = 0;
  let showDrillAnswer = false;

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureHighState() {
    const s = ULOS.state;
    if (!s.highDemand) {
      s.highDemand = {
        rollFallbackPct: 4.0,
        cadHistory: [],
        smokeFreeStreak: 0,
        drillCompleted: 0
      };
    }
    if (!Array.isArray(s.highDemand.cadHistory)) s.highDemand.cadHistory = [];
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function calcAccountabilityScore() {
    const s = ULOS.state || {};
    const m = s.mega || {};
    let score = 0;

    // 1. Deen & Routine (25 pts)
    score += Math.min(15, Number(s.habits?.namaz || 0) * 3);
    if ((s.islamic?.quranMin || 0) >= 15) score += 5;
    if ((s.mindset?.cookieJar || []).length > 0) score += 5;

    // 2. QMS & Career Execution (30 pts)
    score += Math.min(15, (m.completedLessons?.length || 0) * 3.75);
    const qmsCount = (s.qms?.mdLogs?.length || 0) + (s.qms?.needleLogs?.length || 0) +
      (s.qms?.pullLogs?.length || 0) + (s.qms?.tapes?.length || 0) + (s.qms?.audits5S?.length || 0);
    score += Math.min(15, qmsCount * 3);

    // 3. Finance & Savings Discipline (25 pts)
    const finEntries = m.financeEntries || [];
    const savedAmt = finEntries
      .filter(x => x.kind === "expense" && (x.category === "Savings" || x.category === "Emergency Fund"))
      .reduce((a, b) => a + Number(b.amount || 0), 0);
    const goal = Math.max(1, Number(m.savingsGoal || 200000));
    score += Math.min(25, Math.round((savedAmt / goal) * 25));

    // 4. Fitness & Clean Habit (20 pts)
    score += Math.min(20, (m.fitnessLogs?.length || 0) * 5);

    return Math.min(100, Math.round(score));
  }

  function renderAccountabilityHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosHighAccountCard")) return;
    ensureHighState();

    let box = document.getElementById("ulosHighAccountCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosHighAccountCard";
      box.className = "card";
      box.style.borderColor = "var(--red)";
      home.appendChild(box);
    }

    const accScore = calcAccountabilityScore();
    const hd = ULOS.state.highDemand;
    const verdict =
      accScore >= 80 ? "🟢 High Execution Standard" :
      accScore >= 50 ? "🟡 Moderate — Push Consistency" :
      "🔴 Low — Immediate Action Needed";

    box.innerHTML = `
      <div class="card-title">
        <span>🔥 হাই-ডিমান্ডিং অ্যাকাউন্টেবিলিটি ইনডেক্স</span>
        <span class="pill">${accScore}/100</span>
      </div>
      <div class="muted" style="margin-bottom:6px;">
        স্ট্যাটাস: <strong>${verdict}</strong> | Smoke-Free Streak: <strong>${hd.smokeFreeStreak || 0}d</strong> | QMS Drills: <strong>${hd.drillCompleted || 0}</strong>
      </div>
      <div class="grid-2">
        <button class="btn btn-sm btn-green" onclick="ULOS_HIGH.logSmokeFreeDay()">🚭 +1 Smoke-Free Day (+15 XP)</button>
        <button class="btn btn-sm btn-sec" onclick="ULOS_HIGH.runStrictAuditCheck()">⚡ Strict Gap Check</button>
      </div>
      <div id="highGapOut" class="muted" style="margin-top:6px;">
        লক্ষ্য (৫'৮", ৭৩ কেজি, QMS ম্যানেজার ২০২৭, নিয়মিত সঞ্চয় ও ৯:৪০ PM Cookie Jar) অনুযায়ী দুর্বল পয়েন্ট যাচাই করুন।
      </div>
    `;
  }

  function renderHighHubCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosHighCadDrillCard")) return;
    ensureHighState();

    let box = document.getElementById("ulosHighCadDrillCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosHighCadDrillCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      hub.appendChild(box);
    }

    const hd = ULOS.state.highDemand;
    const dr = QMS_DRILLS[drillIdx % QMS_DRILLS.length];

    box.innerHTML = `
      <div class="card-title">
        <span>📐 CAD/Shrinkage Pro & QMS 2027 Drill</span>
        <span class="pill">Logs: ${hd.cadHistory.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">
          🧵 Shrinkage Fallback & CAD Verdict (T_rev = F/(1-D), ΔG = T_rev - BW)
        </div>
        <div class="grid-2">
          <input id="hdFinalF" type="number" step="0.1" placeholder="Final Spec F (cm)" oninput="ULOS_HIGH.liveCalc()" />
          <input id="hdShrinkD" type="number" step="0.1" value="${esc(hd.rollFallbackPct)}" placeholder="Shrinkage D% (Fallback)" oninput="ULOS_HIGH.liveCalc()" />
        </div>
        <div class="grid-2">
          <input id="hdCurrBw" type="number" step="0.1" placeholder="Current BW (cm)" oninput="ULOS_HIGH.liveCalc()" />
          <input id="hdTolCm" type="number" step="0.1" value="0.5" placeholder="Tolerance (±cm)" oninput="ULOS_HIGH.liveCalc()" />
        </div>
        <div id="hdCadOut" class="muted">Final Spec F ও Current BW দিলে T_revised, ΔG, Projected AW এবং Verdict দেখাবে।</div>
        <button class="btn btn-sm btn-green btn-full" style="margin-top:6px;" onclick="ULOS_HIGH.saveCadCalc()">Save CAD Calculation (+15 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${hd.cadHistory.slice(0, 3).map(c => `• <strong>${esc(c.verdict)}</strong>: T_rev=${esc(c.tRev)}cm, ΔG=${esc(c.dG)}cm [${esc(c.time)}]`).join("<br>") || "কোনো CAD ক্যালকুলেশন সেভ করা হয়নি।"}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;">🎯 QMS Manager 2027 Interview & Clause Drill</div>
        <div class="muted" style="margin-bottom:4px;"><strong>${esc(dr.clause)}</strong></div>
        <div style="font-size:12px;margin-bottom:6px;">${esc(dr.q)}</div>
        ${showDrillAnswer ? `<div style="background:rgba(34,197,94,0.12);padding:8px;border-radius:8px;font-size:12px;margin-bottom:6px;">${esc(dr.ans)}</div>` : ""}
        <div class="grid-2">
          <button class="btn btn-sm btn-sec" onclick="ULOS_HIGH.toggleDrillAns()">${showDrillAnswer ? "Hide Model Answer" : "Show Model Answer"}</button>
          <button class="btn btn-sm" onclick="ULOS_HIGH.nextDrill()">Next Drill (+10 XP)</button>
        </div>
      </div>
    `;
    ULOS_HIGH.liveCalc();
  }

  function mountHighDemand() {
    if (!global.ULOS || !ULOS.state) return;
    ensureHighState();
    renderAccountabilityHomeCard();
    renderHighHubCard();
  }

  const ULOS_HIGH = {
    logSmokeFreeDay() {
      ensureHighState();
      ULOS.state.highDemand.smokeFreeStreak = (ULOS.state.highDemand.smokeFreeStreak || 0) + 1;
      ULOS.addXP(15, "Smoke-Free Day");
      mountHighDemand();
    },
    runStrictAuditCheck() {
      const s = ULOS.state || {};
      const m = s.mega || {};
      const gaps = [];
      if ((s.habits?.namaz || 0) < 5) gaps.push("৫ ওয়াক্ত নামাজ সম্পন্ন করুন");
      if ((m.completedLessons?.length || 0) < QMS_LESSONS_FALLBACK()) gaps.push("বাকি QMS লেসনগুলো শেষ করুন");
      if ((m.fitnessLogs?.length || 0) < 1) gaps.push("আজকের জিম/ফিটনেস লগ তুলুন");
      if ((s.mindset?.cookieJar || []).length < 1) gaps.push("রাত ৯:৪০ PM Cookie Jar-এ অর্জন লিখুন");

      const out = document.getElementById("highGapOut");
      if (out) {
        out.innerHTML = gaps.length
          ? `⚠️ <strong>Action Needed:</strong> ${gaps.join(" • ")}`
          : `✅ <strong>All Core Pillars Active!</strong> ধারাবাহিকতা বজায় রাখুন।`;
      }
    },
    liveCalc() {
      const F = Number(document.getElementById("hdFinalF")?.value || 0);
      const Dpct = Number(document.getElementById("hdShrinkD")?.value || 4);
      const bw = Number(document.getElementById("hdCurrBw")?.value || 0);
      const tol = Math.max(0.1, Number(document.getElementById("hdTolCm")?.value || 0.5));
      const out = document.getElementById("hdCadOut");
      if (!out) return;

      if (!F || Dpct >= 95) {
        out.textContent = "Final Spec F ও Current BW দিলে T_revised, ΔG, Projected AW এবং Verdict দেখাবে।";
        return;
      }

      const D = Dpct / 100;
      const tRev = F / (1 - D);
      let html = `T_revised = <strong>${tRev.toFixed(2)} cm</strong>`;
      let verdict = "🟢 SAFE TO CUT";
      let dGStr = "0.00";

      if (bw > 0) {
        const dG = tRev - bw;
        const projAw = bw * (1 - D);
        const err = Math.abs(projAw - F);
        dGStr = (dG >= 0 ? "+" : "") + dG.toFixed(2);
        if (err > tol) {
          verdict = projAw < F ? "🟡 CAD EXPAND / PATTERN ADJUST" : "🔴 RE-CUT / SIZE TRIM CHECK";
        }
        html += ` | ΔG = <strong>${dGStr} cm</strong> | Proj AW = <strong>${projAw.toFixed(2)} cm</strong><br>Verdict: <strong>${verdict}</strong>`;
      }
      out.innerHTML = html;
      out.dataset.tRev = tRev.toFixed(2);
      out.dataset.dG = dGStr;
      out.dataset.verdict = verdict;
    },
    saveCadCalc() {
      ensureHighState();
      this.liveCalc();
      const out = document.getElementById("hdCadOut");
      if (!out || !out.dataset.tRev) return;
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.highDemand.cadHistory.unshift({
        tRev: out.dataset.tRev,
        dG: out.dataset.dG,
        verdict: out.dataset.verdict,
        time
      });
      ULOS.addXP(15, "CAD Shrinkage Log");
      renderHighHubCard();
    },
    toggleDrillAns() {
      showDrillAnswer = !showDrillAnswer;
      renderHighHubCard();
    },
    nextDrill() {
      ensureHighState();
      drillIdx = (drillIdx + 1) % QMS_DRILLS.length;
      showDrillAnswer = false;
      ULOS.state.highDemand.drillCompleted = (ULOS.state.highDemand.drillCompleted || 0) + 1;
      ULOS.addXP(10, "QMS Drill");
      renderHighHubCard();
    }
  };

  function QMS_LESSONS_FALLBACK() {
    return 4;
  }

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountHighDemand);
    ULOS.bus.on("state:updated", mountHighDemand);
  }
  setTimeout(mountHighDemand, 1400);

  global.ULOS_HIGH = ULOS_HIGH;
})(window);
