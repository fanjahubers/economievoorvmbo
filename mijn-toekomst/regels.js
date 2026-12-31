/* Mijn toekomst: de spelregels, zonder scherm. */
const REGELS = {
  geld: 300, rust: 60, bonus: 100, perLevel: 3, vragen: 2,
  levels: [
    { naam: '16 en 17 jaar', kop: 'De start', over: 300 },
    { naam: '18 jaar', kop: 'Alles zelf regelen', over: 500 },
    { naam: '19 en 20 jaar', kop: 'Verleiding en pech', over: 1400 },
    { naam: '21 t/m 23 jaar', kop: 'Op jezelf', over: 2400 },
    { naam: '24 en 25 jaar', kop: 'Vooruitkijken', over: 3000 },
  ],
};
const DROMEN = {
  huis: { naam: 'Een eigen huis', geld: 12500, rust: 45, gelukt: 'Je hebt genoeg voor een eigen huis.' },
  zaak: { naam: 'Een eigen zaak', geld: 12000, rust: 55, gelukt: 'Je kunt je eigen zaak beginnen.' },
  reis: { naam: 'Een wereldreis', geld: 10000, rust: 65, gelukt: 'Je ticket is geboekt.' },
  rust: { naam: 'Een rustig leven', geld: 6500, rust: 80, gelukt: 'Je hebt je zaken op orde en slaapt lekker.' },
};
/* Doel per level: [geld, rust]. Het laatste doel is de droom zelf. */
const DOELEN = {
  huis: [[1500, 45], [3500, 45], [4700, 45], [7200, 45]],
  zaak: [[1500, 55], [3400, 55], [4600, 55], [7000, 55]],
  reis: [[1100, 62], [3000, 65], [4100, 65], [6200, 65]],
  rust: [[1000, 65], [2200, 69], [3000, 73], [4200, 77]],
};
/* Klas 4 is moeilijker: een duurdere droom, hogere doelen, vier keer pech in plaats van drie en een kleinere inhaalkans. */
const STAND = { 3: { geld: {}, rust: {}, pech: 3, inhaal: 1 }, 4: { geld: { huis: 1.12, zaak: 1.12, reis: 1.3, rust: 1.6 }, rust: { huis: 2, zaak: 2, reis: 8, rust: 9 }, pech: 4, inhaal: 0.6 } };
const hoger = (k, klas, geld, rust) => ({ geld: Math.round(geld * (STAND[klas].geld[k] || 1) / 100) * 100, rust: rust + (STAND[klas].rust[k] || 0) });
const droomVan = (k, klas) => ({ ...DROMEN[k], ...hoger(k, klas, DROMEN[k].geld, DROMEN[k].rust) });
const doel = (s) => { const d = DOELEN[s.droom][s.level]; return d ? hoger(s.droom, s.klas, ...d) : { geld: droomVan(s.droom, s.klas).geld, rust: droomVan(s.droom, s.klas).rust }; };
/* Eén keer per level inhalen: geld erbij en rust eraf, of andersom. */
const INHAAL = { werken: { g: [300, 400, 500, 700, 1000], r: -8 }, rusten: { g: [-100, -150, -200, -300, -400], r: 8 } };
const cent = (n) => Math.round(n * 100) / 100;
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* w = wat bij een herhaald level teruggezet wordt. */
function nieuwSpel(droom, niveau, klas = '3', kans = Math.random) {
  const [mee, ...rest] = schud([1, 2, 3, 4], kans), pech = schud([0, ...rest], kans).slice(0, STAND[klas].pech);
  const s = { droom, niveau, klas, kans, pech, mee, gehad: [], level: 0, goed: 0, vragen: 0, hulp: 0, doelen: [], w: { geld: REGELS.geld, rust: REGELS.rust, schuld: 0, per: 0, huis: 0, v: {}, log: [] } };
  startLevel(s);
  return s;
}
const mag = (x, v) => !x.mag || x.mag(v);
function startLevel(s, opnieuw = false) {
  s.begin = JSON.stringify(s.w);
  s.later = []; s.stap = 0;
  const pot = SITUATIES.filter((x) => x.level === s.level && mag(x, s.w.v));
  const eerst = [...schud(pot.filter((x) => !s.gehad.includes(x.nr)), s.kans), ...schud(pot.filter((x) => s.gehad.includes(x.nr)), s.kans)];
  s.rij = eerst.slice(0, REGELS.perLevel).sort((a, b) => SITUATIES.indexOf(a) - SITUATIES.indexOf(b));
  const los = (lijst) => schud(lijst.filter((x) => x.levels.includes(s.level) && mag(x, s.w.v)), s.kans).sort((a, b) => s.gehad.includes(a.nr) - s.gehad.includes(b.nr))[0];
  const extra = opnieuw ? null : s.pech.includes(s.level) ? { ...los(PECH), soort: 'pech' } : s.level === s.mee ? { ...los(MEE), soort: 'mee' } : null;
  if (extra) s.rij.splice(1 + Math.floor(s.kans() * 2), 0, extra);
  /* Na welke situaties een vraag komt. */
  s.vraagNrs = schud(s.rij.filter((x) => x.bk), s.kans).slice(0, REGELS.vragen).map((x) => x.nr);
}
/* De volgende situatie. Past die niet meer bij een eerdere keuze, dan komt er een andere. */
function huidige(s) {
  let x = s.rij[s.stap];
  if (x && !mag(x, s.w.v)) {
    const nr = x.nr, over = SITUATIES.filter((y) => y.level === s.level && mag(y, s.w.v) && !s.rij.includes(y));
    x = s.rij[s.stap] = schud(over, s.kans).sort((a, b) => s.gehad.includes(a.nr) - s.gehad.includes(b.nr))[0];
    s.vraagNrs = s.vraagNrs.map((v) => v === nr ? x.nr : v);
  }
  return x;
}
/* Kan deze keuze nu? Niet genoeg spaargeld of geen schuld om af te lossen. */
const kan = (s, k) => !(k.nodig && s.w.geld < k.nodig) && !(k.schuld && s.w.schuld < 500);

