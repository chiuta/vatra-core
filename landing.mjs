// Pagina de prezentare: node landing.mjs <director-aplicație> <ieșire>   (scrie <ieșire>/index.html)
// Textele comune sunt aici; cele proprii stau în app.json → landing.{ro,en,hu,de,fr}. Apache-2.0 — Alexio.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LANGS, extra, mergeApp } from './langs.mjs';
const [dir, out] = process.argv.slice(2);
if (!dir || !out) { console.error('Utilizare: node landing.mjs <aplicație> <ieșire>'); process.exit(1); }
const c = mergeApp(JSON.parse(readFileSync(`${dir}/app.json`, 'utf8')), dir);

const T = {
  ro: { _: 'RO', how: 'Cum merge', open: 'Deschide harta', near: 'Cel mai apropiat', places: 'puncte pe hartă', counties: 'județe cu date', updated: 'date actualizate',
    install: 'Se instalează ca aplicație pe Android și iPhone, direct din browser.',
    s: [['Deschizi harta', 'Sau apeși „Cel mai apropiat”. Poziția ta e folosită doar pe telefon.'], ['Vezi detaliile', 'Ce spune OpenStreetMap despre loc și ce au raportat ultimii vizitatori.'], ['Mergi acolo', 'Un buton deschide aplicația de navigație.'], ['Lași o vorbă', 'Raportezi starea dintr-o apăsare, anonim, fără cont.']],
    why: 'De ce',
    cards: [['➕', 'Lipsește ceva?', 'Adaugi punctul pe hartă. Apare pentru toți după 3 confirmări din cel puțin 2 zile.'], ['🔐', 'Fără urmărire', 'Fără conturi, fără reclame. Raportul conține doar punctul și starea.'], ['📴', 'Instalabilă', 'Aplicația și datele zonelor deja vizitate rămân în telefon. Harta de fundal cere internet.']],
    q: 'Întrebări', faq: [['De unde vin datele?', 'Din OpenStreetMap (© contributorii OSM, licență ODbL), descărcate automat pe județe. Dacă vezi o greșeală, o poți corecta direct în OpenStreetMap.'], ['Ce date pleacă de pe telefon?', 'Poziția ta nu e trimisă de aplicație. Harta de fundal se încarcă de la serverele OpenStreetMap, care văd zona privită. Un raport pleacă anonim prin relee publice Nostr, numai după acordul tău.'], ['Cât costă?', 'Nimic. Cod deschis, licență Apache-2.0.']],
    jump: 'Sari direct la', code: 'Cod sursă', family: 'Din aceeași familie' },
  en: { _: 'EN', how: 'How it works', open: 'Open the map', near: 'Nearest', places: 'places on the map', counties: 'counties with data', updated: 'data updated',
    install: 'Installs as an app on Android and iPhone, straight from the browser.',
    s: [['Open the map', 'Or tap “Nearest”. Your position is used on the phone only.'], ['See the details', 'What OpenStreetMap says about the place and what recent visitors reported.'], ['Go there', 'One button opens your navigation app.'], ['Leave a word', 'Report the state with one tap, anonymously, no account.']],
    why: 'Why',
    cards: [['➕', 'Something missing?', 'Add the place on the map. Everyone sees it after 3 confirmations on at least 2 days.'], ['🔐', 'No tracking', 'No accounts, no ads. A report holds only the place and its state.'], ['📴', 'Installable', 'The app and the data of areas you visited stay on the phone. The background map needs internet.']],
    q: 'Questions', faq: [['Where does the data come from?', 'From OpenStreetMap (© OSM contributors, ODbL), downloaded automatically county by county. You can fix mistakes directly in OpenStreetMap.'], ['What leaves my phone?', 'The app does not send your position. The background map loads from OpenStreetMap servers, which see the area you view. A report goes anonymously through public Nostr relays, only after you agree.'], ['What does it cost?', 'Nothing. Open source, Apache-2.0.']],
    jump: 'Jump to', code: 'Source code', family: 'Same family' },
  hu: { _: 'HU', how: 'Hogyan működik', open: 'Térkép megnyitása', near: 'A legközelebbi', places: 'pont a térképen', counties: 'megye adatokkal', updated: 'adatok frissítve',
    install: 'Alkalmazásként telepíthető Androidra és iPhone-ra, közvetlenül a böngészőből.',
    s: [['Nyisd meg a térképet', 'Vagy koppints „A legközelebbi” gombra. A helyzeted csak a telefonon használjuk.'], ['Nézd meg a részleteket', 'Mit ír a helyről az OpenStreetMap, és mit jelentettek a látogatók.'], ['Menj oda', 'Egy gomb megnyitja a navigációt.'], ['Hagyj üzenetet', 'Jelentsd az állapotot egy koppintással, névtelenül, fiók nélkül.']],
    why: 'Miért',
    cards: [['➕', 'Hiányzik valami?', 'Add hozzá a helyet. Legalább 2 napon adott 3 megerősítés után mindenki látja.'], ['🔐', 'Nincs követés', 'Nincs fiók, nincs reklám. A jelentés csak a helyet és az állapotát tartalmazza.'], ['📴', 'Telepíthető', 'Az alkalmazás és a már megnézett területek adatai a telefonon maradnak. A háttértérképhez internet kell.']],
    q: 'Kérdések', faq: [['Honnan származnak az adatok?', 'Az OpenStreetMapből (© OSM közreműködők, ODbL), megyénként automatikusan letöltve. A hibákat közvetlenül ott javíthatod.'], ['Mi hagyja el a telefonomat?', 'Az alkalmazás nem küldi el a helyzeted. A háttértérkép az OpenStreetMap szervereiről töltődik, amelyek látják a nézett területet. A jelentés névtelenül, nyilvános Nostr-átjátszókon megy, csak a beleegyezéseddel.'], ['Mennyibe kerül?', 'Semmibe. Nyílt forráskód, Apache-2.0.']],
    jump: 'Ugrás ide', code: 'Forráskód', family: 'Ugyanabból a családból' },
  de: { _: 'DE', how: 'So funktioniert es', open: 'Karte öffnen', near: 'Am nächsten', places: 'Orte auf der Karte', counties: 'Kreise mit Daten', updated: 'Stand der Daten',
    install: 'Lässt sich direkt aus dem Browser als App auf Android und iPhone installieren.',
    s: [['Karte öffnen', 'Oder „Am nächsten“ antippen. Dein Standort wird nur auf dem Telefon verwendet.'], ['Details ansehen', 'Was OpenStreetMap über den Ort sagt und was Besucher gemeldet haben.'], ['Hingehen', 'Ein Knopf öffnet die Navigation.'], ['Bescheid geben', 'Zustand mit einem Tipp melden, anonym, ohne Konto.']],
    why: 'Warum',
    cards: [['➕', 'Fehlt etwas?', 'Ort auf der Karte hinzufügen. Alle sehen ihn nach 3 Bestätigungen an mindestens 2 Tagen.'], ['🔐', 'Kein Tracking', 'Keine Konten, keine Werbung. Eine Meldung enthält nur Ort und Zustand.'], ['📴', 'Installierbar', 'App und Daten besuchter Gebiete bleiben auf dem Telefon. Die Hintergrundkarte braucht Internet.']],
    q: 'Fragen', faq: [['Woher stammen die Daten?', 'Aus OpenStreetMap (© OSM-Mitwirkende, ODbL), automatisch je Kreis geladen. Fehler kannst du dort direkt korrigieren.'], ['Was verlässt mein Telefon?', 'Die App sendet deinen Standort nicht. Die Hintergrundkarte kommt von OpenStreetMap-Servern, die den betrachteten Ausschnitt sehen. Eine Meldung geht anonym über öffentliche Nostr-Relays, nur mit deiner Zustimmung.'], ['Was kostet es?', 'Nichts. Quelloffen, Apache-2.0.']],
    jump: 'Direkt zu', code: 'Quellcode', family: 'Aus derselben Familie' },
  fr: { _: 'FR', how: 'Comment ça marche', open: 'Ouvrir la carte', near: 'Le plus proche', places: 'lieux sur la carte', counties: 'départements avec données', updated: 'données du',
    install: 'S’installe comme application sur Android et iPhone, depuis le navigateur.',
    s: [['Ouvrez la carte', 'Ou touchez « Le plus proche ». Votre position reste utilisée sur le téléphone.'], ['Voyez les détails', 'Ce qu’OpenStreetMap dit du lieu et ce que les visiteurs ont signalé.'], ['Allez-y', 'Un bouton ouvre votre application de navigation.'], ['Laissez un mot', 'Signalez l’état d’un geste, anonymement, sans compte.']],
    why: 'Pourquoi',
    cards: [['➕', 'Il manque quelque chose ?', 'Ajoutez le lieu. Tous le voient après 3 confirmations sur au moins 2 jours.'], ['🔐', 'Aucun pistage', 'Ni compte ni publicité. Un signalement ne contient que le lieu et son état.'], ['📴', 'Installable', 'L’application et les données des zones visitées restent sur le téléphone. Le fond de carte demande internet.']],
    q: 'Questions', faq: [['D’où viennent les données ?', 'D’OpenStreetMap (© contributeurs OSM, ODbL), téléchargées automatiquement par département. Vous pouvez y corriger les erreurs.'], ['Qu’est-ce qui quitte mon téléphone ?', 'L’application n’envoie pas votre position. Le fond de carte vient des serveurs OpenStreetMap, qui voient la zone affichée. Un signalement passe anonymement par des relais Nostr publics, seulement avec votre accord.'], ['Combien ça coûte ?', 'Rien. Code ouvert, Apache-2.0.']],
    jump: 'Aller à', code: 'Code source', family: 'De la même famille' }
};
const FAMILY = [['vatra', '🔥', 'VATRA'], ['cismeaua', '🚰', 'CIȘMEAUA'], ['farmacia', '💊', 'FARMACIA'], ['defibrilatorul', '❤️', 'DEFIBRILATORUL'], ['priza', '🔌', 'PRIZA'], ['rampa', '♿', 'RAMPA'], ['scutul', '🛡️', 'SCUTUL'], ['primarul', '🏛️', 'PRIMARUL'], ['banca', '🪑', 'BANCA'], ['bancomatul', '🏧', 'BANCOMATUL'], ['bustul', '🗿', 'BUSTUL'], ['catelul', '🐕', 'CĂȚELUL'], ['cetatea', '🏰', 'CETATEA'], ['ghiseul', '🗂️', 'GHIȘEUL'], ['leaganul', '🛝', 'LEAGĂNUL'], ['peronul', '🚉', 'PERONUL'], ['piata', '🥕', 'PIAȚA'], ['plamanul', '🌳', 'PLĂMÂNUL'], ['pompa', '⛽', 'POMPA'], ['popasul', '⛺', 'POPASUL'], ['posta', '📮', 'POȘTA'], ['raftul', '📚', 'RAFTUL'], ['saua', '🚲', 'ȘAUA'], ['semnul', '🚦', 'SEMNUL'], ['spitalul', '🏥', 'SPITALUL'], ['statia', '🚏', 'STAȚIA'], ['tomberonul', '♻️', 'TOMBERONUL'], ['trecerea', '🚸', 'TRECEREA'], ['troita', '✝️', 'TROIȚA'], ['wifi', '📶', 'WIFI'], ['zidul', '🧱', 'ZIDUL']].map(([id, i, n]) => [id, i, n, `https://${id}.fediverse.ro/`]).concat([['ieri', '📜', 'IERI ȘI AZI', 'https://ieri.fediverse.ro/'], ['tronul', '🚽', 'TRONUL', 'https://tronul.fediverse.ro/'], ['liber', '🅿️', 'LIBER', 'https://liber.fediverse.ro/']]);
const CITIES = [['București', 44.4361, 26.1027], ['Cluj-Napoca', 46.7712, 23.6236], ['Timișoara', 45.7489, 21.2087], ['Iași', 47.1585, 27.6014], ['Constanța', 44.1733, 28.6383], ['Brașov', 45.6427, 25.5887], ['Craiova', 44.3302, 23.7949], ['Galați', 45.4353, 28.008], ['Oradea', 47.0722, 21.9211], ['Sibiu', 45.7983, 24.1256], ['Ploiești', 44.9286, 26.03], ['Vălenii de Munte', 45.185, 26.04], ['Fundulea', 44.4533, 26.515], ['Mioveni', 44.956, 24.94]];

