/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR LIFELINES MODULE
   File: app/src/main/assets/v11_lifelines_boot.js
   Loads v11_lifelines.js & updates runHealthCheck without editing old files
   ========================================================================== */
(function (global) {
  "use strict";

  function loadLifelinesModule() {
    if (document.querySelector('script[src="v11_lifelines.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_lifelines.js";
    sc.async = false;
    sc.onload = function () {
      hookLifelinesHealth();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookLifelinesHealth() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._lifelinesHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_lifelines.js")) {
        const line = `${window.ULOS_LIFE ? "✅" : "❌"} v11_lifelines.js (Gym/Reading/Family + Pinch/Sharp + QMS 2027)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._lifelinesHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadLifelinesModule();
    hookLifelinesHealth();
  }, 450);
})(window);
