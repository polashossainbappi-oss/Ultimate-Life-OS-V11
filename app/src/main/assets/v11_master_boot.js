/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — MASTER BUNDLE BOOT LOADER
   File: app/src/main/assets/v11_master_boot.js
   Ensures v11_master_bundle.js is safely loaded into WebView DOM
   ========================================================================== */
(function (global) {
  "use strict";

  function injectMaster() {
    if (document.querySelector('script[src="v11_master_bundle.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_master_bundle.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  setTimeout(injectMaster, 200);
})(window);
