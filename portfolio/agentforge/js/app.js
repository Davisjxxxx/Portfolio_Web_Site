// AgentForge Academy — main app
// Hash-based SPA. All views render into #app.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "style") node.style.cssText = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (k === "html") node.innerHTML = v;
    else node.setAttribute(k, v);
  });
  children.flat().forEach(c => {
    if (c == null) return;
    node.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  });
  return node;
};

// ============================================================
//  ROUTER
// ============================================================
const routes = {
  "": renderHome,
  "map": renderMap,
  "quest": renderQuest,        // #/quest/:questId
  "lab": renderPromptLab,
  "badges": renderBadges,
  "you": renderProfile,
  "forge": renderForge,
  "focus": renderFocusTimer,
};

function router() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [route, ...params] = hash.split("/");
  const fn = routes[route] || renderHome;
  const app = $("#app");
  app.classList.add("route-transition");
  setTimeout(() => app.classList.remove("route-transition"), 20);
  app.innerHTML = "";
  fn(app, params);
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", router);

// ============================================================
//  TOP HUD + BOTTOM NAV
// ============================================================
function renderHud() {
  const s = State.data;
  const level = State.level();
  const xpIn = State.xpInLevel();
  const xpPct = (xpIn / ACADEMY.meta.xpPerLevel) * 100;
  const total = State.totalLessons();
  const done = State.totalCompletedLessons();
  const overall = total ? Math.round((done / total) * 100) : 0;

  return el("div", { class: "hud" },
    el("div", { class: "hud-left" },
      el("div", { class: "hud-avatar", html: "🧠" }),
      el("div", { class: "hud-info" },
        el("div", { class: "hud-title" }, "AgentForge Academy"),
        el("div", { class: "hud-sub" }, `Lv ${level} · ${overall}% mastered`),
      )
    ),
    el("div", { class: "hud-right" },
      el("div", { class: "hud-stat", title: "XP" },
        el("span", { class: "hud-stat-icon" }, "✦"),
        el("span", {}, s.xp),
      ),
      el("div", { class: "hud-stat streak", title: "Daily streak" },
        el("span", { class: "hud-stat-icon" }, "🔥"),
        el("span", {}, s.streak),
      )
    ),
    el("div", { class: "hud-xp-bar" },
      el("div", { class: "hud-xp-fill", style: `width: ${xpPct}%` })
    )
  );
}

function renderNav() {
  const items = [
    { hash: "#/", icon: "🏠", label: "Home" },
    { hash: "#/map", icon: "🗺️", label: "Map" },
    { hash: "#/lab", icon: "🧪", label: "Lab" },
    { hash: "#/forge", icon: "🔨", label: "Forge" },
    { hash: "#/you", icon: "👤", label: "You" },
  ];
  const nav = el("nav", { class: "bottom-nav" });
  items.forEach(item => {
    const active = location.hash.startsWith(item.hash) || (item.hash === "#/" && !location.hash);
    nav.appendChild(el("a", { href: item.hash, class: `nav-item ${active ? "active" : ""}` },
      el("span", { class: "nav-icon" }, item.icon),
      el("span", { class: "nav-label" }, item.label)
    ));
  });
  return nav;
}

function renderShell(content, { hideNav = false } = {}) {
  const shell = el("div", { class: "shell" });
  if (!hideNav) shell.appendChild(renderHud());
  shell.appendChild(el("main", { class: "main-content" }, content));
  if (!hideNav) shell.appendChild(renderNav());
  return shell;
}

// ============================================================
//  HOME
// ============================================================
function renderHome(app) {
  const nextQuest = findNextQuest();
  const totalDone = State.totalCompletedLessons();
  const totalLessons = State.totalLessons();
  const overallPct = totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0;

  const cards = el("div", { class: "home-content" });

  // Hero next action
  cards.appendChild(
    el("div", { class: "card hero" },
      el("div", { class: "label" }, "🎯 Your next move"),
      nextQuest
        ? el("div", {},
            el("h2", { class: "hero-title" }, nextQuest.quest.title),
            el("p", { class: "hero-sub" },
              `${nextQuest.module.title} · ~${estimateMinutes(nextQuest.quest)} min · +${nextQuest.quest.xp} XP`),
            el("a", {
              href: `#/quest/${nextQuest.quest.id}`,
              class: `btn btn-primary btn-block`
            }, State.data.xp > 0 ? "▶ Continue" : "▶ Start"),
          )
        : el("div", {},
            el("h2", { class: "hero-title" }, "🎉 All quests complete!"),
            el("p", { class: "hero-sub" }, "You've mastered every module. Time to build."),
            el("a", { href: "#/forge", class: "btn btn-primary btn-block" }, "⚔️ Enter the Forge"),
          )
    )
  );

  // Focus timer shortcut (ADHD kill switch)
  cards.appendChild(
    el("a", { href: "#/focus", class: "card focus-card" },
      el("div", { class: "focus-icon", html: "⏱️" }),
      el("div", { class: "focus-body" },
        el("div", { class: "label" }, "ADHD-friendly focus"),
        el("div", { class: "focus-title" }, "Start a focus session"),
        el("div", { class: "focus-sub" }, "5 · 15 · 25 min timers with a single clear task"),
      ),
      el("div", { class: "chev" }, "›")
    )
  );

  // Overall progress
  cards.appendChild(
    el("div", { class: "card" },
      el("div", { class: "label" }, "📈 Progress"),
      el("div", { class: "progress-row" },
        el("div", { class: "progress-num" }, `${totalDone}`),
        el("div", { class: "progress-sub" }, `of ${totalLessons} lessons · ${overallPct}%`),
      ),
      el("div", { class: "progress-bar" },
        el("div", { class: "progress-fill", style: `width:${overallPct}%` })
      )
    )
  );

  // Module cards
  cards.appendChild(el("div", { class: "label section-label" }, "🗺️ Modules"));
  ACADEMY.modules.forEach((m, i) => {
    const unlocked = State.isModuleUnlocked(i);
    const prog = State.moduleProgress(m);
    cards.appendChild(
      el("a", {
        href: unlocked ? `#/map/${m.id}` : "#/",
        class: `card module-card ${m.color} ${unlocked ? "" : "locked"}`,
        onclick: unlocked ? null : (e) => { e.preventDefault(); toast("🔒 Beat the previous boss to unlock"); }
      },
        el("div", { class: "module-icon" }, unlocked ? m.icon : "🔒"),
        el("div", { class: "module-body" },
          el("div", { class: "label" }, `Module ${i + 1}`),
          el("div", { class: "module-title" }, m.title),
          el("div", { class: "module-sub" }, m.subtitle),
          el("div", { class: "progress-bar mini" },
            el("div", { class: "progress-fill", style: `width:${prog.pct}%` })
          ),
          el("div", { class: "module-meta" }, `${prog.done}/${prog.total} quests · ${prog.pct}%`),
        ),
      )
    );
  });

  app.appendChild(renderShell(cards));
}

function findNextQuest() {
  for (let i = 0; i < ACADEMY.modules.length; i++) {
    const m = ACADEMY.modules[i];
    if (!State.isModuleUnlocked(i)) continue;
    for (let j = 0; j < m.quests.length; j++) {
      const q = m.quests[j];
      if (!State.isQuestComplete(q.id) && State.isQuestUnlocked(m.id, j)) {
        return { module: m, quest: q };
      }
    }
  }
  return null;
}

function estimateMinutes(quest) {
  return Math.max(3, Math.ceil(quest.lessons.length * 0.75));
}

