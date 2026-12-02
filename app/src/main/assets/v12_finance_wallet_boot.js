/* ==========================================================================
   ULTIMATE LIFE OS V12.6 — FINANCE & WALLET PRO BOOT LOADER
   File: app/src/main/assets/v12_finance_wallet_boot.js
   ========================================================================== */
(function (global) {
  "use strict";

  function loadFinPro() {
    if (document.querySelector('script[src="v12_finance_wallet_pro.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v12_finance_wallet_pro.js";
    sc.async = false;
    sc.onload = function () {
      if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
        ULOS.bus.emit("state:updated", ULOS.state);
      }
    };
    document.body.appendChild(sc);
  }

  setTimeout(loadFinPro, 200);
})(window);
