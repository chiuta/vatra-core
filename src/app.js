/* VATRA — motorul comun al aplicațiilor. Apache-2.0 — Alexio.
 * Totul ce diferă între aplicații stă în globalThis.VATRA_APP (app.config.js). */
'use strict';
const C = globalThis.VATRA_APP, G = globalThis.VatraGeo;
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(C.id + ':' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(C.id + ':' + k, JSON.stringify(v)); } catch {} }
};
document.title = C.name + ' — ' + C.tagline;
$('brand').textContent = C.icon + ' ' + C.name;
const map = L.map('map', { zoomControl: false }).setView(store.get('view', [44.4268, 26.1025]), 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap (ODbL)' }).addTo(map);
const layer = L.layerGroup().addTo(map);
const counties = {}, reports = {};
let index = null, me = null, nostr = null, current = null;
const say = m => { $('status').textContent = m; };

async function json(url) { const r = await fetch(url); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
async function loadVisible() {
  if (!index) return;
  const b = map.getBounds();
  await Promise.all(Object.entries(index.files).map(async ([c, f]) => {
    const hit = f.b[0] <= b.getNorth() && f.b[2] >= b.getSouth() && f.b[1] <= b.getEast() && f.b[3] >= b.getWest();
    if (!hit || counties[c]) return;
    counties[c] = [];
    try { counties[c] = (await json(C.data + c + '.json')).p; } catch { delete counties[c]; }
  }));
  render();
}
const all = () => Object.values(counties).flat();
function render() {
  layer.clearLayers();
  const b = map.getBounds(), inView = all().filter(p => b.contains([p[0], p[1]]));
  for (const p of inView.slice(0, 600)) {
    const bad = (C.bad || []).includes(reports[p[2]]?.type);
    L.circleMarker([p[0], p[1]], { radius: 7, weight: 2, color: '#fff', fillColor: bad ? '#d33' : C.color, fillOpacity: .95 })
      .on('click', () => show(p)).addTo(layer);
  }
  say(!all().length ? 'Nu există încă date pentru zona aceasta.' : inView.length > 600 ? 'Mărește harta pentru toate punctele.' : inView.length + ' puncte în zonă');
}
function show(p) {
  current = p;
  const [lat, lon, id, name, tags] = p, s = $('sheet'); s.replaceChildren(); s.hidden = false;
  const close = el('button', '✕', 'close'); close.onclick = () => { s.hidden = true; current = null; };
  s.append(close, el('h2', name || C.singular));
  if (me) s.append(el('p', G.fmtDist(G.dist(me[0], me[1], lat, lon)) + ' · ~' + G.walkMin(G.dist(me[0], me[1], lat, lon)) + ' min pe jos'));
  const open = G.isOpen(tags.opening_hours);
  if (open !== null) s.append(el('p', open ? '🕒 Deschis acum' : '🕒 Închis acum'));
  for (const [key, label] of Object.entries(C.fields || {})) if (tags[key]) s.append(el('p', label + ': ' + tags[key]));
  const r = reports[id];
  s.append(el('p', r ? (C.reports[r.type] || r.type) + ' · raportat ' + new Date(r.t).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }) : 'Niciun raport recent.'));
  const row = el('div', '', 'row');
  for (const [type, label] of Object.entries(C.reports)) { const btn = el('button', label); btn.onclick = () => report(p, type); row.append(btn); }
  const go = el('a', '🧭 Du-mă acolo'); go.href = 'geo:' + lat + ',' + lon + '?q=' + lat + ',' + lon;
  const osm = el('a', 'Corectează în OpenStreetMap'); osm.href = 'https://www.openstreetmap.org/' + ({ n: 'node', w: 'way', r: 'relation' })[id[0]] + '/' + id.slice(1);
  s.append(row, go, osm, el('p', 'Sursa: OpenStreetMap · date din ' + new Date(index.at).toLocaleDateString('ro-RO') + ' · urgențe: 112', 'foot'));
}
function onReport(r) {
  if (!reports[r.point] || r.t >= reports[r.point].t) reports[r.point] = r;
  render(); if (current?.[2] === r.point) show(current);
}
function connect() { nostr ||= VatraNostr({ tag: C.tag, types: Object.keys(C.reports) }).connect({ onReport }); return nostr; }
async function report(p, type) {
  if (!store.get('consent') && !confirm('Raportul pleacă anonim prin relee publice Nostr: doar punctul și starea, fără poziția ta. Trimit?')) return;
  store.set('consent', true);
  await connect().publish({ k: type, i: p[2] });
  onReport({ point: p[2], type, t: Date.now() });
}
$('near').onclick = () => navigator.geolocation?.getCurrentPosition(async pos => {
  me = [pos.coords.latitude, pos.coords.longitude];
  map.setView(me, 16); await loadVisible();
  const best = all().filter(p => !(C.bad || []).includes(reports[p[2]]?.type) && G.isOpen(p[4].opening_hours) !== false)
    .sort((a, b) => G.dist(me[0], me[1], a[0], a[1]) - G.dist(me[0], me[1], b[0], b[1]))[0];
  if (best) show(best); else say('Nimic cunoscut în apropiere.');
}, () => say('Fără localizare: mută harta manual.'), { enableHighAccuracy: true, timeout: 12000 });
map.on('moveend', () => { const c = map.getCenter(); store.set('view', [c.lat, c.lng]); loadVisible(); });
(async () => {
  try { index = await json(C.data + 'index.json'); await loadVisible(); } catch { say('Datele nu sunt disponibile momentan.'); }
  if (store.get('consent')) connect();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
