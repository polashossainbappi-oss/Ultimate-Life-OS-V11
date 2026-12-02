/* ==========================================================================
   ULTIMATE LIFE OS V11.0 — TASK ALARM & REMINDER ENGINE (v11_alarm_engine.js)
   Auto Schedules Clock Alarms & Native Audio Reminders for Scheduled Tasks
   ========================================================================== */
(function (global) {
  "use strict";

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function ensureAlarmState() {
    const s = ULOS.state;
    if (!s.alarmEngine) {
      s.alarmEngine = {
        activeAlarms: [],
        autoAlarmEnabled: true
      };
    }
    if (!Array.isArray(s.alarmEngine.activeAlarms)) s.alarmEngine.activeAlarms = [];
  }

  function triggerAlarmTone(title) {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.5);
    } catch (_) {}

    if (ULOS.native && typeof ULOS.native.notify === "function") {
      ULOS.native.notify("⏰ TASK ALARM!", title);
    }
  }

  function checkPendingAlarms() {
    if (!global.ULOS || !ULOS.state) return;
    ensureAlarmState();
    if (!ULOS.state.alarmEngine.autoAlarmEnabled) return;

    const now = new Date();
    const curTimeStr = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    const curDateStr = now.toISOString().slice(0, 10);

    const tasks = ULOS.state.tasks || [];
    tasks.forEach(t => {
      if (t.done || !t.alarmTime || t.alarmFired) return;
      if (t.alarmDate && t.alarmDate !== curDateStr) return;

      if (t.alarmTime <= curTimeStr) {
        t.alarmFired = true;
        triggerAlarmTone(t.title);
        ULOS.bus.emit("toast", { title: "⏰ ALARM!", msg: t.title });
        ULOS.save(false);
      }
    });
  }

  function renderAlarmPanel() {
    const home = document.getElementById("tab-home");
    if (!home || document.getElementById("ulosTaskAlarmBox")) return;

    let box = document.getElementById("ulosTaskAlarmBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosTaskAlarmBox";
      box.className = "card";
      box.style.borderColor = "var(--red)";
      const taskListEl = document.getElementById("taskList")?.closest(".card");
      if (taskListEl) {
        home.insertBefore(box, taskListEl);
      } else {
        home.appendChild(box);
      }
    }

    ensureAlarmState();
    const isAuto = ULOS.state.alarmEngine.autoAlarmEnabled;

    box.innerHTML = `
      <div class="card-title">
        <span>⏰ Automatic Task Alarm & Reminder</span>
        <button class="btn btn-sm ${isAuto ? "btn-green" : "btn-sec"}" onclick="ULOS_ALARM.toggleAuto()">
          ${isAuto ? "Alarm: ON" : "Alarm: OFF"}
        </button>
      </div>
      <div class="grid-2">
        <input id="almTaskTitle" placeholder="Task Name (e.g. Broken Needle Scan)" />
        <input id="almTaskTime" type="time" />
      </div>
      <button class="btn btn-red btn-full btn-sm" onclick="ULOS_ALARM.addTaskWithAlarm()">
        ➕ Add Task with Auto-Alarm
      </button>
      <div class="muted" style="margin-top:6px;">
        Time set korle oi time-e in-app high-pitch alarm tone bajbe ebong phone notification asbe।
      </div>
    `;
  }

  const ULOS_ALARM = {
    toggleAuto() {
      ensureAlarmState();
      ULOS.state.alarmEngine.autoAlarmEnabled = !ULOS.state.alarmEngine.autoAlarmEnabled;
      ULOS.save();
      renderAlarmPanel();
      ULOS.bus.emit("toast", {
        title: "Alarm Engine",
        msg: `Task Alarm: ${ULOS.state.alarmEngine.autoAlarmEnabled ? "Active" : "Disabled"}`
      });
    },
    addTaskWithAlarm() {
      ensureAlarmState();
      const titleInp = document.getElementById("almTaskTitle");
      const timeInp = document.getElementById("almTaskTime");
      const title = (titleInp?.value || "").trim();
      const time = timeInp?.value || "";

      if (!title) {
        return ULOS.bus.emit("toast", { title: "Error", msg: "Task title likhun।" });
      }

      const curDateStr = new Date().toISOString().slice(0, 10);
      const newTask = {
        id: "t_alm_" + Date.now(),
        title: time ? `[⏰ ${time}] ${title}` : title,
        done: false,
        alarmTime: time || null,
        alarmDate: curDateStr,
        alarmFired: false,
        createdAt: new Date().toISOString()
      };

      if (!Array.isArray(ULOS.state.tasks)) ULOS.state.tasks = [];
      ULOS.state.tasks.unshift(newTask);
      ULOS.addXP(10, "Task Scheduled");

      if (titleInp) titleInp.value = "";
      if (timeInp) timeInp.value = "";
      if (global.render) global.render();

      ULOS.bus.emit("toast", {
        title: "Alarm Set!",
        msg: time ? `${time}-e Alarm set hoyeche!` : "Task add hoyeche।"
      });
    }
  };

  setInterval(checkPendingAlarms, 20000); // 20-second background ticker

  if (global.ULOS && ULOS.bus) {
    ULOS.bus.on("ready", renderAlarmPanel);
    ULOS.bus.on("state:updated", renderAlarmPanel);
  }
  setTimeout(renderAlarmPanel, 500);

  global.ULOS_ALARM = ULOS_ALARM;
})(window);
