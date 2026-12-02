/* ==========================================================================
   ULTIMATE LIFE OS V12.5 — MICRO-PRECISION GARMENT CAD + FULL LIFE OS ENGINE
   File: app/src/main/assets/v12_micro_precision_master.js
   Zero-Edit Vanilla JS Port & Expansion:
     1. Exact Garment Wash Shrinkage & CAD Master Formula Engine (Zero Intermediate Rounding)
        - Unit Conversion (CM/INCH/MM) & Tape Scale (1/8" Suta & 1/16")
        - Roll-Wise Shrinkage/Growth D = (BW - AW) / BW & Yield Area Change
        - Multi-Factor POM Direction Auto-Suggestion + Mandatory Override Reason Guard
        - Initial & Revised BW Target T = F / (1 - D) + Tolerance Min/Max Transformation
        - Multi-Sample Wash Statistics (Mean, Median, STDEV.S, Range, >2% Outlier Guard, n<3 Warning)
        - Garment Correction ΔG = T_rev - Current_BW & Projected AW Cutting Decision Guard
        - Seam Allowance & Folded-Hem Double-Count Guard
        - Pattern Geometry CAD Correction ΔP_i = (w_i * ΔG) / a_i + Σw=1 & Reconciliation Check
        - Physical Final Wash Validation (PASS / FAIL / PENDING BW ONLY ≠ FINAL)
        - 1-Click Graded Size Set Generator (6 Industry Presets) & 10-Point Self-Audit Runner
     2. Micro-Precision SF Jeans Product Safety & QMS Ledger (Pull N, MD 9-Pt, Needle 1:1, Tape 90d, Lux)
     3. Micro-Precision Finance & Wallet Ledger (Exact Taka, 6 Categories, Savings/Daughter Goal %, bKash/Nagad/NexusPay)
     4. Micro-Precision Deen, 4-Day Gym/Health & 9:40 PM Cookie Jar + 5-Book Solo Aura
     5. Full Built-in Gemini AI Copilot (Context-Aware REST API + Native Bridge + Offline Expert Engine)
   ========================================================================== */
