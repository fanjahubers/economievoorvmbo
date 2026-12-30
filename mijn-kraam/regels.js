/* Spelregels van Mijn kraam, zonder scherm. Alle getallen staan hier bij elkaar. */
const REGELS = {
  dagen: 10, huur: 10, bonus: 5, stap: 10, maxBekers: 100,
  /* Welk deel van de klanten koopt als de prijs € 0, € 0,50, € 1 ... € 3 boven de inkoopprijs ligt. */
  koopt: [1, 0.95, 0.82, 0.64, 0.45, 0.27, 0.14],
  weer: {
    zon: { naam: 'Zonnig', klanten: 60 },
    wolk: { naam: 'Bewolkt', klanten: 40 },
    regen: { naam: 'Regen', klanten: 20 },
  },
  nieuws: [
    { tekst: 'Er is een schoolfeest in de buurt. Het wordt extra druk.', klanten: 20, schuif: 0 },
    { tekst: 'Naast jou staat vandaag ook een limonadekraam. Klanten letten bij limonade extra op de prijs.', klanten: 0, schuif: -0.75 },
    { tekst: 'Er is een grote voetbalwedstrijd op tv. Het wordt rustiger.', klanten: -10, schuif: 0 },
    { tekst: 'De straat is opengebroken. Er komen minder mensen langs.', klanten: -10, schuif: 0 },
    { tekst: 'Het is markt met livemuziek. Er komen meer mensen langs.', klanten: 15, schuif: 0 },
  ],
  extra: {
    bord: { naam: 'Reclamebord', prijs: 40, tekst: 'Elke dag 10 klanten meer' },
    parasol: { naam: 'Parasol', prijs: 25, tekst: 'Bij regen 15 klanten meer' },
  },
  /* Klas 3-4: op een markt met een andere kraam komen 20 mensen meer. Alleen verkoop je hooguit 30 per dag, met een hulp zoveel als je hebt. */
  alleen: 30, loon: 15, btw: 9, lening: 100, terug: 110, drukker: 20, opslagAnder: [1, 1.5, 2],
};

/* vanaf = eerste dag (0 = dag 1). weer = hoeveel euro mensen er bij dat weer meer of minder voor over hebben. */
const PRODUCTEN = {
  limonade: { naam: 'Limonade', zin: 'limonade', wil: 'limonade', een: 'beker', meer: 'bekers', wat: 'bekers limonade', inkoop: 1, vanaf: 0, weer: { zon: 0.5, wolk: 0, regen: -0.5 } },
  choco: { naam: 'Warme choco', zin: 'warme choco', wil: 'warme choco', een: 'beker', meer: 'bekers', wat: 'bekers warme choco', inkoop: 1.5, vanaf: 2, weer: { zon: -1, wolk: 0, regen: 0.75 } },
  tosti: { naam: "Tosti's", zin: "tosti's", wil: 'een tosti', een: 'tosti', meer: "tosti's", wat: "tosti's", inkoop: 2, vanaf: 4, weer: { zon: 0.25, wolk: 0.25, regen: 0.25 } },
};

/* Per klas: startgeld, wat er meedoet en welke sommen er komen: de eerste vijf op dag 1-5, de rest op dag 6-10. De volgorde daarbinnen wisselt per spel. */
const NIVEAUS = {
  2: { naam: 'Vmbo klas 2', start: 100, sommen: ['omzet', 'kosten', 'winst', 'omzet', 'winst', 'kosten', 'winst', 'omzet', 'winst', 'winst'] },
  bk: { naam: 'Vmbo klas 3-4 bk', start: 100, markt: true, sommen: ['omzet', 'inkoopwaarde', 'brutowinst', 'bedrijfskosten', 'nettowinst', 'omzet', 'brutowinst', 'nettowinst', 'bedrijfskosten', 'nettowinst'] },
  gt: { naam: 'Vmbo klas 3-4 gt', start: 50, markt: true, btw: true, sommen: ['omzet', 'brutowinst', 'bedrijfskosten', 'marktaandeel', 'nettowinst', 'btw', 'brutowinst2', 'marktaandeel', 'nettowinst2', 'nettowinst2'] },
};
const cent = (n) => Math.round(n * 100) / 100;

