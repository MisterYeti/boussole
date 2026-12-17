/**
 * Journal du soir — logique pure (testable sans navigateur).
 * Une entrée par jour : { date: 'YYYY-MM-DD', mood, worry, jealousy (1..5), good, better }.
 */

export const SCALE = Object.freeze({ min: 1, max: 5 });

/** Date locale au format YYYY-MM-DD. */
export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const clamp = (n) => Math.min(SCALE.max, Math.max(SCALE.min, Math.round(Number(n) || 3)));

/** Normalise une entrée saisie par l'utilisateur. */
export function makeEntry({ date = dayKey(), mood, worry, jealousy, good = '', better = '' } = {}) {
  return {
    date,
    mood: clamp(mood),
    worry: clamp(worry),
    jealousy: clamp(jealousy),
    good: String(good).trim().slice(0, 600),
    better: String(better).trim().slice(0, 600),
  };
}

/** Insère ou remplace l'entrée du jour, triée du plus récent au plus ancien. */
export function upsert(entries, entry) {
  const rest = entries.filter((e) => e.date !== entry.date);
  return [entry, ...rest].sort((a, b) => b.date.localeCompare(a.date));
}

/** Nombre de jours consécutifs avec une entrée, en partant d'aujourd'hui (ou d'hier). */
export function streak(entries, today = new Date()) {
  const dates = new Set(entries.map((e) => e.date));
  const cursor = new Date(today);
  if (!dates.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let n = 0;
  while (dates.has(dayKey(cursor))) {
    n += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}

/** Moyennes sur les N dernières entrées. */
export function averages(entries, n = 7) {
  const recent = entries.slice(0, n);
  if (!recent.length) return null;
  const avg = (k) => Math.round((recent.reduce((s, e) => s + e[k], 0) / recent.length) * 10) / 10;
  return { mood: avg('mood'), worry: avg('worry'), jealousy: avg('jealousy'), count: recent.length };
}

/** Index déterministe pour la carte du jour (même carte toute la journée). */
export function cardIndex(length, date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);
  return ((dayOfYear % length) + length) % length;
}
