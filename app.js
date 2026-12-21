/* =====================================================================
   Basis Buddy — Main App Controller, Views, Quizzes & Celebrations
   ===================================================================== */

const STORAGE_KEY = "basis_buddy_state_v1";

const DEFAULT_STATE = {
  doneChapters: [],
  quizSolved: [],
  labsSolved: [],
  xp: 0,
  mode: "kid", // "kid" | "pro"
  theme: "light" // "light" | "dark"
};

let state = loadState();
let currentView = "home"; // home | lesson | labs | tcodes | glossary | routine
let currentChapterId = 1;
let tipIndex = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      doneChapters: Array.isArray(parsed.doneChapters) ? parsed.doneChapters : [],
      quizSolved: Array.isArray(parsed.quizSolved) ? parsed.quizSolved : [],
      labsSolved: Array.isArray(parsed.labsSolved) ? parsed.labsSolved : [],
      xp: Number(parsed.xp) || 0,
      mode: parsed.mode === "pro" ? "pro" : "kid",
      theme: parsed.theme === "dark" ? "dark" : "light"
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function getRank(doneCount) {
  if (doneCount >= 14) return "👑 Grand SAP Basis Hero!";
  if (doneCount >= 11) return "🩺 System Doctor";
  if (doneCount >= 8) return "🚚 Transport Captain";
  if (doneCount >= 5) return "🤖 Robot Whisperer";
  if (doneCount >= 2) return "🍪 Cookie Apprentice";
  return "🌱 Curious Explorer";
}

function updateChrome() {
  document.body.classList.toggle("theme-dark", state.theme === "dark");
  document.body.classList.toggle("mode-pro", state.mode === "pro");
  document.getElementById("theme-toggle").textContent = state.theme === "dark" ? "☀️" : "🌙";

  document.getElementById("mode-kid").classList.toggle("active", state.mode === "kid");
  document.getElementById("mode-pro").classList.toggle("active", state.mode === "pro");

  const total = CHAPTERS.length;
  const done = state.doneChapters.length;
  const pct = Math.round((done / total) * 100);

  document.getElementById("xp-count").textContent = state.xp;
  document.getElementById("done-count").textContent = done;
  document.getElementById("total-count").textContent = total;
  document.getElementById("progress-percent").textContent = `${pct}%`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("rank-badge").textContent = getRank(done);

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === currentView);
  });

  renderSidebarChapters(document.getElementById("sidebar-search").value);
}

function renderSidebarChapters(filter = "") {
  const list = document.getElementById("chapter-list");
  const q = filter.trim().toLowerCase();

  const matches = CHAPTERS.filter(ch => {
    if (!q) return true;
    const tcodeStr = ch.tcodes.map(t => `${t.code} ${t.desc}`).join(" ").toLowerCase();
    return ch.title.toLowerCase().includes(q) ||
      ch.subtitle.toLowerCase().includes(q) ||
      ch.summary.toLowerCase().includes(q) ||
      tcodeStr.includes(q);
  });

  if (matches.length === 0) {
    list.innerHTML = `<div style="padding:12px;color:var(--text-muted);font-size:0.86rem;text-align:center">No matching lessons found. Try "SU01" or "robot"!</div>`;
    return;
  }

  list.innerHTML = matches.map(ch => {
    const done = state.doneChapters.includes(ch.id);
    const active = currentView === "lesson" && currentChapterId === ch.id;
    return `
      <button class="chapter-item ${done ? "done" : ""} ${active ? "active" : ""}" data-ch="${ch.id}">
        <span class="chapter-item-icon">${ch.icon}</span>
        <span class="chapter-item-meta">
          <span class="chapter-item-num">Chapter ${ch.id}</span>
          <span class="chapter-item-title">${ch.title}</span>
        </span>
        <span class="chapter-item-check">${done ? "✅" : "›"}</span>
      </button>
    `;
  }).join("");

  list.querySelectorAll(".chapter-item").forEach(btn => {
    btn.addEventListener("click", () => {
      openChapter(Number(btn.dataset.ch));
      closeMobileSidebar();
    });
  });
}

function awardLabStar(labId, points) {
  if (!state.labsSolved.includes(labId)) {
    state.labsSolved.push(labId);
    state.xp += points;
    saveState();
    updateChrome();
    showBuddyMessage(`Woohoo! You played the lab and earned +${points} ⭐ Stars! Keep exploring! 🎉`);
  }
}

