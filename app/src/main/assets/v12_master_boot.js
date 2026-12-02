/* ==========================================================================
   ULTIMATE LIFE OS V12.0 — MASTER CONSOLIDATED BOOT LOADER
   File: app/src/main/assets/v12_master_boot.js
   Safe dynamic injector for v12_master_consolidated.js
   ========================================================================== */
(function (global) {
  "use strict";

  function loadV12() {
    if (document.querySelector('script[src="v12_master_consolidated.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v12_master_consolidated.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadV12, 200);
})(window);
