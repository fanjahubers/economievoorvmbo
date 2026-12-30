/* Mijn klassenfeest: tekeningen in de vaste tekenstijl. Elk plaatje staat op (0, 0), ongeveer 50 breed en 48 hoog. */
const R = (x, y, b, h, k, r = 0) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${k}"/>`;
const C = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
const P = (d, k) => `<path d="${d}" fill="${k}"/>`;
const S = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const snoet = (x, y, m = 1) => C(x - 5 * m, y, 1.9 * m, D) + C(x + 5 * m, y, 1.9 * m, D) + S(`M${x - 3.5 * m} ${y + 5 * m}q${3.5 * m} ${3.5 * m} ${7 * m} 0`, D, 1.9 * m);
const vlag = (x, y, k, m = 1) => P(`M${x} ${y}h${12 * m}l${-6 * m} ${13 * m}z`, k);
const PLAAT = {
  cakejes: () => [[-15, 0, K], [15, 0, B], [0, -18, G]].map(([x, y, k]) => P(`M${x - 10} ${y - 13}h20l-3 11h-14z`, H) + P(`M${x - 13} ${y - 12}a13 11 0 0 1 26 0z`, k) + C(x, y - 23, 2.6, W)).join('') + R(-30, -3, 60, 4, L, 2),
  tosti: () => R(-29, -4, 58, 5, B, 2.5) + P('M-27 -5l21 -34 21 34z', '#E0A02E') + P('M-13 -5l21 -34 21 34z', G) + S('M3 -14l10 -11M11 -9l9 -9', H, 3),
  pizza: () => C(0, -24, 24, '#D9893B') + C(0, -24, 19.5, G) + [[-8, -33], [8, -31], [0, -20], [-10, -17], [10, -14]].map(([x, y]) => C(x, y, 4.3, K)).join('') + S('M-1 -30l3 -4M-13 -25h4M11 -23l3 2', T, 2.6),
  water: () => P('M-17 -44h30l-3 44h-24z', '#CFE6FF') + P('M-16 -32h28l-2.300 32h-23.500z', B) + S('M12 -36q14 2 12 14t-14 9', '#CFE6FF', 4.5) + C(-7, -20, 6, G) + C(4, -10, 5, K),
  sap: () => R(-15, -38, 30, 38, K, 3) + P('M-15 -36l5 -8h20l5 8z', G) + S('M5 -42l3 -11 8 -2', W, 3.4) + S('M5 -42l3 -11 8 -2', B, 2.4) + snoet(0, -20, 1.1),
  smoothie: () => S('M5 -36l6 -18', D, 3.4) + P('M-15 -40h30l-5 40h-20z', K) + P('M-15 -40h30l-1.400 10h-27.200z', '#FFB3A2') + C(-13, -40, 7, G),
  papier: () => S('M-28 -42q28 16 56 0', D, 2) + vlag(-25, -39, K) + vlag(-12, -35.500, G) + vlag(1, -35.500, T) + vlag(14, -39, B) + R(-16, -9, 32, 3, L, 1.5) + R(-13, -5, 26, 3, G, 1.5) + R(-16, -1, 32, 3, K, 1.5),
  ballonnen: () => S('M-13 -20q8 12 12 20M13 -22q-8 14 -12 22M0 -28v28', D, 1.6) + `<ellipse cx="-15" cy="-31" rx="11" ry="13" fill="${K}"/><ellipse cx="15" cy="-32" rx="11" ry="13" fill="${B}"/><ellipse cx="0" cy="-41" rx="11.500" ry="13.500" fill="${G}"/>` + snoet(0, -42, 0.9),
  lampen: () => P('M-17 -38l-13 38h24zM17 -38l-11 38h24z', '#FFE79A') + R(-28, -50, 56, 5, D, 2.5) + R(-24, -47, 14, 13, K, 5) + R(10, -47, 14, 13, B, 5),
  lijst: () => S('M-14 0l5 -9M14 0l-5 -9', D, 4) + R(-28, -46, 56, 38, D, 4) + R(-24, -42, 48, 30, W, 2) + S('M-5 -20v-15l12 -3v15', T, 3.2) + C(-9, -20, 4.300, T) + C(3, -23, 4.300, T),
  box: () => R(-17, -50, 34, 50, D, 6) + C(0, -36, 6.500, L) + C(0, -16, 12, K) + C(0, -16, 5, D),
  dj: () => R(-17, -30, 34, 20, K, 10) + C(0, -40, 13, '#7A4E36') + P('M-13 -41a13 13 0 0 1 26 -1q-6 -7 -13 -7t-13 8z', '#2B2B2F') + snoet(0, -39, 0.8) + S('M-14 -39a14 14 0 0 1 28 0', G, 3.2) + R(-17, -42, 6, 10, G, 3) + R(11, -42, 6, 10, G, 3) + R(-30, -19, 60, 19, D, 3) + C(-14, -10, 6, B) + C(14, -10, 6, T) + C(-14, -10, 1.800, W) + C(14, -10, 1.800, W),
  quiz: () => `<g transform="rotate(-6 0 -24)">${R(-18, -46, 36, 44, W, 3)}${R(-18, -46, 36, 9, L, 3)}</g>` + S('M-7 -27q0 -7 7 -7t7 6q0 5 -7 8v3', K, 4.200) + C(0, -8, 2.700, K),
  karaoke: () => R(-28, -48, 34, 26, D, 3) + R(-25, -45, 28, 20, B, 2) + S('M-20 -38h18M-20 -32h12', W, 2.600) + S('M-11 -22v20M-19 -1h16', D, 3) + S('M17 0v-26M9 0h16', D, 3) + C(17, -33, 7.500, K) + R(13.500, -28, 7, 9, L, 2),
  foto: () => S('M0 -22l-13 22M0 -22l13 22M0 -22v18', D, 3.200) + R(-23, -46, 46, 28, T, 5) + R(-9, -51, 18, 8, T, 3) + C(0, -32, 10.500, W) + C(0, -32, 6.500, D) + C(16, -40, 2.700, G),
};
const plaatje = (p) => `<svg viewBox="-32 -56 64 62" aria-hidden="true">${PLAAT[p]()}</svg>`;
const MUUR = { disco: '#D9D4F5', film: '#FFD8CE', spel: '#BFE3DC', zomer: '#9ED8F5' };
const FEESTPLAAT = { disco: 'lampen', film: 'pizza', spel: 'foto', zomer: 'smoothie' };
const feestkaart = (f) => `<svg viewBox="0 0 160 76" aria-hidden="true">${R(0, 0, 160, 76, MUUR[f])}${R(0, 68, 160, 8, '#E9DFC9')}<path d="M0 68h160" stroke="${D}" stroke-width="1.6"/><g transform="translate(80 68) scale(1.1)">${PLAAT[FEESTPLAAT[f]]()}</g></svg>`;
/* Versiering hangt boven in de zaal. */
const BOVEN = {
  papier: () => S('M0 5q100 22 200 0q100 22 200 0', D, 2) + [...Array(18)].map((_, i) => { const x = 14 + i * 22, u = (x % 200) / 200; return vlag(x - 6, 5 + 44 * u * (1 - u), [K, G, T, B][i % 4]); }).join(''),
  ballonnen: () => [[16, 18, K], [38, 12, G], [28, 36, B], [384, 18, T], [362, 12, K], [373, 36, G]].map(([x, y, k]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="14" fill="${k}"/>` + P(`M${x - 3} ${y + 17}h6l-3 -5z`, k)).join(''),
  lampen: () => [[60, K], [150, B], [250, G], [340, T]].map(([x, k]) => `<path d="M${x} 10l-34 180h68z" fill="#FFF3C4" opacity=".55"/>` + R(x - 9, 5, 18, 14, k, 5)).join('') + R(0, 0, 400, 6, D),
};
/* De zaal wordt voller bij elk onderdeel dat je kiest. */
function zaal(s, zin, { stand = 'blij', arm = 'neer' } = {}) {
  const g = s.gekozen, zet = (id, x, y, m = 1) => id ? `<g transform="translate(${x} ${y}) scale(${m})">${PLAAT[id]()}</g>` : '';
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="De zaal. ${zin}"><rect width="400" height="210" fill="${MUUR[s.feest]}"/>${g.versiering ? BOVEN[g.versiering]() : ''}<rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/>
    ${R(12, 146, 116, 8, H, 3)}${R(20, 154, 7, 36, H)}${R(113, 154, 7, 36, H)}${zet(g.eten, 44, 146, 0.95)}${zet(g.drinken, 98, 146, 0.95)}${zet(g.activiteit, 290, 190, 1.2)}${zet(g.muziek, 358, 190, 1.2)}
    ${mijnFiguur(162, { arm, stand })}${figuur(226, { huid: '#A06A45', haar: '#2B2B2F', kapsel: 'krullen', trui: G, arm, stand })}${ballon(190, 54, zin)}</svg>`;
}
