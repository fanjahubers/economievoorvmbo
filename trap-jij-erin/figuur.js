/* Kopie uit Mijn-toekomst/tekening.js: het figuurtje, gezichten en tekstballonnen. */
const D = '#1E1A4A', G = '#FFD23F', K = '#FF6F4E', T = '#13A899', B = '#6C8CFF', L = '#8E86D6', W = '#fff', H = '#7A3E1D';
function gezicht(x, y, stand = 'blij') {
  const mond = { blij: `M${x - 5} ${y + 7}q5 5 10 0`, neutraal: `M${x - 4} ${y + 9}h8`, sip: `M${x - 4.5} ${y + 10}q4.5 -4 9 0` }[stand];
  const w = stand === 'sip' ? [`M${x - 11} ${y - 6}l7 -2.5M${x + 4} ${y - 8.5}l7 2.5`] : [`M${x - 11} ${y - 8}h7M${x + 4} ${y - 8}h7`];
  return `<circle cx="${x - 6.5}" cy="${y}" r="2.5" fill="${D}"/><circle cx="${x + 6.5}" cy="${y}" r="2.5" fill="${D}"/><path d="${w}" stroke="${D}" stroke-width="2.8" stroke-linecap="round"/><path d="${mond}" fill="none" stroke="${D}" stroke-width="2.5" stroke-linecap="round"/>`;
}
/* Kapsels: 'achter' komt achter het lijf, 'voor' over het hoofd. */
const pony = (x, k, c) => `<path d="M${x - 22} ${k - 2}a22 22 0 0 1 44 -1q-10 -11 -22 -10t-22 11z" fill="${c}"/>`;
const KAPSEL = {
  kort: (x, k, c) => ({ voor: pony(x, k, c) }),
  lang: (x, k, c) => ({ achter: `<path d="M${x - 26} ${k}a26 26 0 0 1 52 0v32q0 8 -8 8h-36q-8 0 -8 -8z" fill="${c}"/>`, voor: pony(x, k, c) }),
  bobline: (x, k, c) => ({ achter: `<path d="M${x - 26} ${k}a26 26 0 0 1 52 0v15q0 7 -7 7h-38q-7 0 -7 -7z" fill="${c}"/>`, voor: pony(x, k, c) }),
  krullen: (x, k, c, hoed) => ({ achter: [[-21, 2], [21, 2]].map(([a, b]) => `<circle cx="${x + a}" cy="${k + b}" r="8" fill="${c}"/>`).join(''), voor: pony(x, k, c) + [[-20, -7], [-14, -15], [-5, -20], [5, -20], [14, -15], [20, -7]].filter(([, b]) => !hoed || b > -10).map(([a, b]) => `<circle cx="${x + a}" cy="${k + b}" r="8" fill="${c}"/>`).join('') }),
  staart: (x, k, c) => ({ achter: `<path d="M${x - 18} ${k - 12}q-20 6 -15 36" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`, voor: pony(x, k, c) }),
};
/* Accessoires: iets op je hoofd en/of een bril. Ze passen bij elk kapsel. */
const HOOFD = {
  pet: (x, k, stof) => `<path d="M${x - 24} ${k - 11}a24 17 0 0 1 48 0z" fill="${stof}"/><rect x="${x + 2}" y="${k - 17}" width="32" height="6" rx="3" fill="${stof === D ? G : D}"/>`,
  muts: (x, k, stof) => `<path d="M${x - 24} ${k - 12}a24 17 0 0 1 48 0z" fill="${stof}"/><rect x="${x - 26}" y="${k - 18}" width="52" height="9" rx="4.5" fill="${G}"/>`,
  hoofddoek: (x, k, stof, huid) => `<path d="M${x - 25} ${k}a25 25 0 0 1 50 0q0 14 -3 24q-6 14 -22 14t-22 -14q-3 -10 -3 -24z" fill="${stof}"/><ellipse cx="${x + 2}" cy="${k + 3}" rx="17.5" ry="18.5" fill="${huid}"/>`,
};
const BRIL = {
  bril: (x, y) => `<g fill="#fff" fill-opacity=".45" stroke="${D}" stroke-width="1.8"><circle cx="${x - 6.8}" cy="${y}" r="5.6"/><circle cx="${x + 6.8}" cy="${y}" r="5.6"/></g>`,
  zonnebril: (x, y) => `<path d="M${x - 14} ${y - 4}h28v3q0 6 -6 6h-2q-5 0 -6 -6q-1 6 -6 6h-2q-6 0 -6 -6z" fill="${D}"/><path d="M${x - 10} ${y + 1.5}l3 -3M${x + 4} ${y + 1.5}l3 -3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
};
/* Een figuur dat op de grondlijn (y = 190) staat. arm: 'neer' of 'op'. */
function figuur(x, { trui = T, huid = '#D99E73', haar = '#2B2B2F', stand = 'blij', arm = 'neer', tas = false, lang = 0, kapsel = 'kort', hoofd = '', bril = '', stof = T } = {}) {
  const k = 86 - lang, lijf = k + 21, h = hoofd === 'hoofddoek' ? { voor: '' } : KAPSEL[kapsel](x, k, haar, !!hoofd);
  const bakkebaard = hoofd && hoofd !== 'hoofddoek' ? `<path d="M${x - 21} ${k - 10}V${k + 1}M${x + 21} ${k - 10}V${k + 1}" stroke="${haar}" stroke-width="6" stroke-linecap="round"/>` : '';
  return `${h.achter || ''}${tas ? `<rect x="${x - 27}" y="${lijf + 4}" width="18" height="34" rx="8" fill="${trui === K ? G : K}"/>` : ''}
    <path d="M${x - 8} ${lijf + 44}V187M${x + 8} ${lijf + 44}V187" stroke="#2B3A6B" stroke-width="11" stroke-linecap="round"/>
    <rect x="${x - 18}" y="${lijf}" width="36" height="${54}" rx="16" fill="${trui}"/>
    <path d="${arm === 'op' ? `M${x + 14} ${lijf + 14}L${x + 34} ${lijf - 6}` : `M${x + 14} ${lijf + 14}L${x + 27} ${lijf + 34}`}M${x - 14} ${lijf + 14}L${x - 25} ${lijf + 34}" stroke="${huid}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="${x}" cy="${k}" r="22" fill="${huid}"/>${h.voor}${bakkebaard}${hoofd ? HOOFD[hoofd](x, k, stof, huid) : ''}${bril === 'bril' ? BRIL.bril(x + 2, k + 2) : ''}${gezicht(x + 2, k + 2, stand)}${bril === 'zonnebril' ? BRIL.zonnebril(x + 2, k + 2) : ''}`;
}
function ballon(x, y, tekst) {
  const b = tekst.length * 7.6 + 24;
  return `<rect x="${x - b / 2}" y="${y - 28}" width="${b}" height="28" rx="14" fill="#fff"/><path d="M${x - 14} ${y - 2}h12l-10 10z" fill="#fff"/><text x="${x}" y="${y - 9}" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="13.5" fill="${D}">${tekst}</text>`;
}
const tekst = (x, y, t, m = 13, c = W) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="${m}" fill="${c}">${t}</text>`;
const KEUS = { huid: ['#F6D7B8', '#F2C9A1', '#D99E73', '#A06A45', '#7A4E36'], haar: ['#2B2B2F', '#4F2D1B', H, '#B5532A', '#E0A02E'], doek: [T, K, B, L, D], trui: [T, K, B, L, D], kapsel: Object.keys(KAPSEL), hoofd: Object.keys(HOOFD), bril: Object.keys(BRIL) };
let ik = { naam: '', huid: KEUS.huid[2], haar: KEUS.haar[0], doek: T, kapsel: 'kort', hoofd: '', bril: '', trui: null };
const mijnFiguur = (x, meer, w = ik) => figuur(x, { trui: w.trui || T, ...meer, huid: w.huid, haar: w.haar, stof: w.doek, kapsel: w.kapsel, hoofd: w.hoofd, bril: w.bril });
