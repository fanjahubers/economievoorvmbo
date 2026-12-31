/* Mijn bank: één vraag per jaar, met elk spel andere getallen. Per niveau en klas een eigen stapel; klas 4 krijgt meer stappen.
   q = rekenvraag, t = theorievraag. Een vraag met 'eigen' gebruikt de getallen van je eigen bank. */
const VRAGEN = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n }), t = (v, a, o, u) => ({ v, a, o, u });
  const kies = (...l) => () => k(...l);

  const rente = () => { const b = k(1200, 1800, 2400, 3500, 4200), p = k(2, 3, 4); return q(`Een spaarder heeft ${e(b)}. De rente is ${p}% per jaar. Hoeveel rente krijgt de spaarder in een jaar?`, b * p / 100, '€', `${e(b)} : 100 × ${p} = ${e(b * p / 100)}`); };
  const eigenRente = (s) => q(`Bij jouw bank staat ${e(s.spaar)} spaargeld. Je geeft ${c(s.rente)}% rente. Hoeveel rente betaal je dit jaar aan alle spaarders samen?`, s.spaar * s.rente / 100, '€', `${e(s.spaar)} : 100 × ${c(s.rente)} = ${e(s.spaar * s.rente / 100)}`);
  const krediet = () => { const n = 12, m = k(55, 65, 90, 108, 130), kost = k(24, 36, 48, 60), l = m * n - kost; return q(`Een club leent ${e(l)} en betaalt ${n} keer ${e(m)} terug. Hoeveel zijn de kredietkosten?`, kost, '€', `${n} × ${e(m)} = ${e(m * n)}. ${e(m * n)} − ${e(l)} = ${e(kost)}`); };
  const sparen = () => { const m = k(150, 200, 250, 300), n = k(8, 9, 14, 15, 18); return q(`Een club spaart ${e(m)} per maand voor een doel van ${e(m * n)}. Hoeveel maanden duurt dat?`, n, 'maanden', `${e(m * n)} : ${e(m)} = ${n} maanden`); };
  const winst = () => { const i = k(3200, 3600, 4100), u = k(1200, 1400, 1700), o = k(500, 650, 800); return q(`Een bank krijgt ${e(i)} rente, betaalt ${e(u)} rente en heeft ${e(o)} andere kosten. Hoeveel winst is dat?`, i - u - o, '€', `${e(i)} − ${e(u)} − ${e(o)} = ${e(i - u - o)}`); };
  const totaal = () => { const m = k(85, 95, 120, 145), j = k(2, 3); return q(`Een winkel betaalt ${j} jaar lang elke maand ${e(m)} voor een lening. Hoeveel betaalt de winkel in totaal?`, m * j * 12, '€', `${j} jaar is ${j * 12} maanden. ${j * 12} × ${e(m)} = ${e(m * j * 12)}`); };
  const halfjaar = () => { const b = k(2000, 3000, 4000, 6000), p = k(2, 3, 4); return q(`Een club zet ${e(b)} een half jaar op een spaarrekening. De rente is ${p}% per jaar. Hoeveel rente krijgt de club?`, b * p / 200, '€', `Een heel jaar: ${e(b)} : 100 × ${p} = ${e(b * p / 100)}. De helft is ${e(b * p / 200)}`); };
  const procent = () => { const b = k(1500, 2000, 2500, 4000), p = k(2, 3, 4, 5); return q(`Een spaarder heeft ${e(b)} en krijgt na een jaar ${e(b * p / 100)} rente. Hoeveel procent rente is dat?`, p, '%', `${e(b * p / 100)} : ${e(b)} × 100 = ${p}%`); };
  const duurste = () => { const l = k(3000, 4000, 5000), a = k(95, 100), na = Math.ceil(l * 1.12 / a / 12) * 12, x = a * na - l; return q(`Een kapper leent ${e(l)} en betaalt ${na} maanden lang ${e(a)}. Hoeveel is de lening duurder dan zelf sparen?`, x, '€', `${na} × ${e(a)} = ${e(a * na)}. ${e(a * na)} − ${e(l)} = ${e(x)} kredietkosten`); };
  const rest = () => { const l = k(6000, 9000, 12000), p = k(5, 6, 8), r = l * 2 / 3; return q(`Een bedrijf leende ${e(l)} en heeft een derde deel afgelost. De rente is ${p}% per jaar over wat nog openstaat. Hoeveel rente betaalt het bedrijf dit jaar?`, r * p / 100, '€', `Nog open: ${e(l)} − ${e(l / 3)} = ${e(r)}. ${e(r)} : 100 × ${p} = ${e(r * p / 100)}`); };
  const samen = (jaren) => () => { const b = k(2500, 4000, 5000, 7500), p = k(1.5, 2, 2.5, 3), j = k(...jaren), f = 1 + p / 100, a = b * f ** j; return q(`${e(b)} staat ${j} jaar vast tegen ${c(p)}% samengestelde rente. Hoeveel is het dan?`, a, '€', `${e(b)} × ${c(f, 3)}${['', '', '²', '³', '⁴'][j]} = ${e(rond(a, 2))}`, 2); };
  const maand = () => { const l = k(15000, 20000, 24000, 28000), p = k(5, 7, 10), a = l * p / 1200; return q(`Een lening van ${e(l)} heeft ${p}% rente per jaar. Hoeveel rente is dat in de eerste maand?`, a, '€', `${e(l)} : 100 × ${p} = ${e(l * p / 100)} per jaar. ${e(l * p / 100)} : 12 = ${e(rond(a, 2))}`, 2); };
  const kredietPct = () => { const l = k(4000, 5000, 8000), x = k(360, 450, 520, 680), a = x / l * 100; return q(`Een lening van ${e(l)} kost in totaal ${e(x)} extra. Hoeveel procent van de lening zijn de kredietkosten?`, a, '%', `${e(x)} : ${e(l)} × 100 = ${c(a, 1)}%`, 1); };
  const groei = () => { const a = k(52000, 55000, 60000), b = a + k(3000, 4500, 7000), p = (b - a) / a * 100; return q(`Het spaargeld bij een bank groeit van ${e(a)} naar ${e(b)}. Hoeveel procent is dat?`, p, '%', `${e(b - a)} : ${e(a)} × 100 = ${c(p, 1)}%`, 1); };
  const verschil = () => { const b = k(4000, 5000, 8000), p = k(2, 3, 4), f = 1 + p / 100, a = b * f ** 3 - b - b * p * 3 / 100; return q(`${e(b)} staat 3 jaar op een rekening met ${p}% rente. Hoeveel meer levert samengestelde rente op dan enkelvoudige rente?`, a, '€', `Samengesteld: ${e(b)} × ${c(f)}³ − ${e(b)} = ${e(rond(b * f ** 3 - b, 2))}. Enkelvoudig: 3 × ${e(b * p / 100)} = ${e(b * p * 3 / 100)}. Verschil: ${e(rond(a, 2))}`, 2); };
  const vergelijk = () => { const a = k(210, 220, 230), x = k(24, 36), b = a - k(50, 60, 70), y = x + 12, l = Math.min(a * x, b * y) - 300, d = Math.abs(a * x - b * y); if (!d) return vergelijk(); return q(`Een winkel leent ${e(Math.floor(l / 100) * 100)}. Lening A: ${x} maanden ${e(a)}. Lening B: ${y} maanden ${e(b)}. Hoeveel is de goedkoopste lening in totaal goedkoper?`, d, '€', `A: ${x} × ${e(a)} = ${e(a * x)}. B: ${y} × ${e(b)} = ${e(b * y)}. Verschil: ${e(d)}`); };
  const drie = () => { const l = k(9000, 12000, 15000), p = k(5, 6, 8), n = k(1, 1), d = l / 3, a = (l + 2 * d + d) * p / 100 * n; return q(`Een bedrijf leent ${e(l)} tegen ${p}% per jaar en lost elk jaar ${e(d)} af. De rente gaat over wat aan het begin van het jaar openstaat. Hoeveel rente betaalt het bedrijf in drie jaar samen?`, a, '€', `${e(l * p / 100)} + ${e(2 * d * p / 100)} + ${e(d * p / 100)} = ${e(a)}`); };

  const waarom = kies(
    t('Waarom is de rente op een lening hoger dan de spaarrente?', 'De bank verdient aan het verschil', ['Dat moet van de gemeente', 'Spaarders lopen meer risico'], 'Van het verschil betaalt de bank zijn kosten. De rest is winst.'),
    t('Waarvan leeft een bank vooral?', 'Van het verschil tussen leenrente en spaarrente', ['Van belastinggeld', 'Van het geld van spaarders'], 'De bank betaalt spaarders rente en krijgt meer rente van wie leent.'));
  const buffer = kies(
    t('Wat is een buffer?', 'Geld achter de hand voor als er iets tegenzit', ['Geld dat je leent voor een vakantie', 'De rente op je spaarrekening'], 'Met een buffer hoef je bij pech niet te lenen.'),
    t('Een club heeft een buffer en krijgt een dure reparatie. Wat is het voordeel?', 'De club hoeft niet te lenen', ['De reparatie wordt goedkoper', 'De club krijgt meer spaarrente'], 'Wie niet leent, betaalt ook geen kredietkosten.'));
  const pand = kies(
    t('Wat is een onderpand?', 'Iets wat de bank mag verkopen als je niet betaalt', ['De rente die je elke maand betaalt', 'Het papier waarop de lening staat'], 'Bij een hypotheek is het huis het onderpand.'),
    t('Wat is de looptijd van een lening?', 'De tijd waarin je de lening terugbetaalt', ['De tijd tot de bank ja zegt', 'De tijd dat de bank open is'], 'Hoe langer de looptijd, hoe langer je rente betaalt.'));
  const risicoVraag = kies(
    t('Waarom betaalt een klant met meer risico meer rente?', 'De bank krijgt misschien niet alles terug', ['De bank vindt de klant niet aardig', 'De klant heeft meer spaargeld'], 'De hogere rente maakt het risico voor de bank goed.'),
    t('Een lening heeft een langere looptijd en een lager maandbedrag. Wat klopt meestal?', 'In totaal betaal je meer rente', ['In totaal betaal je minder rente', 'De rente is dan nul'], 'Je leent langer, dus je betaalt langer rente. Kijk naar het totaalbedrag.'));
  const inflatie = kies(
    t('De spaarrente is 2% en de prijzen stijgen met 3%. Wat gebeurt er met je spaargeld?', 'Je kunt er minder van kopen', ['Je kunt er meer van kopen', 'Het bedrag op je rekening daalt'], 'Het bedrag stijgt wel, maar de prijzen stijgen harder. Je koopkracht daalt.'),
    t('Wanneer groeit de koopkracht van je spaargeld?', 'Als de rente hoger is dan de inflatie', ['Als de inflatie hoger is dan de rente', 'Als de rente en inflatie gelijk zijn'], 'Dan komt er meer rente bij dan de prijzen stijgen.'));
  return {
    bk3: [rente, eigenRente, krediet, sparen, totaal, winst, waarom, buffer, pand],
    bk4: [eigenRente, krediet, winst, halfjaar, procent, duurste, rest, totaal, risicoVraag, pand],
    gt3: [eigenRente, samen([2]), maand, kredietPct, rest, winst, procent, risicoVraag, inflatie],
    gt4: [samen([3, 4]), maand, kredietPct, groei, verschil, vergelijk, drie, rest, inflatie],
  };
})();
/* Zes verschillende vragen per spel. Wat je vorige keer kreeg, komt zo laat mogelijk terug. */
function kiesVragen(niveau, klas) {
  const sleutel = niveau + klas, stapel = VRAGEN[sleutel], naam = `mijn-bank-vragen-${sleutel}`, oud = (haal(naam) || '').split(',').filter(Boolean).map(Number);
  const nieuw = schud(stapel.map((_, i) => i).filter((i) => !oud.includes(i))), rij = [...nieuw, ...schud(oud.filter((i) => stapel[i]))].slice(0, REGELS.jaren);
  zet(naam, rij.join(','));
  return schud(rij).map((i) => stapel[i]);
}