const here = fileURLToPath(new URL('.', import.meta.url));
for (const [l, name] of Object.entries(LANGS)) { const t = extra(here, l)?.landing; if (t) T[l] = { _: name, ...t }; else if (T[l]) T[l]._ = name; }
const esc = s => String(s ?? '').replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
const page = Object.fromEntries(Object.entries(T).map(([l, t]) => {
  const own = c.landing?.[l] ?? c.landing?.en ?? c.landing?.ro ?? {}, tr = l === 'ro' ? c : { ...c, ...c.i18n?.en, ...c.i18n?.[l] };
  return [l, { ...t, tagline: tr.tagline, headline: own.headline ?? tr.tagline, lead: own.lead ?? '', notice: tr.notice ?? '', reports: Object.values(tr.reports),
    cards: [...(own.cards ?? []), ...(c.mail || c.compare ? t.cards.slice(1) : t.cards)], faq: [...(own.faq ?? []), ...(c.compare ? t.faq.slice(1) : t.faq)],
    ...(c.compare ? { s: t.s.map(([a, b]) => [a, b.replaceAll('OpenStreetMap', 'Wikimedia Commons').replaceAll('az Wikimedia', 'a Wikimedia')]) } : {}) }];
}));
// randare identică pe server (pentru română, fără JavaScript) și în browser (la schimbarea limbii)
const render = (p, e) => ({
  headline: e(p.headline), lead: e(p.lead), notice: e(p.notice),
  chips: p.reports.map(r => `<span>${e(r)}</span>`).join(''),
  steps: p.s.map(([a, b]) => `<li><b>${e(a)}</b><span>${e(b)}</span></li>`).join(''),
  cards: p.cards.map(([i, a, b]) => `<div class="card"><div class="ic">${e(i)}</div><h3>${e(a)}</h3><p>${e(b)}</p></div>`).join(''),
  faq: p.faq.map(([a, b]) => `<details><summary>${e(a)}</summary><p>${e(b)}</p></details>`).join('')
});
const ro = page.ro, h = render(ro, esc), k = key => `<span data-t="${key}">${esc(ro[key])}</span>`, at = key => `data-h="${key}">${h[key]}`;
const data = JSON.stringify(page).replace(/</g, '\\u003c');
const pins = [[22, 30], [68, 22], [40, 46], [80, 52], [18, 62], [58, 70]].map(([x, y], i) => `<i style="left:${x}%;top:${y}%"${i === 2 ? ' class="on"' : ''}></i>`).join('');

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/index.html`, `<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.name)} — ${esc(c.tagline)}</title>
<meta name="description" content="${esc(ro.lead || ro.headline)}">
<meta property="og:title" content="${esc(c.name)} — ${esc(c.tagline)}">
<meta property="og:description" content="${esc(ro.lead || ro.headline)}">
<meta name="theme-color" content="${esc(c.color)}">
<link rel="icon" href="app/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="app/icon-180.png">
<meta property="og:type" content="website">
<meta property="og:url" content="https://${c.id}.fediverse.ro/">
<meta property="og:image" content="https://${c.id}.fediverse.ro/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.name)} — ${esc(c.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<style>
:root{--c:${c.color}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#161a22;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 14%,#fff),#fff 640px)}
.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:16px 0}
.brand{font-weight:900;letter-spacing:.06em;margin-right:auto;font-size:1.15em}
#lang{border:1px solid #cdd2da;background:#fff;border-radius:99px;padding:8px 12px;font:600 .9em system-ui;cursor:pointer}
.hero{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center;padding:30px 0}
h1{font-size:clamp(2.2em,5.5vw,3.8em);line-height:1.06;margin:0 0 14px;letter-spacing:-.02em}
.lead{font-size:1.2em;color:#4a5160}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin:22px 0 12px}
.btn{padding:15px 22px;border-radius:16px;font-weight:800;text-decoration:none;border:2px solid var(--c);color:var(--c);background:#fff}
.btn.main{background:var(--c);color:#fff}
.small{color:#666f7d;font-size:.9em}
.notice{background:#fde7e7;border-left:5px solid #c62828;padding:12px 16px;border-radius:8px;font-weight:700}
.notice:empty{display:none}
.phone{justify-self:center;width:270px;height:540px;border-radius:42px;border:10px solid #161a22;position:relative;overflow:hidden;background:#e9edf1;box-shadow:0 30px 70px #0004}
.phone .map{position:absolute;inset:0;background-image:linear-gradient(#fff 9px,transparent 9px),linear-gradient(90deg,#fff 7px,transparent 7px);background-size:100% 82px,74px 100%;background-position:0 40px,30px 0}
.phone i{position:absolute;width:22px;height:22px;margin:-11px;border-radius:50%;background:var(--c);border:3px solid #fff;box-shadow:0 2px 8px #0005}
.phone i.on::after{content:"";position:absolute;inset:-14px;border:3px solid var(--c);border-radius:50%;animation:ring 1.4s ease-out infinite}
@keyframes ring{0%{transform:scale(.5);opacity:1}100%{transform:scale(1.7);opacity:0}}
.phone .top{position:absolute;top:14px;left:12px;background:#fff;border-radius:99px;padding:6px 12px;font-weight:800;font-size:12px}
.phone .sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:22px 22px 0 0;padding:14px;box-shadow:0 -6px 24px #0003;font-size:12px}
.phone .sheet [data-h] span{display:inline-block;border:1px solid #cdd2da;border-radius:10px;padding:5px 8px;margin:6px 4px 0 0}
.phone .go{margin-top:10px;background:var(--c);color:#fff;text-align:center;padding:11px;border-radius:13px;font-weight:800}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:14px 0}
.stat,.card,details,.steps li{background:#fff;border:1px solid #e1e5ea;border-radius:18px;padding:18px}
.stat{text-align:center}.stat b{display:block;font-size:1.9em;color:var(--c)}
h2{margin:46px 0 14px;font-size:clamp(1.5em,3vw,2.1em)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.ic{font-size:2em}.card h3{margin:6px 0}.card p,details p,.steps span{margin:0;color:#4a5160}
.steps{list-style:none;counter-reset:s;padding:0;display:grid;gap:10px}
.steps li{counter-increment:s;display:grid;grid-template-columns:auto 1fr;column-gap:16px}
.steps li::before{content:counter(s);grid-row:span 2;width:38px;height:38px;border-radius:50%;background:var(--c);color:#fff;font-weight:900;display:grid;place-items:center}
details{margin:8px 0}summary{font-weight:700;cursor:pointer}details p{margin-top:8px}
.pills{display:flex;gap:8px;flex-wrap:wrap}
.pills a{padding:8px 14px;border-radius:99px;border:1px solid #e1e5ea;background:#fff;text-decoration:none;color:inherit;font-weight:600}
footer{border-top:1px solid #e1e5ea;margin-top:56px;padding:24px 0 44px;color:#666f7d;font-size:.9em}footer a{color:inherit}
@media (max-width:820px){.hero{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}html{scroll-behavior:auto}}
</style>
</head>
<body>
<div class="wrap">
<nav><span class="brand"><img src="app/icon.svg" alt="" width="34" height="34" style="vertical-align:-9px;margin-right:8px">${esc(c.name)}</span><select id="lang" aria-label="Limbă / Language">${Object.keys(LANGS).filter(l => page[l]).map(l => `<option value="${l}"${l === 'ro' ? ' selected' : ''}>${esc(page[l]._)}</option>`).join('')}</select></nav>
<p class="notice" ${at('notice')}</p>
<header class="hero">
<div>
<h1 ${at('headline')}</h1>
<p class="lead" ${at('lead')}</p>
<div class="cta"><a class="btn main" href="app/?near=1">📍 ${k('near')}</a><a class="btn" href="app/">🗺️ ${k('open')}</a></div>
<p class="small">${k('install')}</p>
</div>
<div class="phone" aria-hidden="true"><div class="map"></div>${pins}<div class="top">${esc(c.icon)} ${esc(c.name)}</div><div class="sheet"><b>${esc(c.icon)} ${esc(c.name)}</b><div ${at('chips')}</div><div class="go">📍 ${k('near')}</div></div></div>
</header>
<div class="stats"><div class="stat"><b id="n">…</b>${k('places')}</div><div class="stat"><b id="j">…</b>${k('counties')}</div><div class="stat"><b id="d">…</b>${k('updated')}</div></div>
<h2>${k('how')}</h2><ol class="steps" ${at('steps')}</ol>
<h2>${k('why')} ${esc(c.name)}</h2><div class="cards" ${at('cards')}</div>
<h2>${k('jump')}</h2><div class="pills">${CITIES.map(([n, a, o]) => `<a href="app/?lat=${a}&amp;lon=${o}&amp;z=14">${n}</a>`).join('')}</div>
<h2>${k('q')}</h2><div ${at('faq')}</div>
<h2>${k('family')}</h2><div class="pills">${FAMILY.filter(f => f[0] !== c.id).map(([, i, n, u]) => `<a href="${u}">${i} ${n}</a>`).join('')}</div>
<footer>© OpenStreetMap contributors (ODbL) · Apache-2.0 — Alexio · <a href="https://github.com/chiuta/${esc(c.repo ?? c.name.normalize('NFD').replace(/\p{M}/gu, ''))}">${k('code')}</a></footer>
</div>
<script>
'use strict';
const P = ${data}, DATA = ${JSON.stringify(c.data)}, ID = ${JSON.stringify(c.id)};
const esc = ${esc.toString()};
const render = ${render.toString()};
let index = null, lang = 'ro';
function stats() {
  if (!index) return;
  const f = Object.values(index.files);
  document.getElementById('n').textContent = f.reduce((s, x) => s + x.n, 0).toLocaleString(lang);
  document.getElementById('j').textContent = f.length;
  document.getElementById('d').textContent = new Date(index.at).toLocaleDateString(lang);
}
function set(l) {
  lang = P[l] ? l : 'en';
  const p = P[lang], h = render(p, esc);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'yi' ? 'rtl' : 'ltr';
  document.title = ${JSON.stringify(c.name).replace(/</g, '\\u003c')} + ' — ' + p.tagline;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = p[e.dataset.t];
  for (const e of document.querySelectorAll('[data-h]')) e.innerHTML = h[e.dataset.h];
  document.getElementById('lang').value = lang;
  stats();
}
// aceeași cheie ca în aplicație, ca limba aleasă să se păstreze
let saved = null; try { saved = JSON.parse(localStorage.getItem(ID + ':lang')); } catch {}
document.getElementById('lang').onchange = e => { try { localStorage.setItem(ID + ':lang', JSON.stringify(e.target.value)); } catch {} set(e.target.value); };
set(saved || (navigator.language || 'ro').split('-')[0]);
fetch(DATA + 'index.json').then(r => r.ok ? r.json() : null).then(i => { index = i; stats(); }).catch(() => {});
</script>
</body>
</html>
`);
const og = `${here}art/${c.id}/og.jpg`;
if (existsSync(og)) cpSync(og, `${out}/og.jpg`);
console.log(`prezentare → ${out}/index.html`);
