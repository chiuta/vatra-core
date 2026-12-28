// Memoria colectivă: adună raportările de pe releele Nostr. Apache-2.0 — Alexio.
// Utilizare: node aggregate.mjs <app.json|modul.json> <stare.json> <reports.json> [adresa publicată] [moderare.json]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import '../src/nostr.js';

export const MIN_CONFIRM = 3, MIN_DAYS = 2, KEEP_DAYS = 90, PENDING_DAYS = 14;
const DAY = 86400_000;

export function merge(state, reports, now = Date.now()) {
  state.points ||= {}; state.added ||= {}; state.seen ||= {};
  for (const [id, t] of Object.entries(state.seen)) if (now - t > DAY) delete state.seen[id];
  let fresh = 0;
  for (const r of [...reports].sort((a, b) => a.t - b.t)) {
    if (state.seen[r.id]) continue;
    state.seen[r.id] = r.t; fresh++;
    if (r.type === 'new') {
      const a = state.added[r.point] ||= { lat: r.lat, lon: r.lon, name: r.name, votes: [] };
      a.name ||= r.name; a.votes.push(r.t);
    } else if (r.type === 'confirm') state.added[r.point]?.votes.push(r.t);
    else if (!state.points[r.point] || r.t >= state.points[r.point].t) state.points[r.point] = { type: r.type, t: r.t };
  }
  for (const [id, p] of Object.entries(state.points)) if (now - p.t > KEEP_DAYS * DAY) delete state.points[id];
  for (const [id, a] of Object.entries(state.added)) if (!confirmed(a) && now - Math.max(...a.votes) > PENDING_DAYS * DAY) delete state.added[id];
  return fresh;
}
export const confirmed = a => a.votes.length >= MIN_CONFIRM && new Set(a.votes.map(t => Math.floor(t / DAY))).size >= MIN_DAYS;

export function publicView(state, now = Date.now(), mod = {}) {
  const hidden = new Set(mod.hide || []);
  const points = Object.fromEntries(Object.entries(state.points || {}).filter(([id]) => !hidden.has(id)));
  const added = Object.entries(state.added || {}).filter(([id, a]) => !hidden.has(id) && confirmed(a)).map(([id, a]) => [a.lat, a.lon, id, a.name || '', {}]);
  return { at: now, points, added };
}
export function seed(pub) {
  const added = {};
  for (const [lat, lon, id, name] of pub.added || []) added[id] = { lat, lon, name, votes: Array.from({ length: MIN_CONFIRM }, (_, i) => Date.now() - i * DAY) };
  return { points: { ...pub.points }, added, seen: {} };
}
function fetchRelay(url, filter) {
  return new Promise(done => {
    const out = []; let ws, timer;
    const end = () => { clearTimeout(timer); try { ws.close(); } catch {} done(out); };
    timer = setTimeout(end, 15000);
    try { ws = new WebSocket(url); } catch { return end(); }
    ws.onopen = () => ws.send(JSON.stringify(['REQ', 'agg', filter]));
    ws.onmessage = m => { let d; try { d = JSON.parse(m.data); } catch { return; } if (d[0] === 'EVENT') out.push(d[2]); else if (d[0] === 'EOSE') end(); };
    ws.onerror = end;
  });
}
const read = (f, d) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return d; } };

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cfg, stateFile, outFile, published, modFile] = process.argv.slice(2);
  const c = JSON.parse(readFileSync(cfg, 'utf8'));
  const N = VatraNostr({ tag: c.tag, types: c.reports });
  let state = read(stateFile);
  if (!state) { // cache pierdut: pornim de la ce e deja publicat
    try { state = seed(await (await fetch(published)).json()); } catch { state = {}; }
  }
  const filter = { kinds: [N.KIND], '#t': [N.TAG], since: Math.floor(Date.now() / 1000) - N.TTL, limit: 5000 };
  const raw = new Map((await Promise.all(VatraNostr.RELAYS.map(u => fetchRelay(u, filter)))).flat().map(e => [e.id, e]));
  const reports = (await Promise.all([...raw.values()].map(e => N.readEvent(e)))).filter(Boolean);
  const fresh = merge(state, reports);
  const pub = publicView(state, Date.now(), modFile ? read(modFile, {}) : {});
  for (const f of [stateFile, outFile]) mkdirSync(dirname(f), { recursive: true });
  writeFileSync(stateFile, JSON.stringify(state));
  writeFileSync(outFile, JSON.stringify(pub));
  console.log(`${c.tag}: valide ${reports.length}, noi ${fresh}, puncte ${Object.keys(pub.points).length}, adăugate ${pub.added.length}`);
  process.exit(0);
}
