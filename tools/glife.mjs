// Desenele siglelor VATRA (viewBox 100×100). Alb = forma, A = auriu, D = culoarea aplicației. Apache-2.0 — Alexio.
const W = '#fff', A = '#ffd54f';
const s = (d, w = 6, c = W, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const f = (d, c = W) => `<path d="${d}" fill="${c}"/>`;
const r = (x, y, w, h, rx = 2, c = W) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
const o = (x, y, rad, c = W) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${c}"/>`;

// banca lată de parc: spătar și șezut din șipci de lemn, picioare din fontă
const plank = (y, h) => r(7, y, 86, h, 2.6, '#f2b366') + r(9, y + 1, 82, 1.7, .8, '#ffd9a3') + [13, 50, 87].map(x => o(x, y + h / 2, 1.1, '#4a2a12')).join('');
const iron = '#1f1612';
const banca = `<ellipse cx="50" cy="83" rx="46" ry="4" fill="#000" opacity=".28"/>`
  + s('M17 28 L19 64 M83 28 L81 64 M50 30 V64', 4.2, iron)
  + plank(29, 8) + plank(39.5, 8) + plank(50, 8) + plank(63, 7) + plank(71, 5)
  + s('M13 82 C16 74 15 68 17 64 M87 82 C84 74 85 68 83 64', 4.6, iron)
  + s('M28 76 L26 82 M72 76 L74 82', 4.2, iron)
  + s('M17 61 C9 61 5 56 7 52 C9 48 15 50 13 54 M83 61 C91 61 95 56 93 52 C91 48 85 50 87 54', 3.6, iron);

export const GLYPHS = {
  banca,
  vatra: f('M51 14c4 14 21 20 21 39a22 22 0 0 1-44 0c0-10 5-16 10-21 0 6 3 10 7 11-3-10 0-20 6-29z', A) + f('M50 46c7 8 11 12 11 19a11 11 0 0 1-22 0c0-7 6-11 11-19z') + s('M24 82h52', 6),
  cismeaua: s('M22 30h34a12 12 0 0 1 12 12v6', 10) + s('M36 30V18M27 18h18', 6) + r(18, 22, 8, 17, 2) + f('M68 55c8 10 11 14 11 19a11 11 0 0 1-22 0c0-5 3-9 11-19z', '#8fe3ff') + s('M63 74a5 5 0 0 0 4 5', 2.5),
  farmacia: f('M39 16h22v23h23v22H61v23H39V61H16V39h23z') + s('M42 66c0-8 16-8 16-16s-16-6-12-15M50 30v40', 3.4, '#1b7f3b'),
  defibrilatorul: f('M50 84C24 66 13 52 14 37c1-18 25-24 36-8 11-16 35-10 36 8 1 15-10 29-36 47z') + f('M55 28 35 54h13l-5 20 22-29H52z', '#d32f2f'),
  priza: `<circle cx="50" cy="50" r="33" fill="none" stroke="${W}" stroke-width="6"/>` + o(36, 50, 5.5) + o(64, 50, 5.5) + f('M54 24 40 52h9l-4 24 18-32H53z', A),
  rampa: o(46, 19, 7.5) + s('M46 31l2 24h18l8 20h7', 7) + s('M47 41h16', 6) + s('M37 46a21 21 0 1 0 27 27', 6, A),
  scutul: f('M50 12 82 24v24c0 20-13 33-32 40-19-7-32-20-32-40V24z') + f('M44 31h12v13h13v12H56v13H44V56H31V44h13z', '#c62828'),
  primarul: f('M50 13 87 32H13z') + r(16, 36, 68, 6) + [22, 38, 56, 72].map(x => r(x, 45, 7, 27)).join('') + r(14, 75, 72, 8) + o(50, 25, 4, A),
  ieri: r(14, 24, 72, 54, 6) + f('M20 72V62l16-18 14 17V72z', '#a98d6b') + f('M50 72V52l12-13 18 21v12z', '#4fae62') + s('M50 17v68', 3.5, A) + o(50, 51, 8, A) + s('M47 47l-4 4 4 4M53 47l4 4-4 4', 2.2, '#5d4037'),
  bancomatul: r(17, 17, 66, 40, 7) + r(27, 26, 46, 22, 3, '#2d6cdf') + r(22, 62, 56, 7, 3.5) + r(34, 64, 32, 23, 3, '#7ee2a0') + o(50, 76, 6, '#1b6b3a') + s('M50 72v8', 1.6),
  bustul: f('M50 14c12 0 17 9 16 20-1 8-5 14-9 17v5c14 3 21 8 22 17H21c1-9 8-14 22-17v-5c-4-3-8-9-9-17-1-11 4-20 16-20z') + r(27, 76, 46, 6) + r(33, 83, 34, 6) + s('M40 28c6 4 15 4 22-3', 3, '#90a4ae'),
  catelul: f('M28 30C16 28 11 40 14 55c2 8 12 8 15-2zM72 30c12-2 17 10 14 25-2 8-12 8-15-2z', '#ffe0b2') + f('M50 22c18 0 25 13 25 29 0 20-12 31-25 31S25 71 25 51c0-16 7-29 25-29z') + o(40, 46, 4.5, '#3e2723') + o(60, 46, 4.5, '#3e2723') + f('M43 59h14l-7 8z', '#3e2723') + f('M44 70h12c0 13-12 13-12 0z', '#ff8a80'),
  cetatea: f('M16 84V32h8v8h7v-8h8v22h6V22h-3l8-10 8 10h-3v32h6V32h8v8h7v-8h8v52z') + f('M42 84V70a8 8 0 0 1 16 0v14z', '#5d1049') + r(23, 50, 6, 10, 3, '#5d1049') + r(71, 50, 6, 10, 3, '#5d1049') + r(47, 30, 6, 10, 3, '#5d1049') + f('M50 12V4l12 3.500-12 4z', A),
  ghiseul: r(14, 24, 72, 62, 6) + r(22, 32, 56, 30, 3, '#cfe8ff') + o(50, 45, 7.5, '#4e5b00') + f('M37 62c0-15 26-15 26 0z', '#4e5b00') + s('M32 35v24M68 35v24', 2.5) + r(8, 62, 84, 8, 3, A) + r(38, 75, 24, 4, 2, '#4e5b00') + f('M14 24l6-11h60l6 11z', A),
  leaganul: s('M20 84 34 18M48 84 34 18M80 84 66 18M52 84 66 18M34 18h32', 5.500) + s('M42 20 37 60M58 20l5 40', 2.6, A) + r(32, 59, 36, 8, 4, A),
  peronul: r(24, 12, 52, 62, 16) + r(32, 24, 36, 22, 5, '#3949ab') + r(42, 16, 16, 4, 2, '#3949ab') + o(36, 60, 5, A) + o(64, 60, 5, A) + s('M36 76 24 90M64 76l12 14M30 85h40', 5),
  piata: f('M54 36c10 0 14 8 10 18L44 86c-3 4-8 2-7-3l3-33c1-9 5-14 14-14z', '#ff9d3c') + s('M46 52l9 3M42 66l8 2', 3, '#c25a00') + s('M56 36c-4-12-2-18 4-24M58 36c2-12 10-18 20-18M59 37c8-6 16-5 22 1', 6, '#8be07a'),
  plamanul: r(45, 56, 10, 30, 3, '#d7a86e') + o(50, 33, 22, '#a5e887') + o(31, 49, 16, '#7fd06a') + o(69, 49, 16, '#7fd06a') + o(50, 52, 17, '#8fdc76') + o(43, 28, 6, '#d2f7c2') + s('M18 86h64', 5),
  pompa: r(20, 14, 42, 70, 7) + r(27, 23, 28, 20, 3, '#bf360c') + r(14, 82, 54, 7, 3) + s('M62 46h6a6 6 0 0 1 6 6v18a6 6 0 0 0 12 0V36L73 23', 5.500) + f('M41 52c6 8 9 11 9 15a9 9 0 0 1-18 0c0-4 3-7 9-15z', '#ff8a50'),
  popasul: o(76, 22, 8, A) + f('M50 24 90 80H10z') + f('M50 46 68 80H32z', '#1b4d2e') + f('M50 46v34H42z', '#8fd3a8') + s('M50 24l-8-10M50 24l8-10M6 82h88', 4),
  posta: r(12, 28, 76, 50, 6) + s('M16 34l34 26 34-26', 5, '#ad1457') + s('M17 73l23-20M83 73 60 53', 3.5, '#f06292') + o(74, 30, 9, A),
  raftul: r(16, 24, 14, 56, 2) + r(33, 16, 14, 64, 2, A) + r(50, 30, 13, 50, 2, '#8ecbff') + f('M66 29l13-4 14 52-13 4z') + r(10, 81, 82, 7, 2, '#d7a86e') + s('M19 34h8M36 27h8M53 40h7', 3, '#1e2a5a'),
  saua: `<g fill="none" stroke="${W}" stroke-width="5.500"><circle cx="24" cy="65" r="17"/><circle cx="76" cy="65" r="17"/></g>` + s('M24 65l16-28h26L50 65H24M40 37l10 28M76 65 63 29h-9', 5, A) + s('M32 35h14', 7),
  semnul: r(31, 8, 38, 76, 14, '#1d1233') + o(50, 24, 9.500, '#ff5252') + o(50, 46, 9.500, '#ffca28') + o(50, 68, 9.500, '#69f0ae') + r(45, 84, 10, 8, 1) + s('M22 34c-7 7-7 17 0 24M78 34c7 7 7 17 0 24', 4),
  spitalul: r(20, 26, 60, 60, 4) + r(8, 46, 14, 40, 3) + r(78, 46, 14, 40, 3) + o(50, 30, 18) + f('M45 17h10v8h8v10h-8v8H45v-8h-8V25h8z', '#d50000') + [30, 44, 58].map(x => r(x, 56, 10, 9, 2, '#8e0033')).join('') + r(43, 72, 14, 14, 2, '#8e0033'),
  statia: r(14, 20, 72, 56, 11) + r(21, 28, 58, 24, 4, '#00838f') + s('M50 28v24', 3) + o(28, 63, 5, A) + o(72, 63, 5, A) + r(41, 60, 18, 6, 3, '#00838f') + r(22, 76, 13, 12, 3) + r(65, 76, 13, 12, 3),
  tomberonul: s('M38 36 50 16l12 21', 9, '#c6ff7a') + s('M71 52l12 21-22 1', 9) + s('M39 74l-23-1 12-21', 9, '#a5e8ff') + f('M55 40l15 3 2-15zM66 65l-12 9 12 10zM18 58l4-15 12 9z'),
  trecerea: r(6, 66, 88, 24, 3, '#263238') + [11, 29, 47, 65, 83].map(x => f(`M${x + 2} 68h9l-3 20h-9z`)).join('') + o(54, 14, 7) + s('M52 25l-6 20 10 9 3 14M46 45l-10 18M50 28l13 12 9 1M50 28l-13 7-4 10', 5.500, A),
  troita: f('M14 34 50 9l36 25-6 6L50 19 20 40z', '#d7a86e') + r(44, 24, 12, 62, 2) + r(26, 40, 48, 11, 2) + o(50, 45.500, 9, A) + o(50, 45.500, 3.500, '#4e342e') + r(32, 84, 36, 6, 2, '#d7a86e') + s('M28 52v12M72 52v12', 3, A),
  wifi: s('M13 41a54 54 0 0 1 74 0M25 55a36 36 0 0 1 50 0M37 68a19 19 0 0 1 26 0', 9) + o(50, 81, 7.500, A),
  zidul: f('M14 30h12v-12h14v12h20V18h14v12h12v12H14z') + [[14, 46, 22], [39, 46, 30], [72, 46, 14], [14, 60, 34], [51, 60, 35], [14, 74, 22], [39, 74, 25], [67, 74, 19]].map(([x, y, w]) => r(x, y, w, 11, 2)).join('') + r(39, 46, 30, 11, 2, A)
};
const mix = (hex, to, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t) + to * t).toString(16).padStart(2, '0')).join('');
// full = pătrat plin, fără colțuri (iOS rotunjește singur; Android „maskable”)
export function iconSvg(id, color, full = false) {
  const bg = id === 'banca' ? ['#5fb45a', '#14532d'] : [mix(color, 255, .28), mix(color, 0, .38)];
  const g = `<g filter="url(#sh)">${GLYPHS[id]}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient><radialGradient id="gl" cx=".3" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2.2" stdDeviation="2" flood-opacity=".35"/></filter></defs><rect width="100" height="100" rx="${full ? 0 : 23}" fill="url(#bg)"/><rect width="100" height="100" rx="${full ? 0 : 23}" fill="url(#gl)"/>${full ? `<g transform="translate(9 9) scale(.82)">${g}</g>` : g}</svg>\n`;
}
