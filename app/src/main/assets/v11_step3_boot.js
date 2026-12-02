/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — STEP 3 ZERO-EDIT AUTO LOADER
   File: app/src/main/assets/v11_step3_boot.js
   Loads v11_step3_guide.js & updates runHealthCheck without editing old files
   ========================================================================== */
(function (global) {
  "use strict";

  function loadStep3Module() {
    if (document.querySelector('script[src="v11_step3_guide.js"]')) return;
    const tag = document.createElement("script");
    tag.src = "v11_step3_guide.js";
    tag.async = false;
    tag.onload = function () {
      hookHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(tag);
  }

  function hookHealthCheck() {
    const baseFn = global.runHealthCheck;
    if (typeof baseFn !== "function" || baseFn._step3Hooked) return;

    const enhanced = function () {
      baseFn();
      const out = document.getElementById("healthOut");
      if (out) {
        const line = `${window.ULOS_STEP3 ? "✅" : "❌"} v11_step3_guide.js (Step 3 Guidelines + CAD ΔG Verdict)`;
        if (!out.innerHTML.includes("v11_step3_guide.js")) {
          out.innerHTML = out.innerHTML + "<br>" + line;
        }
      }
    };
    enhanced._step3Hooked = true;
    global.runHealthCheck = enhanced;
  }

  setTimeout(function () {
    loadStep3Module();
    hookHealthCheck();
  }, 250);
})(window);
