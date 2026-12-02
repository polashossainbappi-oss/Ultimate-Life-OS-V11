/* ==========================================================================
   ULTIMATE LIFE OS V12.5 — ZERO-EDIT BOOT LOADER
   File: app/src/main/assets/v12_micro_precision_boot.js
   ========================================================================== */
(function (global) {
  "use strict";

  function loadMicroMaster() {
    if (document.querySelector('script[src="v12_micro_precision_master.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v12_micro_precision_master.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadMicroMaster, 180);
})(window);
