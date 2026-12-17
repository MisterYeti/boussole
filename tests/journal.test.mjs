import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dayKey, makeEntry, upsert, streak, averages, cardIndex } from '../js/core/journal.js';

test('makeEntry borne les échelles et nettoie le texte', () => {
  const e = makeEntry({ date: '2026-12-17', mood: 9, worry: -2, jealousy: '3', good: '  bien  ' });
  assert.deepEqual([e.mood, e.worry, e.jealousy, e.good], [5, 1, 3, 'bien']);
});

test('upsert remplace l’entrée du même jour et trie', () => {
  let list = upsert([], makeEntry({ date: '2026-12-15', mood: 2 }));
  list = upsert(list, makeEntry({ date: '2026-12-17', mood: 3 }));
  list = upsert(list, makeEntry({ date: '2026-12-15', mood: 5 }));
  assert.deepEqual(list.map((e) => [e.date, e.mood]), [['2026-12-17', 3], ['2026-12-15', 5]]);
});

test('streak compte les jours consécutifs, même si aujourd’hui n’est pas encore rempli', () => {
  const today = new Date('2026-12-17T20:00:00');
  const d = (n) => { const x = new Date(today); x.setDate(x.getDate() - n); return dayKey(x); };
  const entries = [1, 2, 3, 5].map((n) => makeEntry({ date: d(n) }));
  assert.equal(streak(entries, today), 3);
  assert.equal(streak([makeEntry({ date: d(0) }), ...entries], today), 4);
});

test('averages et cardIndex', () => {
  const avg = averages([makeEntry({ mood: 4 }), makeEntry({ mood: 2 })]);
  assert.equal(avg.mood, 3);
  assert.equal(averages([]), null);
  const i = cardIndex(14, new Date('2026-12-17T08:00:00'));
  assert.equal(i, cardIndex(14, new Date('2026-12-17T23:00:00')));
  assert.ok(i >= 0 && i < 14);
});
