/* ==========================================================================
   ULTIMATE LIFE OS V12.8 — ISLAMIC LIFE PRO BOOT LOADER
   File: app/src/main/assets/v12_islamic_pro_boot.js
   ========================================================================== */
(function (global) {
  "use strict";

  function loadIslamicPro() {
    if (document.querySelector('script[src="v12_islamic_pro_engine.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v12_islamic_pro_engine.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadIslamicPro, 240);
})(window);
