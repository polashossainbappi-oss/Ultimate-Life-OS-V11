/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR LEARNING ZONE & AURA
   File: app/src/main/assets/v11_learning_aura_boot.js
   Loads v11_learning_aura.js & hooks runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadLearningAura() {
    if (document.querySelector('script[src="v11_learning_aura.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_learning_aura.js";
    sc.async = false;
    sc.onload = function () {
      hookAuraHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookAuraHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._auraHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_learning_aura.js")) {
        const line = `${window.ULOS_AURA ? "✅" : "❌"} v11_learning_aura.js (5 Core Books + Built-in Gemini + Solo Aura Rank)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._auraHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadLearningAura();
    hookAuraHealthCheck();
  }, 750);
})(window);