// ============================================================
//  MAP (module view — shows all quests in a module)
// ============================================================
function renderMap(app, params) {
  const moduleId = params[0];
  const content = el("div", { class: "map-content" });

  if (!moduleId) {
    // Overview of all modules
    content.appendChild(el("h1", { class: "page-title" }, "🗺️ The Journey"));
    ACADEMY.modules.forEach((m, i) => {
      const unlocked = State.isModuleUnlocked(i);
      const prog = State.moduleProgress(m);
      content.appendChild(
        el("a", {
          href: unlocked ? `#/map/${m.id}` : "#/",
          class: `card module-card ${m.color} ${unlocked ? "" : "locked"}`,
          onclick: unlocked ? null : (e) => { e.preventDefault(); toast("🔒 Beat the previous boss to unlock"); }
        },
          el("div", { class: "module-icon" }, unlocked ? m.icon : "🔒"),
          el("div", { class: "module-body" },
            el("div", { class: "label" }, `Module ${i + 1}`),
            el("div", { class: "module-title" }, m.title),
            el("div", { class: "module-sub" }, m.subtitle),
            el("div", { class: "progress-bar mini" },
              el("div", { class: "progress-fill", style: `width:${prog.pct}%` })
            ),
            el("div", { class: "module-meta" }, `${prog.done}/${prog.total} quests · ${prog.pct}%`),
          ),
        )
      );
    });
    app.appendChild(renderShell(content));
    return;
  }

  const module = ACADEMY.modules.find(m => m.id === moduleId);
  if (!module) { location.hash = "#/map"; return; }
  const modIdx = ACADEMY.modules.indexOf(module);

  content.appendChild(
    el("div", { class: "map-header" },
      el("a", { href: "#/map", class: "back-link" }, "← All modules"),
      el("h1", { class: "page-title", style: `color: var(--${module.color})` }, `${module.icon} ${module.title}`),
      el("p", { class: "page-sub" }, module.subtitle),
    )
  );

  const questList = el("div", { class: "quest-list" });
  module.quests.forEach((q, i) => {
    const unlocked = State.isModuleUnlocked(modIdx) && State.isQuestUnlocked(module.id, i);
    const done = State.isQuestComplete(q.id);
    const prog = State.questProgress(q);
    questList.appendChild(
      el("a", {
        href: unlocked ? `#/quest/${q.id}` : "#/",
        class: `quest-node ${done ? "done" : ""} ${q.isBoss ? "boss" : ""} ${unlocked ? "" : "locked"}`,
        onclick: unlocked ? null : (e) => { e.preventDefault(); toast("🔒 Complete previous quests first"); }
      },
        el("div", { class: "quest-node-line" }),
        el("div", { class: "quest-node-icon" }, unlocked ? (done ? "✓" : q.icon) : "🔒"),
        el("div", { class: "quest-node-body" },
          el("div", { class: "quest-node-title" }, q.title),
          el("div", { class: "quest-node-meta" },
            done ? "✓ Complete" : `${prog.done}/${prog.total} · +${q.xp} XP`
          ),
        ),
        el("div", { class: "chev" }, unlocked ? "›" : ""),
      )
    );
  });

  content.appendChild(questList);
  app.appendChild(renderShell(content));
}

// ============================================================
//  QUEST — the actual gameplay
// ============================================================
let currentQuest = null;
let currentIdx = 0;
let sessionScore = { correct: 0, total: 0, combo: 0, maxCombo: 0 };

function renderQuest(app, params) {
  const questId = params[0];
  const found = findQuestById(questId);
  if (!found) { location.hash = "#/"; return; }

  currentQuest = found.quest;
  currentIdx = 0;
  sessionScore = { correct: 0, total: 0, combo: 0, maxCombo: 0 };

  // Handle capstone specially — jump to Forge
  if (currentQuest.isCapstone) {
    renderCapstoneIntro(app, found);
    return;
  }

  renderLesson(app);
}

function renderCapstoneIntro(app, { module, quest }) {
  const alreadyForged = State.data.agentSpecs.length > 0;
  const content = el("div", { class: "quest-content" });
  content.appendChild(el("div", {},
    el("a", { href: `#/map/${module.id}`, class: "back-link" }, "← Back"),
    el("div", { class: "quest-intro-card card" },
      el("div", { class: "quest-icon-big" }, quest.icon),
      el("h1", { class: "quest-title" }, quest.title),
      el("p", { class: "quest-body" }, quest.intro),
    )
  ));
  content.appendChild(el("div", { class: "card" },
    el("div", { class: "label" }, "🎯 The rule"),
    el("p", { class: "quest-body" }, "This capstone is not a click-through. You must actually build a real agent for a real recurring task in your work. Placeholders are rejected. Every field is validated. Optionally, Claude will grade it and you can live-test it."),
    el("div", { class: "label", style: "margin-top:16px" }, "🧠 Support"),
    el("p", { class: "quest-body" }, "Stuck? The 🧠 Tutor (bottom-right) can review your draft with full context and coach you. Two modes: Direct API (with your Anthropic key) or Copy-to-Claude-Code."),
    el("a", { href: "#/forge", class: "btn btn-primary btn-block" },
      alreadyForged ? "⚔️ Continue in the Forge" : "⚔️ Enter the Agent Forge"),
    alreadyForged
      ? el("div", { style: "text-align:center;color:var(--ok);font-size:13px;margin-top:8px" }, `✓ ${State.data.agentSpecs.length} agent(s) forged`)
      : null,
  ));
  app.appendChild(renderShell(content));
}

function renderLesson(app) {
  const quest = currentQuest;
  const lesson = quest.lessons[currentIdx];
  if (!lesson) { finishQuest(app); return; }

  // Update tutor context so it can coach on this specific lesson
  const module = ACADEMY.modules.find(m => m.quests.includes(quest));
  Tutor.setContext({
    route: "Quest",
    moduleTitle: module?.title,
    questTitle: quest.title,
    lessonTitle: lesson.title || lesson.question || "",
    lessonBody: lesson.body || lesson.question || lesson.template || "",
  });

  const isFirst = currentIdx === 0;
  const totalLessons = quest.lessons.length;
  const pct = ((currentIdx) / totalLessons) * 100;

  const content = el("div", { class: "quest-content focus-view" });

  // Header
  content.appendChild(el("div", { class: "quest-progress-header" },
    el("a", { href: `#/map/${quest.id.split("-")[0]}`, class: "back-link" }, "✕ Exit"),
    el("div", { class: "quest-progress-bar" },
      el("div", { class: "quest-progress-fill", style: `width:${pct}%` })
    ),
    el("div", { class: "quest-progress-num" }, `${currentIdx + 1}/${totalLessons}`),
  ));

  // Intro card for first lesson
  if (isFirst && quest.intro) {
    content.appendChild(el("div", { class: "card quest-intro-card" },
      el("div", { class: "quest-icon-big" }, quest.icon),
      el("h2", { class: "quest-title" }, quest.title),
      el("p", { class: "quest-body" }, quest.intro),
    ));
  }

  // Lesson body
  content.appendChild(renderLessonBody(lesson, app));

  app.innerHTML = "";
  app.appendChild(renderShell(content, { hideNav: true }));
}

function renderLessonBody(lesson, app) {
  switch (lesson.type) {
    case "micro": return renderMicroLesson(lesson, app);
    case "note": return renderNote(lesson, app);
    case "flip": return renderFlipCard(lesson, app);
    case "quiz": return renderQuiz(lesson, app);
    case "prompt": return renderPromptCard(lesson, app);
    case "checklist": return renderChecklist(lesson, app);
    case "build": return renderBuildLesson(lesson, app);
    default: return el("div", { class: "card" }, "Unknown lesson type");
  }
}

