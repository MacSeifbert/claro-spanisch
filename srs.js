const STORAGE_KEY = 'claro_state_v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Could not load state', e);
  }
  return {
    completedTopics: [],
    srs: {}, // id -> { intervalDays, ease, nextDue }
    mistakes: [] // { id, topicId, topicTitle, type, prompt, expected, given, why, streak, timestamp }
  };
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save state', e);
  }
}

export function scheduleSRS(state, itemId, quality) {
  // quality: 1 (again), 3 (good), 5 (easy)
  const now = Date.now();
  const prev = state.srs[itemId] || { intervalDays: 0, ease: 2.5, nextDue: now };
  let intervalDays = 1;
  let ease = prev.ease;

  if (quality < 3) {
    intervalDays = 0; // due immediately / today
    ease = Math.max(1.3, ease - 0.2);
  } else {
    if (prev.intervalDays === 0) intervalDays = 1;
    else if (prev.intervalDays === 1) intervalDays = 3;
    else intervalDays = Math.round(prev.intervalDays * ease);
    if (quality === 5) ease += 0.1;
  }

  const nextDue = now + intervalDays * 24 * 60 * 60 * 1000;
  state.srs[itemId] = { intervalDays, ease, nextDue };
  saveState(state);
}

export function getDueSRSItems(state, topics) {
  const now = Date.now();
  const due = [];
  for (const topic of topics) {
    for (const v of topic.vocab) {
      const entry = state.srs[v.id];
      if (!entry || entry.nextDue <= now) {
        due.push({ ...v, topicTitle: topic.title });
      }
    }
  }
  return due;
}

export function recordMistake(state, mistake) {
  const existing = state.mistakes.find((m) => m.id === mistake.id);
  if (existing) {
    existing.given = mistake.given;
    existing.streak = 0;
    existing.timestamp = Date.now();
  } else {
    state.mistakes.unshift({
      ...mistake,
      streak: 0,
      timestamp: Date.now()
    });
  }
  saveState(state);
}

export function resolveMistakeAttempt(state, mistakeId, isCorrect) {
  const idx = state.mistakes.findIndex((m) => m.id === mistakeId);
  if (idx === -1) return;
  if (isCorrect) {
    state.mistakes[idx].streak += 1;
    if (state.mistakes[idx].streak >= 2) {
      state.mistakes.splice(idx, 1);
    }
  } else {
    state.mistakes[idx].streak = 0;
  }
  saveState(state);
}
