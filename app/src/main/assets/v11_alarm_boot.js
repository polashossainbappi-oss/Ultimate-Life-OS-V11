/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR ALARM ENGINE
   File: app/src/main/assets/v11_alarm_boot.js
   Dynamically loads v11_alarm_engine.js & hooks Health Check
   ========================================================================== */
(function (global) {
  "use strict";

  function attachAlarmEngine() {
    if (document.querySelector('script[src="v11_alarm_engine.js"]')) return;
    const tag = document.createElement("script");
    tag.src = "v11_alarm_engine.js";
    tag.async = false;
    tag.onload = function () {
      hookHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(tag);
  }

  function hookHealthCheck() {
    const baseFn = global.runHealthCheck;
    if (typeof baseFn !== "function" || baseFn._alarmHooked) return;

    const wrapped = function () {
      baseFn();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_alarm_engine.js")) {
        const line = `${window.ULOS_ALARM ? "✅" : "❌"} v11_alarm_engine.js (Automatic Task Alarm & Reminder)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._alarmHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    attachAlarmEngine();
    hookHealthCheck();
  }, 300);
})(window);