// Build lesson — user must actually write a prompt/agent/plan matching a rubric
function renderBuildLesson(lesson, app) {
  const savedKey = `build:${currentQuest.id}:${currentIdx}`;
  const savedAttempt = localStorage.getItem(savedKey) || "";

  const card = el("div", { class: "lesson-card pop-in" });
  card.appendChild(el("div", { class: "lesson-type" }, "🛠️ Build practice"));
  card.appendChild(el("h3", { class: "lesson-title" }, lesson.title));
  card.appendChild(el("p", { class: "lesson-body" }, lesson.brief));

  if (lesson.rubric?.length) {
    card.appendChild(el("div", { class: "label" }, "✓ Must include"));
    card.appendChild(el("ul", { class: "grade-list", style: "margin:6px 0 14px" },
      ...lesson.rubric.map(r => el("li", {}, r))
    ));
  }

  const input = el("textarea", { class: "test-input", style: "min-height:200px", placeholder: lesson.placeholder || "Type your attempt here..." }, savedAttempt);
  card.appendChild(input);

  const feedbackSlot = el("div", {});
  card.appendChild(feedbackSlot);

  const actions = el("div", { class: "prompt-actions" });
  actions.appendChild(el("button", { class: "btn btn-outline", onclick: () => {
    const attempt = input.value.trim();
    if (!attempt) { toast("Write something first"); return; }
    // Local validation against rubric keywords
    const missing = (lesson.rubric || []).filter(r => {
      // pull key words from each rubric line
      const keywords = r.toLowerCase().match(/\b(role|task|tone|format|boundar|constraint|context|audience|goal|output|never|not|uncertain|clarif)\w*/g) || [];
      if (!keywords.length) return false;
      const attemptLower = attempt.toLowerCase();
      return !keywords.some(k => attemptLower.includes(k.replace(/\.$/, "")));
    });
    feedbackSlot.innerHTML = "";
    if (attempt.length < (lesson.minLength || 80)) {
      feedbackSlot.appendChild(el("div", { class: "validation-banner warn" },
        el("div", { class: "icon" }, "📏"),
        el("div", { class: "msg" }, `Your attempt is short (${attempt.length} chars). Aim for ${lesson.minLength || 80}+ to cover the rubric.`)
      ));
      return;
    }
    if (missing.length) {
      feedbackSlot.appendChild(el("div", { class: "validation-banner warn" },
        el("div", { class: "icon" }, "🔍"),
        el("div", { class: "msg" },
          el("strong", {}, "Possibly missing:"),
          el("ul", { class: "validation-list" }, ...missing.map(m => el("li", {}, m))),
        )
      ));
    } else {
      feedbackSlot.appendChild(el("div", { class: "validation-banner ok" },
        el("div", { class: "icon" }, "✓"),
        el("div", { class: "msg" }, "Local check passed — all rubric keywords present. For a deeper grade, tap 'AI Review' or continue.")
      ));
    }
  }}, "🔍 Local check"));

  actions.appendChild(el("button", { class: "btn btn-outline", onclick: async () => {
    const attempt = input.value.trim();
    if (!attempt) { toast("Write something first"); return; }
    if (!Tutor.state.apiKey) {
      // Fallback: open tutor drawer with the attempt loaded
      Tutor.setContext({ agentDraft: attempt });
      toggleTutor();
      setTimeout(() => {
        const ti = document.getElementById("tutor-input");
        if (ti) {
          ti.value = `Review my build against this rubric:\n${(lesson.rubric || []).map(r => "- " + r).join("\n")}\n\nMy attempt:\n${attempt}`;
          ti.focus();
        }
      }, 400);
      return;
    }
    feedbackSlot.innerHTML = "";
    feedbackSlot.appendChild(el("div", { class: "validation-banner warn" },
      el("div", { class: "icon" }, "⏳"),
      el("div", { class: "msg" }, "Claude is reviewing your build...")
    ));
    try {
      const reviewPrompt = `Review this ${lesson.buildType || "prompt"} against the rubric.\n\nRubric:\n${(lesson.rubric || []).map(r => "- " + r).join("\n")}\n\nAttempt:\n${attempt}\n\nRespond with: (1) score /10, (2) 2 strengths, (3) 2 specific gaps, (4) 1 concrete rewrite suggestion.`;
      const reply = await Tutor.ask(reviewPrompt);
      feedbackSlot.innerHTML = "";
      feedbackSlot.appendChild(el("div", { class: "test-response" }, reply));
    } catch (e) {
      feedbackSlot.innerHTML = "";
      feedbackSlot.appendChild(el("div", { class: "validation-banner err" },
        el("div", { class: "icon" }, "⚠️"),
        el("div", { class: "msg" }, `Review failed: ${e.message}`)
      ));
    }
  }}, "🎓 AI review"));

  card.appendChild(actions);

  // Auto-save attempt
  input.addEventListener("input", () => {
    localStorage.setItem(savedKey, input.value);
  });

  card.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => {
    const attempt = input.value.trim();
    if (attempt.length < (lesson.minLength || 80)) {
      toast(`Write at least ${lesson.minLength || 80} chars — this quest requires a real attempt`);
      return;
    }
    advance(app);
  }}, "Continue →"));
  return card;
}

function renderMicroLesson(lesson, app) {
  return el("div", { class: "lesson-card pop-in" },
    el("div", { class: "lesson-type" }, "📚 Concept"),
    el("h3", { class: "lesson-title" }, lesson.title),
    el("p", { class: "lesson-body" }, lesson.body),
    lesson.example ? el("div", { class: "lesson-example" },
      el("div", { class: "label" }, "Example"),
      el("p", {}, lesson.example)
    ) : null,
    el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Got it →"),
  );
}

function renderNote(lesson, app) {
  return el("div", { class: "lesson-card pop-in" },
    el("div", { class: "lesson-type" }, "📖 Note"),
    el("h3", { class: "lesson-title" }, lesson.title),
    el("pre", { class: "lesson-note" }, lesson.body),
    el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Continue →"),
  );
}

function renderFlipCard(lesson, app) {
  const card = el("div", { class: "lesson-card pop-in" });
  card.appendChild(el("div", { class: "lesson-type" }, "🔄 Flip card"));
  card.appendChild(el("h3", { class: "lesson-title" }, lesson.title));

  const flip = el("div", { class: "flip-container" });
  const flipInner = el("div", { class: "flip-inner" });
  const flipFront = el("div", { class: "flip-face flip-front" },
    el("div", { class: "flip-hint" }, "Tap to reveal"),
    el("div", { class: "flip-content" }, lesson.front),
  );
  const flipBack = el("div", { class: "flip-face flip-back" },
    el("div", { class: "flip-hint" }, "Answer"),
    el("div", { class: "flip-content" }, lesson.back),
  );
  flipInner.appendChild(flipFront);
  flipInner.appendChild(flipBack);
  flip.appendChild(flipInner);

  let flipped = false;
  const btn = el("button", { class: "btn btn-outline btn-block", onclick: () => {
    flipped = !flipped;
    flip.classList.toggle("flipped", flipped);
    btn.remove();
    card.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Continue →"));
  }}, "Reveal answer");

  flip.addEventListener("click", () => {
    if (!flipped) {
      flipped = true;
      flip.classList.add("flipped");
      btn.remove();
      card.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Continue →"));
    }
  });

  card.appendChild(flip);
  card.appendChild(btn);
  return card;
}

