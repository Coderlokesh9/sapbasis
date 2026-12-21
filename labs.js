/* =====================================================================
   Basis Buddy — 6 Interactive Hands-On SAP Basis Playgrounds / Labs
   ===================================================================== */

const LAB_LIST = [
  { id: "three-tier", label: "🏗️ 3-Tier Journey" },
  { id: "sm50", label: "🤖 Worker Robots (SM50)" },
  { id: "tms", label: "🚚 Transport Truck (STMS)" },
  { id: "security", label: "🔐 Keycards & SU53" },
  { id: "jobs", label: "⏰ Job Clock (SM36/37)" },
  { id: "doctor", label: "🩺 Health Detective" }
];

let activeLabId = "three-tier";
let labTimers = [];

function clearLabTimers() {
  labTimers.forEach(t => clearTimeout(t));
  labTimers = [];
}

function renderLabsView(container, requestedLab) {
  if (requestedLab && LAB_LIST.some(l => l.id === requestedLab)) {
    activeLabId = requestedLab;
  }
  clearLabTimers();

  container.innerHTML = `
    <div class="lesson-header" style="--lesson-bg:#f5f0ff;--lesson-accent:#8b5cf6">
      <div class="lesson-hero-icon">🎮</div>
      <div>
        <span class="lesson-kicker">Interactive Playground</span>
        <h1>Learn by Clicking &amp; Playing!</h1>
        <p class="lesson-subtitle">Try safe mini-simulators of real SAP Basis tools — break things here, learn fast, and earn ⭐ Stars!</p>
      </div>
    </div>

    <div class="lab-tabs" id="lab-tabs">
      ${LAB_LIST.map(l => `
        <button class="lab-tab ${l.id === activeLabId ? "active" : ""}" data-lab="${l.id}">${l.label}</button>
      `).join("")}
    </div>

    <div class="lab-stage" id="lab-stage"></div>
  `;

  container.querySelectorAll(".lab-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeLabId = btn.dataset.lab;
      clearLabTimers();
      container.querySelectorAll(".lab-tab").forEach(b => b.classList.toggle("active", b === btn));
      mountActiveLab(document.getElementById("lab-stage"));
    });
  });

  mountActiveLab(document.getElementById("lab-stage"));
}

function mountActiveLab(stage) {
  if (!stage) return;
  if (activeLabId === "three-tier") mountThreeTierLab(stage);
  else if (activeLabId === "sm50") mountSm50Lab(stage);
  else if (activeLabId === "tms") mountTmsLab(stage);
  else if (activeLabId === "security") mountSecurityLab(stage);
  else if (activeLabId === "jobs") mountJobsLab(stage);
  else if (activeLabId === "doctor") mountDoctorLab(stage);
}

