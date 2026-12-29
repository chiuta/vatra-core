// Asamblează o aplicație: node build.mjs <director-aplicație> <ieșire>
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LANGS, extra, mergeApp } from './langs.mjs';
const [app, out] = process.argv.slice(2);
if (!app || !out) { console.error('Utilizare: node build.mjs <aplicație> <ieșire>'); process.exit(1); }
const c = mergeApp(JSON.parse(readFileSync(`${app}/app.json`, 'utf8')), app);
const here = fileURLToPath(new URL('.', import.meta.url));
for (const k of ['id', 'name', 'tagline', 'singular', 'icon', 'color', 'data', 'tag', 'version', 'reports']) if (!c[k]) throw new Error('lipsește din app.json: ' + k);
mkdirSync(out, { recursive: true });
cpSync(fileURLToPath(new URL('./src', import.meta.url)), out, { recursive: true });
const more = Object.entries(LANGS).map(([l, name]) => [l, name, extra(here, l)?.common]).filter(x => x[2]);
writeFileSync(`${out}/i18n.js`, readFileSync(`${out}/i18n.js`, 'utf8') + more.map(([l, name, t]) => `VatraI18n.${l} = ${JSON.stringify({ _: name, ...t })};\n`).join(''));
writeFileSync(`${out}/app.config.js`, `globalThis.VATRA_APP = ${JSON.stringify(c, null, 2)};\n`);
writeFileSync(`${out}/app.css`, readFileSync(`${out}/app.css`, 'utf8') + `:root{--c:${c.color}}\n`);
writeFileSync(`${out}/icon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="${c.color}"/><text x="50" y="68" font-size="52" text-anchor="middle">${c.icon}</text></svg>\n`);
writeFileSync(`${out}/manifest.webmanifest`, JSON.stringify({ name: `${c.name} — ${c.tagline}`, short_name: c.name, lang: 'ro', start_url: './', scope: './', display: 'standalone', background_color: '#ffffff', theme_color: c.color, icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' }] }, null, 2));
// sigla desenată și cardul de share din art/<id>/ înlocuiesc sigla-emoji
const art = `${here}art/${c.id}`;
if (existsSync(art)) {
  cpSync(art, out, { recursive: true });
  const man = JSON.parse(readFileSync(`${out}/manifest.webmanifest`, 'utf8'));
  man.icons.push(...[192, 512].map(n => ({ src: `icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })));
  writeFileSync(`${out}/manifest.webmanifest`, JSON.stringify(man, null, 2));
  const url = `https://${c.id}.fediverse.ro`, q = s => String(s).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
  const head = `<link rel="apple-touch-icon" href="icon-180.png">
<meta property="og:type" content="website"><meta property="og:url" content="${url}/app/">
<meta property="og:title" content="${q(`${c.name} — ${c.tagline}`)}"><meta property="og:image" content="${url}/app/og.jpg">
<meta name="twitter:card" content="summary_large_image">
</head>`;
  writeFileSync(`${out}/index.html`, readFileSync(`${out}/index.html`, 'utf8').replace('</head>', () => head));
}
console.log(`${c.name} → ${out}`);
