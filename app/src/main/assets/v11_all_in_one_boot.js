/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ALL-IN-ONE ZERO-EDIT LOADER & HEALTH REPORTER
   File: app/src/main/assets/v11_all_in_one_boot.js
   Loads standalone .js modules without editing legacy files & updates Health Check
   ========================================================================== */
(function (global) {
  "use strict";

  const STANDALONE_SCRIPTS = [
    "v11_pro.js",
    "v11_complete.js",
    "v11_auto_tasks.js",
    "v11_master_final.js",
    "v11_step3_guide.js",
    "v11_pro_suite.js",
    "v11_gemini_google_tasks.js",
    "v11_alarm_engine.js",
    "v11_pro_advance.js",
    "v11_lifelines.js",
    "v11_mega_suite.js",
    "v11_max_impact.js",
    "v11_special_ops.js",
    "v11_qms_master_pro.js",
    "v11_high_demand_pro.js",
    "v11_learning_aura.js",
    "v11_self_eval.js",
    "v11_gmail_drive_sync.js",
    "v11_diag_heal.js",
    "v11_logo_badge_boot.js"
  ];

  const MODULE_CHECKS = [
    { key: "ULOS_V11", name: "v11_pro.js" },
    { key: "ULOS_COMP", name: "v11_complete.js" },
    { key: "ULOS_AUTO_TASK", name: "v11_auto_tasks.js" },
    { key: "ULOS_MASTER", name: "v11_master_final.js" },
    { key: "ULOS_STEP3", name: "v11_step3_guide.js" },
    { key: "ULOS_PRO_SUITE", name: "v11_pro_suite.js" },
    { key: "ULOS_GGT", name: "v11_gemini_google_tasks.js" },
    { key: "ULOS_ALARM", name: "v11_alarm_engine.js" },
    { key: "ULOS_ADV", name: "v11_pro_advance.js" },
    { key: "ULOS_LIFE", name: "v11_lifelines.js" },
    { key: "ULOS_MEGA", name: "v11_mega_suite.js" },
    { key: "ULOS_MAX", name: "v11_max_impact.js" },
    { key: "ULOS_SPEC", name: "v11_special_ops.js" },
    { key: "ULOS_QMS_PRO", name: "v11_qms_master_pro.js" },
    { key: "ULOS_HIGH", name: "v11_high_demand_pro.js" },
    { key: "ULOS_AURA", name: "v11_learning_aura.js" },
    { key: "ULOS_EVAL", name: "v11_self_eval.js" },
    { key: "ULOS_GDSYNC", name: "v11_gmail_drive_sync.js" },
    { key: "ULOS_DIAG", name: "v11_diag_heal.js" }
  ];

  function loadScriptsSequentially(list, idx) {
    if (!Array.isArray(list) || idx >= list.length) {
      if (global.ULOS && ULOS.bus) {
        try { ULOS.bus.emit("state:updated", ULOS.state); } catch (_) {}
      }
      return;
    }
    const file = list[idx];
    if (document.querySelector(`script[src="${file}"]`)) {
      return loadScriptsSequentially(list, idx + 1);
    }
    const sc = document.createElement("script");
    sc.src = file;
    sc.async = false;
    sc.onload = function () { loadScriptsSequentially(list, idx + 1); };
    sc.onerror = function () { loadScriptsSequentially(list, idx + 1); };
    document.body.appendChild(sc);
  }

  function wrapHealthCheck() {
    const orig = global.runHealthCheck;
    if (typeof orig !== "function" || orig._allInOneWrapped) return;

    const next = function () {
      orig();
      const out = document.getElementById("healthOut");
      if (!out) return;
      const lines = MODULE_CHECKS.map(m => `${global[m.key] ? "✅" : "⚠️"} ${m.name}`);
      out.innerHTML = out.innerHTML + "<br>" + lines.join("<br>");
    };
    next._allInOneWrapped = true;
    global.runHealthCheck = next;
  }

  setTimeout(function () {
    wrapHealthCheck();
    loadScriptsSequentially(STANDALONE_SCRIPTS, 0);
  }, 250);
})(window);
