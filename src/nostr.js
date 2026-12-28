/* VATRA — rapoarte între oameni prin relee Nostr (extras din TRONUL). Apache-2.0 — Alexio.
 * Fără dependențe: BIP-340, NIP-01, NIP-13, NIP-40.
 * VatraNostr({ tag, types }) întoarce un client pentru o singură aplicație.
 * Raport = { k: tip, i: id punct: OSM („n123”, „w123”, „r123”) sau adăugat de oameni („x…”) }; „confirm” confirmă un punct adăugat.
 * Punct nou = { k: 'new', la, lo, n (nume ≤ 40) }. */
(() => {
'use strict';
const RELAYS = ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net'];
const KIND = 4818, POW = 12, TTL = 6 * 3600;

const P = 2n ** 256n - 2n ** 32n - 977n;
const N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
const G = [0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n, 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n];
const mod = (a, m = P) => ((a % m) + m) % m;
function pow(b, e) { let r = 1n; b = mod(b); while (e) { if (e & 1n) r = r * b % P; b = b * b % P; e >>= 1n; } return r; }
function add(a, b) {
  if (!a) return b; if (!b) return a;
  let l;
  if (a[0] === b[0]) { if (a[1] !== b[1]) return null; l = 3n * a[0] * a[0] * pow(2n * a[1], P - 2n); }
  else l = (b[1] - a[1]) * pow(b[0] - a[0], P - 2n);
  l = mod(l);
  const x = mod(l * l - a[0] - b[0]);
  return [x, mod(l * (a[0] - x) - a[1])];
}
function mul(p, k) { let r = null; while (k) { if (k & 1n) r = add(r, p); p = add(p, p); k >>= 1n; } return r; }
const hex = u => Array.from(u, x => x.toString(16).padStart(2, '0')).join('');
const unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
const big = u => BigInt('0x' + hex(u));
const b32 = n => unhex(n.toString(16).padStart(64, '0'));
const sha = async u => new Uint8Array(await crypto.subtle.digest('SHA-256', u));
async function tagged(tag, ...parts) {
  const t = await sha(new TextEncoder().encode(tag));
  const all = [t, t, ...parts], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
  let o = 0; for (const p of all) { out.set(p, o); o += p.length; }
  return sha(out);
}
async function schnorrSign(msg, sk, aux = crypto.getRandomValues(new Uint8Array(32))) {
  let d = big(sk); if (d <= 0n || d >= N) throw new Error('bad key');
  const pt = mul(G, d); if (pt[1] & 1n) d = N - d;
  const px = b32(pt[0]);
  const t = b32(d ^ big(await tagged('BIP0340/aux', aux)));
  let k = mod(big(await tagged('BIP0340/nonce', t, px, msg)), N); if (!k) throw new Error('bad nonce');
  const R = mul(G, k); if (R[1] & 1n) k = N - k;
  const rx = b32(R[0]);
  const e = mod(big(await tagged('BIP0340/challenge', rx, px, msg)), N);
  return { sig: hex(rx) + hex(b32(mod(k + e * d, N))), pubkey: hex(px) };
}
async function schnorrVerify(sigHex, msg, pubHex) {
  const x = BigInt('0x' + pubHex); if (x >= P) return false;
  const y2 = mod(x * x * x + 7n); let y = pow(y2, (P + 1n) / 4n);
  if (y * y % P !== y2) return false; if (y & 1n) y = P - y;
  const r = BigInt('0x' + sigHex.slice(0, 64)), s = BigInt('0x' + sigHex.slice(64));
  if (r >= P || s >= N) return false;
  const e = mod(big(await tagged('BIP0340/challenge', b32(r), b32(x), msg)), N);
  const R = add(mul(G, s), mul([x, y], N - e));
  return !!R && !(R[1] & 1n) && R[0] === r;
}
const eventId = async ev => hex(await sha(new TextEncoder().encode(JSON.stringify([0, ev.pubkey, ev.created_at, ev.kind, ev.tags, ev.content]))));
function leadingZeros(h) { let n = 0; for (const c of h) { const v = parseInt(c, 16); if (v) return n + Math.clz32(v) - 28; n += 4; } return n; }

/* id derivat din poziție, ca două telefoane să vorbească despre același loc */
const newId = (la, lo) => 'x' + Math.round(la * 1e4) + '_' + Math.round(lo * 1e4);
/* SEE + Elveția (Europa continentală și insulele atlantice) */
const inArea = (la, lo) => (la >= 34.5 && la <= 71.5 && lo >= -25 && lo <= 34.7) || (la >= 27.4 && la <= 40 && lo >= -31.5 && lo <= -13);

function VatraNostr({ tag: TAG, types: TYPES, relays: DEFAULT = RELAYS }) {
/* cheie nouă pentru fiecare raport: rapoartele aceluiași telefon nu pot fi legate între ele */
async function makeEvent(data, now = Math.floor(Date.now() / 1000)) {
  const sk = crypto.getRandomValues(new Uint8Array(32));
  const pubkey = hex(b32(mul(G, mod(big(sk), N))[0]));
  const tags = [['t', TAG], ['expiration', String(now + TTL)]];
  const ev = { pubkey, created_at: now, kind: KIND, tags, content: JSON.stringify(data) };
  const nonce = ['nonce', '0', String(POW)]; tags.push(nonce);
  for (let i = 0; ; i++) { nonce[1] = String(i); ev.id = await eventId(ev); if (leadingZeros(ev.id) >= POW) break; }
  ev.sig = (await schnorrSign(unhex(ev.id), sk)).sig;
  return ev;
}
/* întoarce datele raportului sau null dacă evenimentul nu e valid */
async function readEvent(ev, now = Math.floor(Date.now() / 1000)) {
  try {
    if (ev.kind !== KIND || !/^[0-9a-f]{64}$/.test(ev.id) || !/^[0-9a-f]{64}$/.test(ev.pubkey) || !/^[0-9a-f]{128}$/.test(ev.sig)) return null;
    if (ev.created_at > now + 120 || ev.created_at < now - TTL || ev.content.length > 240) return null;
    if (leadingZeros(ev.id) < POW || await eventId(ev) !== ev.id) return null;
    const d = JSON.parse(ev.content);
    let out;
    if (d.k === 'new') {
      const la = Number(d.la), lo = Number(d.lo);
      if (!Number.isFinite(la) || !Number.isFinite(lo) || !inArea(la, lo)) return null;
      const name = String(d.n || '').replace(/[<>&"'`]/g, '').trim().slice(0, 40);
      out = { id: ev.id, t: ev.created_at * 1000, type: 'new', point: newId(la, lo), lat: +la.toFixed(5), lon: +lo.toFixed(5), name };
    } else {
      if (d.k !== 'confirm' && !TYPES.includes(d.k)) return null;
      if (!/^(n|w|r)\d{1,12}$|^x-?\d{1,7}_-?\d{1,7}$/.test(d.i)) return null;
      out = { id: ev.id, t: ev.created_at * 1000, type: d.k, point: d.i };
    }
    if (!await schnorrVerify(ev.sig, unhex(ev.id), ev.pubkey)) return null;
    return out;
  } catch { return null; }
}
/* legătură permanentă cu releele; reconectare automată */
function connect({ relays = DEFAULT, onReport, onStatus = () => {} }) {
  const socks = new Map(), seen = new Set(), pending = []; let stopped = false;
  const open = () => [...socks.values()].filter(s => s.readyState === 1).length;
  function dial(url, wait = 2000) {
    if (stopped) return;
    let ws; try { ws = new WebSocket(url); } catch { return; }
    socks.set(url, ws);
    ws.onopen = () => {
      wait = 2000;
      ws.send(JSON.stringify(['REQ', TAG, { kinds: [KIND], '#t': [TAG], since: Math.floor(Date.now() / 1000) - TTL, limit: 1000 }]));
      for (const m of pending) ws.send(m);
      onStatus(open());
    };
    ws.onmessage = async m => {
      let d; try { d = JSON.parse(m.data); } catch { return; }
      if (d[0] !== 'EVENT' || !d[2] || seen.has(d[2].id)) return;
      const r = await readEvent(d[2]);
      if (r && !seen.has(r.id)) { seen.add(r.id); onReport(r); }
    };
    ws.onclose = () => { onStatus(open()); if (!stopped) setTimeout(() => dial(url, Math.min(wait * 2, 60000)), wait); };
    ws.onerror = () => {};
  }
  relays.forEach(u => dial(u));
  return {
    get open() { return open(); },
    async publish(data) {
      const ev = await makeEvent(data); seen.add(ev.id);
      const msg = JSON.stringify(['EVENT', ev]); let n = 0;
      for (const ws of socks.values()) if (ws.readyState === 1) { ws.send(msg); n++; }
      if (!n) { pending.push(msg); setTimeout(() => pending.splice(pending.indexOf(msg), 1), 60000); }
      return { id: ev.id, sent: n };
    },
    close() { stopped = true; for (const ws of socks.values()) ws.close(); }
  };
}
return { KIND, TAG, POW, TTL, TYPES, newId, makeEvent, readEvent, connect };
}
VatraNostr.RELAYS = RELAYS; VatraNostr.newId = newId;
VatraNostr.crypto = { schnorrSign, schnorrVerify };
globalThis.VatraNostr = VatraNostr;
})();
