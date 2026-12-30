/* Trap jij erin?: tekeningen in de vaste tekenstijl. Elk plaatje staat op (0, 0), ongeveer 50 breed en 48 hoog. */
const R = (x, y, b, h, k, r = 0) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${k}"/>`;
const C = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`;
const P = (d, k) => `<path d="${d}" fill="${k}"/>`;
const S = (d, k, w = 4) => `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const PLAAT = {
  /* De drie antwoorden */
  e: () => C(0, -25, 21, T) + S('M-9 -25l7 7 12 -14', W, 5),
  t: () => R(-26, -11, 52, 8, D, 4) + R(-17, -44, 34, 36, D, 3) + R(-17, -19, 34, 7, K) + C(-6, -31, 2.6, W) + C(7, -31, 2.6, W) + S('M-4 -25q5 4 9 0', W, 2.2),
  o: () => P('M-4 -45q4 -6 8 0l22 38q3 6 -4 6h-44q-7 0 -4 -6z', K) + S('M0 -33v14', W, 5.5) + C(0, -9.5, 3.2, W),
  /* Taferelen */
  telefoon: () => R(-16, -52, 32, 52, D, 7) + R(-12, -46, 24, 38, W, 3) + R(-9, -42, 15, 8, B, 4) + R(-5, -31, 14, 8, G, 4) + R(-9, -20, 17, 8, K, 4) + C(0, -4, 1.8, W) + C(15, -50, 7, K) + tekst(15, -46.5, '3', 10),
  winkel: () => R(-28, -34, 56, 34, W, 1) + R(-22, -22, 22, 14, B, 2) + R(7, -24, 14, 24, D, 2) + R(-31, -46, 62, 7, D, 3) + [0, 1, 2, 3, 4].map((i) => P(`M${-30 + i * 12} -39h12v8a6 6 0 0 1 -12 0z`, i % 2 ? W : K)).join(''),
  kaartje: () => `<g transform="rotate(-8 0 -26)">${P('M-31 -42h62v11a6 6 0 0 0 0 12v11h-62v-11a6 6 0 0 0 0 -12z', G)}${S('M12 -38v26', D, 1.8)}${tekst(-9, -26, 'CONCERT', 10, D)}${tekst(-9, -14, '€ 60', 10, D)}${tekst(22, -20, '♪', 16, D)}</g>`,
  podium: () => R(-34, -9, 68, 9, D, 1) + P('M-22 -54l-12 45h24zM22 -54l12 45h-24z', '#FFE79A') + R(-30, -58, 60, 5, D, 2) + C(-22, -54, 4, K) + C(22, -54, 4, B) + S('M0 -9v-22', D, 2.6) + C(0, -34, 4.5, L),
  spaarpot: () => R(-13, -8, 6, 8, K, 2) + R(8, -8, 6, 8, K, 2) + `<ellipse cx="0" cy="-20" rx="22" ry="16" fill="${K}"/>` + P('M9 -35l9 -5v12z', K) + R(-7, -35, 12, 3, D, 1.5) + R(19, -24, 7, 10, K, 3) + C(13, -23, 1.9, D) + C(-2, -45, 7, G) + tekst(-2, -41.5, '€', 9.5, D),
};
/* Sam: altijd hetzelfde figuur. */
const SAM = { huid: '#A06A45', haar: '#2B2B2F', kapsel: 'krullen', trui: G };
const plaatje = (p) => `<svg viewBox="-31 -54 62 58" aria-hidden="true">${PLAAT[p]()}</svg>`;
const LUCHT = { telefoon: '#FFD8CE', winkel: '#9ED8F5', kaartje: '#FFE3B8', podium: '#BFE3DC', spaarpot: '#BFE3DC' };
/* Tafereel: Sam links, het onderwerp rechts. samen = jij staat ernaast. */
function tafereel(ding, zin, stand = 'blij', samen = false) {
  const x = samen ? 70 : 98;
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="${zin}"><rect width="400" height="210" fill="${LUCHT[ding]}"/><rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/><g transform="translate(300 190) scale(2.2)">${PLAAT[ding]()}</g>${samen ? mijnFiguur(158, { stand: 'blij' }) : ''}${figuur(x, { ...SAM, arm: samen ? 'neer' : 'op', stand })}${ballon(Math.max(x + 14, zin.length * 3.8 + 22), 52, zin)}</svg>`;
}
/* Smalle strook met alleen het hoofd van Sam, voor bij de uitleg. */
const samZegt = (zin, stand) => `<svg class="beeld" viewBox="0 0 400 92" role="img" aria-label="Sam zegt: ${zin}"><rect width="400" height="92" fill="${stand === 'blij' ? '#BFE3DC' : '#FFE3B8'}"/><g transform="translate(-34 -46)">${figuur(98, { ...SAM, stand })}</g>${(() => { const b = zin.length * 7.9 + 30; return `<rect x="112" y="24" width="${b}" height="36" rx="18" fill="#fff"/><path d="M118 36l-12 8 14 6z" fill="#fff"/><text x="${112 + b / 2}" y="47" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="14.5" fill="${D}">${zin}</text>`; })()}</svg>`;