function renderQuiz(lesson, app) {
  const card = el("div", { class: "lesson-card pop-in" });
  card.appendChild(el("div", { class: "lesson-type" }, "🎯 Check"));
  card.appendChild(el("h3", { class: "lesson-title question" }, lesson.question));

  const optsWrap = el("div", { class: "quiz-options" });
  let answered = false;

  lesson.options.forEach((opt, i) => {
    const optBtn = el("button", { class: "quiz-option", onclick: () => {
      if (answered) return;
      answered = true;
      sessionScore.total++;
      const isCorrect = i === lesson.answer;
      if (isCorrect) {
        sessionScore.correct++;
        sessionScore.combo++;
        sessionScore.maxCombo = Math.max(sessionScore.maxCombo, sessionScore.combo);
        optBtn.classList.add("correct");
        playPop("correct");
      } else {
        sessionScore.combo = 0;
        optBtn.classList.add("wrong");
        const correctBtn = optsWrap.children[lesson.answer];
        correctBtn.classList.add("correct");
        playPop("wrong");
      }
      $$(".quiz-option", optsWrap).forEach(b => b.disabled = true);

      // Show feedback + continue
      const fb = el("div", { class: `quiz-feedback ${isCorrect ? "ok" : "bad"} pop-in` },
        el("div", { class: "feedback-icon" }, isCorrect ? "✓" : "✗"),
        el("div", { class: "feedback-text" },
          el("div", { class: "feedback-headline" }, isCorrect ? "Correct!" : "Not quite"),
          el("div", { class: "feedback-body" }, isCorrect ? lesson.feedback.correct : lesson.feedback.wrong),
          sessionScore.combo >= 3 ? el("div", { class: "combo-badge" }, `🔥 ${sessionScore.combo} combo!`) : null,
        )
      );
      card.appendChild(fb);
      card.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Continue →"));
    }},
      el("span", { class: "quiz-letter" }, String.fromCharCode(65 + i)),
      el("span", { class: "quiz-text" }, opt)
    );
    optsWrap.appendChild(optBtn);
  });

  card.appendChild(optsWrap);
  return card;
}

function renderPromptCard(lesson, app) {
  const card = el("div", { class: "lesson-card pop-in" });
  card.appendChild(el("div", { class: "lesson-type" }, "⚡ Prompt template"));
  card.appendChild(el("h3", { class: "lesson-title" }, lesson.title));
  card.appendChild(el("p", { class: "lesson-body" }, lesson.body));

  const promptBox = el("div", { class: "prompt-box" },
    el("pre", { class: "prompt-code" }, lesson.template)
  );
  card.appendChild(promptBox);

  const actions = el("div", { class: "prompt-actions" },
    el("button", { class: "btn btn-outline", onclick: () => {
      navigator.clipboard.writeText(lesson.template).then(() => {
        toast("📋 Copied to clipboard");
      });
    }}, "📋 Copy"),
    el("button", { class: "btn btn-outline", onclick: () => {
      const saved = State.savePrompt({ id: `${currentQuest.id}:${currentIdx}`, title: lesson.title, template: lesson.template });
      toast(saved ? "⚡ Saved to Prompt Lab" : "Already in your Lab");
    }}, "💾 Save to Lab"),
  );
  card.appendChild(actions);
  card.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Continue →"));
  return card;
}

function renderChecklist(lesson, app) {
  const card = el("div", { class: "lesson-card pop-in" });
  card.appendChild(el("div", { class: "lesson-type" }, "☑️ Checklist"));
  card.appendChild(el("h3", { class: "lesson-title" }, lesson.title));

  const list = el("div", { class: "checklist" });
  const state = lesson.items.map(() => false);
  lesson.items.forEach((item, i) => {
    const row = el("label", { class: "check-row" });
    const box = el("input", { type: "checkbox", onchange: (e) => {
      state[i] = e.target.checked;
      row.classList.toggle("checked", e.target.checked);
    }});
    row.appendChild(box);
    row.appendChild(el("span", { class: "check-text" }, item));
    list.appendChild(row);
  });
  card.appendChild(list);
  card.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => advance(app) }, "Continue →"));
  return card;
}

function advance(app) {
  State.markLessonComplete(currentQuest.id, currentIdx);
  currentIdx++;
  if (currentIdx >= currentQuest.lessons.length) {
    finishQuest(app);
  } else {
    renderLesson(app);
  }
}

function finishQuest(app) {
  const quest = currentQuest;
  const isBoss = quest.isBoss;
  const score = sessionScore.total > 0 ? Math.round((sessionScore.correct / sessionScore.total) * 100) : 100;
  const passed = !isBoss || score >= 80;

  if (passed) {
    if (!State.isQuestComplete(quest.id)) {
      const leveledUp = State.addXp(quest.xp);
      State.markQuestComplete(quest.id, score);
      if (leveledUp) setTimeout(() => toast(`🎉 Level ${State.level()} unlocked!`), 400);
    }
  }

  const content = el("div", { class: "quest-content focus-view" });
  content.appendChild(el("div", { class: `finish-hero ${passed ? "win" : "retry"}` },
    el("div", { class: "finish-icon" }, passed ? (isBoss ? "👑" : "✨") : "💫"),
    el("h1", { class: "finish-title" }, passed ? (isBoss ? "Boss defeated!" : "Quest complete!") : "So close!"),
    el("p", { class: "finish-sub" },
      passed
        ? `+${quest.xp} XP · Score: ${score}%${sessionScore.maxCombo >= 3 ? ` · 🔥 ${sessionScore.maxCombo} combo` : ""}`
        : `Score: ${score}%. You need 80%+ to defeat the boss.`
    )
  ));

  if (passed && sessionScore.total > 0) {
    content.appendChild(el("div", { class: "card stats-card" },
      el("div", { class: "stat" },
        el("div", { class: "stat-num" }, sessionScore.correct),
        el("div", { class: "stat-label" }, "Correct"),
      ),
      el("div", { class: "stat" },
        el("div", { class: "stat-num" }, `${score}%`),
        el("div", { class: "stat-label" }, "Score"),
      ),
      el("div", { class: "stat" },
        el("div", { class: "stat-num" }, sessionScore.maxCombo),
        el("div", { class: "stat-label" }, "Best combo"),
      ),
    ));
  }

  const nextQuest = findNextQuest();
  const actions = el("div", { class: "finish-actions" });
  if (!passed) {
    actions.appendChild(el("button", { class: "btn btn-primary btn-block", onclick: () => {
      currentIdx = 0;
      sessionScore = { correct: 0, total: 0, combo: 0, maxCombo: 0 };
      renderLesson(app);
    }}, "🔁 Try again"));
  }
  if (nextQuest && passed) {
    actions.appendChild(el("a", { href: `#/quest/${nextQuest.quest.id}`, class: "btn btn-primary btn-block" },
      `▶ Next: ${nextQuest.quest.title}`));
  }
  actions.appendChild(el("a", { href: `#/map/${quest.id.split("-")[0]}`, class: "btn btn-ghost btn-block" }, "🗺️ Back to map"));
  actions.appendChild(el("a", { href: "#/", class: "btn btn-ghost btn-block" }, "🏠 Home"));
  content.appendChild(actions);

  if (passed) burstConfetti();

  app.innerHTML = "";
  app.appendChild(renderShell(content, { hideNav: false }));
}

function findQuestById(id) {
  for (const m of ACADEMY.modules) {
    const q = m.quests.find(q => q.id === id);
    if (q) return { module: m, quest: q };
  }
  return null;
}

// ============================================================
//  PROMPT LAB
// ============================================================
function renderPromptLab(app) {
  const content = el("div", {});
  content.appendChild(el("h1", { class: "page-title" }, "🧪 Prompt Lab"));
  content.appendChild(el("p", { class: "page-sub" }, "Your library of reusable prompt templates. Save from lessons, copy to any AI tool."));

  if (State.data.savedPrompts.length === 0) {
    content.appendChild(el("div", { class: "empty-state" },
      el("div", { class: "empty-icon" }, "⚗️"),
      el("div", { class: "empty-title" }, "No prompts saved yet"),
      el("div", { class: "empty-sub" }, "Complete quests and tap 💾 Save to Lab on any prompt template."),
      el("a", { href: "#/", class: "btn btn-primary" }, "Start a quest"),
    ));
  } else {
    State.data.savedPrompts.forEach(p => {
      const card = el("div", { class: "card prompt-lab-card" },
        el("div", { class: "prompt-lab-header" },
          el("div", { class: "prompt-lab-title" }, p.title),
          el("button", { class: "icon-btn", title: "Remove", onclick: () => {
            State.data.savedPrompts = State.data.savedPrompts.filter(x => x.id !== p.id);
            State.save();
            router();
          }}, "🗑️"),
        ),
        el("pre", { class: "prompt-code" }, p.template),
        el("div", { class: "prompt-actions" },
          el("button", { class: "btn btn-outline", onclick: () => {
            navigator.clipboard.writeText(p.template).then(() => toast("📋 Copied"));
          }}, "📋 Copy"),
        )
      );
      content.appendChild(card);
    });
  }

  app.appendChild(renderShell(content));
}

