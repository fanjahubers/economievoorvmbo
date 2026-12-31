/* Mijn festival: tekeningen in de vaste tekenstijl. Elk plaatje staat op (0, 0), ongeveer 48 breed en 48 hoog. */
const R = (x, y, b, h, k, r = 0) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${k}"/>`;
const C = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
const P = (d, k) => `<path d="${d}" fill="${k}"/>`;
const S = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const boom = (x, h = 0) => S(`M${x} 0v${-16 - h}`, H, 5) + C(x, -26 - h, 12, T);
const zonnetje = (x, y, r) => C(x, y, r, G) + C(x - r * .3, y - 1, r * .1, D) + C(x + r * .3, y - 1, r * .1, D) + S(`M${x - r * .3} ${y + r * .3}q${r * .3} ${r * .3} ${r * .6} 0`, D, r * .13);
const PLAAT = {
  podium: () => R(-27, -8, 54, 8, D, 1) + R(-24, -42, 48, 34, L) + P('M-24 -42h11q0 22 -11 32z', K) + P('M24 -42h-11q0 22 11 32z', K) + R(-27, -47, 54, 6, D, 2) + S('M0 -9v-17', D, 3) + C(0, -28, 4, G),
  foodtruck: () => R(-27, -40, 54, 33, K, 6) + R(-20, -30, 28, 13, '#FFE58A', 2) + [0, 1, 2, 3].map((i) => P(`M${-22 + i * 8} -35h8v6a4 4 0 0 1 -8 0z`, i % 2 ? D : W)).join('') + R(13, -31, 9, 24, W, 2) + C(-15, -5, 6, D) + C(14, -5, 6, D),
  disco: () => S('M0 -52v12', D, 3) + C(0, -24, 18, L) + S('M-17 -24h34M-14 -34h28M-14 -14h28M0 -42v36M-9 -40q-6 16 0 32M9 -40q6 16 0 32', W, 2),
  controller: () => P('M-15 -36h30q14 2 14 24q0 12 -8 10q-6 -2 -9 -10h-24q-3 8 -9 10q-8 2 -8 -10q0 -22 14 -24z', B) + S('M-14 -28v10M-19 -23h10', W, 4) + C(10, -21, 3.2, G) + C(17, -27, 3.2, K),
  microfoon: () => R(-6, -30, 12, 26, D, 4) + C(0, -36, 13, L) + S('M-12 -36h24M-8 -44l16 16M8 -44l-16 16', W, 2),
  hek: () => S('M-25 0v-30M25 0v-30M-25 -30h50M-25 -7h50', D, 4) + [-15, -5, 5, 15].map((x) => S(`M${x} -30v23`, L, 3.5)).join('') + R(-14, -26, 28, 11, G, 2),
  brief: () => R(-25, -34, 50, 34, W, 4) + S('M-23 -31l23 18 23 -18', D, 3) + C(15, -9, 6, K),
  laptop: () => R(-22, -38, 44, 30, D, 4) + R(-18, -34, 36, 22, B, 2) + S('M-6 -28l12 10M6 -28l-12 10', W, 4) + R(-28, -8, 56, 6, L, 3),
  cheque: () => R(-28, -32, 56, 32, W, 3) + R(-28, -32, 56, 8, T, 3) + C(-15, -12, 7, G) + S('M-2 -15h22M-2 -8h15', L, 3),
  zonpaneel: () => S('M0 0v-14M-10 0h20', D, 4.5) + P('M-20 -42h40l7 28h-54z', B) + S('M-24 -28h48M-7 -42l-3 28M7 -42l3 28', W, 2.4),
  telefoon: () => R(-14, -48, 28, 48, D, 6) + R(-11, -42, 22, 34, K, 2) + P('M-5 -33l12 8 -12 8z', W) + C(0, -4, 1.8, W),
  stekker: () => S('M0 -13q0 11 -14 11h-13', D, 4) + R(-12, -34, 24, 22, K, 6) + S('M-6 -36v-10M6 -36v-10', D, 4.5),
  afvalberg: () => P('M-28 0q2 -20 14 -20q4 -16 16 -14q14 0 14 14q12 2 12 20z', L) + R(-19, -13, 9, 13, W, 1) + R(5, -22, 9, 12, K, 1) + P('M-8 -29l10 -3 3 10 -10 3z', G) + R(14, -10, 10, 10, T, 1),
  kraan: () => S('M-20 -28h18q10 0 10 11', L, 9) + S('M-8 -30v-10M-16 -42h16', D, 5) + P('M8 -13q-6 7 0 9q6 -2 0 -9z', B) + `<ellipse cx="4" cy="-1" rx="22" ry="4" fill="${B}"/>`,
  trein: () => R(-24, -42, 48, 36, G, 8) + R(-18, -36, 36, 15, B, 3) + C(-14, -13, 3.5, W) + C(14, -13, 3.5, W) + R(-20, -7, 40, 5, D, 2) + S('M-27 0h54', D, 3),
  zonnig: () => zonnetje(0, -27, 20),
  hesje: () => P('M-22 -38l12 -6q10 9 20 0l12 6 -5 14v24h-34v-24z', G) + R(-17, -16, 34, 5, W) + S('M0 -38v38', K, 3),
  tent: () => P('M-28 0l6 -24 22 -20 22 20 6 24z', T) + P('M-7 0q0 -20 7 -26q7 6 7 26z', D) + P('M-22 -24l22 -20 -6 44h-22z', '#2BBBA9'),
  bekers: () => P('M-22 -30h18l-3 30h-12z', K) + P('M4 -30h18l-3 30h-12z', B) + R(-23, -33, 20, 5, W, 2) + R(3, -33, 20, 5, W, 2),
  bus: () => R(-26, -34, 52, 28, K, 7) + R(-21, -29, 11, 10, W, 2) + R(-7, -29, 11, 10, W, 2) + R(8, -29, 13, 10, W, 2) + C(-14, -5, 5.5, D) + C(14, -5, 5.5, D),
  auto: () => P('M-25 -16q0 -5 6 -6l8 -11h18l9 11q9 1 9 7v9h-50z', B) + P('M-10 -23l5 -7h10l6 7z', W) + C(-13, -5, 6, D) + C(13, -5, 6, D),
  fiets: () => S('M-13 -8l7 -13h13l6 13M-6 -21l7 13l6 -13M7 -21l-2 -6h6', D, 3) + `<circle cx="-13" cy="-8" r="8" fill="none" stroke="${D}" stroke-width="3"/><circle cx="13" cy="-8" r="8" fill="none" stroke="${D}" stroke-width="3"/>`,
};
const plaatje = (p) => `<svg viewBox="-30 -56 60 60" aria-hidden="true">${PLAAT[p]()}</svg>`;

