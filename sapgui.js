/* =====================================================================
   Basis Buddy — Interactive SAP GUI Work Environment Simulator
   Type any SAP Basis T-code (e.g. SM50, SU01, STMS, ST22) & see real O/P!
   ===================================================================== */

const sapSim = {
  sid: "PRD",
  client: "300",
  currentTcode: "MENU",
  history: [],
  statusType: "s", // s = success/info, w = warn, e = error
  statusMsg: "Welcome to SAP Easy Access! Type a T-code above (try SM50, SU01, STMS, ST22) and press Enter.",
  bannerMessage: "",
  selectedDump: null,
  selectedTrLog: null,
  selectedJobLog: null,
  users: {
    ADMIN: { full: "Alex Basis Admin", dept: "IT Basis", locked: false, validTo: "31.12.2099", roles: ["Z_BASIS_ADMIN", "Z_ROLE_MANAGER"], lastLogon: "Today 08:05" },
    MAYA: { full: "Maya Baker", dept: "Cookie Sales", locked: false, validTo: "31.12.2027", roles: ["Z_ROLE_CASHIER"], lastLogon: "Today 09:12" },
    TOM: { full: "Tom Chef", dept: "Kitchen", locked: true, validTo: "31.12.2027", roles: ["Z_ROLE_CHEF"], lastLogon: "Yesterday 17:40" },
    LEARNER: { full: "Basis Buddy Learner", dept: "Training", locked: false, validTo: "31.12.2099", roles: ["Z_ROLE_BASIS_VIEW"], lastLogon: "Now!" }
  },
  su01Current: "MAYA",
  transports: [
    { tr: "DEVK900101", owner: "DEV_BOB", type: "Workbench", desc: "Holiday cookie discount button", status: "Imported", rc: 0, log: "All 14 objects activated cleanly. RC=0 (Success!)." },
    { tr: "DEVK900102", owner: "DEV_SIA", type: "Customizing", desc: "New bakery store label settings", status: "Imported", rc: 4, log: "Warning: 1 old label table skipped (harmless). RC=4 (Check warning)." },
    { tr: "DEVK900103", owner: "DEV_RAY", type: "Workbench", desc: "Fix oven timer screen bug", status: "Ready", rc: null, log: "Waiting in Import Queue. Click 'Import Truck' to move it!" },
    { tr: "DEVK900104", owner: "DEV_BOB", type: "Workbench", desc: "Broken test report draft", status: "Error", rc: 8, log: "ERROR: Syntax error in line 42 (missing semicolon!). Ask DEV_BOB to fix in DEV!" }
  ],
  locks: [
    { id: 1, user: "MAYA", client: "300", time: "Today 10:15", table: "VBAK (Order #4412)", mode: "E (Exclusive)", age: "12 mins", stale: false },
    { id: 2, user: "TOM", client: "300", time: "2 days ago!", table: "MARA (Cookie Mix)", mode: "E (Exclusive)", age: "48 hours", stale: true }
  ],
  jobs: [
    { name: "SAP_REORG_JOBS", prog: "RSBTCDEL2", user: "BTC_USER", start: "01:00 AM", status: "Finished", dur: "42 s", log: "Job started -> Deleted 182 old finished job logs -> Job finished cleanly!" },
    { name: "SAP_REORG_SPOOL", prog: "RSPO1041", user: "BTC_USER", start: "01:30 AM", status: "Finished", dur: "18 s", log: "Job started -> Cleaned 45 old spool baskets -> Job finished cleanly!" },
    { name: "COOKIE_SALES_NIGHT", prog: "Z_DAILY_SALES", user: "BTC_USER", start: "02:00 AM", status: "Cancelled", dur: "12 s", log: "ERROR: Printer WH01 unreachable! Check SP01 / SPAD, then re-run job." },
    { name: "BACKUP_DB_VERIFY", prog: "BRCONNECT", user: "BTC_USER", start: "03:00 AM", status: "Released", dur: "-", log: "Alarm clock is ON! Waiting for 03:00 AM." },
    { name: "WEEKLY_STOCK_CHECK", prog: "Z_STOCK_SUM", user: "BTC_USER", start: "Not set", status: "Scheduled", dur: "-", log: "Sleeping! No start time yet (Scheduled only)." }
  ],
  spools: [
    { id: "4102", title: "Invoice #8812", owner: "MAYA", device: "LOCL", pages: 2, status: "Compl." },
    { id: "4103", title: "Cookie Labels", owner: "TOM", device: "WH01", pages: 12, status: "Error" },
    { id: "4104", title: "Daily Totals", owner: "ADMIN", device: "PDF1", pages: 5, status: "Compl." },
    { id: "4105", title: "Box Slip #99", owner: "MAYA", device: "INV2", pages: 1, status: "Waiting" }
  ],
  dumps: [
    {
      id: "d1",
      time: "Today 09:42",
      name: "TIME_OUT",
      user: "MAYA",
      prog: "Z_BIG_COOKIE_REPORT",
      plain: "Maya asked SAP to load ALL orders from the last 10 years! The robot ran out of its 10-minute timer and stopped safely.",
      fix: "Tell Maya to pick a shorter date range (like 'Last 30 days') or run it as a Background Job (SM36)!"
    },
    {
      id: "d2",
      time: "Yesterday 16:18",
      name: "TSV_TNEW_PAGE_ALLOC_FAILED",
      user: "TOM",
      prog: "Z_HUGE_EXPORT",
      plain: "The robot's table ran out of memory trying to hold too many rows all at once.",
      fix: "Add a smaller filter or ask the developer to process rows in smaller batches."
    }
  ],
  rfcs: [
    { dest: "DEV_TO_QAS", type: "3 (ABAP)", target: "sap-qas-01", status: "Not tested" },
    { dest: "PRD_TO_BW", type: "3 (ABAP)", target: "sap-bw-01", status: "Not tested" },
    { dest: "HTTP_CLOUD_BTP", type: "G (HTTP)", target: "api.btp.cloud", status: "Not tested" },
    { dest: "SAPOSS", type: "3 (ABAP)", target: "saprouter", status: "Not tested" }
  ],
  wps: [
    { no: 0, type: "DIA", pid: 1401, status: "Waiting", time: "0", user: "-", prog: "-", action: "-" },
    { no: 1, type: "DIA", pid: 1402, status: "Running", time: "4", user: "MAYA", prog: "SAPMV45A", action: "Read VBAK" },
    { no: 2, type: "DIA", pid: 1403, status: "Waiting", time: "0", user: "-", prog: "-", action: "-" },
    { no: 3, type: "BTC", pid: 1404, status: "Running", time: "22", user: "BTC_USER", prog: "RSBTCDEL2", action: "Clean logs" },
    { no: 4, type: "UPD", pid: 1405, status: "Waiting", time: "0", user: "-", prog: "-", action: "-" },
    { no: 5, type: "ENQ", pid: 1406, status: "Waiting", time: "0", user: "-", prog: "-", action: "Lock Table" },
    { no: 6, type: "SPO", pid: 1407, status: "Waiting", time: "0", user: "-", prog: "-", action: "-" }
  ],
  params: [
    { name: "rdisp/wp_no_dia", val: "12", dyn: "No (Restart)", desc: "How many Fast Waiter (DIA) robots live in this kitchen." },
    { name: "rdisp/wp_no_btc", val: "6", dyn: "No (Restart)", desc: "How many Night Owl (BTC) robots run alarm-clock chores." },
    { name: "rdisp/max_wprun_time", val: "600", dyn: "Yes (Live!)", desc: "Max seconds (10 min) a DIA robot can run before stopping (TIME_OUT)." },
    { name: "login/min_password_lng", val: "10", dyn: "Yes (Live!)", desc: "Minimum password length — keeps badges safe!" },
    { name: "login/fails_to_user_lock", val: "5", dyn: "Yes (Live!)", desc: "Wrong password tries before SU01 locks the user badge!" }
  ],
  recent: ["SM50", "SU01", "STMS", "ST22", "SM37", "DB02"]
};