function kiesKeuze(s, x, k) {
  const w = s.w, e = k.kans ? k.kans[s.kans() < 0.5 ? 0 : 1] : k;
  let g = e.g, r = e.r;
  /* Pech alleen mag nooit een level kosten. */
  if (x.soort === 'pech') { g = Math.max(g, Math.min(0, 50 - w.geld)); r = Math.max(r, Math.min(0, 10 - w.rust)); }
  const voor = w.rust;
  w.geld = cent(w.geld + g); w.rust = Math.max(0, Math.min(100, w.rust + r)); w.schuld = cent(w.schuld + (k.s || 0)); w.per += k.per || 0; w.huis += k.huis || 0;
  for (const y of [x, k]) { if (y.wis) delete w.v[y.wis]; if (y.zet) w.v[y.zet] = true; }
  if (k.later) s.later.push({ ...k.later, van: w.log.length });
  if (!s.gehad.includes(x.nr)) s.gehad.push(x.nr);
  w.log.push({ titel: x.titel, keuze: k.k, g: cent(g - (k.s || 0) + (k.huis || 0) + (k.per || 0)), r, neutraal: x.neutraal });
  /* Een tweede stap komt er meteen achteraan. De rekenvraag schuift dan mee, zodat het verhaal doorloopt. */
  if (k.vervolg) {
    const v = { beeld: x.beeld, ...k.vervolg, nr: `${x.nr}b`, deel: x.titel, bk: x.bk, gt: x.gt };
    s.rij.splice(s.stap + 1, 0, v); s.vraagNrs = s.vraagNrs.map((n) => n === x.nr ? v.nr : n);
  }
  s.stap++;
  return { u: e.u, g, r: w.rust - voor, s: k.s || 0 };
}
const opNul = (s) => s.w.geld <= 0 ? 'geld' : s.w.rust <= 0 ? 'rust' : null;

