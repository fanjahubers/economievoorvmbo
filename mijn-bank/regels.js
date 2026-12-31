/* Mijn bank: de spelregels, zonder scherm. Geld in euro's.
   kluis = spaargeld + eigen geld + winst - wat is uitgeleend (en - wat je zelf even leende). */
const REGELS = { jaren: 6, eigen: 5000, spaar: { bk: 25000, gt: 45000 }, klanten: { bk: 2, gt: 3 }, kosten: { bk: 250, gt: 400 }, bonus: 200, groei: 2000, trek: { bk: 6000, gt: 10000 },
  rente: [5, 7, 10], uitval: [0.02, 0.06, 0.14], verlies: 0.3, looptijd: 3, nood: 0.2, minst: 15000 };
/* Klas 4 is moeilijker: een grotere buffer nodig, meer en duurdere pech, een kleinere inhaalkans. */
const STAND = {
  3: { pech: 3, zwaar: 1, uitval: 1, buffer: 0.1, winst: { bk: [300, 700, 1200, 1800, 2500, 3200], gt: [400, 900, 1600, 2500, 3500, 4600] },
    inhaal: { zuinig: { k: 'Een jaar heel zuinig zijn', g: 500, s: -2500 }, actie: { k: 'Een spaaractie houden', g: -200, s: 7000 }, verkoop: { k: 'Een deel van je leningen verkopen', g: -300, u: 4000 } } },
  4: { pech: 4, zwaar: 1.2, uitval: 1, buffer: 0.15, winst: { bk: [300, 700, 1200, 1800, 2500, 3200], gt: [400, 900, 1600, 2500, 3500, 4600] },
    inhaal: { zuinig: { k: 'Een jaar heel zuinig zijn', g: 300, s: -4000 }, actie: { k: 'Een spaaractie houden', g: -300, s: 5000 }, verkoop: { k: 'Een deel van je leningen verkopen', g: -400, u: 3000 } } },
};
const op = (n, stap) => Math.round(n / stap) * stap;
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function nieuwSpel(belofte, niveau, klas, kans = Math.random) {
  const st = STAND[klas], pech = schud(GEBEURTENISSEN.filter((x) => x.pech), kans).slice(0, st.pech), geluk = schud(GEBEURTENISSEN.filter((x) => !x.pech), kans).slice(0, REGELS.jaren - st.pech);
  const s = { belofte, niveau, klas, kans, st, jaar: 0, kluis: REGELS.eigen + REGELS.spaar[niveau], spaar: REGELS.spaar[niveau], winst: 0, nood: 0, leningen: [], later: [], punten: 0, gesteund: [], doelen: [], goed: 0, vragen: 0,
    rij: schud([...pech, ...geluk], kans), leeg: 0, verlies: 0, risicovol: 0, over: [], gemist: { winst: 0, kluis: 0 } };
  startJaar(s);
  return s;
}
/* Het jaar begint: aflossingen komen binnen, je betaalt terug wat je zelf even leende, en er staan nieuwe klanten in de rij. */
function startJaar(s) {
  const b = { af: 0, nood: s.nood, later: [] };
  for (const l of s.leningen) { const deel = l.klaar || l.jaren >= REGELS.looptijd - 1 ? l.rest : op(l.rest / (REGELS.looptijd - l.jaren), 100); b.af += deel; l.rest -= deel; l.jaren++; }
  s.leningen = s.leningen.filter((l) => l.rest > 0);
  s.kluis += b.af - s.nood; s.nood = 0;
  for (const x of s.later) if (s.kans() < x.kans) { const g = zwaarte(s, x.g); s.kluis += g; s.winst += g; b.later.push({ t: x.t, g }); }
  s.later = [];
  b.leeg = vulAan(s);
  const vrij = Object.keys(KLANTEN).filter((k) => !s.gesteund.includes(k) && !(s.aanbod || []).includes(k)), past = (k) => KLANTEN[k].b === s.belofte;
  const eigen = schud(vrij.filter(past), s.kans).slice(0, 1);
  s.aanbod = schud([...eigen, ...schud(vrij.filter((k) => !eigen.includes(k)), s.kans)].slice(0, REGELS.klanten[s.niveau]), s.kans);
  s.ander = [1.5, 2, 2.5][Math.floor(s.kans() * 3)];
  s.begin = b;
}
/* Pech telt bij klas 4 zwaarder, geluk niet. */
const zwaarte = (s, n) => n < 0 ? op(n * s.st.zwaar, 50) : n || 0;
/* Is de kluis leeg, dan leen je zelf bij een andere bank. Dat kost 20%, en volgend jaar betaal je het terug. */
function vulAan(s) {
  if (s.kluis >= 0) return null;
  const bedrag = -s.kluis, kost = op(bedrag * REGELS.nood, 10);
  s.nood += bedrag + kost; s.kluis = 0; s.winst -= kost; s.leeg++;
  return { bedrag, kost };
}
/* De spaarrente: hoger dan de andere bank trekt spaarders, lager jaagt ze weg. */
const spaarGevolg = (s, r) => Math.max(REGELS.minst - s.spaar, op(REGELS.groei + (r - s.ander) * REGELS.trek[s.niveau], 500));
function kiesRente(s, r) { const n = spaarGevolg(s, r); s.rente = r; s.spaar += n; s.kluis += n; return { s: n, leeg: vulAan(s) }; }

