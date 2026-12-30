/* VATRA — motorul comun al aplicațiilor. Apache-2.0 — Alexio.
 * Totul ce diferă între aplicații stă în globalThis.VATRA_APP (app.config.js). */
'use strict';
const C = globalThis.VATRA_APP, G = globalThis.VatraGeo, L10N = globalThis.VatraI18n;
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(C.id + ':' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(C.id + ':' + k, JSON.stringify(v)); } catch {} }
};
let lang = store.get('lang', (navigator.language || 'ro').split('-')[0].replace(/^fil$/, 'tl').replace(/^n[on]$/, 'nb'));
if (!L10N[lang]) lang = 'en';
const t = (k, v = {}) => (L10N[lang][k] ?? L10N.en[k] ?? L10N.ro[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '');
const app = k => C.i18n?.[lang]?.[k] ?? (lang === 'ro' ? null : C.i18n?.en?.[k]) ?? C[k];            // text propriu aplicației
const reportLabel = k => app('reports')?.[k] ?? C.reports[k] ?? k;

const map = L.map('map', { zoomControl: false }).setView(store.get('view', [44.4268, 26.1025]), 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap (ODbL)' }).addTo(map);
// legături din pagina de prezentare: ?lat=…&lon=…&z=… și ?near=1
const query = new URLSearchParams(location.search);
if (query.has('lat') && query.has('lon')) {
  const la = +query.get('lat'), lo = +query.get('lon');
  if (Math.abs(la) <= 90 && Math.abs(lo) <= 180) map.setView([la, lo], Math.min(19, Math.max(3, +query.get('z') || 14)));
}
const layer = L.layerGroup().addTo(map);
const counties = {}, reports = {}, active = new Set(store.get('filters', []));
let added = [], pending = store.get('pending', []), index = null, me = null, nostr = null, current = null, picking = false;
const say = m => { $('status').textContent = m; };

async function json(url, opt) { const r = await fetch(url, opt); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
async function loadVisible(everywhere) {
  if (!index) return;
  const b = map.getBounds();
  await Promise.all(Object.entries(index.files).map(async ([c, f]) => {
    const hit = everywhere || (f.b[0] <= b.getNorth() && f.b[2] >= b.getSouth() && f.b[1] <= b.getEast() && f.b[3] >= b.getWest());
    if (!hit || counties[c]) return;
    counties[c] = [];
    try { counties[c] = (await json(C.data + c + '.json')).p; } catch { delete counties[c]; }
  }));
  render();
}
function all() {
  const known = new Set(added.map(p => p[2]));
  return [...Object.values(counties).flat(), ...added, ...pending.filter(p => !known.has(p[2]))];
}
const isBad = p => (C.bad || []).includes(reports[p[2]]?.type);
function passes(p) {
  if (active.has('open') && (G.isOpen(p[4].opening_hours) === false || isBad(p))) return false;
  for (const f of C.filters || []) {
    if (!active.has(f.id)) continue;
    const v = p[4][f.tag];
    if (f.has) { if (!v || v === 'no') return false; }
    else if (f.not !== undefined ? v === f.not : v !== f.value) return false;
  }
  return true;
}
const CLUSTER_UNTIL = 15, CELL = 70;
function dot(p) {
  L.circleMarker([p[0], p[1]], { radius: 7, weight: 2, color: '#fff', fillColor: isBad(p) ? '#d33' : p[4].pending ? '#888' : C.color, fillOpacity: .95 })
    .on('click', () => show(p)).addTo(layer);
}
function render() {
  layer.clearLayers();
  const points = all(), b = map.getBounds(), z = map.getZoom();
  const inView = points.filter(p => b.contains([p[0], p[1]]) && passes(p));
  if (z >= CLUSTER_UNTIL) inView.forEach(dot);
  else {
    const cells = new Map();
    for (const p of inView) {
      const q = map.project([p[0], p[1]], z), k = Math.floor(q.x / CELL) + '_' + Math.floor(q.y / CELL);
      (cells.get(k) || cells.set(k, []).get(k)).push(p);
    }
    for (const g of cells.values()) {
      if (g.length === 1) { dot(g[0]); continue; }
      const at = [g.reduce((s, p) => s + p[0], 0) / g.length, g.reduce((s, p) => s + p[1], 0) / g.length];
      const size = g.length < 10 ? 32 : g.length < 100 ? 40 : 48;
      L.marker(at, { icon: L.divIcon({ className: 'cl', iconSize: [size, size], html: '<div>' + g.length + '</div>' }), title: String(g.length) })
        .on('click', () => map.setView(at, Math.min(CLUSTER_UNTIL, z + 2))).addTo(layer);
    }
  }
  const known = index && Object.keys(index.files).length;
  say(picking ? t('place') : !known && !points.length ? t('nodata') : t('inview', { n: inView.length }));
}
function sheet() {
  const s = $('sheet'); s.replaceChildren(); s.hidden = false;
  const close = el('button', '✕', 'close'); close.onclick = closeSheet; s.append(close);
  return s;
}
function closeSheet() { $('sheet').hidden = true; current = null; }
function shareFedi(what, lat, lon, z) {
  const url = `https://${C.id}.fediverse.ro/app/?lat=${lat.toFixed(5)}&lon=${lon.toFixed(5)}&z=${z}`;
  VatraFedi.share(`${what} — ${C.name}\n${url}\n#${VatraFedi.tagFor(C.name)} #VatraRO`, lang);
}
function show(p) {
  const [lat, lon, id, name, tags] = p, s = sheet(); current = p;
  s.append(el('h2', name || app('singular')));
  if (C.notice) s.append(el('p', app('notice'), 'notice'));
  if (me) { const d = G.dist(me[0], me[1], lat, lon); s.append(el('p', G.fmtDist(d) + (d <= 5000 ? ' · ' + t('walk', { n: G.walkMin(d) }) : ''))); }
  const open = G.isOpen(tags.opening_hours);
  if (open !== null) s.append(el('p', '🕒 ' + t(open ? 'opennow' : 'closednow')));
  if (id[0] === 'x') s.append(el('p', t(tags.pending ? 'pending' : 'added')));
  for (const [key, label] of Object.entries(app('fields') || {})) if (tags[key]) s.append(el('p', label + ': ' + (app('values')?.[tags[key]] ?? tags[key])));
  if (C.compare && /^https:\/\/upload\.wikimedia\.org\//.test(tags.img || '')) {
    const img = el('img', '', 'photo'); img.src = tags.img; img.alt = name; img.loading = 'lazy';
    const credit = el('a', [tags.author, tags.license, 'Wikimedia Commons'].filter(Boolean).join(' · ')); credit.href = tags.page; credit.rel = 'noopener'; credit.target = '_blank';
    const btn = el('button', t('c_compare'));
    btn.onclick = () => { btn.replaceWith(VatraCompare.panel(tags.img, t)); };
    s.append(img, credit, el('div', '', 'row'), btn);
  }
  const r = reports[id];
  s.append(el('p', r ? reportLabel(r.type) + ' · ' + t('reported', { t: new Date(r.t).toLocaleString(lang, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }) : t('noreport')));
  const row = el('div', '', 'row');
  for (const type of Object.keys(C.reports)) { const btn = el('button', reportLabel(type)); btn.onclick = () => report(p, type); row.append(btn); }
  if (tags.pending) { const btn = el('button', t('confirm')); btn.onclick = () => report(p, 'confirm'); row.append(btn); }
  const go = el('a', t('go')); go.href = 'geo:' + lat + ',' + lon + '?q=' + lat + ',' + lon;
  const fed = el('button', '🌐 ' + VatraFedi.t(lang, 'share'), 'fedi'); fed.onclick = () => shareFedi(name || app('singular'), lat, lon, 18);
  s.append(row, go, fed);
  if (id[0] !== 'x' && !C.compare) { const osm = el('a', t('fix')); osm.href = 'https://www.openstreetmap.org/' + ({ n: 'node', w: 'way', r: 'relation' })[id[0]] + '/' + id.slice(1); s.append(osm); }
  s.append(el('p', t(C.compare ? 'c_foot' : 'foot', { d: index ? new Date(index.at).toLocaleDateString(lang) : '—' }), 'foot'));
}
function onReport(r) {
  if (r.type === 'new') {
    if (!all().some(p => p[2] === r.point)) pending.push([r.lat, r.lon, r.point, r.name, { pending: true }]);
  } else if (r.type !== 'confirm' && (!reports[r.point] || r.t >= reports[r.point].t)) reports[r.point] = r;
  render(); if (current?.[2] === r.point) show(current);
}
function connect() { nostr ||= VatraNostr({ tag: C.tag, types: Object.keys(C.reports) }).connect({ onReport }); return nostr; }
async function publish(data) {
  const { sent } = await connect().publish(data);
  if (!sent) await new Promise(r => setTimeout(r, 4000)); // releele pot fi încă în curs de conectare
  if (!sent && !connect().open) throw new Error('offline');
}
async function report(p, type) {
  if (!store.get('consent') && !confirm(t('consent'))) return;
  store.set('consent', true);
  try { await publish({ k: type, i: p[2] }); onReport({ point: p[2], type, t: Date.now() }); say(t('sent')); } catch { say(t('failed')); }
}
async function mailForm(lat, lon) {
  const s = sheet(); s.append(el('h2', app('mail').title), el('p', t('loading')));
  let unit = null, failed = false;
  try { unit = await VatraMail.find(C.mail.base, lat, lon); } catch { failed = true; }
  if (!s.isConnected || s.hidden) return;
  s.lastChild.remove();
  if (!unit) { s.append(el('p', t(failed ? 'nofile' : 'm_none'))); return; }
  s.append(el('h2', unit.n), el('p', unit.e || t('m_noemail')));
  if (unit.t) { const a = el('a', '📞 ' + unit.t); a.href = 'tel:' + unit.t.split(/[;,/]/)[0].replace(/\s/g, ''); s.append(a); }
  if (unit.w) { const a = el('a', '🌐 ' + unit.w); a.href = unit.w; a.rel = 'noopener'; s.append(a); }
  s.append(el('p', t('m_old'), 'foot'));
  const field = (tag, label) => { const f = el(tag); f.setAttribute('aria-label', label); f.placeholder = label; return f; };
  const pick = el('select'); pick.setAttribute('aria-label', t('m_category'));
  // valoarea rămâne în română (ajunge în e-mail), eticheta e în limba aleasă
  C.mail.categories.forEach((ro, i) => { const o = el('option', app('mail').categories?.[i] ?? ro); o.value = ro; pick.append(o); });
  const text = field('textarea', t('m_text')), name = field('input', t('m_name'));
  text.maxLength = 800; text.rows = 4; name.maxLength = 80; name.value = store.get('name', '');
  const out = el('p', '', 'foot'), open = el('button', t('m_open')), copy = el('button', t('m_copy'));
  const make = () => {
    if (!text.value.trim() || !name.value.trim()) { out.textContent = t('m_need'); return null; }
    store.set('name', name.value.trim());
    return VatraMail.compose({ app: C.name, unit, lat, lon, category: pick.value, text: text.value.trim(), name: name.value.trim() });
  };
  open.onclick = () => { const m = make(); if (m) { location.href = m.href; out.textContent = t('m_after'); } };
  copy.onclick = async () => { const m = make(); if (!m) return; try { await navigator.clipboard.writeText(unit.e + '\n' + m.subject + '\n\n' + m.body); out.textContent = t('m_copied'); } catch { out.textContent = m.body; } };
  const row = el('div', '', 'row'); row.append(open, copy); if (!unit.e) open.hidden = true;
  s.append(pick, text, name, el('p', t('m_info'), 'foot'), row, out);
}
function addForm(lat, lon) {
  const s = sheet(), input = el('input'); input.maxLength = 40; input.placeholder = t('name'); input.setAttribute('aria-label', t('name'));
  const row = el('div', '', 'row'), ok = el('button', t('send')), no = el('button', t('cancel'));
  no.onclick = closeSheet;
  ok.onclick = async () => {
    ok.disabled = true;
    const la = +lat.toFixed(5), lo = +lon.toFixed(5), name = input.value.replace(/[<>&"'`]/g, '').trim();
    store.set('consent', true);
    try {
      await publish({ k: 'new', la, lo, n: name });
      pending.push([la, lo, VatraNostr.newId(la, lo), name, { pending: true }]); store.set('pending', pending.slice(-50));
      closeSheet(); render(); say(t('sent'));
    } catch { say(t('failed')); ok.disabled = false; }
  };
  row.append(ok, no);
  s.append(el('h2', t('add')), el('p', lat.toFixed(5) + ', ' + lon.toFixed(5)), input, el('p', t('addinfo'), 'foot'), row);
}
$('add').onclick = () => {
  if (C.compare) { const s = sheet(); s.append(el('h2', t('c_mine')), el('p', t('c_info'), 'foot'), VatraCompare.panel(null, t)); return; }
  if (!picking) { closeSheet(); picking = true; $('crosshair').hidden = false; if (map.getZoom() < 17) map.setZoom(17); say(t('place')); return; }
  picking = false; $('crosshair').hidden = true; const c = map.getCenter(); render(); (C.mail ? mailForm : addForm)(c.lat, c.lng);
};
$('near').onclick = () => navigator.geolocation?.getCurrentPosition(async pos => {
  me = [pos.coords.latitude, pos.coords.longitude];
  map.setView(me, 16); await loadVisible();
  const nearest = () => all().filter(p => !isBad(p) && !p[4].pending && passes(p) && G.isOpen(p[4].opening_hours) !== false)
    .sort((a, b) => G.dist(me[0], me[1], a[0], a[1]) - G.dist(me[0], me[1], b[0], b[1]))[0];
  let best = nearest();
  // strat rar (ex. defibrilatoare): dacă nu e nimic aproape, căutăm în toată țara
  if (!best || G.dist(me[0], me[1], best[0], best[1]) > 2000) { await loadVisible(true); best = nearest(); }
  if (best) show(best); else say(t('nearnone'));
}, () => say(t('noloc')), { enableHighAccuracy: true, timeout: 12000 });

function texts() {
  document.documentElement.lang = lang;
  document.documentElement.dir = ['yi', 'ar', 'fa', 'ur', 'he', 'ps'].includes(lang) ? 'rtl' : 'ltr';
  document.title = C.name + ' — ' + app('tagline');
  $('brand').textContent = C.icon + ' ' + C.name; $('brand').href = '../';
  $('near').textContent = t('near'); const addLabel = C.mail ? app('mail').title : C.compare ? t('c_mine') : t('add');
  $('add').textContent = C.mail ? '✉️' : C.compare ? '🖼️' : '➕'; $('add').title = addLabel; $('add').setAttribute('aria-label', addLabel);
  const chips = [...(C.compare ? [] : [{ id: 'open', label: t('f_open') }]), ...(C.filters || []).map(f => ({ id: f.id, label: C.i18n?.[lang]?.filters?.[f.id] ?? f.label }))];
  $('filters').replaceChildren(...chips.map(f => {
    const b = el('button', f.label); b.setAttribute('aria-pressed', active.has(f.id));
    b.onclick = () => { active.has(f.id) ? active.delete(f.id) : active.add(f.id); b.setAttribute('aria-pressed', active.has(f.id)); store.set('filters', [...active]); render(); };
    return b;
  }));
}
for (const [code, d] of Object.entries(L10N)) { const o = el('option', d._); o.value = code; $('lang').append(o); }
$('lang').value = lang;
$('lang').onchange = () => { lang = $('lang').value; store.set('lang', lang); texts(); render(); if (current) show(current); };
async function loadReports() {
  try {
    const r = await json(C.data + 'reports.json', { cache: 'no-cache' });
    for (const [id, v] of Object.entries(r.points || {})) if (!reports[id] || v.t > reports[id].t) reports[id] = v;
    added = r.added || [];
    const known = new Set(added.map(p => p[2]));
    pending = pending.filter(p => !known.has(p[2])); store.set('pending', pending.slice(-50));
    render();
  } catch { /* încă nu s-a publicat nimic */ }
}
map.on('moveend', () => { const c = map.getCenter(); store.set('view', [c.lat, c.lng]); loadVisible(); });
texts(); say(t('loading'));
(async () => {
  try { index = await json(C.data + 'index.json'); await loadVisible(); } catch { say(t('nofile')); }
  await loadReports();
  if (store.get('consent')) connect();
  if (query.has('near')) $('near').click();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
// buton de distribuire a zonei privite, în antet
const fediBtn = el('button', '🌐', 'fedi-top');
fediBtn.title = 'Fediverse'; fediBtn.setAttribute('aria-label', 'Fediverse');
fediBtn.onclick = () => { const c = map.getCenter(); shareFedi(app('tagline'), c.lat, c.lng, Math.round(map.getZoom())); };
document.querySelector('header').append(fediBtn);
