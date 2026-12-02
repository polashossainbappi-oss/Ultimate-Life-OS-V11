/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR GOOGLE, GEMINI & AUTO-TASKS
   File: app/src/main/assets/v11_gemini_google_boot.js
   Loads v11_gemini_google_tasks.js & extends runHealthCheck without old edits
   ========================================================================== */
(function (global) {
  "use strict";

  function attachGgtModule() {
    if (document.querySelector('script[src="v11_gemini_google_tasks.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_gemini_google_tasks.js";
    sc.async = false;
    sc.onload = function () {
      extendHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function extendHealthCheck() {
    const base = global.runHealthCheck;
    if (typeof base !== "function" || base._ggtExtended) return;

    const wrapped = function () {
      base();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_gemini_google_tasks.js")) {
        const line = `${window.ULOS_GGT ? "✅" : "❌"} v11_gemini_google_tasks.js (Google Hub + Direct Gemini + Auto Tasks)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._ggtExtended = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    attachGgtModule();
    extendHealthCheck();
  }, 350);
})(window);
