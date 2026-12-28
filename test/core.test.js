const test = require('node:test'), assert = require('node:assert');
require('../src/nostr.js'); require('../src/geo.js');
const N = VatraNostr({ tag: 'vatra-test', types: ['ok', 'dry'] });
test('raport semnat, citit înapoi; tip sau id invalid respins', async () => {
  const ev = await N.makeEvent({ k: 'ok', i: 'n42' });
  assert.equal((await N.readEvent(ev)).point, 'n42');
  assert.equal(await N.readEvent({ ...ev, content: '{"k":"dry","i":"n42"}' }), null);
  assert.equal(await N.readEvent(await N.makeEvent({ k: 'altceva', i: 'n42' })), null);
  assert.equal(await N.readEvent(await N.makeEvent({ k: 'ok', i: '<x>' })), null);
});
test('program și distanță', () => {
  const mon = new Date(2027, 0, 4, 12, 0);
  assert.equal(VatraGeo.isOpen('24/7', mon), true);
  assert.equal(VatraGeo.isOpen('Mo-Fr 08:00-10:00', mon), false);
  assert.equal(VatraGeo.isOpen('', mon), null);
  assert.ok(Math.abs(VatraGeo.dist(44, 26, 45, 26) - 111195) < 100);
});
