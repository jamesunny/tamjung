// localStorage persistence
const KEY = 'tamjung.archive.v1';

export function defaultState() {
  return {
    lang: 'ko',
    sound: true,
    name: '',
    settings: {
      ai: {
        enabled: false,
        key: '',
        model: 'gpt-4o-mini',
        endpoint: 'https://api.openai.com/v1/chat/completions',
      },
    },
    progress: {},
    lastCaseId: null,
  };
}

function merge(base, loaded) {
  if (!loaded || typeof loaded !== 'object') return base;
  const out = { ...base, ...loaded };
  out.settings = { ...base.settings, ...(loaded.settings || {}) };
  out.settings.ai = { ...base.settings.ai, ...((loaded.settings && loaded.settings.ai) || {}) };
  out.progress = loaded.progress && typeof loaded.progress === 'object' ? loaded.progress : {};
  if (!['ko', 'en'].includes(out.lang)) out.lang = 'ko';
  out.sound = out.sound !== false;
  return out;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    return merge(defaultState(), JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
