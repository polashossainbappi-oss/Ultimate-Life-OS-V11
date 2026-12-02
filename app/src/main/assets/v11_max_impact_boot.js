/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR MAXIMUM IMPACT MODULE
   File: app/src/main/assets/v11_max_impact_boot.js
   Loads v11_max_impact.js & extends runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadMaxImpact() {
    if (document.querySelector('script[src="v11_max_impact.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_max_impact.js";
    sc.async = false;
    sc.onload = function () {
      hookMaxHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookMaxHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._maxHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_max_impact.js")) {
        const line = `${window.ULOS_MAX ? "✅" : "❌"} v11_max_impact.js (Shift/Friday Balance + Visual Bars + 30-Day Trash)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._maxHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadMaxImpact();
    hookMaxHealthCheck();
  }, 550);
})(window);
