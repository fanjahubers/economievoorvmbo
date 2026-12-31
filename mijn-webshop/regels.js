/* Mijn webshop: de spelregels, zonder scherm. Geld in euro's, sterren in tienden (30 = 3,0 sterren). */
const REGELS = { kas: 1000, sterren: 30, slijt: 1, bonus: 50, keer: 6, lening: 400, terug: 440, exportVanaf: 3,
  geld: [1100, 1300, 1550, 1800, 2050, 2300], doelSterren: [31, 33, 35, 36, 37, 38] };
/* Klas 4 is moeilijker: hogere doelen en een kleinere inhaalkans. */
const STAND = {
  3: { geld: REGELS.geld, doelSterren: REGELS.doelSterren, inhaal: 1 },
  4: { geld: [1150, 1400, 1700, 2000, 2300, 2600], doelSterren: [32, 34, 36, 38, 39, 40], inhaal: 0.6 },
};
/* Eén keer per bestelling inhalen. */
const INHAAL = {
  zuinig: { k: 'Goedkoper inpakken', g: 120, s: -3 },
  gratis: { k: 'Een week gratis bezorgen', g: -120, s: 3 },
};
const VERVOER = { weg: 'Vrachtwagen', boot: 'Schip', vlieg: 'Vliegtuig' };
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function nieuwSpel(product, doel, niveau, klas = '3', kans = Math.random) {
  const s = { product, doel, niveau, klas, st4: STAND[klas], kans, nr: 0, kas: REGELS.kas, schuld: 0, st: REGELS.sterren, recht: 10, punten: 0, landen: [], doelen: [], goed: 0, vragen: 0, log: [], geweest: [], stand: {} };
  for (const m in MUNTEN) s.stand[m] = Math.floor(kans() * 3);
  startKeer(s);
  return s;
}
/* Nieuwe koersen en drie leveranciers: dichtbij, in de EU en verder weg. Minstens één heeft een keurmerk. */
function startKeer(s) {
  s.oud = { ...s.stand };
  if (s.nr) for (const m in s.stand) s.stand[m] = Math.max(0, Math.min(2, s.stand[m] + Math.floor(s.kans() * 3) - 1));
  const uit = (soort) => { const l = Object.keys(LANDEN).filter((k) => LANDEN[k].soort === soort && k !== s.vorig?.[soort]); return l[Math.floor(s.kans() * l.length)]; };
  const ver = s.kans() < 0.5 ? (s.kans() < 0.5 ? 'CN' : 'TH') : uit('ver'), keuze = { dicht: uit('dicht'), eu: uit('eu'), ver };
  s.vorig = keuze;
  const merk = [0, 1, 2].map(() => s.kans() < 0.35);
  if (!merk.includes(true)) merk[Math.floor(s.kans() * 3)] = true;
  s.aanbod = Object.values(keuze).map((l, i) => offerte(s, l, merk[i]));
  if (!s.aanbod.some((a) => a.samen <= s.kas)) { s.kas += REGELS.lening; s.schuld += REGELS.terug; s.geleend = true; } else s.geleend = false;
}
const koers = (s, m) => MUNTEN[m].koers[s.stand[m]];
/* Alles wat een bestelling kost. Invoerrecht reken je over de inkoopprijs. */
function offerte(s, land, keurmerk) {
  const l = LANDEN[land], p = PRODUCTEN[s.product], m = MUNTEN[l.munt], vervoer = l.soort !== 'ver' || l.weg ? 'weg' : s.kans() < 0.65 ? 'boot' : 'vlieg';
  let prijs = l.p * p.maal * (keurmerk ? 1.1 : 1) * (0.96 + s.kans() * 0.08) * (m ? m.koers[1] : 1);
  const f = 10 ** (m ? m.n : 1); prijs = Math.max(1 / f, Math.round(prijs * f) / f);
  const inkoop = Math.round(prijs * p.aantal / (m ? koers(s, l.munt) : 1)), recht = l.recht ? Math.round(inkoop * s.recht / 100) : 0;
  const vracht = { dicht: 15, eu: 35, ver: { weg: 55, boot: 60, vlieg: 160 }[vervoer] }[l.soort], dagen = { dicht: 2, eu: 5, ver: { weg: 8, boot: 30, vlieg: 5 }[vervoer] }[l.soort];
  return { land, munt: l.munt, prijs, vervoer, inkoop, vracht, recht, rechtP: l.recht ? s.recht : 0, dagen, keurmerk, samen: inkoop + vracht + recht };
}
const sterBij = (a) => (a.dagen <= 2 ? 3 : a.dagen <= 5 ? 2 : a.dagen <= 8 ? 0 : -3) + (a.keurmerk ? 2 : 0) - REGELS.slijt;
const ster = (s, n) => { s.st = Math.max(10, Math.min(50, s.st + n)); };
const handel = (s, l) => { if (l !== 'NL' && !s.landen.includes(l)) s.landen.push(l); if (s.doel === 'grens') s.punten = s.landen.length; };
function bestel(s, a) {
  s.lev = a; s.kas -= a.samen;
  if (s.doel === 'voordelig' && a.samen === Math.min(...s.aanbod.map((x) => x.samen))) s.punten++;
  if (s.doel === 'snel' && a.dagen <= 5) s.punten++;
  if (s.doel === 'eerlijk' && a.keurmerk) s.punten++;
  handel(s, a.land);
  const mag = GEBEURTENISSEN.filter((g) => !s.geweest.includes(g.id) && (!g.als || g.als(s)));
  s.nu = mag[Math.floor(s.kans() * mag.length)]; s.geweest.push(s.nu.id);
}
function kiesKeuze(s, x, k) {
  const v = s.st; s.kas += k.g; ster(s, k.s);
  if (x.recht !== undefined) s.recht = x.recht;
  s.log.push({ titel: x.titel, keuze: k.k, g: k.g, s: s.st - v });
  return { g: k.g, s: s.st - v };
}
/* Ook verkopen in het buitenland: een EU-land of een land met ander geld. */
function markten(s) {
  const eu = schud(['DE', 'FR', 'PT', 'IT', 'PL', 'SE'].filter((l) => l !== s.lev.land), s.kans)[0];
  return ['NL', eu, schud(['US', 'GB', 'JP'].filter((l) => l !== s.lev.land), s.kans)[0]];
}
/* Een goedkope euro maakt jouw spullen goedkoop voor mensen met ander geld. */
const exportWinst = (s, l) => l === 'NL' ? 0 : LANDEN[l].soort === 'eu' || LANDEN[l].soort === 'dicht' ? 40 : [130, 50, -50][s.stand[LANDEN[l].munt]];
/* Hoe meer sterren, hoe meer je verkoopt: 50% plus 10% per ster. */
function verkoop(s, markt = 'NL') {
  const p = PRODUCTEN[s.product], v = s.st; ster(s, sterBij(s.lev));
  const stuks = Math.round(p.aantal * Math.min(1, 0.5 + s.st / 100)), omzet = stuks * p.prijs, extra = exportWinst(s, markt);
  s.kas += omzet + extra; handel(s, markt);
  const winst = omzet + extra - s.lev.samen;
  s.log.push({ titel: `${p.naam} uit ${LANDEN[s.lev.land].naam}`, g: winst, s: s.st - v });
  return { stuks, omzet, extra, winst, s: s.st - v };
}
const eigen = (s) => s.kas - s.schuld;
const doel = (s) => ({ geld: s.st4.geld[s.nr], st: s.st4.doelSterren[s.nr] });
const doelGehaald = (s) => eigen(s) >= doel(s).geld && s.st >= doel(s).st;
const kanInhalen = (s, i) => s.kas + INHAAL[i].g >= 0;
/* In klas 4 levert inhalen minder op; wat het kost blijft gelijk. */
const inhaal = (s, i) => { const f = (n) => n > 0 ? n * s.st4.inhaal : n; return { g: Math.round(f(INHAAL[i].g) / 10) * 10, s: Math.round(f(INHAAL[i].s)) }; };
const inhaalGevolg = (s, i) => { const x = inhaal(s, i); return { g: x.g, s: Math.max(10, Math.min(50, s.st + x.s)) - s.st }; };
function haalIn(s, i) { const x = inhaal(s, i); s.kas += x.g; ster(s, x.s); }
const nodigIn = (doel, klas) => DOELEN[doel].nodig + (klas === '4' && ['snel', 'grens'].includes(doel) ? 1 : 0);
const nodig = (s) => nodigIn(s.doel, s.klas);
/* De tekst bij het doel, met het aantal dat bij de klas hoort. */
const doelTekst = (doel, klas) => DOELEN[doel].uitleg.replace(String(DOELEN[doel].nodig), nodigIn(doel, klas));
const gelukt = (s) => s.punten >= nodig(s);
/* Einddoel: je eigen doel. In klas 4 moet je ook de laatste bestelling halen. */
const gewonnen = (s) => gelukt(s) && (s.klas === '3' || !!s.doelen[REGELS.keer - 1]);
/* Eén tip die past bij wat er in dit spel gebeurde. */
function tip(s) {
  const mist = s.gemist || { geld: 0, st: 0 };
  if (!gelukt(s)) return { voordelig: 'Tel inkoop, vervoer en invoerrecht bij elkaar op. De laagste prijs per stuk is niet altijd de goedkoopste.', snel: 'Kijk bij elke leverancier hoeveel dagen het duurt. Tot en met vijf dagen telt als snel.', eerlijk: 'Bij elke bestelling heeft minstens één leverancier een keurmerk. Kies die wat vaker.', grens: 'Bestel en verkoop steeds in een ander land. Vanaf bestelling 4 kun je ook buiten Nederland verkopen.' }[s.doel];
  if (mist.st > mist.geld) return 'Je klanten waren niet tevreden genoeg. Snel bezorgen en een keurmerk geven je meer sterren.';
  return 'Je hield te weinig geld over. Let op de koers: met een dure euro koop je goedkoop in, met een goedkope euro verkoop je meer in het buitenland.';
}
const winst = (s) => eigen(s) - REGELS.kas;
const belangrijk = (s) => [...s.log].sort((a, b) => Math.abs(b.g) + Math.abs(b.s) * 25 - Math.abs(a.g) - Math.abs(a.s) * 25).slice(0, 3);

