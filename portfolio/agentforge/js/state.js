// AgentForge Academy — persistent state (localStorage)

const STORAGE_KEY = "agentforge_academy_v1";

const defaultState = () => ({
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessons: {},   // { "questId:idx": true }
  completedQuests: {},    // { questId: { score, ts } }
  unlockedBadges: {},
  savedPrompts: [],       // [{ id, title, template, savedAt }]
  agentSpecs: [],         // capstone exports
  focusMode: false,
  reduceMotion: false,
  soundOn: true,
  devUnlockAll: true,     // starts unlocked — user is beyond base level
  createdAt: Date.now(),
});

const State = {
  data: null,
  listeners: [],

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.data = raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
    } catch (e) {
      this.data = defaultState();
    }
    // Ensure devUnlockAll defaults to true even for existing saves (user requested full access)
    if (this.data.devUnlockAll === undefined) this.data.devUnlockAll = true;
    this.touchStreak();
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn("Save failed", e);
    }
    this.listeners.forEach(fn => fn(this.data));
  },

  subscribe(fn) {
    this.listeners.push(fn);
    return () => { this.listeners = this.listeners.filter(f => f !== fn); };
  },

  reset() {
    if (confirm("Reset all progress? This can't be undone.")) {
      this.data = defaultState();
      this.save();
      location.hash = "#/";
      location.reload();
    }
  },

  // --- Progress helpers ---

  touchStreak() {
    const today = new Date().toDateString();
    const last = this.data.lastActiveDate;
    if (!last) {
      this.data.streak = 1;
    } else if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      this.data.streak = last === yesterday ? this.data.streak + 1 : 1;
    }
    this.data.lastActiveDate = today;
  },

  addXp(amount) {
    const before = this.data.xp;
    this.data.xp += amount;
    this.save();
    const beforeLevel = Math.floor(before / ACADEMY.meta.xpPerLevel);
    const afterLevel = Math.floor(this.data.xp / ACADEMY.meta.xpPerLevel);
    return afterLevel > beforeLevel; // leveled up?
  },

  markLessonComplete(questId, idx) {
    const key = `${questId}:${idx}`;
    if (this.data.completedLessons[key]) return false;
    this.data.completedLessons[key] = Date.now();
    this.save();
    return true;
  },

  isLessonComplete(questId, idx) {
    return !!this.data.completedLessons[`${questId}:${idx}`];
  },

  markQuestComplete(questId, score) {
    this.data.completedQuests[questId] = { score, ts: Date.now() };
    this.save();
  },

  isQuestComplete(questId) {
    return !!this.data.completedQuests[questId];
  },

  questProgress(quest) {
    const total = quest.lessons.length;
    const done = quest.lessons.filter((_, i) => this.isLessonComplete(quest.id, i)).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  },

  moduleProgress(module) {
    const total = module.quests.length;
    const done = module.quests.filter(q => this.isQuestComplete(q.id)).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  },

  // Module unlock — respects devUnlockAll flag
  isModuleUnlocked(moduleIdx) {
    if (this.data.devUnlockAll) return true;
    if (moduleIdx === 0) return true;
    const prev = ACADEMY.modules[moduleIdx - 1];
    const boss = prev.quests.find(q => q.isBoss);
    return boss ? this.isQuestComplete(boss.id) : true;
  },

  // Quest unlock — respects devUnlockAll flag
  isQuestUnlocked(moduleId, questIdx) {
    if (this.data.devUnlockAll) return true;
    const module = ACADEMY.modules.find(m => m.id === moduleId);
    if (!module) return false;
    if (questIdx === 0) return true;
    const q = module.quests[questIdx];
    if (q.isBoss) {
      return module.quests.slice(0, questIdx).every(prev => this.isQuestComplete(prev.id));
    }
    return this.isQuestComplete(module.quests[questIdx - 1].id);
  },

  savePrompt(prompt) {
    if (!this.data.savedPrompts.some(p => p.id === prompt.id)) {
      this.data.savedPrompts.push({ ...prompt, savedAt: Date.now() });
      this.save();
      return true;
    }
    return false;
  },

  saveAgentSpec(spec) {
    this.data.agentSpecs.push({ ...spec, id: crypto.randomUUID(), savedAt: Date.now() });
    this.save();
  },

  level() {
    return Math.floor(this.data.xp / ACADEMY.meta.xpPerLevel) + 1;
  },
  xpInLevel() {
    return this.data.xp % ACADEMY.meta.xpPerLevel;
  },
  xpToNextLevel() {
    return ACADEMY.meta.xpPerLevel - this.xpInLevel();
  },

  totalLessons() {
    return ACADEMY.modules.reduce((n, m) => n + m.quests.reduce((n2, q) => n2 + q.lessons.length, 0), 0);
  },
  totalCompletedLessons() {
    return Object.keys(this.data.completedLessons).length;
  },
};

window.State = State;
