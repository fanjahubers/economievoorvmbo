/* Mijn gemeente: tekeningen in de vaste tekenstijl. Elk plaatje staat op (0, 0), ongeveer 48 breed en 48 hoog. */
const R = (x, y, b, h, k, r = 0) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${k}"/>`;
const C = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
const P = (d, k) => `<path d="${d}" fill="${k}"/>`;
const S = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const boom = (x, h = 0) => S(`M${x} 0v${-16 - h}`, H, 5) + C(x, -26 - h, 12, T);
const bord = (kleur, t, m = 17) => S('M0 0v-20', H, 5) + R(-22, -46, 44, 28, kleur, 6) + tekst(0, -26, t, m, kleur === G ? D : W);
const PLAAT = {
  zwembad: () => R(-24, -34, 48, 34, W, 4) + R(-24, -38, 48, 9, B, 4) + S('M-17 -19q4 -4 8 0t8 0t8 0t8 0M-17 -10q4 -4 8 0t8 0t8 0t8 0', B, 3.5),
  sportveld: () => R(-25, -9, 50, 9, T, 4) + S('M-19 -9v-26h38v26', W, 4) + C(7, -14, 6, D) + C(7, -14, 2.4, W),
  skatebaan: () => P('M-25 0v-26q3 20 20 22h10q17 -2 20 -22v26z', L) + R(-9, -14, 20, 4, K, 2) + C(-4, -8, 2.6, D) + C(6, -8, 2.6, D),
  beweegtuin: () => S('M-20 0v-36h22v36', K, 4) + S('M-9 -36v12', D, 3) + S('M-13 -24h8', D, 3) + S('M12 0v-14M6 -14h14', T, 4) + C(20, -20, 4, G),
  sportpas: () => R(-23, -34, 46, 30, K, 6) + C(-10, -19, 8, W) + S('M4 -23h12M4 -15h8', W, 3.5),
  bomen: () => boom(-13) + boom(13, 6) + S('M-9 -7h18M-6 -7v7M6 -7v7', H, 3.5),
  park: () => P('M-26 0q4 -12 26 -12t26 12z', T) + boom(-15, 4) + boom(15) + P('M-7 0q7 -9 14 0z', B),
  zon: () => R(-20, -22, 40, 22, G, 2) + P('M-25 -22l8 -18h34l8 18z', D) + S('M-13 -25l4 -11M0 -25v-11M13 -25l-4 -11', B, 3),
  fietspad: () => R(-26, -6, 52, 6, K, 2) + S('M-13 -14l7 -13h13l6 13M-6 -27l7 13l6 -13M7 -27l-2 -6h6', D, 3) + `<circle cx="-13" cy="-14" r="8" fill="none" stroke="${D}" stroke-width="3"/><circle cx="13" cy="-14" r="8" fill="none" stroke="${D}" stroke-width="3"/>`,
  laadpaal: () => R(-20, -42, 22, 42, T, 5) + P('M-8 -37l-7 14h6l-2 11l8 -15h-6z', G) + S('M2 -30q14 0 12 14v8', D, 3.5) + R(10, -10, 9, 10, D, 2),
  licht: () => S('M-10 0v-42h20', D, 4.5) + P('M3 -42h16l-4 9h-8z', D) + P('M5 -33h12l9 33h-30z', '#FFE58A'),
  toezicht: () => figuurtje({ trui: D, huid: '#A06A45', haar: '#2B2B2F', hoofd: 'pet', stof: B }),
  zebra: () => R(-26, -8, 52, 8, D, 1) + [-22, -10, 2, 14].map((x) => R(x, -8, 7, 8, W)).join('') + S('M18 -8v-20', H, 4) + `<path d="M18 -48l12 20h-24z" fill="${B}"/>` + C(18, -36, 2.6, W),
  jongeren: () => R(-25, -30, 50, 30, L, 4) + P('M-28 -30l28 -16 28 16z', K) + R(-6, -18, 13, 18, D, 2) + R(-20, -22, 9, 9, G, 2) + R(12, -22, 9, 9, G, 2),
  ozb: () => R(-17, -22, 34, 22, G, 2) + P('M-23 -21l23 -20 23 20z', K) + S('M0 -18v11M-5 -11l5 5 5 -5', D, 3.5),
  afval: () => R(-14, -34, 28, 34, T, 4) + R(-18, -40, 36, 8, D, 3) + C(-7, 0, 4, D) + C(7, 0, 4, D) + S('M0 -27v13M-5 -19l5 5 5 -5', W, 3.5),
  parkeren: () => S('M0 0v-20', H, 5) + R(-15, -48, 30, 30, B, 6) + tekst(0, -25, 'P', 24),
  bieb: () => R(-22, -12, 44, 12, K, 3) + R(-18, -23, 38, 11, T, 3) + R(-21, -34, 40, 11, B, 3) + S('M-14 -6h20M-10 -17.5h16M-13 -28.5h18', W, 2.5),
  plein: () => S('M-19 0v-28M19 0v-28', H, 4) + [0, 1, 2, 3].map((i) => P(`M${-24 + i * 12} -38h12v11a6 6 0 0 1 -12 0z`, i % 2 ? W : K)).join('') + R(-24, -42, 48, 6, D, 3) + R(-22, -14, 44, 14, G, 3),
  bus: () => R(-26, -34, 52, 28, K, 7) + R(-21, -29, 11, 10, W, 2) + R(-7, -29, 11, 10, W, 2) + R(8, -29, 13, 10, W, 2) + C(-14, -5, 5.5, D) + C(14, -5, 5.5, D),
  school: () => R(-25, -28, 50, 28, K, 2) + P('M-13 -28l13 -14 13 14z', D) + R(-5, -14, 10, 14, D, 2) + R(-20, -21, 9, 9, W, 1) + R(11, -21, 9, 9, W, 1),
  /* Alleen bij gebeurtenissen */
  gemeentehuis: () => R(-26, -28, 52, 28, W, 1) + P('M-29 -28l29 -17 29 17z', D) + [-20, -9, 4, 15].map((x) => R(x, -26, 5, 26, L, 1)).join('') + S('M0 -45v-12', D, 2) + P('M1 -57h12l-3 4 3 4h-12z', K),
  brief: () => S('M-15 0v-14M15 0v-14', H, 5) + R(-24, -17, 48, 5, H, 2) + R(-17, -40, 34, 23, W, 3) + S('M-16 -39l16 13 16 -13', D, 2.4) + C(11, -22, 4.5, K),
  storm: () => S('M-24 -5h30', H, 7) + C(14, -9, 13, T) + C(4, -13, 8, T) + S('M-24 -34h26q6 0 5 -5M-16 -25h34', W, 3.5),
  fabriek: () => R(-26, -24, 52, 24, L, 1) + P('M-26 -24l13 -10v10l13 -10v10l13 -10v10z', D) + R(15, -46, 9, 24, K, 1) + C(20, -51, 4.5, W) + C(26, -55, 3.5, W) + R(-20, -16, 9, 9, G, 1) + R(-5, -16, 9, 9, G, 1) + R(10, -16, 9, 16, D, 1),
};
/* Een mens in het klein, met de voeten op (0, 0). */
const figuurtje = (o) => `<g transform="scale(.36) translate(0 -190)">${figuur(0, o)}</g>`;
const plaatje = (p) => `<svg viewBox="-30 -56 60 60" aria-hidden="true">${PLAAT[p]()}</svg>`;