/* ==================== NAVIGATION ==================== */
function navigate(view, param, preserveScroll = false) {
  if (typeof clearLabTimers === "function") clearLabTimers();
  const prevY = window.scrollY;
  currentView = view;
  const main = document.getElementById("main-content");

  if (view === "home") renderHomeView(main);
  else if (view === "lesson") renderLessonView(main, currentChapterId);
  else if (view === "sapgui") renderSapGuiView(main, param);
  else if (view === "labs") renderLabsView(main, param);
  else if (view === "tcodes") renderTcodesView(main);
  else if (view === "glossary") renderGlossaryView(main);
  else if (view === "routine") renderRoutineView(main);

  // Clear unmistakable Work Mode banner across every view when active!
  if (state.mode === "pro") {
    const banner = document.createElement("div");
    banner.className = "work-mode-banner";
    banner.innerHTML = `
      <span>💼 <strong>Work Mode ON:</strong> Showing real SAP job terms, commands &amp; technical breakdowns everywhere!</span>
      ${view !== "sapgui" ? `<button class="mini-btn" id="wm-open-sapgui" style="background:#fff;color:#1e3a8a;border-color:#93c5fd">💻 Open SAP GUI</button>` : ""}
    `;
    main.prepend(banner);
    const goSap = banner.querySelector("#wm-open-sapgui");
    if (goSap) goSap.addEventListener("click", () => navigate("sapgui"));
  }

  updateChrome();
  if (preserveScroll) {
    window.scrollTo({ top: prevY });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openChapter(id) {
  currentChapterId = id;
  navigate("lesson");
}

/* ==================== HOME MAP VIEW ==================== */
function renderHomeView(main) {
  const nextChapter = CHAPTERS.find(c => !state.doneChapters.includes(c.id)) || CHAPTERS[0];

  main.innerHTML = `
    <section class="hero-card">
      <div>
        <h1>Welcome to SAP Basis Town! 🏰✨</h1>
        <p>Start from <strong>zero knowledge</strong> and learn every single SAP Basis topic through fun stories, colorful diagrams, worker robots, and clickable mini-games — so easy even kids can master it!</p>
        <div class="hero-actions">
          <button class="btn btn-amber" id="hero-start">
            ${state.doneChapters.length > 0 ? `▶ Continue Chapter ${nextChapter.id}` : "🚀 Start Chapter 1!"}
          </button>
          <button class="btn btn-soft" id="hero-sapgui">💻 Open SAP GUI Simulator</button>
          <button class="btn btn-soft" id="hero-labs">🎮 Open Labs</button>
        </div>
      </div>
      <div class="hero-visual">
        <div class="town-emojis">🏰 🤖 🚚 🔐 🩺 🗄️</div>
        <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:600">14 Friendly Chapters</div>
        <div style="font-size:0.86rem;opacity:0.92">6 Clickable Playgrounds • 43 T-Codes • Quizzes</div>
      </div>
    </section>

    <section class="quick-pillars">
      <div class="pillar-card" data-jump="sapgui">
        <div class="pillar-emoji">💻</div>
        <div class="pillar-title">SAP GUI Practice</div>
        <div class="pillar-desc">Run T-codes &amp; see real O/P!</div>
      </div>
      <div class="pillar-card" data-jump="labs">
        <div class="pillar-emoji">🎮</div>
        <div class="pillar-title">6 Fun Labs</div>
        <div class="pillar-desc">Click robots, trucks &amp; doors!</div>
      </div>
      <div class="pillar-card" data-jump="tcodes">
        <div class="pillar-emoji">🔑</div>
        <div class="pillar-title">43 T-Codes</div>
        <div class="pillar-desc">Tap any code to run it!</div>
      </div>
      <div class="pillar-card" data-jump="routine">
        <div class="pillar-emoji">☀️</div>
        <div class="pillar-title">Real Day Job</div>
        <div class="pillar-desc">What Basis does daily!</div>
      </div>
    </section>

    <div class="section-heading">
      <h2>🗺️ Your Complete SAP Basis Adventure Map</h2>
      <span style="font-weight:800;font-size:0.88rem;color:var(--text-muted)">Flip <strong>Kid Mode / Work Mode</strong> anytime at the top!</span>
    </div>

    <div class="journey-grid">
      ${CHAPTERS.map(ch => {
        const done = state.doneChapters.includes(ch.id);
        return `
          <article class="chapter-card ${done ? "done" : ""}" style="--card-accent:${ch.color};--card-bg:${ch.bg}" data-open-ch="${ch.id}">
            <div class="chapter-card-top">
              <div class="chapter-big-icon">${ch.icon}</div>
              <span class="chapter-badge">${ch.level}</span>
            </div>
            <h3>${ch.id}. ${ch.title}</h3>
            <p>${ch.summary}</p>
            <div class="chapter-card-footer">
              <span>${ch.tcodes.length} T-Codes • Quiz</span>
              <span class="${done ? "done-tag" : ""}">${done ? "✅ Completed" : "Start →"}</span>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;

  main.querySelector("#hero-start").addEventListener("click", () => openChapter(nextChapter.id));
  main.querySelector("#hero-sapgui").addEventListener("click", () => navigate("sapgui"));
  main.querySelector("#hero-labs").addEventListener("click", () => navigate("labs"));
  main.querySelectorAll("[data-jump]").forEach(card => {
    card.addEventListener("click", () => navigate(card.dataset.jump));
  });
  main.querySelectorAll("[data-open-ch]").forEach(card => {
    card.addEventListener("click", () => openChapter(Number(card.dataset.openCh)));
  });
}

/* ==================== LESSON VIEW ==================== */
function renderLessonView(main, id) {
  const ch = CHAPTERS.find(c => c.id === id) || CHAPTERS[0];
  const prev = CHAPTERS.find(c => c.id === ch.id - 1);
  const next = CHAPTERS.find(c => c.id === ch.id + 1);
  const isDone = state.doneChapters.includes(ch.id);
  const quizDone = state.quizSolved.includes(ch.id);

  main.innerHTML = `
    <div style="margin-bottom:12px">
      <button class="mini-btn" id="back-to-map">← Back to Adventure Map</button>
    </div>

    <section class="lesson-header" style="--lesson-bg:${ch.bg};--lesson-accent:${ch.color}">
      <div class="lesson-hero-icon">${ch.icon}</div>
      <div style="flex:1">
        <span class="lesson-kicker">Chapter ${ch.id} of ${CHAPTERS.length} • ${ch.level}</span>
        <h1>${ch.title}</h1>
        <p class="lesson-subtitle">${ch.subtitle}</p>
      </div>
    </section>

    <section class="lesson-card story-card">
      <div class="card-label">🧸 Story Time (Explained Like You're 7!)</div>
      <div class="story-text">${ch.kidStory}</div>
      <div class="memory-trick">
        <span style="font-size:1.5rem">🧠</span>
        <div><strong>Easy Memory Trick:</strong> ${ch.memoryTrick}</div>
      </div>
    </section>

    ${state.mode === "pro" ? `
      <section class="lesson-card pro-card">
        <div class="card-label">💼 Work-Ready Technical View</div>
        <div class="story-text">${ch.workExplanation}</div>
      </section>
    ` : `
      <div style="margin:-6px 0 18px;text-align:right">
        <button class="mini-btn" id="peek-pro">💼 Peek at Real Job / Technical Words →</button>
      </div>
    `}

    <section class="lesson-card">
      <div class="card-label">🗺️ Visual Picture Map</div>
      <div class="diagram-box">
        <div class="diagram-row">
          ${ch.diagram.map((node, i) => `
            <div class="diag-node" style="--node-color:${node.color}">
              <div class="diag-emoji">${node.emoji}</div>
              <div class="diag-title">${node.title}</div>
              <div class="diag-sub">${node.sub}</div>
              <span class="diag-code">${node.code}</span>
            </div>
            ${i < ch.diagram.length - 1 ? `<div class="diag-arrow">➜</div>` : ""}
          `).join("")}
        </div>
      </div>
    </section>

    <section class="lesson-card">
      <div class="card-label">✨ Key Things to Remember</div>
      <div class="points-grid">
        ${ch.points.map(p => `
          <div class="point-box">
            <div class="point-box-top"><span>${p.icon}</span> ${p.title}</div>
            <p>${p.text}</p>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="lesson-card">
      <div class="card-label">🔑 Magic T-Codes for This Topic (Click any code to RUN it in SAP GUI!)</div>
      <div class="tcode-row">
        ${ch.tcodes.map(t => `
          <div class="tcode-chip" style="cursor:pointer" data-run-tcode="${t.code}" title="Click to execute ${t.code} in SAP GUI Simulator">
            <code>${t.code} ▶</code>
            <span>${t.desc}</span>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="lesson-card example-card">
      <div class="card-label">🎈 Super Easy Example (Even a Kid Gets It!)</div>
      <p style="margin:0;font-size:1.02rem;line-height:1.7">${ch.realExample}</p>
      ${ch.labHint ? `
        <div style="margin-top:12px">
          <button class="btn btn-purple" id="try-related-lab">🎮 Play the Matching Mini-Game!</button>
        </div>
      ` : ""}
    </section>

    <section class="quiz-card" id="lesson-quiz">
      <div class="card-label">🎯 Quick Fun Quiz ${quizDone ? "✅ (Earned +20 Stars!)" : "(+20 ⭐ Stars!)"}</div>
      <div class="quiz-question">${ch.quiz.q}</div>
      <div class="quiz-options">
        ${ch.quiz.options.map((opt, idx) => `
          <button class="quiz-opt" data-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>
        `).join("")}
      </div>
      <div id="quiz-feedback"></div>
    </section>

    <div class="lesson-nav-bar">
      <div>
        ${prev ? `<button class="btn btn-soft" id="nav-prev">← Ch ${prev.id}: ${prev.title}</button>` : ""}
      </div>
      <button class="btn ${isDone ? "btn-soft" : "btn-green"}" id="mark-done-btn">
        ${isDone ? "✅ Chapter Completed!" : "🎉 Mark Complete (+10 ⭐)"}
      </button>
      <div>
        ${next ? `<button class="btn btn-primary" id="nav-next">Ch ${next.id} →</button>` : `<button class="btn btn-amber" id="nav-finish">🎮 Go Play Labs!</button>`}
      </div>
    </div>
  `;

  main.querySelector("#back-to-map").addEventListener("click", () => navigate("home"));

  const peekBtn = main.querySelector("#peek-pro");
  if (peekBtn) {
    peekBtn.addEventListener("click", () => {
      state.mode = "pro";
      saveState();
      updateChrome();
      renderLessonView(main, ch.id);
    });
  }

  const labBtn = main.querySelector("#try-related-lab");
  if (labBtn) {
    labBtn.addEventListener("click", () => navigate("labs", ch.labHint));
  }

  main.querySelectorAll("[data-run-tcode]").forEach(chip => {
    chip.addEventListener("click", () => navigate("sapgui", chip.dataset.runTcode));
  });

  // Quiz interactions
  const fb = main.querySelector("#quiz-feedback");
  main.querySelectorAll(".quiz-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const picked = Number(btn.dataset.opt);
      if (picked === ch.quiz.answer) {
        main.querySelectorAll(".quiz-opt").forEach(b => {
          b.disabled = true;
          if (Number(b.dataset.opt) === ch.quiz.answer) b.classList.add("correct");
        });
        fb.innerHTML = `<div class="quiz-feedback good">🎉 YES! ${ch.quiz.explain}</div>`;
        if (!state.quizSolved.includes(ch.id)) {
          state.quizSolved.push(ch.id);
          state.xp += 20;
        }
        if (!state.doneChapters.includes(ch.id)) {
          state.doneChapters.push(ch.id);
          state.xp += 10;
        }
        saveState();
        updateChrome();
        fireConfetti();
        const doneBtn = main.querySelector("#mark-done-btn");
        if (doneBtn) {
          doneBtn.className = "btn btn-soft";
          doneBtn.textContent = "✅ Chapter Completed!";
        }
      } else {
        btn.classList.add("wrong");
        btn.disabled = true;
        fb.innerHTML = `<div class="quiz-feedback try-again">😊 Good try! Give another choice a tap — you've got this!</div>`;
      }
    });
  });

  main.querySelector("#mark-done-btn").addEventListener("click", () => {
    if (!state.doneChapters.includes(ch.id)) {
      state.doneChapters.push(ch.id);
      state.xp += 10;
      saveState();
      updateChrome();
      fireConfetti();
      renderLessonView(main, ch.id);
    }
  });

  if (prev) main.querySelector("#nav-prev").addEventListener("click", () => openChapter(prev.id));
  if (next) main.querySelector("#nav-next").addEventListener("click", () => openChapter(next.id));
  const fin = main.querySelector("#nav-finish");
  if (fin) fin.addEventListener("click", () => navigate("labs"));
}

/* ==================== T-CODES DICTIONARY VIEW ==================== */
let tcodeCat = "All";
let tcodeSearch = "";

function renderTcodesView(main) {
  const cats = ["All", ...new Set(TCODES.map(t => t.cat))];

  main.innerHTML = `
    <div class="lesson-header" style="--lesson-bg:#eef7ff;--lesson-accent:#3b82f6">
      <div class="lesson-hero-icon">🔑</div>
      <div>
        <span class="lesson-kicker">Pocket Cheat Sheet</span>
        <h1>Magic T-Code Dictionary</h1>
        <p class="lesson-subtitle">In SAP, a T-Code (Transaction Code) is a short magic password that opens a room instantly! Search any code or topic below.</p>
      </div>
    </div>

    <div class="filter-bar">
      <input type="search" id="tcode-search-input" value="${tcodeSearch}" placeholder="Search e.g. SU53, printer, dump, backup..." />
    </div>
    <div class="filter-bar" id="tcode-cats">
      ${cats.map(c => `<button class="cat-pill ${c === tcodeCat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
    </div>

    <div class="dict-grid" id="tcode-grid"></div>
  `;

  function drawGrid() {
    const q = tcodeSearch.trim().toLowerCase();
    const list = TCODES.filter(t => {
      const catOk = tcodeCat === "All" || t.cat === tcodeCat;
      const qOk = !q || t.code.toLowerCase().includes(q) || t.short.toLowerCase().includes(q) || t.work.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q);
      return catOk && qOk;
    });
    main.querySelector("#tcode-grid").innerHTML = list.length ? list.map(t => `
      <div class="dict-card" style="display:flex;flex-direction:column;gap:4px">
        <div>
          <span class="dict-cat">${t.cat}</span>
          <div class="dict-code">${t.code}</div>
        </div>
        <div style="font-weight:800;margin-bottom:2px">🧸 ${t.short}</div>
        ${state.mode === "pro" ? `<div style="font-size:0.84rem;color:var(--text-muted)">💼 ${t.work}</div>` : ""}
        <div style="margin-top:auto;padding-top:8px">
          <button class="mini-btn" data-try-tcode="${t.code}">💻 Run ${t.code} in SAP GUI</button>
        </div>
      </div>
    `).join("") : `<p style="color:var(--text-muted)">No matching T-codes found!</p>`;

    main.querySelectorAll("[data-try-tcode]").forEach(btn => {
      btn.addEventListener("click", () => navigate("sapgui", btn.dataset.tryTcode));
    });
  }

  main.querySelector("#tcode-search-input").addEventListener("input", e => {
    tcodeSearch = e.target.value;
    drawGrid();
  });

  main.querySelectorAll("[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      tcodeCat = btn.dataset.cat;
      main.querySelectorAll("[data-cat]").forEach(b => b.classList.toggle("active", b === btn));
      drawGrid();
    });
  });

  drawGrid();
}

/* ==================== GLOSSARY VIEW ==================== */
let glossarySearch = "";

function renderGlossaryView(main) {
  main.innerHTML = `
    <div class="lesson-header" style="--lesson-bg:#ecfdf3;--lesson-accent:#16a34a">
      <div class="lesson-hero-icon">📖</div>
      <div>
        <span class="lesson-kicker">No Scary Jargon!</span>
        <h1>Big SAP Words Made Tiny</h1>
        <p class="lesson-subtitle">Confused by a fancy SAP word? Look it up here and read it in plain, friendly everyday English!</p>
      </div>
    </div>

    <div class="filter-bar">
      <input type="search" id="glossary-search" value="${glossarySearch}" placeholder="Type any word like HANA, SID, Spool, RFC, Kernel..." />
    </div>

    <div class="dict-grid" id="glossary-grid"></div>
  `;

  function draw() {
    const q = glossarySearch.trim().toLowerCase();
    const list = GLOSSARY.filter(g => !q || g.term.toLowerCase().includes(q) || g.simple.toLowerCase().includes(q));
    main.querySelector("#glossary-grid").innerHTML = list.length ? list.map(g => `
      <div class="dict-card">
        <div class="dict-code" style="background:var(--surface-purple);color:#6d28d9">${g.term}</div>
        <p style="margin:6px 0 0;font-size:0.93rem">${g.simple}</p>
      </div>
    `).join("") : `<p style="color:var(--text-muted)">No matching words yet!</p>`;
  }

  main.querySelector("#glossary-search").addEventListener("input", e => {
    glossarySearch = e.target.value;
    draw();
  });

  draw();
}

/* ==================== DAILY ROUTINE VIEW ==================== */
function renderRoutineView(main) {
  main.innerHTML = `
    <div class="lesson-header" style="--lesson-bg:#fff5e1;--lesson-accent:#f59e0b">
      <div class="lesson-hero-icon">☀️</div>
      <div>
        <span class="lesson-kicker">Real World View</span>
        <h1>A Day in the Life of a Basis Hero</h1>
        <p class="lesson-subtitle">Ever wondered what an SAP Basis Admin actually does from morning coffee to evening log-off? Here's the real daily checklist!</p>
      </div>
    </div>

    <div class="timeline">
      ${DAILY_ROUTINE.map(item => `
        <div class="timeline-item">
          <div class="timeline-time">
            <span>${item.emoji}</span>
            ${item.time}
          </div>
          <div>
            <h3>${item.title}</h3>
            <p style="color:var(--text-muted)">${item.story}</p>
            <ul style="margin:6px 0 0;padding-left:20px;line-height:1.8">
              ${item.checks.map(c => `<li>${c}</li>`).join("")}
            </ul>
          </div>
        </div>
      `).join("")}
    </div>

    <div style="margin-top:22px;text-align:center">
      <button class="btn btn-purple" id="routine-go-doctor">🩺 Practice the Morning Checkup Game!</button>
    </div>
  `;

  main.querySelector("#routine-go-doctor").addEventListener("click", () => navigate("labs", "doctor"));
}

/* ==================== FLOATING BUDDY & CONFETTI ==================== */
function showBuddyMessage(text) {
  document.getElementById("buddy-text").textContent = text;
  document.getElementById("buddy-bubble").hidden = false;
}

function fireConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#3b82f6", "#f59e0b", "#22c55e", "#ec4899", "#8b5cf6", "#f97316"];
  const pieces = Array.from({ length: 75 }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height * 0.25,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 11 - 4,
    size: 6 + Math.random() * 7,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vr: (Math.random() - 0.5) * 12
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frame++;
    if (frame < 75) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

/* ==================== MOBILE SIDEBAR ==================== */
function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar-backdrop").classList.add("show");
}

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-backdrop").classList.remove("show");
}

/* ==================== WIRE UP EVENTS ==================== */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("go-home").addEventListener("click", () => navigate("home"));

  document.querySelectorAll("[data-set-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.setMode;
      if (state.mode === nextMode) return;
      state.mode = nextMode;
      saveState();
      navigate(currentView, null, true);
    });
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    updateChrome();
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", openMobileSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      navigate(tab.dataset.view);
      closeMobileSidebar();
    });
  });

  document.getElementById("sidebar-search").addEventListener("input", e => {
    renderSidebarChapters(e.target.value);
  });

  document.getElementById("reset-progress").addEventListener("click", () => {
    if (confirm("Reset all stars and chapter checkmarks to start fresh?")) {
      state = { ...DEFAULT_STATE, mode: state.mode, theme: state.theme };
      saveState();
      navigate("home");
    }
  });

  // Floating Buddy
  const bubble = document.getElementById("buddy-bubble");
  document.getElementById("buddy-fab").addEventListener("click", () => {
    bubble.hidden = !bubble.hidden;
  });
  document.getElementById("buddy-close").addEventListener("click", () => {
    bubble.hidden = true;
  });
  document.getElementById("buddy-next-tip").addEventListener("click", () => {
    tipIndex = (tipIndex + 1) % BUDDY_TIPS.length;
    showBuddyMessage(BUDDY_TIPS[tipIndex]);
  });
  document.getElementById("buddy-jump-quiz").addEventListener("click", () => {
    bubble.hidden = true;
    if (currentView !== "lesson") {
      openChapter(currentChapterId);
    }
    setTimeout(() => {
      const q = document.getElementById("lesson-quiz");
      if (q) q.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
  });

  // Initial render
  navigate("home");
});
