/* Mijn webshop: tekeningen in de vaste tekenstijl. Elk plaatje staat op (0, 0), ongeveer 50 breed en 48 hoog. */
const R = (x, y, b, h, k, r = 0) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${k}"/>`;
const C = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
const P = (d, k) => `<path d="${d}" fill="${k}"/>`;
const S = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const KARTON = '#D9A66B';
const ster5 = (x, y, r, k) => P('M' + [...Array(10)].map((_, i) => { const a = Math.PI * (i / 5 - 0.5), d = i % 2 ? r * 0.45 : r; return `${(x + d * Math.cos(a)).toFixed(1)} ${(y + d * Math.sin(a)).toFixed(1)}`; }).join('L') + 'z', k);
const PLAAT = {
  /* Wat je verkoopt */
  pet: () => P('M-20 0a20 26 0 0 1 40 0z', K) + R(4, -7, 24, 7, D, 3.5) + C(0, -26, 2.6, D) + S('M0 -24q-7 11 -6 23', D, 1.8),
  hoesje: () => R(-14, -46, 28, 46, B, 7) + R(-9, -41, 11, 11, D, 4) + C(-5.5, -37.500, 2.200, W) + C(-1.5, -33.5, 1.6, W) + ster5(3, -15, 8, G),
  rugzak: () => S('M-7 -40q0 -8 7 -8t7 8', D, 3.5) + R(-17, -42, 34, 42, T, 12) + R(-12, -20, 24, 15, G, 4) + S('M-12 -27h24', D, 2.5),
  /* Vervoer */
  weg: () => R(-27, -34, 34, 26, G, 3) + P('M8 -26h9q3 0 5 4l5 8v6h-19z', K) + P('M13 -22h4l4 7h-8z', W) + C(-16, -6, 6, D) + C(17, -6, 6, D),
  boot: () => R(-18, -26, 12, 11, G, 1) + R(-5, -26, 12, 11, T, 1) + R(-18, -38, 12, 11, B, 1) + R(10, -38, 11, 23, W, 1) + R(12, -34, 7, 4, D, 1) + P('M-27 -14h54l-7 14h-40z', K),
  vlieg: () => P('M-26 -34l7 0 7 10h26q12 0 12 6t-12 6h-32q-6 0 -8 -10z', W) + P('M-6 -18h13l-12 15h-7z', B) + P('M-2 -25h9l-7 -10h-6z', B) + [-2, 5, 12].map((x) => C(x, -20, 1.8, D)).join(''),
  /* Doelen */
  voordelig: () => C(-7, -14, 14, G) + C(9, -30, 14, G) + tekst(-7, -8, '€', 17, D) + tekst(9, -24, '€', 17, D),
  snel: () => PLAAT.vlieg(),
  eerlijk: () => P('M-10 -20l-6 20 9 -4 5 4 2 -14zM10 -20l6 20 -9 -4 -5 4 -2 -14z', B) + C(0, -28, 18, T) + S('M-8 -28l6 6 11 -12', W, 4.5),
  grens: () => S('M-12 0h24M0 0v-5', D, 4) + C(0, -26, 20, B) + P('M-15 -38q8 -7 15 -7q4 6 -3 10t-2 8q-9 4 -13 -3zM4 -24q9 -4 14 2q-3 11 -11 15q-5 -8 -3 -17z', T),
  /* Gebeurtenissen */
  schip: () => PLAAT.boot(),
  douane: () => S('M0 0v-20', H, 5) + R(-25, -46, 50, 28, B, 6) + tekst(0, -28, 'DOUANE', 10.5) + [-20, -4, 12].map((x) => R(x, -8, 8, 5, K)).join(''),
  munten: () => C(-10, -15, 15, G) + tekst(-10, -9, '€', 18, D) + C(12, -29, 15, T) + tekst(12, -23, '$', 18),
  doos: () => R(-22, -30, 44, 30, KARTON, 2) + R(-4, -30, 8, 13, W) + P('M-22 -30l-7 -9h20l9 9zM22 -30l7 -9h-20l-9 9z', '#B9824A'),
  telefoon: () => R(-14, -48, 28, 48, D, 6) + R(-10.5, -43, 21, 36, W, 2) + [-6.500, 0, 6.5].map((x) => ster5(x, -31, 3.6, G)).join('') + S('M-6 -22h12M-6 -16h8', L, 2.4),
  fabriek: () => R(-26, -24, 52, 24, L, 1) + P('M-26 -24l13 -10v10l13 -10v10l13 -10v10z', D) + R(15, -46, 9, 24, K, 1) + C(20, -51, 4.5, W) + C(26, -55, 3.5, W) + R(-20, -16, 9, 9, G, 1) + R(-5, -16, 9, 9, G, 1) + R(10, -16, 9, 16, D, 1),
  laptop: () => R(-22, -38, 44, 30, D, 4) + R(-18, -34, 36, 22, W, 1) + R(-14, -30, 12, 14, K, 2) + R(2, -30, 12, 5, B, 2) + R(2, -22, 9, 5, G, 2) + R(-28, -8, 56, 7, L, 3.5),
};
/* Vier klanten. */
const MENS = [
  { huid: '#A06A45', haar: '#2B2B2F', kapsel: 'krullen', trui: B },
  { huid: '#F2C9A1', haar: '#B5532A', kapsel: 'bobline', trui: K },
  { huid: '#F6D7B8', haar: '#B9BDC9', kapsel: 'kort', bril: 'bril', trui: L },
  { huid: '#D99E73', haar: '#2B2B2F', hoofd: 'hoofddoek', stof: T, trui: G },
];
const LUCHT = ['#FFE3B8', '#9ED8F5', '#BFE3DC', '#D9D4F5'];
const plaatje = (p) => `<svg viewBox="-31 -56 62 62" aria-hidden="true">${PLAAT[p]()}</svg>`;
const kaartje = (d) => `<svg viewBox="-60 -58 120 72" aria-hidden="true"><rect x="-60" y="-58" width="120" height="72" fill="${LUCHT[Object.keys(DOELEN).indexOf(d)]}"/><rect x="-60" width="120" height="14" fill="#E9DFC9"/>${PLAAT[d]()}</svg>`;
/* Eén tafereel: iemand links, het onderwerp rechts. wie = nummer van een klant, of null voor jezelf. */
function tafereel(ding, zin, wie, stand = 'blij', extra = '') {
  const x = 98, mens = wie === null ? mijnFiguur(x, { arm: 'op', stand }) : figuur(x, { ...MENS[wie], arm: 'op', stand });
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="${zin}"><rect width="400" height="210" fill="${LUCHT[1]}"/><rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/>${extra}<g transform="translate(292 190) scale(2.3)">${PLAAT[ding]()}</g>${mens}${ballon(Math.max(112, zin.length * 3.8 + 22), 52, zin)}</svg>`;
}

/* Wereldkaart: grove vormen in lengte- en breedtegraden, zonder grenzen. */
const px = ([l, b]) => [((l + 128) * 1.42).toFixed(1), ((71 - b) * 1.72).toFixed(1)];
const AARDE = [
  [-125, 49, -124, 40, -117, 32, -110, 23, -105, 20, -95, 16, -88, 14, -83, 9, -78, 8, -82, 11, -83, 15, -88, 16, -87, 21, -91, 19, -97, 22, -97, 28, -90, 30, -84, 30, -81, 25, -80, 31, -75, 36, -70, 42, -60, 46, -56, 52, -65, 60, -78, 62, -79, 53, -94, 59, -90, 68, -110, 70, -128, 70, -128, 53],
  [-78, 8, -72, 12, -60, 9, -50, 1, -35, -6, -39, -15, -48, -26, -57, -36, -64, -42, -72, -42, -73, -35, -70, -18, -81, -5],
  [-6, 35.5, 10, 37, 11, 33, 20, 31, 32, 31, 35, 27, 43, 12, 51, 12, 40, -4, 40, -15, 33, -26, 27, -34, 18, -34, 12, -17, 9, 1, 5, 5, -8, 4.5, -17, 14, -16, 22],
  [-9, 43, -9, 37, -2, 36.7, 0, 40, 4, 43, 9, 44, 12, 42, 16, 38, 18.500, 40, 13, 45, 19, 42, 22, 36.7, 24, 40.5, 28, 41, 27, 37, 36, 36.5, 35, 31, 35, 28, 43, 13, 52, 16, 59, 22, 56, 26, 50, 29, 57, 27, 66, 25, 72, 21, 77, 8, 80, 15, 89, 22, 94, 16, 98, 9, 103, 1.5, 101, 7, 101, 13, 105, 9, 109, 12, 106, 19, 110, 21, 121, 28, 122, 37, 126, 35, 129, 36, 128, 40, 135, 44, 141, 53, 152, 60, 152, 70, 105, 74, 70, 71, 45, 67, 40, 66, 28, 71, 14, 67, 5, 61, 7, 58, 11, 59, 13, 55.5, 17, 58, 18, 62, 24, 66, 22, 61, 30, 60, 24, 58, 21, 55, 14, 54, 10, 57.5, 8, 56, 8, 54, 4, 52, -1, 49.5, -4.5, 48.3, -1, 46, -1.5, 43.5],
  [-5, 50, 1, 51, 1.5, 53, -2, 56, -3, 58.5, -6, 57, -4, 54], [-10, 52, -6, 52, -6, 55, -9, 54.5], [-22, 64, -14, 64.5, -16, 66.5, -23, 66],
  [130, 32, 136, 34, 141, 36, 142, 41, 145, 43.5, 141, 45, 139, 38, 131, 34], [96, 5, 105, -6, 103, -2], [109, 1, 117, 6, 116, -3, 110, -3], [106, -6.5, 114, -8], [120, 18, 125, 8, 122, 12],
  [114, -22, 130, -12, 136, -12, 137, -16, 142, -11, 146, -19, 152, -26, 150, -37, 138, -35, 130, -32, 115, -34], [-52, 60, -44, 60, -25, 70, -30, 75, -55, 75], [44, -25, 47, -25, 50, -15, 45, -17],
].map((l) => 'M' + l.reduce((r, v, i) => (i % 2 ? r : [...r, px([v, l[i + 1]]).join(' ')]), []).join('L') + 'z').join('');
/* Een land waarmee je handelde, krijgt kleur. van = nu onderweg vanaf dat land. */
function wereldkaart(landen, van) {
  const pin = (l) => { const [x, y] = px(LANDEN[l].plek), thuis = l === 'NL', aan = landen.includes(l); return `<circle cx="${x}" cy="${y}" r="${thuis ? 5.5 : 4.6}" fill="${thuis ? K : aan ? G : W}" stroke="${D}" stroke-width="1.6"/>`; };
  let reis = '';
  if (van && van.land !== 'NL') {
    const a = px(LANDEN[van.land].plek), b = px(LANDEN.NL.plek), ver = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
    const lijn = `M${a.join(' ')}Q${((+a[0] + +b[0]) / 2).toFixed(1)} ${(Math.min(a[1], b[1]) - ver * 0.22).toFixed(1)} ${b.join(' ')}`, stil = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    reis = `<path d="${lijn}" fill="none" stroke="${D}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/><g${stil ? ` transform="translate(${b.join(' ')})"` : ''}><g transform="translate(0 7) scale(.42)">${PLAAT.doos()}</g>${stil ? '' : `<animateMotion dur="${van.vervoer === 'boot' ? 3.2 : 1.8}s" fill="freeze" path="${lijn}"/>`}</g>`;
  }
  const namen = landen.map((l) => LANDEN[l].naam).join(', ');
  return `<svg class="beeld" viewBox="0 0 400 190" role="img" aria-label="Wereldkaart. ${namen ? `Je handelde met ${namen}` : 'Je handelde nog niet met andere landen'}."><rect width="400" height="190" fill="#C9E4F7"/><path d="${AARDE}" fill="#8CCBB5" stroke="#8CCBB5" stroke-width="3" stroke-linejoin="round"/>${Object.keys(LANDEN).filter((l) => l !== 'NL').map(pin).join('')}${pin('NL')}${reis}</svg>`;
}
