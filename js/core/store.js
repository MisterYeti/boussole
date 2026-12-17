/**
 * Store persistant minimal (localStorage), observable.
 * Tout reste sur l'appareil. Export / import JSON pour la sauvegarde.
 */
const KEY = 'boussole.v1';
const DEFAULTS = Object.freeze({ journal: [], favorites: [], ideasDone: [] });

function read() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { ...DEFAULTS };
  }
}

let state = read();
const listeners = new Set();

export const store = {
  get: () => state,
  set(patch) {
    state = { ...state, ...patch };
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* stockage plein ou désactivé : l'app continue en mémoire */
    }
    listeners.forEach((fn) => fn(state));
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  exportJson: () => JSON.stringify({ app: 'boussole', version: 1, exportedAt: new Date().toISOString(), data: state }, null, 2),
  importJson(text) {
    const parsed = JSON.parse(text);
    if (parsed?.app !== 'boussole' || typeof parsed.data !== 'object') throw new Error('Fichier non reconnu');
    store.set({ ...DEFAULTS, ...parsed.data });
  },
};
