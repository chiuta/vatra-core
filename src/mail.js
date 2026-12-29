/* VATRA — sesizare către primărie prin e-mail, trimisă de utilizator din programul lui. Apache-2.0 — Alexio.
 * Primăria se află pe dispozitiv, din granițele comunelor: nimic nu pleacă de pe telefon până la „Trimite”. */
'use strict';
globalThis.VatraMail = (() => {
  // regula par-impar pe toate segmentele graniței: merge fără să asamblăm inelele (și cu enclave)
  function inside(lat, lon, unit) {
    const [s, w, n, e] = unit.b;
    if (lat < s || lat > n || lon < w || lon > e) return false;
    let odd = false;
    for (const l of unit.g) for (let i = 0; i + 3 < l.length; i += 2) {
      const y1 = l[i], x1 = l[i + 1], y2 = l[i + 2], x2 = l[i + 3];
      if ((y1 > lat) !== (y2 > lat) && lon < x1 + (lat - y1) * (x2 - x1) / (y2 - y1)) odd = !odd;
    }
    return odd;
  }
  const cache = {};
  async function find(base, lat, lon) {
    const get = async f => cache[f] ||= await fetch(base + f + '.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    const index = await get('uat');
    for (const [county, [s, w, n, e]] of Object.entries(index.files)) {
      if (lat < s || lat > n || lon < w || lon > e) continue;
      const unit = (await get(county)).u.find(u => inside(lat, lon, u));
      if (unit) return unit;
    }
    return null;
  }
  // e-mailul e mereu în română: îl citește o primărie din România
  function compose({ app, unit, lat, lon, category, text, name }) {
    const at = lat.toFixed(5) + ', ' + lon.toFixed(5);
    const subject = `Sesizare: ${category} (${at})`;
    const body = ['Bună ziua,', '', `Vă sesizez următoarea problemă: ${category}.`, text, '',
      `Locul: ${at}`, `https://www.openstreetmap.org/?mlat=${lat.toFixed(5)}&mlon=${lon.toFixed(5)}#map=18/${lat.toFixed(5)}/${lon.toFixed(5)}`, '',
      'Vă rog să înregistrați sesizarea și să-mi comunicați numărul de înregistrare și răspunsul, conform OG 27/2002.', '',
      'Cu stimă,', name, '', `(pregătit cu ${app})`].join('\n');
    const href = 'mailto:' + encodeURIComponent(unit.e).replace('%40', '@') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
    return { subject, body, href };
  }
  return { inside, find, compose };
})();
