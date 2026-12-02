/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — QMS AUDIT, PULL/LUX & 9:40 PM SHUTDOWN PRO
   File: app/src/main/assets/v11_qms_master_pro.js
   Zero-edit module: ISO 9001/2026 Audit Log | Pull Force & Lux Check
   Evening 9:40 PM Readiness Checklist
   ========================================================================== */
(function (global) {
  "use strict";

  const SHUTDOWN_ITEMS = [
    { id: "sd_1", label: "৫ ওয়াক্ত নামাজ ও কুরআন/হাদিস/আজকার আপডেট হয়েছে" },
    { id: "sd_2", label: "আজকের ফ্লোর QMS / সেফটি / ফিন্যান্স লগ সম্পন্ন হয়েছে" },
    { id: "sd_3", label: "৯:৪০ PM Cookie Jar ও মুহাসabah লেখা হয়েছে" },
    { id: "sd_4", label: "JSON ব্যাকআপ / ড্যাশবোর্ড স্টেট সেভ করা হয়েছে" }
  ];

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureQmsProState() {
    const s = ULOS.state;
    if (!s.qmsMasterPro) {
      s.qmsMasterPro = {
        auditFindings: [],
        forceLuxLogs: [],
        shutdownDone: []
      };
    }
    if (!Array.isArray(s.qmsMasterPro.auditFindings)) s.qmsMasterPro.auditFindings = [];
    if (!Array.isArray(s.qmsMasterPro.forceLuxLogs)) s.qmsMasterPro.forceLuxLogs = [];
    if (!Array.isArray(s.qmsMasterPro.shutdownDone)) s.qmsMasterPro.shutdownDone = [];
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function renderShutdownHomeCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosShutdownProCard")) return;
    ensureQmsProState();

    let box = document.getElementById("ulosShutdownProCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosShutdownProCard";
      box.className = "card";
      box.style.borderColor = "var(--amber)";
      home.appendChild(box);
    }

    const doneSet = new Set(ULOS.state.qmsMasterPro.shutdownDone || []);

    box.innerHTML = `
      <div class="card-title">
        <span>🌙 ৯:৪০ PM শাটডাউন ও প্রস্তুতি চেকলিস্ট</span>
        <span class="pill">${doneSet.size}/${SHUTDOWN_ITEMS.length} Ready</span>
      </div>
      ${SHUTDOWN_ITEMS.map(it => {
        const isDone = doneSet.has(it.id);
        return `
          <div class="list-item" onclick="ULOS_QMS_PRO.toggleShutdown('${it.id}')" style="cursor:pointer;">
            <span style="font-size:12px;">${isDone ? "✅" : "⬜"} ${esc(it.label)}</span>
          </div>
        `;
      }).join("")}
    `;
  }

  function renderQmsAuditAndForceCard() {
    const hub = document.getElementById("tab-hub");
    if (!hub || typingIn("ulosQmsAuditProCard")) return;
    ensureQmsProState();

    let box = document.getElementById("ulosQmsAuditProCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosQmsAuditProCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      hub.appendChild(box);
    }

    const qp = ULOS.state.qmsMasterPro;

    box.innerHTML = `
      <div class="card-title">
        <span>🔍 ISO 9001 Audit & Pull/Lux Precision</span>
        <span class="pill">Audits: ${qp.auditFindings.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">⚡ Pull Force (N) & Lux Light Check</div>
        <div class="grid-2">
          <input id="qpPullN" type="number" step="0.1" placeholder="Pull Force (N, e.g. 75)" />
          <input id="qpMinN" type="number" step="0.1" value="70" placeholder="Min Spec (N)" />
        </div>
        <div class="grid-2">
          <input id="qpLuxVal" type="number" placeholder="Lux Reading (e.g. 850)" />
          <input id="qpZone" placeholder="Line / Inspection Table" />
        </div>
        <button class="btn btn-sm btn-green btn-full" onclick="ULOS_QMS_PRO.logForceLux()">Record Pull & Lux Check (+15 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${qp.forceLuxLogs.slice(0, 3).map(x => `• <strong>${esc(x.zone)}</strong>: ${esc(x.pullMsg)} | Lux: ${esc(x.lux)} [${esc(x.time)}]`).join("<br>") || "কোনো Pull/Lux লগ নেই।"}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📋 ISO 9001:2015/2026 Audit Finding / NC Log</div>
        <div class="grid-2">
          <select id="qpClause">
            <option value="ISO 9001 Clause 7.1.5 (Monitoring/Measuring)">Clause 7.1.5 (Calibration)</option>
            <option value="ISO 9001 Clause 8.5 (Production Control)">Clause 8.5 (Production/Safety)</option>
            <option value="ISO 9001 Clause 10.2 (Nonconformity & CAPA)">Clause 10.2 (NC & CAPA)</option>
            <option value="ISO 9001:2026 Risk & Change Readiness">ISO 9001:2026 Readiness</option>
          </select>
          <input id="qpFinding" placeholder="Observation / Action item..." />
        </div>
        <button class="btn btn-sm btn-full" onclick="ULOS_QMS_PRO.addAuditFinding()">Save Audit Log (+15 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${qp.auditFindings.slice(0, 3).map(a => `• <strong>${esc(a.clause)}</strong>: ${esc(a.finding)} (${esc(a.date)})`).join("<br>") || "কোনো অডিট ফাইন্ডিংস লগ নেই।"}
        </div>
      </div>
    `;
  }

  function mountQmsMasterPro() {
    if (!global.ULOS || !ULOS.state) return;
    ensureQmsProState();
    renderShutdownHomeCard();
    renderQmsAuditAndForceCard();
  }

  const ULOS_QMS_PRO = {
    toggleShutdown(id) {
      ensureQmsProState();
      const arr = ULOS.state.qmsMasterPro.shutdownDone;
      const idx = arr.indexOf(id);
      if (idx > -1) {
        arr.splice(idx, 1);
        ULOS.save();
      } else {
        arr.push(id);
        ULOS.addXP(10, "Shutdown Step");
      }
      renderShutdownHomeCard();
    },
    logForceLux() {
      ensureQmsProState();
      const pull = Number(document.getElementById("qpPullN")?.value || 0);
      const minN = Math.max(1, Number(document.getElementById("qpMinN")?.value || 70));
      const lux = document.getElementById("qpLuxVal")?.value || "-";
      const zone = (document.getElementById("qpZone")?.value || "").trim() || "QC / Safety Point";
      if (!pull) {
        return ULOS.bus.emit("toast", { title: "Pull Test", msg: "Pull Force (N) লিখুন।" });
      }
      const pass = pull >= minN;
      const pullMsg = `${pull}N / ${minN}N (${pass ? "PASS" : "FAIL"})`;
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.qmsMasterPro.forceLuxLogs.unshift({ zone, pullMsg, lux, time });
      document.getElementById("qpPullN").value = "";
      document.getElementById("qpLuxVal").value = "";
      document.getElementById("qpZone").value = "";
      ULOS.addXP(15, "Pull & Lux Log");
      renderQmsAuditAndForceCard();
    },
    addAuditFinding() {
      ensureQmsProState();
      const clause = document.getElementById("qpClause")?.value || "ISO 9001";
      const finding = (document.getElementById("qpFinding")?.value || "").trim();
      if (!finding) {
        return ULOS.bus.emit("toast", { title: "Audit Log", msg: "Observation বা Action item লিখুন।" });
      }
      const date = new Date().toLocaleDateString("en-GB");
      ULOS.state.qmsMasterPro.auditFindings.unshift({ clause, finding, date });
      document.getElementById("qpFinding").value = "";
      ULOS.addXP(15, "QMS Audit Log");
      renderQmsAuditAndForceCard();
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountQmsMasterPro);
    ULOS.bus.on("state:updated", mountQmsMasterPro);
  }
  setTimeout(mountQmsMasterPro, 1300);

  global.ULOS_QMS_PRO = ULOS_QMS_PRO;
})(window);
