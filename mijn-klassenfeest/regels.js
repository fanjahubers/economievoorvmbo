/* Mijn klassenfeest: regels van het spel. Inhoud in inhoud.js. */
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const DELEN = Object.keys(ONDERDELEN), UREN = 3;
const rond = (n) => Math.round(n * 100) / 100;

/* Alle mooie aanbiedingen van één soort rond een bedrag. t = totaal. */
function mogelijk(soort, k, laag, hoog) {
  const uit = [], n = k.n, bij = (o) => { if (o.t >= laag && o.t <= hoog) uit.push({ soort, ...o, t: rond(o.t) }); };
  const stap = n >= 12 ? 0.1 : 0.5, mooi = (p) => rond(p);
  if (n && soort === 'stuk') for (let i = 1; i * stap * n <= hoog; i++) { const p = mooi(i * stap); bij({ t: p * n, p, kop: `€ ${kaal(p)} per stuk`, som: `${n} × ${euro(p)} = ${euro(p * n)}` }); }
  if (n && soort === 'pak') for (const per of n === 24 ? [4, 6, 8, 10, 12] : n === 12 ? [3, 4, 5, 6] : [2, 3, 4]) for (let h = 2; h <= 80; h++) {
    const p = h / 2, m = Math.ceil(n / per); bij({ t: p * m, p, kop: `Pak van ${per} voor € ${kaal(p)}`, som: `${n % per ? `Met ${m - 1} ${m === 2 ? 'pak' : 'pakken'} heb je er te weinig. ` : `${n} : ${per} = ${m} pakken. `}${m} × ${euro(p)} = ${euro(p * m)}` });
  }
  if (n && soort === 'drie') for (let i = 1; i <= 400; i++) { const p = mooi(i * stap), m = n / 3 * 2; bij({ t: p * m, p, kop: '3 halen, 2 betalen', onder: `Eén kost € ${kaal(p)}`, som: `Je betaalt er ${m}. ${m} × ${euro(p)} = ${euro(p * m)}` }); }
  if (n && soort === 'half') for (let i = 1; i <= 200; i++) { const p = mooi(i * stap * 2), m = n / 2; bij({ t: p * m * 1.5, p, kop: 'Tweede halve prijs', onder: `Eén kost € ${kaal(p)}`, som: `Twee kosten samen ${euro(p)} + ${euro(p / 2)} = ${euro(p * 1.5)}. ${m} × ${euro(p * 1.5)} = ${euro(p * m * 1.5)}` }); }
  if (soort === 'korting') for (const pr of [10, 20, 25, 50]) for (let v = 10; v <= 140; v += pr === 25 ? 4 : pr === 50 ? 2 : 5) { const af = rond(v * pr / 100); bij({ t: v - af, p: v, kop: `Nu ${pr}% korting`, onder: `Zonder korting € ${kaal(v)} voor alles`, som: `${pr}% van ${euro(v)} = ${euro(af)}. ${euro(v)} − ${euro(af)} = ${euro(v - af)}` }); }
  if (soort === 'bezorg') for (const b of [4, 5, 6, 8]) for (let v = 5; v <= 100; v++) bij({ t: v + b, p: v, kop: `€ ${v} voor alles`, onder: k.reis ? `Reiskosten: € ${b}` : `Bezorgen kost € ${b}`, som: `${euro(v)} + ${euro(b)} = ${euro(v + b)}` });
  if (k.huur && soort === 'uur') for (let h = 2; h <= 80; h++) { const p = h / 2; bij({ t: p * UREN, p, kop: `€ ${kaal(p)} per uur`, som: `${UREN} × ${euro(p)} = ${euro(p * UREN)}` }); }
  if (k.huur && soort === 'vast') for (let v = 10; v <= 100; v++) bij({ t: v, p: v, kop: `€ ${v} voor de hele middag`, som: `Vaste prijs: ${euro(v)}` });
  return uit;
}
/* Drie aanbiedingen van drie soorten. De goedkoopste ligt rond de verwachte prijs, de andere zijn duidelijk duurder. */
function aanbiedingen(k, kans = Math.random) {
  if (!k.prijs) return [];
  const kies = (l) => l[Math.floor(kans() * l.length)];
  const soorten = schud(k.huur ? ['uur', 'vast', 'korting', 'bezorg'] : ['stuk', 'pak', 'drie', 'half', 'korting', 'bezorg'], kans), uit = [];
  for (const soort of soorten) {
    const best = uit[0]?.t, laag = !best ? k.prijs * 0.92 : best + Math.max(2, best * 0.07), hoog = !best ? k.prijs * 1.06 : best * 1.38;
    const l = mogelijk(soort, k, laag, hoog).filter((o) => !uit.some((x) => Math.abs(x.t - o.t) < 1));
    if (l.length) uit.push(kies(l));
    if (uit.length === 3) break;
  }
  return schud(uit, kans);
}
const besteVan = (l) => l.reduce((a, b) => (b.t < a.t ? b : a));

