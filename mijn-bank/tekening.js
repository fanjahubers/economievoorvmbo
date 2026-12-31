/* Mijn bank: tekeningen in de vaste tekenstijl. Elk plaatje staat op (0, 0), ongeveer 48 breed en 48 hoog. */
const R = (x, y, b, h, k, r = 0) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${k}"/>`;
const C = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
const P = (d, k) => `<path d="${d}" fill="${k}"/>`;
const S = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const boom = (x, h = 0) => S(`M${x} 0v${-16 - h}`, H, 5) + C(x, -26 - h, 12, T);
const PLAAT = {
  zwembad: () => R(-24, -34, 48, 34, W, 4) + R(-24, -38, 48, 9, B, 4) + S('M-17 -19q4 -4 8 0t8 0t8 0t8 0M-17 -10q4 -4 8 0t8 0t8 0t8 0', B, 3.5),
  skatebaan: () => P('M-25 0v-26q3 20 20 22h10q17 -2 20 -22v26z', L) + R(-9, -14, 20, 4, K, 2) + C(-4, -8, 2.6, D) + C(6, -8, 2.6, D),
  bomen: () => boom(-13) + boom(13, 6) + S('M-9 -7h18M-6 -7v7M6 -7v7', H, 3.5),
  zon: () => R(-20, -22, 40, 22, G, 2) + P('M-25 -22l8 -18h34l8 18z', D) + S('M-13 -25l4 -11M0 -25v-11M13 -25l-4 -11', B, 3),
  laadpaal: () => R(-20, -42, 22, 42, T, 5) + P('M-8 -37l-7 14h6l-2 11l8 -15h-6z', G) + S('M2 -30q14 0 12 14v8', D, 3.5) + R(10, -10, 9, 10, D, 2),
  bus: () => R(-26, -34, 52, 28, K, 7) + R(-21, -29, 11, 10, W, 2) + R(-7, -29, 11, 10, W, 2) + R(8, -29, 13, 10, W, 2) + C(-14, -5, 5.5, D) + C(14, -5, 5.5, D),
  fabriek: () => R(-26, -24, 52, 24, L, 1) + P('M-26 -24l13 -10v10l13 -10v10l13 -10v10z', D) + R(15, -46, 9, 24, K, 1) + C(20, -51, 4.5, W) + C(26, -55, 3.5, W) + R(-20, -16, 9, 9, G, 1) + R(-5, -16, 9, 9, G, 1) + R(10, -16, 9, 16, D, 1),
  veld: () => R(-25, -9, 50, 9, T, 4) + S('M-19 -9v-26h38v26', W, 4) + C(7, -14, 6, D) + C(7, -14, 2.4, W),
  fiets: () => S('M-13 -8l7 -13h13l6 13M-6 -21l7 13l6 -13M7 -21l-2 -6h6', D, 3) + `<circle cx="-13" cy="-8" r="8" fill="none" stroke="${D}" stroke-width="3"/><circle cx="13" cy="-8" r="8" fill="none" stroke="${D}" stroke-width="3"/>`,
  kraam: () => S('M-19 0v-28M19 0v-28', H, 4) + [0, 1, 2, 3].map((i) => P(`M${-24 + i * 12} -38h12v11a6 6 0 0 1 -12 0z`, i % 2 ? W : K)).join('') + R(-24, -42, 48, 6, D, 3) + R(-22, -14, 44, 14, G, 3),
  boeken: () => R(-22, -12, 44, 12, K, 3) + R(-18, -23, 38, 11, T, 3) + R(-21, -34, 40, 11, B, 3) + S('M-14 -6h20M-10 -17.5h16M-13 -28.5h18', W, 2.5),
  dak: () => R(-17, -22, 34, 22, G, 2) + P('M-23 -21l23 -20 23 20z', K) + C(-9, -4, 3, B) + C(0, -9, 3, B) + C(8, -5, 3, B),
  bank: () => R(-27, -6, 54, 6, L, 1) + [-20, -7, 6, 19].map((x) => R(x - 3, -30, 7, 24, W, 1)).join('') + R(-26, -34, 52, 5, L, 1) + P('M-29 -34l29 -17 29 17z', D) + C(0, -40, 4.5, G),
  kluis: () => R(-22, -42, 44, 40, D, 6) + R(-17, -37, 34, 30, L, 4) + `<circle cx="0" cy="-22" r="8" fill="none" stroke="${W}" stroke-width="3.5"/>` + S('M0 -34v6M0 -16v6M-12 -22h4M8 -22h4', W, 3) + R(-18, -3, 8, 4, D, 1) + R(10, -3, 8, 4, D, 1),
  molen: () => P('M-5 0l3 -30h4l3 30z', W) + S('M0 -32v-17M0 -32l15 9M0 -32l-15 9', B, 4.5) + C(0, -32, 3.5, D),
  huis: () => R(-19, -24, 38, 24, W, 2) + P('M-25 -23l25 -20 25 20z', T) + R(-5, -14, 10, 14, D, 1) + R(-15, -18, 7, 7, G, 1) + R(9, -18, 7, 7, G, 1),
  gereedschap: () => R(-24, -22, 48, 22, K, 4) + S('M-9 -23v-8h18v8', D, 4) + R(-24, -14, 48, 4, D) + R(-4, -17, 8, 9, G, 2),
  muziek: () => S('M-10 -8v-32l22 -5v31', D, 4.5) + C(-15, -7, 7, K) + C(7, -13, 7, K) + S('M-10 -33l22 -5', D, 4.5),
  podium: () => R(-26, -8, 52, 8, D, 1) + P('M-26 -44h16q0 24 -14 34h-2z', K) + P('M26 -44h-16q0 24 14 34h2z', K) + R(-27, -48, 54, 6, D, 2) + P('M-3 -42h6l10 34h-26z', '#FFE58A'),
  judo: () => P('M-22 -36l12 -6h20l12 6v14h-10v22h-24v-22h-10z', W) + S('M-9 -42l9 14 9 -14', L, 3) + R(-12, -20, 24, 6, D, 1) + S('M0 -15l-5 9M1 -15l5 9', D, 4),
  oven: () => R(-22, -44, 44, 44, D, 5) + R(-16, -30, 32, 22, '#FFE58A', 3) + P('M-11 -12q0 -10 11 -10t11 10z', H) + C(-12, -37, 3, W) + C(-3, -37, 3, W) + C(6, -37, 3, K),
  schaar: () => S('M-12 -11l22 -31M12 -11l-22 -31', L, 5) + `<circle cx="-14" cy="-7" r="6" fill="none" stroke="${K}" stroke-width="4.5"/><circle cx="14" cy="-7" r="6" fill="none" stroke="${K}" stroke-width="4.5"/>`,
  bloem: () => S('M0 -14v-14M-9 -14l-3 -9M9 -14l3 -9', T, 3.5) + P('M-13 -16h26l-4 16h-18z', K) + [[0, -34, G], [-13, -27, L], [13, -27, W]].map(([x, y, c]) => C(x, y, 8, c) + C(x, y, 3, D)).join(''),
  blokken: () => R(-22, -20, 20, 20, B, 3) + R(2, -20, 20, 20, K, 3) + R(-10, -40, 20, 20, G, 3) + tekst(-12, -5, 'A', 13) + tekst(12, -5, 'B', 13) + tekst(0, -25, 'C', 13, D),
  computer: () => R(-24, -42, 48, 32, D, 4) + R(-20, -38, 40, 24, B, 2) + S('M-8 -31l-5 5 5 5M8 -31l5 5 -5 5', W, 3) + R(-28, -9, 56, 6, L, 3),
  ijs: () => P('M-11 -24h22l-11 24z', H) + C(-7, -28, 9, K) + C(7, -28, 9, W) + C(0, -39, 9, L),
  trui: () => P('M-26 -30l14 -12h24l14 12 -7 9 -7 -5v26h-24v-26l-7 5z', T) + `<path d="M-7 -42q7 8 14 0" fill="none" stroke="${D}" stroke-width="3.5"/>` + R(-12, -20, 24, 5, G),
  drone: () => S('M-19 -27h38M-19 -27v-6M19 -27v-6', D, 4) + S('M-28 -34h18M10 -34h18', L, 4) + R(-9, -30, 18, 11, K, 5) + C(0, -16, 4.5, D) + C(0, -16, 1.8, W),
  koffer: () => S('M-8 -33v-8h16v8', D, 4) + R(-24, -34, 48, 34, K, 6) + R(-14, -34, 5, 34, D) + R(9, -34, 5, 34, D),
  telefoon: () => R(-14, -48, 28, 48, D, 6) + R(-11, -42, 22, 34, W, 2) + R(-8, -38, 14, 8, K, 3) + R(-5, -26, 13, 8, B, 3) + C(0, -4, 1.8, W),
  weg: () => P('M-20 0h40l-11 -20h-18z', L) + R(-26, -36, 52, 12, W, 2) + [-24, -7, 10].map((x) => P(`M${x} -24l7 -12h8l-7 12z`, K)).join('') + S('M-19 -24v24M19 -24v24', D, 4),
  beker: () => S('M-13 -37q-12 0 -9 10q2 6 11 6M13 -37q12 0 9 10q-2 6 -11 6', G, 4) + P('M-14 -44h28q0 26 -14 28q-14 -2 -14 -28z', G) + R(-3, -18, 6, 10, G) + R(-12, -9, 24, 9, D, 2),
  krant: () => R(-23, -44, 46, 44, W, 3) + R(-18, -39, 36, 8, D, 1) + R(-18, -27, 16, 14, B, 1) + S('M3 -25h14M3 -19h14M3 -13h14M-17 -7h34', L, 2.6),
  brief: () => R(-25, -34, 50, 34, W, 4) + S('M-23 -31l23 18 23 -18', D, 3) + C(15, -9, 6, G),
  spaarpot: () => S('M-10 0v-8M10 0v-8', K, 7) + `<ellipse cx="0" cy="-20" rx="21" ry="15" fill="${K}"/>` + P('M-17 -29l-1 -11 11 5z', K) + R(-26, -23, 9, 9, K, 4) + R(-3, -37, 10, 4, D, 2) + C(-13, -23, 2, D) + C(2, -45, 5.5, G),
};
const plaatje = (p) => `<svg viewBox="-30 -56 60 60" aria-hidden="true">${PLAAT[p]()}</svg>`;