const QUICK_GROUPS = [
  { name: "⭐ Basics & Health", codes: ["SICK", "SM50", "SM66", "SM51", "AL08", "SM04", "SM21", "ST22"] },
  { name: "🔐 Users & Locks", codes: ["SU01", "SU10", "PFCG", "SU53", "SUIM", "SM12", "SM13"] },
  { name: "🚚 Moves & Jobs", codes: ["STMS", "SE09", "SM36", "SM37", "SCC4", "SCCL"] },
  { name: "🖨️ Print & DB", codes: ["SPAD", "SP01", "DB02", "DB12", "DB13", "DBACOCKPIT"] },
  { name: "⚡ Speed & Extras", codes: ["ST02", "ST03N", "ST06", "RZ11", "SM59", "SNOTE", "SPAM", "SCOT", "SLICENSE", "SM02"] }
];

function execSapCommand(rawInput) {
  let cmd = (rawInput || "").trim().toUpperCase();
  if (!cmd) {
    sapSim.statusType = "w";
    sapSim.statusMsg = "Type a T-code first (example: SM50, SU01, STMS, ST22)!";
    return;
  }

  let newSessionNote = "";
  if (cmd === "/N") {
    sapSim.currentTcode = "MENU";
    sapSim.statusType = "s";
    sapSim.statusMsg = "Returned to SAP Easy Access (/n).";
    return;
  }
  if (cmd.startsWith("/O")) {
    cmd = cmd.slice(2).trim();
    newSessionNote = " (Tip: In real SAP, /o opens this in a brand-new window!)";
  } else if (cmd.startsWith("/N")) {
    cmd = cmd.slice(2).trim();
  }

  if (!cmd) {
    sapSim.currentTcode = "MENU";
    sapSim.statusType = "s";
    sapSim.statusMsg = "Ready in SAP Easy Access!";
    return;
  }

  const supported = getSupportedSapCodes();
  if (!supported.includes(cmd)) {
    sapSim.statusType = "e";
    sapSim.statusMsg = `Transaction ${cmd} does not exist in our practice simulator. Try SM50, SU01, STMS, ST22, SM37, DB02, or SP01!`;
    return;
  }

  if (sapSim.currentTcode !== cmd) {
    sapSim.history.push(sapSim.currentTcode);
    if (sapSim.history.length > 20) sapSim.history.shift();
  }

  sapSim.currentTcode = cmd;
  sapSim.selectedDump = null;
  sapSim.selectedTrLog = null;
  sapSim.selectedJobLog = null;
  sapSim.statusType = "s";
  sapSim.statusMsg = `Executed ${cmd} in ${sapSim.sid} (Client ${sapSim.client})${newSessionNote}`;

  if (!sapSim.recent.includes(cmd)) {
    sapSim.recent.unshift(cmd);
    if (sapSim.recent.length > 6) sapSim.recent.pop();
  }

  if (typeof awardLabStar === "function") {
    awardLabStar("sapgui-run", 15);
  }
}

function getSupportedSapCodes() {
  return [
    "MENU", "SICK", "SM50", "SM66", "SM51", "AL08", "SM04", "SM21", "ST22",
    "SM12", "SM13", "SU01", "SU10", "PFCG", "SU53", "SUIM", "STMS", "STMS_IMPORT",
    "SE09", "SE10", "SM36", "SM37", "SPAD", "SP01", "SP02", "DB02", "DB12", "DB13",
    "DBACOCKPIT", "ST02", "ST03N", "ST04", "ST06", "SCC4", "SCCL", "SCC9", "SCC1",
    "SCC3", "RZ10", "RZ11", "SM59", "SCOT", "SLICENSE", "SNOTE", "SPAM", "SAINT", "SM02"
  ];
}