/* De vier inwoners: scholier, ouder, oudere, winkelier. */
const MENS = [
  { huid: '#A06A45', haar: '#2B2B2F', kapsel: 'krullen', trui: B },
  { huid: '#F2C9A1', haar: '#B5532A', kapsel: 'bobline', trui: K },
  { huid: '#F6D7B8', haar: '#B9BDC9', kapsel: 'kort', bril: 'bril', trui: L },
  { huid: '#D99E73', haar: '#2B2B2F', hoofd: 'hoofddoek', stof: T, trui: G },
];
const humeur = (n) => n >= 62 ? 'blij' : n >= 50 ? 'neutraal' : 'sip';
function mensen(m, erbij) {
  const naam = { blij: 'blij', neutraal: 'neutraal', sip: 'niet blij' };
  return `<div class="mensen"><svg viewBox="0 52 400 82" role="img" aria-label="${INWONERS.map((n, i) => `${n}: ${naam[humeur(m[i])]}`).join(', ')}">${MENS.map((o, i) => figuur(50 + i * 100, { ...o, stand: humeur(m[i]) })).join('')}</svg>
    <div>${INWONERS.map((n, i) => `<span>${n}${erbij ? `<b class="${erbij[i] > 0 ? 'goed' : erbij[i] < 0 ? 'fout' : ''}">${erbij[i] > 0 ? '+ ' : erbij[i] < 0 ? '− ' : ''}${Math.abs(erbij[i])}</b>` : ''}</span>`).join('')}</div></div>`;
}

