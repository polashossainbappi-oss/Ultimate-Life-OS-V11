/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR SPECIAL OPS MODULE
   File: app/src/main/assets/v11_special_ops_boot.js
   Loads v11_special_ops.js & extends runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadSpecialOps() {
    if (document.querySelector('script[src="v11_special_ops.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_special_ops.js";
    sc.async = false;
    sc.onload = function () {
      hookSpecialHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookSpecialHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._specHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_special_ops.js")) {
        const line = `${window.ULOS_SPEC ? "✅" : "❌"} v11_special_ops.js (Trim/Heat Seal + QMS Career Prep + BD Wallet + Milestones)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._specHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadSpecialOps();
    hookSpecialHealthCheck();
  }, 600);
})(window);
