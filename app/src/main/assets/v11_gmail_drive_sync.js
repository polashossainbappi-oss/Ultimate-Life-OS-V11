/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — GMAIL CONNECT & GOOGLE DRIVE FULL BACKUP
   File: app/src/main/assets/v11_gmail_drive_sync.js
   Zero-edit module: Full State Backup Payload | JSON File Download |
   Google Drive Launch & Backup Log | Gmail Report Composer & History
   ========================================================================== */
(function (global) {
  "use strict";

  let lastPayloadText = "";
  let lastSummaryText = "";

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureSyncState() {
    const s = ULOS.state;
    if (!s.cloudSync) {
      s.cloudSync = {
        driveBackups: [],
        gmailDispatches: [],
        defaultRecipient: "",
        lastBackupAt: null
      };
    }
    if (!Array.isArray(s.cloudSync.driveBackups)) s.cloudSync.driveBackups = [];
    if (!Array.isArray(s.cloudSync.gmailDispatches)) s.cloudSync.gmailDispatches = [];
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function buildFullDetailsPayload() {
    const s = ULOS.state || {};
    const m = s.mega || {};
    const qms = s.qms || {};
    const isl = s.islamic || {};
    const lf = s.lifelines || {};
    const la = s.learningAura || {};

    const savedTotal = (m.financeEntries || [])
      .filter(x => x.kind === "expense" && (x.category === "Savings" || x.category === "Emergency Fund"))
      .reduce((acc, cur) => acc + Number(cur.amount || 0), 0);

    const payloadObj = {
      app: "Ultimate Life OS V11.0",
      exportedAt: new Date().toISOString(),
      profile: {
        role: "Executive Product Safety Officer (SF Jeans Ltd.)",
        careerGoal: "QMS Manager by end of 2027",
        shift: "7:00 AM - 8:00 PM (Friday Off)"
      },
      summary: {
        level: s.rpg?.level || 1,
        xp: s.rpg?.xp || 0,
        streak: s.rpg?.streak || 1,
        namaz: s.habits?.namaz || 0,
        quranMin: isl.quranMin || 0,
        hadisMin: isl.hadisMin || 0,
        sadaqahTotal: isl.sadaqahTotal || 0,
        savingsAndEmergencyFund: savedTotal,
        completedLessons: (m.completedLessons || []).length,
        qmsLogsCount:
          (qms.mdLogs?.length || 0) +
          (qms.needleLogs?.length || 0) +
          (qms.pullLogs?.length || 0) +
          (qms.tapes?.length || 0) +
          (qms.audits5S?.length || 0),
        cookieJarCount: (s.mindset?.cookieJar || []).length,
        auraBooksCompleted: (la.completedBookIds || []).length,
        unlockedSkillsCount: (la.unlockedSkills || []).length,
        gymSessions: lf.gymSessions || 0
      },
      fullState: s
    };

    const jsonText = JSON.stringify(payloadObj, null, 2);
    const readableSummary = [
      `=== ULTIMATE LIFE OS V11.0 — FULL BACKUP & STATUS REPORT ===`,
      `Export Time: ${new Date().toLocaleString("en-GB")}`,
      `Role & Goal: SF Jeans Product Safety | Target: QMS Manager (2027)`,
      `------------------------------------------------------------`,
      `• Progress: Level ${payloadObj.summary.level} | XP ${payloadObj.summary.xp} | Streak ${payloadObj.summary.streak} days`,
      `• Islamic Routine: Salah ${payloadObj.summary.namaz}/5 | Quran ${payloadObj.summary.quranMin}m | Hadis ${payloadObj.summary.hadisMin}m | Sadaqah ৳${payloadObj.summary.sadaqahTotal}`,
      `• Finance & Future Savings: Savings/Emergency Logged ৳${payloadObj.summary.savingsAndEmergencyFund}`,
      `• QMS & Safety Records: ${payloadObj.summary.qmsLogsCount} floor/QMS logs | ${payloadObj.summary.completedLessons} QMS lessons done`,
      `• Mindset & Learning Aura: ${payloadObj.summary.cookieJarCount} Cookie Jar wins | ${payloadObj.summary.auraBooksCompleted} core books done | ${payloadObj.summary.unlockedSkillsCount} skills unlocked`,
      `• Fitness: ${payloadObj.summary.gymSessions} gym sessions logged`,
      `------------------------------------------------------------`,
      `Full JSON Payload attached/copied below for Google Drive backup.`
    ].join("\n");

    return { jsonText, readableSummary, sizeKb: (new Blob([jsonText]).size / 1024).toFixed(1) };
  }

  function triggerJsonFileDownload(jsonText, filename) {
    try {
      const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      return true;
    } catch (_) {
      return false;
    }
  }

  function renderGmailDriveCard() {
    const gTab = document.getElementById("tab-google");
    if (!gTab || typingIn("ulosGmailDriveFullCard")) return;
    ensureSyncState();

    let box = document.getElementById("ulosGmailDriveFullCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosGmailDriveFullCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      gTab.insertBefore(box, gTab.firstChild);
    }

    const cs = ULOS.state.cloudSync;

    box.innerHTML = `
      <div class="card-title">
        <span>☁️ Google Drive Backup & Gmail Connect</span>
        <span class="pill">Drive: ${cs.driveBackups.length} | Mail: ${cs.gmailDispatches.length}</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📁 Google Drive Full Backup (JSON + File + Log)</div>
        <div class="muted" style="margin-bottom:6px;">
          সম্পূর্ণ ডেটা (QMS, Finance, Deen, Fitness, Mindset, Aura) একসাথে ব্যাকআপ নিন, ফাইল ডাউনলোড করুন এবং Google Drive খুলুন।
        </div>
        <div class="grid-2">
          <button class="btn btn-sm btn-green" onclick="ULOS_GDSYNC.backupToDrive()">☁️ Backup & Open Drive</button>
          <button class="btn btn-sm btn-sec" onclick="ULOS_GDSYNC.downloadBackupJson()">⬇️ Download .JSON File</button>
        </div>
        <div class="muted" style="margin-top:6px;">
          ${cs.driveBackups.slice(0, 3).map(b => `• 📁 <strong>${esc(b.file)}</strong> (${esc(b.sizeKb)} KB) — ${esc(b.time)}`).join("<br>") || "এখনো কোনো Google Drive ব্যাকআপ লগ করা হয়নি।"}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">✉️ Gmail Connected Dispatch</div>
        <input id="gdsMailTo" value="${esc(cs.defaultRecipient || "")}" onchange="ULOS_GDSYNC.saveRecipient(this.value)" placeholder="Recipient Gmail (optional, e.g. yourmail@gmail.com)" />
        <div class="grid-2">
          <button class="btn btn-sm" onclick="ULOS_GDSYNC.sendReportViaGmail('summary')">📧 Send Summary to Gmail</button>
          <button class="btn btn-sm btn-purple" onclick="ULOS_GDSYNC.sendReportViaGmail('full')">📦 Send Full Backup to Gmail</button>
        </div>
        <div class="muted" style="margin-top:6px;">
          ${cs.gmailDispatches.slice(0, 3).map(d => `• ✉️ <strong>${esc(d.mode)}</strong> → ${esc(d.to || "Gmail Composer")} (${esc(d.time)})`).join("<br>") || "কোনো Gmail ডিসপ্যাচ লগ নেই।"}
        </div>
      </div>

      <textarea id="gdsPayloadBox" placeholder="এখানে সম্পূর্ণ ব্যাকআপ রিপোর্ট ও JSON ডেটা প্রিভিউ দেখাবে...">${esc(lastPayloadText || lastSummaryText || "")}</textarea>
    `;
  }

  const ULOS_GDSYNC = {
    saveRecipient(val) {
      ensureSyncState();
      ULOS.state.cloudSync.defaultRecipient = (val || "").trim();
      ULOS.save();
    },
    backupToDrive() {
      ensureSyncState();
      const pack = buildFullDetailsPayload();
      const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
      const fileName = `Ultimate-Life-OS-V11-Backup-${stamp}.json`;

      lastSummaryText = pack.readableSummary;
      lastPayloadText = pack.readableSummary + "\n\n" + pack.jsonText;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(pack.jsonText).catch(() => {});
      }
      triggerJsonFileDownload(pack.jsonText, fileName);

      ULOS.state.cloudSync.lastBackupAt = new Date().toLocaleString("en-GB");
      ULOS.state.cloudSync.driveBackups.unshift({
        file: fileName,
        sizeKb: pack.sizeKb,
        time: ULOS.state.cloudSync.lastBackupAt
      });
      ULOS.addXP(15, "Google Drive Backup");
      renderGmailDriveCard();

      if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp("drive", "");
      } else {
        window.open("https://drive.google.com", "_blank");
      }

      ULOS.bus.emit("toast", {
        title: "Drive Backup Ready",
        msg: `JSON কপি ও ডাউনলোড (${pack.sizeKb} KB) হয়েছে; Google Drive খুলছে!`
      });
    },
    downloadBackupJson() {
      ensureSyncState();
      const pack = buildFullDetailsPayload();
      const stamp = new Date().toISOString().slice(0, 10);
      const fileName = `Ultimate-Life-OS-V11-${stamp}.json`;
      const ok = triggerJsonFileDownload(pack.jsonText, fileName);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(pack.jsonText).catch(() => {});
      }
      lastPayloadText = pack.jsonText;
      renderGmailDriveCard();
      ULOS.bus.emit("toast", {
        title: "JSON Export",
        msg: ok ? `${fileName} ডাউনলোড ও কপি হয়েছে!` : "JSON ক্লিপবোর্ডে কপি হয়েছে!"
      });
    },
    sendReportViaGmail(mode) {
      ensureSyncState();
      const pack = buildFullDetailsPayload();
      const toAddr = (document.getElementById("gdsMailTo")?.value || ULOS.state.cloudSync.defaultRecipient || "").trim();
      const bodyContent = mode === "full"
        ? (pack.readableSummary + "\n\n--- FULL JSON BACKUP ---\n" + pack.jsonText).slice(0, 3500)
        : pack.readableSummary;

      lastSummaryText = bodyContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(mode === "full" ? pack.jsonText : pack.readableSummary).catch(() => {});
      }

      ULOS.state.cloudSync.gmailDispatches.unshift({
        mode: mode === "full" ? "Full Backup" : "Summary Report",
        to: toAddr || "Default Gmail",
        time: new Date().toLocaleString("en-GB")
      });
      ULOS.addXP(10, "Gmail Report");
      renderGmailDriveCard();

      if (toAddr) {
        const subj = encodeURIComponent(`Ultimate Life OS V11.0 - ${mode === "full" ? "Full Backup" : "Daily Report"}`);
        const body = encodeURIComponent(bodyContent);
        window.open(`mailto:${encodeURIComponent(toAddr)}?subject=${subj}&body=${body}`, "_blank");
      } else if (global.ULOS && ULOS.native && typeof ULOS.native.openGoogleApp === "function") {
        ULOS.native.openGoogleApp("gmail", bodyContent);
      } else {
        window.open("https://mail.google.com", "_blank");
      }

      ULOS.bus.emit("toast", {
        title: "Gmail Ready",
        msg: "রিপোর্ট কপি হয়েছে এবং Gmail ওপেন হচ্ছে!"
      });
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", renderGmailDriveCard);
    ULOS.bus.on("state:updated", renderGmailDriveCard);
  }
  setTimeout(renderGmailDriveCard, 800);

  global.ULOS_GDSYNC = ULOS_GDSYNC;
})(window);