const risico = (k) => { const t = 4 - KLANTEN[k].v - KLANTEN[k].a; return t <= 1 ? 0 : t === 2 ? 1 : 2; };
const bedrag = (k, deel) => op(KLANTEN[k].g * deel, 500);
const uitgeleend = (s) => s.leningen.reduce((n, l) => n + l.rest, 0);
const telUit = (keus) => Object.entries(keus).reduce((n, [k, d]) => n + bedrag(k, d), 0);
/* keus = { klant: 1 (alles) of 0.5 (de helft) }. */
function leenUit(s, keus) {
  for (const [k, d] of Object.entries(keus)) {
    s.leningen.push({ k, deel: d, rest: bedrag(k, d), jaren: 0 }); s.gesteund.push(k); s.kluis -= bedrag(k, d);
    if (KLANTEN[k].b === s.belofte) s.punten += d === 1 ? 2 : 1;
    if (risico(k) === 2 && d === 1) s.risicovol++;
  }
  s.over.push(s.kluis / s.spaar);
}
const nu = (s) => s.rij[s.jaar];
const keusGevolg = (s, k) => ({ g: nu(s).pech ? zwaarte(s, k.g) : k.g || 0, s: Math.max(REGELS.minst - s.spaar, nu(s).pech ? zwaarte(s, k.s) : k.s || 0) });
function voeg(s, e) { s.winst += e.g || 0; s.spaar += e.s || 0; s.kluis += (e.g || 0) + (e.s || 0) + (e.u || 0); return vulAan(s); }
function kiesKeuze(s, k) { const e = keusGevolg(s, k); if (k.later) s.later.push(k.later); return { ...e, leeg: voeg(s, e) }; }
const magGooien = (s) => s.niveau === 'gt' && s.jaar % 2 === 1;
function gooi(s, n = 1 + Math.floor(s.kans() * 6)) { const x = DOBBEL[n], e = { g: zwaarte(s, x.g), s: x.s || 0 }; return { n, ...e, leeg: voeg(s, e) }; }

/* Einde van het jaar: rente binnen, rente eruit, kosten, en soms kan een klant niet alles terugbetalen. */
function rekening(s) {
  const r = { in: 0, uit: Math.round(s.spaar * s.rente / 100), kosten: REGELS.kosten[s.niveau], pech: [] };
  for (const l of s.leningen) {
    const x = risico(l.k); r.in += Math.round(l.rest * REGELS.rente[x] / 100);
    if (!l.klaar && s.kans() < REGELS.uitval[x] * s.st.uitval * (l.deel < 1 ? 0.5 : 1)) { const v = op(l.rest * REGELS.verlies, 100); l.rest -= v; l.klaar = true; s.verlies += v; r.pech.push({ k: l.k, v }); }
  }
  r.verlies = r.pech.reduce((n, p) => n + p.v, 0); r.netto = r.in - r.uit - r.kosten - r.verlies;
  s.winst += r.netto; s.kluis += r.in - r.uit - r.kosten; r.leeg = vulAan(s);
  return r;
}
const doel = (s) => ({ winst: s.st.winst[s.niveau][s.jaar], kluis: op(s.spaar * s.st.buffer, 500) });
const doelGehaald = (s) => s.winst >= doel(s).winst && s.kluis >= doel(s).kluis;
/* Leningen verkopen kan alleen als er genoeg uitgeleend is. */
const kanInhalen = (s, i) => { const x = s.st.inhaal[i]; return !x.u || uitgeleend(s) >= x.u + 1000; };
function haalIn(s, i) {
  const x = s.st.inhaal[i];
  if (x.u) { let n = x.u; for (const l of [...s.leningen].sort((a, b) => b.rest - a.rest)) { const m = Math.min(n, l.rest); l.rest -= m; n -= m; } }
  voeg(s, x);
}
const beloofd = (s) => BELOFTES[s.belofte].doel[s.klas];
const waargemaakt = (s) => s.punten >= beloofd(s);
/* Een gezonde bank: het laatste jaar gehaald. Samen met de belofte is het einddoel gehaald. */
const gezond = (s) => !!s.doelen[REGELS.jaren - 1];
/* Eén tip die past bij wat er in dit spel gebeurde. */
function tip(s) {
  const mager = s.over.filter((x) => x < s.st.buffer + 0.08).length, rijk = s.over.filter((x) => x > 0.4).length;
  if (s.leeg) return `Je kluis was ${s.leeg} keer leeg. Leen iets minder uit, dan vang je pech zelf op.`;
  if (s.verlies >= 3000 && s.risicovol) return `Klanten konden samen ${euro(s.verlies)} niet terugbetalen. Geef een klant met veel risico eens de helft.`;
  if (s.gemist.kluis > s.gemist.winst && mager) return 'Je winst was goed, maar er bleef weinig in de kluis. Houd elk jaar meer achter de hand.';
  if (rijk >= 2) return 'Er bleef vaak veel geld in de kluis. Dat is veilig, maar het levert geen rente op.';
  if (!waargemaakt(s)) return `Er komt elk jaar een klant langs die bij je belofte past. Let op het roze zinnetje.`;
  return s.goed < 4 ? `Elke goede vraag levert ${euro(REGELS.bonus)} op. Dat kan net het verschil maken.` : 'Vergelijk elk jaar jouw spaarrente met die van de andere bank. Soms kan het iets lager.';
}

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
  let t = String(tekst).replace(/[€%\s]|jaar|maanden/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
const euro = (n) => `${n < 0 ? '− ' : ''}€ ${String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+$)/g, '.')}`;