/* ---------- LAB 1: 3-Tier Journey Animator ---------- */
function mountThreeTierLab(stage) {
  stage.innerHTML = `
    <h2>🏗️ Watch a Cookie Order Travel Through 3 Tiers!</h2>
    <p>Click a button below and watch your request travel from <strong>Presentation → Application → Database → back to you!</strong></p>

    <div class="lab-controls">
      <button class="btn btn-primary" id="tier-order">🍪 Order 10 Cookies!</button>
      <button class="btn btn-amber" id="tier-report">📊 Check Today's Sales</button>
      <button class="btn btn-soft" id="tier-reset">↺ Reset</button>
    </div>

    <div class="packet-banner" id="tier-banner">Press a button to send a message inside SAP!</div>

    <div class="tier-track">
      <div class="tier-box" id="tbox-pres">
        <div class="tier-icon">💻</div>
        <h3>1. Presentation</h3>
        <p style="font-size:0.86rem;color:var(--text-muted)">SAP GUI / Fiori Screen<br>(The Dining Table)</p>
      </div>
      <div class="tier-box" id="tbox-app">
        <div class="tier-icon">👨‍🍳</div>
        <h3>2. Application</h3>
        <p style="font-size:0.86rem;color:var(--text-muted)">Dispatcher &amp; Robots<br>(The Busy Kitchen)</p>
      </div>
      <div class="tier-box" id="tbox-db">
        <div class="tier-icon">🗄️</div>
        <h3>3. Database</h3>
        <p style="font-size:0.86rem;color:var(--text-muted)">HANA / Recipe Vault<br>(Stores Forever!)</p>
      </div>
    </div>

    <div class="lab-log" id="tier-log"><span class="log-info">Ready! Click a button to trace a real SAP round-trip.</span></div>
  `;

  const banner = stage.querySelector("#tier-banner");
  const log = stage.querySelector("#tier-log");
  const boxes = {
    pres: stage.querySelector("#tbox-pres"),
    app: stage.querySelector("#tbox-app"),
    db: stage.querySelector("#tbox-db")
  };

  function lit(which) {
    Object.values(boxes).forEach(b => b.classList.remove("lit"));
    if (which && boxes[which]) boxes[which].classList.add("lit");
  }

  function runJourney(label, steps) {
    clearLabTimers();
    log.innerHTML = `<span class="log-info">▶ Starting: ${label}</span><br>`;
    steps.forEach((step, idx) => {
      const t = setTimeout(() => {
        lit(step.box);
        banner.textContent = step.banner;
        log.innerHTML += `<span class="${step.cls}">[${idx + 1}/5] ${step.msg}</span><br>`;
        log.scrollTop = log.scrollHeight;
        if (idx === steps.length - 1) {
          awardLabStar("three-tier", 15);
        }
      }, idx * 1250);
      labTimers.push(t);
    });
  }

  stage.querySelector("#tier-order").addEventListener("click", () => {
    runJourney("Order 10 Yummy Cookies", [
      { box: "pres", banner: "Step 1: You tap 'Order 10 Cookies!' on your screen (the Dining Table).", cls: "log-info", msg: "Your screen sends the cookie note to the kitchen!" },
      { box: "app", banner: "Step 2: Kitchen Bell Boss hands your note to a Fast Waiter Robot!", cls: "log-warn", msg: "Kitchen checks your keycard & puts a 'Do Not Grab!' lock on your order." },
      { box: "db", banner: "Step 3: Giant Fridge writes down '10 Cookies Ordered!' safely forever!", cls: "log-ok", msg: "Saved! Even if the power blinks, your order won't get lost!" },
      { box: "app", banner: "Step 4: Kitchen smiles, unlocks the toy, and sends back a thumbs-up.", cls: "log-warn", msg: "Kitchen double-checks everything and prepares your answer." },
      { box: "pres", banner: "Step 5: Yay! Your screen says: 'Cookie Order Saved!' 🎉", cls: "log-ok", msg: "Finished super fast! Notice your screen NEVER opened the fridge itself!" }
    ]);
  });

  stage.querySelector("#tier-report").addEventListener("click", () => {
    runJourney("Ask 'How Many Cookies Did We Sell Today?'", [
      { box: "pres", banner: "Step 1: You tap 'Show Today's Cookies!' on your screen!", cls: "log-info", msg: "Screen asks the kitchen for today's cookie count." },
      { box: "app", banner: "Step 2: Kitchen peeks at the counter first (super fast!), then asks the fridge.", cls: "log-warn", msg: "If the note isn't already on the counter, kitchen checks the fridge." },
      { box: "db", banner: "Step 3: Super-fast HANA Fridge counts 1,000 cookies in a snap! ⚡", cls: "log-ok", msg: "Because HANA keeps notes right on top of the desk, it's lightning fast!" },
      { box: "app", banner: "Step 4: Kitchen adds everything up neatly and draws a happy chart.", cls: "log-warn", msg: "Ready to send back to your screen!" },
      { box: "pres", banner: "Step 5: Ta-da! Your screen shows: '1,240 Cookies Sold Today!' 📊", cls: "log-ok", msg: "Teamwork! Screen → Kitchen → Fridge → Kitchen → Screen!" }
    ]);
  });

  stage.querySelector("#tier-reset").addEventListener("click", () => {
    clearLabTimers();
    lit(null);
    banner.textContent = "Press a button to send a message inside SAP!";
    log.innerHTML = `<span class="log-info">Ready! Click a button to trace a real SAP round-trip.</span>`;
  });
}