/* Mensen die je tegenkomt: een bezoeker, een ondernemer, een buur en iemand van de gemeente. */
const MENS = [
  { huid: '#A06A45', haar: '#2B2B2F', kapsel: 'krullen', trui: B },
  { huid: '#F2C9A1', haar: '#B5532A', kapsel: 'bobline', trui: K },
  { huid: '#F6D7B8', haar: '#B9BDC9', kapsel: 'kort', bril: 'bril', trui: L },
  { huid: '#D99E73', haar: '#2B2B2F', hoofd: 'hoofddoek', stof: T, trui: G },
];
const LUCHT = ['#9ED8F5', '#FFE3B8', '#D9D4F5', '#BFE3DC'];
/* Eén tafereel: iemand links, het onderwerp rechts. wie = nummer uit MENS, of null voor jezelf. */
function tafereel(ding, zin, wie, naam = '', stand = 'blij') {
  const x = 98, wieIsHet = wie === null ? mijnFiguur(x, { arm: 'op' }) : figuur(x, { ...MENS[wie], arm: 'op', stand });
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="${naam || zin}"><rect width="400" height="210" fill="${LUCHT[0]}"/><rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/><g transform="translate(292 190) scale(2.3)">${PLAAT[ding]()}</g>${wieIsHet}${ballon(Math.max(112, zin.length * 3.8 + 22), 52, zin)}</svg>`;
}
const SOORTPLAAT = { muziek: 'podium', eten: 'foodtruck', dans: 'disco', game: 'controller' };
const kaartje = (b) => `<svg viewBox="-60 -58 120 72" aria-hidden="true"><rect x="-60" y="-58" width="120" height="72" fill="${LUCHT[Object.keys(SOORTEN).indexOf(b)]}"/><rect x="-60" width="120" height="14" fill="#E9DFC9"/>${PLAAT[SOORTPLAAT[b]]()}</svg>`;

/* Het park: je ziet hoe het ervoor staat. Bomen en afval horen bij het park, de huizen bij de buurt. dag = met publiek en het weer van vandaag. */
function park(s, dag) {
  const nat = dag && s.nat, zet = (p, x, y, m) => `<g transform="translate(${x} ${y}) scale(${m})">${PLAAT[p]()}</g>`, los = (t, x, y, m) => `<g transform="translate(${x} ${y}) scale(${m})">${t}</g>`;
  const huis = (x, k, d) => los(R(-14, -22, 28, 22, k, 1) + P('M-19 -21l19 -17 19 17z', d) + R(-4, -11, 8, 11, D, 1) + (s.buurt >= 50 ? R(5, -18, 6, 6, G, 1) + R(-11, -18, 6, 6, G, 1) : ''), x, 112, .9);
  const bomen = s.park >= 70 ? [[24, 172, 1], [104, 128, .7], [296, 128, .7], [376, 172, 1]] : s.park >= 50 ? [[24, 172, 1], [376, 172, 1]] : [[376, 172, 1]];
  const mensen = dag ? [...Array(8 + s.ronde * 3)].map((_, i) => { const n = 8 + s.ronde * 3, x = 62 + i * 276 / (n - 1), y = 184 + (i % 2) * 5; return C(x, y - 13, 6.5, ['#D99E73', '#F2C9A1', '#7A4E36', '#F6D7B8'][i % 4]) + P(`M${x - 6.8} ${y - 14}a6.8 6.8 0 0 1 13.6 0z`, ['#2B2B2F', '#B5532A', '#2B2B2F', '#4F2D1B', '#E0A02E'][i % 5]) + R(x - 7, y - 6, 14, 17, [K, G, B, L, W][i % 5], 6); }).join('') : '';
  const rommel = s.park < 60 ? [[70, 200, K], [150, 203, W], [262, 201, G], [330, 204, L], ...(s.park < 50 ? [[40, 203, W], [110, 201, B], [205, 204, K], [295, 200, W]] : [])].map(([x, y, k], i) => `<rect x="${x}" y="${y - 6}" width="8" height="7" rx="1.5" fill="${k}" transform="rotate(${i % 2 ? 20 : -14} ${x} ${y})"/>`).join('') : '';
  const wagen = { auto: 'auto', fiets: 'fiets', bus: 'bus' }[s.plan.vervoer];
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="Het park${dag ? ` tijdens het festival, het is ${nat ? 'regen' : 'droog'}`.replace('het is regen', 'het regent') : ''}"><rect width="400" height="210" fill="${nat ? '#B9C4DA' : LUCHT[0]}"/>${nat ? '' : zonnetje(352, 34, 18)}
    <path d="M0 114q100 -12 200 -8t200 4v100h-400z" fill="${s.park < 50 ? '#D8D3A4' : '#BFE3B4'}"/>${huis(42, W, K)}${huis(80, G, L)}${huis(352, W, B)}
    ${bomen.map(([x, y, m]) => los(boom(0), x, y, m)).join('')}${zet(SOORTPLAAT[s.soort], 200, 160, 1.9)}${dag && s.plan.regen === 'tent' ? zet('tent', 296, 164, 1.1) : ''}${wagen ? zet(wagen, 104, 160, .85) : ''}
    ${mensen}<rect y="193" width="400" height="17" fill="#E9DFC9"/><path d="M0 193h400" stroke="${D}" stroke-width="2"/>${rommel}
    ${nat ? P('M286 50a16 16 0 0 1 4 -31a22 22 0 0 1 42 -2a17 17 0 0 1 14 33z', W) + S([...Array(16)].map((_, i) => `M${18 + i * 25} ${56 + (i * 37) % 60}l-4 12`).join(''), B, 3) : ''}</svg>`;
}
/* De dobbelsteen, zoals in Mijn kraam. */
const OGEN = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
const steen = (n) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#1E1A4A" stroke-width="5"/>${OGEN[n].map((p) => `<circle cx="${26 + (p - 1) % 3 * 24}" cy="${26 + Math.floor((p - 1) / 3) * 24}" r="9" fill="#1E1A4A"/>`).join('')}</svg>`;