function renderSapGuiView(container, initialCode) {
  if (initialCode) {
    execSapCommand(initialCode);
  }

  const sc = getSapScreen(sapSim.currentTcode);

  container.innerHTML = `
    <div class="lesson-header" style="--lesson-bg:#eef7ff;--lesson-accent:#2563eb">
      <div class="lesson-hero-icon">💻</div>
      <div style="flex:1">
        <span class="lesson-kicker">Practice Work Environment</span>
        <h1>SAP GUI Practice Simulator</h1>
        <p class="lesson-subtitle">Type any Basis T-code in the command bar (just like a real SAP job!) and press <strong>Enter</strong> to see the live output (O/P) + an easy explanation!</p>
      </div>
    </div>

    ${sapSim.bannerMessage ? `
      <div class="sap-broadcast">📢 <strong>System Message (SM02):</strong> ${escapeHtml(sapSim.bannerMessage)}
        <button class="mini-btn" id="sap-clear-banner">Dismiss</button>
      </div>
    ` : ""}

    <div class="sapgui-window">
      <!-- Window Title Bar -->
      <div class="sapgui-titlebar">
        <div class="sapgui-title-left">
          <span class="sap-badge-mini">SAP</span>
          <strong>${escapeHtml(sc.title)}</strong>
        </div>
        <div class="sapgui-sys-switch">
          <label for="sap-sys-select">System:</label>
          <select id="sap-sys-select" aria-label="Choose SAP system">
            <option value="DEV|100" ${sapSim.sid === "DEV" ? "selected" : ""}>DEV (100) — Try-It</option>
            <option value="QAS|200" ${sapSim.sid === "QAS" ? "selected" : ""}>QAS (200) — Test</option>
            <option value="PRD|300" ${sapSim.sid === "PRD" ? "selected" : ""}>PRD (300) — Live</option>
          </select>
        </div>
      </div>

      <!-- Classic SAP Toolbar -->
      <div class="sapgui-toolbar">
        <form id="sap-cmd-form" class="sap-cmd-form" autocomplete="off">
          <button type="submit" class="sap-exec-btn" title="Execute (Enter)">✔</button>
          <input
            type="text"
            id="sap-cmd-input"
            class="sap-cmd-input"
            list="sap-tcode-datalist"
            placeholder="Type T-code e.g. SM50, SU01, STMS, /n..."
            value="${sapSim.currentTcode === "MENU" ? "" : sapSim.currentTcode}"
          />
          <datalist id="sap-tcode-datalist">
            ${getSupportedSapCodes().filter(c => c !== "MENU").map(c => `<option value="${c}"></option>`).join("")}
          </datalist>
        </form>

        <div class="sap-tb-buttons">
          <button class="sap-tb-btn" id="sap-btn-back" title="Back (F3)">⬅ Back</button>
          <button class="sap-tb-btn" id="sap-btn-refresh" title="Refresh (F8)">🔄 Refresh</button>
          <button class="sap-tb-btn" id="sap-btn-home" title="SAP Easy Access (/n)">🏠 Home</button>
        </div>
      </div>

      <!-- Main Body: Easy Access Tree + Screen Output -->
      <div class="sapgui-body">
        <aside class="sapgui-menu">
          <div class="sap-menu-heading">SAP Easy Access</div>
          ${QUICK_GROUPS.map(g => `
            <div class="sap-menu-group">
              <div class="sap-menu-group-title">${g.name}</div>
              <div class="sap-menu-chips">
                ${g.codes.map(c => `
                  <button class="sap-menu-code ${sapSim.currentTcode === c ? "active" : ""}" data-run="${c}">${c}</button>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </aside>

        <section class="sapgui-screen" id="sapgui-screen">
          <div class="sap-screen-header">
            <span class="sap-screen-tcode">${sapSim.currentTcode === "MENU" ? "EASY ACCESS" : sapSim.currentTcode}</span>
            <span class="sap-screen-sid">${sapSim.sid} • Client ${sapSim.client}</span>
          </div>
          <div class="sap-screen-content" id="sap-screen-content">
            ${sc.html}
          </div>
        </section>
      </div>

      <!-- Status Bar -->
      <div class="sapgui-statusbar st-${sapSim.statusType}">
        <span class="sap-status-msg">
          ${sapSim.statusType === "e" ? "❌" : sapSim.statusType === "w" ? "⚠️" : "✅"}
          ${escapeHtml(sapSim.statusMsg)}
        </span>
        <span class="sap-status-meta">
          <span>${sapSim.sid} (${sapSim.client})</span>
          <span>User: LEARNER</span>
          <span>Host: sap-${sapSim.sid.toLowerCase()}-01</span>
        </span>
      </div>
    </div>

    <!-- Plain-English Output Guide -->
    <section class="sap-explain-card">
      <div class="sap-explain-grid">
        <div>
          <div class="card-label">🧸 What Is This Screen Output (O/P)?</div>
          <p style="margin:0;font-size:0.97rem;line-height:1.65">${sc.kidExplain}</p>
        </div>
        ${state.mode === "pro" ? `
          <div class="sap-explain-pro">
            <div class="card-label">💼 What a Real Basis Admin Checks Here</div>
            <p style="margin:0;font-size:0.94rem;line-height:1.65">${sc.workExplain}</p>
          </div>
        ` : `
          <div class="sap-explain-tip">
            <strong>💡 Want real job details too?</strong><br>
            Click <strong>💼 Work Mode</strong> in the top bar to see what a real SAP Basis Admin checks on <code>${sapSim.currentTcode === "MENU" ? "every screen" : sapSim.currentTcode}</code>!
          </div>
        `}
      </div>
    </section>
  `;

  // Wire toolbar & menu
  const input = container.querySelector("#sap-cmd-input");
  container.querySelector("#sap-cmd-form").addEventListener("submit", e => {
    e.preventDefault();
    execSapCommand(input.value);
    renderSapGuiView(container);
  });

  container.querySelector("#sap-sys-select").addEventListener("change", e => {
    const [sid, client] = e.target.value.split("|");
    sapSim.sid = sid;
    sapSim.client = client;
    sapSim.statusType = "s";
    sapSim.statusMsg = `Switched to system ${sid} (Client ${client})!`;
    renderSapGuiView(container);
  });

  container.querySelector("#sap-btn-back").addEventListener("click", () => {
    sapSim.currentTcode = sapSim.history.pop() || "MENU";
    sapSim.statusType = "s";
    sapSim.statusMsg = "Moved back one screen (F3).";
    renderSapGuiView(container);
  });

  container.querySelector("#sap-btn-refresh").addEventListener("click", () => {
    sapSim.statusType = "s";
    sapSim.statusMsg = `Refreshed ${sapSim.currentTcode} output just now!`;
    renderSapGuiView(container);
  });

  container.querySelector("#sap-btn-home").addEventListener("click", () => {
    execSapCommand("/n");
    renderSapGuiView(container);
  });

  container.querySelectorAll("[data-run]").forEach(btn => {
    btn.addEventListener("click", () => {
      execSapCommand(btn.dataset.run);
      renderSapGuiView(container);
    });
  });

  const clearBanner = container.querySelector("#sap-clear-banner");
  if (clearBanner) {
    clearBanner.addEventListener("click", () => {
      sapSim.bannerMessage = "";
      renderSapGuiView(container);
    });
  }

  // Wire screen-specific interactive buttons
  bindSapScreenActions(container);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bindSapScreenActions(container) {
  // SM50 cancel busy robot
  container.querySelectorAll("[data-cancel-wp]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.cancelWp);
      const wp = sapSim.wps[idx];
      if (wp && wp.status === "Running") {
        wp.status = "Waiting";
        wp.time = "0";
        wp.user = "-";
        wp.prog = "-";
        wp.action = "-";
        sapSim.statusType = "s";
        sapSim.statusMsg = `Cancelled runaway process in WP #${wp.no} (${wp.type}). It is Waiting happily again!`;
        renderSapGuiView(container);
      }
    });
  });

  // ST22 click dump
  container.querySelectorAll("[data-dump-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      sapSim.selectedDump = btn.dataset.dumpId;
      renderSapGuiView(container);
    });
  });

  // SM12 delete lock
  container.querySelectorAll("[data-del-lock]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.delLock);
      const lk = sapSim.locks.find(l => l.id === id);
      if (!lk) return;
      if (!lk.stale) {
        sapSim.statusType = "w";
        sapSim.statusMsg = `Careful! ${lk.user}'s lock is only ${lk.age} old — she may still be editing it!`;
        renderSapGuiView(container);
        return;
      }
      sapSim.locks = sapSim.locks.filter(l => l.id !== id);
      sapSim.statusType = "s";
      sapSim.statusMsg = `Deleted stale 48-hour lock for ${lk.user} safely!`;
      renderSapGuiView(container);
    });
  });

  // SU01 lookup / lock / unlock / reset / create
  const suLookup = container.querySelector("#su01-form");
  if (suLookup) {
    suLookup.addEventListener("submit", e => {
      e.preventDefault();
      const uname = (container.querySelector("#su01-input").value || "").trim().toUpperCase();
      if (!uname) return;
      if (!sapSim.users[uname]) {
        sapSim.users[uname] = {
          full: `New User ${uname}`,
          dept: "Bakery Team",
          locked: false,
          validTo: "31.12.2027",
          roles: ["Z_ROLE_CASHIER"],
          lastLogon: "Never"
        };
        sapSim.statusType = "s";
        sapSim.statusMsg = `Created brand-new user badge ${uname} in SU01!`;
      } else {
        sapSim.statusType = "s";
        sapSim.statusMsg = `Opened user badge ${uname} in SU01.`;
      }
      sapSim.su01Current = uname;
      renderSapGuiView(container);
    });
  }

  const suToggleLock = container.querySelector("#su01-toggle-lock");
  if (suToggleLock) {
    suToggleLock.addEventListener("click", () => {
      const u = sapSim.users[sapSim.su01Current];
      if (!u) return;
      u.locked = !u.locked;
      sapSim.statusType = "s";
      sapSim.statusMsg = `User ${sapSim.su01Current} is now ${u.locked ? "LOCKED 🔒" : "UNLOCKED ✅"}!`;
      renderSapGuiView(container);
    });
  }

  const suResetPwd = container.querySelector("#su01-reset-pwd");
  if (suResetPwd) {
    suResetPwd.addEventListener("click", () => {
      sapSim.statusType = "s";
      sapSim.statusMsg = `Password reset for ${sapSim.su01Current}! Temporary password sent securely.`;
      renderSapGuiView(container);
    });
  }

  // STMS import & log buttons
  container.querySelectorAll("[data-import-tr]").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = sapSim.transports.find(t => t.tr === btn.dataset.importTr);
      if (!item) return;
      item.status = "Imported";
      item.rc = 0;
      item.log = `Imported cleanly into ${sapSim.sid} (${sapSim.client})! Return Code = 0 (Green!).`;
      sapSim.selectedTrLog = item.tr;
      sapSim.statusType = "s";
      sapSim.statusMsg = `Transport ${item.tr} imported into ${sapSim.sid} with RC=0 ✅!`;
      if (typeof fireConfetti === "function") fireConfetti();
      renderSapGuiView(container);
    });
  });

  container.querySelectorAll("[data-log-tr]").forEach(btn => {
    btn.addEventListener("click", () => {
      sapSim.selectedTrLog = btn.dataset.logTr;
      renderSapGuiView(container);
    });
  });

  // SM36 create job form
  const sm36Form = container.querySelector("#sm36-form");
  if (sm36Form) {
    sm36Form.addEventListener("submit", e => {
      e.preventDefault();
      const jname = (container.querySelector("#sm36-name").value || "").trim().toUpperCase();
      const jprog = (container.querySelector("#sm36-prog").value || "Z_MY_CHORE").trim().toUpperCase();
      const jmode = container.querySelector("#sm36-release").checked;
      if (!jname) return;
      sapSim.jobs.unshift({
        name: jname,
        prog: jprog,
        user: "BTC_USER",
        start: jmode ? "02:30 AM" : "Not set",
        status: jmode ? "Released" : "Scheduled",
        dur: "-",
        log: jmode ? "Alarm clock ON! Ready for 02:30 AM!" : "Saved as Scheduled (no alarm clock yet)."
      });
      sapSim.currentTcode = "SM37";
      sapSim.statusType = "s";
      sapSim.statusMsg = `Job ${jname} created as ${jmode ? "RELEASED" : "SCHEDULED"}! Viewing it now in SM37!`;
      renderSapGuiView(container);
    });
  }

  // SM37 job log / run now
  container.querySelectorAll("[data-job-log]").forEach(btn => {
    btn.addEventListener("click", () => {
      sapSim.selectedJobLog = Number(btn.dataset.jobLog);
      renderSapGuiView(container);
    });
  });

  container.querySelectorAll("[data-job-run]").forEach(btn => {
    btn.addEventListener("click", () => {
      const job = sapSim.jobs[Number(btn.dataset.jobRun)];
      if (!job) return;
      job.status = "Finished";
      job.dur = "9 s";
      job.start = "Just now";
      job.log = `Re-ran ${job.name} cleanly -> All steps green -> Finished!`;
      sapSim.selectedJobLog = Number(btn.dataset.jobRun);
      sapSim.statusType = "s";
      sapSim.statusMsg = `Job ${job.name} ran and FINISHED cleanly ✅!`;
      renderSapGuiView(container);
    });
  });

  // SP01 reprint
  container.querySelectorAll("[data-reprint]").forEach(btn => {
    btn.addEventListener("click", () => {
      const sp = sapSim.spools.find(s => s.id === btn.dataset.reprint);
      if (!sp) return;
      sp.status = "Compl.";
      sapSim.statusType = "s";
      sapSim.statusMsg = `Reprinted spool #${sp.id} (${sp.title}) to ${sp.device} — Status: Compl. ✅`;
      renderSapGuiView(container);
    });
  });

  // SM59 test RFC
  container.querySelectorAll("[data-test-rfc]").forEach(btn => {
    btn.addEventListener("click", () => {
      const r = sapSim.rfcs.find(x => x.dest === btn.dataset.testRfc);
      if (!r) return;
      r.status = "OK (18 ms) ✅";
      sapSim.statusType = "s";
      sapSim.statusMsg = `RFC Connection Test to ${r.dest} succeeded in 18 ms!`;
      renderSapGuiView(container);
    });
  });

  // SM02 post broadcast
  const sm02Form = container.querySelector("#sm02-form");
  if (sm02Form) {
    sm02Form.addEventListener("submit", e => {
      e.preventDefault();
      const text = (container.querySelector("#sm02-msg").value || "").trim();
      if (!text) return;
      sapSim.bannerMessage = text;
      sapSim.statusType = "s";
      sapSim.statusMsg = "System Message posted! Every logged-in user sees the yellow bar at the top!";
      renderSapGuiView(container);
    });
  }
}

