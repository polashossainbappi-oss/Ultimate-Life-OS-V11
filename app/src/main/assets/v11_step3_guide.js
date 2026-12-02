/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — STEP 3 FULL GUIDELINES & GOAL ENGINE
   File: app/src/main/assets/v11_step3_guide.js
   Zero-edit module: Career (QMS Manager 2027), Deen, Finance, Fitness & 9:40 PM
   ========================================================================== */
(function (global) {
  "use strict";

  const STEP3_GUIDELINES = [
    {
      id: "g_qms2027",
      phase: "Step 3.1 • Career (QMS Manager 2027)",
      title: "ISO 9001:2015 / 2026, CAPA (5-Why/Fishbone/8D) ও KPI নেতৃত্ব",
      steps: [
        "SF Jeans Ltd.-এ দৈনিক ৭:০০ AM – ৮:০০ PM ডিউটিতে MD 9-Point, Pull Test, Broken Needle, Tape Tracker ও 5S লগ নির্ভুলভাবে তুলুন।",
        "যেকোনো নন-কনফরমিটি বা ইনসিডেন্টে ৫-Why / Fishbone / 8D দিয়ে রুট কজ বের করে ২৪ ঘণ্টার CAPA ফলো-আপ নিশ্চিত করুন।",
        "ISO 9001:2015 এবং ISO 9001:2026 প্রিন্সিপল অনুযায়ী প্রসেস অডিট ও ডকুমেন্ট কন্ট্রোল অভ্যাস গড়ে তুলুন।"
      ]
    },
    {
      id: "g_cad_shrink",
      phase: "Step 3.2 • Garment Wash Shrinkage & CAD (ΔG)",
      title: "T_revised = F / (1 - D), ΔG = T_revised - Current BW ও Projected AW",
      steps: [
        "Buyer Final Spec (F) এবং Shrinkage % (D) বসিয়ে Revised BW Target (T_revised = F / (1 - D)) নির্ণয় করুন।",
        "Current BW বসিয়ে Garment Correction (ΔG = T_revised - Current BW) এবং Projected AW = Current BW * (1 - D) যাচাই করুন।",
        "Projected AW ও Final Spec-এর পার্থক্য অনুযায়ী SAFE TO CUT, CAD ADJUST বা RE-CUT সিদ্ধান্ত নিন।"
      ]
    },
    {
      id: "g_deen_family",
      phase: "Step 3.3 • Islamic Jibon Jatra & Family Future",
      title: "৫ ওয়াক্ত নামাজ, কুরআন/হাদিস, আজকার, সদকা ও ভবিষ্যৎ সঞ্চয়",
      steps: [
        "নিয়ত শুদ্ধ রেখে ৫ ওয়াক্ত নামাজ, সকাল-সন্ধ্যার আজকার এবং দৈনিক কুরআন ও হাদিস অধ্যয়নের সময় ধরে রাখুন।",
        "হালাল রিজিক ও মিতব্যয়িতা বজায় রেখে নিয়মিত সদকা করুন এবং মেয়ে ও পরিবারের ফিউচার ফান্ডে নির্দিষ্ট অংশ জমা রাখুন।",
        "বাবা-মা, স্ত্রী ও মেয়ের প্রতি দায়িত্বশীলতা ও উত্তম আচরণ (আখলাক) দৈনন্দিন অভ্যাসে পরিণত করুন।"
      ]
    },
    {
      id: "g_health_940",
      phase: "Step 3.4 • Health, 9:40 PM Cookie Jar & Backup",
      title: "৪-দিনের জিম/পানি/রিডিং, ৯:৪০ PM Cookie Jar ও JSON ব্যাকআপ",
      steps: [
        "সপ্তাহে ৪ দিন জিম (৪০ মিনিট), পর্যাপ্ত পানি ও প্রোটিন, এবং প্রতিদিন ২০–৩০ মিনিট নন-ফিকশন বই পড়ার অভ্যাস রাখুন।",
        "রাত ৯:৪০ PM-এ Cookie Jar ও মুহাসabah লিখে দিনের জয় ও ভুলের হিসাব করুন।",
        "সপ্তাহ শেষে Setup থেকে Export JSON করে ডেটা নিরাপদ ব্যাকআপ রাখুন।"
      ]
    }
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

  function ensureStep3State() {
    const s = ULOS.state;
    if (!s.step3Guide) {
      s.step3Guide = { doneIds: [], activeIdx: 0 };
    }
    if (!Array.isArray(s.step3Guide.doneIds)) s.step3Guide.doneIds = [];
  }

  function isTypingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function renderStep3GuideCard() {
    const home = document.getElementById("tab-home");
    if (!home || isTypingIn("ulosStep3GuideCard")) return;
    ensureStep3State();

    let box = document.getElementById("ulosStep3GuideCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosStep3GuideCard";
      box.className = "card";
      box.style.borderColor = "var(--amber)";
      home.appendChild(box);
    }

    const gState = ULOS.state.step3Guide;
    const doneSet = new Set(gState.doneIds);
    const cur = STEP3_GUIDELINES[gState.activeIdx % STEP3_GUIDELINES.length];
    const isDone = doneSet.has(cur.id);

    box.innerHTML = `
      <div class="card-title">
        <span>🧭 Step 3: Full Execution Guidelines</span>
        <span class="pill">${doneSet.size}/${STEP3_GUIDELINES.length} Completed</span>
      </div>
      <div class="grid-2" style="margin-bottom:8px;">
        <select id="step3Sel" onchange="ULOS_STEP3.selectGuide(this.value)">
          ${STEP3_GUIDELINES.map((item, idx) => `
            <option value="${idx}" ${idx === (gState.activeIdx % STEP3_GUIDELINES.length) ? "selected" : ""}>
              ${doneSet.has(item.id) ? "✅ " : ""}${esc(item.phase)}
            </option>
          `).join("")}
        </select>
        <button class="btn btn-sm ${isDone ? "btn-sec" : "btn-green"}" onclick="ULOS_STEP3.toggleDone('${cur.id}')">
          ${isDone ? "↩ Mark Pending" : "✔ Mark Step Done (+20 XP)"}
        </button>
      </div>
      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:13px;margin-bottom:6px;">${esc(cur.title)}</div>
        ${cur.steps.map((st, i) => `
          <div class="muted" style="margin-bottom:6px;"><strong>${i + 1}.</strong> ${esc(st)}</div>
        `).join("")}
        <button class="btn btn-sm btn-full" style="margin-top:4px;" onclick="ULOS_STEP3.deployCurrentSteps()">
          📌 Deploy Steps to Active Tasks
        </button>
      </div>
    `;
  }

  function renderStep3CadVerdictCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || isTypingIn("ulosStep3CadCard")) return;

    let box = document.getElementById("ulosStep3CadCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosStep3CadCard";
      box.className = "card";
      box.style.borderColor = "var(--purple)";
      hub.appendChild(box);
    }

    box.innerHTML = `
      <div class="card-title">
        <span>✂️ Step 3: Shrinkage & CAD Verdict Engine</span>
        <span class="pill">ΔG & AW</span>
      </div>
      <div class="grid-2">
        <input id="s3FinalF" type="number" step="0.1" placeholder="Final Spec F (cm)" oninput="ULOS_STEP3.computeCad()" />
        <input id="s3ShrinkD" type="number" step="0.1" placeholder="Shrinkage D % (e.g. 5)" oninput="ULOS_STEP3.computeCad()" />
      </div>
      <div class="grid-2">
        <input id="s3CurrBw" type="number" step="0.1" placeholder="Current BW (cm)" oninput="ULOS_STEP3.computeCad()" />
        <input id="s3Tol" type="number" step="0.1" value="0.5" placeholder="Tolerance (±cm)" oninput="ULOS_STEP3.computeCad()" />
      </div>
      <div id="s3CadResult" class="muted">Final Spec F, Shrinkage D% এবং Current BW দিলে পূর্ণ হিসাব ও Verdict দেখাবে।</div>
    `;
  }

  function mountStep3() {
    if (!global.ULOS || !ULOS.state) return;
    ensureStep3State();
    renderStep3GuideCard();
    renderStep3CadVerdictCard();
  }

  const ULOS_STEP3 = {
    selectGuide(idxStr) {
      ensureStep3State();
      ULOS.state.step3Guide.activeIdx = Number(idxStr) || 0;
      ULOS.save();
      renderStep3GuideCard();
    },
    toggleDone(id) {
      ensureStep3State();
      const arr = ULOS.state.step3Guide.doneIds;
      const pos = arr.indexOf(id);
      if (pos > -1) {
        arr.splice(pos, 1);
        ULOS.save();
      } else {
        arr.push(id);
        ULOS.addXP(20, "Step 3 Guideline Completed");
      }
      renderStep3GuideCard();
    },
    deployCurrentSteps() {
      ensureStep3State();
      const cur = STEP3_GUIDELINES[ULOS.state.step3Guide.activeIdx % STEP3_GUIDELINES.length];
      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      cur.steps.forEach((st, i) => {
        ULOS.state.tasks.unshift({
          id: "s3_" + Date.now() + "_" + i,
          title: `[${cur.phase.split("•")[1].trim()}] ${st.slice(0, 65)}`,
          done: false,
          createdAt: new Date().toISOString()
        });
      });
      ULOS.save();
      if (global.render) global.render();
      ULOS.bus.emit("toast", { title: "Deployed", msg: `${cur.steps.length} টি গাইডলাইন টাস্কে যুক্ত হয়েছে!` });
    },
    computeCad() {
      const F = Number(document.getElementById("s3FinalF")?.value || 0);
      const Dpct = Number(document.getElementById("s3ShrinkD")?.value || 0);
      const bw = Number(document.getElementById("s3CurrBw")?.value || 0);
      const tol = Math.max(0.1, Number(document.getElementById("s3Tol")?.value || 0.5));
      const out = document.getElementById("s3CadResult");
      if (!out) return;

      if (!F || Dpct >= 95) {
        out.textContent = "Final Spec F (যেমন 50) এবং Shrinkage D% (যেমন 5) লিখুন।";
        return;
      }

      const D = Dpct / 100;
      const tRev = F / (1 - D);
      let html = `<strong>T_revised</strong> = ${tRev.toFixed(2)} cm (Formula: F / (1 - D))`;

      if (bw > 0) {
        const dG = tRev - bw;
        const projAw = bw * (1 - D);
        const deltaAw = projAw - F;
        let verdict = "🟢 SAFE TO CUT";
        if (Math.abs(deltaAw) > tol) {
          verdict = deltaAw < 0 ? "🟡 CAD EXPAND / PATTERN ADJUST" : "🔴 RE-CUT / SIZE TRIM CHECK";
        }
        html += `<br><strong>ΔG (Correction)</strong> = ${dG >= 0 ? "+" : ""}${dG.toFixed(2)} cm | <strong>Projected AW</strong> = ${projAw.toFixed(2)} cm`;
        html += `<br><strong>Verdict</strong>: ${verdict} (Diff vs Final: ${deltaAw >= 0 ? "+" : ""}${deltaAw.toFixed(2)} cm, Tol: ±${tol} cm)`;
      }
      out.innerHTML = html;
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountStep3);
    ULOS.bus.on("state:updated", mountStep3);
  }
  setTimeout(mountStep3, 750);

  global.ULOS_STEP3 = ULOS_STEP3;
})(window);
