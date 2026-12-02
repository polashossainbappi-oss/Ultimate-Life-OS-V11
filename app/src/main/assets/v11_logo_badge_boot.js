/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ZERO-EDIT LOGO BADGE LOADER
   File: app/src/main/assets/v11_logo_badge_boot.js
   Displays logo.svg badge safely in header/home without editing old files
   ========================================================================== */
(function (global) {
  "use strict";

  function mountLogoBadge() {
    const home = document.getElementById("tab-home");
    if (!home || document.getElementById("ulosBrandLogoCard")) return;

    const card = document.createElement("div");
    card.id = "ulosBrandLogoCard";
    card.className = "card";
    card.style.display = "flex";
    card.style.alignItems = "center";
    card.style.gap = "12px";
    card.style.borderColor = "var(--accent)";

    card.innerHTML = `
      <img src="logo.svg" alt="Ultimate Life OS V11 Logo" style="width:54px;height:54px;border-radius:14px;flex-shrink:0;" />
      <div>
        <div style="font-weight:800;font-size:14px;">ULTIMATE LIFE OS V11.0</div>
        <div class="muted">Product Safety • QMS 2027 • Discipline & Aura System</div>
      </div>
    `;

    home.insertBefore(card, home.firstChild);
  }

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountLogoBadge);
    ULOS.bus.on("state:updated", mountLogoBadge);
  }
  setTimeout(mountLogoBadge, 300);
})(window);