/* ---------- LAB 2: SM50 Work Process Robots ---------- */
function mountSm50Lab(stage) {
  const robots = [
    { id: "DIA1", type: "DIA", emoji: "🏃", role: "Speedy Waiter", busy: false, task: "Waiting" },
    { id: "DIA2", type: "DIA", emoji: "🏃", role: "Speedy Waiter", busy: false, task: "Waiting" },
    { id: "BTC1", type: "BTC", emoji: "🦉", role: "Night Owl", busy: false, task: "Waiting" },
    { id: "UPD1", type: "UPD", emoji: "🧱", role: "Vault Builder", busy: false, task: "Waiting" },
    { id: "ENQ1", type: "ENQ", emoji: "🔐", role: "Lock Guard", busy: false, task: "Waiting" },
    { id: "SPO1", type: "SPO", emoji: "🖨️", role: "Printer Bot", busy: false, task: "Waiting" }
  ];

  stage.innerHTML = `
    <h2>🤖 Mini SM50 — Assign Tasks to the Right Worker Robots!</h2>
    <p>Click real SAP events below and watch the <strong>Dispatcher</strong> hand each job to the matching robot!</p>

    <div class="lab-controls">
      <button class="btn btn-primary" data-task="DIA">🖱️ User Clicks Screen</button>
      <button class="btn btn-purple" data-task="BTC">🌙 Run 2 AM Cleanup Job</button>
      <button class="btn btn-amber" data-task="UPD">💾 Save Order to DB</button>
      <button class="btn btn-soft" data-task="ENQ">🔒 Lock Order #55</button>
      <button class="btn btn-green" data-task="SPO">🖨️ Print Invoice</button>
    </div>

    <div class="robot-grid" id="robot-grid"></div>
    <div class="lab-log" id="sm50-log"><span class="log-info">All 6 robots are Waiting happily (just like a healthy SM50 screen!).</span></div>
  `;

  const grid = stage.querySelector("#robot-grid");
  const log = stage.querySelector("#sm50-log");
  let clicks = 0;

  function draw() {
    grid.innerHTML = robots.map(r => `
      <div class="robot-card ${r.busy ? "busy" : ""}">
        <div style="font-size:2rem">${r.emoji}</div>
        <strong>${r.id} (${r.type})</strong>
        <div style="font-size:0.78rem;opacity:0.8">${r.role}</div>
        <span class="robot-status">${r.busy ? "Running: " + r.task : "Waiting ✅"}</span>
      </div>
    `).join("");
  }

  function dispatch(type, desc) {
    const free = robots.find(r => r.type === type && !r.busy);
    if (!free) {
      log.innerHTML = `<span class="log-err">⏳ WAIT A SEC! All ${type} helper robots are busy! The job stands nicely in line!</span><br>` + log.innerHTML;
      return;
    }
    free.busy = true;
    free.task = desc;
    draw();
    log.innerHTML = `<span class="log-ok">🔔 Bell Boss → ${free.id} (${type}): "${desc}" started!</span><br>` + log.innerHTML;
    clicks++;
    if (clicks >= 3) awardLabStar("sm50", 15);

    const t = setTimeout(() => {
      free.busy = false;
      free.task = "Waiting";
      draw();
      log.innerHTML = `<span class="log-info">✅ ${free.id} finished "${desc}" and is ready to help again!</span><br>` + log.innerHTML;
    }, 3200);
    labTimers.push(t);
  }

  stage.querySelectorAll("[data-task]").forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.task;
      const map = {
        DIA: "Answer a Tap!",
        BTC: "2 AM Sweep Chore",
        UPD: "Put Box in Fridge",
        ENQ: "Guard Toy #55",
        SPO: "Print a Drawing!"
      };
      dispatch(t, map[t]);
    });
  });

  draw();
}