/* Het dorp: een spaarder, een ondernemer, een bezorger en iemand van een club. */
const MENS = [
  { huid: '#F6D7B8', haar: '#B9BDC9', kapsel: 'kort', bril: 'bril', trui: L },
  { huid: '#F2C9A1', haar: '#B5532A', kapsel: 'bobline', trui: K },
  { huid: '#A06A45', haar: '#2B2B2F', kapsel: 'krullen', trui: B },
  { huid: '#D99E73', haar: '#2B2B2F', hoofd: 'hoofddoek', stof: T, trui: G },
];
/* Eén tafereel: iemand links, het onderwerp rechts. wie = nummer uit MENS, of null voor jezelf. */
function tafereel(ding, zin, wie, naam = '', stand = 'blij') {
  const x = 98, wieIsHet = wie === null ? mijnFiguur(x, { arm: 'op' }) : figuur(x, { ...MENS[wie], arm: 'op', stand });
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="${naam || zin}"><rect width="400" height="210" fill="${LUCHT[0]}"/><rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/><g transform="translate(292 190) scale(2.3)">${PLAAT[ding]()}</g>${wieIsHet}${ballon(Math.max(112, zin.length * 3.8 + 22), 52, zin)}</svg>`;
}
const LUCHT = ['#9ED8F5', '#BFE3DC', '#FFE3B8', '#D9D4F5'];
const kaartje = (b) => `<svg viewBox="-60 -58 120 72" aria-hidden="true"><rect x="-60" y="-58" width="120" height="72" fill="${LUCHT[Object.keys(BELOFTES).indexOf(b)]}"/><rect x="-60" width="120" height="14" fill="#E9DFC9"/>${PLAAT[{ groen: 'zon', sport: 'veld', winkels: 'kraam', nieuw: 'drone' }[b]]()}</svg>`;

/* Het dorp: de bank in het midden, en alle klanten die een lening kregen komen erbij te staan. */
const PLEK = [[92, 190], [152, 190], [250, 190], [310, 190], [36, 190], [366, 190], [120, 126], [282, 126], [70, 126], [332, 126], [24, 126], [378, 126]];
function dorp(s) {
  const huis = (x, k, d) => `<g transform="translate(${x} 126) scale(.8)">${R(-14, -20, 28, 20, k, 1) + P('M-19 -19l19 -17 19 17z', d) + R(-4, -11, 8, 11, D, 1)}</g>`;
  const wie = s.gesteund.slice(-PLEK.length), vrij = (i) => wie.length <= i;
  const teken = (k, i) => { const [x, y] = PLEK[i]; return `<g transform="translate(${x} ${y}) scale(${y > 150 ? 1.05 : 0.8})">${PLAAT[KLANTEN[k].p]()}</g>`; };
  const lijst = wie.map((k, i) => ({ y: PLEK[i][1], t: teken(k, i) }));
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="Het dorp met jouw bank${wie.length ? ` en ${wie.map((k) => KLANTEN[k].naam.toLowerCase()).join(', ')}` : ''}"><rect width="400" height="210" fill="${LUCHT[0]}"/>${C(352, 36, 17, G)}
    <path d="M0 132q100 -14 200 -10t200 6v82h-400z" fill="#BFE3B4"/>${vrij(6) ? huis(120, G, K) : ''}${vrij(7) ? huis(282, W, B) : ''}${vrij(8) ? huis(70, W, L) : ''}${vrij(9) ? huis(332, G, D) : ''}
    ${lijst.filter((l) => l.y < 150).map((l) => l.t).join('')}<g transform="translate(200 148) scale(1.35)">${PLAAT.bank()}</g>
    <rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/>${lijst.filter((l) => l.y > 150).map((l) => l.t).join('')}</svg>`;
}
/* De dobbelsteen, zoals in Mijn kraam. */
const OGEN = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
const steen = (n) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#1E1A4A" stroke-width="5"/>${OGEN[n].map((p) => `<circle cx="${26 + (p - 1) % 3 * 24}" cy="${26 + Math.floor((p - 1) / 3) * 24}" r="9" fill="#1E1A4A"/>`).join('')}</svg>`;
