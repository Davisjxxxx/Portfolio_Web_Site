// AgentForge Academy — Claude Tutor
// Two modes:
//   1) Direct API — user's Anthropic key, called with dangerous-direct-browser-access header (stored in localStorage only)
//   2) Claude Code handoff — copies question+context to clipboard, user pastes in their Claude Code session
//
// The tutor gets full context: current quest, current lesson, user's build progress, and their agent-in-progress.

const TUTOR_KEY = "agentforge_tutor_v1";
const CLAUDE_MODEL_DEFAULT = "claude-sonnet-4-5";
const BRIDGE_BASE = ""; // same-origin when served by bridge.py

const Tutor = {
  state: null,
  ctx: {},          // context set by the current view
  bridgeUp: false,  // detected on load

  load() {
    try {
      const raw = localStorage.getItem(TUTOR_KEY);
      // Default = Claude Code handoff (user is running Claude Code + DeepSeek V4 Pro via CC routing)
      this.state = raw ? JSON.parse(raw) : { apiKey: "", model: CLAUDE_MODEL_DEFAULT, history: [], mode: "handoff" };
    } catch (e) {
      this.state = { apiKey: "", model: CLAUDE_MODEL_DEFAULT, history: [], mode: "handoff" };
    }
    // The portfolio copy has no local bridge; the tutor stays in copy/handoff mode.
    this.bridgeUp = false;
    this.state.mode = "handoff";
  },

  async detectBridge() {
    try {
      const r = await fetch(BRIDGE_BASE + "/api/ping", { method: "GET" });
      if (r.ok) {
        const j = await r.json();
        this.bridgeUp = !!j.ok;
      }
    } catch (e) {
      this.bridgeUp = false;
    }
    // Refresh panel if open
    if (document.getElementById("tutor-drawer")?.classList.contains("open")) {
      window.renderTutorPanel && renderTutorPanel();
    }
  },

  async askViaBridge(question) {
    // Bundle full context into the prompt so Claude has what it needs
    const composed = this.buildHandoffPrompt(question);
    const resp = await fetch(BRIDGE_BASE + "/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: composed }),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({ error: `HTTP ${resp.status}` }));
      throw new Error(err.error || `HTTP ${resp.status}`);
    }
    const data = await resp.json();
    const text = data.reply || "(no response)";
    this.state.history.push({ role: "user", content: question });
    this.state.history.push({ role: "assistant", content: text });
    this.save();
    return text;
  },

  save() {
    try { localStorage.setItem(TUTOR_KEY, JSON.stringify(this.state)); } catch (e) {}
  },

  setContext(ctx) {
    this.ctx = { ...this.ctx, ...ctx };
  },

  clearHistory() {
    this.state.history = [];
    this.save();
    renderTutorPanel();
  },

  systemPrompt() {
    const c = this.ctx;
    let parts = [
      "You are the AgentForge Academy in-app tutor, embedded in a gamified AI-training app.",
      "Your job: help the learner *actually build* their own AI assistants, agents, and prompt systems as they progress through the course.",
      "You provide troubleshooting, examples, and code/prompt review. You NEVER just do the work for them — you coach.",
      "Be concise. Use short paragraphs. Prefer numbered steps for how-to answers. Format code and prompt templates in fenced code blocks.",
      "If the user's build is missing a critical piece (role, boundaries, tone, uncertainty behavior), name it explicitly.",
      "You know their current context in the app:",
    ];
    if (c.route) parts.push(`- Current screen: ${c.route}`);
    if (c.moduleTitle) parts.push(`- Current module: ${c.moduleTitle}`);
    if (c.questTitle) parts.push(`- Current quest: ${c.questTitle}`);
    if (c.lessonTitle) parts.push(`- Current lesson: ${c.lessonTitle}`);
    if (c.lessonBody) parts.push(`- Lesson content excerpt: ${c.lessonBody.slice(0, 500)}`);
    if (c.agentDraft) {
      parts.push("\nUser's in-progress agent draft:\n```\n" + c.agentDraft + "\n```");
    }
    return parts.join("\n");
  },

  async ask(question) {
    if (!this.state.apiKey) throw new Error("no-api-key");
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.state.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: this.state.model,
        max_tokens: 1024,
        system: this.systemPrompt(),
        messages: [
          ...this.state.history.slice(-8), // last 4 turns of context
          { role: "user", content: question },
        ],
      }),
    });
    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`API error ${resp.status}: ${err.slice(0, 200)}`);
    }
    const data = await resp.json();
    const text = data.content?.[0]?.text || "(no response)";
    this.state.history.push({ role: "user", content: question });
    this.state.history.push({ role: "assistant", content: text });
    this.save();
    return text;
  },

  buildHandoffPrompt(question) {
    return [
      "I'm working through AgentForge Academy — an AI training app. Here's my current context:",
      "",
      this.ctx.moduleTitle ? `**Module:** ${this.ctx.moduleTitle}` : "",
      this.ctx.questTitle ? `**Quest:** ${this.ctx.questTitle}` : "",
      this.ctx.lessonTitle ? `**Lesson:** ${this.ctx.lessonTitle}` : "",
      this.ctx.lessonBody ? `**Lesson excerpt:**\n${this.ctx.lessonBody.slice(0, 800)}` : "",
      this.ctx.agentDraft ? `\n**My in-progress agent build:**\n\`\`\`\n${this.ctx.agentDraft}\n\`\`\`\n` : "",
      "",
      "**My question:**",
      question,
      "",
      "Coach me — don't just do it for me. Point out what's missing, suggest concrete next steps, and give me a concrete example if needed.",
    ].filter(Boolean).join("\n");
  },

  async grade(agentSpec) {
    // Structured grading of the user's forged agent
    if (!this.state.apiKey) throw new Error("no-api-key");
    const rubric = `You are grading an AI assistant spec built by a learner.
Rubric (0-2 each, total /10):
- Role clarity: is the role specific enough that another builder would land on the same persona?
- Task specificity: does it clearly say what the assistant does?
- Boundaries: are there at least 2 explicit "does NOT do" items?
- Tone/format: is the output shape reproducible?
- Uncertainty behavior: is there an explicit rule for what happens when the assistant is unsure?

Return JSON only:
{
  "score": <0-10>,
  "verdict": "PASS" | "REVISE",
  "strengths": ["...", "..."],
  "gaps": ["...", "..."],
  "specific_fixes": [
    { "field": "role|task|boundaries|tone|uncertainty", "current": "...", "suggested": "..." }
  ],
  "next_step": "one concrete action to take"
}`;
    const spec = JSON.stringify(agentSpec, null, 2);
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.state.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: this.state.model,
        max_tokens: 1500,
        system: rubric,
        messages: [{ role: "user", content: `Grade this agent spec:\n${spec}` }],
      }),
    });
    if (!resp.ok) throw new Error(`API error ${resp.status}`);
    const data = await resp.json();
    const text = data.content?.[0]?.text || "";
    // Extract JSON
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Could not parse grading response");
    return JSON.parse(match[0]);
  },

  async runAgent(agentExport, testPrompt) {
    // Actually invoke the user's forged agent to see how it responds
    if (!this.state.apiKey) throw new Error("no-api-key");
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.state.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: this.state.model,
        max_tokens: 1200,
        system: agentExport,
        messages: [{ role: "user", content: testPrompt }],
      }),
    });
    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(`API error ${resp.status}: ${err.slice(0, 200)}`);
    }
    const data = await resp.json();
    return data.content?.[0]?.text || "(no response)";
  },
};