/* ---------- LAB 3: STMS Transport Truck Simulator ---------- */
function mountTmsLab(stage) {
  let state = "dev-draft"; // dev-draft -> dev-released -> qas-imported -> qas-tested -> prd-imported

  stage.innerHTML = `
    <h2>🚚 STMS Delivery Truck — Move a Change Safely!</h2>
    <p>Try moving gift box <code>DEVK900101</code> ("New Holiday Cookie Discount") from <strong>DEV → QAS → PRD</strong>. Try breaking the rules too to see what happens! 😄</p>

    <div class="landscape-lanes">
      <div class="env-lane dev">
        <div>
          <h3>🧪 DEV</h3>
          <small>Test Kitchen</small>
        </div>
        <div id="lane-dev"></div>
      </div>
      <div class="env-lane qas">
        <div>
          <h3>🕵️ QAS</h3>
          <small>Taste-Test Room</small>
        </div>
        <div id="lane-qas"></div>
      </div>
      <div class="env-lane prd">
        <div>
          <h3>🏪 PRD</h3>
          <small>Real Live Bakery!</small>
        </div>
        <div id="lane-prd"></div>
      </div>
    </div>

    <div class="lab-controls">
      <button class="btn btn-primary" id="tms-release">1️⃣ Tape &amp; Release in DEV (SE09)</button>
      <button class="btn btn-amber" id="tms-qas">2️⃣ Import to QAS (STMS)</button>
      <button class="btn btn-purple" id="tms-test">3️⃣ Taste-Test in QAS</button>
      <button class="btn btn-green" id="tms-prd">4️⃣ Import to PRD (Live!)</button>
      <button class="btn btn-soft" id="tms-reset">↺ Start Over</button>
    </div>

    <div class="lab-log" id="tms-log"><span class="log-info">Gift box DEVK900101 is sitting open in DEV. Start by releasing it!</span></div>
  `;

  const log = stage.querySelector("#tms-log");
  function msg(cls, text) {
    log.innerHTML = `<span class="${cls}">${text}</span><br>` + log.innerHTML;
  }

  function render() {
    stage.querySelector("#lane-dev").innerHTML = state === "dev-draft"
      ? `<div class="gift-box">📦 Open Box<br>DEVK900101</div>`
      : state === "dev-released"
      ? `<div class="gift-box">📼 Sealed &amp; Ready!<br>DEVK900101</div>`
      : `<div style="font-size:0.85rem;color:var(--text-muted)">✅ Sent forward!</div>`;

    stage.querySelector("#lane-qas").innerHTML = state === "qas-imported"
      ? `<div class="gift-box">📦 Needs Testing!<br>RC = 0 ✅</div>`
      : state === "qas-tested"
      ? `<div class="gift-box">😋 Approved!<br>Ready for PRD</div>`
      : state === "prd-imported"
      ? `<div style="font-size:0.85rem;color:var(--text-muted)">✅ Passed QAS!</div>`
      : `<div style="font-size:0.85rem;color:var(--text-muted)">Waiting for truck...</div>`;

    stage.querySelector("#lane-prd").innerHTML = state === "prd-imported"
      ? `<div class="gift-box">🎉 LIVE! RC = 0<br>Customers love it!</div>`
      : `<div style="font-size:0.85rem;color:var(--text-muted)">Protected 🔒</div>`;
  }

  stage.querySelector("#tms-release").addEventListener("click", () => {
    if (state !== "dev-draft") return msg("log-warn", "This gift box is already taped shut!");
    state = "dev-released";
    render();
    msg("log-ok", "📼 Taped shut & ready! The delivery truck picked up your box from the Try-It Kitchen!");
  });

  stage.querySelector("#tms-qas").addEventListener("click", () => {
    if (state === "dev-draft") return msg("log-err", "🚫 Oops! Tape the gift box shut in DEV first so pieces don't fall out!");
    if (state !== "dev-released") return msg("log-warn", "Already delivered to QAS!");
    state = "qas-imported";
    render();
    msg("log-ok", "🚚 Arrived in QAS (Taste-Test Room)! Green sticker 0 ✅! Now let's taste-test it!");
  });

  stage.querySelector("#tms-test").addEventListener("click", () => {
    if (state !== "qas-imported") return msg("log-err", "🚫 Bring the box to QAS first so taste-testers can try it!");
    state = "qas-tested";
    render();
    msg("log-ok", "😋 Yum!! Testers tried it 15 times — NO bugs found! Safe for the real shop!");
  });

  stage.querySelector("#tms-prd").addEventListener("click", () => {
    if (state === "dev-draft" || state === "dev-released") {
      return msg("log-err", "🛑 WHOA! Safety Guard stopped you! Never skip QAS and jump straight to real customers in PRD!");
    }
    if (state === "qas-imported") {
      return msg("log-err", "🛑 Hold on! Testers haven't approved it in QAS yet!");
    }
    if (state === "prd-imported") return msg("log-warn", "Already live in PRD!");
    state = "prd-imported";
    render();
    msg("log-ok", "🎉 SUCCESS! DEVK900101 imported into PRD with RC=0! Holiday discount is LIVE! (+20 Stars)");
    awardLabStar("tms", 20);
    if (typeof fireConfetti === "function") fireConfetti();
  });

  stage.querySelector("#tms-reset").addEventListener("click", () => {
    state = "dev-draft";
    render();
    log.innerHTML = `<span class="log-info">Gift box DEVK900101 is back in DEV. Try again!</span>`;
  });

  render();
}