function nieuwSpel(feest, vorige = [], kans = Math.random) {
  return { feest, kas: BUDGET, sfeer: 0, i: 0, gekozen: {}, slim: 0, keren: 0, betaald: 0, somGoed: 0, gehad: [], sommen: schud(SOMMEN, kans).slice(0, 2), rij: schud(GEBEURTENISSEN, kans).sort((a, b) => vorige.indexOf(a.nr) - vorige.indexOf(b.nr)) };
}
const deelNu = (s) => ONDERDELEN[DELEN[s.i]];
const telt = (s, deel, sfeer) => sfeer * (FEESTEN[s.feest].dubbel === deel ? 2 : 1);
/* Bij elk onderdeel nieuwe aanbiedingen. Wat je niet meer kunt betalen, kun je niet kiezen. Gratis kan altijd. */
function zetKlaar(s, kans = Math.random) { s.nu = deelNu(s).keuzes.map((k) => ({ k, lijst: aanbiedingen(k, kans) })); }
const kanBetalen = (s, x) => !x.lijst.length || besteVan(x.lijst).t <= s.kas;
function koop(s, k, o) {
  const deel = DELEN[s.i], x = s.nu.find((y) => y.k === k), erbij = telt(s, deel, k.sfeer);
  s.gekozen[deel] = k.id; s.sfeer += erbij;
  if (!o) return { erbij, teveel: 0 };
  s.kas = rond(s.kas - o.t); s.betaald = rond(s.betaald + o.t); s.keren++;
  const teveel = rond(o.t - besteVan(x.lijst).t);
  if (!teveel) s.slim++;
  return { erbij, teveel };
}
/* Na het tweede en het vierde onderdeel gebeurt er iets, en daarna komt er een som. */
const pauze = (s) => s.i === 2 || s.i === 4;
function gebeurtenis(s) { const x = s.rij.find((g) => !s.gehad.includes(g.nr) && (!g.als || Object.values(s.gekozen).includes(g.als)) && g.keuzes.some((k) => s.kas + k.g >= 0)); s.gehad.push(x.nr); return x; }
function kiesGebeurtenis(s, k) { s.kas = rond(s.kas + k.g); s.sfeer += k.s; }
function somKlaar(s, goed) { if (goed) { s.kas = rond(s.kas + BONUS); s.somGoed++; } }
const gelukt = (s) => s.sfeer >= DOEL;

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
  let t = String(tekst).replace(/[€%\s]|pakken|pak/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
/* Hele bedragen zonder komma, andere met twee cijfers achter de komma. */
const cijfers = (n) => { const a = Math.abs(n); return (Number.isInteger(Math.round(a * 100) / 100) ? String(Math.round(a)) : a.toFixed(2).replace('.', ',')).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
const euro = (n) => `${n < 0 ? '−\u00a0' : ''}€\u00a0${cijfers(n)}`;
const kaal = (n) => cijfers(n);