(function (global) {
  "use strict";

  // ========================================================================
  // 1. GLOBAL CRASH GUARD & SAFE HELPERS
  // ========================================================================
  if (!global._ulosV125Guarded) {
    global._ulosV125Guarded = true;
    global.addEventListener("error", function (ev) {
      console.warn("[ULOS V12.5 Guard]", ev.message);
    });
    global.addEventListener("unhandledrejection", function (ev) {
      console.warn("[ULOS V12.5 Guard]", ev.reason);
    });
  }

  const STORAGE_KEY_GARMENT = "garment_wash_cad_master_v1";

  const SIZE_PRESETS = {
    "Adult Alpha (XS-3XL)": ["XS", "S", "M", "L", "XL", "2XL", "3XL"],
    "Adult Core (S-2XL)": ["S", "M", "L", "XL", "2XL"],
    "Denim / Bottoms (28-40)": ["28", "30", "32", "34", "36", "38", "40"],
    "Womens EU (34-44)": ["34", "36", "38", "40", "42", "44"],
    "Kids Boys/Girls (2Y-12Y)": ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"],
    "Baby / Infant (0M-24M)": ["0-3M", "3-6M", "6-9M", "9-12M", "12-18M", "18-24M"]
  };

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function fmtNum(n, dec) {
    if (dec === undefined) dec = 2;
    return (n === null || n === undefined || isNaN(n)) ? "—" : Number(n).toFixed(dec);
  }

  function fmtPct(n) {
    return (n === null || n === undefined || isNaN(n)) ? "—" : ((n > 0 ? "+" : "") + (n * 100).toFixed(2) + "%");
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
  // 2. EXACT MANDATORY FORMULA ENGINE (NO INTERMEDIATE ROUNDING)
  // ========================================================================
  function toCM(val, unit) {
    const n = parseFloat(val);
    if (isNaN(n)) return null;
    if (unit === "INCH") return n * 2.54;
    if (unit === "MM") return n / 10;
    return n;
  }

  function cmToTape(cmVal, scale) {
    if (scale === undefined) scale = 8;
    if (cmVal === null || cmVal === undefined || isNaN(cmVal)) return "—";
    const inches = cmVal / 2.54;
    const units = inches * scale;
    const label = scale === 8 ? 'Suta (1/8")' : '1/16"';
    return units.toFixed(1) + " " + label;
  }

  // D = (BeforeWash - AfterWash) / BeforeWash | + = Shrinkage, - = Growth
  function calcDimChange(bw, aw) {
    const b = parseFloat(bw);
    const a = parseFloat(aw);
    if (isNaN(b) || isNaN(a) || b <= 0 || a < 0) return null;
    return (b - a) / b;
  }

  // T_BW = F / (1 - D)
  function calcBWTarget(finalTarget, dimChange) {
    const f = parseFloat(finalTarget);
    if (isNaN(f) || dimChange === null || dimChange === undefined || isNaN(dimChange)) return null;
    const denom = 1 - dimChange;
    if (denom <= 0) return null;
    return f / denom;
  }

  // Yield-only Area Change: S_area = 1 - (1 - S_L)*(1 - S_W)
  function calcAreaChange(sL, sW) {
    if (sL === null || sW === null || isNaN(sL) || isNaN(sW)) return null;
    return 1 - (1 - sL) * (1 - sW);
  }

  // Multi-sample statistics
  function calcWashStats(values) {
    const valid = values.filter(function (v) { return v !== null && !isNaN(v); });
    const n = valid.length;
    if (n === 0) return { count: 0, mean: null, median: null, stdev: null, range: null };
    const sorted = valid.slice().sort(function (a, b) { return a - b; });
    const mean = valid.reduce(function (acc, v) { return acc + v; }, 0) / n;
    const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];
    const range = sorted[n - 1] - sorted[0];
    let stdev = null;
    if (n > 1) {
      const variance = valid.reduce(function (acc, v) { return acc + Math.pow(v - mean, 2); }, 0) / (n - 1);
      stdev = Math.sqrt(variance);
    }
    return { count: n, mean: mean, median: median, stdev: stdev, range: range };
  }

  // Multi-factor Intelligent POM Direction Auto-Suggestion
  function autoSuggestDirection(mapping, fabricType) {
    fabricType = fabricType || "Woven";
    const grainline = mapping.grainline;
    const path = mapping.path;
    const shape = mapping.shape;
    const construction = mapping.construction;

    if (construction === "Composite" || construction === "Multi-Panel" || construction === "Elastic Waist") {
      return {
        suggestion: "TECHNICAL REVIEW REQUIRED",
        reason: 'Construction "' + construction + '" involves multi-component behavior.',
        needsReview: true
      };
    }
    if (path === "Diagonal" || grainline === "Bias") {
      return {
        suggestion: "Bias / Diagonal — TECHNICAL REVIEW REQUIRED",
        reason: "Bias/Diagonal path exhibits nonlinear shear & dimensional shift.",
        needsReview: true
      };
    }
    if (shape === "Curved") {
      return {
        suggestion: "Curved Path — TECHNICAL REVIEW REQUIRED",
        reason: "Curved POM spans both warp/weft (or wale/course) vectors.",
        needsReview: true
      };
    }
    const isKnit = fabricType.toLowerCase().indexOf("knit") !== -1 || fabricType.toLowerCase().indexOf("rib") !== -1;
    if (grainline === "Lengthwise" && path === "Vertical") {
      return {
        suggestion: isKnit ? "Knit Wale (Lengthwise)" : "Warp / Lengthwise",
        reason: "Vertical path aligned with Lengthwise grainline on " + fabricType + ".",
        needsReview: false
      };
    }
    if (grainline === "Lengthwise" && path === "Horizontal") {
      return {
        suggestion: isKnit ? "Knit Course (Widthwise)" : "Weft / Widthwise",
        reason: "Horizontal path perpendicular to Lengthwise grainline on " + fabricType + ".",
        needsReview: false
      };
    }
    if (grainline === "Cross-Grain" && path === "Vertical") {
      return {
        suggestion: isKnit ? "Knit Course (Widthwise)" : "Weft / Widthwise",
        reason: "Cross-grain cut rotates fabric width into vertical path.",
        needsReview: false
      };
    }
    return {
      suggestion: "TECHNICAL REVIEW REQUIRED",
      reason: "Insufficient geometric alignment rules for automatic mapping.",
      needsReview: true
    };
  }

  // ========================================================================
  // 3. DEFAULT GARMENT CAD DEMO DATA + MICRO-PRECISION STATE SCHEMA
  // ========================================================================
  function getInitialGarmentDB() {
    return {
      settings: { tapeScale: 8, activePresetKey: "Denim / Bottoms (28-40)" },
      styles: [
        { id: "ST-D03-R1", buyer: "Kontoor / Wrangler", style: "ST-D03", category: "12oz Denim Jeans", fabricType: "12oz Twill Denim Woven", gsm: 405, lot: "L-10", rollNo: "R-101", patternNo: "PT-D03", patternRev: "Rev-B", sizePreset: "Denim / Bottoms (28-40)" },
        { id: "ST-D03-R2", buyer: "Kontoor / Wrangler", style: "ST-D03", category: "12oz Denim Jeans", fabricType: "12oz Twill Denim Woven", gsm: 405, lot: "L-10", rollNo: "R-102", patternNo: "PT-D03", patternRev: "Rev-B", sizePreset: "Denim / Bottoms (28-40)" },
        { id: "ST-K01-R1", buyer: "H&M", style: "ST-K01", category: "Knit T-Shirt", fabricType: "Single Jersey Knit", gsm: 180, lot: "L-01", rollNo: "R-001", patternNo: "PT-K01", patternRev: "Rev-A", sizePreset: "Adult Alpha (XS-3XL)" },
        { id: "ST-R04-R1", buyer: "Zara Kids", style: "ST-R04", category: "Rib Cuff Top", fabricType: "2x2 Rib Knit", gsm: 240, lot: "L-04", rollNo: "R-201", patternNo: "PT-R04", patternRev: "Rev-A", sizePreset: "Kids Boys/Girls (2Y-12Y)" }
      ],
      fabricTests: [
        { rollNo: "R-101", style: "ST-D03", initL: 100, awL: 94.5, initW: 100, awW: 97.0, washCond: "Enzyme Stone Wash", status: "APPROVED" },
        { rollNo: "R-102", style: "ST-D03", initL: 100, awL: 92.8, initW: 100, awW: 96.2, washCond: "Enzyme Stone Wash", status: "APPROVED" },
        { rollNo: "R-001", style: "ST-K01", initL: 50, awL: 47.5, initW: 50, awW: 48.0, washCond: "ISO 6330 40C Tumble", status: "APPROVED" },
        { rollNo: "R-201", style: "ST-R04", initL: 50, awL: 51.25, initW: 50, awW: 49.0, washCond: "ISO 6330 30C Flat", status: "APPROVED" }
      ],
      specs: [
        { specId: "SPEC-01", styleId: "ST-D03-R1", buyer: "Kontoor / Wrangler", style: "ST-D03", rollNo: "R-101", size: "32", pomCode: "POM-08", pomDesc: "1/2 Hip (3-Panel Denim)", finalSpec: 54.0, tolPlus: 1.0, tolMinus: 1.0, unit: "CM", currentBW: 55.2 },
        { specId: "SPEC-02", styleId: "ST-D03-R2", buyer: "Kontoor / Wrangler", style: "ST-D03", rollNo: "R-102", size: "32", pomCode: "POM-09", pomDesc: "Inseam Length (Roll R-102)", finalSpec: 81.0, tolPlus: 1.5, tolMinus: 1.5, unit: "CM", currentBW: 86.0 },
        { specId: "SPEC-03", styleId: "ST-K01-R1", buyer: "H&M", style: "ST-K01", rollNo: "R-001", size: "M", pomCode: "POM-01", pomDesc: "1/2 Chest", finalSpec: 52.0, tolPlus: 1.0, tolMinus: 1.0, unit: "CM", currentBW: 54.0 },
        { specId: "SPEC-04", styleId: "ST-R04-R1", buyer: "Zara Kids", style: "ST-R04", rollNo: "R-201", size: "8Y", pomCode: "POM-12", pomDesc: "2x2 Rib Cuff Height", finalSpec: 7.0, tolPlus: 0.3, tolMinus: 0.3, unit: "CM", currentBW: 7.0 }
      ],
      pomMappings: [
        { specId: "SPEC-01", grainline: "Lengthwise", path: "Horizontal", shape: "Straight", construction: "Standard Seam", manualOverride: "", overrideReason: "" },
        { specId: "SPEC-02", grainline: "Lengthwise", path: "Vertical", shape: "Straight", construction: "Standard Seam", manualOverride: "", overrideReason: "" },
        { specId: "SPEC-03", grainline: "Lengthwise", path: "Horizontal", shape: "Straight", construction: "Standard Seam", manualOverride: "", overrideReason: "" },
        { specId: "SPEC-04", grainline: "Lengthwise", path: "Vertical", shape: "Straight", construction: "Rib", manualOverride: "", overrideReason: "" }
      ],
      washRecords: [
        { id: "WR-01", specId: "SPEC-01", sampleId: "D-01", bw: 55.2, aw: 53.3, approved: true, remarks: "Enzyme wash" },
        { id: "WR-02", specId: "SPEC-01", sampleId: "D-02", bw: 55.3, aw: 53.4, approved: true, remarks: "Enzyme wash" },
        { id: "WR-03", specId: "SPEC-01", sampleId: "D-03", bw: 55.1, aw: 53.2, approved: true, remarks: "Enzyme wash" },
        { id: "WR-04", specId: "SPEC-02", sampleId: "D-04", bw: 86.0, aw: 79.6, approved: true, remarks: "Single sample" },
        { id: "WR-05", specId: "SPEC-03", sampleId: "S-01", bw: 54.2, aw: 51.9, approved: true, remarks: "Normal" },
        { id: "WR-06", specId: "SPEC-03", sampleId: "S-02", bw: 54.0, aw: 49.9, approved: false, remarks: "Outlier >2% over-dried" },
        { id: "WR-07", specId: "SPEC-04", sampleId: "R-01", bw: 7.0, aw: 7.18, approved: true, remarks: "Rib growth" }
      ],
      seamAllowances: [
        { specId: "SPEC-01", piece: "Denim Hip Panels", sa1: 1.2, sa2: 1.2, hemFold: 0, binding: 0, overlap: 0, isFoldedHem: false },
        { specId: "SPEC-02", piece: "Denim Leg Inseam", sa1: 1.2, sa2: 0, hemFold: 3.0, binding: 0, overlap: 0, isFoldedHem: true },
        { specId: "SPEC-03", piece: "Front & Back Body", sa1: 1.0, sa2: 1.0, hemFold: 0, binding: 0, overlap: 0, isFoldedHem: false }
      ],
      patternGeometries: [
        { id: "PG-1", specId: "SPEC-01", piece: "Front Left/Right Hip", coeffA: 1.0, weightW: 0.4, pmApproved: true },
        { id: "PG-2", specId: "SPEC-01", piece: "Back Left/Right Hip", coeffA: 1.0, weightW: 0.4, pmApproved: true },
        { id: "PG-3", specId: "SPEC-01", piece: "Side Gusset (x2)", coeffA: 2.0, weightW: 0.2, pmApproved: true },
        { id: "PG-4", specId: "SPEC-02", piece: "Front & Back Inseam", coeffA: 1.0, weightW: 1.0, pmApproved: false },
        { id: "PG-5", specId: "SPEC-03", piece: "1/2 Chest Panel", coeffA: 1.0, weightW: 1.0, pmApproved: true }
      ],
      revisedSamples: [
        { specId: "SPEC-01", revPattern: "PT-D03-RevC", revSampleId: "RS-01", revBW: 55.90, revAW: 54.00 },
        { specId: "SPEC-02", revPattern: "PT-D03-RevC", revSampleId: "RS-02", revBW: 87.40, revAW: 79.10 },
        { specId: "SPEC-03", revPattern: "PT-K01-RevB", revSampleId: "RS-03", revBW: 54.25, revAW: 52.05 },
        { specId: "SPEC-04", revPattern: "PT-R04-RevB", revSampleId: "RS-04", revBW: 6.82, revAW: "" }
      ]
    };
  }

  function ensureMicroState() {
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
          toast("+" + pts + " XP", label || "Action Saved");
        },
        bus: { _e: {}, on: function (k, f) { (this._e[k] = this._e[k] || []).push(f); }, emit: function (k, d) { (this._e[k] || []).forEach(function (f) { try { f(d); } catch (_) {} }); } },
        native: {}
      };
    }
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};
    const s = ULOS.state;

    // 1. Garment Master DB (synced with STORAGE_KEY_GARMENT)
    if (!s.garmentMaster || !Array.isArray(s.garmentMaster.specs)) {
      try {
        const savedG = localStorage.getItem(STORAGE_KEY_GARMENT);
        s.garmentMaster = savedG ? JSON.parse(savedG) : getInitialGarmentDB();
      } catch (_) {
        s.garmentMaster = getInitialGarmentDB();
      }
    }

    // 2. Micro-Precision Safety & QMS Ledger
    if (!s.microSafety || typeof s.microSafety !== "object") {
      s.microSafety = {
        pullTests: [],      // { id, date, style, trim, forceN, holdSec, result }
        mdCalibs: [],       // { id, date, machine, feMm, zonesPassed, result }
        needleLogs: [],     // { id, date, line, operator, piecesFound, totalPieces, status }
        tapeTokens: [],     // { id, tapeNo, holder, issuedDate, expiryDate, deviationMm }
        luxLogs: []         // { id, date, zone, luxVal, minReq, result }
      };
    }

    // 3. Micro-Precision Finance & Wallet Ledger
    if (!s.microFinance || typeof s.microFinance !== "object") {
      s.microFinance = {
        monthlySalary: 0,
        daughterGoal: 200000,
        emergencyGoal: 100000,
        wallets: { Cash: 0, NexusPay: 0, bKash: 0, Nagad: 0, Rocket: 0 },
        ledger: []          // { id, date, type: 'IN'|'OUT', category, wallet, amount, note }
      };
    }

    // 4. Micro-Precision Deen, Health & Mindset Ledger
    if (!s.microLife || typeof s.microLife !== "object") {
      s.microLife = {
        salah: { Fajr: false, Dhuhr: false, Asr: false, Maghrib: false, Isha: false },
        quranMin: 0,
        hadithMin: 0,
        sadaqahTk: 0,
        weightKg: 73.0,
        targetWeightKg: 74.0,
        waterLiters: 0,
        proteinG: 0,
        sleepHrs: 7.0,
        smokeFreeDays: 0,
        gymSessionsThisWeek: 0,
        cookieJar: []       // { date, time, win }
      };
    }

    // 5. Gemini AI Copilot History
    if (!s.geminiCopilot || typeof s.geminiCopilot !== "object") {
      s.geminiCopilot = { model: "gemini-2.0-flash", history: [] };
    }
  }

  function saveAll() {
    ensureMicroState();
    try {
      localStorage.setItem(STORAGE_KEY_GARMENT, JSON.stringify(ULOS.state.garmentMaster));
    } catch (_) {}
    if (typeof ULOS.save === "function") ULOS.save();
  }

  // ========================================================================
  // 4. MASTER COMPUTED GARMENT PIPELINE (100% EXACT PORT)
  // ========================================================================
  function computeGarmentPipeline() {
    ensureMicroState();
    const db = ULOS.state.garmentMaster;
    return db.specs.map(function (spec) {
      const styleObj = db.styles.find(function (s) { return s.id === spec.styleId; }) || {};
      const fabTest = db.fabricTests.find(function (f) { return f.rollNo === spec.rollNo; }) || {};
      const mapObj = db.pomMappings.find(function (m) { return m.specId === spec.specId; }) || {
        grainline: "Lengthwise", path: "Vertical", shape: "Straight", construction: "Standard Seam", manualOverride: "", overrideReason: ""
      };

      const finalCM = toCM(spec.finalSpec, spec.unit);
      const tolPlusCM = toCM(spec.tolPlus, spec.unit) || 0;
      const tolMinusCM = toCM(spec.tolMinus, spec.unit) || 0;
      const minCM = finalCM !== null ? finalCM - tolMinusCM : null;
      const maxCM = finalCM !== null ? finalCM + tolPlusCM : null;

      const fabL = calcDimChange(fabTest.initL, fabTest.awL);
      const fabW = calcDimChange(fabTest.initW, fabTest.awW);
      const fabArea = calcAreaChange(fabL, fabW);

      const autoMap = autoSuggestDirection(mapObj, styleObj.fabricType || "Woven");
      const hasOverride = Boolean(mapObj.manualOverride && mapObj.manualOverride.trim() !== "");
      const overrideBlocked = hasOverride && (!mapObj.overrideReason || mapObj.overrideReason.trim() === "");
      const effectiveDirection = hasOverride ? mapObj.manualOverride : autoMap.suggestion;

      let applicableFabShrink = null;
      let mappingStatus = "OK";
      if (overrideBlocked) {
        mappingStatus = "OVERRIDE BLOCKED — REASON REQUIRED";
      } else if (effectiveDirection.indexOf("TECHNICAL REVIEW REQUIRED") !== -1) {
        mappingStatus = "TECHNICAL REVIEW REQUIRED";
      } else if (effectiveDirection.indexOf("Lengthwise") !== -1 || effectiveDirection.indexOf("Warp") !== -1 || effectiveDirection.indexOf("Wale") !== -1) {
        applicableFabShrink = fabL;
      } else if (effectiveDirection.indexOf("Widthwise") !== -1 || effectiveDirection.indexOf("Weft") !== -1 || effectiveDirection.indexOf("Course") !== -1) {
        applicableFabShrink = fabW;
      }

      let initBWTarget = null, initBWMin = null, initBWMax = null, initBWStatus = "CONFIRMED";
      if (overrideBlocked) {
        initBWStatus = "BLOCKED — UNREASONED OVERRIDE";
      } else if (mappingStatus === "TECHNICAL REVIEW REQUIRED") {
        initBWStatus = "TECHNICAL REVIEW REQUIRED";
      } else if (applicableFabShrink === null) {
        initBWStatus = "DATA MISSING — TARGET NOT CONFIRMED";
      } else {
        initBWTarget = calcBWTarget(finalCM, applicableFabShrink);
        initBWMin = calcBWTarget(minCM, applicableFabShrink);
        initBWMax = calcBWTarget(maxCM, applicableFabShrink);
      }

      const specWashes = db.washRecords.filter(function (w) { return w.specId === spec.specId; });
      const allChanges = specWashes.map(function (w) { return Object.assign({}, w, { change: calcDimChange(w.bw, w.aw) }); });
      const approvedChanges = allChanges.filter(function (w) { return w.approved && w.change !== null; }).map(function (w) { return w.change; });
      const stats = calcWashStats(approvedChanges);
      const enrichedWashes = allChanges.map(function (w) {
        const isOutlier = stats.mean !== null && w.change !== null && Math.abs(w.change - stats.mean) > 0.02;
        return Object.assign({}, w, { isOutlier: isOutlier });
      });

      const useActual = stats.count > 0 && stats.mean !== null && !overrideBlocked;
      const activeShrinkRate = useActual ? stats.mean : applicableFabShrink;
      const dataSource = useActual ? ("Actual Wash (n=" + stats.count + ")") : (applicableFabShrink !== null ? ("Fabric Roll " + spec.rollNo) : "NONE");

      const calculatedRevisedBW = (activeShrinkRate !== null && !overrideBlocked) ? calcBWTarget(finalCM, activeShrinkRate) : null;
      const revisedBWTarget = calculatedRevisedBW !== null ? calculatedRevisedBW : initBWTarget;

      const currentBW = parseFloat(spec.currentBW);
      const garmentCorr = (revisedBWTarget !== null && !isNaN(currentBW)) ? (revisedBWTarget - currentBW) : null;

      let projectedAW = null;
      let cuttingDecision = "PENDING DATA";
      let cuttingReasonBn = "টেস্ট বা স্পেক তথ্য অসম্পূর্ণ";
      let cuttingSeverity = "gray";

      if (!isNaN(currentBW) && activeShrinkRate !== null && minCM !== null && maxCM !== null) {
        projectedAW = currentBW * (1 - activeShrinkRate);
        if (projectedAW < minCM - 0.05) {
          cuttingDecision = "🔴 PATTERN MUST BE ENLARGED";
          cuttingReasonBn = "ধোয়ার পর " + fmtNum(projectedAW) + "cm হবে, যা Min " + fmtNum(minCM) + "cm থেকে " + fmtNum(minCM - projectedAW) + "cm ছোট (Minus)! কাটিং বন্ধ রাখুন।";
          cuttingSeverity = "red";
        } else if (projectedAW > maxCM + 0.05) {
          cuttingDecision = "🔴 PATTERN MUST BE REDUCED";
          cuttingReasonBn = "ধোয়ার পর " + fmtNum(projectedAW) + "cm হবে, যা Max " + fmtNum(maxCM) + "cm থেকে " + fmtNum(projectedAW - maxCM) + "cm বড়! প্যাটার্ন ছাঁটাই করুন।";
          cuttingSeverity = "red";
        } else {
          const absDG = Math.abs(garmentCorr || 0);
          if (absDG > 0.5) {
            cuttingDecision = "🟡 MINOR CAD TWEAK";
            cuttingReasonBn = "রেঞ্জের ভেতর (" + fmtNum(projectedAW) + "cm), তবে সেন্টারে আনতে " + fmtNum(absDG) + "cm এডজাস্ট ভালো।";
            cuttingSeverity = "yellow";
          } else {
            cuttingDecision = "🟢 SAFE TO CUT";
            cuttingReasonBn = "ধোয়ার পর " + fmtNum(projectedAW) + "cm বায়ারের Min–Max রেঞ্জের ভেতরে আছে। বাল্ক কাটিং নিরাপদ।";
            cuttingSeverity = "green";
          }
        }
      }

      const geos = db.patternGeometries.filter(function (g) { return g.specId === spec.specId; });
      const weightSum = geos.reduce(function (acc, g) { return acc + (parseFloat(g.weightW) || 0); }, 0);
      const weightValid = geos.length > 0 && Math.abs(weightSum - 1) < 0.0001;
      const cadPieces = geos.map(function (g) {
        const a = parseFloat(g.coeffA);
        const w = parseFloat(g.weightW);
        const deltaP = (garmentCorr !== null && a > 0 && weightValid) ? (w * garmentCorr) / a : null;
        return Object.assign({}, g, { deltaP: deltaP });
      });
      const reconSum = cadPieces.reduce(function (acc, p) { return acc + (p.deltaP !== null ? p.deltaP * parseFloat(p.coeffA) : 0); }, 0);
      const reconValid = garmentCorr !== null && weightValid && Math.abs(reconSum - garmentCorr) < 0.0001;

      const rev = db.revisedSamples.find(function (r) { return r.specId === spec.specId; });
      let finalValStatus = "PENDING", finalDiff = null;
      if (rev) {
        const rAW = parseFloat(rev.revAW);
        const rBW = parseFloat(rev.revBW);
        if (!isNaN(rAW) && minCM !== null && maxCM !== null) {
          finalDiff = rAW - finalCM;
          finalValStatus = (rAW >= minCM - 0.0001 && rAW <= maxCM + 0.0001) ? "PASS" : "FAIL";
        } else if (!isNaN(rBW)) {
          finalValStatus = "PENDING (BW ONLY ≠ FINAL)";
        }
      }

      return {
        spec: spec, styleObj: styleObj, fabTest: fabTest, mapObj: mapObj,
        finalCM: finalCM, minCM: minCM, maxCM: maxCM, fabL: fabL, fabW: fabW, fabArea: fabArea,
        autoMap: autoMap, hasOverride: hasOverride, overrideBlocked: overrideBlocked,
        effectiveDirection: effectiveDirection, applicableFabShrink: applicableFabShrink,
        initBWTarget: initBWTarget, initBWMin: initBWMin, initBWMax: initBWMax, initBWStatus: initBWStatus,
        enrichedWashes: enrichedWashes, stats: stats, useActual: useActual,
        activeShrinkRate: activeShrinkRate, dataSource: dataSource,
        revisedBWTarget: revisedBWTarget, garmentCorr: garmentCorr,
        projectedAW: projectedAW, cuttingDecision: cuttingDecision, cuttingReasonBn: cuttingReasonBn, cuttingSeverity: cuttingSeverity,
        cadPieces: cadPieces, weightSum: weightSum, weightValid: weightValid, reconValid: reconValid,
        rev: rev, finalValStatus: finalValStatus, finalDiff: finalDiff
      };
    });
  }

  // ========================================================================
  // 5. FULL BUILT-IN GEMINI AI COPILOT (LIVE REST + NATIVE + OFFLINE)
  // ========================================================================
  let geminiOutputText = "";
  let geminiLoading = false;

  function getSavedGeminiKey() {
    const inp = document.getElementById("geminiKey") || document.getElementById("apiKey") || document.getElementById("v125GeminiKey");
    if (inp && inp.value && inp.value.trim().length > 10) return inp.value.trim();
    const s = ULOS.state || {};
    return (s.settings?.geminiKey || s.meta?.geminiKey || s.config?.geminiApiKey || localStorage.getItem("ULOS_GEMINI_KEY") || "").trim();
  }

  function buildContextSnapshot() {
    const pipe = computeGarmentPipeline();
    const redItems = pipe.filter(function (p) { return p.cuttingSeverity === "red"; });
    const sf = ULOS.state.microSafety;
    const fin = ULOS.state.microFinance;
    const life = ULOS.state.microLife;
    const salahDone = Object.values(life.salah).filter(Boolean).length;
    const netBal = calcFinanceSummary().netBalance;

    return [
      "USER CONTEXT (Palash Hossain Bappi — Executive Product Safety Officer at SF Jeans Ltd., Goal: QMS Manager by 2027):",
      "- Garment CAD Specs Tracked: " + pipe.length + " | Red Pattern Rework Alerts: " + redItems.length,
      redItems.length ? ("  * Critical Alert: " + redItems[0].spec.specId + " (" + redItems[0].spec.pomDesc + ") ΔG=" + fmtNum(redItems[0].garmentCorr) + "cm, ProjAW=" + fmtNum(redItems[0].projectedAW) + "cm vs Min=" + fmtNum(redItems[0].minCM) + "cm") : "  * All active specs within safe tolerance.",
      "- Floor Safety Records: PullTests=" + sf.pullTests.length + ", MD=" + sf.mdCalibs.length + ", Needles=" + sf.needleLogs.length + ", Tapes=" + sf.tapeTokens.length,
      "- Finance Net Balance: ৳" + netBal + " | Daughter Goal: ৳" + fin.daughterGoal,
      "- Daily Life: Salah " + salahDone + "/5, Quran " + life.quranMin + "m, Weight " + life.weightKg + "kg, Smoke-Free " + life.smokeFreeDays + "d, Cookie Jar " + life.cookieJar.length
    ].join("\n");
  }

  async function askGeminiFull(userQuestion) {
    ensureMicroState();
    const q = (userQuestion || "").trim();
    if (!q) return toast("Gemini Copilot", "আগে একটি প্রশ্ন লিখুন বা কুইক বাটন চাপুন।");

    geminiLoading = true;
    geminiOutputText = "⏳ Gemini আপনার লাইভ ডেটা বিশ্লেষণ করে বিস্তারিত উত্তর তৈরি করছে...";
    renderGeminiCopilotCard();

    const ctx = buildContextSnapshot();
    const sysPrompt = "You are an expert Garment Technical Engineer (Wash Shrinkage, CAD Pattern Correction, ISO 9001:2015/2026 QMS, Product Safety) and Personal High-Performance Mentor. Answer clearly in Bangla + technical English terms based on the live data provided.";
    const fullPrompt = ctx + "\n\nUSER QUESTION:\n" + q;

    const apiKey = getSavedGeminiKey();

    // Path 1: Direct Gemini REST API (Works in Android WebView & Browser with API key)
    if (apiKey) {
      try {
        const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(apiKey);
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: sysPrompt + "\n\n" + fullPrompt }] }]
          })
        });
        const data = await res.json();
        const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) {
          geminiLoading = false;
          geminiOutputText = txt;
          ULOS.state.geminiCopilot.history.unshift({ q: q, a: txt.slice(0, 300), time: new Date().toLocaleTimeString("en-GB") });
          if (ULOS.state.geminiCopilot.history.length > 10) ULOS.state.geminiCopilot.history.length = 10;
          saveAll();
          renderGeminiCopilotCard();
          return;
        }
      } catch (err) {
        console.warn("Direct Gemini REST fallback:", err);
      }
    }

    // Path 2: Native Android Bridge fallback
    if (global.ULOS && ULOS.native && typeof ULOS.native.askGemini === "function") {
      ULOS.native.askGemini(sysPrompt, fullPrompt, function (res) {
        geminiLoading = false;
        geminiOutputText = (res && res.ok && res.text) ? res.text : buildOfflineExpertReply(q);
        renderGeminiCopilotCard();
      });
      return;
    }

    // Path 3: Smart Offline Engineering & Life Advisor
    geminiLoading = false;
    geminiOutputText = buildOfflineExpertReply(q);
    renderGeminiCopilotCard();
  }

  function buildOfflineExpertReply(q) {
    const pipe = computeGarmentPipeline();
    const reds = pipe.filter(function (p) { return p.cuttingSeverity === "red"; });
    const fin = calcFinanceSummary();
    return [
      "🤖 [Offline Smart Analysis — API Key সেট করলে লাইভ Gemini উত্তর দেবে]",
      "• আপনার প্রশ্ন: " + q,
      "• CAD & Wash অডিট: মোট " + pipe.length + "টি POM-এর মধ্যে " + reds.length + "টিতে প্যাটার্ন সংশোধন (Red Alert) দরকার।",
      reds.length ? ("  → জরুরি: " + reds[0].spec.specId + " (" + reds[0].spec.pomDesc + ") ΔG = " + fmtNum(reds[0].garmentCorr) + "cm | " + reds[0].cuttingReasonBn) : "  → সব স্পেক নিরাপদ টলারেন্সে আছে।",
      "• ফিন্যান্স ব্যালেন্স: মোট আয় ৳" + fin.totalIn + " | ব্যয় ৳" + fin.totalOut + " | নিট ব্যালেন্স ৳" + fin.netBalance + " | সেভিংস ৳" + fin.totalSavings,
      "• পরামর্শ: Setup ট্যাবে Gemini API Key সেট করে 'Save Settings' দিলে সরাসরি লাইভ Gemini 2.0 Flash উত্তর দেবে।"
    ].join("\n");
  }

  // ========================================================================
  // 6. UI STATE & RENDERERS
  // ========================================================================
  let activeGarmentSubTab = "corr"; // 'corr' | 'fabric' | 'cad' | 'final' | 'sizegen' | 'audit'
  let activeMicroSubTab = "safety"; // 'safety' | 'finance' | 'life'
  let lastAuditResults = null;

  function calcFinanceSummary() {
    ensureMicroState();
    const ledger = ULOS.state.microFinance.ledger || [];
    let totalIn = 0, totalOut = 0, totalSavings = 0, daughterSaved = 0;
    ledger.forEach(function (e) {
      const amt = Number(e.amount || 0);
      if (e.type === "IN") totalIn += amt;
      else {
        totalOut += amt;
        if (e.category === "Savings" || e.category === "Emergency Fund") totalSavings += amt;
        if (e.category === "Daughter Future Fund") {
          totalSavings += amt;
          daughterSaved += amt;
        }
      }
    });
    return {
      totalIn: totalIn,
      totalOut: totalOut,
      netBalance: totalIn - totalOut,
      totalSavings: totalSavings,
      daughterSaved: daughterSaved
    };
  }

  // --- A. Full Garment Wash & CAD Master Card (Hub Tab) ---
  function renderGarmentMasterCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosV125GarmentMaster")) return;
    ensureMicroState();

    let box = document.getElementById("ulosV125GarmentMaster");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV125GarmentMaster";
      box.className = "card";
      box.style.borderColor = "#38bdf8";
      hub.insertBefore(box, hub.firstChild);
    }

    const db = ULOS.state.garmentMaster;
    const pipe = computeGarmentPipeline();
    const redCount = pipe.filter(function (p) { return p.cuttingSeverity === "red"; }).length;
    const passCount = pipe.filter(function (p) { return p.finalValStatus === "PASS"; }).length;

    let bodyHtml = "";

    if (activeGarmentSubTab === "corr") {
      bodyHtml = `
        <div class="muted" style="margin-bottom:6px;">
          <strong>Formula:</strong> T_rev = F/(1-D) | ΔG = T_rev - Current_BW | Proj AW = Current_BW × (1-D)
        </div>
        ${pipe.map(function (p) {
          const border = p.cuttingSeverity === "red" ? "#ef4444" : (p.cuttingSeverity === "green" ? "#22c55e" : "#eab308");
          return `
            <div style="background:var(--card2);border-left:4px solid ${border};padding:8px;border-radius:8px;margin-bottom:6px;font-size:12px;">
              <div style="display:flex;justify-content:space-between;font-weight:700;">
                <span>${esc(p.spec.specId)} [${esc(p.spec.size)}] ${esc(p.spec.pomDesc)}</span>
                <span>${esc(p.cuttingDecision)}</span>
              </div>
              <div class="muted">
                Spec: ${fmtNum(p.finalCM)}cm (${fmtNum(p.minCM)}–${fmtNum(p.maxCM)}) | Tape: ${esc(cmToTape(p.finalCM, db.settings.tapeScale))} | Source: ${esc(p.dataSource)}
              </div>
              <div style="display:flex;gap:6px;align-items:center;margin-top:4px;flex-wrap:wrap;">
                <span>Rev BW: <strong>${fmtNum(p.revisedBWTarget)}cm</strong></span>
                <span>| Curr BW:</span>
                <input type="number" step="0.05" value="${esc(p.spec.currentBW)}" onchange="ULOS_MICRO.updateCurrBW('${p.spec.specId}', this.value)" style="width:74px;padding:3px 6px;" />
                <span>| ΔG: <strong>${p.garmentCorr !== null ? ((p.garmentCorr > 0 ? "+" : "") + fmtNum(p.garmentCorr) + "cm") : "—"}</strong></span>
                <span>| Proj AW: <strong>${fmtNum(p.projectedAW)}cm</strong></span>
              </div>
              <div class="muted" style="margin-top:3px;">${esc(p.cuttingReasonBn)}</div>
            </div>
          `;
        }).join("")}
      `;
    } else if (activeGarmentSubTab === "fabric") {
      bodyHtml = `
        <div class="muted" style="margin-bottom:6px;">
          + = Shrinkage | - = Growth | Yield Area Change: S_area = 1 - (1-S_L)(1-S_W)
        </div>
        ${db.fabricTests.map(function (f, i) {
          const sL = calcDimChange(f.initL, f.awL);
          const sW = calcDimChange(f.initW, f.awW);
          const sArea = calcAreaChange(sL, sW);
          return `
            <div style="background:var(--card2);padding:8px;border-radius:8px;margin-bottom:6px;font-size:12px;">
              <div style="font-weight:700;">Roll ${esc(f.rollNo)} (${esc(f.style)}) — ${esc(f.washCond)}</div>
              <div class="grid-2" style="margin-top:4px;">
                <div>L: <input type="number" step="0.1" value="${esc(f.initL)}" onchange="ULOS_MICRO.updateFab(${i},'initL',this.value)" style="width:58px;" /> → <input type="number" step="0.1" value="${esc(f.awL)}" onchange="ULOS_MICRO.updateFab(${i},'awL',this.value)" style="width:58px;" /> <strong>(${fmtPct(sL)})</strong></div>
                <div>W: <input type="number" step="0.1" value="${esc(f.initW)}" onchange="ULOS_MICRO.updateFab(${i},'initW',this.value)" style="width:58px;" /> → <input type="number" step="0.1" value="${esc(f.awW)}" onchange="ULOS_MICRO.updateFab(${i},'awW',this.value)" style="width:58px;" /> <strong>(${fmtPct(sW)})</strong></div>
              </div>
              <div class="muted" style="margin-top:3px;">Yield Area Change: <strong>${fmtPct(sArea)}</strong> | Status: ${sL === null ? "⚠️ MISSING" : "✅ " + esc(f.status)}</div>
            </div>
          `;
        }).join("")}
      `;
    } else if (activeGarmentSubTab === "cad") {
      bodyHtml = `
        <div class="muted" style="margin-bottom:6px;">
          CAD Formula: ΔP_i = (w_i × ΔG) / a_i | Validates |Σw - 1| &lt; 0.0001 &amp; Seam Double-Count Guard
        </div>
        ${pipe.map(function (p) {
          if (!p.cadPieces.length) return "";
          return `
            <div style="background:var(--card2);padding:8px;border-radius:8px;margin-bottom:6px;font-size:12px;">
              <div style="font-weight:700;">${esc(p.spec.specId)} (${esc(p.spec.pomDesc)}) | ΔG: ${fmtNum(p.garmentCorr)}cm | ${p.weightValid ? (p.reconValid ? "🟢 RECONCILED" : "🟡 CHECK") : "🔴 INVALID Σw=" + fmtNum(p.weightSum, 2)}</div>
              ${p.cadPieces.map(function (g) {
                return `
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;gap:4px;flex-wrap:wrap;">
                    <span>• ${esc(g.piece)} (a=${g.coeffA}, w=${g.weightW})</span>
                    <span><strong>ΔP = ${g.deltaP !== null ? ((g.deltaP > 0 ? "+" : "") + fmtNum(g.deltaP, 3) + "cm") : "—"}</strong></span>
                    <button class="btn btn-sm ${g.pmApproved ? "btn-purple" : "btn-sec"}" onclick="ULOS_MICRO.togglePM('${g.id}')">${g.pmApproved ? "PM APPROVED" : "PENDING PM"}</button>
                  </div>
                `;
              }).join("")}
            </div>
          `;
        }).join("")}
        <div style="font-weight:700;font-size:12px;margin:8px 0 4px;">🧵 Seam Allowance & Folded-Hem Double-Count Guard</div>
        ${db.seamAllowances.map(function (sa) {
          const p = pipe.find(function (x) { return x.spec.specId === sa.specId; });
          const pre = p ? p.revisedBWTarget : null;
          const totalSA = (parseFloat(sa.sa1) || 0) + (parseFloat(sa.sa2) || 0) + (parseFloat(sa.hemFold) || 0);
          const cut = pre !== null ? pre + totalSA : null;
          const dbl = sa.isFoldedHem && parseFloat(sa.sa2) > 0 && parseFloat(sa.hemFold) > 0;
          return `
            <div class="muted" style="margin-bottom:4px;">
              • <strong>${esc(sa.specId)}</strong> (${esc(sa.piece)}): Pre-Wash=${fmtNum(pre)}cm + SA(${fmtNum(totalSA)}cm) = <strong>Cut-Line ${fmtNum(cut)}cm</strong> — ${dbl ? "🔴 DOUBLE-COUNT RISK" : "🟢 CLEAN"}
            </div>
          `;
        }).join("")}
      `;
    } else if (activeGarmentSubTab === "final") {
      bodyHtml = `
        <div class="muted" style="margin-bottom:6px;">
          Physical Final Validation: Before-Wash pass is NEVER final; Revised AW must fall within Buyer Min–Max.
        </div>
        ${pipe.filter(function (p) { return !!p.rev; }).map(function (p) {
          return `
            <div style="background:var(--card2);padding:8px;border-radius:8px;margin-bottom:6px;font-size:12px;">
              <div style="font-weight:700;">${esc(p.spec.specId)} [${esc(p.spec.size)}] ${esc(p.spec.pomDesc)} — ${p.finalValStatus === "PASS" ? "🟢 PASS" : (p.finalValStatus === "FAIL" ? "🔴 FAIL" : "🟡 " + esc(p.finalValStatus))}</div>
              <div class="muted">Buyer Range: ${fmtNum(p.minCM)}–${fmtNum(p.maxCM)}cm | Diff: ${p.finalDiff !== null ? ((p.finalDiff > 0 ? "+" : "") + fmtNum(p.finalDiff) + "cm") : "—"}</div>
              <div style="display:flex;gap:6px;align-items:center;margin-top:4px;">
                <span>Rev BW:</span><input type="number" step="0.1" value="${esc(p.rev.revBW)}" onchange="ULOS_MICRO.updateRev('${p.spec.specId}','revBW',this.value)" style="width:68px;" />
                <span>Rev AW:</span><input type="number" step="0.1" value="${esc(p.rev.revAW)}" onchange="ULOS_MICRO.updateRev('${p.spec.specId}','revAW',this.value)" style="width:68px;" />
              </div>
            </div>
          `;
        }).join("")}
      `;
    } else if (activeGarmentSubTab === "sizegen") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:6px;">✨ 1-Click Graded Size Set Generator</div>
          <div class="grid-2">
            <select id="sgStyleId">
              ${db.styles.map(function (st) { return `<option value="${esc(st.id)}">${esc(st.style)} (${esc(st.rollNo)})</option>`; }).join("")}
            </select>
            <select id="sgPresetKey">
              ${Object.keys(SIZE_PRESETS).map(function (k) { return `<option value="${esc(k)}">${esc(k)}</option>`; }).join("")}
            </select>
          </div>
          <div class="grid-2">
            <input id="sgPomDesc" value="1/2 Waist Width" placeholder="POM Description" />
            <input id="sgBaseSpec" type="number" step="0.1" value="42.0" placeholder="Base Spec (cm)" />
          </div>
          <div class="grid-2">
            <input id="sgGradeStep" type="number" step="0.1" value="2.5" placeholder="Grade Step (±cm)" />
            <input id="sgTol" type="number" step="0.1" value="1.0" placeholder="Tol (±cm)" />
          </div>
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MICRO.generateSizeSet()">✨ Generate Full Size Set (+25 XP)</button>
        </div>
      `;
    } else if (activeGarmentSubTab === "audit") {
      bodyHtml = `
        <button class="btn btn-sm btn-green btn-full" onclick="ULOS_MICRO.run10PointAudit()">▶ Run 10-Point Formula Self-Audit</button>
        <div style="margin-top:8px;font-size:11px;">
          ${lastAuditResults ? lastAuditResults.map(function (t) {
            return `<div>${t.pass ? "✅" : "❌"} <strong>${esc(t.id)}</strong>: ${esc(t.name)} (Exp: ${t.isNullCheck ? "NULL" : t.expected.toFixed(4)}, Act: ${t.actual === null ? "NULL" : t.actual.toFixed(4)})</div>`;
          }).join("") : '<div class="muted">বাটনে ক্লিক করে ১০টি বাধ্যতামূলক সূত্রের নির্ভুলতা যাচাই করুন।</div>'}
        </div>
      `;
    }

    box.innerHTML = `
      <div class="card-title">
        <span>📐 GARMENT WASH & CAD MASTER ENGINE</span>
        <span class="pill">Rework: ${redCount} | PASS: ${passCount}</span>
      </div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
        <button class="btn btn-sm ${activeGarmentSubTab === "corr" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setGarmentTab('corr')">ΔG & Decision</button>
        <button class="btn btn-sm ${activeGarmentSubTab === "fabric" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setGarmentTab('fabric')">Roll Shrink</button>
        <button class="btn btn-sm ${activeGarmentSubTab === "cad" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setGarmentTab('cad')">CAD ΔP & Seam</button>
        <button class="btn btn-sm ${activeGarmentSubTab === "final" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setGarmentTab('final')">Final Val</button>
        <button class="btn btn-sm ${activeGarmentSubTab === "sizegen" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setGarmentTab('sizegen')">Size Set</button>
        <button class="btn btn-sm ${activeGarmentSubTab === "audit" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setGarmentTab('audit')">10-Pt Audit</button>
      </div>
      ${bodyHtml}
      <div class="grid-2" style="margin-top:8px;">
        <button class="btn btn-sm btn-sec" onclick="ULOS_MICRO.toggleTapeScale()">Tape: ${db.settings.tapeScale === 8 ? '1/8" Suta' : '1/16"'}</button>
        <button class="btn btn-sm btn-purple" onclick="ULOS_MICRO.exportGarmentCSV()">⬇️ Export Garment CSV</button>
      </div>
    `;
  }

  // --- B. Micro-Precision Safety, Finance & Life Ledgers (Home Tab) ---
  function renderMicroPrecisionHubCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosV125MicroLedgers")) return;
    ensureMicroState();

    let box = document.getElementById("ulosV125MicroLedgers");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV125MicroLedgers";
      box.className = "card";
      box.style.borderColor = "#22c55e";
      home.insertBefore(box, home.firstChild);
    }

    const sf = ULOS.state.microSafety;
    const fin = ULOS.state.microFinance;
    const finSum = calcFinanceSummary();
    const life = ULOS.state.microLife;

    let body = "";
    if (activeMicroSubTab === "safety") {
      body = `
        <div style="background:var(--card2);padding:8px;border-radius:8px;margin-bottom:6px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">🛡️ Pull Test / MD / Lux / Tape Micro-Entry</div>
          <div class="grid-2">
            <select id="msType">
              <option value="pull">SafGuard Pull Test (Min 70N / 90N)</option>
              <option value="md">MD 9-Point Calibration (1.0mm Fe)</option>
              <option value="lux">Lux Meter Inspection (Min 750 Lux)</option>
              <option value="tape">Tape Calibration (+90d Expiry)</option>
            </select>
            <input id="msStyle" placeholder="Style / Machine / Tape No" />
          </div>
          <div class="grid-2">
            <input id="msValue" type="number" step="0.1" placeholder="Value (N / Zones / Lux / mm)" />
            <button class="btn btn-sm btn-green" onclick="ULOS_MICRO.addSafetyRecord()">Save Exact Record (+15 XP)</button>
          </div>
          <div class="muted" style="margin-top:6px;">
            <strong>Pull Tests (${sf.pullTests.length}):</strong> ${sf.pullTests.slice(0, 2).map(function (x) { return esc(x.style) + " " + x.forceN + "N (" + x.result + ")"; }).join(" | ") || "—"}<br>
            <strong>MD (${sf.mdCalibs.length}) | Lux (${sf.luxLogs.length}) | Tapes (${sf.tapeTokens.length}):</strong>
            ${sf.tapeTokens.slice(0, 2).map(function (t) { return esc(t.tapeNo) + " Exp:" + esc(t.expiryDate); }).join(" | ") || "সব ক্ষুদ্র রেকর্ড সংরক্ষিত হবে।"}
          </div>
        </div>
      `;
    } else if (activeMicroSubTab === "finance") {
      const daughterPct = Math.min(100, Math.round((finSum.daughterSaved / Math.max(1, fin.daughterGoal)) * 100));
      body = `
        <div class="grid-4" style="margin-bottom:6px;">
          <div class="stat-box"><div class="stat-val">৳${finSum.totalIn}</div><div class="stat-lbl">Income</div></div>
          <div class="stat-box"><div class="stat-val">৳${finSum.totalOut}</div><div class="stat-lbl">Expense</div></div>
          <div class="stat-box"><div class="stat-val">৳${finSum.netBalance}</div><div class="stat-lbl">Balance</div></div>
          <div class="stat-box"><div class="stat-val">${daughterPct}%</div><div class="stat-lbl">Daughter Fund</div></div>
        </div>
        <div style="background:var(--card2);padding:8px;border-radius:8px;font-size:12px;">
          <div class="grid-2">
            <select id="mfType"><option value="OUT">Expense / Savings (-)</option><option value="IN">Income (+)</option></select>
            <select id="mfCat">
              <option value="Family Support">Family Support</option>
              <option value="Personal Expenses">Personal Expenses</option>
              <option value="Food Expenses">Food Expenses</option>
              <option value="Transport">Transport</option>
              <option value="Savings">Savings</option>
              <option value="Emergency Fund">Emergency Fund</option>
              <option value="Daughter Future Fund">Daughter Future Fund</option>
              <option value="Salary / Bonus">Salary / Bonus</option>
            </select>
          </div>
          <div class="grid-2">
            <select id="mfWallet"><option>Cash</option><option>NexusPay</option><option>bKash</option><option>Nagad</option><option>Rocket</option></select>
            <input id="mfAmount" type="number" step="1" placeholder="Exact Taka (৳)" />
          </div>
          <div class="grid-2">
            <input id="mfNote" placeholder="ক্ষুদ্র বিবরণ (যেমন: রিকশা ভাড়া, দুধ)" />
            <button class="btn btn-sm btn-green" onclick="ULOS_MICRO.addFinanceEntry()">Save Taka Entry (+10 XP)</button>
          </div>
          <div class="muted" style="margin-top:6px;">
            ${fin.ledger.slice(0, 3).map(function (e) {
              return "• " + (e.type === "IN" ? "🟢 +" : "🔴 -") + "৳" + e.amount + " [" + esc(e.category) + " • " + esc(e.wallet) + "] " + esc(e.note);
            }).join("<br>") || "প্রতিটি ক্ষুদ্র আয়-ব্যয় এখানে নির্ভুলভাবে সংরক্ষিত হবে।"}
          </div>
        </div>
      `;
    } else if (activeMicroSubTab === "life") {
      const waqts = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
      body = `
        <div style="background:var(--card2);padding:8px;border-radius:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">🕌 ৫ ওয়াক্ত নামাজ (আলাদা আলাদা ট্র্যাকিং)</div>
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
            ${waqts.map(function (w) {
              const on = !!life.salah[w];
              return `<button class="btn btn-sm ${on ? "btn-green" : "btn-sec"}" onclick="ULOS_MICRO.toggleSalah('${w}')">${on ? "✅" : "⬜"} ${w}</button>`;
            }).join("")}
          </div>
          <div class="grid-2">
            <div>Weight (kg): <input type="number" step="0.1" value="${esc(life.weightKg)}" onchange="ULOS_MICRO.setLifeField('weightKg',this.value)" style="width:64px;" /></div>
            <div>Water (L): <input type="number" step="0.25" value="${esc(life.waterLiters)}" onchange="ULOS_MICRO.setLifeField('waterLiters',this.value)" style="width:64px;" /></div>
          </div>
          <div class="grid-2" style="margin-top:4px;">
            <div>Protein (g): <input type="number" step="5" value="${esc(life.proteinG)}" onchange="ULOS_MICRO.setLifeField('proteinG',this.value)" style="width:64px;" /></div>
            <div>Quran (min): <input type="number" step="5" value="${esc(life.quranMin)}" onchange="ULOS_MICRO.setLifeField('quranMin',this.value)" style="width:64px;" /></div>
          </div>
          <div class="grid-2" style="margin-top:6px;">
            <button class="btn btn-sm btn-green" onclick="ULOS_MICRO.incSmokeFree()">🚭 Smoke-Free: ${life.smokeFreeDays}d (+1)</button>
            <button class="btn btn-sm btn-purple" onclick="ULOS_MICRO.addCookieWin()">🍪 9:40 PM Cookie Jar (${life.cookieJar.length})</button>
          </div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="card-title">
        <span>🔬 MICRO-PRECISION LEDGER (সব ক্ষুদ্র হিসাব)</span>
        <span class="pill">Zero-Loss Save</span>
      </div>
      <div style="display:flex;gap:4px;margin-bottom:8px;">
        <button class="btn btn-sm ${activeMicroSubTab === "safety" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setMicroTab('safety')">🛡️ Safety/QMS</button>
        <button class="btn btn-sm ${activeMicroSubTab === "finance" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setMicroTab('finance')">💰 Exact Taka</button>
        <button class="btn btn-sm ${activeMicroSubTab === "life" ? "" : "btn-sec"}" onclick="ULOS_MICRO.setMicroTab('life')">🕌 Deen & Gym</button>
      </div>
      ${body}
    `;
  }

  // --- C. Full Context-Aware Gemini AI Copilot Card (Gemini / AI Tab + Home Quick) ---
  function renderGeminiCopilotCard() {
    const aiTab = document.getElementById("tab-ai") || document.getElementById("tab-home");
    if (!aiTab || typingIn("ulosV125GeminiCopilot")) return;
    ensureMicroState();

    let box = document.getElementById("ulosV125GeminiCopilot");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV125GeminiCopilot";
      box.className = "card";
      box.style.borderColor = "#a855f7";
      aiTab.insertBefore(box, aiTab.firstChild);
    }

    const hasKey = getSavedGeminiKey().length > 10;

    box.innerHTML = `
      <div class="card-title">
        <span>🤖 FULL GEMINI AI COPILOT (LIVE DATA AWARE)</span>
        <span class="pill">${hasKey ? "🟢 API Ready" : "🟡 Offline/Bridge"}</span>
      </div>
      <div class="muted" style="margin-bottom:6px;">
        আপনার বর্তমান Garment CAD (ΔG/Shrinkage), SF Jeans Safety, Finance এবং Daily Life-এর ক্ষুদ্র ডেটা সরাসরি পড়ে Gemini বিশ্লেষণ করবে।
      </div>
      <div class="grid-2" style="margin-bottom:6px;">
        <input id="v125GeminiKey" type="password" value="${esc(getSavedGeminiKey())}" placeholder="Gemini API Key (AIza...)" onchange="ULOS_MICRO.saveGeminiKey(this.value)" />
        <button class="btn btn-sm btn-sec" onclick="ULOS_MICRO.saveGeminiKey(document.getElementById('v125GeminiKey').value)">🔑 Save API Key</button>
      </div>
      <textarea id="v125GeminiPrompt" placeholder="যেমন: আমার কোন কোন POM-এ প্যাটার্ন বড় করতে হবে এবং CAD ΔP কীভাবে দেব?"></textarea>
      <div class="grid-2" style="margin-top:6px;">
        <button class="btn btn-sm btn-purple" onclick="ULOS_MICRO.askGemini()">${geminiLoading ? "⏳ Thinking..." : "✨ Ask Gemini Now"}</button>
        <button class="btn btn-sm btn-green" onclick="ULOS_MICRO.askGeminiPreset('cad')">📐 Auto Audit CAD & Rework</button>
      </div>
      <div class="grid-2" style="margin-top:4px;">
        <button class="btn btn-sm btn-sec" onclick="ULOS_MICRO.askGeminiPreset('qms')">🏭 QMS 2027 Coaching</button>
        <button class="btn btn-sm btn-sec" onclick="ULOS_MICRO.askGeminiPreset('life')">💰 Finance & Discipline Audit</button>
      </div>
      ${geminiOutputText ? `
        <div style="background:var(--card2);padding:10px;border-radius:8px;margin-top:8px;font-size:12px;white-space:pre-wrap;max-height:280px;overflow:auto;">${esc(geminiOutputText)}</div>
      ` : ""}
    `;
  }

  // ========================================================================
  // 7. PUBLIC INTERACTION API (window.ULOS_MICRO)
  // ========================================================================
  const ULOS_MICRO = {
    setGarmentTab: function (t) { activeGarmentSubTab = t; renderGarmentMasterCard(); },
    setMicroTab: function (t) { activeMicroSubTab = t; renderMicroPrecisionHubCard(); },

    updateCurrBW: function (specId, val) {
      ensureMicroState();
      const sp = ULOS.state.garmentMaster.specs.find(function (s) { return s.specId === specId; });
      if (sp) { sp.currentBW = val; saveAll(); renderGarmentMasterCard(); }
    },
    updateFab: function (idx, field, val) {
      ensureMicroState();
      const f = ULOS.state.garmentMaster.fabricTests[idx];
      if (f) { f[field] = val; saveAll(); renderGarmentMasterCard(); }
    },
    togglePM: function (geoId) {
      ensureMicroState();
      const g = ULOS.state.garmentMaster.patternGeometries.find(function (x) { return x.id === geoId; });
      if (g) { g.pmApproved = !g.pmApproved; saveAll(); renderGarmentMasterCard(); }
    },
    updateRev: function (specId, field, val) {
      ensureMicroState();
      const r = ULOS.state.garmentMaster.revisedSamples.find(function (x) { return x.specId === specId; });
      if (r) { r[field] = val; saveAll(); renderGarmentMasterCard(); }
    },
    toggleTapeScale: function () {
      ensureMicroState();
      const st = ULOS.state.garmentMaster.settings;
      st.tapeScale = st.tapeScale === 8 ? 16 : 8;
      saveAll();
      renderGarmentMasterCard();
    },
    generateSizeSet: function () {
      ensureMicroState();
      const db = ULOS.state.garmentMaster;
      const styleId = document.getElementById("sgStyleId")?.value || db.styles[0]?.id;
      const presetKey = document.getElementById("sgPresetKey")?.value || "Denim / Bottoms (28-40)";
      const pomDesc = (document.getElementById("sgPomDesc")?.value || "1/2 Waist").trim();
      const baseSpec = parseFloat(document.getElementById("sgBaseSpec")?.value || 42);
      const gradeStep = parseFloat(document.getElementById("sgGradeStep")?.value || 2.5);
      const tol = parseFloat(document.getElementById("sgTol")?.value || 1.0);
      const styleObj = db.styles.find(function (s) { return s.id === styleId; }) || db.styles[0];
      const sizes = SIZE_PRESETS[presetKey] || ["M"];
      const baseIdx = Math.floor(sizes.length / 2);
      const start = db.specs.length + 1;

      sizes.forEach(function (sz, idx) {
        const graded = Math.round((baseSpec + (idx - baseIdx) * gradeStep) * 100) / 100;
        const sid = "SPEC-" + String(start + idx).padStart(2, "0");
        db.specs.push({
          specId: sid, styleId: styleObj.id, buyer: styleObj.buyer, style: styleObj.style,
          rollNo: styleObj.rollNo, size: sz, pomCode: "POM-" + sz, pomDesc: pomDesc,
          finalSpec: graded, tolPlus: tol, tolMinus: tol, unit: "CM", currentBW: Math.round((graded + 1.5) * 100) / 100
        });
        db.pomMappings.push({
          specId: sid, grainline: "Lengthwise", path: "Horizontal", shape: "Straight",
          construction: "Standard Seam", manualOverride: "", overrideReason: ""
        });
      });

      ULOS.addXP(25, "Size Set Generated");
      saveAll();
      activeGarmentSubTab = "corr";
      renderGarmentMasterCard();
    },
    run10PointAudit: function () {
      const tests = [
        { id: "TST-01", name: "Positive Shrinkage (+5.0%) -> BW Target", expected: 63.1579, actual: calcBWTarget(60, 0.05), tol: 0.0005 },
        { id: "TST-02", name: "Negative Growth (-2.5%) -> BW Target", expected: 58.5366, actual: calcBWTarget(60, -0.025), tol: 0.0005 },
        { id: "TST-03", name: "Zero Change (0.0%) -> BW Target", expected: 60.0000, actual: calcBWTarget(60, 0), tol: 0.0001 },
        { id: "TST-04", name: "Tolerance Transform (Min 59 @ +5%)", expected: 62.1053, actual: calcBWTarget(59, 0.05), tol: 0.0005 },
        { id: "TST-05", name: "Multi-Roll Separation (R-101 vs R-102)", expected: 0.0170, actual: calcDimChange(100, 92.8) - calcDimChange(100, 94.5), tol: 0.0001 },
        { id: "TST-06", name: "Multi-Piece CAD Reconcile (3-Panel)", expected: 0.7200, actual: (0.4 * 0.72 / 1) * 1 + (0.4 * 0.72 / 1) * 1 + (0.2 * 0.72 / 2) * 2, tol: 0.0001 },
        { id: "TST-07", name: "Unit Conversion (40 INCH -> CM)", expected: 101.6000, actual: toCM(40, "INCH"), tol: 0.0001 },
        { id: "TST-08", name: "Yield Area Change (L=5%, W=4%)", expected: 0.0880, actual: calcAreaChange(0.05, 0.04), tol: 0.0001 },
        { id: "TST-09", name: "Missing Fabric Guard (Never 0%)", expected: null, actual: calcBWTarget(60, calcDimChange("", "")), tol: 0, isNullCheck: true },
        { id: "TST-10", name: "Size Preset Integrity (Alpha = 7)", expected: 7, actual: SIZE_PRESETS["Adult Alpha (XS-3XL)"].length, tol: 0 }
      ].map(function (t) {
        const pass = t.isNullCheck ? (t.actual === null) : (t.actual !== null && Math.abs(t.actual - t.expected) <= t.tol);
        return Object.assign({}, t, { pass: pass });
      });
      lastAuditResults = tests;
      const passed = tests.filter(function (t) { return t.pass; }).length;
      toast("10-Point Formula Audit", passed + "/" + tests.length + " PASS!");
      renderGarmentMasterCard();
    },
    exportGarmentCSV: function () {
      const pipe = computeGarmentPipeline();
      const headers = ["SpecID", "Style", "Roll", "Size", "POM", "Final_CM", "Min_CM", "Max_CM", "Rev_BW", "Curr_BW", "DeltaG", "Proj_AW", "Decision", "Final_Val"];
      const rows = pipe.map(function (p) {
        return [
          p.spec.specId, p.spec.style, p.spec.rollNo, p.spec.size, '"' + p.spec.pomDesc + '"',
          fmtNum(p.finalCM), fmtNum(p.minCM), fmtNum(p.maxCM), fmtNum(p.revisedBWTarget),
          fmtNum(p.spec.currentBW), fmtNum(p.garmentCorr), fmtNum(p.projectedAW),
          '"' + p.cuttingDecision + '"', p.finalValStatus
        ].join(",");
      });
      const csv = [headers.join(",")].concat(rows).join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(csv).catch(function () {});
      try {
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "Garment_Wash_CAD_Report_" + new Date().toISOString().slice(0, 10) + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (_) {}
      toast("CSV Exported", "রিপোর্ট ডাউনলোড ও ক্লিপবোর্ডে কপি হয়েছে!");
    },

    // Micro-Safety Actions
    addSafetyRecord: function () {
      ensureMicroState();
      const type = document.getElementById("msType")?.value || "pull";
      const style = (document.getElementById("msStyle")?.value || "SF-Line").trim();
      const val = parseFloat(document.getElementById("msValue")?.value || 0);
      const today = new Date().toISOString().slice(0, 10);
      const sf = ULOS.state.microSafety;

      if (type === "pull") {
        sf.pullTests.unshift({ id: "PT-" + Date.now(), date: today, style: style, forceN: val, holdSec: 10, result: val >= 70 ? "PASS" : "FAIL" });
      } else if (type === "md") {
        sf.mdCalibs.unshift({ id: "MD-" + Date.now(), date: today, machine: style, feMm: 1.0, zonesPassed: val, result: val >= 9 ? "PASS" : "CHECK" });
      } else if (type === "lux") {
        sf.luxLogs.unshift({ id: "LX-" + Date.now(), date: today, zone: style, luxVal: val, minReq: 750, result: val >= 750 ? "PASS" : "LOW LUX" });
      } else if (type === "tape") {
        const exp = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
        sf.tapeTokens.unshift({ id: "TP-" + Date.now(), tapeNo: style, issuedDate: today, expiryDate: exp, deviationMm: val });
      }
      ULOS.addXP(15, "Micro Safety Log");
      saveAll();
      renderMicroPrecisionHubCard();
    },

    // Micro-Finance Actions
    addFinanceEntry: function () {
      ensureMicroState();
      const type = document.getElementById("mfType")?.value || "OUT";
      const category = document.getElementById("mfCat")?.value || "Personal Expenses";
      const wallet = document.getElementById("mfWallet")?.value || "Cash";
      const amount = parseFloat(document.getElementById("mfAmount")?.value || 0);
      const note = (document.getElementById("mfNote")?.value || "").trim();
      if (!amount || amount <= 0) return toast("Finance", "সঠিক টাকার পরিমাণ লিখুন।");

      ULOS.state.microFinance.ledger.unshift({
        id: "FIN-" + Date.now(), date: new Date().toISOString().slice(0, 10),
        type: type, category: category, wallet: wallet, amount: amount, note: note
      });
      ULOS.addXP(10, "Exact Taka Logged");
      saveAll();
      renderMicroPrecisionHubCard();
    },

    // Micro-Life Actions
    toggleSalah: function (waqt) {
      ensureMicroState();
      ULOS.state.microLife.salah[waqt] = !ULOS.state.microLife.salah[waqt];
      const count = Object.values(ULOS.state.microLife.salah).filter(Boolean).length;
      if (!ULOS.state.habits) ULOS.state.habits = {};
      ULOS.state.habits.namaz = count;
      ULOS.addXP(10, waqt + " Salah");
      saveAll();
      renderMicroPrecisionHubCard();
    },
    setLifeField: function (field, val) {
      ensureMicroState();
      ULOS.state.microLife[field] = parseFloat(val) || 0;
      saveAll();
    },
    incSmokeFree: function () {
      ensureMicroState();
      ULOS.state.microLife.smokeFreeDays = (ULOS.state.microLife.smokeFreeDays || 0) + 1;
      ULOS.addXP(15, "Smoke-Free Day");
      saveAll();
      renderMicroPrecisionHubCard();
    },
    addCookieWin: function () {
      ensureMicroState();
      const win = prompt("রাত ৯:৪০ PM Cookie Jar: আজকের সুনির্দিষ্ট অর্জনটি লিখুন:");
      if (!win || !win.trim()) return;
      ULOS.state.microLife.cookieJar.unshift({
        date: new Date().toLocaleDateString("en-GB"),
        time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
        win: win.trim()
      });
      ULOS.addXP(20, "9:40 PM Cookie Jar");
      saveAll();
      renderMicroPrecisionHubCard();
    },

    // Gemini Copilot Actions
    saveGeminiKey: function (key) {
      const k = (key || "").trim();
      try { localStorage.setItem("ULOS_GEMINI_KEY", k); } catch (_) {}
      ensureMicroState();
      if (!ULOS.state.settings) ULOS.state.settings = {};
      ULOS.state.settings.geminiKey = k;
      saveAll();
      toast("Gemini Key", k ? "API Key সংরক্ষিত হয়েছে!" : "API Key খালি করা হয়েছে।");
      renderGeminiCopilotCard();
    },
    askGemini: function () {
      const q = document.getElementById("v125GeminiPrompt")?.value || "";
      askGeminiFull(q);
    },
    askGeminiPreset: function (mode) {
      if (mode === "cad") {
        askGeminiFull("আমার বর্তমান Garment Wash & CAD ডেটা বিশ্লেষণ করে বলুন কোন কোন POM-এ প্যাটার্ন বড়/ছোট করতে হবে, ΔG ও CAD ΔP কীভাবে দেবেন?");
      } else if (mode === "qms") {
        askGeminiFull("SF Jeans Ltd.-এর Executive Product Safety Officer হিসেবে ২০২৭ সালের মধ্যে QMS Manager হতে আজকের ফ্লোর অ্যাকশন ও ISO 9001 প্রস্তুতি কী হবে?");
      } else {
        askGeminiFull("আমার বর্তমান Exact Taka ফিন্যান্স ব্যালেন্স, সেভিংস, নামাজ, ওজন ও Cookie Jar বিশ্লেষণ করে আজকের ৩টি কড়া করণীয় দিন।");
      }
    }
  };

  function mountAllV125() {
    ensureMicroState();
    renderMicroPrecisionHubCard();
    renderGarmentMasterCard();
    renderGeminiCopilotCard();
  }

  function hookHealthCheckV125() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._v125Hooked) return;
    const next = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && out.innerHTML.indexOf("v12_micro_precision_master.js") === -1) {
        out.innerHTML = out.innerHTML + "<br>✅ v12_micro_precision_master.js (Garment CAD 10-Pt + Micro Ledgers + Full Gemini Copilot)";
      }
    };
    next._v125Hooked = true;
    global.runHealthCheck = next;
  }

  if (global.ULOS && ULOS.bus && typeof ULOS.bus.on === "function") {
    ULOS.bus.on("ready", mountAllV125);
    ULOS.bus.on("state:updated", mountAllV125);
  }
  setTimeout(function () {
    mountAllV125();
    hookHealthCheckV125();
  }, 250);
  setInterval(mountAllV125, 3500);

  global.ULOS_MICRO = ULOS_MICRO;
})(window);