/* Rekenmachine en getallen, zoals in Mijn kraam. */
function rekenUit(rij) {
  const r = rij.map((x) => typeof x === 'string' && /^\d/.test(x) ? Number(x.replace(',', '.')) : x);
  if (typeof r[r.length - 1] === 'string') r.pop();
  const doe = { '×': (a, b) => a * b, ':': (a, b) => a / b, '+': (a, b) => a + b, '−': (a, b) => a - b };
  for (const groep of ['×:', '+−']) for (let i = 1; i < r.length;) { if (groep.includes(r[i])) r.splice(i - 1, 3, doe[r[i]](r[i - 1], r[i + 1])); else i += 2; }
  return r[0];
}
const getal = (n) => typeof n === 'string' ? n : Number.isFinite(n) ? String(Number(n.toFixed(6))).replace('.', ',').replace('-', '−') : 'Kan niet';
/* '€ 1.032', '1032', '48,96' en '48.96' zijn allemaal goed. */
function leesGetal(tekst) {
  let t = String(tekst).replace(/[€%\s]|jaar|maanden|miljoen|sterren|petten/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
/* Hele bedragen zonder komma, andere met twee cijfers achter de komma. */
const cijfers = (n) => { const a = Math.abs(n); return (Number.isInteger(Math.round(a * 100) / 100) ? String(Math.round(a)) : a.toFixed(2).replace('.', ',')).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
const euro = (n) => `${n < 0 ? '−\u00a0' : ''}€\u00a0${cijfers(n)}`;
const sterren = (n) => (n / 10).toFixed(1).replace('.', ',');
