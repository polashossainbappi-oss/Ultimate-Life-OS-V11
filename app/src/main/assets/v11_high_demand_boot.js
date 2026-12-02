/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR HIGH-DEMAND MODULE
   File: app/src/main/assets/v11_high_demand_boot.js
   Loads v11_high_demand_pro.js & hooks runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadHighDemandModule() {
    if (document.querySelector('script[src="v11_high_demand_pro.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_high_demand_pro.js";
    sc.async = false;
    sc.onload = function () {
      hookHighHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookHighHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._highHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_high_demand_pro.js")) {
        const line = `${window.ULOS_HIGH ? "✅" : "❌"} v11_high_demand_pro.js (CAD ΔG Verdict + QMS Drill + Accountability Index)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._highHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadHighDemandModule();
    hookHighHealthCheck();
  }, 700);
})(window);
