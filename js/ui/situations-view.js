import { SITUATIONS } from '../data/content.js';
import { esc, copyText } from './dom.js';

const QUOTE = /«\s*([^»]+?)\s*»/;

/** Onglet « Situations » : fiches réflexes dépliables. */
export function renderSituations(root) {
  root.innerHTML = `
    <p class="eyebrow">Quand ça arrive, je fais quoi ?</p>
    ${SITUATIONS.map((s) => `
      <details class="situation" id="s-${s.id}">
        <summary><span class="situation-icon" aria-hidden="true">${s.icon}</span>${esc(s.title)}</summary>
        <ol class="steps">
          ${s.steps.map(([title, text]) => {
            const quote = text.match(QUOTE)?.[1];
            return `<li><strong>${esc(title)}</strong><span>${esc(text)}</span>
              ${quote ? `<button class="btn-chip" type="button" data-copy="${esc(quote)}">Copier</button>` : ''}</li>`;
          }).join('')}
        </ol>
        <p class="avoid-title">À éviter</p>
        <ul class="avoid">${s.avoid.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      </details>`).join('')}
  `;
  root.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => copyText(b.dataset.copy)));
}
