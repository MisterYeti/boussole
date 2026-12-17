import { renderToday } from './ui/today-view.js';
import { renderSituations } from './ui/situations-view.js';
import { renderMessages } from './ui/messages-view.js';
import { renderJournal } from './ui/journal-view.js';
import { setupInstallHint } from './ui/install-hint.js';

const VIEWS = { today: renderToday, situations: renderSituations, messages: renderMessages, journal: renderJournal };

function show(tab) {
  const name = VIEWS[tab] ? tab : 'today';
  const root = document.getElementById('view');
  VIEWS[name](root);
  root.scrollTo?.(0, 0);
  window.scrollTo(0, 0);
  document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.tab === name)));
  history.replaceState(null, '', `#${name}`);
}

document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
show(location.hash.slice(1));
setupInstallHint();