/* ---------- LAB 4: Security Keycard & SU53 Detective ---------- */
function mountSecurityLab(stage) {
  const roles = {
    cashier: {
      name: "🧑‍💼 Cookie Cashier",
      keys: ["pos", "view_stock"],
      label: "Z_ROLE_CASHIER"
    },
    chef: {
      name: "👨‍🍳 Head Chef",
      keys: ["kitchen", "view_stock"],
      label: "Z_ROLE_CHEF"
    },
    manager: {
      name: "🦸 Basis / Finance Manager",
      keys: ["pos", "kitchen", "view_stock", "vault"],
      label: "Z_ROLE_MANAGER"
    }
  };

  const doors = [
    { id: "pos", emoji: "🧾", name: "Sales Register", tcode: "VA01", authObj: "V_VBAK_VKO (Act 01)" },
    { id: "kitchen", emoji: "🧁", name: "Oven / Production", tcode: "CO01", authObj: "C_AFKO_AWK (Act 01)" },
    { id: "view_stock", emoji: "📦", name: "View Cookie Stock", tcode: "MMBE", authObj: "M_MATE_WRK (Act 03)" },
    { id: "vault", emoji: "💰", name: "Secret Money Vault", tcode: "F-02", authObj: "F_BKPF_BUK (Act 01)" }
  ];

  let selectedRole = "cashier";
  let triggeredSu53 = false;

  stage.innerHTML = `
    <h2>🔐 Keycard Tester (SU01 + PFCG) &amp; Detective SU53!</h2>
    <p>Pick a worker's <strong>PFCG Role Keycard</strong>, then click doors to test what they can open. Try a locked door to summon <strong>Detective SU53</strong>!</p>

    <div class="role-picker" id="role-picker">
      ${Object.entries(roles).map(([id, r]) => `
        <button class="role-chip ${id === selectedRole ? "selected" : ""}" data-role="${id}">
          ${r.name}<br><small style="font-family:var(--font-mono);opacity:0.75">${r.label}</small>
        </button>
      `).join("")}
    </div>

    <div class="doors-grid" id="doors-grid">
      ${doors.map(d => `
        <button class="door-btn" data-door="${d.id}">
          <span style="font-size:2.1rem">${d.emoji}</span>
          <span>${d.name}</span>
          <small style="font-family:var(--font-mono);color:var(--primary-dark)">${d.tcode}</small>
        </button>
      `).join("")}
    </div>

    <div class="lab-log" id="sec-log"><span class="log-info">Selected keycard: Z_ROLE_CASHIER. Try clicking the Secret Money Vault to see SU53 in action!</span></div>
  `;

  const log = stage.querySelector("#sec-log");

  stage.querySelectorAll(".role-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      selectedRole = chip.dataset.role;
      stage.querySelectorAll(".role-chip").forEach(c => c.classList.toggle("selected", c === chip));
      log.innerHTML = `<span class="log-info">🪪 Switched user badge in SU01 to <strong>${roles[selectedRole].label}</strong>!</span>`;
    });
  });

  stage.querySelectorAll(".door-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const door = doors.find(d => d.id === btn.dataset.door);
      const role = roles[selectedRole];
      if (role.keys.includes(door.id)) {
        log.innerHTML = `<span class="log-ok">✅ DOOR OPENED! ${role.name}'s keycard opens ${door.name}!</span><br>` + log.innerHTML;
      } else {
        triggeredSu53 = true;
        log.innerHTML = `<span class="log-err">🚫 LOCKED! ${role.name} does NOT have the key for ${door.name}!</span><br>` +
          `<span class="log-warn">🕵️ <strong>Detective SU53 says:</strong> Missing key sticker: <code>${door.authObj}</code>! Only give kids the keys they really need!</span><br>` +
          log.innerHTML;
        if (triggeredSu53) awardLabStar("security", 15);
      }
    });
  });
}

