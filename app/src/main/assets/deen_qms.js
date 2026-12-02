/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — ISLAMIC JIBON JATRA, QMS & FINANCE (deen_qms.js)
   5-Waqt Salah | Quran & Hadis Study | Azkar & Muhasabah | Sadaqah
   9-Point MD Pad | Broken Needle Tracker | Buyer Spec & DHU | Smart Ay-Bey
   ========================================================================== */
(function (global) {
  "use strict";

  const BUYER_SPECS = {
    "C&A":        { md: "1.0mm Fe (Kids) / 1.2mm (Adult)", pull: 70, lux: 1000, note: "9-point MD & Pull Test 70N (10s hold)" },
    "LC Waikiki": { md: "1.0mm Fe (Kids) / 1.2mm (Adult)", pull: 70, lux: 1000, note: "WQMS: 100% Broken Needle & Tape ±2mm" },
    "H&M":        { md: "1.0mm Fe (Kids) / 1.2mm (Adult)", pull: 90, lux: 1200, note: "Sharp Tool Tether & 90N Snap/Button" },
    "Zara Kids":  { md: "1.0mm Fe Mandatory",              pull: 90, lux: 1200, note: "EN 14682 Cord Check & 1.0mm Fe Mandatory" },
    "OshKosh":    { md: "1.0mm Fe Mandatory",              pull: 90, lux: 1100, note: "CPSIA Child Safety & 90N Pull Test" },
    "K-Mart":     { md: "1.2mm Fe Standard",               pull: 70, lux: 1000, note: "9-point MD, AQL 2.5 Major / 4.0 Minor" }
  };

  let mdGrid = [true, true, true, true, true, true, true, true, true];

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureState() {
    const s = ULOS.state;
    if (!s.islamic) {
      s.islamic = { quranMin: 0, hadisMin: 0, azkarMorning: false, azkarEvening: false, sadaqahTotal: 0, muhasabahNote: "" };
    }
    if (!s.qms) s.qms = { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [] };
    if (!Array.isArray(s.qms.mdLogs)) s.qms.mdLogs = [];
    if (!Array.isArray(s.qms.needleLogs)) s.qms.needleLogs = [];
    if (!s.mastery) s.mastery = {};
    if (!Array.isArray(s.mastery.smartLedger)) s.mastery.smartLedger = [];
    if (!Array.isArray(s.mastery.familyGoals)) {
      s.mastery.familyGoals = [
        { id: "fg_daughter", title: "Daughter Future & Education Fund", saved: 0, target: 200000 },
        { id: "fg_family", title: "Family Emergency & Legacy Fund", saved: 0, target: 150000 }
      ];
    }
  }

  function isFocusedInside(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function renderIslamicCard() {
    const home = document.getElementById("tab-home");
    if (!home || isFocusedInside("ulosIslamicCard")) return;
    ensureState();

    let box = document.getElementById("ulosIslamicCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosIslamicCard";
      box.className = "card";
      box.style.borderColor = "var(--green)";
      home.appendChild(box);
    }

    const isl = ULOS.state.islamic;
    const namaz = ULOS.state.habits.namaz || 0;

    box.innerHTML = `
      <div class="card-title">
        <span>🕌 ইসলামিক জীবনযাত্রা (Deen, Quran & Hadis)</span>
        <span class="pill">নামাজ ${namaz}/5</span>
      </div>
      <div class="grid-4">
        <div class="stat-box"><div class="stat-val">${namaz}/5</div><div class="stat-lbl">Salah</div></div>
        <div class="stat-box"><div class="stat-val">${isl.quranMin || 0}m</div><div class="stat-lbl">Quran</div></div>
        <div class="stat-box"><div class="stat-val">${isl.hadisMin || 0}m</div><div class="stat-lbl">Hadis</div></div>
        <div class="stat-box"><div class="stat-val">৳${isl.sadaqahTotal || 0}</div><div class="stat-lbl">Sadaqah</div></div>
      </div>
      <div class="grid-2">
        <button class="btn btn-green btn-sm" onclick="ULOS_DEEN.addStudy('quran', 15)">📖 +15m Quran</button>
        <button class="btn btn-sec btn-sm" onclick="ULOS_DEEN.addStudy('hadis', 10)">📜 +10m Hadis</button>
        <button class="btn btn-sec btn-sm" onclick="ULOS_DEEN.toggleAzkar('morning')">🌅 সকালের আজকার: ${isl.azkarMorning ? "✅" : "⬜"}</button>
        <button class="btn btn-sec btn-sm" onclick="ULOS_DEEN.toggleAzkar('evening')">🌇 সন্ধ্যার আজকার: ${isl.azkarEvening ? "✅" : "⬜"}</button>
      </div>
      <div class="grid-2">
        <input id="sadaqahAmt" type="number" placeholder="সদকা / দান (৳)" />
        <button class="btn btn-purple btn-sm" onclick="ULOS_DEEN.addSadaqah()">💝 Log Sadaqah</button>
      </div>
      <textarea id="muhasabahInput" placeholder="রাতের মুহাসabah / আত্মসমালোচনা: আজ কী শিখলাম, কী আমল করলাম, কাল কী উন্নতি করব..." onchange="ULOS_DEEN.saveMuhasabah(this.value)">${esc(isl.muhasabahNote || "")}</textarea>
    `;
  }

  function renderSmartFinanceCard() {
    const home = document.getElementById("tab-home");
    if (!home || isFocusedInside("ulosSmartFinanceCard")) return;
    ensureState();

    let box = document.getElementById("ulosSmartFinanceCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosSmartFinanceCard";
      box.className = "card";
      home.appendChild(box);
    }

    const ledger = ULOS.state.mastery.smartLedger || [];
    const goals = ULOS.state.mastery.familyGoals || [];
    const inc = ledger.filter(x => x.type === "income").reduce((a, b) => a + Number(b.amount || 0), 0);
    const exp = ledger.filter(x => x.type === "expense").reduce((a, b) => a + Number(b.amount || 0), 0);
    const sav = goals.reduce((a, g) => a + Number(g.saved || 0), 0);

    box.innerHTML = `
      <div class="card-title">
        <span>💎 Smart Ay-Bey & Future Savings</span>
        <span class="pill">Saved: ৳${sav}</span>
      </div>
      <div class="grid-4">
        <div class="stat-box"><div class="stat-val" style="color:var(--green);">৳${inc}</div><div class="stat-lbl">Total Ay</div></div>
        <div class="stat-box"><div class="stat-val" style="color:var(--red);">৳${exp}</div><div class="stat-lbl">Total Bey</div></div>
        <div class="stat-box"><div class="stat-val">৳${sav}</div><div class="stat-lbl">Future Fund</div></div>
        <div class="stat-box"><div class="stat-val">৳${inc - exp}</div><div class="stat-lbl">Net Cash</div></div>
      </div>
      <div class="grid-2">
        <input id="smDesc" placeholder="বিবরণ (e.g., Salary / Daughter DPS / Bazar)" />
        <input id="smAmt" type="number" placeholder="টাকা (৳)" />
      </div>
      <div class="grid-2">
        <select id="smType">
          <option value="auto">🤖 Mode: Auto-Detect</option>
          <option value="income">➕ Income (আয়)</option>
          <option value="expense">➖ Expense (ব্যয়)</option>
          <option value="saving">🏦 Future Saving</option>
        </select>
        <input id="smCat" placeholder="Category (Optional)" />
      </div>
      <button class="btn btn-green btn-full" onclick="ULOS_DEEN.addSmartEntry()">⚡ Save & Auto-Route</button>

      <div style="margin-top:10px;">
        ${goals.map(g => {
          const pct = Math.min(100, Math.round(((Number(g.saved || 0)) / (Number(g.target || 1) || 1)) * 100));
          return `
            <div class="list-item" style="flex-direction:column;align-items:stretch;">
              <div style="display:flex;justify-content:space-between;font-size:12px;">
                <strong>${esc(g.title)}</strong>
                <span>৳${g.saved || 0} / ৳${g.target || 0} (${pct}%)</span>
              </div>
              <div style="height:6px;background:var(--card);border-radius:99px;overflow:hidden;margin-top:4px;">
                <div style="width:${pct}%;height:100%;background:var(--green);"></div>
              </div>
            </div>`;
        }).join("")}
      </div>
    `;
  }

  function renderQmsFloorTools() {
    const hub = document.getElementById("tab-hub");
    if (!hub || isFocusedInside("ulosQmsFloorCard")) return;
    ensureState();

    let box = document.getElementById("ulosQmsFloorCard");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosQmsFloorCard";
      box.className = "card";
      box.style.borderColor = "var(--accent)";
      hub.appendChild(box);
    }

    const qms = ULOS.state.qms;
    const labels = ["T-L", "T-C", "T-R", "M-L", "M-C", "M-R", "B-L", "B-C", "B-R"];

    box.innerHTML = `
      <div class="card-title">
        <span>🧰 Product Safety & QMS Floor Tools</span>
        <span class="pill">V11.0</span>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🧲 Metal Detector 9-Point Test Pad</div>
        <div class="grid-2">
          <input id="mdMach" placeholder="Machine (e.g., MD-01)" />
          <select id="mdSens">
            <option value="1.0mm Fe">1.0mm Fe (Kids)</option>
            <option value="1.2mm Fe" selected>1.2mm Fe (Adult)</option>
          </select>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px;">
          ${mdGrid.map((ok, i) => `
            <button class="btn btn-sm ${ok ? "btn-green" : "btn-red"}" onclick="ULOS_DEEN.toggleMd(${i})">
              ${labels[i]} ${ok ? "✓" : "✕"}
            </button>`).join("")}
        </div>
        <button class="btn btn-full btn-sm" onclick="ULOS_DEEN.saveMd()">Save 9-Point MD Check (+10 XP)</button>
        <div class="muted" style="margin-top:6px;">
          ${(qms.mdLogs || []).slice(0, 2).map(x => `• ${esc(x.machine)} (${esc(x.sens)}): ${x.passed}/9 [${esc(x.time)}]`).join("<br>")}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🪡 Broken Needle 1-for-1 Register</div>
        <div class="grid-2">
          <input id="ndLine" placeholder="Line (e.g., Line-03)" />
          <input id="ndOp" placeholder="Operator / ID" />
        </div>
        <div class="grid-2">
          <input id="ndGauge" placeholder="Size (e.g., 16/100)" />
          <select id="ndStat">
            <option value="100% Found (Safe)">✅ 100% Found</option>
            <option value="MISSING - QUARANTINE">🚨 Missing Piece (Quarantine)</option>
          </select>
        </div>
        <button class="btn btn-red btn-full btn-sm" onclick="ULOS_DEEN.saveNeedle()">Log Broken Needle</button>
        <div class="muted" style="margin-top:6px;">
          ${(qms.needleLogs || []).slice(0, 2).map(n => `• ${esc(n.line)} (${esc(n.op)}): <strong>${esc(n.status)}</strong> [${esc(n.time)}]`).join("<br>")}
        </div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">🏷️ Buyer Spec Validator</div>
        <select id="buySel" onchange="ULOS_DEEN.checkBuyer()">
          ${Object.keys(BUYER_SPECS).map(b => `<option value="${b}">${b}</option>`).join("")}
        </select>
        <div class="grid-2">
          <input id="buyPull" type="number" placeholder="Pull Force (N)" oninput="ULOS_DEEN.checkBuyer()" />
          <input id="buyLux" type="number" placeholder="Light (Lux)" oninput="ULOS_DEEN.checkBuyer()" />
        </div>
        <div id="buyOut" class="muted"></div>
      </div>

      <div style="background:var(--card2);padding:10px;border-radius:10px;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">📈 Live DHU % Calculator</div>
        <div class="grid-2">
          <input id="dhuChk" type="number" placeholder="Checked Pcs" oninput="ULOS_DEEN.calcDhu()" />
          <input id="dhuDef" type="number" placeholder="Total Defects" oninput="ULOS_DEEN.calcDhu()" />
        </div>
        <div id="dhuOut" class="muted">Checked Pcs ও Defects দিলে DHU % দেখাবে।</div>
      </div>
    `;
    ULOS_DEEN.checkBuyer();
  }

  function mountAll() {
    if (!global.ULOS || !ULOS.state) return;
    ensureState();
    renderIslamicCard();
    renderSmartFinanceCard();
    renderQmsFloorTools();
  }

  const ULOS_DEEN = {
    addStudy(kind, mins) {
      ensureState();
      if (kind === "quran") ULOS.state.islamic.quranMin = (ULOS.state.islamic.quranMin || 0) + mins;
      else ULOS.state.islamic.hadisMin = (ULOS.state.islamic.hadisMin || 0) + mins;
      ULOS.addXP(15, kind === "quran" ? "Quran Study" : "Hadis Study");
      mountAll();
    },
    toggleAzkar(period) {
      ensureState();
      if (period === "morning") ULOS.state.islamic.azkarMorning = !ULOS.state.islamic.azkarMorning;
      else ULOS.state.islamic.azkarEvening = !ULOS.state.islamic.azkarEvening;
      ULOS.addXP(10, "Azkar");
      mountAll();
    },
    addSadaqah() {
      ensureState();
      const amt = Number(document.getElementById("sadaqahAmt")?.value || 0);
      if (!amt) return;
      ULOS.state.islamic.sadaqahTotal = (ULOS.state.islamic.sadaqahTotal || 0) + amt;
      ULOS.state.mastery.smartLedger.unshift({
        id: "sl_" + Date.now(),
        desc: "Sadaqah / দান",
        amount: amt,
        type: "expense",
        cat: "Sadaqah",
        date: new Date().toISOString().slice(0, 10)
      });
      ULOS.addXP(20, "Sadaqah");
      mountAll();
    },
    saveMuhasabah(val) {
      ensureState();
      ULOS.state.islamic.muhasabahNote = val || "";
      ULOS.save();
    },
    addSmartEntry() {
      ensureState();
      const desc = (document.getElementById("smDesc")?.value || "").trim() || "Entry";
      const amount = Number(document.getElementById("smAmt")?.value || 0);
      const mode = document.getElementById("smType")?.value || "auto";
      const customCat = (document.getElementById("smCat")?.value || "").trim();
      if (!amount) return;

      const low = desc.toLowerCase();
      let type = mode;
      if (mode === "auto") {
        if (low.includes("salary") || low.includes("income") || low.includes("আয়") || low.includes("বেতন")) type = "income";
        else if (low.includes("dps") || low.includes("saving") || low.includes("daughter") || low.includes("সঞ্চয়")) type = "saving";
        else type = "expense";
      }

      const cat = customCat || (type === "income" ? "Income" : type === "saving" ? "Future Fund" : "General Expense");
      const date = new Date().toISOString().slice(0, 10);

      if (type === "saving") {
        const gIdx = low.includes("family") || low.includes("ফ্যামিলি") ? 1 : 0;
        if (ULOS.state.mastery.familyGoals[gIdx]) {
          ULOS.state.mastery.familyGoals[gIdx].saved = Number(ULOS.state.mastery.familyGoals[gIdx].saved || 0) + amount;
        }
        ULOS.state.mastery.smartLedger.unshift({ id: "sl_" + Date.now(), desc, amount, type: "expense", cat, date });
        ULOS.addXP(20, "Future Saving");
      } else {
        ULOS.state.mastery.smartLedger.unshift({ id: "sl_" + Date.now(), desc, amount, type, cat, date });
        if (type === "expense") ULOS.bus.emit("finance:expense", { amount, note: desc });
        ULOS.save();
      }

      document.getElementById("smDesc").value = "";
      document.getElementById("smAmt").value = "";
      document.getElementById("smCat").value = "";
      mountAll();
    },
    toggleMd(i) {
      mdGrid[i] = !mdGrid[i];
      renderQmsFloorTools();
    },
    saveMd() {
      ensureState();
      const machine = (document.getElementById("mdMach")?.value || "").trim() || "MD-01";
      const sens = document.getElementById("mdSens")?.value || "1.2mm Fe";
      const passed = mdGrid.filter(Boolean).length;
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.qms.mdLogs.unshift({ id: "md_" + Date.now(), machine, sens, passed, time });
      if (passed < 9) {
        ULOS.native.notify("MD FAIL ALERT!", `${machine} (${passed}/9) failed! Lot quarantine korun।`);
      } else {
        ULOS.addXP(10, "MD 9-Point Pass");
      }
      renderQmsFloorTools();
    },
    saveNeedle() {
      ensureState();
      const line = (document.getElementById("ndLine")?.value || "").trim() || "Line-01";
      const op = (document.getElementById("ndOp")?.value || "").trim() || "Operator";
      const gauge = (document.getElementById("ndGauge")?.value || "").trim() || "Standard";
      const status = document.getElementById("ndStat")?.value || "100% Found (Safe)";
      const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
      ULOS.state.qms.needleLogs.unshift({ id: "nd_" + Date.now(), line, op, gauge, status, time });
      if (status.includes("MISSING")) {
        ULOS.state.tasks.unshift({ id: "t_" + Date.now(), title: `URGENT MD Scan: Missing Needle ${line} (${op})`, done: false });
        ULOS.native.notify("BROKEN NEEDLE ALERT!", `${line}-এ needle piece missing! Task যুক্ত হয়েছে।`);
      }
      ULOS.save();
      renderQmsFloorTools();
    },
    checkBuyer() {
      const b = document.getElementById("buySel")?.value || "C&A";
      const spec = BUYER_SPECS[b];
      const pull = Number(document.getElementById("buyPull")?.value || 0);
      const lux = Number(document.getElementById("buyLux")?.value || 0);
      const out = document.getElementById("buyOut");
      if (!out || !spec) return;
      let html = `<strong>${esc(b)}:</strong> MD ${esc(spec.md)} | Pull ≥ ${spec.pull}N | Lux ≥ ${spec.lux}<br><em>${esc(spec.note)}</em>`;
      if (pull > 0) html += `<br>Pull (${pull}N): <strong>${pull >= spec.pull ? "✅ PASS" : "❌ FAIL"}</strong>`;
      if (lux > 0) html += `<br>Lux (${lux}): <strong>${lux >= spec.lux ? "✅ PASS" : "❌ LOW"}</strong>`;
      out.innerHTML = html;
    },
    calcDhu() {
      const chk = Number(document.getElementById("dhuChk")?.value || 0);
      const def = Number(document.getElementById("dhuDef")?.value || 0);
      const out = document.getElementById("dhuOut");
      if (!out || !chk) return;
      const dhu = ((def / chk) * 100).toFixed(2);
      const status = dhu <= 3 ? "🟢 GREEN" : dhu <= 5 ? "🟡 YELLOW" : "🔴 RED";
      out.innerHTML = `DHU: <strong>${dhu}%</strong> — <strong>${status}</strong>`;
    }
  };

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", mountAll);
    ULOS.bus.on("state:updated", mountAll);
  }
  setTimeout(mountAll, 500);

  global.ULOS_DEEN = ULOS_DEEN;
})(window);
