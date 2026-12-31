/* Mijn festival: de spelregels, zonder scherm. Geld in euro's; buurt en park van 0 tot 100. */
const REGELS = { rondes: 3, geld: 12000, buurt: 60, park: 60, vast: { bk: 4500, gt: 4100 }, plaats: 620, drank: 3, regen: 0.25, uitkering: 2500, bonus: 150, nood: 0.2, heffing: 500, subsidie: 400, daling: { bk: [2, 1], gt: [2, 2] } };
/* Elk festival is groter: meer bezoekers, maar ook hogere kosten en duurdere pech. */
const SCHAAL = [1, 1.3, 1.6];
const PRIJS = { laag: 1.22, midden: 1, hoog: 0.76 };
/* Klas 4 is moeilijker: hogere doelen, meer en duurdere pech, een kleinere inhaalkans. */
const STAND = {
  3: { pech: 3, zwaar: 1, geld: { bk: [13000, 15500, 18500], gt: [12500, 14800, 17500] }, punt: [60, 61, 62],
    inhaal: { werk: { k: 'Zelf de kramen opruimen en geld besparen', g: 700, b: -3 }, buurt: { k: 'Een ontbijt voor de buurt geven', g: -500, b: 7 }, park: { k: 'Een opruimdag in het park houden', g: -500, p: 7 } } },
  4: { pech: 4, zwaar: 1.2, geld: { bk: [13000, 15500, 18500], gt: [12500, 14800, 17500] }, punt: [61, 63, 65],
    inhaal: { werk: { k: 'Zelf de kramen opruimen en geld besparen', g: 500, b: -4 }, buurt: { k: 'Een ontbijt voor de buurt geven', g: -600, b: 5 }, park: { k: 'Een opruimdag in het park houden', g: -600, p: 5 } } },
};
const op = (n, stap) => Math.round(n / stap) * stap;
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function nieuwSpel(soort, niveau, klas, kans = Math.random) {
  const st = STAND[klas], s = { soort, niveau, klas, kans, st, ronde: 0, geld: REGELS.geld, buurt: REGELS.buurt, park: REGELS.park, nood: 0, extra: 0, plan: {}, doelen: [], goed: 0, vragen: 0, leeg: 0, gokregen: 0, gemist: { geld: 0, buurt: 0, park: 0 }, bezocht: [], rij: [] };
  /* Zes gebeurtenissen: per festival één ervoor en één op de dag zelf. */
  const slecht = schud([...Array(6).keys()], kans).slice(0, st.pech), stapel = schud(GEBEURTENISSEN, kans);
  for (let i = 0; i < 6; i++) { const w = i % 2 ? 'dag' : 'voor', j = stapel.findIndex((x) => x.wanneer === w && !!x.pech === slecht.includes(i)); s.rij.push(stapel.splice(j, 1)[0]); }
  startRonde(s);
  return s;
}
const schaal = (s) => SCHAAL[s.ronde];
function startRonde(s) { s.extra = 0; s.plan = {}; s.kansRegen = [20, 40, 60][Math.floor(s.kans() * 3)]; }
/* Een bedrag groeit mee met het festival. Pech is in klas 4 duurder. */
const bedrag = (s, g, pech) => g ? op(g * schaal(s) * (pech && g < 0 ? s.st.zwaar : 1), 50) : 0;
const vragenlijst = (s) => Object.keys(KEUZES).filter((k) => !KEUZES[k].gt || s.niveau === 'gt');
const gekozen = (s, plan = s.plan) => Object.entries(plan).map(([k, o]) => KEUZES[k].o[o]);
const vasteKosten = (s) => op(REGELS.vast[s.niveau] * schaal(s), 100);
const planKosten = (s, plan = s.plan) => vasteKosten(s) - gekozen(s, plan).reduce((n, o) => n + bedrag(s, o.g), 0);
/* Zoveel mensen mogen er in het park. Is het park er slecht aan toe, dan minder. */
const plaats = (s) => op(REGELS.plaats * schaal(s) * (s.park < 50 ? 0.85 : 1), 10);
function bezoekers(s, plan = s.plan, extra = s.extra) {
  if (!plan.artiest || !plan.prijs) return 0;
  const a = KEUZES.artiest.o[plan.artiest], x = SOORTEN[s.soort], v = gekozen(s, plan).reduce((n, o) => n + (o.v || 0), 0);
  const prijs = 1 + (PRIJS[plan.prijs] - 1) * (x.prijs || 1);
  return Math.min(plaats(s), op(a.trek * (plan.artiest === 'ster' ? x.ster : 1) * prijs * schaal(s) * (1 + v + extra), 10));
}
const klem = (n) => Math.max(0, Math.min(100, Math.round(n)));
function vulAan(s) {
  if (s.geld >= 0) return null;
  const tekort = -s.geld, kost = op(tekort * REGELS.nood, 10);
  s.nood += tekort + kost; s.geld = 0; s.leeg++;
  return { bedrag: tekort, kost };
}
/* Alles wat je kiest betaal je vooraf. Buurt en park merken het ook. */
function voerUit(s) {
  const x = SOORTEN[s.soort], [db, dp] = REGELS.daling[s.niveau], o = gekozen(s), e = { g: -planKosten(s), b: x.buurt - db, p: x.park - dp };
  for (const k of o) { e.b += k.b || 0; e.p += k.p || 0; }
  s.geld += e.g; s.buurt = klem(s.buurt + e.b); s.park = klem(s.park + e.p); e.leeg = vulAan(s);
  return e;
}
const nu = (s, dag) => s.rij[s.ronde * 2 + (dag ? 1 : 0)];
const keusGevolg = (s, x, k) => ({ g: bedrag(s, k.g, x.pech), b: k.b || 0, p: k.p || 0, v: k.v || 0 });
function voeg(s, e) { s.geld += e.g || 0; s.buurt = klem(s.buurt + (e.b || 0)); s.park = klem(s.park + (e.p || 0)); s.extra += e.v || 0; return vulAan(s); }
function kiesKeuze(s, x, k) { const e = keusGevolg(s, x, k); return { ...e, leeg: voeg(s, e) }; }
const magGooien = (s) => s.niveau === 'gt';
function gooi(s, n = 1 + Math.floor(s.kans() * 6)) { const x = DOBBEL[n], e = { g: bedrag(s, x.g, 1), b: x.b || 0 }; return { n, ...e, leeg: voeg(s, e) }; }
function weer(s) { s.nat = s.kans() * 100 < s.kansRegen; if (s.nat && s.plan.regen === 'niets') s.gokregen++; return s.nat; }

