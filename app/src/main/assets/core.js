/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — CORE ENGINE (core.js)
   IndexedDB Vault | Midnight Rollover | Islamic & QMS State | Native Bridge
   ========================================================================== */
(function (global) {
  "use strict";

  const DB_NAME = "ULOS_V11_VAULT";
  const DB_VERSION = 1;
  const STORE_STATE = "state";
  const STORE_TRASH = "trash";

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  const DEFAULT_STATE = {
    meta: { version: "11.0.0", lastDate: todayStr(), updatedAt: new Date().toISOString(), pendingSync: false, safeMode: false },
    settings: {
      lang: "bn",
      theme: "slate",
      privacyBlur: false,
      biometricLock: false,
      hourlyRate: 180,
      dailyBudget: 800,
      geminiKey: "",
      geminiModel: "gemini-2.5-flash",
      cloudUrl: "",
      cloudToken: "",
      repoSlug: "polashossainbappi-oss/Ultimate-Life-OS-V11"
    },
    rpg: { xp: 100, level: 1, rank: "Disciplined", streak: 1, shields: 1, hp: 100 },
    habits: { wake530: false, namaz: 0, waterMl: 0, proteinG: 0, calories: 0, sleepHrs: 7.5, readMin: 0, gymDone: false },
    islamic: {
      quranMin: 0,
      hadisMin: 0,
      azkarMorning: false,
      azkarEvening: false,
      sadaqahTotal: 0,
      muhasabahNote: ""
    },
    history: [],
    tasks: [],
    incidents: [],
    finance: { wallets: { cash: 0, bank: 0, bkash: 0, nagad: 0 }, ledger: [], coolingVault: [] },
    qms: { capas: [], audits: [], tapes: [], mdLogs: [], needleLogs: [] },
    mastery: {
      audits5S: [],
      floorChecks: {},
      smartLedger: [],
      familyGoals: [
        { id: "fg_daughter", title: "Daughter Future & Education Fund", saved: 0, target: 200000 },
        { id: "fg_family", title: "Family Emergency & Legacy Fund", saved: 0, target: 150000 }
      ]
    },
    v8: { careerDone: {}, fontSize: "normal", signatureData: "" },
    plugins: []
  };

  const listeners = {};
  const bus = {
    on(event, fn) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(fn);
    },
    emit(event, data) {
      (listeners[event] || []).forEach(fn => {
        try { fn(data); } catch (e) { console.error("[ULOS Bus Error]", event, e); }
      });
    }
  };

  let dbInstance = null;
  function openDB() {
    return new Promise((resolve, reject) => {
      if (dbInstance) return resolve(dbInstance);
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_STATE)) db.createObjectStore(STORE_STATE);
        if (!db.objectStoreNames.contains(STORE_TRASH)) db.createObjectStore(STORE_TRASH, { keyPath: "id" });
      };
      req.onsuccess = e => { dbInstance = e.target.result; resolve(dbInstance); };
      req.onerror = e => reject(e.target.error);
    });
  }

  async function dbGet(key) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE_STATE, "readonly").objectStore(STORE_STATE).get(key);
      tx.onsuccess = () => res(tx.result);
      tx.onerror = () => rej(tx.error);
    });
  }

  async function dbPut(key, val) {
    const db = await openDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE_STATE, "readwrite").objectStore(STORE_STATE).put(val, key);
      tx.onsuccess = () => res(true);
      tx.onerror = () => rej(tx.error);
    });
  }

  async function moveToTrash(type, item) {
    const db = await openDB();
    const record = { id: Date.now() + "_" + Math.random().toString(36).slice(2, 6), type, item, deletedAt: new Date().toISOString() };
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE_TRASH, "readwrite").objectStore(STORE_TRASH).put(record);
      tx.onsuccess = () => res(record);
      tx.onerror = () => rej(tx.error);
    });
  }

  const callbacks = {};
  let cbSeq = 0;
  function registerCb(fn) {
    const id = "cb_" + (++cbSeq) + "_" + Date.now();
    callbacks[id] = fn;
    return id;
  }

  const native = {
    isAndroid: () => typeof global.AndroidBackup !== "undefined",
    notify(title, msg) {
      if (this.isAndroid() && global.AndroidBackup.showNotification) {
        global.AndroidBackup.showNotification(title, msg);
      }
      bus.emit("toast", { title, msg });
    },
    openGoogleApp(appKey, extraText = "") {
      if (this.isAndroid() && global.AndroidBackup.openGoogleApp) {
        global.AndroidBackup.openGoogleApp(appKey, extraText);
      } else {
        window.open("https://google.com", "_blank");
      }
    },
    startVoice(lang, fn) {
      if (!this.isAndroid() || !global.AndroidBackup.startVoiceInput) return fn("");
      const cb = registerCb(fn);
      global.AndroidBackup.startVoiceInput(lang || "bn", cb);
    },
    askGemini(systemPrompt, userPrompt, fn) {
      const key = ULOS.state.settings.geminiKey;
      const model = ULOS.state.settings.geminiModel || "gemini-2.5-flash";
      if (!key) return fn({ ok: false, error: "Setup tab-e age apnar Gemini API key din।" });
      if (!this.isAndroid() || !global.AndroidBackup.askGemini) {
        return fn({ ok: false, error: "Native Gemini Bridge Android APK-te kaj korbe।" });
      }
      const cb = registerCb(raw => {
        try {
          const parsed = JSON.parse(raw);
          if (!parsed.ok) return fn({ ok: false, error: parsed.error || "Gemini API error" });
          const inner = JSON.parse(parsed.raw);
          const text = inner?.candidates?.[0]?.content?.parts?.[0]?.text || "";
          fn({ ok: true, text, raw: inner });
        } catch (e) {
          fn({ ok: false, error: "Response parse error: " + e.message });
        }
      });
      global.AndroidBackup.askGemini(key, model, systemPrompt, userPrompt, cb);
    },
    cloudSync(action, payloadObj, fn) {
      const { cloudUrl, cloudToken } = ULOS.state.settings;
      if (!cloudUrl || !cloudToken) return fn({ ok: false, error: "Cloud URL o Secret Token set kora nei।" });
      if (!this.isAndroid() || !global.AndroidBackup.cloudSync) {
        return fn({ ok: false, error: "Cloud Sync Android APK-te kaj korbe।" });
      }
      const cb = registerCb(raw => {
        try { fn(JSON.parse(raw)); } catch (e) { fn({ ok: false, error: raw || e.message }); }
      });
      global.AndroidBackup.cloudSync(cloudUrl, cloudToken, action, payloadObj ? JSON.stringify(payloadObj) : "", cb);
    }
  };

  function initIntersections() {
    bus.on("habit:gym", () => {
      ULOS.addXP(30, "Gym Session Complete");
      native.notify("Gym Logged (+30 XP)", "Recovery-r jonno extra 500ml pani ar 110g+ protein complete korun।");
    });

    bus.on("finance:expense", tx => {
      const rate = ULOS.state.settings.hourlyRate || 180;
      const lifeHours = (tx.amount / rate).toFixed(1);
      if (tx.amount >= 1500) {
        native.notify("Life-Hours Alert", `৳${tx.amount} = ${lifeHours} ghontar shrom! Budget check korun।`);
      }
    });

    bus.on("incident:added", inc => {
      if (inc.category === "QMS" || inc.category === "Office") {
        ULOS.state.tasks.unshift({
          id: "t_" + Date.now(),
          title: "24h CAPA Follow-up: " + inc.title,
          priority: "high",
          done: false,
          createdAt: new Date().toISOString()
        });
        ULOS.save();
        native.notify("Live Intersection Active", "QMS Incident theke automatic 24h CAPA Follow-up task create hoyeche।");
      }
    });
  }

  function runDailyRollover() {
    const s = ULOS.state;
    const today = todayStr();

    if (!Array.isArray(s.history)) s.history = [];
    if (s.meta.lastDate && s.meta.lastDate !== today) {
      const h = s.habits || {};
      let prevScore = 20;
      prevScore += Math.min(20, Math.round(((h.waterMl || 0) / 3000) * 20));
      prevScore += Math.min(20, (h.namaz || 0) * 4);
      if (h.wake530) prevScore += 10;
      if (h.gymDone) prevScore += 15;

      s.history.unshift({
        date: s.meta.lastDate,
        score: Math.min(100, prevScore),
        waterMl: h.waterMl || 0,
        namaz: h.namaz || 0,
        gymDone: !!h.gymDone,
        wake530: !!h.wake530
      });
      if (s.history.length > 30) s.history = s.history.slice(0, 30);

      if (prevScore >= 40) s.rpg.streak = (s.rpg.streak || 0) + 1;
      else if ((s.rpg.shields || 0) > 0) s.rpg.shields -= 1;
      else s.rpg.streak = 1;

      s.habits.wake530 = false;
      s.habits.namaz = 0;
      s.habits.waterMl = 0;
      s.habits.proteinG = 0;
      s.habits.calories = 0;
      s.habits.gymDone = false;
      s.islamic.quranMin = 0;
      s.islamic.hadisMin = 0;
      s.islamic.azkarMorning = false;
      s.islamic.azkarEvening = false;
      s.meta.lastDate = today;
      dbPut("master", s);
    } else if (!s.meta.lastDate) {
      s.meta.lastDate = today;
    }
    s.meta.version = "11.0.0";
  }

  function solveBlueprint(query, onResult) {
    const q = (query || "").toLowerCase();
    if (navigator.onLine && ULOS.state.settings.geminiKey && native.isAndroid()) {
      const sys = `You are Ultimate Life OS V11 Chief of Staff for Polas Hossain Bappi (Executive Product Safety Officer, QMS Manager 2027 goal).
Answer in concise Bangla/Banglish with EXACT 4 sections:
1) KI KORTE HOBE (1 line goal)
2) KOTHAI KORTE HOBE (Exact tool/app/place)
3) KIVABE & KEMNE (3-5 actionable numbered steps with time)
4) READY MATERIAL (short draft/formula/template if needed).`;
      return native.askGemini(sys, query, res => {
        if (res.ok && res.text) return onResult({ mode: "Gemini Live", text: res.text });
        onResult(offlineBlueprint(q, query));
      });
    }
    onResult(offlineBlueprint(q, query));
  }

  function offlineBlueprint(q, raw) {
    if (q.includes("needle") || q.includes("pull") || q.includes("audit") || q.includes("qms") || q.includes("capa")) {
      return {
        mode: "Offline QMS Playbook",
        text: `1) KI: Immediate Containment + Root Cause (5-Why)\n2) KOTHAI: Factory Floor + QMS Hub -> CAPA Studio\n3) KIVABE:\n  - Step 1 (5m): Affected lot quarantine korun ebong photo evidence nin।\n  - Step 2 (10m): 5-Why diye root cause ber korun।\n  - Step 3 (10m): Preventive action set kore 24h follow-up task lock korun।\n4) READY: "Containment completed. Root cause identified via 5-Why; CAPA verification scheduled within 24h."`
      };
    }
    if (q.includes("taka") || q.includes("budget") || q.includes("khoroch") || q.includes("money")) {
      return {
        mode: "Offline Finance Playbook",
        text: `1) KI: Cashflow stabilize kora\n2) KOTHAI: Home -> Smart Ay-Bey & Daughter Future Fund\n3) KIVABE:\n  - Step 1 (2m): Khoroch-ta Need naki Want check korun।\n  - Step 2 (2m): Want hole 48-Hour Cooling Vault-e rakhun।\n  - Step 3 (5m): Baki diner daily limit adjust korun।`
      };
    }
    return {
      mode: "Offline Tactical Engine",
      text: `1) KI: "${raw}" — Clear outcome define korun।\n2) KOTHAI: Ultimate Life OS -> Tasks & Focus\n3) KIVABE:\n  - Step 1 (5m): Kaj-take 3-ta choto micro-step-e bhag korun।\n  - Step 2 (25m): 1-ta Focus session diye prothom step shesh korun।\n  - Step 3 (2m): Complete hole Muhasabah/Win log korun।`
    };
  }

  let syncTimer = null;
  const ULOS = {
    state: JSON.parse(JSON.stringify(DEFAULT_STATE)),
    bus,
    native,
    solveBlueprint,
    moveToTrash,

    async init() {
      const bootFlag = sessionStorage.getItem("ulos_booting");
      if (bootFlag === "1") this.state.meta.safeMode = true;
      sessionStorage.setItem("ulos_booting", "1");

      try {
        const saved = await dbGet("master");
        if (saved && typeof saved === "object") {
          this.state = deepMerge(JSON.parse(JSON.stringify(DEFAULT_STATE)), saved);
        }
      } catch (e) {
        console.error("[ULOS Init DB Error]", e);
      }

      runDailyRollover();
      initIntersections();
      if (!this.state.meta.safeMode) this.runPlugins();
      setTimeout(() => sessionStorage.removeItem("ulos_booting"), 2500);
      bus.emit("ready", this.state);
    },

    async save(triggerCloud = true) {
      this.state.meta.updatedAt = new Date().toISOString();
      this.state.meta.pendingSync = true;
      await dbPut("master", this.state);
      bus.emit("state:updated", this.state);

      if (triggerCloud && navigator.onLine && this.state.settings.cloudUrl && this.state.settings.cloudToken) {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(() => {
          native.cloudSync("push", this.state, res => {
            if (res && res.ok) {
              this.state.meta.pendingSync = false;
              dbPut("master", this.state);
              bus.emit("sync:done", res);
            }
          });
        }, 5000);
      }
    },

    addXP(points, reason = "") {
      this.state.rpg.xp += points;
      const newLevel = Math.floor(this.state.rpg.xp / 250) + 1;
      if (newLevel > this.state.rpg.level) {
        this.state.rpg.level = newLevel;
        native.notify("LEVEL UP!", `Apni Level ${newLevel}-e uthechen! (${reason})`);
      }
      this.save();
    },

    installPlugin(name, code) {
      const plugin = { id: "plg_" + Date.now(), name, code, enabled: true, createdAt: new Date().toISOString() };
      this.state.plugins.push(plugin);
      this.save();
      this.runPlugins();
      return plugin;
    },

    undoLastPlugin() {
      const removed = this.state.plugins.pop();
      this.save();
      return removed;
    },

    runPlugins() {
      (this.state.plugins || []).forEach(p => {
        if (!p.enabled) return;
        try { new Function("ULOS", p.code)(ULOS); } catch (e) {
          p.enabled = false;
          console.error("[Plugin Disabled by Watchdog]", p.name, e);
        }
      });
    },

    bridge: {
      biometricUnlock(ok) { bus.emit("auth:biometric", ok); },
      onGeminiResponse(cb, raw) { if (callbacks[cb]) { callbacks[cb](raw); delete callbacks[cb]; } },
      cloudSyncResult(cb, raw) { if (callbacks[cb]) { callbacks[cb](raw); delete callbacks[cb]; } },
      onVoiceResult(cb, text) { if (callbacks[cb]) { callbacks[cb](text); delete callbacks[cb]; } },
      onUpdateCheck(cb, raw) {
        if (callbacks[cb]) { callbacks[cb](raw); delete callbacks[cb]; return; }
        try {
          const parsed = JSON.parse(raw);
          if (!parsed.ok) return bus.emit("toast", { title: "OTA Update", msg: "Current version: v" + ULOS.state.meta.version });
          const rel = JSON.parse(parsed.raw);
          const tag = rel.tag_name || "Latest";
          bus.emit("toast", { title: "OTA Update", msg: "Release: " + tag + " (Current: v" + ULOS.state.meta.version + ")" });
          if (rel.html_url && tag !== ("v" + ULOS.state.meta.version)) {
            native.openGoogleApp("other", rel.html_url);
          }
        } catch (e) {
          bus.emit("toast", { title: "OTA Update", msg: "Update check failed।" });
        }
      }
    }
  };

  function deepMerge(target, source) {
    for (const k of Object.keys(source)) {
      if (source[k] && typeof source[k] === "object" && !Array.isArray(source[k]) && target[k]) {
        deepMerge(target[k], source[k]);
      } else {
        target[k] = source[k];
      }
    }
    return target;
  }

  global.ULOS = ULOS;
  global.PMS = ULOS.bridge;
})(window);
