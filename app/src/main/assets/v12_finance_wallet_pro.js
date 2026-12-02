/* ==========================================================================
   ULTIMATE LIFE OS V12.6 — MICRO-PRECISION FINANCE & WALLET PRO ENGINE
   File: app/src/main/assets/v12_finance_wallet_pro.js
   Upgraded from Dart/Flutter FinanceController blueprint into a full-featured,
   zero-edit Android WebView module:
     - TransactionType: income | expense | transfer (with optional transfer fee)
     - AccountType: Cash | bKash | Nagad | Rocket | NexusPay (Bank)
     - Exact Account-Wise Balances (handles income, expense, transfer-in, transfer-out & fee)
     - Monthly Filter (YYYY-MM), Savings Rate %, Category Budgets & Over-Budget Alerts (80%/100%)
     - Pure CSS Visual Category Breakdown Chart (Zero external chart library needed)
     - Search, Filter, Delete Transaction & Goal Trackers (Daughter Fund + Emergency Fund)
     - CSV Export + Full Gemini AI Cashflow Audit Integration
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY_FIN = "ulos_finance_wallet_pro_v1";

  const ACCOUNT_TYPES = [
    { id: "cash", label: "Cash", icon: "💵" },
    { id: "bkash", label: "bKash", icon: "🩷" },
    { id: "nagad", label: "Nagad", icon: "🧡" },
    { id: "rocket", label: "Rocket", icon: "💜" },
    { id: "bank", label: "NexusPay / Bank", icon: "🏦" }
  ];

  const DEFAULT_CATEGORIES = [
    "Food",
    "Family Support",
    "Transport",
    "Personal",
    "Bills & Recharge",
    "Health & Gym",
    "Savings",
    "Emergency Fund",
    "Daughter Future Fund",
    "Salary",
    "Extra Income"
  ];

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function currentMonthStr() {
    return new Date().toISOString().slice(0, 7); // YYYY-MM
  }

  function fmtTk(n) {
    const num = Number(n || 0);
    return (num < 0 ? "-৳" : "৳") + Math.abs(num).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  }

  function typingIn(id) {
    const el = document.activeElement;
    if (!el || !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return false;
    const box = document.getElementById(id);
    return !!(box && box.contains(el));
  }

  function toast(title, msg) {
    if (global.ULOS && ULOS.bus && typeof ULOS.bus.emit === "function") {
      ULOS.bus.emit("toast", { title: title, msg: msg });
    }
    if (global.ULOS && ULOS.native && typeof ULOS.native.notify === "function") {
      try { ULOS.native.notify(title, msg); } catch (_) {}
    }
  }

  // ========================================================================
  // 1. STATE INITIALIZATION & PERSISTENCE
  // ========================================================================
  function getDefaultFinanceState() {
    return {
      selectedMonth: currentMonthStr(),
      transactions: [],
      // { id, title, amount, fee, type: 'income'|'expense'|'transfer', category, account, toAccount, date, note }
      categoryBudgets: {
        "Food": 5000,
        "Transport": 3000,
        "Personal": 2500,
        "Family Support": 12000
      },
      goals: {
        daughterFuture: { target: 200000, label: "Daughter Future Fund" },
        emergencyFund: { target: 100000, label: "Emergency Fund" }
      }
    };
  }

  function ensureFinanceState() {
    if (!global.ULOS) {
      global.ULOS = {
        state: {},
        save: function () {
          try { localStorage.setItem("ULOS_STATE_V11", JSON.stringify(ULOS.state)); } catch (_) {}
        },
        addXP: function (pts, label) {
          if (!ULOS.state.rpg) ULOS.state.rpg = { xp: 0, level: 1, streak: 1 };
          ULOS.state.rpg.xp = (ULOS.state.rpg.xp || 0) + pts;
          ULOS.state.rpg.level = Math.floor(ULOS.state.rpg.xp / 100) + 1;
          ULOS.save();
          toast("+" + pts + " XP", label || "Finance Updated");
        },
        bus: { _e: {}, on: function (k, f) { (this._e[k] = this._e[k] || []).push(f); }, emit: function (k, d) { (this._e[k] || []).forEach(function (f) { try { f(d); } catch (_) {} }); } },
        native: {}
      };
    }
    if (!ULOS.state || typeof ULOS.state !== "object") ULOS.state = {};

    if (!ULOS.state.financePro || !Array.isArray(ULOS.state.financePro.transactions)) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_FIN);
        ULOS.state.financePro = saved ? JSON.parse(saved) : getDefaultFinanceState();
      } catch (_) {
        ULOS.state.financePro = getDefaultFinanceState();
      }
    }

    const fp = ULOS.state.financePro;
    if (!fp.selectedMonth) fp.selectedMonth = currentMonthStr();
    if (!Array.isArray(fp.transactions)) fp.transactions = [];
    if (!fp.categoryBudgets || typeof fp.categoryBudgets !== "object") fp.categoryBudgets = {};
    if (!fp.goals || typeof fp.goals !== "object") fp.goals = getDefaultFinanceState().goals;
  }

  function saveFinance() {
    ensureFinanceState();
    try {
      localStorage.setItem(STORAGE_KEY_FIN, JSON.stringify(ULOS.state.financePro));
    } catch (_) {}
    if (typeof ULOS.save === "function") ULOS.save();
  }

  // ========================================================================
  // 2. OPTIMIZED FINANCE CONTROLLER ENGINE
  // ========================================================================
  const FinanceEngine = {
    getAllTx: function () {
      ensureFinanceState();
      return ULOS.state.financePro.transactions;
    },

    getTxByMonth: function (monthStr) {
      const all = this.getAllTx();
      if (!monthStr || monthStr === "ALL") return all;
      return all.filter(function (t) {
        return String(t.date || "").slice(0, 7) === monthStr;
      });
    },

    // Exact totals for a given month (or ALL)
    getTotals: function (monthStr) {
      const list = this.getTxByMonth(monthStr);
      let income = 0, expense = 0, transferFees = 0, saved = 0;

      list.forEach(function (t) {
        const amt = Number(t.amount || 0);
        const fee = Number(t.fee || 0);
        if (t.type === "income") {
          income += amt;
        } else if (t.type === "expense") {
          expense += amt;
          if (t.category === "Savings" || t.category === "Emergency Fund" || t.category === "Daughter Future Fund") {
            saved += amt;
          }
        } else if (t.type === "transfer") {
          transferFees += fee;
        }
      });

      const totalOutflow = expense + transferFees;
      const netBalance = income - totalOutflow;
      const savingsRate = income > 0 ? Math.round(((saved + Math.max(0, netBalance)) / income) * 100) : 0;

      return {
        income: income,
        expense: expense,
        transferFees: transferFees,
        totalOutflow: totalOutflow,
        netBalance: netBalance,
        saved: saved,
        savingsRate: Math.min(100, Math.max(0, savingsRate))
      };
    },

    // Exact Lifetime Account Balance (Income + Transfer-In - Expense - Transfer-Out - Fee)
    getBalanceByAccount: function (accountId) {
      const all = this.getAllTx();
      let bal = 0;
      all.forEach(function (t) {
        const amt = Number(t.amount || 0);
        const fee = Number(t.fee || 0);
        if (t.type === "income" && t.account === accountId) {
          bal += amt;
        } else if (t.type === "expense" && t.account === accountId) {
          bal -= amt;
        } else if (t.type === "transfer") {
          if (t.account === accountId) bal -= (amt + fee);
          if (t.toAccount === accountId) bal += amt;
        }
      });
      return bal;
    },

    getTotalWalletBalance: function () {
      let sum = 0;
      ACCOUNT_TYPES.forEach(function (a) {
        sum += FinanceEngine.getBalanceByAccount(a.id);
      });
      return sum;
    },

    // Expense by category for month
    getExpenseByCategory: function (category, monthStr) {
      return this.getTxByMonth(monthStr)
        .filter(function (t) { return t.type === "expense" && t.category === category; })
        .reduce(function (s, t) { return s + Number(t.amount || 0); }, 0);
    },

    // Category Breakdown Map sorted descending
    getCategoryBreakdown: function (monthStr) {
      const map = {};
      this.getTxByMonth(monthStr).forEach(function (t) {
        if (t.type !== "expense") return;
        const cat = t.category || "Other";
        map[cat] = (map[cat] || 0) + Number(t.amount || 0);
      });
      return Object.keys(map)
        .map(function (k) { return { category: k, amount: map[k] }; })
        .sort(function (a, b) { return b.amount - a.amount; });
    },

    // Budget status checker: SAFE | WARNING (>=80%) | OVER (>100%)
    getBudgetStatus: function (category, monthStr) {
      ensureFinanceState();
      const limit = Number(ULOS.state.financePro.categoryBudgets[category] || 0);
      const spent = this.getExpenseByCategory(category, monthStr);
      if (limit <= 0) return { limit: 0, spent: spent, pct: 0, status: "NO_LIMIT" };
      const pct = Math.round((spent / limit) * 100);
      const status = spent > limit ? "OVER" : (pct >= 80 ? "WARNING" : "SAFE");
      return { limit: limit, spent: spent, remaining: limit - spent, pct: pct, status: status };
    },

    getLifetimeCategoryTotal: function (category) {
      return this.getAllTx()
        .filter(function (t) { return t.type === "expense" && t.category === category; })
        .reduce(function (s, t) { return s + Number(t.amount || 0); }, 0);
    }
  };

  // ========================================================================
  // 3. UI STATE & RENDERER
  // ========================================================================
  let activeSubTab = "entry"; // 'entry' | 'wallets' | 'budgets' | 'analytics' | 'history'
  let txFormType = "expense"; // 'income' | 'expense' | 'transfer'
  let historyFilterAccount = "ALL";
  let historySearch = "";

  function renderFinanceProCard() {
    const home = document.getElementById("tab-home");
    if (!home || typingIn("ulosV126FinanceWalletPro")) return;
    ensureFinanceState();

    let box = document.getElementById("ulosV126FinanceWalletPro");
    if (!box) {
      box = document.createElement("div");
      box.id = "ulosV126FinanceWalletPro";
      box.className = "card";
      box.style.borderColor = "#10b981";
      home.insertBefore(box, home.firstChild);
    }

    const fp = ULOS.state.financePro;
    const month = fp.selectedMonth;
    const totals = FinanceEngine.getTotals(month);
    const totalWalletBal = FinanceEngine.getTotalWalletBalance();

    // Check over-budget count
    const budgetCats = Object.keys(fp.categoryBudgets);
    const overAlerts = budgetCats.filter(function (c) {
      return FinanceEngine.getBudgetStatus(c, month).status === "OVER";
    });

    let bodyHtml = "";

    // --- SUB-TAB 1: QUICK TRANSACTION ENTRY ---
    if (activeSubTab === "entry") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="display:flex;gap:4px;margin-bottom:8px;">
            <button class="btn btn-sm ${txFormType === "expense" ? "btn-purple" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTxType('expense')">🔴 Expense</button>
            <button class="btn btn-sm ${txFormType === "income" ? "btn-green" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTxType('income')">🟢 Income</button>
            <button class="btn btn-sm ${txFormType === "transfer" ? "" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTxType('transfer')">🔄 Transfer</button>
          </div>

          <div class="grid-2">
            <input id="fpTitle" placeholder="${txFormType === "transfer" ? "Transfer Title (e.g. Bank to bKash)" : "Title (e.g. Grocery Bazar, Salary)"}" />
            <input id="fpAmount" type="number" step="0.01" placeholder="Amount (৳)" />
          </div>

          <div class="grid-2">
            <select id="fpAccount">
              ${ACCOUNT_TYPES.map(function (a) {
                return `<option value="${a.id}">${a.icon} ${txFormType === "transfer" ? "From: " : ""}${esc(a.label)}</option>`;
              }).join("")}
            </select>
            ${txFormType === "transfer" ? `
              <select id="fpToAccount">
                ${ACCOUNT_TYPES.map(function (a, i) {
                  return `<option value="${a.id}" ${i === 1 ? "selected" : ""}>${a.icon} To: ${esc(a.label)}</option>`;
                }).join("")}
              </select>
            ` : `
              <select id="fpCategory">
                ${DEFAULT_CATEGORIES.map(function (c) {
                  const sel = (txFormType === "income" && c === "Salary") || (txFormType === "expense" && c === "Food");
                  return `<option value="${esc(c)}" ${sel ? "selected" : ""}>${esc(c)}</option>`;
                }).join("")}
              </select>
            `}
          </div>

          <div class="grid-2">
            ${txFormType === "transfer"
              ? `<input id="fpFee" type="number" step="0.01" placeholder="Cashout / Transfer Fee (৳, optional)" />`
              : `<input id="fpDate" type="date" value="${new Date().toISOString().slice(0, 10)}" />`
            }
            <input id="fpNote" placeholder="Short Note (optional)" />
          </div>

          <button class="btn btn-sm btn-green btn-full" style="margin-top:4px;" onclick="ULOS_FIN_PRO.addTx()">
            ✅ Save ${txFormType.toUpperCase()} Transaction (+10 XP)
          </button>
        </div>
      `;
    }

    // --- SUB-TAB 2: WALLETS & GOALS ---
    else if (activeSubTab === "wallets") {
      const daughterSaved = FinanceEngine.getLifetimeCategoryTotal("Daughter Future Fund");
      const daughterTarget = Number(fp.goals?.daughterFuture?.target || 200000);
      const daughterPct = Math.min(100, Math.round((daughterSaved / Math.max(1, daughterTarget)) * 100));

      const emergSaved = FinanceEngine.getLifetimeCategoryTotal("Emergency Fund");
      const emergTarget = Number(fp.goals?.emergencyFund?.target || 100000);
      const emergPct = Math.min(100, Math.round((emergSaved / Math.max(1, emergTarget)) * 100));

      bodyHtml = `
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:8px;">
          ${ACCOUNT_TYPES.map(function (a) {
            const bal = FinanceEngine.getBalanceByAccount(a.id);
            return `
              <div style="background:var(--card2);padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);">
                <div style="font-size:11px;opacity:0.8;">${a.icon} ${esc(a.label)}</div>
                <div style="font-weight:800;font-size:14px;color:${bal < 0 ? "#f87171" : "#34d399"};">${fmtTk(bal)}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:6px;">🎯 Savings Goals Progress</div>
          <div style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;">
              <span>👧 Daughter Future Fund</span>
              <strong>${fmtTk(daughterSaved)} / ${fmtTk(daughterTarget)} (${daughterPct}%)</strong>
            </div>
            <div style="height:7px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;margin-top:3px;">
              <div style="width:${daughterPct}%;height:100%;background:#a855f7;"></div>
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;">
              <span>🛡️ Emergency Fund</span>
              <strong>${fmtTk(emergSaved)} / ${fmtTk(emergTarget)} (${emergPct}%)</strong>
            </div>
            <div style="height:7px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;margin-top:3px;">
              <div style="width:${emergPct}%;height:100%;background:#10b981;"></div>
            </div>
          </div>
        </div>
      `;
    }

    // --- SUB-TAB 3: CATEGORY BUDGETS & ALERTS ---
    else if (activeSubTab === "budgets") {
      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;margin-bottom:8px;font-size:12px;">
          <div style="font-weight:700;margin-bottom:4px;">⚙️ Set Monthly Category Budget</div>
          <div class="grid-2">
            <select id="fpBudCat">
              ${DEFAULT_CATEGORIES.filter(function (c) { return c !== "Salary" && c !== "Extra Income"; }).map(function (c) {
                return `<option value="${esc(c)}">${esc(c)}</option>`;
              }).join("")}
            </select>
            <input id="fpBudLimit" type="number" step="100" placeholder="Monthly Limit (৳)" />
          </div>
          <button class="btn btn-sm btn-green btn-full" onclick="ULOS_FIN_PRO.saveBudget()">Save Budget Limit</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
          ${budgetCats.length ? budgetCats.map(function (cat) {
            const st = FinanceEngine.getBudgetStatus(cat, month);
            const barColor = st.status === "OVER" ? "#ef4444" : (st.status === "WARNING" ? "#f59e0b" : "#10b981");
            const badge = st.status === "OVER" ? "🔴 OVER BUDGET!" : (st.status === "WARNING" ? "🟡 80%+ WARN" : "🟢 SAFE");
            return `
              <div style="background:var(--card2);padding:8px;border-radius:8px;border-left:4px solid ${barColor};">
                <div style="display:flex;justify-content:space-between;font-weight:700;">
                  <span>${esc(cat)}</span>
                  <span>${badge} (${st.pct}%)</span>
                </div>
                <div class="muted">Spent: <strong>${fmtTk(st.spent)}</strong> / Limit: ${fmtTk(st.limit)} | Left: ${fmtTk(st.remaining)}</div>
                <div style="height:6px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;margin-top:4px;">
                  <div style="width:${Math.min(100, st.pct)}%;height:100%;background:${barColor};"></div>
                </div>
              </div>
            `;
          }).join("") : '<div class="muted">এখনো কোনো বাজেট সেট করা হয়নি।</div>'}
        </div>
      `;
    }

    // --- SUB-TAB 4: ANALYTICS & BREAKDOWN CHART ---
    else if (activeSubTab === "analytics") {
      const breakdown = FinanceEngine.getCategoryBreakdown(month);
      const maxAmt = breakdown.length ? breakdown[0].amount : 1;
      const totalExp = totals.expense || 1;

      bodyHtml = `
        <div style="background:var(--card2);padding:10px;border-radius:10px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:6px;">
            <span>📊 Category Breakdown (${esc(month)})</span>
            <span>Savings Rate: ${totals.savingsRate}%</span>
          </div>
          ${breakdown.length ? breakdown.map(function (item) {
            const sharePct = Math.round((item.amount / totalExp) * 100);
            const barW = Math.max(4, Math.round((item.amount / maxAmt) * 100));
            return `
              <div style="margin-bottom:6px;">
                <div style="display:flex;justify-content:space-between;">
                  <span>${esc(item.category)}</span>
                  <strong>${fmtTk(item.amount)} (${sharePct}%)</strong>
                </div>
                <div style="height:7px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;margin-top:2px;">
                  <div style="width:${barW}%;height:100%;background:#38bdf8;"></div>
                </div>
              </div>
            `;
          }).join("") : '<div class="muted">এই মাসে এখনো কোনো খরচের রেকর্ড নেই।</div>'}

          <div class="grid-2" style="margin-top:8px;">
            <button class="btn btn-sm btn-purple" onclick="ULOS_FIN_PRO.askGeminiAudit()">🤖 Gemini Budget Audit</button>
            <button class="btn btn-sm btn-sec" onclick="ULOS_FIN_PRO.exportCSV()">⬇️ Export CSV</button>
          </div>
        </div>
      `;
    }

    // --- SUB-TAB 5: SEARCHABLE HISTORY LEDGER ---
    else if (activeSubTab === "history") {
      const list = FinanceEngine.getTxByMonth(month).filter(function (t) {
        const accOk = historyFilterAccount === "ALL" || t.account === historyFilterAccount || t.toAccount === historyFilterAccount;
        const q = historySearch.toLowerCase();
        const txtOk = !q || (String(t.title || "").toLowerCase().indexOf(q) !== -1) || (String(t.category || "").toLowerCase().indexOf(q) !== -1) || (String(t.note || "").toLowerCase().indexOf(q) !== -1);
        return accOk && txtOk;
      });

      bodyHtml = `
        <div class="grid-2" style="margin-bottom:6px;">
          <input id="fpSearch" value="${esc(historySearch)}" oninput="ULOS_FIN_PRO.setSearch(this.value)" placeholder="Search title/category..." />
          <select onchange="ULOS_FIN_PRO.setAccFilter(this.value)">
            <option value="ALL" ${historyFilterAccount === "ALL" ? "selected" : ""}>All Wallets</option>
            ${ACCOUNT_TYPES.map(function (a) {
              return `<option value="${a.id}" ${historyFilterAccount === a.id ? "selected" : ""}>${esc(a.label)}</option>`;
            }).join("")}
          </select>
        </div>
        <div style="max-height:240px;overflow:auto;display:flex;flex-direction:column;gap:5px;font-size:12px;">
          ${list.length ? list.slice(0, 30).map(function (t) {
            const sign = t.type === "income" ? "🟢 +" : (t.type === "expense" ? "🔴 -" : "🔄 ");
            const accInfo = t.type === "transfer" ? (t.account + " → " + t.toAccount + (t.fee ? " (Fee ৳" + t.fee + ")" : "")) : (t.account + " • " + t.category);
            return `
              <div style="background:var(--card2);padding:7px 9px;border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <div>
                  <div style="font-weight:700;">${esc(t.title)}</div>
                  <div class="muted">${esc(t.date)} | ${esc(accInfo)}${t.note ? " | " + esc(t.note) : ""}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-weight:800;">${sign}${fmtTk(t.amount)}</div>
                  <button class="btn btn-sm btn-sec" style="padding:2px 6px;font-size:10px;margin-top:2px;" onclick="ULOS_FIN_PRO.deleteTx('${esc(t.id)}')">🗑️</button>
                </div>
              </div>
            `;
          }).join("") : '<div class="muted">কোনো ট্রানজ্যাকশন পাওয়া যায়নি।</div>'}
        </div>
      `;
    }

    box.innerHTML = `
      <div class="card-title">
        <span>💳 MICRO-PRECISION FINANCE & WALLET PRO</span>
        <span class="pill">Total: ${fmtTk(totalWalletBal)}</span>
      </div>

      ${overAlerts.length ? `
        <div style="background:rgba(239,68,68,0.18);border:1px solid #ef4444;color:#fecaca;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:700;margin-bottom:8px;">
          ⚠️ Over-Budget Alert (${esc(month)}): ${esc(overAlerts.join(", "))}
        </div>
      ` : ""}

      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
        <span class="muted">Month Filter:</span>
        <input type="month" value="${esc(month)}" onchange="ULOS_FIN_PRO.setMonth(this.value)" style="width:145px;padding:4px 8px;" />
      </div>

      <div class="grid-4" style="margin-bottom:8px;">
        <div class="stat-box"><div class="stat-val" style="color:#34d399;">${fmtTk(totals.income)}</div><div class="stat-lbl">Income</div></div>
        <div class="stat-box"><div class="stat-val" style="color:#f87171;">${fmtTk(totals.totalOutflow)}</div><div class="stat-lbl">Outflow</div></div>
        <div class="stat-box"><div class="stat-val">${fmtTk(totals.netBalance)}</div><div class="stat-lbl">Monthly Net</div></div>
        <div class="stat-box"><div class="stat-val">${totals.savingsRate}%</div><div class="stat-lbl">Save Rate</div></div>
      </div>

      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
        <button class="btn btn-sm ${activeSubTab === "entry" ? "" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTab('entry')">➕ Entry</button>
        <button class="btn btn-sm ${activeSubTab === "wallets" ? "" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTab('wallets')">👛 Wallets</button>
        <button class="btn btn-sm ${activeSubTab === "budgets" ? "" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTab('budgets')">🎯 Budgets</button>
        <button class="btn btn-sm ${activeSubTab === "analytics" ? "" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTab('analytics')">📊 Charts</button>
        <button class="btn btn-sm ${activeSubTab === "history" ? "" : "btn-sec"}" onclick="ULOS_FIN_PRO.setTab('history')">📜 Ledger</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ========================================================================
  // 4. PUBLIC API (window.ULOS_FIN_PRO)
  // ========================================================================
  const ULOS_FIN_PRO = {
    engine: FinanceEngine,

    setTab: function (t) { activeSubTab = t; renderFinanceProCard(); },
    setTxType: function (t) { txFormType = t; renderFinanceProCard(); },
    setMonth: function (m) {
      ensureFinanceState();
      ULOS.state.financePro.selectedMonth = m || currentMonthStr();
      saveFinance();
      renderFinanceProCard();
    },
    setSearch: function (val) { historySearch = val || ""; renderFinanceProCard(); },
    setAccFilter: function (acc) { historyFilterAccount = acc || "ALL"; renderFinanceProCard(); },

    addTx: function () {
      ensureFinanceState();
      const title = (document.getElementById("fpTitle")?.value || "").trim();
      const amount = parseFloat(document.getElementById("fpAmount")?.value || 0);
      const account = document.getElementById("fpAccount")?.value || "cash";
      const toAccount = document.getElementById("fpToAccount")?.value || "";
      const category = txFormType === "transfer" ? "Transfer" : (document.getElementById("fpCategory")?.value || "Food");
      const fee = txFormType === "transfer" ? Math.max(0, parseFloat(document.getElementById("fpFee")?.value || 0)) : 0;
      const date = document.getElementById("fpDate")?.value || new Date().toISOString().slice(0, 10);
      const note = (document.getElementById("fpNote")?.value || "").trim();

      if (!amount || amount <= 0) return toast("Finance Pro", "সঠিক টাকার পরিমাণ (Amount) লিখুন।");
      if (txFormType === "transfer" && account === toAccount) {
        return toast("Transfer Error", "From এবং To অ্যাকাউন্ট আলাদা হতে হবে।");
      }

      const tx = {
        id: "tx_" + Date.now(),
        title: title || (txFormType === "transfer" ? (account + " → " + toAccount) : category),
        amount: amount,
        fee: fee,
        type: txFormType,
        category: category,
        account: account,
        toAccount: txFormType === "transfer" ? toAccount : null,
        date: date,
        note: note
      };

      ULOS.state.financePro.transactions.unshift(tx);
      saveFinance();
      ULOS.addXP(10, "Finance " + txFormType);

      // Immediate Over-Budget Check
      if (tx.type === "expense") {
        const bSt = FinanceEngine.getBudgetStatus(tx.category, tx.date.slice(0, 7));
        if (bSt.status === "OVER") {
          toast("⚠️ Over Budget!", tx.category + " বাজেট ছাড়িয়ে গেছে (" + fmtTk(bSt.spent) + " / " + fmtTk(bSt.limit) + ")");
        }
      }

      renderFinanceProCard();
    },

    deleteTx: function (id) {
      ensureFinanceState();
      if (!confirm("এই ট্রানজ্যাকশনটি মুছে ফেলবেন?")) return;
      ULOS.state.financePro.transactions = ULOS.state.financePro.transactions.filter(function (t) { return t.id !== id; });
      saveFinance();
      renderFinanceProCard();
      toast("Deleted", "ট্রানজ্যাকশন মুছে ফেলা হয়েছে।");
    },

    saveBudget: function () {
      ensureFinanceState();
      const cat = document.getElementById("fpBudCat")?.value;
      const limit = parseFloat(document.getElementById("fpBudLimit")?.value || 0);
      if (!cat || limit <= 0) return toast("Budget", "সঠিক ক্যাটাগরি ও বাজেট লিমিট দিন।");
      ULOS.state.financePro.categoryBudgets[cat] = limit;
      saveFinance();
      renderFinanceProCard();
      toast("Budget Set", cat + " লিমিট " + fmtTk(limit) + " সেট হয়েছে!");
    },

    exportCSV: function () {
      const list = FinanceEngine.getAllTx();
      const headers = ["ID", "Date", "Type", "Title", "Category", "Account", "ToAccount", "Amount", "Fee", "Note"];
      const rows = list.map(function (t) {
        return [
          t.id, t.date, t.type, '"' + (t.title || "") + '"', '"' + (t.category || "") + '"',
          t.account, t.toAccount || "", t.amount, t.fee || 0, '"' + (t.note || "") + '"'
        ].join(",");
      });
      const csv = [headers.join(",")].concat(rows).join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(csv).catch(function () {});
      try {
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "Finance_Wallet_Pro_" + new Date().toISOString().slice(0, 10) + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (_) {}
      toast("CSV Ready", "ফিন্যান্স রিপোর্ট ডাউনলোড ও কপি হয়েছে!");
    },

    askGeminiAudit: function () {
      const fp = ULOS.state.financePro;
      const month = fp.selectedMonth;
      const totals = FinanceEngine.getTotals(month);
      const breakdown = FinanceEngine.getCategoryBreakdown(month)
        .map(function (x) { return x.category + ": ৳" + x.amount; })
        .join(", ");
      const promptTxt =
        "আমার " + month + " মাসের ফিন্যান্স অডিট করুন: Income ৳" + totals.income +
        ", Expense ৳" + totals.expense + ", Transfer Fee ৳" + totals.transferFees +
        ", Net ৳" + totals.netBalance + ", Savings Rate " + totals.savingsRate +
        "%. Category Breakdown: [" + (breakdown || "None") +
        "]. কোথায় খরচ কমিয়ে Daughter Future Fund ও Emergency Fund দ্রুত বাড়ানো যাবে?";

      if (global.ULOS_MICRO && typeof ULOS_MICRO.askGemini === "function") {
        const box = document.getElementById("v125GeminiPrompt");
        if (box) box.value = promptTxt;
        if (typeof global.switchTab === "function") global.switchTab("ai");
        ULOS_MICRO.askGemini();
      } else {
        const aiInput = document.getElementById("aiQuery");
        if (aiInput) aiInput.value = promptTxt;
        if (typeof global.switchTab === "function") global.switchTab("ai");
        toast("Gemini Audit", "প্রম্পট প্রস্তুত হয়েছে!");
      }
    }
  };

  function hookHealthCheckFin() {
    const prev = global.runHealthCheck;
    if (typeof prev !== "function" || prev._v126FinHooked) return;
    const next = function () {
      prev();
      const out = document.getElementById("healthOut");
      if (out && out.innerHTML.indexOf("v12_finance_wallet_pro.js") === -1) {
        out.innerHTML = out.innerHTML + "<br>✅ v12_finance_wallet_pro.js (Wallets + Transfer/Fee + Budgets + Charts)";
      }
    };
    next._v126FinHooked = true;
    global.runHealthCheck = next;
  }

  if (global.ULOS && ULOS.bus && typeof ULOS.bus.on === "function") {
    ULOS.bus.on("ready", renderFinanceProCard);
    ULOS.bus.on("state:updated", renderFinanceProCard);
  }
  setTimeout(function () {
    renderFinanceProCard();
    hookHealthCheckFin();
  }, 280);
  setInterval(renderFinanceProCard, 4000);

  global.ULOS_FIN_PRO = ULOS_FIN_PRO;
})(window);
