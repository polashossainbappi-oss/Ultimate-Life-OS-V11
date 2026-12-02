/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR SELF-EVALUATION ENGINE
   File: app/src/main/assets/v11_self_eval_boot.js
   Loads v11_self_eval.js & hooks runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadSelfEval() {
    if (document.querySelector('script[src="v11_self_eval.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_self_eval.js";
    sc.async = false;
    sc.onload = function () {
      hookEvalHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookEvalHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._evalHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_self_eval.js")) {
        const line = `${window.ULOS_EVAL ? "✅" : "❌"} v11_self_eval.js (Self-Evaluation & Alignment Engine)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._evalHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadSelfEval();
    hookEvalHealthCheck();
  }, 350);
})(window);
