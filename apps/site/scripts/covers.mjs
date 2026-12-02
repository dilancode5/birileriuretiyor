// Oyun kapakları (key art): üç oyun için aynı şablon — aynı kadraj, aynı ışık, isim hep aynı yerde.
// Çalıştırma (macOS, Google Chrome kurulu):  node apps/site/scripts/covers.mjs
// Çıktı: src/assets/games/<slug>-kapak.jpg (1600×1000, 16:10)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '..');
const root = resolve(site, '../..');
const assets = join(site, 'src/assets/games');
const font = (f) => pathToFileURL(join(root, 'node_modules/@fontsource-variable/archivo/files', f)).href;
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// front: öndeki telefon, back: arkadaki telefon. c1→c2 zemin geçişi, glow: ışık rengi.
const games = [
  { slug: 'kimmis', name: 'Kimmiş?', kicker: 'Parti · Tahmin', front: 'kimmis-mobil', back: 'kimmis-oda',
    c1: '#6d4cff', c2: '#20b8d8', glow: '#ff7ac8' },
  { slug: 'jellvy', name: 'Jellvy', kicker: 'ASMR · Slime yapma', front: 'jellvy-mobil', back: 'jellvy-renk',
    c1: '#0e9bb3', c2: '#3fe0c5', glow: '#ff5fd2' },
];

const html = (g) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Archivo; font-style: italic; font-weight: 100 900; font-stretch: 62% 125%;
  src: url(${font('archivo-latin-ext-standard-italic.woff2')}) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: Archivo; font-style: italic; font-weight: 100 900; font-stretch: 62% 125%;
  src: url(${font('archivo-latin-standard-italic.woff2')}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1600px; height: 1000px; overflow: hidden; }
body { position: relative; background: linear-gradient(125deg, ${g.c1}, ${g.c2}); font-family: Archivo, sans-serif; }
/* ışık: sol üstten yumuşak parlama + sağda oyun rengi hâle */
body::before { content: ''; position: absolute; inset: 0;
  background: radial-gradient(900px 700px at 15% 0%, rgba(255,255,255,.38), transparent 60%),
              radial-gradient(700px 600px at 78% 55%, ${g.glow}aa, transparent 65%),
              radial-gradient(1200px 500px at 50% 120%, rgba(20,8,16,.55), transparent 70%); }
/* doku: ince nokta deseni */
body::after { content: ''; position: absolute; inset: 0; opacity: .14;
  background-image: radial-gradient(rgba(255,255,255,.9) 1.4px, transparent 1.6px); background-size: 26px 26px;
  mask-image: linear-gradient(100deg, #000 0%, transparent 55%); }
.phone { position: absolute; width: 400px; height: 866px; border-radius: 56px; padding: 14px; background: #140810;
  box-shadow: 0 50px 90px -20px rgba(20,8,16,.65), 0 0 0 2px rgba(255,255,255,.18) inset; z-index: 2; }
.phone img { width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 44px; display: block; }
.front { left: 1130px; top: 110px; transform: rotate(8deg); z-index: 3; }
.back  { left: 880px;  top: 210px; transform: rotate(-9deg) scale(.88); filter: saturate(.9) brightness(.92); }
.text { position: absolute; left: 96px; bottom: 112px; z-index: 4; color: #fff; }
.kicker { font-weight: 700; font-stretch: 100%; font-size: 30px; letter-spacing: .12em; text-transform: uppercase; opacity: .92; }
h1 { font-weight: 900; font-stretch: 125%; font-size: ${g.name.length > 8 ? 112 : 124}px; line-height: .95; margin-top: 18px;
  text-shadow: 0 6px 0 rgba(20,8,16,.22), 0 24px 60px rgba(20,8,16,.35); letter-spacing: -.01em; }
</style>
<div class="phone back"><img src="${pathToFileURL(join(assets, g.back + '.jpg')).href}"></div>
<div class="phone front"><img src="${pathToFileURL(join(assets, g.front + '.jpg')).href}"></div>
<div class="text"><div class="kicker">${g.kicker}</div><h1>${g.name}</h1></div>`;

const tmp = mkdtempSync(join(tmpdir(), 'bu-covers-'));
try {
  for (const g of games) {
    const page = join(tmp, `${g.slug}.html`);
    const png = join(tmp, `${g.slug}.png`);
    writeFileSync(page, html(g));
    execFileSync(chrome, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1',
      '--window-size=1600,1000', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(page).href], { stdio: 'ignore' });
    const out = join(assets, `${g.slug}-kapak.jpg`);
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', png, '--out', out], { stdio: 'ignore' });
    console.log('✓', out);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
