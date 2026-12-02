/* ==========================================================================
   ULTIMATE LIFE OS V13.0 — UNIFIED MASTER BOOT LOADER
   File: app/src/main/assets/v13_ultimate_master_boot.js
   Safe single-point dynamic loader into Android WebView DOM
   ========================================================================== */
(function (global) {
  "use strict";

  function loadV13Master() {
    if (document.querySelector('script[src="v13_ultimate_master_engine.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v13_ultimate_master_engine.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadV13Master, 150);
})(window);
