/**
 * Icônes de Boussole : une rose des vents Catppuccin.
 *   npm run icons   (requiert rsvg-convert : brew install librsvg)
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'icons');
const S = 512;

function iconSvg(padding) {
  const r = (S / 2) * (1 - 2 * padding);
  const c = S / 2;
  const p = (a, len) => `${c + Math.sin(a) * len},${c - Math.cos(a) * len}`;
  const needle = (a, len, w, fill) =>
    `<polygon points="${p(a, len)} ${p(a + Math.PI / 2, w)} ${p(a + Math.PI, w * 0.2)} ${p(a - Math.PI / 2, w)}" fill="${fill}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">
  <defs><radialGradient id="bg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#313244"/><stop offset="1" stop-color="#11111b"/></radialGradient></defs>
  <rect width="${S}" height="${S}" fill="url(#bg)"/>
  <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#45475a" stroke-width="${r * 0.06}"/>
  ${[0, 1, 2, 3].map((i) => needle((i * Math.PI) / 2 + Math.PI / 4, r * 0.55, r * 0.12, '#45475a')).join('')}
  ${needle(Math.PI / 2, r * 0.78, r * 0.16, '#89b4fa')}${needle((3 * Math.PI) / 2, r * 0.78, r * 0.16, '#89b4fa')}
  ${needle(Math.PI, r * 0.78, r * 0.16, '#cdd6f4')}${needle(0, r * 0.86, r * 0.18, '#cba6f7')}
  <circle cx="${c}" cy="${c}" r="${r * 0.1}" fill="#f5c2e7"/>
</svg>`;
}

for (const { svg, padding, pngs } of [
  { svg: 'icon.svg', padding: 0.12, pngs: [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]] },
  { svg: 'icon-maskable.svg', padding: 0.22, pngs: [['icon-maskable-512.png', 512]] },
]) {
  const path = join(DIR, svg);
  writeFileSync(path, iconSvg(padding));
  for (const [png, size] of pngs) {
    execFileSync('rsvg-convert', ['-w', String(size), '-h', String(size), path, '-o', join(DIR, png)]);
    console.log(`✓ icons/${png}`);
  }
}
