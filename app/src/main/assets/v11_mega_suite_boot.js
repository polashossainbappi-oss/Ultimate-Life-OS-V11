/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR MEGA SUITE
   File: app/src/main/assets/v11_mega_suite_boot.js
   Loads v11_mega_suite.js & hooks runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadMegaSuite() {
    if (document.querySelector('script[src="v11_mega_suite.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_mega_suite.js";
    sc.async = false;
    sc.onload = function () {
      hookMegaHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookMegaHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._megaHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_mega_suite.js")) {
        const line = `${window.ULOS_MEGA ? "✅" : "❌"} v11_mega_suite.js (QMS Quiz/Notes + Career + Finance + Fitness + Family + Mindset + EN/BN)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._megaHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadMegaSuite();
    hookMegaHealthCheck();
  }, 500);
})(window);
