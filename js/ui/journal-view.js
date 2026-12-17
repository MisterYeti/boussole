import { store } from '../core/store.js';
import { dayKey, makeEntry, upsert, streak, averages } from '../core/journal.js';
import { esc, formatDay, toast, downloadFile } from './dom.js';

const SCALES = [
  ['mood', 'Mon humeur', ['😞', '😕', '😐', '🙂', '😄']],
  ['worry', 'Mon inquiétude', ['😌', '🙂', '😐', '😟', '😰']],
  ['jealousy', 'Ma jalousie', ['😌', '🙂', '😐', '😒', '😤']],
];

/** Onglet « Bilan » : check-in du soir, tendances, historique, sauvegarde. */
export function renderJournal(root) {
  const draw = () => {
    const { journal } = store.get();
    const today = journal.find((e) => e.date === dayKey()) ?? makeEntry();
    const avg = averages(journal);
    const days = streak(journal);

    root.innerHTML = `
      <p class="eyebrow">Mon bilan du soir · 1 minute, juste pour moi</p>
      <form class="card journal-form" id="journalForm">
        ${SCALES.map(([key, label, faces]) => `
          <fieldset class="scale">
            <legend>${label}</legend>
            ${faces.map((f, i) => `
              <label><input type="radio" name="${key}" value="${i + 1}" ${today[key] === i + 1 ? 'checked' : ''}><span>${f}</span></label>`).join('')}
          </fieldset>`).join('')}
        <label class="field"><span>Ce que j’ai bien fait aujourd’hui</span>
          <textarea name="good" rows="2" maxlength="600">${esc(today.good)}</textarea></label>
        <label class="field"><span>Ce que je ferais autrement</span>
          <textarea name="better" rows="2" maxlength="600">${esc(today.better)}</textarea></label>
        <button class="btn" type="submit">Enregistrer</button>
      </form>

      <div class="stats">
        <div class="stat"><span class="stat-value">${days}</span><span class="stat-label">jour${days > 1 ? 's' : ''} d’affilée</span></div>
        ${avg ? `
          <div class="stat"><span class="stat-value">${avg.mood}</span><span class="stat-label">humeur · 7 j</span></div>
          <div class="stat"><span class="stat-value">${avg.worry}</span><span class="stat-label">inquiétude · 7 j</span></div>
          <div class="stat"><span class="stat-value">${avg.jealousy}</span><span class="stat-label">jalousie · 7 j</span></div>` : ''}
      </div>

      <h2 class="section-title">Historique</h2>
      <ul class="history">
        ${journal.slice(0, 30).map((e) => `
          <li><p class="history-date">${esc(formatDay(e.date))} · ${SCALES.map(([k, , f]) => f[e[k] - 1]).join(' ')}</p>
            ${e.good ? `<p>✅ ${esc(e.good)}</p>` : ''}${e.better ? `<p>🔁 ${esc(e.better)}</p>` : ''}</li>`).join('') || '<li class="empty">Ton premier bilan ce soir ?</li>'}
      </ul>

      <h2 class="section-title">Sauvegarde</h2>
      <div class="row">
        <button class="btn btn-ghost" id="exportBtn" type="button">Exporter</button>
        <label class="btn btn-ghost">Importer<input type="file" id="importInput" accept="application/json" hidden></label>
      </div>
      <p class="hint">Tout reste sur ce téléphone. Exporte de temps en temps pour ne rien perdre.</p>
    `;

    root.querySelector('#journalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget));
      store.set({ journal: upsert(store.get().journal, makeEntry({ ...today, ...data, date: dayKey() })) });
      toast('Bilan enregistré 🌙');
      draw();
    });
    root.querySelector('#exportBtn').addEventListener('click', () =>
      downloadFile(`boussole-${dayKey()}.json`, store.exportJson()),
    );
    root.querySelector('#importInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        store.importJson(await file.text());
        toast('Sauvegarde importée ✓');
        draw();
      } catch (err) {
        toast(err.message);
      }
    });
  };
  draw();
}
