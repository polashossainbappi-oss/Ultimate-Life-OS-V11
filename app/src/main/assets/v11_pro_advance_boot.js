/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR PRO ADVANCE MODULE
   File: app/src/main/assets/v11_pro_advance_boot.js
   Loads v11_pro_advance.js & extends runHealthCheck without editing old files
   ========================================================================== */
(function (global) {
  "use strict";

  function loadProAdvance() {
    if (document.querySelector('script[src="v11_pro_advance.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_pro_advance.js";
    sc.async = false;
    sc.onload = function () {
      extendHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function extendHealthCheck() {
    const base = global.runHealthCheck;
    if (typeof base !== "function" || base._advExtended) return;

    const wrapped = function () {
      base();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_pro_advance.js")) {
        const line = `${window.ULOS_ADV ? "✅" : "❌"} v11_pro_advance.js (CPSIA/REACH/EN14682 + 48h Vault + Monthly Score)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._advExtended = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadProAdvance();
    extendHealthCheck();
  }, 400);
})(window);