window.Tutor = Tutor;

// ============================================================
//  UI
// ============================================================

let tutorOpen = false;

function toggleTutor() {
  const drawer = document.getElementById("tutor-drawer");
  tutorOpen = !tutorOpen;
  drawer.classList.toggle("open", tutorOpen);
  if (tutorOpen) renderTutorPanel();
}

function renderTutorPanel() {
  const panel = document.getElementById("tutor-panel");
  const s = Tutor.state;
  panel.innerHTML = "";

  const header = document.createElement("div");
  header.className = "tutor-header";
  header.innerHTML = `
    <div class="tutor-title">
      <span style="font-size:22px">🧠</span>
      <div>
        <div class="tutor-title-main">Claude Tutor</div>
        <div class="tutor-title-sub">Ask about your current build</div>
      </div>
    </div>
    <button class="icon-btn tutor-close" onclick="toggleTutor()">✕</button>
  `;
  panel.appendChild(header);

  // Context strip
  if (Tutor.ctx.questTitle || Tutor.ctx.lessonTitle) {
    const ctx = document.createElement("div");
    ctx.className = "tutor-context";
    ctx.innerHTML = `
      <div class="label">Context</div>
      ${Tutor.ctx.questTitle ? `<div>📍 ${Tutor.ctx.questTitle}</div>` : ""}
      ${Tutor.ctx.lessonTitle ? `<div style="color:var(--sub);font-size:12px">${Tutor.ctx.lessonTitle}</div>` : ""}
    `;
    panel.appendChild(ctx);
  }

  // Mode toggle — Claude Code handoff is default
  const bridgeLabel = Tutor.bridgeUp ? "💻 Claude Code · 🟢 LIVE" : "💻 Claude Code (copy only)";
  const modeRow = document.createElement("div");
  modeRow.className = "tutor-mode-row";
  modeRow.innerHTML = `
    <button class="mode-btn active" data-mode="handoff">${bridgeLabel}</button>
  `;
  modeRow.querySelectorAll(".mode-btn").forEach(b => {
    b.addEventListener("click", () => {
      s.mode = b.dataset.mode;
      Tutor.save();
      renderTutorPanel();
    });
  });
  panel.appendChild(modeRow);

  // In handoff mode, show status strip
  if (s.mode === "handoff") {
    const help = document.createElement("div");
    help.className = "tutor-key-row";
    if (Tutor.bridgeUp) {
      help.innerHTML = `
        <div class="label" style="color:var(--ok)">🟢 Claude Code bridge is LIVE</div>
        <div class="tutor-key-help" style="line-height:1.6">
          Your questions are sent directly to <code style="background:#05070A;padding:2px 6px;border-radius:4px">claude -p</code>
          with full context (current quest, lesson, and your draft agent).
          Replies stream back into this panel.
          <br><br>
          You can also ⬇️ download the question as .md to paste into a live session.
        </div>
      `;
    } else {
      help.innerHTML = `
        <div class="label" style="color:var(--arcane)">🟡 Portfolio demo — copy-only mode</div>
        <div class="tutor-key-help" style="line-height:1.6">
          This standalone portfolio copy has no local Claude bridge.
          Hit Send to copy your question with full app context, then paste it into your own AI tool.
        </div>
      `;
    }
    panel.appendChild(help);
    const recheck = help.querySelector("#tutor-recheck");
    if (recheck) recheck.addEventListener("click", async () => {
      recheck.textContent = "Checking...";
      recheck.disabled = true;
      await Tutor.detectBridge();
      window.toast && window.toast(Tutor.bridgeUp ? "🟢 Bridge online" : "🟡 Still offline");
      renderTutorPanel();
    });
  }

  // API key input (only in API mode)
  if (s.mode === "api") {
    const keyRow = document.createElement("div");
    keyRow.className = "tutor-key-row";
    const hasKey = !!s.apiKey;
    keyRow.innerHTML = `
      <div class="label">Anthropic API Key ${hasKey ? "· ✓ Set" : ""}</div>
      <div class="tutor-key-input">
        <input type="password" id="tutor-api-key" placeholder="sk-ant-..." value="${s.apiKey}" />
        <button class="btn btn-outline" id="tutor-save-key">Save</button>
      </div>
      <div class="tutor-key-help">
        Key stored only in your browser's localStorage. Get one at
        <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">console.anthropic.com</a>.
      </div>
    `;
    panel.appendChild(keyRow);
    keyRow.querySelector("#tutor-save-key").addEventListener("click", () => {
      const v = keyRow.querySelector("#tutor-api-key").value.trim();
      Tutor.state.apiKey = v;
      Tutor.save();
      renderTutorPanel();
      window.toast && window.toast("🔑 Key saved (this browser only)");
    });
  }

  // Chat history
  const chat = document.createElement("div");
  chat.className = "tutor-chat";
  chat.id = "tutor-chat";
  s.history.forEach(m => appendMessage(chat, m.role, m.content));
  if (s.history.length === 0) {
    const statusLine = s.mode === "api"
      ? "Uses your Anthropic API key. Set it above."
      : Tutor.bridgeUp
        ? "🟢 Live — every question goes straight to Claude Code with your context."
        : "Copies your question + context to clipboard for pasting into Claude Code.";
    chat.innerHTML = `
      <div class="tutor-empty">
        <div style="font-size:32px;margin-bottom:8px">💬</div>
        <div style="font-family:'Outfit',sans-serif;font-weight:700">Stuck on your build?</div>
        <div style="color:var(--sub);font-size:13px;margin:6px 0 14px">${statusLine}</div>
        <div class="tutor-suggested">
          <button class="suggested-q">Review my current agent draft — what's missing?</button>
          <button class="suggested-q">Suggest 3 real tasks in AI engineering worth automating</button>
          <button class="suggested-q">Why might my prompt give inconsistent outputs?</button>
          <button class="suggested-q">How do I test my agent for hallucinations?</button>
        </div>
      </div>
    `;
    chat.querySelectorAll(".suggested-q").forEach(b => {
      b.addEventListener("click", () => {
        document.getElementById("tutor-input").value = b.textContent;
        sendTutorMessage();
      });
    });
  }
  panel.appendChild(chat);

  // Input
  const inputRow = document.createElement("div");
  inputRow.className = "tutor-input-row";
  const canSend = s.mode === "api" || Tutor.bridgeUp;
  const sendLabel = canSend ? "🚀 Send" : "📋 Copy";
  const placeholder = s.mode === "api"
    ? "Ask Claude directly (uses your API key)..."
    : Tutor.bridgeUp
      ? "Ask Claude Code — real send, streams back here..."
      : "Type your question — will copy with full context...";
  inputRow.innerHTML = `
    <textarea id="tutor-input" placeholder="${placeholder}" rows="2"></textarea>
    <div style="display:flex;flex-direction:column;gap:6px">
      <button class="btn btn-primary" id="tutor-send" style="min-width:80px">${sendLabel}</button>
      ${s.mode === "handoff" ? `<button class="btn btn-outline" id="tutor-download" title="Download question as .md">⬇️</button>` : ""}
    </div>
  `;
  panel.appendChild(inputRow);
  inputRow.querySelector("#tutor-send").addEventListener("click", sendTutorMessage);
  inputRow.querySelector("#tutor-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) sendTutorMessage();
  });
  const dlBtn = inputRow.querySelector("#tutor-download");
  if (dlBtn) {
    dlBtn.addEventListener("click", () => {
      const question = document.getElementById("tutor-input").value.trim();
      if (!question) { window.toast && window.toast("Write a question first"); return; }
      const md = Tutor.buildHandoffPrompt(question);
      const blob = new Blob([md], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "agentforge-question.md";
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      window.toast && window.toast("⬇️ Downloaded — run: claude < ~/Downloads/agentforge-question.md");
    });
  }

  // Footer actions
  if (s.history.length > 0) {
    const footer = document.createElement("div");
    footer.className = "tutor-footer";
    footer.innerHTML = `<button class="text-btn" id="tutor-clear">Clear conversation</button>`;
    panel.appendChild(footer);
    footer.querySelector("#tutor-clear").addEventListener("click", () => Tutor.clearHistory());
  }
}