/* ---------- LAB 5: Background Job Clock (SM36/SM37) ---------- */
function mountJobsLab(stage) {
  let jobs = [
    { id: 1, name: "SAP_REORG_JOBS", prog: "RSBTCDEL2", time: "01:00 AM", status: "scheduled" },
    { id: 2, name: "BAKE_MORNING_BREAD", prog: "Z_BAKE_RUN", time: "02:00 AM", status: "scheduled" },
    { id: 3, name: "CHECK_BACKUP_LOG", prog: "RS_DB_CHK", time: "04:00 AM", status: "released" }
  ];

  stage.innerHTML = `
    <h2>⏰ Background Job Alarm Clock (SM36 &amp; SM37)</h2>
    <p>Notice how <strong>Scheduled</strong> jobs sleep forever until you <strong>Release</strong> them! Release all jobs, then run the 2 AM clock!</p>

    <div class="lab-controls">
      <button class="btn btn-primary" id="job-release-all">🔔 Release All Jobs (SM36)</button>
      <button class="btn btn-green" id="job-run-clock">🌙 Fast-Forward to 2:00 AM!</button>
      <button class="btn btn-soft" id="job-reset">↺ Reset</button>
    </div>

    <table class="jobs-table">
      <thead>
        <tr>
          <th>Job Name</th>
          <th>Program</th>
          <th>Start Time</th>
          <th>Status (SM37)</th>
        </tr>
      </thead>
      <tbody id="jobs-tbody"></tbody>
    </table>

    <div class="lab-log" id="jobs-log"><span class="log-info">Tip: Click 'Release All Jobs' first, then press 'Fast-Forward to 2:00 AM!'</span></div>
  `;

  const tbody = stage.querySelector("#jobs-tbody");
  const log = stage.querySelector("#jobs-log");

  function draw() {
    tbody.innerHTML = jobs.map(j => `
      <tr>
        <td><strong style="font-family:var(--font-mono)">${j.name}</strong></td>
        <td><code>${j.prog}</code></td>
        <td>${j.time}</td>
        <td><span class="status-pill st-${j.status}">${j.status.toUpperCase()}</span></td>
      </tr>
    `).join("");
  }

  stage.querySelector("#job-release-all").addEventListener("click", () => {
    jobs.forEach(j => { if (j.status === "scheduled") j.status = "released"; });
    draw();
    log.innerHTML = `<span class="log-ok">🔔 All jobs are now RELEASED and armed for the night shift!</span>`;
  });

  stage.querySelector("#job-run-clock").addEventListener("click", () => {
    const released = jobs.filter(j => j.status === "released");
    if (released.length === 0) {
      log.innerHTML = `<span class="log-warn">😴 Clock struck 2 AM, but no jobs were Released! Release them first!</span>`;
      return;
    }
    released.forEach(j => { j.status = "active"; });
    draw();
    log.innerHTML = `<span class="log-info">🏃 BTC Owl Robots are running ${released.length} night jobs...</span>`;

    const t = setTimeout(() => {
      let ranAll = true;
      jobs.forEach(j => {
        if (j.status === "active") j.status = "finished";
        if (j.status === "scheduled") ranAll = false;
      });
      draw();
      if (ranAll) {
        log.innerHTML = `<span class="log-ok">🎉 Every single night job FINISHED green in SM37! The bakery woke up spotless! (+15 Stars)</span>`;
        awardLabStar("jobs", 15);
      } else {
        log.innerHTML = `<span class="log-warn">✅ Released jobs finished — notice the Scheduled ones are still sleeping!</span>`;
      }
    }, 1400);
    labTimers.push(t);
  });

  stage.querySelector("#job-reset").addEventListener("click", () => {
    clearLabTimers();
    jobs = [
      { id: 1, name: "SAP_REORG_JOBS", prog: "RSBTCDEL2", time: "01:00 AM", status: "scheduled" },
      { id: 2, name: "BAKE_MORNING_BREAD", prog: "Z_BAKE_RUN", time: "02:00 AM", status: "scheduled" },
      { id: 3, name: "CHECK_BACKUP_LOG", prog: "RS_DB_CHK", time: "04:00 AM", status: "released" }
    ];
    draw();
    log.innerHTML = `<span class="log-info">Reset! Release all jobs and run the night clock!</span>`;
  });

  draw();
}