// ============================================================
//  PROFILE / YOU
// ============================================================
function renderProfile(app) {
  const s = State.data;
  const level = State.level();
  const totalQuests = ACADEMY.modules.reduce((n, m) => n + m.quests.length, 0);
  const doneQuests = Object.keys(s.completedQuests).length;

  const content = el("div", {});
  content.appendChild(el("h1", { class: "page-title" }, "👤 You"));

  content.appendChild(el("div", { class: "card profile-card" },
    el("div", { class: "profile-avatar" }, "🧠"),
    el("div", { class: "profile-info" },
      el("div", { class: "profile-name" }, `AI Operator · Lv ${level}`),
      el("div", { class: "profile-sub" }, `${s.xp} XP total · 🔥 ${s.streak}-day streak`),
    ),
  ));

  content.appendChild(el("div", { class: "stats-grid" },
    el("div", { class: "card stat-card" },
      el("div", { class: "stat-num big" }, doneQuests),
      el("div", { class: "stat-label" }, `of ${totalQuests} quests`),
    ),
    el("div", { class: "card stat-card" },
      el("div", { class: "stat-num big" }, State.totalCompletedLessons()),
      el("div", { class: "stat-label" }, `of ${State.totalLessons()} lessons`),
    ),
    el("div", { class: "card stat-card" },
      el("div", { class: "stat-num big" }, s.savedPrompts.length),
      el("div", { class: "stat-label" }, "saved prompts"),
    ),
    el("div", { class: "card stat-card" },
      el("div", { class: "stat-num big" }, s.agentSpecs.length),
      el("div", { class: "stat-label" }, "forged agents"),
    ),
  ));

  // Forged agents
  if (s.agentSpecs.length > 0) {
    content.appendChild(el("div", { class: "label section-label" }, "⚔️ Your forged agents"));
    s.agentSpecs.forEach(spec => {
      content.appendChild(el("div", { class: "card" },
        el("div", { class: "agent-spec-header" },
          el("div", { class: "agent-spec-name" }, spec.name || "Unnamed agent"),
          el("button", { class: "icon-btn", onclick: () => {
            navigator.clipboard.writeText(spec.export).then(() => toast("📋 Copied full spec"));
          }}, "📋"),
        ),
        el("div", { class: "agent-spec-task" }, spec.task || ""),
      ));
    });
  }

  // Settings
  content.appendChild(el("div", { class: "label section-label" }, "⚙️ Settings"));
  content.appendChild(el("div", { class: "card" },
    el("label", { class: "settings-row" },
      el("span", {},
        el("div", {}, "Unlock everything"),
        el("div", { style: "color:var(--sub);font-size:11px;margin-top:2px" }, "Skip linear progression — access all modules and quests"),
      ),
      el("input", { type: "checkbox", checked: s.devUnlockAll ? "checked" : null, onchange: (e) => {
        s.devUnlockAll = e.target.checked;
        State.save();
        toast(s.devUnlockAll ? "🔓 All content unlocked" : "🔒 Linear progression on");
      }}),
    ),
    el("label", { class: "settings-row" },
      el("span", {}, "Reduce motion"),
      el("input", { type: "checkbox", checked: s.reduceMotion ? "checked" : null, onchange: (e) => {
        s.reduceMotion = e.target.checked;
        document.body.classList.toggle("reduce-motion", s.reduceMotion);
        State.save();
      }}),
    ),
    el("label", { class: "settings-row" },
      el("span", {}, "Sound effects"),
      el("input", { type: "checkbox", checked: s.soundOn ? "checked" : null, onchange: (e) => {
        s.soundOn = e.target.checked;
        State.save();
      }}),
    ),
    el("button", { class: "btn btn-ghost btn-block", onclick: () => State.reset() }, "🔄 Reset all progress"),
  ));

  app.appendChild(renderShell(content));
}

// ============================================================
//  BADGES
// ============================================================
function renderBadges(app) {
  const content = el("div", {});
  content.appendChild(el("h1", { class: "page-title" }, "🏆 Achievements"));
  const badges = computeBadges();
  const grid = el("div", { class: "badges-grid" });
  badges.forEach(b => {
    grid.appendChild(el("div", { class: `card badge-card ${b.unlocked ? "unlocked" : "locked"}` },
      el("div", { class: "badge-icon" }, b.unlocked ? b.icon : "🔒"),
      el("div", { class: "badge-name" }, b.name),
      el("div", { class: "badge-desc" }, b.desc),
    ));
  });
  content.appendChild(grid);
  app.appendChild(renderShell(content));
}

function computeBadges() {
  const s = State.data;
  const questsCompleted = Object.keys(s.completedQuests).length;
  return [
    { name: "First Steps", desc: "Complete your first lesson", icon: "👶", unlocked: State.totalCompletedLessons() >= 1 },
    { name: "Quest Rookie", desc: "Complete your first quest", icon: "🎯", unlocked: questsCompleted >= 1 },
    { name: "Streak x3", desc: "3-day streak", icon: "🔥", unlocked: s.streak >= 3 },
    { name: "Streak x7", desc: "7-day streak", icon: "🔥", unlocked: s.streak >= 7 },
    { name: "Foundation Master", desc: "Beat Module 1 boss", icon: "⚡", unlocked: !!s.completedQuests["m1-boss"] },
    { name: "Mission Specialist", desc: "Beat Module 2 boss", icon: "🎯", unlocked: !!s.completedQuests["m2-boss"] },
    { name: "Agent Smith", desc: "Forge your first agent", icon: "⚔️", unlocked: s.agentSpecs.length >= 1 },
    { name: "Prompt Hoarder", desc: "Save 5 prompts to your Lab", icon: "⚡", unlocked: s.savedPrompts.length >= 5 },
    { name: "The Architect", desc: "Complete all 3 modules", icon: "🏛️", unlocked: !!s.completedQuests["m1-boss"] && !!s.completedQuests["m2-boss"] && !!s.completedQuests["m3-capstone"] },
  ];
}

// ============================================================
//  AGENT FORGE (capstone builder — validates real build, grades, live-tests)
// ============================================================

