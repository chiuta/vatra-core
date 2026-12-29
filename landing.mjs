// Pagina de prezentare: node landing.mjs <director-aplicație> <ieșire>   (scrie <ieșire>/index.html)
// Textele comune sunt aici; cele proprii stau în app.json → landing.{ro,en,hu,de,fr}. Apache-2.0 — Alexio.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LANGS, extra, mergeApp } from './langs.mjs';
import './src/fedi.js';
const { STR, tagFor } = globalThis.VatraFedi;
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
  return [l, { ...t, f: STR[l] ?? STR.en, tagline: tr.tagline, headline: own.headline ?? tr.tagline, lead: own.lead ?? '', notice: tr.notice ?? '', reports: Object.values(tr.reports),
    cards: [...(own.cards ?? []), ...(c.mail || c.compare ? t.cards.slice(1) : t.cards)], faq: [...(own.faq ?? []), ...(c.compare ? t.faq.slice(1) : t.faq)],
    ...(c.compare ? { s: t.s.map(([a, b]) => [a, b.replaceAll('OpenStreetMap', 'Wikimedia Commons').replaceAll('az Wikimedia', 'a Wikimedia')]) } : {}) }];
}));
// randare identică pe server (pentru română, fără JavaScript) și în browser (la schimbarea limbii)
const render = (p, e) => {
  const words = String(p.headline).split(' '), k = Math.max(0, words.length - 2);
  return {
    headline: (k ? e(words.slice(0, k).join(' ')) + ' ' : '') + `<em>${e(words.slice(k).join(' '))}</em>`,
    lead: e(p.lead), notice: e(p.notice),
    steps: p.s.map(([a, b], i) => `<li class="rv"><i>0${i + 1}</i><b>${e(a)}</b><span>${e(b)}</span></li>`).join(''),
    cards: p.cards.map(([i, a, b]) => `<div class="card rv"><div class="ic">${e(i)}</div><h3>${e(a)}</h3><p>${e(b)}</p></div>`).join(''),
    faq: p.faq.map(([a, b]) => `<details class="rv"><summary>${e(a)}</summary><p>${e(b)}</p></details>`).join('')
  };
};
const ro = page.ro, h = render(ro, esc), k = key => `<span data-t="${key}">${esc(ro[key])}</span>`, F = key => `<span data-f="${key}">${esc(ro.f[key])}</span>`, at = key => `data-h="${key}">${h[key]}`;
const data = JSON.stringify(page).replace(/</g, '\\u003c');
const tag = tagFor(c.name), site = `https://${c.id}.fediverse.ro/`;
const repo = c.repo ?? c.name.normalize('NFD').replace(/\p{M}/gu, '');
const layers = c.layers ?? null; // doar pentru VATRA: toate aplicațiile, cu sigla lor
const family = FAMILY.filter(f => f[0] !== c.id);
const logo = id => `https://${id}.fediverse.ro/app/icon.svg`;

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
<meta property="og:url" content="${site}">
<meta property="og:image" content="${site}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(c.name)} — ${esc(c.tagline)}">
<meta name="twitter:card" content="summary_large_image">
<style>
:root{--c:${c.color};--ink:#0f1117;--mut:#535a68}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:#f7f4f0}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
.top{position:sticky;top:0;z-index:20;background:#f7f4f0e6;backdrop-filter:blur(10px);border-bottom:1px solid #00000010}
nav{display:flex;gap:18px;align-items:center;padding:12px 0}
.brand{display:flex;align-items:center;gap:10px;font-weight:900;font-size:1.15em;margin-right:auto;color:inherit;text-decoration:none}
nav a.l{color:var(--mut);text-decoration:none;font-weight:600}
#lang{border:1px solid #d6d2cc;background:#fff;border-radius:12px;padding:8px 10px;font:600 .9em system-ui;max-width:130px}
.btn{display:inline-block;padding:14px 24px;border-radius:99px;font:800 1em system-ui;text-decoration:none;border:2px solid transparent;cursor:pointer}
.btn.main{background:var(--c);color:#fff;box-shadow:0 12px 28px color-mix(in srgb,var(--c) 40%,transparent)}
.btn.line{border-color:#d6d2cc;background:#fff;color:var(--ink)}
.btn.fed{background:#563acc;color:#fff}
.glow{background:radial-gradient(900px 500px at 85% 0,color-mix(in srgb,var(--c) 18%,transparent),transparent),radial-gradient(700px 500px at 0 100%,#563acc14,transparent)}
.hero{display:grid;grid-template-columns:.95fr 1.05fr;gap:48px;align-items:center;padding:64px 0}
h1{font-size:clamp(2.6em,6vw,4.4em);line-height:1.02;margin:0 0 20px;letter-spacing:-.035em;font-weight:900}
h1 em{font-style:normal;color:var(--c)}
.lead{font-size:1.2em;color:var(--mut);margin:0}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0 20px}
.try{display:flex;gap:8px;flex-wrap:wrap;align-items:center;color:var(--mut);font-size:.9em}
.try a{padding:6px 13px;border:1px solid #d6d2cc;border-radius:99px;text-decoration:none;color:inherit;font-weight:600;background:#fff8}
.win{background:#fff;border-radius:24px;box-shadow:0 40px 90px #0002;overflow:hidden;border:1px solid #0000000f}
.bar{display:flex;gap:7px;align-items:center;padding:12px 16px;border-bottom:1px solid #eee}
.bar i{width:11px;height:11px;border-radius:50%;background:#ef4444}.bar i+i{background:#f59e0b}.bar i+i+i{background:#10b981}
.bar code{flex:1;margin-left:8px;background:#f3f2f7;border-radius:8px;padding:4px 12px;font-size:.8em;color:var(--mut);overflow:hidden;white-space:nowrap}
.screen{height:500px;position:relative;background:#e9edf1}
.screen iframe{border:0;width:100%;height:100%}
.poster{position:absolute;inset:0;border:0;width:100%;cursor:pointer;display:grid;place-content:center;justify-items:center;gap:18px;font:800 1.1em system-ui;color:var(--ink);background:linear-gradient(#fff 9px,transparent 9px) 0 40px/100% 82px,linear-gradient(90deg,#fff 7px,transparent 7px) 30px 0/74px 100%,#e9edf1}
.poster img{width:150px;height:150px;filter:drop-shadow(0 18px 30px #0005)}
.poster span:last-child{background:var(--c);color:#fff;padding:13px 22px;border-radius:99px}
.trust{background:#fff;border-block:1px solid #0000000d}
.trust .wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));text-align:center;padding-block:18px;gap:10px;color:var(--mut)}
.trust b{display:block;font-size:1.6em;color:var(--ink)}
section{padding:76px 0}
section.alt{background:linear-gradient(160deg,color-mix(in srgb,var(--c) 9%,#fff),#f4f2fb)}
h2{font-size:clamp(1.8em,4vw,2.8em);line-height:1.1;letter-spacing:-.025em;margin:0 0 34px;text-align:center}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}
.card,details,.steps li{background:#fff;border:1px solid #00000010;border-radius:22px;padding:24px;box-shadow:0 8px 24px #0000000a}
.ic{width:58px;height:58px;border-radius:16px;display:grid;place-items:center;font-size:1.8em;background:color-mix(in srgb,var(--c) 14%,#fff)}
.card h3{margin:14px 0 6px}.card p,details p,.steps span{margin:0;color:var(--mut)}
.steps{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}
.steps li{display:flex;flex-direction:column;gap:8px}.steps i{font:900 2.6em system-ui;font-style:normal;color:color-mix(in srgb,var(--c) 55%,#fff)}
.apps{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.apps a{display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border-radius:22px;padding:20px 10px;text-decoration:none;color:inherit;font-weight:800;font-size:.85em;text-align:center;border:1px solid #00000010;transition:transform .2s,box-shadow .2s}
.apps a:hover{transform:translateY(-5px);box-shadow:0 18px 36px #0001}
.fedi{background:linear-gradient(135deg,#1e1452,#563acc);color:#fff;text-align:center}
.fedi p{max-width:640px;margin:0 auto 22px;font-size:1.15em;opacity:.92}
.fedi .tag{display:inline-block;font:900 1.5em system-ui;background:#ffffff1f;padding:8px 22px;border-radius:99px;margin-bottom:22px}
.fedi .row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.fedi .btn.fed{background:#fff;color:#3b2596}.fedi .btn.line{background:transparent;color:#fff;border-color:#ffffff66}
#posts{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:24px;text-align:left}
.post{display:flex;flex-direction:column;gap:6px;background:#fff;color:var(--ink);border-radius:16px;padding:16px;text-decoration:none;font-size:.92em;overflow-wrap:anywhere}.post small{color:var(--mut)}
details{margin:10px auto;max-width:760px}summary{font-weight:800;cursor:pointer}details p{margin-top:10px}
.end{background:linear-gradient(135deg,color-mix(in srgb,var(--c) 45%,#000),var(--c));color:#fff;text-align:center}
.end .btn{background:#fff;color:var(--ink)}
.notice{background:#fde7e7;border-left:5px solid #c62828;padding:12px 16px;border-radius:8px;font-weight:700;margin-top:16px}
.notice:empty{display:none}
footer{background:#12101c;color:#b9b6c8;padding:48px 0;font-size:.92em}footer a{color:#fff;text-decoration:none}
footer .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:26px}footer h4{margin:0 0 10px;color:#fff}footer ul{list-style:none;padding:0;margin:0}
.js .rv{opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s}.js .rv.in{opacity:1;transform:none}
@media (max-width:860px){.hero{grid-template-columns:1fr;padding:36px 0}nav a.l{display:none}section{padding:52px 0}.screen{height:420px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}html{scroll-behavior:auto}.js .rv{opacity:1;transform:none}}
</style>
</head>
<body>
<div class="top"><nav class="wrap"><a class="brand" href="#"><img src="app/icon.svg" alt="" width="36" height="36">${esc(c.name)}</a><a class="l" href="#how">${k('how')}</a><a class="l" href="#fedi">Fediverse</a><a class="l" href="#faq">${k('q')}</a><select id="lang" aria-label="Limbă / Language">${Object.keys(LANGS).filter(l => page[l]).map(l => `<option value="${l}"${l === 'ro' ? ' selected' : ''}>${esc(page[l]._)}</option>`).join('')}</select></nav></div>
<div class="glow"><div class="wrap">
<p class="notice" ${at('notice')}</p>
<header class="hero">
<div>
<h1 ${at('headline')}</h1>
<p class="lead" ${at('lead')}</p>
<div class="cta"><a class="btn main" href="app/?near=1">📍 ${k('near')}</a><a class="btn line" href="app/">🗺️ ${k('open')}</a><button class="btn fed" data-share>🌐 ${F('share')}</button></div>
<div class="try">${F('try')} ${CITIES.slice(0, 6).map(([n, a, o]) => `<a href="app/?lat=${a}&amp;lon=${o}&amp;z=14">${n}</a>`).join('')}</div>
</div>
<div class="win"><div class="bar"><i></i><i></i><i></i><code>${c.id}.fediverse.ro/app</code></div><div class="screen"><button class="poster" id="live" aria-label="${esc(c.name)}"><img src="app/icon.svg" alt="">${F('live')}<span>▶ ${F('start')}</span></button></div></div>
</header>
</div></div>
<div class="trust"><div class="wrap">${layers ? `<div><b>${layers.length}</b>🗺️</div><div><b>30</b>🌍</div><div><b>0 €</b>Apache-2.0</div>` : `<div><b id="n">…</b>${k('places')}</div><div><b id="j">…</b>${k('counties')}</div><div><b id="d">…</b>${k('updated')}</div>`}</div></div>
${layers ? `<section class="alt"><div class="wrap"><h2>${k('family')}</h2><div class="apps">${layers.map(([id, n]) => `<a class="rv" href="https://${id}.fediverse.ro/"><img src="${logo(id)}" alt="" width="72" height="72" loading="lazy">${esc(n)}</a>`).join('')}</div></div></section>` : ''}
<section${layers ? '' : ' class="alt"'}><div class="wrap"><h2>${F('all')}</h2><div class="cards" ${at('cards')}</div></div></section>
<section id="how"><div class="wrap"><h2>${k('how')}</h2><ol class="steps" ${at('steps')}</ol><p style="text-align:center;color:var(--mut)">${k('install')}</p></div></section>
<section class="fedi" id="fedi"><div class="wrap"><h2>${F('title')}</h2><p>${F('text')}</p><div class="tag">#${tag}</div>
<div class="row"><button class="btn fed" data-share>🌐 ${F('share')}</button><button class="btn line" id="show">${F('show')}</button><a class="btn line" href="https://mastodon.social/tags/${tag}" target="_blank" rel="noopener">${F('tag')}</a></div>
<div id="posts" aria-live="polite"></div>
<p style="margin-top:26px;font-size:.95em"><a href="https://fediverse.ro/" style="color:#fff">fediverse.ro</a> · <a href="https://peertube.ro/" style="color:#fff">peertube.ro</a></p></div></section>
<section id="faq"><div class="wrap"><h2>${k('q')}</h2><div ${at('faq')}</div></div></section>
<section class="end"><div class="wrap"><h2>${F('cta')}</h2><a class="btn" href="app/?near=1">📍 ${k('near')}</a></div></section>
<footer><div class="wrap cols">
<div><h4>${esc(c.name)}</h4><p data-t="tagline">${esc(ro.tagline)}</p><a href="https://github.com/chiuta/${esc(repo)}">${k('code')}</a></div>
<div><h4>${k('jump')}</h4><ul>${CITIES.slice(0, 7).map(([n, a, o]) => `<li><a href="app/?lat=${a}&amp;lon=${o}&amp;z=14">${n}</a></li>`).join('')}</ul></div>
<div style="grid-column:span 2"><h4>${k('family')}</h4>${family.map(([, i, n, u]) => `<a href="${u}" style="display:inline-block;margin:0 12px 6px 0">${i} ${n}</a>`).join('')}</div>
</div><p class="wrap">© OpenStreetMap contributors (ODbL) · Apache-2.0 — Alexio</p></footer>
<script src="app/fedi.js"></script>
<script>
'use strict';
document.documentElement.classList.add('js');
const P = ${data}, DATA = ${JSON.stringify(c.data ?? null)}, ID = ${JSON.stringify(c.id)}, NAME = ${JSON.stringify(c.name).replace(/</g, '\\u003c')};
const esc = ${esc.toString()};
const render = ${render.toString()};
const $ = id => document.getElementById(id);
let index = null, lang = 'ro';
function stats() {
  if (!index || !$('n')) return;
  const f = Object.values(index.files);
  $('n').textContent = f.reduce((s, x) => s + x.n, 0).toLocaleString(lang);
  $('j').textContent = f.length;
  $('d').textContent = new Date(index.at).toLocaleDateString(lang);
}
function set(l) {
  lang = P[l] ? l : 'en';
  const p = P[lang], h = render(p, esc);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'yi' ? 'rtl' : 'ltr';
  document.title = NAME + ' — ' + p.tagline;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = p[e.dataset.t];
  for (const e of document.querySelectorAll('[data-f]')) e.textContent = p.f[e.dataset.f];
  for (const e of document.querySelectorAll('[data-h]')) e.innerHTML = h[e.dataset.h];
  $('lang').value = lang;
  reveal(); stats();
}
const seen = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } })) : null;
function reveal() { for (const e of document.querySelectorAll('.rv:not(.in)')) seen ? seen.observe(e) : e.classList.add('in'); }
// aceeași cheie ca în aplicație, ca limba aleasă să se păstreze
let saved = null; try { saved = JSON.parse(localStorage.getItem(ID + ':lang')); } catch {}
$('lang').onchange = e => { try { localStorage.setItem(ID + ':lang', JSON.stringify(e.target.value)); } catch {} set(e.target.value); };
set(saved || (navigator.language || 'ro').split('-')[0]);
for (const b of document.querySelectorAll('[data-share]')) b.onclick = () => VatraFedi.share(NAME + ' — ' + P[lang].tagline + '\\n${site}\\n#${tag}${tag === 'VatraRO' ? '' : ' #VatraRO'}', lang);
$('show').onclick = () => VatraFedi.posts(${JSON.stringify(tag)}, $('posts'), lang);
// harta vie pornește doar la cerere, ca pagina să rămână ușoară
$('live').onclick = () => { const f = document.createElement('iframe'); f.src = 'app/'; f.title = NAME; f.allow = 'geolocation'; $('live').replaceWith(f); };
if (DATA) fetch(DATA + 'index.json').then(r => r.ok ? r.json() : null).then(i => { index = i; stats(); }).catch(() => {});
</script>
</body>
</html>
`);
const og = `${here}art/${c.id}/og.jpg`;
if (existsSync(og)) cpSync(og, `${out}/og.jpg`);
console.log(`prezentare → ${out}/index.html`);
