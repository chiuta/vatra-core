/* VATRA — program de funcționare și distanțe (din TRONUL). Apache-2.0 — Alexio. */
(() => {
'use strict';
const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
function isOpen(hours, now = new Date()) {
  // întoarce true/false sau null dacă nu știm
  if (!hours) return null;
  if (/24\s*\/\s*7|24h|non.?stop/i.test(hours)) return true;
  const day = (now.getDay() + 6) % 7, mins = now.getHours() * 60 + now.getMinutes();
  let known = false, open = false;
  for (const rule of hours.split(/\s*;\s*/)) {
    const m = rule.match(/^(?:(PH|SH)\s*)?([A-Za-z ,\-]*?)\s*((?:\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}(?:\s*,\s*)?)+|off|closed)$/);
    if (!m) continue;
    if (m[1]) continue; // sărbători: ignorăm
    const daysPart = m[2].trim(), times = m[3];
    let days = new Set();
    if (!daysPart) DAYS.forEach((_, i) => days.add(i));
    else for (const part of daysPart.split(/\s*,\s*/)) {
      const r = part.match(/^([A-Z][a-z])(?:-([A-Z][a-z]))?$/); if (!r) { days = null; break; }
      const a = DAYS.indexOf(r[1]), b = r[2] ? DAYS.indexOf(r[2]) : a; if (a < 0 || b < 0) { days = null; break; }
      for (let i = a; ; i = (i + 1) % 7) { days.add(i); if (i === b) break; }
    }
    if (!days) continue;
    known = true;
    if (!days.has(day)) continue;
    if (/off|closed/.test(times)) { open = false; continue; }
    open = false;
    for (const span of times.split(/\s*,\s*/)) {
      const [a, b] = span.split(/\s*-\s*/).map(x => { const [h, mm] = x.split(':').map(Number); return h * 60 + mm; });
      if (b >= a ? (mins >= a && mins < b) : (mins >= a || mins < b)) open = true;
    }
  }
  return known ? open : null;
}

const R = 6371000;
function dist(a, b, c, d) { const p = Math.PI / 180, dLat = (c - a) * p, dLon = (d - b) * p, h = Math.sin(dLat / 2) ** 2 + Math.cos(a * p) * Math.cos(c * p) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
const fmtDist = m => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`;
const walkMin = m => Math.max(1, Math.round(m / 80));
globalThis.VatraGeo = { isOpen, dist, fmtDist, walkMin };
})();