function schud(lijst, kans) {
  const a = lijst.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Schudt de eerste en de tweede helft apart, zonder twee dagen achter elkaar dezelfde soort som. */
function maakSommen(kans = Math.random, niveau = '2') {
  const alle = NIVEAUS[niveau].sommen, soort = (x) => x.replace('2', '');
  for (;;) {
    const a = [...schud(alle.slice(0, 5), kans), ...schud(alle.slice(5), kans)];
    if (a.every((x, i) => !i || soort(x) !== soort(a[i - 1]))) return a;
  }
}

/* Tien dagen: dag 1 bewolkt en dag 2 zonnig zonder nieuws, daarna wisselend. Altijd 3 keer zon, 4 keer bewolkt en 3 keer regen. */
/* ander = hoeveel de andere kraam boven de inkoopprijs vraagt. */
function maakDagen(kans = Math.random, niveau = '2') {
  const markt = NIVEAUS[niveau].markt;
  const weer = ['wolk', 'zon', ...schud(['zon', 'zon', 'wolk', 'wolk', 'wolk', 'regen', 'regen', 'regen'], kans)];
  const nieuws = [null, null, ...schud([...REGELS.nieuws.map((n) => markt && n.schuif ? null : n), null, null, null], kans)];
  return weer.map((w, i) => ({ weer: w, nieuws: nieuws[i], ander: markt ? (i ? REGELS.opslagAnder[Math.floor(kans() * 3)] : 1.5) : null }));
}

function verwacht(dag, extras) {
  let n = REGELS.weer[dag.weer].klanten + (dag.nieuws ? dag.nieuws.klanten : 0);
  if (dag.ander) n += REGELS.drukker;
  if (extras.includes('bord')) n += 10;
  if (extras.includes('parasol') && dag.weer === 'regen') n += 15;
  return Math.max(10, n);
}

function deelDatKoopt(prijs, dag, product = 'limonade') {
  const p = PRODUCTEN[product], k = REGELS.koopt;
  const schuif = p.weer[dag.weer] + (dag.nieuws && product === 'limonade' ? dag.nieuws.schuif : 0) + (dag.ander ? dag.ander - 1.5 : 0);
  const plek = (prijs - p.inkoop - schuif) / 0.5;
  if (plek <= 0) return 1;
  if (plek >= k.length - 1) return 0.05;
  const i = Math.floor(plek);
  return k[i] + (k[i + 1] - k[i]) * (plek - i);
}

/* extras = alles wat je hebt, nieuw = wat je vandaag koopt. */
function speelDag(dag, { bekers, prijs, extras, nieuw, niveau = '2', hulp = false, product = 'limonade' }, kans = Math.random) {
  const per = PRODUCTEN[product].inkoop, klanten = verwacht(dag, extras) + Math.floor(kans() * 11) - 5;
  const wil = Math.min(klanten, Math.round(klanten * deelDatKoopt(prijs, dag, product)));
  const verkocht = Math.min(wil, bekers, NIVEAUS[niveau].markt && !hulp ? REGELS.alleen : Infinity);
  const inkoop = bekers * per, extraKosten = nieuw.reduce((s, x) => s + REGELS.extra[x].prijs, 0);
  const ontvangen = verkocht * prijs, omzet = NIVEAUS[niveau].btw ? cent(ontvangen / (100 + REGELS.btw) * 100) : ontvangen;
  const loon = hulp ? REGELS.loon : 0, kosten = inkoop + REGELS.huur + loon + extraKosten;
  /* Inkoopwaarde = alleen wat verkocht is. Weggegooide producten horen bij de bedrijfskosten. */
  const inkoopwaarde = verkocht * per, weg = inkoop - inkoopwaarde, bedrijfskosten = kosten - inkoopwaarde;
  /* De andere kraam verkoopt aan een deel van de mensen die niet bij jou kochten. */
  const ander = dag.ander ? Math.max(3, Math.round((klanten - verkocht) * REGELS.koopt[dag.ander / 0.5] * 0.8)) : 0;
  return { product, klanten, wil, verkocht, over: bekers - verkocht, gemist: wil - verkocht, bekers, prijs, inkoop, nieuw, ontvangen, omzet, btw: cent(ontvangen - omzet), loon, inkoopwaarde, weg, bedrijfskosten, brutowinst: cent(omzet - inkoopwaarde), ander, aandeel: verkocht / Math.max(1, verkocht + ander) * 100, uitverkocht: wil > verkocht && verkocht === bekers, kosten, winst: cent(omzet - kosten) };
}

/* Rekenmachine: ['3', '×', '2,50', '+', '10'] wordt 17,5. Keer en delen gaan voor plus en min. Een losse bewerking aan het eind telt niet mee. */
function rekenUit(rij) {
  const r = rij.map((x) => typeof x === 'string' && /^\d/.test(x) ? Number(x.replace(',', '.')) : x);
  if (typeof r[r.length - 1] === 'string') r.pop();
  const doe = { '×': (a, b) => a * b, ':': (a, b) => a / b, '+': (a, b) => a + b, '−': (a, b) => a - b };
  for (const groep of ['×:', '+−']) for (let i = 1; i < r.length;) { if (groep.includes(r[i])) r.splice(i - 1, 3, doe[r[i]](r[i - 1], r[i + 1])); else i += 2; }
  return r[0];
}
const getal = (n) => typeof n === 'string' ? n : Number.isFinite(n) ? String(Number(n.toFixed(6))).replace('.', ',').replace('-', '−') : 'Kan niet';

/* '€ 82,50', '82.5' en '82,50' zijn allemaal goed. */
function leesBedrag(tekst) {
  const t = String(tekst).replace(/[€\s]/g, '').replace(/,-$/, '').replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}

function euro(n) {
  const heel = Math.abs(n % 1) < 0.001, t = Math.abs(n).toFixed(heel ? 0 : 2).replace('.', ',');
  return (n < 0 ? '−\u00a0' : '') + '€\u00a0' + t;
}