// Local validation rules — enforces a *real* build, not a click-through
function validateSpec(spec) {
  const errors = [];
  const warnings = [];
  const rules = [
    { key: "name", min: 4, label: "Agent name" },
    { key: "task", min: 25, label: "Task description" },
    { key: "does", min: 40, label: "What it DOES" },
    { key: "doesNot", min: 30, label: "What it DOES NOT do" },
    { key: "role", min: 25, label: "Role / persona" },
    { key: "context", min: 40, label: "Context it needs" },
    { key: "tone", min: 20, label: "Tone & format" },
  ];
  rules.forEach(r => {
    const val = (spec[r.key] || "").trim();
    if (!val) errors.push(`${r.label} is empty`);
    else if (val.length < r.min) errors.push(`${r.label} is too short (need ~${r.min}+ chars, got ${val.length})`);
  });
  // Boundary keyword check
  const doesNot = (spec.doesNot || "").toLowerCase();
  if (doesNot && !/\b(never|not|do not|don't|avoid|refuse|skip|reject|escalate|flag)\b/.test(doesNot)) {
    warnings.push("'Does NOT' should include hard-negation language like 'never', 'do not', or 'escalate'.");
  }
  // Boundaries count
  const doesNotItems = doesNot.split(/[.\n;]/).filter(s => s.trim().length > 5);
  if (doesNotItems.length < 2) warnings.push("Add at least 2 distinct boundaries (module 3 requirement).");
  // Uncertainty behavior
  const uncertaintyBlob = ((spec.boundaries || "") + " " + doesNot).toLowerCase();
  if (!/\b(uncertain|unclear|ambigu|clarif|ask|escalate|flag)\b/.test(uncertaintyBlob)) {
    warnings.push("Specify what the agent does when it's uncertain — this is the #1 hallucination guard.");
  }
  // Generic placeholders
  if (/(insert|todo|xxx|lorem|foo|bar|test|placeholder)/i.test(JSON.stringify(spec))) {
    errors.push("Placeholder text detected. Use real details from your actual work.");
  }
  return { errors, warnings, passed: errors.length === 0 };
}

function renderForge(app) {
  Tutor.setContext({ route: "Agent Forge", moduleTitle: "Module 3", questTitle: "Forge your agent", lessonTitle: "Live build" });
  const content = el("div", {});
  content.appendChild(el("h1", { class: "page-title" }, "⚔️ Agent Forge"));
  content.appendChild(el("p", { class: "page-sub" }, "Design a real agent for your actual work. Uses the 5-step framework from Module 3. Every field is validated — no placeholders, real content only."));

  content.appendChild(el("div", { class: "validation-banner ok" },
    el("div", { class: "icon" }, "🧠"),
    el("div", { class: "msg" },
      el("strong", {}, "Stuck? "),
      "Open the Tutor (bottom-right) — Claude sees your draft and coaches you through it."
    )
  ));

  // Prefill from last spec if editing
  const last = State.data.agentSpecs[State.data.agentSpecs.length - 1] || {};

  const form = el("form", { class: "forge-form", onsubmit: (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const spec = {
      name: data.get("name"),
      task: data.get("task"),
      does: data.get("does"),
      doesNot: data.get("doesNot"),
      role: data.get("role"),
      context: data.get("context"),
      tone: data.get("tone"),
      boundaries: data.get("boundaries"),
      knowledge: data.get("knowledge"),
      model: data.get("model"),
    };
    const validation = validateSpec(spec);

    // Update tutor context with the draft so it can coach on it
    spec.export = buildAgentExport(spec);
    Tutor.setContext({ agentDraft: spec.export });

    if (!validation.passed) {
      showValidationErrors(form, validation);
      return;
    }
    showExport(app, spec, validation);
  }});

  const fields = [
    { name: "name", label: "Agent name", placeholder: "e.g., Weekly Standup Summarizer", required: true },
    { name: "task", label: "One-sentence task", type: "textarea", rows: 2, placeholder: "e.g., I need help turning meeting transcripts into a shareable summary with action items.", required: true, help: "Step 1: Define the task" },
    { name: "does", label: "What it DOES", type: "textarea", rows: 3, placeholder: "e.g., Produces a 5-bullet summary, extracts action items with owners, flags decisions.", required: true },
    { name: "doesNot", label: "What it DOES NOT do (boundaries)", type: "textarea", rows: 3, placeholder: "e.g., Never fabricates action items. Never assigns owners without a clear callout in the transcript. Escalates ambiguity to me.", required: true, help: "Step 1: Boundaries prevent scope creep" },
    { name: "role", label: "Role / persona", type: "textarea", rows: 2, placeholder: "e.g., You are a senior product operations specialist with 10 years of experience running distributed engineering teams.", required: true, help: "Step 2: Role gives AI a lens" },
    { name: "context", label: "Context it needs", type: "textarea", rows: 3, placeholder: "e.g., I lead a 6-person AI product team. We run weekly 30-min syncs. Our decisions must include a 'why' and a next-check date.", required: true },
    { name: "tone", label: "Tone & format", type: "textarea", rows: 2, placeholder: "e.g., Direct, warm, no fluff. Sections: Wins · Blockers · Decisions · Action items (owner + date) · Next check.", required: true },
    { name: "boundaries", label: "Uncertainty behavior", type: "textarea", rows: 2, placeholder: "e.g., When action items are ambiguous, list them under 'Needs clarification' instead of guessing owners.", help: "Step 2: Explicit uncertainty behavior = fewer hallucinations" },
    { name: "knowledge", label: "Knowledge / reference materials (optional)", type: "textarea", rows: 2, placeholder: "e.g., Team charter, past 3 exemplary summaries, glossary of internal terms.", help: "Step 3: What to upload as reference" },
    { name: "model", label: "Model preference", type: "select", options: [
      "Claude Sonnet — balanced default",
      "Claude Opus — deepest reasoning",
      "Claude Haiku — fast, cheap, high volume",
      "GPT-4 / GPT-4o — general",
      "Gemini 1.5 Pro — long context",
      "Custom / other",
    ], help: "Step 5: Match model to task complexity" },
  ];

  fields.forEach(f => {
    const row = el("div", { class: "form-row" });
    row.appendChild(el("label", { class: "form-label", for: f.name }, f.label));
    if (f.help) row.appendChild(el("div", { class: "form-help" }, f.help));
    let input;
    const prefill = last[f.name] || "";
    if (f.type === "textarea") {
      input = el("textarea", { name: f.name, id: f.name, rows: f.rows || 3, placeholder: f.placeholder, required: f.required ? "" : null }, prefill);
    } else if (f.type === "select") {
      input = el("select", { name: f.name, id: f.name });
      f.options.forEach(o => input.appendChild(el("option", { value: o, selected: prefill === o ? "" : null }, o)));
    } else {
      input = el("input", { type: "text", name: f.name, id: f.name, placeholder: f.placeholder, required: f.required ? "" : null, value: prefill });
    }
    // Live-update tutor context on any input change
    input.addEventListener("input", () => {
      const draftData = new FormData(form);
      const draft = {};
      draftData.forEach((v, k) => draft[k] = v);
      draft.export = buildAgentExport(draft);
      Tutor.setContext({ agentDraft: draft.export });
    });
    row.appendChild(input);
    form.appendChild(row);
  });

  const validationSlot = el("div", { id: "validation-slot" });
  form.appendChild(validationSlot);
  form.appendChild(el("button", { type: "submit", class: "btn btn-primary btn-block" }, "🔥 Forge & validate"));
  content.appendChild(form);
  app.appendChild(renderShell(content));
}

function showValidationErrors(form, validation) {
  const slot = form.querySelector("#validation-slot");
  slot.innerHTML = "";
  if (validation.errors.length) {
    slot.appendChild(el("div", { class: "validation-banner err" },
      el("div", { class: "icon" }, "⚠️"),
      el("div", { class: "msg" },
        el("strong", {}, "Build not ready — real content required:"),
        el("ul", { class: "validation-list" },
          ...validation.errors.map(e => el("li", {}, e))
        )
      )
    ));
  }
  if (validation.warnings.length) {
    slot.appendChild(el("div", { class: "validation-banner warn" },
      el("div", { class: "icon" }, "💡"),
      el("div", { class: "msg" },
        el("strong", {}, "Recommended improvements:"),
        el("ul", { class: "validation-list" },
          ...validation.warnings.map(w => el("li", {}, w))
        ),
        el("div", { style: "margin-top:8px;font-size:12px;color:var(--sub)" },
          "Tap 🧠 Tutor for coaching, or submit to grade what you have."
        )
      )
    ));
  }
  slot.scrollIntoView({ behavior: "smooth", block: "center" });
}

function buildAgentExport(s) {
  return `# ${s.name || "Agent"}

## Role
${s.role || ""}

## What you do
${s.does || ""}

## What you do NOT do
${s.doesNot || ""}

## Context you need to know
${s.context || ""}

## Tone & output format
${s.tone || ""}

## When uncertain
${s.boundaries || "Ask a clarifying question before proceeding when stakes are high."}

## Reference materials
${s.knowledge || "(upload as knowledge base)"}

## Recommended model
${s.model || "Claude Sonnet"}

---
Task this agent supports:
${s.task || ""}

Generated by AgentForge Academy — paste this into ChatGPT (Custom GPT), Claude (Project instructions), Gemini (Gem), or any custom agent framework.
`;
}

function showExport(app, spec, validation) {
  State.saveAgentSpec(spec);
  Tutor.setContext({ agentDraft: spec.export });

  // Mark capstone complete (only after real build passes validation)
  if (!State.isQuestComplete("m3-capstone")) {
    const capstone = findQuestById("m3-capstone");
    if (capstone) {
      State.markQuestComplete("m3-capstone", 100);
      State.addXp(capstone.quest.xp);
      toast(`+${capstone.quest.xp} XP — Capstone conquered!`);
    }
  }

  const content = el("div", {});
  content.appendChild(el("h1", { class: "page-title" }, "⚔️ Agent forged"));
  content.appendChild(el("p", { class: "page-sub" }, `Meet: ${spec.name}. Grade it, test it live, or paste it into your AI tool.`));

  if (validation && validation.warnings.length) {
    content.appendChild(el("div", { class: "validation-banner warn" },
      el("div", { class: "icon" }, "💡"),
      el("div", { class: "msg" },
        el("strong", {}, "Consider improving:"),
        el("ul", { class: "validation-list" },
          ...validation.warnings.map(w => el("li", {}, w))
        )
      )
    ));
  }

  content.appendChild(el("div", { class: "card" },
    el("div", { class: "label" }, "📜 Your agent spec"),
    el("pre", { class: "prompt-code export" }, spec.export),
    el("div", { class: "prompt-actions" },
      el("button", { class: "btn btn-primary", onclick: () => {
        navigator.clipboard.writeText(spec.export).then(() => toast("📋 Full spec copied"));
      }}, "📋 Copy spec"),
      el("button", { class: "btn btn-outline", onclick: () => {
        const blob = new Blob([spec.export], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = el("a", { href: url, download: `${(spec.name || "agent").replace(/\s+/g, "-").toLowerCase()}.md` });
        document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(url);
      }}, "⬇️ Download"),
    )
  ));

  // AI grade
  content.appendChild(renderGradeCard(spec));

  // Live test
  content.appendChild(renderTestCard(spec));

  content.appendChild(el("div", { class: "finish-actions" },
    el("a", { href: "#/forge", class: "btn btn-ghost btn-block" }, "🔨 Forge another"),
    el("a", { href: "#/you", class: "btn btn-ghost btn-block" }, "👤 Saved agents"),
    el("a", { href: "#/", class: "btn btn-ghost btn-block" }, "🏠 Home"),
  ));
  burstConfetti();
  app.innerHTML = "";
  app.appendChild(renderShell(content));
}

function renderGradeCard(spec) {
  const card = el("div", { class: "card grade-card" });
  card.appendChild(el("div", { class: "label" }, "🎓 AI grader (Claude)"));
  card.appendChild(el("p", { class: "page-sub", style: "margin-top:4px" },
    "Have Claude grade your agent spec against the Module 3 rubric."));
  const slot = el("div", {});
  card.appendChild(slot);
  const gradeBtn = el("button", { class: "btn btn-primary btn-block", onclick: async () => {
    if (!Tutor.state.apiKey) {
      // Handoff mode: build a grading prompt and copy to clipboard for Claude Code
      const rubric = `Grade this AI assistant spec against a rubric (0-2 each, total /10):
- Role clarity
- Task specificity
- Boundaries (at least 2 explicit "does NOT")
- Tone/format reproducibility
- Uncertainty behavior

Return: score /10, verdict (PASS/REVISE), 2 strengths, 2 gaps, and 2 specific fixes.

Spec:
\`\`\`
${spec.export}
\`\`\``;
      try { await navigator.clipboard.writeText(rubric); } catch (e) {}
      slot.innerHTML = "";
      slot.appendChild(el("div", { class: "validation-banner ok" },
        el("div", { class: "icon" }, "📋"),
        el("div", { class: "msg" },
          el("strong", {}, "Grading prompt copied to clipboard."),
          el("div", { style: "margin-top:6px;color:var(--sub);font-size:12px" },
            "Paste it into your Claude Code terminal. Or use the 🧠 Tutor drawer to set an API key for in-app grading."
          )
        )
      ));
      return;
    }
    gradeBtn.textContent = "Grading...";
    gradeBtn.disabled = true;
    try {
      const grade = await Tutor.grade(spec);
      slot.innerHTML = "";
      slot.appendChild(el("div", { class: "grade-score" }, `${grade.score}/10`));
      slot.appendChild(el("div", { class: "grade-verdict-wrap" },
        el("span", { class: `grade-verdict ${grade.verdict === "PASS" ? "pass" : "revise"}` }, grade.verdict)
      ));
      if (grade.strengths?.length) {
        slot.appendChild(el("div", { class: "grade-section" },
          el("h4", {}, "✅ Strengths"),
          el("ul", { class: "grade-list" }, ...grade.strengths.map(s => el("li", {}, s))),
        ));
      }
      if (grade.gaps?.length) {
        slot.appendChild(el("div", { class: "grade-section" },
          el("h4", {}, "⚠️ Gaps"),
          el("ul", { class: "grade-list" }, ...grade.gaps.map(g => el("li", {}, g))),
        ));
      }
      if (grade.specific_fixes?.length) {
        slot.appendChild(el("div", { class: "grade-section" },
          el("h4", {}, "🔧 Specific fixes"),
          ...grade.specific_fixes.map(f =>
            el("div", { class: "grade-fix" },
              el("div", { class: "field" }, f.field),
              el("div", { style: "color:var(--sub);margin-top:4px" }, "Current: " + (f.current || "—")),
              el("div", { style: "color:var(--ink);margin-top:2px" }, "Suggested: " + (f.suggested || "—")),
            )
          ),
        ));
      }
      if (grade.next_step) {
        slot.appendChild(el("div", { class: "grade-section" },
          el("h4", {}, "➡️ Next step"),
          el("div", { style: "font-size:14px;line-height:1.5" }, grade.next_step),
        ));
      }
      gradeBtn.textContent = "🔁 Re-grade";
      gradeBtn.disabled = false;
    } catch (e) {
      slot.innerHTML = "";
      slot.appendChild(el("div", { class: "validation-banner err" },
        el("div", { class: "icon" }, "⚠️"),
        el("div", { class: "msg" }, `Grading failed: ${e.message}. Try Copy-to-Claude-Code mode instead.`)
      ));
      gradeBtn.textContent = "🎓 Grade with Claude";
      gradeBtn.disabled = false;
    }
  }}, "🎓 Grade with Claude");
  card.appendChild(gradeBtn);
  return card;
}

function renderTestCard(spec) {
  const card = el("div", { class: "card test-agent" });
  card.appendChild(el("div", { class: "label" }, "🧪 Live-test your agent"));
  card.appendChild(el("p", { class: "page-sub", style: "margin-top:4px" },
    "Send a real prompt to your agent. See how it actually behaves."));
  const input = el("textarea", { class: "test-input", placeholder: "Ask your agent something — e.g., 'Summarize this transcript...' or paste real inputs it would receive." });
  card.appendChild(input);
  const respSlot = el("div", {});
  card.appendChild(respSlot);
  const runBtn = el("button", { class: "btn btn-primary btn-block", onclick: async () => {
    const testPrompt = input.value.trim();
    if (!testPrompt) { toast("Type a test prompt first"); return; }
    if (!Tutor.state.apiKey) {
      // Handoff: build a prompt that pipes your agent + test into Claude Code
      const runPrompt = `Please act as my custom AI assistant defined below, and respond to the test prompt.\n\nMy assistant spec:\n\`\`\`\n${spec.export}\n\`\`\`\n\nTest prompt:\n${testPrompt}`;
      try { await navigator.clipboard.writeText(runPrompt); } catch (e) {}
      respSlot.innerHTML = "";
      respSlot.appendChild(el("div", { class: "validation-banner ok" },
        el("div", { class: "icon" }, "📋"),
        el("div", { class: "msg" },
          el("strong", {}, "Test prompt copied to clipboard."),
          el("div", { style: "margin-top:6px;color:var(--sub);font-size:12px" },
            "Paste into Claude Code to see how your agent responds. Or use the 🧠 Tutor drawer to set an API key for in-app live testing."
          )
        )
      ));
      return;
    }
    runBtn.textContent = "Running...";
    runBtn.disabled = true;
    respSlot.innerHTML = "";
    try {
      const reply = await Tutor.runAgent(spec.export, testPrompt);
      respSlot.appendChild(el("div", { class: "label", style: "margin-top:12px" }, "Agent response"));
      respSlot.appendChild(el("div", { class: "test-response" }, reply));
      respSlot.appendChild(el("div", { class: "prompt-actions" },
        el("button", { class: "btn btn-outline", onclick: () => {
          Tutor.setContext({ agentDraft: spec.export });
          if (!tutorOpen) toggleTutor();
          setTimeout(() => {
            const ti = document.getElementById("tutor-input");
            if (ti) {
              ti.value = `My agent gave this response to "${testPrompt}":\n\n${reply}\n\nIs this consistent with my spec? What should I tighten?`;
              ti.focus();
            }
          }, 400);
        }}, "🧠 Review with tutor"),
      ));
    } catch (e) {
      respSlot.appendChild(el("div", { class: "validation-banner err" },
        el("div", { class: "icon" }, "⚠️"),
        el("div", { class: "msg" }, `Run failed: ${e.message}`)
      ));
    } finally {
      runBtn.textContent = "🚀 Run test";
      runBtn.disabled = false;
    }
  }}, "🚀 Run test");
  card.appendChild(runBtn);
  return card;
}

// ============================================================
//  FOCUS TIMER (Pomodoro-style for ADHD)
// ============================================================
let timerInterval = null;

function renderFocusTimer(app) {
  const content = el("div", { class: "focus-timer-content" });
  content.appendChild(el("h1", { class: "page-title" }, "⏱️ Focus Session"));
  content.appendChild(el("p", { class: "page-sub" }, "Pick a length. Pick one thing. Do only that until the timer ends."));

  const state = { seconds: 0, running: false, task: "" };

  const durations = [
    { label: "5 min", secs: 5 * 60, sub: "Quick sprint" },
    { label: "15 min", secs: 15 * 60, sub: "Deep dive" },
    { label: "25 min", secs: 25 * 60, sub: "Full pomodoro" },
    { label: "50 min", secs: 50 * 60, sub: "Extended focus" },
  ];

  const timerDisplay = el("div", { class: "timer-display" }, "25:00");
  const taskInput = el("input", { type: "text", class: "task-input", placeholder: "One thing you'll focus on..." });

  function fmt(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function updateDisplay() {
    timerDisplay.textContent = fmt(state.seconds);
    if (state.seconds === 0 && state.running) {
      state.running = false;
      clearInterval(timerInterval);
      timerDisplay.classList.add("done");
      toast("🎉 Session complete!");
      playPop("correct");
      if (Notification.permission === "granted") {
        new Notification("Focus session complete", { body: state.task || "Great work" });
      }
    }
  }

  function tick() {
    if (state.running && state.seconds > 0) {
      state.seconds--;
      updateDisplay();
    }
  }

  const durationRow = el("div", { class: "duration-row" });
  durations.forEach(d => {
    durationRow.appendChild(el("button", { class: "duration-btn", onclick: () => {
      if (state.running) return;
      state.seconds = d.secs;
      updateDisplay();
      timerDisplay.classList.remove("done");
      $$(".duration-btn", durationRow).forEach(b => b.classList.remove("active"));
      event.target.closest(".duration-btn").classList.add("active");
    }},
      el("div", { class: "duration-label" }, d.label),
      el("div", { class: "duration-sub" }, d.sub),
    ));
  });

  const startBtn = el("button", { class: "btn btn-primary btn-block big", onclick: () => {
    if (state.running) {
      state.running = false;
      clearInterval(timerInterval);
      startBtn.textContent = "▶ Resume";
    } else {
      if (state.seconds === 0) { toast("Pick a duration first"); return; }
      state.task = taskInput.value.trim();
      state.running = true;
      timerInterval = setInterval(tick, 1000);
      startBtn.textContent = "⏸ Pause";
      if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
      }
    }
  }}, "▶ Start focus");

  content.appendChild(el("div", { class: "card focus-card-big" },
    timerDisplay,
    taskInput,
    durationRow,
    startBtn,
    el("button", { class: "btn btn-ghost btn-block", onclick: () => {
      state.running = false;
      state.seconds = 0;
      clearInterval(timerInterval);
      updateDisplay();
      timerDisplay.classList.remove("done");
      startBtn.textContent = "▶ Start focus";
    }}, "🔄 Reset"),
  ));

  content.appendChild(el("div", { class: "card focus-tips" },
    el("div", { class: "label" }, "🧠 ADHD focus tips"),
    el("ul", { class: "tip-list" },
      el("li", {}, "Say your task out loud once before starting."),
      el("li", {}, "Close every other tab. Phone on airplane mode."),
      el("li", {}, "If you get distracted, note the thought on paper — return."),
      el("li", {}, "Finished early? Take the break anyway. Rest is part of the loop."),
    ),
  ));

  app.appendChild(renderShell(content));

  // Cleanup interval on route change
  const cleanup = () => {
    clearInterval(timerInterval);
    window.removeEventListener("hashchange", cleanup);
  };
  window.addEventListener("hashchange", cleanup);
}

// ============================================================
//  UI FEEDBACK — toast, confetti, sounds
// ============================================================
function toast(msg) {
  const t = el("div", { class: "toast" }, msg);
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2400);
}

function burstConfetti() {
  if (State.data.reduceMotion) return;
  const colors = ["#F59E0B", "#2EC4B6", "#10B981", "#F8FAFC", "#EF4444"];
  const wrap = el("div", { class: "confetti-wrap" });
  for (let i = 0; i < 60; i++) {
    const c = el("div", { class: "confetti", style: `
      left: ${Math.random() * 100}%;
      background: ${colors[i % colors.length]};
      animation-delay: ${Math.random() * 0.4}s;
      animation-duration: ${1.5 + Math.random() * 1}s;
      width: ${6 + Math.random() * 6}px;
      height: ${8 + Math.random() * 10}px;
    `});
    wrap.appendChild(c);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3200);
}

function playPop(kind = "correct") {
  if (!State.data.soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    if (kind === "correct") {
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.15);
    } else {
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.2);
    }
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
}

// ============================================================
//  BOOT
// ============================================================
function boot() {
  State.load();
  if (State.data.reduceMotion) document.body.classList.add("reduce-motion");
  if (!location.hash) location.hash = "#/";
  router();
}

document.addEventListener("DOMContentLoaded", boot);