/* ==================== SCREEN DEFINITIONS & OUTPUTS ==================== */
function getSapScreen(code) {
  switch (code) {
    case "MENU":
      return {
        title: "SAP Easy Access — User Menu",
        kidExplain: "Welcome to our pretend SAP computer! Pick any magic button on the left (like <strong>SM50</strong> or <strong>SU01</strong>) OR type a T-code in the white box at the top and hit <strong>Enter</strong> to see what pops out!",
        workExplain: "In real SAP GUI, the Command Field accepts <code>&lt;TCODE&gt;</code>, <code>/n&lt;TCODE&gt;</code> (replace current screen), <code>/o&lt;TCODE&gt;</code> (open new session), and <code>/n</code> (return to Easy Access). Practice running daily Basis checks right here!",
        html: `
          <div style="padding:10px 4px">
            <h3 style="margin-bottom:6px">👋 Try typing your first T-code!</h3>
            <p style="color:var(--text-muted);margin-bottom:14px">Click any starter button below to see real SAP output right away:</p>
            <div class="sap-starter-grid">
              ${[
                ["SM50", "🤖", "See Helper Robots"],
                ["SU01", "🪪", "Edit User Badges"],
                ["STMS", "🚚", "Import Gift Boxes"],
                ["ST22", "🤕", "Read Ouch Diary"],
                ["SM37", "⏰", "Check Night Jobs"],
                ["SP01", "🖨️", "Print Basket"],
                ["DB02", "🗄️", "Check Fridge Space"],
                ["SU53", "🕵️", "Missing Key Clue"]
              ].map(([c, em, lbl]) => `
                <button class="sap-starter-card" data-run="${c}">
                  <span style="font-size:1.6rem">${em}</span>
                  <code>${c}</code>
                  <small>${lbl}</small>
                </button>
              `).join("")}
            </div>
            <div class="sap-tip-box">
              💡 <strong>Try typing:</strong> <code>/nSM50</code>, <code>/oSU01</code>, or even a fake one like <code>PIZZA</code> to see how SAP answers!
            </div>
          </div>
        `
      };

    case "SICK":
      return {
        title: "SAP Installation Check",
        kidExplain: "Green smiling checkmarks mean your SAP castle woke up healthy with zero boo-boos!",
        workExplain: "<code>SICK</code> runs consistency checks after installation or restart (memory, DB link, dispatcher, RFC, and spool basics). First check after any planned downtime!",
        html: `
          <div class="sap-ok-banner">✅ <strong>No errors reported!</strong> SAP System ${sapSim.sid} passed all health checks!</div>
          <table class="sap-table">
            <thead><tr><th>Check Item</th><th>Status</th><th>Details</th></tr></thead>
            <tbody>
              <tr><td>Database Connection</td><td><span class="sap-pill ok">OK</span></td><td>HANA DB online &amp; responding (4 ms)</td></tr>
              <tr><td>Central Services (ASCS)</td><td><span class="sap-pill ok">OK</span></td><td>Message + Enqueue servers running</td></tr>
              <tr><td>Work Processes</td><td><span class="sap-pill ok">OK</span></td><td>7/7 processes active &amp; healthy</td></tr>
              <tr><td>License Validity</td><td><span class="sap-pill ok">OK</span></td><td>Valid until 31.12.2030</td></tr>
            </tbody>
          </table>
        `
      };

    case "SM50":
      return {
        title: "Process Overview (Local Server: sap-" + sapSim.sid.toLowerCase() + "-01)",
        kidExplain: "Look at our 7 helper robots! <strong>Waiting</strong> = rested and happy! <strong>Running</strong> = busy helping someone right now. If a robot stays stuck Running too long, click <strong>Cancel</strong>!",
        workExplain: "<code>SM50</code> shows Work Processes on the <em>current</em> application server instance only. Look for <code>DIA</code> exhaustion (all Running), long <code>Time</code> values, <code>Reason</code> (e.g., ENQ/RFC wait), or frequent <code>PRIV</code> mode.",
        html: `
          <table class="sap-table">
            <thead><tr><th>No.</th><th>Type</th><th>PID</th><th>Status</th><th>Time (s)</th><th>User</th><th>Program / Action</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.wps.map((w, i) => `
                <tr>
                  <td>${w.no}</td>
                  <td><strong>${w.type}</strong></td>
                  <td>${w.pid}</td>
                  <td><span class="sap-pill ${w.status === "Running" ? "warn" : "ok"}">${w.status}</span></td>
                  <td>${w.time}</td>
                  <td>${w.user}</td>
                  <td>${w.prog} ${w.action !== "-" ? `(${w.action})` : ""}</td>
                  <td>${w.status === "Running" ? `<button class="sap-mini-btn" data-cancel-wp="${i}">Cancel</button>` : "-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `
      };

    case "SM66":
      return {
        title: "Global Work Process Overview (ALL Servers)",
        kidExplain: "<strong>SM66</strong> is like Highway 66 — it lets you peek at helper robots inside <strong>BOTH</strong> buildings at the same time!",
        workExplain: "<code>SM66</code> aggregates Work Processes across all active application servers in the cluster — essential for spotting cluster-wide bottlenecks or a single overloaded instance.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Server</th><th>Type</th><th>Status</th><th>Time (s)</th><th>User</th><th>Action</th></tr></thead>
            <tbody>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-01</td><td><strong>DIA</strong></td><td><span class="sap-pill ok">Waiting</span></td><td>0</td><td>-</td><td>Ready</td></tr>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-01</td><td><strong>BTC</strong></td><td><span class="sap-pill warn">Running</span></td><td>22</td><td>BTC_USER</td><td>RSBTCDEL2</td></tr>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-02</td><td><strong>DIA</strong></td><td><span class="sap-pill warn">Running</span></td><td>118</td><td>TOM</td><td>Z_COOKIE_LIST</td></tr>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-02</td><td><strong>UPD</strong></td><td><span class="sap-pill ok">Waiting</span></td><td>0</td><td>-</td><td>Ready</td></tr>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-02</td><td><strong>SPO</strong></td><td><span class="sap-pill ok">Waiting</span></td><td>0</td><td>-</td><td>Ready</td></tr>
            </tbody>
          </table>
        `
      };

    case "SM51":
      return {
        title: "SAP Servers — Active Application Servers",
        kidExplain: "This shows every awake SAP building and its engine version (Kernel)!",
        workExplain: "<code>SM51</code> lists all active AS instances with hostnames, message types (DIA, UPD, BTC, SPO, ENQ), status, and Kernel patch info (via Release Notes).",
        html: `
          <table class="sap-table">
            <thead><tr><th>Server Name</th><th>Host</th><th>Services</th><th>Kernel Patch</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-01_${sapSim.sid}_00</td><td>10.0.1.10</td><td>DIA UPD BTC SPO</td><td>7.93 PL 110</td><td><span class="sap-pill ok">Active</span></td></tr>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-02_${sapSim.sid}_00</td><td>10.0.1.11</td><td>DIA UPD BTC</td><td>7.93 PL 110</td><td><span class="sap-pill ok">Active</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "AL08":
    case "SM04":
      return {
        title: code === "AL08" ? "List of All Active Users (Global)" : "User Overview (Local Server)",
        kidExplain: code === "AL08"
          ? "The giant guest book showing ALL friends playing inside every room right now!"
          : "The guest book showing friends inside THIS one room right now!",
        workExplain: "<code>SM04</code> shows users logged onto the local app server; <code>AL08</code> shows active sessions across the entire landscape — great before restarting a server.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Server</th><th>Client</th><th>User</th><th>T-Code</th><th>Logon Time</th></tr></thead>
            <tbody>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-01</td><td>${sapSim.client}</td><td><strong>LEARNER</strong></td><td>${code}</td><td>Just now</td></tr>
              <tr><td>sap-${sapSim.sid.toLowerCase()}-01</td><td>${sapSim.client}</td><td><strong>MAYA</strong></td><td>VA01</td><td>09:12</td></tr>
              ${code === "AL08" ? `<tr><td>sap-${sapSim.sid.toLowerCase()}-02</td><td>${sapSim.client}</td><td><strong>TOM</strong></td><td>CO01</td><td>09:30</td></tr>` : ""}
              <tr><td>sap-${sapSim.sid.toLowerCase()}-01</td><td>${sapSim.client}</td><td><strong>ADMIN</strong></td><td>STMS</td><td>08:05</td></tr>
            </tbody>
          </table>
        `
      };

    case "SM21":
      return {
        title: "System Log — Last 24 Hours",
        kidExplain: "The night camera diary! Green = normal, Yellow = tiny hiccup, Red = pay attention!",
        workExplain: "<code>SM21</code> captures OS, database, dispatcher, memory, and communication events chronologically. Cross-check timestamps here with <code>ST22</code> dumps and <code>SM37</code> job logs.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Time</th><th>Severity</th><th>Message Text</th></tr></thead>
            <tbody>
              <tr><td>08:00:01</td><td><span class="sap-pill ok">Info</span></td><td>SAP Application Server started successfully.</td></tr>
              <tr><td>09:42:11</td><td><span class="sap-pill warn">Warn</span></td><td>Work process DIA #1 hit TIME_OUT for user MAYA (see ST22).</td></tr>
              <tr><td>09:55:04</td><td><span class="sap-pill err">Error</span></td><td>Spool output 4103 failed: printer WH01 unreachable.</td></tr>
              <tr><td>10:02:18</td><td><span class="sap-pill ok">Info</span></td><td>Database connection check OK (4 ms).</td></tr>
            </tbody>
          </table>
        `
      };

    case "ST22": {
      const sel = sapSim.dumps.find(d => d.id === sapSim.selectedDump);
      return {
        title: "ABAP Runtime Errors (Short Dumps)",
        kidExplain: "Our <strong>Ouch Diary</strong>! Click <strong>Inspect</strong> on any crash row to read what happened in super easy words!",
        workExplain: "<code>ST22</code> logs every ABAP short dump with timestamp, user, program, exception name, and call stack. Always inspect <em>What happened?</em> and <em>Error analysis</em> first.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Time</th><th>Runtime Error</th><th>User</th><th>Program</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.dumps.map(d => `
                <tr>
                  <td>${d.time}</td>
                  <td><strong style="color:#dc2626">${d.name}</strong></td>
                  <td>${d.user}</td>
                  <td><code>${d.prog}</code></td>
                  <td><button class="sap-mini-btn" data-dump-id="${d.id}">Inspect</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          ${sel ? `
            <div class="sap-detail-box">
              <strong>🤕 Dump: ${sel.name}</strong><br>
              <p style="margin:6px 0"><strong>Easy meaning:</strong> ${sel.plain}</p>
              <p style="margin:0"><strong>How to fix:</strong> ${sel.fix}</p>
            </div>
          ` : ""}
        `
      };
    }

    case "SM12":
      return {
        title: "Select Lock Entries (Enqueue Table)",
        kidExplain: "Toys currently held with a 'Do Not Grab!' sign! Notice Maya's lock is brand-new (leave it alone!), while Tom forgot his lock <strong>2 days ago</strong> — safe to clear!",
        workExplain: "<code>SM12</code> displays Enqueue locks. <strong>Golden rule:</strong> never delete an active lock — verify in <code>SM04/AL08</code> that the user session is gone and the lock is genuinely stale first!",
        html: `
          <table class="sap-table">
            <thead><tr><th>User</th><th>Age</th><th>Locked Object</th><th>Mode</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.locks.length ? sapSim.locks.map(l => `
                <tr>
                  <td><strong>${l.user}</strong></td>
                  <td><span class="sap-pill ${l.stale ? "err" : "ok"}">${l.age}</span></td>
                  <td>${l.table}</td>
                  <td>${l.mode}</td>
                  <td><button class="sap-mini-btn" data-del-lock="${l.id}">Delete Lock</button></td>
                </tr>
              `).join("") : `<tr><td colspan="5">✅ No lock entries left! Everything is sparkling clean!</td></tr>`}
            </tbody>
          </table>
        `
      };

    case "SM13":
      return {
        title: "Update Requests (V1 / V2)",
        kidExplain: "Checks if any Box Mover (UPD) dropped a box on the way to the Giant Fridge!",
        workExplain: "<code>SM13</code> catches failed asynchronous DB updates. Even a single failed V1 update means a business document might be incomplete — investigate immediately!",
        html: `
          <table class="sap-table">
            <thead><tr><th>Time</th><th>User</th><th>Status</th><th>Module</th><th>Note</th></tr></thead>
            <tbody>
              <tr><td>09:18</td><td>MAYA</td><td><span class="sap-pill ok">Processed</span></td><td>V1</td><td>Order #4410 saved cleanly</td></tr>
              <tr><td>09:49</td><td>TOM</td><td><span class="sap-pill err">Error</span></td><td>V1</td><td>Number range full — contact functional team</td></tr>
            </tbody>
          </table>
        `
      };

    case "SU01": {
      const uname = sapSim.su01Current;
      const u = sapSim.users[uname] || sapSim.users.MAYA;
      return {
        title: "User Maintenance (SU01)",
        kidExplain: "The <strong>Name Badge Desk</strong>! Type a name (like <code>TOM</code>, <code>MAYA</code>, or a brand-new name like <code>ALEX</code>), unlock locked badges, or reset forgotten passwords!",
        workExplain: "<code>SU01</code> manages single user master records: address, logon data, password resets, lock/unlock status, validity dates, and role assignments (<code>PFCG</code>).",
        html: `
          <form id="su01-form" class="sap-inline-form">
            <label><strong>User:</strong></label>
            <input id="su01-input" value="${escapeHtml(uname)}" placeholder="MAYA, TOM, ADMIN..." />
            <button type="submit" class="sap-mini-btn primary">Display / Create</button>
          </form>
          <div class="sap-detail-box">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center">
              <div>
                <strong style="font-size:1.05rem">${escapeHtml(uname)}</strong> — ${escapeHtml(u.full)} (${escapeHtml(u.dept)})
              </div>
              <span class="sap-pill ${u.locked ? "err" : "ok"}">${u.locked ? "LOCKED 🔒" : "UNLOCKED ✅"}</span>
            </div>
            <div style="margin-top:10px;font-size:0.88rem">
              <div><strong>Valid To:</strong> ${u.validTo} &nbsp;|&nbsp; <strong>Last Logon:</strong> ${u.lastLogon}</div>
              <div><strong>Assigned Keycards (Roles):</strong> ${u.roles.map(r => `<code>${r}</code>`).join(", ")}</div>
            </div>
            <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
              <button class="sap-mini-btn" id="su01-toggle-lock">${u.locked ? "🔓 Unlock User" : "🔒 Lock User"}</button>
              <button class="sap-mini-btn" id="su01-reset-pwd">🔑 Reset Password</button>
            </div>
          </div>
        `
      };
    }

    case "SU10":
      return {
        title: "Mass User Maintenance",
        kidExplain: "Instead of editing 50 kids' name badges one by one, <strong>SU10</strong> lets you update lots of badges all at once!",
        workExplain: "<code>SU10</code> performs bulk changes (lock/unlock, add/remove roles, password reset, validity date updates) across hundreds of users safely.",
        html: `
          <div class="sap-ok-banner">Ready for bulk updates across <strong>${Object.keys(sapSim.users).length}</strong> users!</div>
          <table class="sap-table">
            <thead><tr><th>User</th><th>Status</th><th>Roles</th></tr></thead>
            <tbody>
              ${Object.entries(sapSim.users).map(([id, u]) => `
                <tr><td><strong>${id}</strong></td><td><span class="sap-pill ${u.locked ? "err" : "ok"}">${u.locked ? "Locked" : "Active"}</span></td><td>${u.roles.join(", ")}</td></tr>
              `).join("")}
            </tbody>
          </table>
        `
      };

    case "PFCG":
      return {
        title: "Role Maintenance (Keycard Factory)",
        kidExplain: "Look at the 3 keycards below — notice the Cashier only gets the Cash Register key, NOT the Secret Vault!",
        workExplain: "<code>PFCG</code> (Profile Generator) bundles T-codes and Authorization Objects (with fields like Activity <code>01</code>/<code>02</code>/<code>03</code>) into transportable roles.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Role Name</th><th>Allowed T-Codes</th><th>Activity</th><th>Who Wears It</th></tr></thead>
            <tbody>
              <tr><td><code>Z_ROLE_CASHIER</code></td><td>VA01, MMBE</td><td>01 (Create), 03 (View)</td><td>Cookie Cashiers</td></tr>
              <tr><td><code>Z_ROLE_CHEF</code></td><td>CO01, MMBE</td><td>01 (Create), 03 (View)</td><td>Kitchen Chefs</td></tr>
              <tr><td><code>Z_ROLE_BASIS_VIEW</code></td><td>SM50, SM66, ST22, SM37</td><td>03 (Display Only!)</td><td>Learners / L1 Support</td></tr>
            </tbody>
          </table>
        `
      };

    case "SU53":
      return {
        title: "Display Authorization Data (Detective SU53!)",
        kidExplain: "AHA! Detective SU53 caught the exact missing key! Tom tried to open <strong>F-02 (Money Vault)</strong> without the <code>F_BKPF_BUK</code> sticker!",
        workExplain: "<code>SU53</code> reports the user's most recent failed <code>AUTHORITY-CHECK</code> with exact Authorization Object, missing field values, and Activity code.",
        html: `
          <div class="sap-err-banner">🕵️ <strong>Authorization Check Failed!</strong> (Missing key found!)</div>
          <table class="sap-table">
            <thead><tr><th>Field</th><th>Value Checked</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>User</td><td><strong>TOM</strong></td><td>Active</td></tr>
              <tr><td>Transaction</td><td><code>F-02</code> (Money Vault)</td><td>Denied</td></tr>
              <tr><td>Auth Object</td><td><code>F_BKPF_BUK</code></td><td><span class="sap-pill err">MISSING</span></td></tr>
              <tr><td>ACTVT (Activity)</td><td><code>01</code> (Create / Post)</td><td><span class="sap-pill err">NOT IN ROLE</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "SUIM":
      return {
        title: "User Information System — Security Reports",
        kidExplain: "The giant library book answering: 'Who has the key to the cookie jar?'",
        workExplain: "<code>SUIM</code> runs audit reports: users by role, users with critical authorizations (like <code>SAP_ALL</code>), change documents, and T-code usage.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Security Check</th><th>Count</th><th>Result</th></tr></thead>
            <tbody>
              <tr><td>Users with <code>SAP_ALL</code> in PRD</td><td><strong>0</strong></td><td><span class="sap-pill ok">Safe!</span></td></tr>
              <tr><td>Locked Users</td><td><strong>${Object.values(sapSim.users).filter(u => u.locked).length}</strong></td><td><span class="sap-pill warn">Review</span></td></tr>
              <tr><td>Total Active Roles</td><td><strong>4</strong></td><td><span class="sap-pill ok">Clean</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "STMS":
    case "STMS_IMPORT": {
      const logItem = sapSim.transports.find(t => t.tr === sapSim.selectedTrLog);
      return {
        title: `STMS Import Queue — ${sapSim.sid} (Client ${sapSim.client})`,
        kidExplain: "Our <strong>Gift Box Delivery Driveway</strong>! Look at the colors: <strong>0 = Happy Green</strong>, <strong>4 = Yellow Warning</strong>, <strong>8 = Red Error!</strong> Try clicking <strong>Import Truck</strong> on <code>DEVK900103</code>!",
        workExplain: "<code>STMS_IMPORT</code> lists pending and imported TRs in the target buffer. Always verify sequence, ticket approval, and return codes (<code>0</code>/<code>4</code>/<code>8</code>/<code>12</code>) after importing.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Request</th><th>Owner</th><th>Type</th><th>Description</th><th>RC / Status</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.transports.map(t => `
                <tr>
                  <td><code>${t.tr}</code></td>
                  <td>${t.owner}</td>
                  <td>${t.type}</td>
                  <td>${t.desc}</td>
                  <td>
                    ${t.rc === 0 ? `<span class="sap-pill ok">RC=0 ✅</span>`
                      : t.rc === 4 ? `<span class="sap-pill warn">RC=4 ⚠️</span>`
                      : t.rc === 8 ? `<span class="sap-pill err">RC=8 ❌</span>`
                      : `<span class="sap-pill info">Waiting</span>`}
                  </td>
                  <td>
                    ${t.status === "Ready" ? `<button class="sap-mini-btn primary" data-import-tr="${t.tr}">🚚 Import</button>` : ""}
                    <button class="sap-mini-btn" data-log-tr="${t.tr}">Log</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          ${logItem ? `<div class="sap-detail-box"><strong>📦 Log for ${logItem.tr}:</strong> ${logItem.log}</div>` : ""}
        `
      };
    }

    case "SE09":
    case "SE10":
      return {
        title: "Transport Organizer — Your Packed Boxes",
        kidExplain: "This is where builders pack new toys into cardboard boxes and tape them shut before sending them on the STMS truck!",
        workExplain: "<code>SE09</code> (Workbench) and <code>SE10</code> (Workbench + Customizing) create, inspect, and release Transport Requests and sub-tasks (generating Cofile + Datafile).",
        html: `
          <table class="sap-table">
            <thead><tr><th>Request</th><th>Type</th><th>Description</th><th>State</th></tr></thead>
            <tbody>
              <tr><td><code>DEVK900105</code></td><td>Workbench</td><td>Add sprinkle topping button</td><td><span class="sap-pill warn">Modifiable (Open)</span></td></tr>
              <tr><td><code>DEVK900103</code></td><td>Workbench</td><td>Fix oven timer screen bug</td><td><span class="sap-pill ok">Released (Taped!)</span></td></tr>
              <tr><td><code>DEVK900102</code></td><td>Customizing</td><td>New bakery label settings</td><td><span class="sap-pill ok">Released (Taped!)</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "SM36":
      return {
        title: "Define Background Job (Alarm Clock Maker)",
        kidExplain: "Create a real pretend night chore right here! Check the box to turn ON the alarm clock, hit <strong>Save Job</strong>, and watch it appear inside <strong>SM37</strong>!",
        workExplain: "<code>SM36</code> defines job name, job class (A/B/C), ABAP step + variant, and start condition. Without a start condition, the job stays <code>Scheduled</code> and never runs.",
        html: `
          <form id="sm36-form" class="sap-stack-form">
            <div><label><strong>Job Name:</strong></label><input id="sm36-name" value="NIGHT_COOKIE_SWEEP" required /></div>
            <div><label><strong>Program:</strong></label><input id="sm36-prog" value="Z_SWEEP_FLOOR" required /></div>
            <label style="display:flex;gap:8px;align-items:center;cursor:pointer">
              <input type="checkbox" id="sm36-release" checked />
              <span>Turn ON alarm clock right now (Release for 02:30 AM)</span>
            </label>
            <button type="submit" class="sap-mini-btn primary">💾 Save Job &amp; View in SM37</button>
          </form>
        `
      };

    case "SM37": {
      const sel = typeof sapSim.selectedJobLog === "number" ? sapSim.jobs[sapSim.selectedJobLog] : null;
      return {
        title: "Simple Job Selection — Night Chore Chart",
        kidExplain: "See which Roomba night chores got gold stars (<strong>Finished</strong>), which are waiting, and which tripped (<strong>Cancelled</strong>)! Click <strong>Re-Run</strong> on a cancelled chore!",
        workExplain: "<code>SM37</code> monitors jobs by status, user, and date. Always investigate <code>Cancelled</code> jobs via <strong>Job Log</strong> and cross-check <code>ST22</code> / <code>SP01</code>.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Job Name</th><th>Start</th><th>Status</th><th>Duration</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.jobs.map((j, i) => `
                <tr>
                  <td><strong>${j.name}</strong></td>
                  <td>${j.start}</td>
                  <td><span class="sap-pill ${j.status === "Finished" ? "ok" : j.status === "Cancelled" ? "err" : j.status === "Released" ? "info" : "warn"}">${j.status}</span></td>
                  <td>${j.dur}</td>
                  <td>
                    <button class="sap-mini-btn" data-job-log="${i}">Log</button>
                    ${j.status !== "Finished" ? `<button class="sap-mini-btn primary" data-job-run="${i}">Run Now</button>` : ""}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          ${sel ? `<div class="sap-detail-box"><strong>📜 Job Log (${sel.name}):</strong> ${sel.log}</div>` : ""}
        `
      };
    }

    case "SPAD":
      return {
        title: "Spool Administration — Printers List",
        kidExplain: "Every printer in our shop gets a cute 4-letter nickname here!",
        workExplain: "<code>SPAD</code> configures Output Devices, Device Types (PCL/Zebra/PDF), Access Methods (<code>U</code>, <code>G</code>, <code>L</code>), and Spool Servers.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Short Name</th><th>Printer</th><th>Device Type</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td><code>LOCL</code></td><td>Front Desk PC</td><td>SWIN (PDF)</td><td><span class="sap-pill ok">Online</span></td></tr>
              <tr><td><code>WH01</code></td><td>Warehouse Labels</td><td>ZEBRA200</td><td><span class="sap-pill err">Offline!</span></td></tr>
              <tr><td><code>INV2</code></td><td>Cashier Receipts</td><td>HPLJ4000</td><td><span class="sap-pill ok">Online</span></td></tr>
              <tr><td><code>PDF1</code></td><td>Virtual PDF Maker</td><td>PDF1</td><td><span class="sap-pill ok">Online</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "SP01":
    case "SP02":
      return {
        title: code === "SP01" ? "Output Controller — All Print Baskets" : "My Spool Requests",
        kidExplain: "The wire inbox basket of drawings waiting to print! Click <strong>Reprint</strong> to rescue stuck spool #4103!",
        workExplain: "<code>SP01</code> lets Basis view, reprint, forward, or delete spool requests across all users. <code>SP02</code> shows only your own spools.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Spool ID</th><th>Title</th><th>Owner</th><th>Printer</th><th>Pages</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.spools.filter(s => code === "SP01" || s.owner === "LEARNER" || s.owner === "MAYA").map(s => `
                <tr>
                  <td><code>${s.id}</code></td>
                  <td>${s.title}</td>
                  <td>${s.owner}</td>
                  <td>${s.device}</td>
                  <td>${s.pages}</td>
                  <td><span class="sap-pill ${s.status === "Compl." ? "ok" : s.status === "Error" ? "err" : "warn"}">${s.status}</span></td>
                  <td>${s.status !== "Compl." ? `<button class="sap-mini-btn primary" data-reprint="${s.id}">Reprint</button>` : "-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `
      };

    case "DB02":
    case "DBACOCKPIT":
      return {
        title: code === "DBACOCKPIT" ? "DBA Cockpit — SAP HANA Health" : "Database Space & Tablespaces",
        kidExplain: "How full is our Giant Fridge? Green = plenty of room! Red = almost stuffed — make more room soon!",
        workExplain: "<code>DB02</code> / <code>DBACOCKPIT</code> monitor database growth, free space, tablespace thresholds (&gt;85% warning, &gt;95% critical), and HANA RAM consumption.",
        html: `
          <div class="sap-bars">
            ${[
              ["HANA Data Volume (RAM)", 62, "ok", "124 GB / 200 GB"],
              ["Order Tables (PSAPDATA)", 54, "ok", "54% full"],
              ["Log Volume", 28, "ok", "28% full"],
              ["Backup Disk", 86, "warn", "86% full — watch soon!"]
            ].map(([lbl, pct, cls, note]) => `
              <div class="sap-bar-row">
                <div style="display:flex;justify-content:space-between"><strong>${lbl}</strong><span>${note}</span></div>
                <div class="sap-bar-track"><div class="sap-bar-fill ${cls}" style="width:${pct}%"></div></div>
              </div>
            `).join("")}
          </div>
        `
      };

    case "DB12":
      return {
        title: "DBA Backup Logs",
        kidExplain: "Our report card showing if last night's spare photo copy worked!",
        workExplain: "<code>DB12</code> verifies nightly full data backups and periodic transaction log backups. Always investigate failed or missing backups immediately!",
        html: `
          <table class="sap-table">
            <thead><tr><th>Date</th><th>Backup Type</th><th>Size</th><th>Duration</th><th>Result</th></tr></thead>
            <tbody>
              <tr><td>Today 02:00</td><td>Full Data Backup</td><td>118 GB</td><td>24 min</td><td><span class="sap-pill ok">Successful</span></td></tr>
              <tr><td>Today 06:00</td><td>Log Backup</td><td>1.4 GB</td><td>1 min</td><td><span class="sap-pill ok">Successful</span></td></tr>
              <tr><td>Yesterday 02:00</td><td>Full Data Backup</td><td>116 GB</td><td>28 min</td><td><span class="sap-pill warn">Finished w/ Warn</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "DB13":
      return {
        title: "DBA Planning Calendar",
        kidExplain: "The weekly wall calendar showing which nights our spare photo copies happen!",
        workExplain: "<code>DB13</code> schedules recurring DB backups, consistency checks (<code>checkdb</code>), and optimizer statistics updates.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Day</th><th>01:00</th><th>02:00</th><th>04:00</th></tr></thead>
            <tbody>
              <tr><td>Mon–Sat</td><td>Update Stats</td><td><span class="sap-pill ok">Full Backup</span></td><td>Log Cleanup</td></tr>
              <tr><td>Sunday</td><td>CheckDB</td><td><span class="sap-pill ok">Full Verify Backup</span></td><td>Archive Check</td></tr>
            </tbody>
          </table>
        `
      };

    case "ST02":
      return {
        title: "Tune Summary — Memory Buffers",
        kidExplain: "Checks our kitchen countertop! Over 95% means almost everything we need is right within reach!",
        workExplain: "<code>ST02</code> shows SAP shared memory buffer hit ratios (target &gt;98%) and swap counts. High swaps indicate memory tuning may be needed.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Buffer Name</th><th>Hit Ratio</th><th>Swaps</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Program Buffer</td><td>99.4%</td><td>0</td><td><span class="sap-pill ok">Great</span></td></tr>
              <tr><td>Generic Key Buffer</td><td>98.9%</td><td>0</td><td><span class="sap-pill ok">Great</span></td></tr>
              <tr><td>Export / Import</td><td>94.2%</td><td>12</td><td><span class="sap-pill warn">Watch</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "ST03N":
      return {
        title: "Workload Monitor — Response Time",
        kidExplain: "Our stopwatch! <strong>342 ms</strong> is about one-third of a second — super snappy!",
        workExplain: "<code>ST03N</code> tracks average response time broken down into DB time, CPU time, and wait time. Healthy Dialog average is under <code>1,000 ms</code>.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Task Type</th><th>Avg Response Time</th><th>Goal</th><th>Health</th></tr></thead>
            <tbody>
              <tr><td>Dialog (User Clicks)</td><td><strong>342 ms</strong></td><td>&lt; 1,000 ms</td><td><span class="sap-pill ok">Super Fast</span></td></tr>
              <tr><td>Background (Jobs)</td><td>1,820 ms</td><td>Varies</td><td><span class="sap-pill ok">Normal</span></td></tr>
              <tr><td>RFC Calls</td><td>120 ms</td><td>&lt; 500 ms</td><td><span class="sap-pill ok">Fast</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "ST04":
      return {
        title: "Database Performance Monitor",
        kidExplain: "Checks how fast the Giant Fridge finds ingredients when chefs ask!",
        workExplain: "<code>ST04</code> inspects SQL cache, expensive statements, lock waits, and DB cache hit ratios.",
        html: `
          <div class="sap-ok-banner">⚡ DB Read Avg: <strong>1.8 ms</strong> • Cache Hit Ratio: <strong>99.6%</strong> • Active SQL Threads: <strong>4</strong></div>
        `
      };

    case "ST06":
      return {
        title: "OS Monitor — Computer Thermometer",
        kidExplain: "Our fever thermometer! CPU is cool at <strong>18%</strong> — the computer isn't sweating at all!",
        workExplain: "<code>ST06</code> displays OS-level CPU utilization, RAM free/swap, disk I/O, network traffic, and uptime from <code>saposcol</code>.",
        html: `
          <div class="sap-bars">
            <div class="sap-bar-row"><div style="display:flex;justify-content:space-between"><strong>CPU Usage</strong><span>18% (Cool!)</span></div><div class="sap-bar-track"><div class="sap-bar-fill ok" style="width:18%"></div></div></div>
            <div class="sap-bar-row"><div style="display:flex;justify-content:space-between"><strong>Memory (RAM)</strong><span>62% used</span></div><div class="sap-bar-track"><div class="sap-bar-fill ok" style="width:62%"></div></div></div>
            <div class="sap-bar-row"><div style="display:flex;justify-content:space-between"><strong>OS Disk Space</strong><span>54% used</span></div><div class="sap-bar-track"><div class="sap-bar-fill ok" style="width:54%"></div></div></div>
          </div>
          <p style="font-size:0.86rem;color:var(--text-muted);margin:8px 0 0">Uptime: <strong>42 days, 11 hours</strong></p>
        `
      };

    case "SCC4":
      return {
        title: "Client Overview (House Directory)",
        kidExplain: "Every bedroom in our SAP house! Notice <strong>Room 000</strong> is locked tight — never play in it!",
        workExplain: "<code>SCC4</code> maintains client records and defines whether client-specific customizing and cross-client repository changes are permitted (always locked in PRD!).",
        html: `
          <table class="sap-table">
            <thead><tr><th>Client</th><th>Name</th><th>Role</th><th>Changes Allowed?</th></tr></thead>
            <tbody>
              <tr><td><code>000</code></td><td>SAP Master</td><td>SAP Reference</td><td><span class="sap-pill err">No (Protected)</span></td></tr>
              <tr><td><code>001</code></td><td>SAP Backup Copy</td><td>Template</td><td><span class="sap-pill err">No (Protected)</span></td></tr>
              <tr><td><code>100</code></td><td>DEV Customizing</td><td>Customizing</td><td><span class="sap-pill ok">Yes (DEV only)</span></td></tr>
              <tr><td><code>200</code></td><td>QAS Testing</td><td>Test</td><td><span class="sap-pill warn">No (Imports only)</span></td></tr>
              <tr><td><code>300</code></td><td>PRD Live Bakery</td><td>Production</td><td><span class="sap-pill err">No (Protected!)</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "SCCL":
    case "SCC9":
    case "SCC1":
    case "SCC3":
      return {
        title: `${code} — Client Copy Tool`,
        kidExplain: "Our magic photocopier that copies bedrooms cleanly (and <code>SCC3</code> shows the progress bar!).",
        workExplain: "<code>SCCL</code> = Local copy, <code>SCC9</code> = Remote copy via RFC, <code>SCC1</code> = Copy by TR, <code>SCC3</code> = Monitor logs.",
        html: `
          <div class="sap-ok-banner">📋 Last copy log (<code>SCC3</code>): Client 100 → Client 200 completed — <strong>0 errors!</strong> (Duration: 14 min)</div>
        `
      };

    case "RZ10":
    case "RZ11":
      return {
        title: `${code} — Profile Parameters Rulebook`,
        kidExplain: "Look inside the rulebook! You can see how many robots wake up and how long passwords must be!",
        workExplain: "<code>RZ10</code> edits and activates profile files (backup first!). <code>RZ11</code> inspects single parameter documentation and changes dynamic parameters immediately.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Parameter</th><th>Value</th><th>Dynamic?</th><th>Easy Meaning</th></tr></thead>
            <tbody>
              ${sapSim.params.map(p => `
                <tr><td><code>${p.name}</code></td><td><strong>${p.val}</strong></td><td>${p.dyn}</td><td>${p.desc}</td></tr>
              `).join("")}
            </tbody>
          </table>
        `
      };

    case "SM59":
      return {
        title: "Configuration of RFC Connections (Walkie-Talkies!)",
        kidExplain: "Click <strong>Test Call</strong> on any walkie-talkie line to check if the other castle picks up!",
        workExplain: "<code>SM59</code> manages Type <code>3</code> (ABAP), <code>G/H</code> (HTTP), and <code>T</code> (TCP/IP) destinations. Always run both Connection Test and Authorization Test.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Destination</th><th>Type</th><th>Target Host</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${sapSim.rfcs.map(r => `
                <tr>
                  <td><code>${r.dest}</code></td>
                  <td>${r.type}</td>
                  <td>${r.target}</td>
                  <td><span class="sap-pill ${r.status.includes("OK") ? "ok" : "info"}">${r.status}</span></td>
                  <td><button class="sap-mini-btn primary" data-test-rfc="${r.dest}">📞 Test Call</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `
      };

    case "SCOT":
      return {
        title: "SAPconnect — Outbound Email Mailbox",
        kidExplain: sapSim.sid === "PRD"
          ? "Emails are flowing out cleanly from the real shop!"
          : `Good job! Outbound emails are <strong>PAUSED in ${sapSim.sid}</strong> so pretend tests never bother real customers!`,
        workExplain: "<code>SCOT</code> configures SMTP email nodes. Immediately disable/restrict outbound mail in QAS/DEV after every System Refresh!",
        html: `
          <div class="sap-ok-banner">${sapSim.sid === "PRD" ? "📧 SMTP Node ACTIVE — 24 emails sent today, 0 errors!" : `🛑 SMTP Node PAUSED in ${sapSim.sid} (Safety mode after refresh!)`}</div>
        `
      };

    case "SLICENSE":
      return {
        title: "SAP License Administration",
        kidExplain: "Your golden ticket to keep the SAP castle unlocked!",
        workExplain: "<code>SLICENSE</code> installs and monitors SAP digital licenses. Expired licenses block normal user logons until renewed.",
        html: `
          <table class="sap-table">
            <thead><tr><th>System ID</th><th>Hardware Key</th><th>Type</th><th>Expires On</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td><code>${sapSim.sid}</code></td><td><code>L1928374650</code></td><td>Permanent</td><td>31.12.2030</td><td><span class="sap-pill ok">Valid ✅</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "SNOTE":
    case "SPAM":
    case "SAINT":
      return {
        title: `${code} — Patches & Updates Manager`,
        kidExplain: code === "SNOTE"
          ? "Our tiny Band-Aid sticker book!"
          : code === "SPAM"
          ? "Our big box of Support Package fixes!"
          : "Our shelf of snap-on Lego Add-on packs!",
        workExplain: "<code>SNOTE</code> applies single notes, <code>SPAM</code> imports Support Packages, and <code>SAINT</code> installs Add-ons — always <code>DEV → QAS → PRD</code>.",
        html: `
          <table class="sap-table">
            <thead><tr><th>Component / Note</th><th>Version</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Note 3241990 (Security Fix)</td><td>v2</td><td><span class="sap-pill ok">Implemented</span></td></tr>
              <tr><td>S4CORE</td><td>107 SP 02</td><td><span class="sap-pill ok">Up to date</span></td></tr>
              <tr><td>SAP_BASIS</td><td>757 SP 02</td><td><span class="sap-pill ok">Up to date</span></td></tr>
            </tbody>
          </table>
        `
      };

    case "SM02":
      return {
        title: "System Messages — Post a Sticky Note!",
        kidExplain: "Write a friendly announcement below and watch it pop up across the top of the SAP window!",
        workExplain: "<code>SM02</code> broadcasts login/popup messages to active users (great for announcing planned maintenance windows or restarts).",
        html: `
          <form id="sm02-form" class="sap-stack-form">
            <label><strong>Announcement Message:</strong></label>
            <input id="sm02-msg" value="Bakery maintenance tonight at 9:00 PM — please save your work!" required />
            <button type="submit" class="sap-mini-btn primary">📢 Post Message to All Users</button>
          </form>
        `
      };

    default:
      return {
        title: code,
        kidExplain: "Click any T-code on the left to inspect its output!",
        workExplain: "Use the command field to execute SAP Basis transactions.",
        html: `<p>Select a T-code from the menu.</p>`
      };
  }
}
