import test from 'node:test';
import assert from 'node:assert';
import { merge, publicView } from '../tools/aggregate.mjs';
const N = globalThis.VatraNostr({ tag: 'vatra-test', types: ['ok', 'dry'] });
const DAY = 86400_000;
test('punct nou: public abia după 3 voturi în 2 zile; moderarea îl ascunde', async () => {
  const now = Date.now(), s = {};
  const r = await N.readEvent(await N.makeEvent({ k: 'new', la: 44.43, lo: 26.1, n: '<b>Parc' }));
  assert.equal(r.name, 'bParc');
  merge(s, [r, { id: 'a', type: 'confirm', point: r.point, t: now }], now);
  assert.equal(publicView(s).added.length, 0);
  merge(s, [{ id: 'b', type: 'confirm', point: r.point, t: now - DAY }], now);
  assert.equal(publicView(s).added.length, 1);
  assert.equal(publicView(s, now, { hide: [r.point] }).added.length, 0);
});
test('rămâne cea mai nouă stare; în afara zonei e respins', async () => {
  const s = {};
  merge(s, [{ id: '1', type: 'dry', point: 'n1', t: Date.now() }, { id: '2', type: 'ok', point: 'n1', t: Date.now() - 1000 }]);
  assert.equal(publicView(s).points.n1.type, 'dry');
  assert.equal(await N.readEvent(await N.makeEvent({ k: 'new', la: 0, lo: 0 })), null);
});
