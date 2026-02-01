// src/store/appStore.js

const K = {
  TASKS: "premium_tasks_v2",
  META: "premium_meta_v2",
  GOALS: "premium_goals_v1",
  INV: "premium_inventory_v1",

  // legacy (old) xp key (if you used before)
  XP_LEGACY: "premium_xp_v1",
};

const LEVELS = [
  { name: "Beginner", min: 0 },
  { name: "Focused", min: 150 },
  { name: "Disciplined", min: 350 },
  { name: "Achiever", min: 650 },
  { name: "Elite Student", min: 1000 },
];

const DEFAULT_META = {
  xp: 250, // demo start XP
  levelName: "Beginner",
  streak: 0,
  lastDoneDate: null,
  achievements: [],
  lastNotifyAt: null,
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
function yesterdayISO() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}
function safeParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/* =========================
   TASKS
========================= */
export function loadTasks(fallback = []) {
  return safeParse(localStorage.getItem(K.TASKS), fallback);
}
export function saveTasks(tasks) {
  localStorage.setItem(K.TASKS, JSON.stringify(tasks));
}

/* =========================
   META (XP / LEVEL / STREAK / ACHIEVEMENTS)
========================= */
export function loadMeta() {
  // 1) current meta
  const meta = { ...DEFAULT_META, ...safeParse(localStorage.getItem(K.META), {}) };

  // 2) migrate legacy xp if meta xp not set but legacy exists
  const legacy = Number(localStorage.getItem(K.XP_LEGACY) || "NaN");
  if ((meta.xp == null || meta.xp === 0) && Number.isFinite(legacy) && legacy > 0) {
    meta.xp = legacy;
    const { current } = levelFromXP(meta.xp);
    meta.levelName = current.name;
    localStorage.setItem(K.META, JSON.stringify(meta));
  }

  return meta;
}

export function saveMeta(meta) {
  localStorage.setItem(K.META, JSON.stringify(meta));
}

/* =========================
   GOALS
========================= */
export function loadGoals(fallback = []) {
  return safeParse(localStorage.getItem(K.GOALS), fallback);
}
export function saveGoals(goals) {
  localStorage.setItem(K.GOALS, JSON.stringify(goals));
}

/* =========================
   LEVEL HELPERS
========================= */
export function levelFromXP(xp) {
  let current = LEVELS[0];
  for (const lv of LEVELS) {
    if (xp >= lv.min) current = lv;
  }
  const nextIndex = LEVELS.findIndex((x) => x.name === current.name) + 1;
  const next = LEVELS[nextIndex] || null;
  return { current, next };
}

/* =========================
   XP API (THIS FIXES Shop.jsx)
========================= */
export function getXP() {
  const meta = loadMeta();
  const n = Number(meta?.xp ?? 0);
  return Number.isFinite(n) ? n : 0;
}

export function setXP(x) {
  const safe = Math.max(0, Math.floor(Number(x || 0)));

  // update meta
  const meta = loadMeta();
  const { current } = levelFromXP(safe);
  const updated = { ...meta, xp: safe, levelName: current.name };
  saveMeta(updated);

  // keep legacy in sync (optional, but prevents old code bugs)
  localStorage.setItem(K.XP_LEGACY, String(safe));

  return safe;
}

export function addXP(amount = 0) {
  const cur = getXP();
  return setXP(cur + Number(amount || 0));
}

// ✅ Shop.jsx ishlatadigan funksiya
export function spendXP(amount = 0) {
  const cur = getXP();
  return setXP(cur - Number(amount || 0));
}

export function awardXP(amount) {
  // awardXP = addXP, but returns updated meta for profile page
  const next = addXP(amount);
  const meta = loadMeta();
  return { ...meta, xp: next };
}

