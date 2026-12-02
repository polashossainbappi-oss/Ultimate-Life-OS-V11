/* ==========================================================================
   ULTIMATE LIFE OS V12.9 — QMS & SAFETY PRO BOOT LOADER
   File: app/src/main/assets/v12_qms_engine_boot.js
   ========================================================================== */
(function (global) {
  "use strict";

  function loadQmsEnginePro() {
    if (document.querySelector('script[src="v12_qms_engine_pro.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v12_qms_engine_pro.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadQmsEnginePro, 260);
})(window);
