/* Mijn gemeente: de spelregels, zonder scherm. Geld in miljoenen euro's. */
const REGELS = { kas: 1, inkomen: 3, tevreden: 60, daling: 6, reserve: 1, bonus: 0.2, jaren: 4, doelen: [61, 62, 63, 64] };
/* Klas 4 is moeilijker: inwoners zijn sneller ontevreden, hogere doelen en een kleinere inhaalkans. */
const STAND = {
  3: { inkomen: REGELS.inkomen, daling: REGELS.daling, doelen: REGELS.doelen, inhaal: 1 },
  4: { inkomen: 3, daling: 7, doelen: [61, 63, 65, 67], inhaal: 0.6 },
};
/* Eén keer per jaar inhalen. */
const INHAAL = {
  ozb: { k: 'De ozb verhogen', g: 1, m: [-2, -6, -6, -6] },
  minder: { k: 'Bezuinigen', g: 0.6, m: [-4, -4, -4, -1] },
  feest: { k: 'Een feest voor alle buurten', g: -0.6, m: [5, 5, 5, 5] },
};
const rond = (n) => Math.round(n * 10) / 10;
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function nieuwSpel(belofte, niveau, klas = '3', kans = Math.random) {
  const s = { belofte, niveau, klas, st: STAND[klas], kans, jaar: 0, kas: REGELS.kas, vast: 0, m: [0, 0, 0, 0].map(() => REGELS.tevreden), punten: 0, gebouwd: [], doelen: [], goed: 0, vragen: 0, log: [], rij: schud(GEBEURTENISSEN, kans).slice(0, REGELS.jaren) };
  startJaar(s);
  return s;
}
/* Elk jaar nieuw geld, min wat eerdere plannen kosten. Vijf plannen, waarvan twee bij je belofte. */
function startJaar(s) {
  s.kas = rond(s.kas + s.st.inkomen - s.vast);
  const over = schud(Object.keys(PLANNEN).filter((p) => !s.gebouwd.includes(p)), s.kans), past = (p) => PLANNEN[p].b[s.belofte];
  s.aanbod = schud([...over.filter(past).slice(0, 2), ...over.filter((p) => !past(p))].slice(0, 5), s.kans);
}
const tevreden = (s) => Math.round(s.m.reduce((a, b) => a + b, 0) / 4);
const voeg = (s, m) => { s.m = s.m.map((x, i) => Math.max(0, Math.min(100, x + m[i]))); };
const kosten = (keus) => rond(keus.reduce((n, p) => n + PLANNEN[p].g, 0));
const past = (s, keus) => !keus.length || kosten(keus) <= s.kas;
/* Plannen uitvoeren. Wie niets merkt van de gemeente, wordt langzaam minder tevreden. */
function voerUit(s, keus) {
  const voor = tevreden(s), gaaf = [0, 0, 0, 0].map(() => -s.st.daling);
  s.kas = rond(s.kas - kosten(keus));
  for (const p of keus) {
    const x = PLANNEN[p];
    s.vast = rond(s.vast + x.v); s.punten += x.b[s.belofte] || 0; s.gebouwd.push(p);
    x.m.forEach((n, i) => { gaaf[i] += n; });
    s.log.push({ titel: x.naam, g: -x.g, t: x.m.reduce((a, b) => a + b, 0) / 4 });
  }
  voeg(s, gaaf);
  return { t: tevreden(s) - voor, m: gaaf };
}
const nu = (s) => s.rij[s.jaar];
const kan = (s, k) => !(k.nodig && s.kas < k.nodig);
function kiesKeuze(s, x, k) {
  const voor = tevreden(s);
  s.kas = rond(s.kas + k.g); s.vast = rond(s.vast + (k.v || 0)); voeg(s, k.m);
  const t = tevreden(s) - voor;
  s.log.push({ titel: x.titel, keuze: k.k, g: k.g, t });
  return { g: k.g, v: k.v || 0, t };
}
const doel = (s) => ({ geld: REGELS.reserve, tevreden: s.st.doelen[s.jaar] });
const doelGehaald = (s) => s.kas >= doel(s).geld && tevreden(s) >= doel(s).tevreden;
/* In klas 4 levert inhalen minder op; wat het kost blijft gelijk. */
const inhaal = (s, i) => { const x = INHAAL[i], f = (n) => n > 0 ? n * s.st.inhaal : n; return { g: rond(f(x.g)), m: x.m.map((n) => Math.round(f(n))) }; };
const kanInhalen = (s, i) => s.kas + INHAAL[i].g >= 0 || INHAAL[i].g > 0;
const inhaalGevolg = (s, i) => { const c = { m: [...s.m] }, x = inhaal(s, i); voeg(c, x.m); return { g: x.g, t: tevreden(c) - tevreden(s) }; };
function haalIn(s, i) { const x = inhaal(s, i); s.kas = rond(s.kas + x.g); voeg(s, x.m); }
/* Een goedkope gemeente is met minder tevreden inwoners extra lastig: in klas 4 is daar een punt minder nodig. Groen en veilig zijn makkelijker en vragen er een meer. */
const nodig = (s) => BELOFTES[s.belofte].doel + (s.klas === '4' ? { groen: 1, veilig: 1, goedkoop: -1 }[s.belofte] || 0 : 0);
const waargemaakt = (s) => s.punten >= nodig(s);
/* Einddoel: je belofte. In klas 4 moet je ook het laatste jaar halen. */
const gewonnen = (s) => waargemaakt(s) && (s.klas === '3' || !!s.doelen[REGELS.jaren - 1]);
/* Eén tip die past bij wat er in dit spel gebeurde. */
function tip(s) {
  const mist = s.gemist || { geld: 0, tevreden: 0 };
  if (!waargemaakt(s)) return 'Elk jaar zijn er plannen die bij je belofte passen. Kies er vroeg een, dan heb je later meer ruimte.';
  if (s.vast >= 1.5) return `Je plannen kosten nu elk jaar ${miljoen(s.vast)}. Let bij een plan ook op wat het later kost.`;
  if (mist.geld > mist.tevreden) return 'Er bleef vaak te weinig geld over. Houd elk jaar wat achter de hand voor als er iets kapotgaat.';
  return 'Kijk welke groep het minst tevreden is, en kies een plan waar die groep blij van wordt.';
}
/* Rapportcijfer van je inwoners: hoe tevreden ze zijn, een halve punt erbij voor je belofte, een punt eraf bij een tekort. */
const cijfer = (s) => Math.max(1, Math.min(10, rond(1 + tevreden(s) * 0.09 + (waargemaakt(s) ? 0.5 : 0) - (s.kas < 0 ? 1 : 0))));
const belangrijk = (s) => [...s.log].sort((a, b) => Math.abs(b.t) + Math.abs(b.g) - Math.abs(a.t) - Math.abs(a.g)).slice(0, 3);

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
  let t = String(tekst).replace(/[€%\s]|jaar|maanden|miljoen/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
const komma = (n) => String(rond(Math.abs(n))).replace('.', ',');
const miljoen = (n, kort) => `${n < 0 ? '−\u00a0' : ''}€\u00a0${komma(n)} ${kort ? 'mln' : 'miljoen'}`;