/* =========================
   STREAK / ACHIEVEMENTS
========================= */
export function updateStreakOnDone() {
  const meta = loadMeta();
  const t = todayISO();
  const y = yesterdayISO();

  let streak = meta.streak || 0;

  if (meta.lastDoneDate === t) {
    // same day (no change)
  } else if (meta.lastDoneDate === y) {
    streak += 1;
  } else {
    streak = 1;
  }

  const updated = { ...meta, streak, lastDoneDate: t };
  const { current } = levelFromXP(updated.xp || 0);
  updated.levelName = current.name;

  saveMeta(updated);
  localStorage.setItem(K.XP_LEGACY, String(updated.xp || 0));
  return updated;
}

export function addAchievement(code) {
  const meta = loadMeta();
  if (meta.achievements.includes(code)) return meta;

  const updated = { ...meta, achievements: [...meta.achievements, code] };
  saveMeta(updated);
  return updated;
}

export function checkAchievements() {
  const tasks = loadTasks([]);
  const meta = loadMeta();
  const doneCount = tasks.filter((t) => t.done).length;

  if (doneCount >= 10) addAchievement("10_tasks");
  if (doneCount >= 25) addAchievement("25_tasks");
  if ((meta.streak || 0) >= 7) addAchievement("streak_7");
  if ((meta.streak || 0) >= 14) addAchievement("streak_14");
  if ((meta.streak || 0) >= 30) addAchievement("streak_30");
  if ((meta.xp || 0) >= 1000) addAchievement("xp_1000");

  return loadMeta();
}

/* =========================
   SUBJECT PLAN -> 3 TASKS
========================= */
export function pushSubjectPlan(subjectId) {
  const map = {
    eng: [
      { title: "IELTS: 10 ta so‘z + qaytarish", priority: "Medium" },
      { title: "Reading: 1 passage + 10 savol", priority: "High" },
      { title: "Speaking: 10 min shadowing", priority: "Low" },
    ],
    math: [
      { title: "Algebra: 20 ta misol", priority: "High" },
      { title: "Geometriya: 10 ta masala", priority: "Medium" },
      { title: "Xato daftar: 5 ta xato qayta ishlash", priority: "Low" },
    ],
    bio: [
      { title: "Konspekt: 1 bet (tushuncha)", priority: "Medium" },
      { title: "Test: 25 ta savol", priority: "High" },
      { title: "Diagram: 1 ta jarayon chizish", priority: "Low" },
    ],
    his: [
      { title: "Timeline: davr–hodisa–natija", priority: "Medium" },
      { title: "5 ta ‘Nega?’ savol bilan qaytarish", priority: "High" },
      { title: "Mini-test: 20 savol", priority: "Low" },
    ],
  };

  const tasks = loadTasks([]);
  const now = Date.now();

  const subjectName =
    subjectId === "eng"
      ? "Ingliz tili"
      : subjectId === "math"
      ? "Matematika"
      : subjectId === "bio"
      ? "Biologiya"
      : "Tarix";

  const toAdd = (map[subjectId] || []).map((x, i) => ({
    id: "p" + (now + i),
    subject: subjectId,
    subjectName,
    title: x.title,
    time: "Bugun",
    deadline: todayISO(),
    priority: x.priority,
    done: false,
    desc: "Auto plan",
    createdAt: new Date().toISOString(),
    todayPick: false,
  }));

  const updated = [...toAdd, ...tasks];
  saveTasks(updated);
  return updated;
}

/* =========================
   SHOP INVENTORY + BUY
========================= */
export function getInventory() {
  return safeParse(localStorage.getItem(K.INV), []);
}

export function isOwned(itemId) {
  return getInventory().includes(itemId);
}

export function buyItem(item) {
  const xp = getXP();

  if (isOwned(item.id)) return { ok: false, message: "Sotib olingan ✅", xp };

  if (xp < item.price)
    return { ok: false, message: "XP yetarli emas ❌", xp };

  // spend xp + add inventory
  const nextXP = setXP(xp - item.price);
  const inv = getInventory();
  const nextInv = [item.id, ...inv];
  localStorage.setItem(K.INV, JSON.stringify(nextInv));

  return { ok: true, message: "Sotib olindi 🎉", xp: nextXP, inventory: nextInv };
}