/* Aan het eind van een level: wat je overhoudt en wat er nog kwam. */
function sluitLevel(s) {
  const w = s.w, over = REGELS.levels[s.level].over + (JSON.parse(s.begin).per);
  w.geld = cent(w.geld + over);
  for (const l of s.later) {
    w.geld = cent(w.geld + l.g); w.rust = Math.max(0, Math.min(100, w.rust + l.r));
    w.log[l.van].g += l.g; w.log[l.van].r += l.r;
  }
  return { over, later: s.later };
}
function hulp(s) {
  s.w = JSON.parse(s.begin); s.w.geld = Math.max(s.w.geld, 300) + 200; s.w.rust = Math.min(100, Math.max(s.w.rust, 30) + 10); s.hulp++;
  startLevel(s, true);
}
/* Wat meetelt voor je droom: geld min schuld. Kosten voor je eigen huis tellen mee voor de droom van een huis. */
const telt = (s) => cent(s.w.geld - s.w.schuld + (s.droom === 'huis' ? s.w.huis : 0));
const gehaald = (s) => { const d = droomVan(s.droom, s.klas); return telt(s) >= d.geld && s.w.rust >= d.rust; };
const doelGehaald = (s) => telt(s) >= doel(s).geld && s.w.rust >= doel(s).rust;
/* In klas 4 levert inhalen minder op; wat het kost blijft gelijk. */
const inhaalGevolg = (s, soort) => { const f = (n) => n > 0 ? n * STAND[s.klas].inhaal : n; return { g: Math.round(f(INHAAL[soort].g[s.level]) / 10) * 10, r: Math.min(Math.round(f(INHAAL[soort].r)), 100 - s.w.rust) }; };
/* Eén tip die past bij hoe dit spel ging. Nooit een oordeel. */
function tip(s) {
  const d = droomVan(s.droom, s.klas), geld = telt(s) < d.geld, rust = s.w.rust < d.rust;
  if (s.hulp) return 'Je geld of rust was een keer op. Houd van allebei wat achter de hand, dan vang je pech makkelijker op.';
  if (geld && s.w.schuld > 0) return `Er stond nog ${euro(s.w.schuld)} schuld open. Eerder aflossen helpt voor je droom.`;
  if (geld && rust) return 'Kijk na elke keuze naar allebei de meters. Kies steeds voor de meter die het verst van je doel is.';
  if (geld) return `Je had genoeg rust. Kies wat vaker voor extra inkomen of sparen.${s.goed < s.vragen - 2 ? ` En elke goede vraag levert ${euro(REGELS.bonus)} op.` : ''}`;
  return 'Je had genoeg geld. Kies wat vaker voor iets wat je rust geeft, ook als het geld kost.';
}
/* Inhalen mag nooit zelf je geld of rust op maken. */
const kanInhalen = (s, soort) => { const e = inhaalGevolg(s, soort); return s.w.geld + e.g > 0 && s.w.rust + e.r > 0; };
function haalIn(s, soort) {
  const e = inhaalGevolg(s, soort);
  s.w.geld = cent(s.w.geld + e.g); s.w.rust += e.r;
  return e;
}
function belangrijk(s) {
  const d = droomVan(s.droom, s.klas), zwaar = (x) => Math.abs(x.g) / d.geld + Math.abs(x.r) / 60;
  return s.w.log.filter((x) => !x.neutraal && (x.g || x.r)).sort((a, b) => zwaar(b) - zwaar(a)).slice(0, 3);
}

/* Rekenmachine en getallen, zoals in Mijn kraam. Hier ook met machten en haakjes: 1200 × 1,02 ^ 3 en (165 − 160) : 160. */
function rekenUit(rij) {
  const r = rij.map((x) => typeof x === 'string' && /^\d/.test(x) ? Number(x.replace(',', '.')) : x);
  while (r.length && typeof r[r.length - 1] === 'string' && r[r.length - 1] !== ')') r.pop();
  let i = 0;
  const los = () => { if (r[i] !== '(') return r[i++]; i++; const u = som(); if (r[i] === ')') i++; return u; };
  const macht = () => { const a = los(); if (r[i] !== '^') return a; i++; return Math.pow(a, macht()); };
  const keer = () => { let a = macht(); while (r[i] === '×' || r[i] === ':') { const t = r[i++], b = macht(); a = t === '×' ? a * b : a / b; } return a; };
  const som = () => { let a = keer(); while (r[i] === '+' || r[i] === '−') { const t = r[i++], b = keer(); a = t === '+' ? a + b : a - b; } return a; };
  return som();
}
const getal = (n) => typeof n === 'string' ? n : Number.isFinite(n) ? String(Number(n.toFixed(6))).replace('.', ',').replace('-', '−') : 'Kan niet';
/* '€ 1.032', '1032', '48,96' en '48.96' zijn allemaal goed. */
function leesGetal(tekst) {
  let t = String(tekst).replace(/[€%\s]|jaar|maanden/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
function euro(n) {
  const a = Math.abs(cent(n)), [h, d] = a.toFixed(2).split('.');
  return (n < 0 && a ? '−\u00a0' : '') + '€\u00a0' + h.replace(/\B(?=(\d{3})+$)/g, '.') + (d === '00' ? '' : ',' + d);
}
