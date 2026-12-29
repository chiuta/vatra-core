// Generează art/<id>/{icon.svg, icon-192.png, icon-512.png, icon-180.png, og.jpg}
// node tools/art.mjs <texte.json> <dir-fonturi Montserrat>   (cere playwright; se rulează local, rezultatul intră în depozit)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { iconSvg } from './glife.mjs';
const { chromium } = createRequire(process.env.NODE_PATH + '/')('playwright');
const [texts, fonts] = process.argv.slice(2);
const apps = JSON.parse(readFileSync(texts, 'utf8'));
const face = [600, 800, 900].flatMap(w => ['latin', 'latin-ext'].map(set => `@font-face{font-family:M;font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`${fonts}/montserrat-${set}-${w}-normal.woff2`).toString('base64')})${set === 'latin-ext' ? ';unicode-range:U+0100-02FF,U+0218-021B' : ';unicode-range:U+0000-00FF,U+2013-2026'}}`)).join('');
const uri = svg => 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const pin = (x, y, k, o) => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><path d="M0 0C-9-13-20-21-20-34a20 20 0 0 1 40 0C20-21 9-13 0 0z" fill="#fff"/><circle cy="-34" r="8" fill="#000" opacity=".35"/></g>`;
const map = `<svg width="1200" height="630" style="position:absolute;inset:0"><g fill="none" stroke="#fff" stroke-linecap="round" opacity=".11"><path stroke-width="16" d="M-20 500C200 430 330 560 560 470S900 300 1220 360M760-20C720 130 880 210 850 380S980 560 940 660"/><path stroke-width="7" d="M-20 120C180 160 260 60 470 110S760 20 900 120s220 20 320 70M120-20C180 200 60 330 190 660M420-20c-30 190 120 250 80 420s60 170 40 260M620 660c40-150 220-120 270-260s200-90 330-200M-20 300c240-40 400 70 620-20s420-150 620-90"/></g>${pin(1105, 140, 1.15, .5)}${pin(655, 90, .8, .35)}${pin(1150, 470, .85, .4)}${pin(590, 585, .9, .3)}</svg>`;
const card = (a, svg) => `<!doctype html><meta charset="utf-8"><style>${face}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:M;color:#fff;background:${a.bg}}
.glow{position:absolute;width:760px;height:760px;right:-200px;top:-260px;border-radius:50%;background:radial-gradient(#fff6,#fff0 68%)}
.ic{position:absolute;right:66px;top:135px;width:360px;height:360px;border-radius:84px;box-shadow:0 40px 80px #0007,0 0 0 10px #ffffff2e;transform:rotate(-4deg)}
.t{position:absolute;left:68px;top:54px;width:690px;height:522px;display:flex;flex-direction:column}
.fam{font-weight:800;font-size:23px;letter-spacing:.2em;opacity:.9}
h1{width:660px;font-weight:900;font-size:110px;line-height:1.02;letter-spacing:-.02em;margin-top:44px;white-space:nowrap;text-shadow:0 6px 26px #0006}
.q{font-weight:800;font-size:44px;line-height:1.22;color:#ffe082;margin-top:20px;text-wrap:balance}
.s{font-weight:600;font-size:27px;line-height:1.35;margin-top:18px;opacity:.94;text-wrap:balance}
.foot{margin-top:auto}.chips{display:flex;gap:12px}.chips span{font-weight:800;font-size:19px;padding:11px 18px;border-radius:99px;background:#ffffff26;border:2px solid #ffffff55;white-space:nowrap}
.url{font-weight:900;font-size:31px;margin-top:22px}</style>
${map}<div class="glow"></div><img class="ic" src="${uri(svg)}">
<div class="t"><div class="fam">${a.id === 'vatra' ? 'HARTA ORAȘULUI TĂU' : 'VATRA · HARTA ORAȘULUI TĂU'}</div><h1>${a.name}</h1><div class="q">${a.headline}</div><div class="s">${a.tagline[0].toUpperCase() + a.tagline.slice(1)}</div>
<div class="foot"><div class="chips"><span>Gratuit</span><span>Fără cont</span><span>Fără reclame</span><span>30 de limbi</span></div><div class="url">${a.url}</div></div></div>
`;
const b = await chromium.launch(), p = await b.newPage();
const shot = async (html, w, h, path, transparent) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => { const h = document.querySelector('h1'); if (!h) return; let s = 110; while (h.scrollWidth > 660 && s > 40) h.style.fontSize = (--s) + 'px'; });
  await p.screenshot(path.endsWith('.jpg') ? { path, type: 'jpeg', quality: 88 } : { path, omitBackground: transparent }); };
for (const a of apps) {
  const dir = fileURLToPath(new URL(`../art/${a.id}`, import.meta.url));
  mkdirSync(dir, { recursive: true });
  const svg = iconSvg(a.id, a.color);
  writeFileSync(`${dir}/icon.svg`, svg);
  for (const [n, full] of [[192, false], [512, false], [180, true]]) await shot(`<style>*{margin:0}img{display:block;width:${n}px;height:${n}px}</style><img src="${uri(iconSvg(a.id, a.color, full))}">`, n, n, `${dir}/icon-${n}.png`, true);
  const mix = t => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.color.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const bg = a.id === 'banca' ? 'linear-gradient(125deg,#0f3d22,#1f6b38 55%,#7a5230)' : `linear-gradient(125deg,${mix(.45)},${a.color} 62%,${mix(.8)})`;
  await shot(card({ ...a, bg }, svg), 1200, 630, `${dir}/og.jpg`);
}
await b.close();
console.log(apps.length, 'aplicații');
