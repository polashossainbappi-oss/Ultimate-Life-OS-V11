/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOADER FOR GMAIL & GOOGLE DRIVE SYNC
   File: app/src/main/assets/v11_gmail_drive_boot.js
   Loads v11_gmail_drive_sync.js & hooks runHealthCheck without old file edits
   ========================================================================== */
(function (global) {
  "use strict";

  function loadGmailDriveSync() {
    if (document.querySelector('script[src="v11_gmail_drive_sync.js"]')) return;
    const sc = document.createElement("script");
    sc.src = "v11_gmail_drive_sync.js";
    sc.async = false;
    sc.onload = function () {
      hookGdsHealthCheck();
      if (global.ULOS && ULOS.bus) ULOS.bus.emit("state:updated", ULOS.state);
    };
    document.body.appendChild(sc);
  }

  function hookGdsHealthCheck() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._gdsHooked) return;

    const wrapped = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && !out.innerHTML.includes("v11_gmail_drive_sync.js")) {
        const line = `${window.ULOS_GDSYNC ? "✅" : "❌"} v11_gmail_drive_sync.js (Google Drive Full Backup + Gmail Dispatch)`;
        out.innerHTML = out.innerHTML + "<br>" + line;
      }
    };
    wrapped._gdsHooked = true;
    global.runHealthCheck = wrapped;
  }

  setTimeout(function () {
    loadGmailDriveSync();
    hookGdsHealthCheck();
  }, 450);
})(window);