/* ---------- LAB 6: Morning Health Detective ---------- */
function mountDoctorLab(stage) {
  const cases = [
    {
      id: "c1",
      symptom: "Oh no! A game screen tripped and showed a big 'Ouch!' crash page!",
      answer: "ST22",
      options: ["ST22", "SPAD", "SCC4"],
      fixMsg: "You opened ST22 (Ouch Diary) and found out why the program tripped!"
    },
    {
      id: "c2",
      symptom: "A friend cries: 'My drawing won't come out of the printer!'",
      answer: "SP01",
      options: ["SU01", "SP01", "SM12"],
      fixMsg: "You checked the SP01 inbox basket, plugged the printer in, and printed it right away!"
    },
    {
      id: "c3",
      symptom: "A helper says: 'This door stays LOCKED and won't let me in!'",
      answer: "SU53",
      options: ["DB02", "SU53", "SM37"],
      fixMsg: "Detective SU53 popped up and showed the exact missing key!"
    },
    {
      id: "c4",
      symptom: "Beep beep! 'The Giant Fridge is almost 100% stuffed full!'",
      answer: "DB02",
      options: ["DB02", "STMS", "SM04"],
      fixMsg: "You checked DB02 and added more room so nothing ran out of space!"
    }
  ];

  const solved = new Set();

  stage.innerHTML = `
    <h2>🩺 Morning Health Check Detective!</h2>
    <p>4 morning alerts popped up! Pick the <strong>right SAP Basis T-Code</strong> to heal every single issue! (${solved.size}/${cases.length} healed)</p>
    <div class="alert-list" id="alert-list"></div>
    <div class="lab-log" id="doc-log"><span class="log-info">Click the matching T-Code button on each alert card!</span></div>
  `;

  const list = stage.querySelector("#alert-list");
  const log = stage.querySelector("#doc-log");

  function draw() {
    list.innerHTML = cases.map(c => {
      const done = solved.has(c.id);
      return `
        <div class="alert-card ${done ? "fixed" : "broken"}">
          <div style="flex:1 1 260px">
            <strong>${done ? "✅ HEALED!" : "🚨 ALERT!"}</strong>
            <div>${done ? c.fixMsg : c.symptom}</div>
          </div>
          ${done ? `<span class="status-pill st-finished">${c.answer} Hero!</span>` : `
            <div class="tool-choices">
              ${c.options.map(opt => `<button class="mini-btn" data-case="${c.id}" data-pick="${opt}">${opt}</button>`).join("")}
            </div>
          `}
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-case]").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = cases.find(x => x.id === btn.dataset.case);
        if (btn.dataset.pick === c.answer) {
          solved.add(c.id);
          log.innerHTML = `<span class="log-ok">🎉 Spot on! ${c.answer}: ${c.fixMsg}</span>`;
          draw();
          if (solved.size === cases.length) {
            log.innerHTML = `<span class="log-ok">🏆 ALL 4 ALERTS HEALED! You are an official Super Basis Hero! (+25 Stars)</span>`;
            awardLabStar("doctor", 25);
            if (typeof fireConfetti === "function") fireConfetti();
          }
        } else {
          log.innerHTML = `<span class="log-warn">🤔 Not quite ${btn.dataset.pick}! Try another T-code stethoscope — you've got this!</span>`;
        }
      });
    });
  }

  draw();
}
