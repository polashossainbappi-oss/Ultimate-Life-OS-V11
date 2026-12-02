/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR DIAGNOSTIC & AUTO-FIX
   File: app/src/main/assets/v11_diag_heal_boot.js
   Loads v11_diag_heal.js & hooks runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadDiagHeal() {
    if (document.querySelector('script[src="v11_diag_heal.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_diag_heal.js";
    sc.async = false;
    sc.onload = function () {
      hookDiagHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookDiagHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._diagHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_diag_heal.js")) {
        const line = `${window.ULOS_DIAG ? "✅" : "❌"} v11_diag_heal.js (System Audit + Crash Guard + One-Touch Fix)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._diagHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadDiagHeal();
    hookDiagHealthCheck();
  }, 200);
})(window);
