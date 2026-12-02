/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT PRO SUITE LOADER
   File: app/src/main/assets/v11_pro_suite_boot.js
   Automatically loads v11_pro_suite.js & updates runHealthCheck
   ========================================================================== */
(function (global) {
  "use strict";

  function loadProSuite() {
    if (document.querySelector('script[src="v11_pro_suite.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_pro_suite.js";
    sc.async = false;
    sc.onload = function () {
      patchHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function patchHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._proSuitePatched) return;

    const nextFn = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_pro_suite.js")) {
        const status = `${window.ULOS_PRO_SUITE ? "✅" : "❌"} v11_pro_suite.js (8D CAPA + Tape Alert + Deen Index + CSV)`;
        out.innerHTML = out.innerHTML + "<br>" + status;
      }
    };
    nextFn._proSuitePatched = true;
    global.runHealthCheck = nextFn;
  }

  setTimeout(function () {
    loadProSuite();
    patchHealthCheck();
  }, 300);
})(window);