/* Na afloop: kaartjes, eten en drinken, en wat de gemeente van je wil of je geeft. */
function rekening(s) {
  const x = SOORTEN[s.soort], droog = !s.nat || s.plan.regen === 'tent', n = op(bezoekers(s) * (droog ? 1 : 1 - REGELS.regen * x.nat), 10), e = KEUZES.prijs.o[s.plan.prijs].e;
  const r = { n, e, kaart: n * e, drank: op(n * REGELS.drank * x.drank * (s.nat ? 0.8 : 1), 10), zeker: s.nat && s.plan.regen === 'zeker' ? bedrag(s, REGELS.uitkering * x.nat) : 0, nood: s.nood,
    heffing: s.park < 50 ? bedrag(s, REGELS.heffing) : 0, subsidie: s.park >= 70 ? bedrag(s, REGELS.subsidie) : 0 };
  r.netto = r.kaart + r.drank + r.zeker + r.subsidie - r.heffing - r.nood;
  s.nood = 0; s.geld += r.netto; s.bezocht.push(n); r.leeg = vulAan(s);
  return r;
}
const doel = (s) => ({ geld: s.st.geld[s.niveau][s.ronde], buurt: s.st.punt[s.ronde], park: s.st.punt[s.ronde] });
const doelGehaald = (s) => { const d = doel(s); return s.geld >= d.geld && s.buurt >= d.buurt && s.park >= d.park; };
const inhaalGevolg = (s, i) => { const x = s.st.inhaal[i]; return { g: bedrag(s, x.g), b: x.b || 0, p: x.p || 0 }; };
const kanInhalen = (s, i) => s.geld + inhaalGevolg(s, i).g >= 0;
const haalIn = (s, i) => { voeg(s, inhaalGevolg(s, i)); };
const terug = (s) => !!s.doelen[REGELS.rondes - 1];
const winst = (s) => s.geld - s.nood - REGELS.geld;
/* Eén tip die past bij wat er in dit spel gebeurde. */
function tip(s) {
  const g = s.gemist;
  if (s.leeg) return `Je geld was ${s.leeg} keer op toen er iets tegenzat. Geef vooraf minder uit, dan vang je pech zelf op.`;
  if (s.gokregen >= 1 && g.geld) return 'Je werd verrast door regen. Kijk naar de weerkans en denk aan een tent of een verzekering.';
  if (g.park && g.park >= g.buurt) return `Het park had het zwaar. Kies wat vaker voor ${s.niveau === 'gt' ? 'afval scheiden, schone stroom of ' : ''}statiegeld en de fiets of bus.`;
  if (g.buurt) return 'De buurt was niet tevreden. Stop wat eerder met de muziek of laat mensen met de bus komen.';
  return 'Je hield te weinig geld over. Vergelijk bij elk kaartje hoeveel mensen er komen, en kijk of een duurdere artiest dat goedmaakt.';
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
  let t = String(tekst).replace(/[€%\s]|kilo|bezoekers/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
const euro = (n) => `${n < 0 ? '− ' : ''}€ ${String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+$)/g, '.')}`;