function appendMessage(container, role, text) {
  const msg = document.createElement("div");
  msg.className = `tutor-msg ${role}`;
  const bubble = document.createElement("div");
  bubble.className = "tutor-bubble";
  bubble.innerHTML = formatMessage(text);
  msg.appendChild(bubble);
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function formatMessage(text) {
  // Simple markdown-ish rendering: fenced code, inline code, line breaks
  let out = text
    .replace(/[<>&]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]))
    .replace(/```([\s\S]*?)```/g, (_, code) => `<pre class="tutor-code">${code}</pre>`)
    .replace(/`([^`\n]+)`/g, `<code>$1</code>`)
    .replace(/\*\*([^*]+)\*\*/g, `<strong>$1</strong>`)
    .replace(/\n/g, "<br>");
  return out;
}

async function sendTutorMessage() {
  const input = document.getElementById("tutor-input");
  const question = input.value.trim();
  if (!question) return;
  const s = Tutor.state;

  if (s.mode === "handoff") {
    const chat = document.getElementById("tutor-chat");
    if (chat.querySelector(".tutor-empty")) chat.innerHTML = "";
    appendMessage(chat, "user", question);
    input.value = "";
    input.disabled = true;

    // Prefer the local bridge (real send to Claude Code) if it's up
    if (Tutor.bridgeUp) {
      const thinking = document.createElement("div");
      thinking.className = "tutor-msg assistant thinking";
      thinking.innerHTML = `<div class="tutor-bubble">Claude Code is thinking<span class="dots">...</span></div>`;
      chat.appendChild(thinking);
      chat.scrollTop = chat.scrollHeight;
      try {
        const reply = await Tutor.askViaBridge(question);
        thinking.remove();
        appendMessage(chat, "assistant", reply);
      } catch (e) {
        thinking.remove();
        appendMessage(chat, "assistant",
          `⚠️ Bridge error: ${e.message}\n\nFalling back to clipboard mode. Paste in your Claude Code terminal manually.`);
        try {
          await navigator.clipboard.writeText(Tutor.buildHandoffPrompt(question));
          window.toast && window.toast("📋 Copied as fallback");
        } catch (_) {}
      } finally {
        input.disabled = false;
        input.focus();
      }
      return;
    }

    // No bridge — copy to clipboard
    try {
      await navigator.clipboard.writeText(Tutor.buildHandoffPrompt(question));
      window.toast && window.toast("📋 Copied — paste into Claude Code");
    } catch (e) {
      window.toast && window.toast("Copy failed — try the ⬇️ download button");
    }
    appendMessage(chat, "assistant",
      "**Copied to clipboard** with your app context bundled in.\n\n" +
      "This standalone portfolio copy is copy-only. Paste the question into your own AI tool."
    );
    input.disabled = false;
    input.focus();
    return;
  }

  if (!s.apiKey) {
    window.toast && window.toast("Add your API key above first");
    return;
  }

  const chat = document.getElementById("tutor-chat");
  if (chat.querySelector(".tutor-empty")) chat.innerHTML = "";
  appendMessage(chat, "user", question);
  input.value = "";
  input.disabled = true;

  const thinking = document.createElement("div");
  thinking.className = "tutor-msg assistant thinking";
  thinking.innerHTML = `<div class="tutor-bubble">Thinking<span class="dots">...</span></div>`;
  chat.appendChild(thinking);
  chat.scrollTop = chat.scrollHeight;

  try {
    const reply = await Tutor.ask(question);
    thinking.remove();
    appendMessage(chat, "assistant", reply);
  } catch (e) {
    thinking.remove();
    appendMessage(chat, "assistant", `⚠️ ${e.message}\n\nIf this is a CORS or 403 error, your API key may be invalid or your account may not have permission. Try Copy-to-Claude-Code mode instead.`);
  } finally {
    input.disabled = false;
    input.focus();
  }
}

// FAB
document.addEventListener("DOMContentLoaded", () => {
  Tutor.load();
  const fab = document.getElementById("tutor-fab");
  fab.addEventListener("click", toggleTutor);
});
window.toggleTutor = toggleTutor;
window.renderTutorPanel = renderTutorPanel;
