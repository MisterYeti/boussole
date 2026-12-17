import { TEMPLATES } from '../data/content.js';
import { store } from '../core/store.js';
import { esc, copyText } from './dom.js';

/** Onglet « Messages » : modèles par catégorie + mes favoris perso. */
export function renderMessages(root) {
  const tags = [...new Set(TEMPLATES.map((t) => t.tag))];
  let active = 'Tous';

  const draw = () => {
    const { favorites } = store.get();
    const list = [
      ...favorites.map((text) => ({ tag: 'Mes messages', text, mine: true })),
      ...TEMPLATES,
    ].filter((t) => active === 'Tous' || t.tag === active);

    root.innerHTML = `
      <p class="eyebrow">Un tap pour copier, puis colle dans WhatsApp</p>
      <div class="chips" role="tablist">
        ${['Tous', 'Mes messages', ...tags].map((t) => `
          <button type="button" class="chip ${t === active ? 'is-active' : ''}" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
      <ul class="templates">
        ${list.map((t, i) => `
          <li class="template">
            <button type="button" class="template-text" data-copy="${i}">${esc(t.text)}</button>
            <span class="template-tag">${esc(t.tag)}</span>
            ${t.mine ? `<button type="button" class="btn-chip" data-del="${esc(t.text)}">Retirer</button>` : ''}
          </li>`).join('') || '<li class="empty">Rien ici pour l’instant.</li>'}
      </ul>
      <form class="add-template" id="addTpl">
        <input name="text" maxlength="240" placeholder="Ajouter un message à moi…" autocomplete="off" />
        <button class="btn" type="submit">Ajouter</button>
      </form>
    `;

    root.querySelectorAll('[data-tag]').forEach((b) => b.addEventListener('click', () => ((active = b.dataset.tag), draw())));
    root.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => copyText(list[Number(b.dataset.copy)].text)));
    root.querySelectorAll('[data-del]').forEach((b) =>
      b.addEventListener('click', () => {
        store.set({ favorites: store.get().favorites.filter((f) => f !== b.dataset.del) });
        draw();
      }),
    );
    root.querySelector('#addTpl').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = new FormData(e.currentTarget).get('text').toString().trim();
      if (!text) return;
      store.set({ favorites: [text, ...store.get().favorites.filter((f) => f !== text)] });
      active = 'Mes messages';
      draw();
    });
  };
  draw();
}
