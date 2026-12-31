/* Tekeningen in de vaste tekenstijl: vlak, geen omlijning, stipogen, dikke wenkbrauwen, één grondlijn. */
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
/* Alles staat rechts, tussen x = 220 en 370, op y = 190. */
const DING = {
  hbo: () => DING.school('HBO'),
  school: (naam = 'MBO') => `<rect x="222" y="104" width="146" height="86" fill="${K}"/><path d="M262 104l33 -30 33 30z" fill="${D}"/><rect x="280" y="146" width="30" height="44" rx="4" fill="${D}"/>${[236, 330].map((x) => `<rect x="${x}" y="120" width="26" height="22" rx="3" fill="${W}"/><rect x="${x}" y="154" width="26" height="22" rx="3" fill="${W}"/>`).join('')}${tekst(295, 126, naam)}`,
  winkel: () => `<rect x="226" y="98" width="140" height="92" fill="${W}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${223 + i * 24.4} 92h24.4v20a12.2 12.2 0 0 1 -24.4 0z" fill="${i % 2 ? W : T}"/>`).join('')}<rect x="223" y="80" width="146" height="14" rx="4" fill="${D}"/><rect x="240" y="138" width="54" height="34" rx="4" fill="${B}"/><rect x="314" y="134" width="34" height="56" rx="4" fill="${D}"/>${tekst(296, 91, 'SUPERMARKT', 10)}`,
  spaarpot: () => `<path d="M266 172v16M326 172v16" stroke="${K}" stroke-width="13" stroke-linecap="round"/><ellipse cx="296" cy="146" rx="52" ry="36" fill="${K}"/><path d="M254 116l4 -20 20 12z" fill="${K}"/><rect x="286" y="108" width="24" height="5" rx="2.5" fill="${D}"/><circle cx="298" cy="86" r="13" fill="${G}"/>${tekst(298, 91, '€', 14, D)}${gezicht(268, 142)}`,
  brief: () => `<path d="M256 150v40M336 150v40" stroke="${H}" stroke-width="9" stroke-linecap="round"/><rect x="236" y="142" width="120" height="11" rx="5" fill="${H}"/><rect x="258" y="82" width="76" height="60" rx="5" fill="${W}"/><rect x="268" y="92" width="26" height="8" rx="4" fill="${K}"/><path d="M270 110h52M270 120h52M270 130h32" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`,
  laptop: () => `<path d="M256 152v38M336 152v38" stroke="${H}" stroke-width="9" stroke-linecap="round"/><rect x="236" y="144" width="120" height="11" rx="5" fill="${H}"/><rect x="258" y="88" width="76" height="50" rx="6" fill="${D}"/><rect x="264" y="94" width="64" height="38" rx="3" fill="${B}"/><rect x="248" y="137" width="96" height="8" rx="4" fill="${D}"/>${gezicht(296, 109, 'neutraal')}`,
  stembus: () => `<rect x="244" y="112" width="104" height="78" rx="8" fill="${B}"/><rect x="238" y="102" width="116" height="16" rx="6" fill="${D}"/><rect x="274" y="107" width="44" height="5" rx="2.5" fill="${W}"/><path d="M280 108V78h32v30z" fill="${W}"/><circle cx="296" cy="92" r="6" fill="${K}"/>${tekst(296, 162, 'STEM')}`,
  telefoon: () => `<rect x="262" y="74" width="68" height="116" rx="12" fill="${D}"/><rect x="269" y="84" width="54" height="94" rx="5" fill="${B}"/>${gezicht(296, 118)}<rect x="278" y="146" width="36" height="16" rx="8" fill="${G}"/>`,
  barst: () => `<rect x="262" y="74" width="68" height="116" rx="12" fill="${D}"/><rect x="269" y="84" width="54" height="94" rx="5" fill="${B}"/>${gezicht(296, 142, 'sip')}<path d="M309 84l-9 17 11 8 -13 13M300 101l-15 -3M311 109l12 3" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  wasmachine: () => `<rect x="246" y="90" width="100" height="100" rx="8" fill="${W}"/><rect x="246" y="90" width="100" height="22" rx="8" fill="${L}"/><circle cx="262" cy="101" r="5" fill="${G}"/><rect x="304" y="97" width="32" height="8" rx="4" fill="${D}"/><circle cx="296" cy="150" r="32" fill="${D}"/><circle cx="296" cy="150" r="24" fill="${B}"/>${gezicht(296, 146, 'sip')}<path d="M214 190q4 -10 18 -8h14v8zM346 190v-8h12q14 -2 18 8z" fill="${B}"/>`,
  pakket: () => `<rect x="236" y="132" width="76" height="58" rx="4" fill="#E0A02E"/><rect x="268" y="132" width="12" height="58" fill="${W}"/><rect x="256" y="90" width="58" height="42" rx="4" fill="#C98A25"/><rect x="280" y="90" width="10" height="42" fill="${W}"/><rect x="318" y="150" width="48" height="40" rx="4" fill="#C98A25"/><rect x="338" y="150" width="8" height="40" fill="${W}"/>`,
  halter: () => `<path d="M236 160h120" stroke="${L}" stroke-width="9" stroke-linecap="round"/><rect x="244" y="130" width="17" height="60" rx="7" fill="${D}"/><rect x="331" y="130" width="17" height="60" rx="7" fill="${D}"/><rect x="263" y="140" width="11" height="40" rx="5" fill="${K}"/><rect x="318" y="140" width="11" height="40" rx="5" fill="${K}"/>`,
  ziekenhuis: () => `<rect x="232" y="84" width="128" height="106" fill="${W}"/><rect x="226" y="76" width="140" height="12" rx="4" fill="${T}"/><path d="M296 98v32M280 114h32" stroke="${K}" stroke-width="11"/><rect x="280" y="150" width="32" height="40" rx="4" fill="${B}"/><rect x="244" y="144" width="22" height="20" rx="3" fill="${B}"/><rect x="326" y="144" width="22" height="20" rx="3" fill="${B}"/>`,
  bank: () => `<path d="M226 112l70 -36 70 36z" fill="${D}"/><rect x="236" y="116" width="120" height="66" fill="${W}"/>${[244, 274, 304, 334].map((x) => `<rect x="${x}" y="116" width="14" height="66" fill="${L}"/>`).join('')}<rect x="226" y="180" width="140" height="10" fill="${D}"/><circle cx="296" cy="98" r="10" fill="${G}"/>${tekst(296, 102.5, '€', 12, D)}`,
  huis: () => `<rect x="244" y="122" width="104" height="68" fill="${G}"/><path d="M230 124l66 -52 66 52z" fill="${K}"/><rect x="256" y="142" width="28" height="48" rx="4" fill="${D}"/><circle cx="278" cy="168" r="2.5" fill="${G}"/><rect x="302" y="138" width="32" height="28" rx="3" fill="${W}"/><path d="M318 138v28M302 152h32" stroke="${B}" stroke-width="3.5"/>`,
  sleutel: () => `<rect x="252" y="76" width="88" height="114" rx="5" fill="${H}"/><rect x="262" y="86" width="68" height="104" rx="3" fill="${T}"/><circle cx="320" cy="140" r="5" fill="${G}"/><circle cx="284" cy="116" r="11" fill="none" stroke="${G}" stroke-width="6"/><path d="M284 127v34M284 150h11M284 160h9" stroke="${G}" stroke-width="6" stroke-linecap="round"/>`,
  flat: () => `<rect x="232" y="66" width="62" height="124" fill="${B}"/><rect x="300" y="104" width="64" height="86" fill="${K}"/>${[0, 1, 2, 3].map((r) => [242, 268].map((x) => `<rect x="${x}" y="${78 + r * 27}" width="16" height="15" rx="2" fill="${r === 1 && x === 242 ? G : W}"/>`).join('')).join('')}${[0, 1, 2].map((r) => [310, 338].map((x) => `<rect x="${x}" y="${116 + r * 25}" width="16" height="14" rx="2" fill="${r === 2 && x === 338 ? G : W}"/>`).join('')).join('')}`,
  dozen: () => `<rect x="230" y="140" width="58" height="50" rx="4" fill="#E0A02E"/><rect x="292" y="140" width="58" height="50" rx="4" fill="#C98A25"/><rect x="256" y="92" width="62" height="48" rx="4" fill="#E0A02E"/>${tekst(287, 121, 'BREEKT!', 11, D)}<path d="M248 152h22M310 152h22" stroke="${W}" stroke-width="6" stroke-linecap="round"/>`,
  stel: () => figuur(290, { trui: B, huid: '#8D5A3B', haar: '#2B2B2F' }) + `<rect x="330" y="150" width="34" height="40" rx="5" fill="${K}"/><path d="M347 150q-16 -22 -14 -34q14 6 14 34q2 -24 16 -30q0 18 -16 30" fill="${T}"/>`,
  auto: () => `<path d="M250 146l18 -30h52l20 30z" fill="${D}"/><path d="M262 142l11 -19h18v19zM297 142v-19h18l12 19z" fill="#CFE6F7"/><rect x="228" y="142" width="140" height="34" rx="14" fill="${K}"/><circle cx="258" cy="176" r="14" fill="${D}"/><circle cx="338" cy="176" r="14" fill="${D}"/><circle cx="258" cy="176" r="5" fill="${W}"/><circle cx="338" cy="176" r="5" fill="${W}"/><circle cx="360" cy="154" r="5" fill="${G}"/>`,
  wieg: () => `<path d="M246 184q50 14 100 0" fill="none" stroke="${H}" stroke-width="8" stroke-linecap="round" transform="translate(0 -2)"/><path d="M242 130h108l-14 50h-80z" fill="${L}"/><rect x="236" y="124" width="120" height="11" rx="5" fill="${H}"/><circle cx="296" cy="84" r="3" fill="${D}"/><path d="M296 60v24M272 84h48M272 84v10M320 84v10" stroke="${D}" stroke-width="3" stroke-linecap="round"/><circle cx="272" cy="98" r="7" fill="${G}"/><circle cx="320" cy="98" r="7" fill="${K}"/>`,
  bed: () => `<rect x="226" y="112" width="11" height="78" rx="5" fill="${H}"/><rect x="359" y="144" width="11" height="46" rx="5" fill="${H}"/><rect x="232" y="156" width="132" height="20" fill="${W}"/><rect x="266" y="140" width="98" height="30" rx="10" fill="${B}"/><rect x="238" y="140" width="34" height="18" rx="8" fill="${W}"/><rect x="306" y="108" width="28" height="32" rx="4" fill="${W}" /><path d="M320 114v14M313 121h14" stroke="${K}" stroke-width="5"/>`,
  fiets: () => `<path d="M262 190V126a14 14 0 0 1 14 -14h40a14 14 0 0 1 14 14v64" fill="none" stroke="${L}" stroke-width="9"/><circle cx="296" cy="172" r="15" fill="none" stroke="${G}" stroke-width="7"/><rect x="284" y="150" width="24" height="16" rx="4" fill="${D}"/>`,
  lamp: () => `<circle cx="296" cy="112" r="35" fill="${G}"/><rect x="280" y="142" width="32" height="22" rx="4" fill="${G}"/><rect x="278" y="160" width="36" height="9" rx="4" fill="${L}"/><rect x="278" y="171" width="36" height="9" rx="4" fill="${L}"/><rect x="286" y="181" width="20" height="9" rx="4" fill="${D}"/>${gezicht(296, 110)}`,
  hulp: () => figuur(290, { trui: L, huid: '#8D5A3B', haar: '#B5532A', arm: 'op' }),
  /* De vier dromen. */
  zaak: () => `<rect x="234" y="104" width="126" height="86" fill="${W}"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${229 + i * 27} 98h27v18a13.5 13.5 0 0 1 -27 0z" fill="${i % 2 ? W : K}"/>`).join('')}<rect x="229" y="80" width="135" height="20" rx="4" fill="${D}"/>${tekst(296, 94, 'MIJN ZAAK', 12, G)}<rect x="246" y="140" width="56" height="34" rx="4" fill="${B}"/><rect x="316" y="138" width="30" height="52" rx="4" fill="${T}"/>`,
  reis: () => `<path d="M328 190q-6 -44 4 -84" stroke="${H}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M332 106q-34 -22 -50 6q28 -10 50 -6q34 -20 46 10q-24 -12 -46 -10q-10 -34 -34 -30q22 8 34 30q14 -30 32 -24q-18 6 -32 24" fill="${T}"/><rect x="238" y="140" width="58" height="50" rx="8" fill="${K}"/><path d="M256 140v-10h22v10" fill="none" stroke="${D}" stroke-width="6"/><path d="M252 140v50M282 140v50" stroke="${G}" stroke-width="6"/>`,
  rust: () => `<path d="M252 190V80M344 190V80" stroke="${H}" stroke-width="10" stroke-linecap="round"/><path d="M252 104q46 78 92 0q-6 62 -46 62t-46 -62z" fill="${G}"/><path d="M252 104q46 58 92 0" fill="none" stroke="${K}" stroke-width="7"/>`,
};
const LUCHT = ['#9ED8F5', '#BFE3DC', '#FFE3B8', '#D9D4F5', '#C9E4F7'], TRUIEN = [T, B, L, T, D];
/* Jouw figuurtje. Zonder keuze: het vaste maatje, met per level een andere trui. */
const KEUS = { huid: ['#F6D7B8', '#F2C9A1', '#D99E73', '#A06A45', '#7A4E36'], haar: ['#2B2B2F', '#4F2D1B', H, '#B5532A', '#E0A02E'], doek: [T, K, B, L, D], trui: [T, K, B, L, D], kapsel: Object.keys(KAPSEL), hoofd: Object.keys(HOOFD), bril: Object.keys(BRIL) };
let ik = { naam: '', huid: KEUS.huid[2], haar: KEUS.haar[0], doek: T, kapsel: 'kort', hoofd: '', bril: '', trui: null };
const mijnFiguur = (x, meer, w = ik) => figuur(x, { trui: w.trui || T, ...meer, huid: w.huid, haar: w.haar, stof: w.doek, kapsel: w.kapsel, hoofd: w.hoofd, bril: w.bril });
/* Eén tafereel: jij links, het onderwerp rechts. */
function tafereel(ding, zin, level = 0, stand = 'blij', naam = '') {
  const jij = mijnFiguur(98, { trui: ik.trui || TRUIEN[level], stand, tas: level === 0, lang: level > 1 ? 5 : 0, arm: stand === 'blij' ? 'op' : 'neer' });
  return `<svg class="beeld" viewBox="0 0 400 210" role="img" aria-label="${naam || zin}"><rect width="400" height="210" fill="${LUCHT[level]}"/><rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="${D}" stroke-width="2"/>${DING[ding]()}${jij}${zin ? ballon(Math.max(112, zin.length * 3.8 + 22), level > 1 ? 48 : 52, zin) : ''}</svg>`;
}
/* Het pad met vijf stappen. */
function pad(level, doelen = []) {
  return `<div class="pad" role="img" aria-label="Level ${level + 1} van 5">${REGELS.levels.map((l, i) => `<i class="${i < level ? (doelen[i] === false ? 'net' : 'af') : i === level ? 'nu' : ''}"></i>`).join('')}</div>`;
}
