import { PRINCIPLES, DAILY_CARDS, IDEAS, BEFORE_SENDING } from '../data/content.js';
import { cardIndex } from '../core/journal.js';
import { esc } from './dom.js';

/** Onglet « Aujourd'hui » : carte du jour, rappels, check-list, idée de moment. */
export function renderToday(root) {
  const card = DAILY_CARDS[cardIndex(DAILY_CARDS.length)];
  const date = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  root.innerHTML = `
    <p class="eyebrow">${esc(date)}</p>
    <article class="card card-hero">
      <p class="card-label">La carte du jour</p>
      <p class="card-quote">${esc(card)}</p>
    </article>

    <h2 class="section-title">Avant d’envoyer</h2>
    <ul class="checklist">
      ${BEFORE_SENDING.map((q, i) => `
        <li><label><input type="checkbox" data-check="${i}"><span>${esc(q)}</span></label></li>`).join('')}
    </ul>
    <p class="hint" id="checkVerdict">Coche ce qui s’applique. Zéro case = envoie sereinement.</p>

    <h2 class="section-title">Mes repères</h2>
    <div class="principles">
      ${PRINCIPLES.map((p) => `
        <article class="principle">
          <span class="principle-icon" aria-hidden="true">${p.icon}</span>
          <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
        </article>`).join('')}
    </div>

    <h2 class="section-title">Une idée de moment à deux</h2>
    <article class="card idea-card">
      <p class="idea-text" id="ideaText">Tire une idée au hasard ✨</p>
      <button class="btn" id="ideaBtn" type="button">Une autre idée</button>
    </article>
  `;

  const verdict = root.querySelector('#checkVerdict');
  root.querySelectorAll('[data-check]').forEach((box) =>
    box.addEventListener('change', () => {
      const n = root.querySelectorAll('[data-check]:checked').length;
      verdict.textContent =
        n === 0 ? 'Zéro case = envoie sereinement.'
        : n === 1 ? 'Une case : relis-toi, la version courte suffit sûrement.'
        : 'Plusieurs cases : attends 10 minutes, ou écris-le dans le journal plutôt.';
      verdict.dataset.level = String(Math.min(n, 2));
    }),
  );

  const ideaText = root.querySelector('#ideaText');
  let last = -1;
  root.querySelector('#ideaBtn').addEventListener('click', () => {
    let i;
    do i = Math.floor(Math.random() * IDEAS.length);
    while (i === last && IDEAS.length > 1);
    last = i;
    ideaText.textContent = IDEAS[i];
  });
}