/* Eén tafereel: iemand links, het onderwerp rechts. wie = nummer van een inwoner, of null voor jezelf. */
function tafereel(ding, zin, wie, naam = '') {
  const x = 98, wieIsHet = wie === null ? mijnFiguur(x, { arm: 'op' }) : figuur(x, { ...MENS[wie], arm: 'op', stand: 'blij' });
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="${naam || zin}"><rect width="400" height="210" fill="${LUCHT[0]}"/><rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/><g transform="translate(292 190) scale(2.3)">${PLAAT[ding]()}</g>${wieIsHet}${ballon(Math.max(112, zin.length * 3.8 + 22), 52, zin)}</svg>`;
}
const LUCHT = ['#9ED8F5', '#BFE3DC', '#FFE3B8', '#D9D4F5'];
const kaartje = (b) => `<svg viewBox="-60 -58 120 72" aria-hidden="true"><rect x="-60" y="-58" width="120" height="72" fill="${LUCHT[Object.keys(BELOFTES).indexOf(b)]}"/><rect x="-60" width="120" height="14" fill="#E9DFC9"/>${PLAAT[{ sport: 'sportveld', groen: 'park', veilig: 'zebra', goedkoop: 'ozb' }[b]]()}</svg>`;

/* Je gemeente: alles wat je hebt gebouwd komt erbij te staan. Achterste rij kleiner, op de heuvel. */
const PLEK = [[92, 190], [152, 190], [250, 190], [310, 190], [36, 190], [366, 190], [120, 126], [282, 126], [70, 126], [332, 126], [24, 126], [378, 126]];
function gemeente(s) {
  const huis = (x, k, d) => `<g transform="translate(${x} 126) scale(.8)">${R(-14, -20, 28, 20, k, 1) + P('M-19 -19l19 -17 19 17z', d) + R(-4, -11, 8, 11, D, 1)}</g>`;
  const items = s.gebouwd.slice(0, PLEK.length).map((p, i) => ({ p, plek: PLEK[i] })), vrij = (i) => items.length <= i;
  const teken = ({ p, plek: [x, y] }) => `<g transform="translate(${x} ${y}) scale(${y > 150 ? 1.05 : 0.8})">${PLAAT[p]()}</g>`;
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="Je gemeente${s.gebouwd.length ? ` met ${s.gebouwd.map((p) => PLANNEN[p].naam.toLowerCase()).join(', ')}` : ''}"><rect width="400" height="210" fill="${LUCHT[0]}"/>${C(352, 36, 17, G)}
    <path d="M0 132q100 -14 200 -10t200 6v82h-400z" fill="#BFE3B4"/>${vrij(6) ? huis(120, G, K) : ''}${vrij(7) ? huis(282, W, B) : ''}${vrij(8) ? huis(70, W, L) : ''}${vrij(9) ? huis(332, G, D) : ''}
    ${items.filter((i) => i.plek[1] < 150).map(teken).join('')}<g transform="translate(200 146) scale(1.25)">${PLAAT.gemeentehuis()}</g>
    <rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/>${items.filter((i) => i.plek[1] > 150).map(teken).join('')}</svg>`;
}
