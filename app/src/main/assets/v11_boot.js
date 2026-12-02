/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT AUTO LOADER & HEALTH HOOK (v11_boot.js)
   Dynamically loads v11_master_final.js & enhances Health Check without editing old files
   ========================================================================== */
(function (global) {
  "use strict";

  function injectMasterScript() {
    if (document.querySelector('script[src="v11_master_final.js"]')) return;
    const s = document.createElement("script");
    s.src = "v11_master_final.js";
    s.async = false;
    s.onload = () => {
      enhanceHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(s);
  }

  function enhanceHealthCheck() {
    const orig = global.runHealthCheck;
    if (typeof orig !== "function" || orig._v11Wrapped) return;
    const wrapped = function () {
      orig();
      const out = document.getElementById("healthOut");
      if (out) {
        const extra = [
          `${window.ULOS_V11 ? "✅" : "❌"} v11_pro.js (5-Waqt + CAD Shrinkage + Tape + JSON)`,
          `${window.ULOS_COMP ? "✅" : "❌"} v11_complete.js (Gemini Presets + ΔG + 5S + Cookie Jar)`,
          `${window.ULOS_AUTO_TASK ? "✅" : "❌"} v11_auto_tasks.js (Daily Auto Fill Tasks)`,
          `${window.ULOS_MASTER ? "✅" : "❌"} v11_master_final.js (ISO/QMS Quiz + AQL + Pull Log)`
        ].join("<br>");
        out.innerHTML = out.innerHTML + "<br>" + extra;
      }
    };
    wrapped._v11Wrapped = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(() => {
    injectMasterScript();
    enhanceHealthCheck();
  }, 200);
})(window);
