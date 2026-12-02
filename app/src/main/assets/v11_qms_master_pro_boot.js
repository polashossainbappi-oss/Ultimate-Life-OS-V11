/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR QMS MASTER PRO
   File: app/src/main/assets/v11_qms_master_pro_boot.js
   Loads v11_qms_master_pro.js & extends runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadQmsMasterPro() {
    if (document.querySelector('script[src="v11_qms_master_pro.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_qms_master_pro.js";
    sc.async = false;
    sc.onload = function () {
      hookQmsProHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookQmsProHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._qmsProHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_qms_master_pro.js")) {
        const line = `${window.ULOS_QMS_PRO ? "✅" : "❌"} v11_qms_master_pro.js (ISO Audit + Pull/Lux + 9:40 PM Shutdown)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._qmsProHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadQmsMasterPro();
    hookQmsProHealthCheck();
  }, 650);
})(window);
