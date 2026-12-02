/* ==========================================================================
   ULTIMATE LIFE OS V12.7 — ATHLETIC GYM PRO + BD DIET & RECOVERY ENGINE
   File: app/src/main/assets/v12_gym_pro_engine.js
   Upgraded from Home Workout Pro + BD Diet blueprint with research-backed
   athletic lean-gain features (5'8", 73kg, 4-Day 40-min Split, BD Diet):
     1. 4-Day Athletic Lean-Gain Split (Push / Pull / Legs / Upper-Core) + 28-Day Challenge
     2. Progressive Overload Logger: Set × Weight(kg) × Reps, Auto Volume & Epley 1RM + PR Detection
     3. Interactive Rest Timer (45s / 60s / 90s / 120s) with Audio Beep & Vibration
     4. 48-Hour Muscle Recovery Tracker (Chest, Back, Legs, Shoulders, Arms, Core)
     5. BD Athletic Lean-Gain Diet (6 Meals, Live Next-Meal Countdown, Protein/Calorie Bars)
     6. Body Metrics & Lean-Gain Tracker (Weight kg, Water L, Sleep hrs)
     7. Full Gemini AI Gym & BD Diet Coach Integration
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY_GYM = "ulos_gym_pro_bd_diet_v1";

  const WORKOUT_SPLIT = [
    {
      id: "day1_push",
      name: "Day 1: Push (Chest, Shoulders, Triceps)",
      muscles: ["Chest", "Shoulders", "Arms"],
      durationMin: 40,
      exercises: [
        { id: "ex_bench", name: "Barbell / Dumbbell Bench Press", targetSets: 3, targetReps: "8-10", defaultKg: 40 },
        { id: "ex_incline", name: "Incline Dumbbell Press", targetSets: 3, targetReps: "10-12", defaultKg: 15 },
        { id: "ex_ohp", name: "Overhead Shoulder Press", targetSets: 3, targetReps: "8-10", defaultKg: 25 },
        { id: "ex_latraise", name: "Lateral Raises", targetSets: 3, targetReps: "12-15", defaultKg: 7.5 },
        { id: "ex_tridip", name: "Triceps Pushdown / Dips", targetSets: 3, targetReps: "10-12", defaultKg: 20 }
      ]
    },
    {
      id: "day2_pull",
      name: "Day 2: Pull (Back, Rear Delt, Biceps)",
      muscles: ["Back", "Arms"],
      durationMin: 40,
      exercises: [
        { id: "ex_pullup", name: "Lat Pulldown / Pull-Ups", targetSets: 3, targetReps: "8-10", defaultKg: 45 },
        { id: "ex_row", name: "Seated Cable / Barbell Row", targetSets: 3, targetReps: "8-10", defaultKg: 40 },
        { id: "ex_facepull", name: "Face Pulls (Posture & Rear Delt)", targetSets: 3, targetReps: "15", defaultKg: 15 },
        { id: "ex_curl", name: "Barbell / Dumbbell Bicep Curl", targetSets: 3, targetReps: "10-12", defaultKg: 12.5 },
        { id: "ex_hammer", name: "Hammer Curls", targetSets: 2, targetReps: "12", defaultKg: 10 }
      ]
    },
    {
      id: "day3_legs",
      name: "Day 3: Legs & Core (Athletic Power)",
      muscles: ["Legs", "Core"],
      durationMin: 40,
      exercises: [
        { id: "ex_squat", name: "Goblet / Barbell Squat", targetSets: 3, targetReps: "8-10", defaultKg: 50 },
        { id: "ex_rdl", name: "Romanian Deadlift (RDL)", targetSets: 3, targetReps: "10", defaultKg: 40 },
        { id: "ex_lunge", name: "Walking Lunges / Leg Press", targetSets: 3, targetReps: "12", defaultKg: 20 },
        { id: "ex_calf", name: "Standing Calf Raises", targetSets: 3, targetReps: "15", defaultKg: 30 },
        { id: "ex_plank", name: "Weighted Plank / Hanging Knee Raise", targetSets: 3, targetReps: "45s", defaultKg: 0 }
      ]
    },
    {
      id: "day4_upper",
      name: "Day 4: Upper Hypertrophy + Conditioning",
      muscles: ["Chest", "Back", "Shoulders", "Core"],
      durationMin: 40,
      exercises: [
        { id: "ex_pushup", name: "Weighted / Deficit Push-Ups", targetSets: 3, targetReps: "12-15", defaultKg: 0 },
        { id: "ex_dbrow", name: "Single-Arm Dumbbell Row", targetSets: 3, targetReps: "10-12", defaultKg: 17.5 },
        { id: "ex_arnold", name: "Arnold Shoulder Press", targetSets: 3, targetReps: "10", defaultKg: 12.5 },
        { id: "ex_crunch", name: "Cable Crunch / Leg Raises", targetSets: 3, targetReps: "15", defaultKg: 15 },
        { id: "ex_cardio", name: "Incline Walk / Jump Rope Finisher", targetSets: 1, targetReps: "10 min", defaultKg: 0 }
      ]
    }
  ];

  // Tailored 6-Meal BD Athletic Lean-Gain Diet (~135g Protein, ~2400 kcal)
  const DEFAULT_BD_MEALS = [
    { id: "m1", time: "06:30", name: "সকালের নাস্তা (Pre-Shift)", items: "৩টি ডিম (২টি কুসুমসহ) + ২টি আটার রুটি + ১ গ্লাস পানি", protein: 22, cal: 410 },
    { id: "m2", time: "10:30", name: "মিড-মর্নিং স্ন্যাকস (Office)", items: "১ মুঠো ভাজা বাদাম/ছোলা + ১টি কলা বা আপেল", protein: 10, cal: 260 },
    { id: "m3", time: "13:30", name: "দুপুরের খাবার (Lunch)", items: "১.৫ কাপ ভাত + ১৫০ গ্রাম মুরগি/মাছ + ১ বাটি ঘন ডাল + সালাদ", protein: 38, cal: 680 },
    { id: "m4", time: "17:30", name: "প্রি-ওয়ার্কআউট (Pre-Gym)", items: "১টি কলা + ১ কাপ ব্ল্যাক কফি + ৫০ গ্রাম ছোলা/মুড়ি", protein: 9, cal: 240 },
    { id: "m5", time: "20:30", name: "পোস্ট-ওয়ার্কআউট ও ডিনার", items: "১৫০ গ্রাম মুরগির বুকের মাংস/মাছ + ১ কাপ ভাত/২টি রুটি + সবজি", protein: 40, cal: 590 },
    { id: "m6", time: "22:00", name: "ঘুমানোর আগে (Casein/Recovery)", items: "১ গ্লাস দুধ / টক দই + ৫টি কাজু/কাঠবাদাম", protein: 12, cal: 210 }
  ];

  const MUSCLE_GROUPS = ["Chest", "Back", "Legs", "Shoulders", "Arms", "Core"];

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

  // Epley 1RM Formula: W * (1 + R / 30)
  function calc1RM(weightKg, reps) {
    const w = parseFloat(weightKg);
    const r = parseInt(reps, 10);
    if (isNaN(w) || isNaN(r) || w <= 0 || r <= 0) return 0;
    if (r === 1) return w;
    return Math.round(w * (1 + r / 30) * 10) / 10;
  }

  // ========================================================================
  // 1. STATE INITIALIZATION & PERSISTENCE
  // ========================================================================
  function getDefaultGymState() {
    return {
      proteinGoal: 135,
      calGoal: 2400,
      weightKg: 73.0,
      heightCm: 173, // 5'8"
      streak: 0,
      totalWorkouts: 0,
      totalMinutes: 0,
      totalKcalBurned: 0,
      activeSplitIdx: 0,
      challengeDaysDone: [], // [1, 2, ...] up to 28
      muscleLastTrained: {}, // { Chest: timestampMs, ... }
      prs: {},               // { ex_bench: { weight: 40, reps: 10, est1RM: 53.3, date } }
      setLogs: [],           // { id, date, exId, exName, weight, reps, volume, est1RM }
      eatenMealsByDate: {},  // { "2026-12-02": ["m1", "m2"] }
      weightHistory: [{ date: todayStr(), kg: 73.0 }]
    };
  }

  function ensureGymState() {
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
          toast("+" + pts + " XP", label || "Gym Progress");
        },
        bus: { _e: {}, on: function (k, f) { (this._e[k] = this._e[k] || []).push(f); }, emit: function (k, d) { (this._e[k] || []).forEach(function (f) { try { f(d); } catch (_) {} }); } },
        native: {}
      };
    }
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};

    if (!ULOS.state.gymPro || typeof ULOS.state.gymPro !== "object") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_GYM);
        ULOS.state.gymPro = saved ? JSON.parse(saved) : getDefaultGymState();
      } catch (_) {
        ULOS.state.gymPro = getDefaultGymState();
      }
    }

    const g = ULOS.state.gymPro;
    if (!Array.isArray(g.challengeDaysDone)) g.challengeDaysDone = [];
    if (!g.muscleLastTrained || typeof g.muscleLastTrained !== "object") g.muscleLastTrained = {};
    if (!g.prs || typeof g.prs !== "object") g.prs = {};
    if (!Array.isArray(g.setLogs)) g.setLogs = [];
    if (!g.eatenMealsByDate || typeof g.eatenMealsByDate !== "object") g.eatenMealsByDate = {};
    if (!Array.isArray(g.weightHistory)) g.weightHistory = [];
  }

  function saveGym() {
    ensureGymState();
    try {
      localStorage.setItem(STORAGE_KEY_GYM, JSON.stringify(ULOS.state.gymPro));
    } catch (_) {}
    if (typeof ULOS.save === "function") ULOS.save();
  }

  // ========================================================================
  // 2. REST TIMER & RECOVERY CALCULATOR
  // ========================================================================
  let restSecondsLeft = 0;
  let restIntervalId = null;

  function playBeep() {
    try {
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(function () { osc.stop(); ctx.close(); }, 250);
    } catch (_) {}
  }

  function getRecoveryInfo(muscle) {
    ensureGymState();
    const lastTs = ULOS.state.gymPro.muscleLastTrained[muscle];
    if (!lastTs) return { pct: 100, status: "READY", color: "#10b981", hrsLeft: 0 };
    const elapsedHrs = (Date.now() - lastTs) / 3600000;
    const pct = Math.min(100, Math.round((elapsedHrs / 48) * 100));
    const hrsLeft = Math.max(0, Math.ceil(48 - elapsedHrs));
    if (pct >= 100) return { pct: 100, status: "READY", color: "#10b981", hrsLeft: 0 };
    if (pct >= 60) return { pct: pct, status: hrsLeft + "h left", color: "#f59e0b", hrsLeft: hrsLeft };
    return { pct: pct, status: hrsLeft + "h rest", color: "#ef4444", hrsLeft: hrsLeft };
  }

  function getNextMealInfo() {
    const now = new Date();
    const curMins = now.getHours() * 60 + now.getMinutes();
    for (let i = 0; i < DEFAULT_BD_MEALS.length; i++) {
      const parts = DEFAULT_BD_MEALS[i].time.split(":");
      const mMins = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      if (mMins > curMins) {
        const diff = mMins - curMins;
        const h = Math.floor(diff / 60);
        const m = diff % 60;
        return { meal: DEFAULT_BD_MEALS[i], countdown: h + "h " + (m < 10 ? "0" : "") + m + "m" };
      }
    }
    return { meal: DEFAULT_BD_MEALS[0], countdown: "আগামীকাল 06:30" };
  }

  function getTodayDietTotals() {
    ensureGymState();
    const eatenIds = ULOS.state.gymPro.eatenMealsByDate[todayStr()] || [];
    let protein = 0, cal = 0;
    DEFAULT_BD_MEALS.forEach(function (m) {
      if (eatenIds.indexOf(m.id) !== -1) {
        protein += m.protein;
        cal += m.cal;
      }
    });
    return { eatenCount: eatenIds.length, eatenIds: eatenIds, protein: protein, cal: cal };
  }

  // ========================================================================
  // 3. UI RENDERER (4 SUB-TABS: WORKOUT | BD DIET | RECOVERY & PRs | 28-DAY)
  // ========================================================================
  let activeGymTab = "workout"; // 'workout' | 'diet' | 'recovery' | 'challenge'

  function renderGymProCard() {
    const hub = document.getElementById("tab-hub") || document.getElementById("tab-home");
    if (!hub || typingIn("ulosV127GymProCard")) return;
    ensureGymState();

    let box = document.getElementById("ulosV127GymProCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV127GymProCard";
      box.className = "card";
      box.style.borderColor = "#f97316";
      hub.insertBefore(box, hub.firstChild);
    }

    const g = ULOS.state.gymPro;
    const diet = getTodayDietTotals();
    const nextMeal = getNextMealInfo();
    const protPct = Math.min(100, Math.round((diet.protein / Math.max(1, g.proteinGoal)) * 100));
    const curSplit = WORKOUT_SPLIT[g.activeSplitIdx % WORKOUT_SPLIT.length];

    let bodyHtml = "";

    // --- TAB 1: 4-DAY ATHLETIC WORKOUT + PROGRESSIVE OVERLOAD + REST TIMER ---
    if (activeGymTab === "workout") {
      bodyHtml = `
        <div style="background:var(--card2);padding:8px 10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>⏱️ Rest Timer: <span id="gymRestDisp" style="color:#f97316;">${restSecondsLeft > 0 ? restSecondsLeft + "s" : "Ready"}</span></strong>
            <div style="display:flex;gap:4px;">
              <button class="btn btn-sm btn-sec" onclick="ULOS_GYM_PRO.startRest(60)">60s</button>
              <button class="btn btn-sm btn-sec" onclick="ULOS_GYM_PRO.startRest(90)">90s</button>
              <button class="btn btn-sm btn-sec" onclick="ULOS_GYM_PRO.startRest(120)">120s</button>
              ${restSecondsLeft > 0 ? `<button class="btn btn-sm btn-sec" onclick="ULOS_GYM_PRO.stopRest()">✖</button>` : ""}
            </div>
          </div>

          <select onchange="ULOS_GYM_PRO.selectSplit(this.value)" style="margin-bottom:6px;">
            ${WORKOUT_SPLIT.map(function (sp, idx) {
              return `<option value="${idx}" ${idx === g.activeSplitIdx ? "selected" : ""}>${esc(sp.name)} (${sp.durationMin}m)</option>`;
            }).join("")}
          </select>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${curSplit.exercises.map(function (ex) {
              const pr = g.prs[ex.id];
              return `
                <div style="background:rgba(255,255,255,0.03);padding:7px;border-radius:8px;border:1px solid rgba(255,255,255,0.06);">
                  <div style="display:flex;justify-content:space-between;font-weight:700;">
                    <span>${esc(ex.name)}</span>
                    <span class="muted">${ex.targetSets}×${esc(ex.targetReps)}</span>
                  </div>
                  <div class="muted" style="font-size:11px;margin-bottom:4px;">
                    ${pr ? ("🏆 PR: " + pr.weight + "kg × " + pr.reps + " (Est 1RM: " + pr.est1RM + "kg)") : "প্রথম সেট লগ করে PR সেট করুন"}
                  </div>
                  <div style="display:flex;gap:5px;align-items:center;">
                    <input id="gw_${ex.id}" type="number" step="0.5" value="${pr ? pr.weight : ex.defaultKg}" placeholder="kg" style="width:68px;padding:4px 6px;" />
                    <input id="gr_${ex.id}" type="number" step="1" value="10" placeholder="Reps" style="width:58px;padding:4px 6px;" />
                    <button class="btn btn-sm btn-green" style="flex:1;" onclick="ULOS_GYM_PRO.logSet('${ex.id}','${esc(ex.name)}')">+ Log Set</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <button class="btn btn-sm btn-purple btn-full" style="margin-top:8px;" onclick="ULOS_GYM_PRO.finishSession()">
            ✅ Finish 40-Min Session & Update 48h Recovery (+35 XP)
          </button>
        </div>
      `;
    }

    // --- TAB 2: BD ATHLETIC LEAN-GAIN DIET & NEXT MEAL COUNTDOWN ---
    else if (activeGymTab === "diet") {
      bodyHtml = `
        <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);padding:8px 10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;font-weight:700;">
            <span>⏰ পরবর্তী খাবার: ${esc(nextMeal.meal.name)}</span>
            <span style="color:#f97316;">${esc(nextMeal.countdown)}</span>
          </div>
          <div class="muted" style="margin-top:3px;">
            Protein: <strong>${diet.protein}g / ${g.proteinGoal}g (${protPct}%)</strong> | Calories: <strong>${diet.cal} / ${g.calGoal} kcal</strong>
          </div>
          <div style="height:7px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;margin-top:4px;">
            <div style="width:${protPct}%;height:100%;background:#10b981;"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
          ${DEFAULT_BD_MEALS.map(function (m) {
            const eaten = diet.eatenIds.indexOf(m.id) !== -1;
            return `
              <div onclick="ULOS_GYM_PRO.toggleMeal('${m.id}')" style="cursor:pointer;background:var(--card2);padding:8px 10px;border-radius:8px;border-left:4px solid ${eaten ? "#10b981" : "#475569"};">
                <div style="display:flex;justify-content:space-between;font-weight:700;">
                  <span>${eaten ? "✅" : "⬜"} ${esc(m.time)} — ${esc(m.name)}</span>
                  <span style="color:#34d399;">${m.protein}g P • ${m.cal} cal</span>
                </div>
                <div class="muted" style="margin-top:2px;">${esc(m.items)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    // --- TAB 3: 48H MUSCLE RECOVERY, BODY WEIGHT & PRs ---
    else if (activeGymTab === "recovery") {
      const bmi = (g.weightKg / Math.pow((g.heightCm || 173) / 100, 2)).toFixed(1);
      const prKeys = Object.keys(g.prs);

      bodyHtml = `
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">💪 48-Hour Muscle Recovery Status</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;font-size:11px;">
          ${MUSCLE_GROUPS.map(function (m) {
            const rec = getRecoveryInfo(m);
            return `
              <div style="background:var(--card2);padding:7px;border-radius:8px;text-align:center;border-bottom:3px solid ${rec.color};">
                <div style="font-weight:700;">${m}</div>
                <div style="font-weight:800;color:${rec.color};">${rec.pct}%</div>
                <div class="muted" style="font-size:10px;">${rec.status}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div style="background:var(--card2);padding:9px;border-radius:8px;margin-bottom:8px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span>⚖️ Body Weight (BMI: <strong>${bmi}</strong>)</span>
            <div style="display:flex;gap:4px;align-items:center;">
              <input id="gymWeightInp" type="number" step="0.1" value="${esc(g.weightKg)}" style="width:68px;padding:3px 6px;" />
              <button class="btn btn-sm btn-green" onclick="ULOS_GYM_PRO.updateWeight()">Save kg</button>
            </div>
          </div>
        </div>

        <div style="background:var(--card2);padding:9px;border-radius:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">🏆 Personal Records (Est. 1RM)</div>
          ${prKeys.length ? prKeys.slice(0, 6).map(function (k) {
            const p = g.prs[k];
            return `<div class="muted">• <strong>${esc(p.name || k)}</strong>: ${p.weight}kg × ${p.reps} (1RM: <strong>${p.est1RM}kg</strong>)</div>`;
          }).join("") : '<div class="muted">ওয়ার্কআউট সেট লগ করলে আপনার PR ও 1RM এখানে দেখাবে।</div>'}
        </div>

        <button class="btn btn-sm btn-purple btn-full" style="margin-top:8px;" onclick="ULOS_GYM_PRO.askGeminiCoach()">
          🤖 Ask Gemini Gym & BD Diet Coach
        </
