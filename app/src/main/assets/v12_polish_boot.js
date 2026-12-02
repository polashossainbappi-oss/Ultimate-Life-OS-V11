/* ==========================================================================
   ULTIMATE LIFE OS V12.0 POLISH — ZERO-EDIT LOADER
   File: app/src/main/assets/v12_polish_boot.js
   ========================================================================== */
(function (global) {
  "use strict";

  function loadPolish() {
    if (document.querySelector('script[src="v12_polish_core.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v12_polish_core.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && global.ULOS.bus && typeof global.ULOS.bus.emit === "function") {
        global.ULOS.bus.emit("state:updated", global.ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadPolish, 300);
})(window);
