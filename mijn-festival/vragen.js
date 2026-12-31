/* Mijn festival: twee vragen per festival, met elk spel andere getallen. Per niveau en klas een eigen stapel; klas 4 krijgt meer stappen. */
const VRAGEN = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n }), t = (v, a, o, u) => ({ v, a, o, u });
  const kies = (...l) => () => k(...l);

  const omzet = (s) => { const n = bezoekers(s), p = KEUZES.prijs.o[s.plan.prijs].e; return q(`Voor jouw festival verwacht je ${c(n)} bezoekers. Een kaartje kost ${e(p)}. Hoeveel is de omzet van de kaartjes?`, n * p, '€', `${c(n)} × ${e(p)} = ${e(n * p)}`); };
  const statie = () => { const n = k(800, 1200, 2000), w = k(120, 150, 300); return q(`Op een festival zijn ${c(n)} bekers met € 1 statiegeld verkocht. Er komen ${c(n - w)} bekers terug. Hoeveel statiegeld houdt de organisator over?`, w, '€', `${c(n)} − ${c(n - w)} = ${c(w)} bekers. ${c(w)} × € 1 = ${e(w)}`); };
  const winst = () => { const o = k(13200, 14600, 16800), a = k(4200, 5100), v = k(6300, 7400); return q(`Een festival heeft ${e(o)} omzet. De artiesten kosten ${e(a)} en de andere kosten zijn ${e(v)}. Hoeveel winst is dat?`, o - a - v, '€', `${e(o)} − ${e(a)} − ${e(v)} = ${e(o - a - v)}`); };
  const persoon = () => { const n = k(400, 500, 800), p = k(12, 14, 18); return q(`Een festival kost ${e(n * p)} en er komen ${c(n)} bezoekers. Hoeveel kost het festival per bezoeker?`, p, '€', `${e(n * p)} : ${c(n)} = ${e(p)}`); };
  const korting = () => { const p = k(15, 20, 25, 30), d = k(10, 20); return q(`Een kaartje kost ${e(p)}. Wie op de fiets komt, krijgt ${d}% korting. Hoeveel betaalt een fietser?`, p * (100 - d) / 100, '€', `${e(p)} : 100 × ${d} = ${e(p * d / 100)} korting. ${e(p)} − ${e(p * d / 100)} = ${e(p * (100 - d) / 100)}`); };
  const gescheiden = () => { const a = k(800, 1200, 1500), d = k(20, 30, 40, 60); return q(`Na een festival ligt er ${c(a)} kilo afval. Daarvan wordt ${d}% gerecycled. Hoeveel kilo is dat?`, a * d / 100, 'kilo', `${c(a)} : 100 × ${d} = ${c(a * d / 100)} kilo`); };
  const minder = () => { const a = k(1500, 2000, 2500), d = k(12, 16, 20, 24), b = a * (100 - d) / 100; return q(`Vorig jaar was er ${c(a)} kilo afval. Dit jaar is dat ${c(b)} kilo. Hoeveel procent minder is dat?`, d, '%', `${c(a)} − ${c(b)} = ${c(a - b)}. ${c(a - b)} : ${c(a)} × 100 = ${d}%`); };
  const bus = () => { const n = k(6, 8, 9), p = k(180, 220, 260), z = k(40, 45, 50); return q(`Er rijden ${n} bussen met elk ${z} bezoekers. Een bus huren kost ${e(p)}. Hoeveel kost de busreis per bezoeker? `.trim(), p / z, '€', `${n} × ${e(p)} = ${e(n * p)}. ${n} × ${z} = ${c(n * z)} bezoekers. ${e(n * p)} : ${c(n * z)} = ${e(rond(p / z, 2))}`, 2); };
  const quitte = () => { const p = k(15, 20, 25), v = k(3, 5), n = k(300, 400, 600); return q(`Een kaartje kost ${e(p)}. Per bezoeker ben je ${e(v)} kwijt. De vaste kosten zijn ${e(n * (p - v))}. Hoeveel bezoekers heb je nodig om geen verlies te maken?`, n, 'bezoekers', `Per bezoeker houd je ${e(p)} − ${e(v)} = ${e(p - v)} over. ${e(n * (p - v))} : ${e(p - v)} = ${c(n)}`); };
  const maatschap = () => { const a = k(8500, 9000, 12000), b = k(700, 900), d = k(400, 600, 850); return q(`Een festival kost de organisator ${e(a)}. De schade aan het park is ${e(b)} en de overlast voor de buurt ${e(d)}. De organisator betaalt die schade niet. Hoeveel zijn de maatschappelijke kosten?`, a + b + d, '€', `Kosten van de organisator + kosten voor anderen: ${e(a)} + ${e(b)} + ${e(d)} = ${e(a + b + d)}`); };
  const extern = () => { const n = k(500, 600, 800), p = k(1.5, 2, 2.5), a = k(8000, 9500); return q(`Een festival kost de organisator ${e(a)}. Elke bezoeker veroorzaakt ${e(p)} schade aan het milieu. Er komen ${c(n)} bezoekers. Hoeveel zijn de maatschappelijke kosten?`, a + n * p, '€', `${c(n)} × ${e(p)} = ${e(n * p)}. ${e(a)} + ${e(n * p)} = ${e(a + n * p)}`); };
  const heffing = () => { const kg = k(900, 1200, 1600), p = k(0.25, 0.35, 0.45), d = k(25, 40); return q(`De gemeente vraagt ${e(p)} milieuheffing per kilo afval. Een festival had ${c(kg)} kilo, maar maakt nu ${d}% minder. Hoeveel heffing betaalt het nu?`, kg * (100 - d) / 100 * p, '€', `${c(kg)} : 100 × ${100 - d} = ${c(kg * (100 - d) / 100)} kilo. Keer ${e(p)} = ${e(kg * (100 - d) / 100 * p)}`); };
  const heffing1 = () => { const kg = k(400, 600, 800), p = k(0.25, 0.5); return q(`De gemeente vraagt ${e(p)} milieuheffing per kilo afval. Een festival heeft ${c(kg)} kilo afval. Hoeveel heffing is dat?`, kg * p, '€', `${c(kg)} × ${e(p)} = ${e(kg * p)}`); };
  const subsidie = () => { const a = k(3000, 4000, 6000), d = k(20, 25, 30), g = k(1800, 2000); return q(`Schone stroom kost ${e(a)}. De gemeente betaalt ${d}% subsidie. Een dieselgenerator kost ${e(g)}. Hoeveel duurder is schone stroom dan nog?`, a * (100 - d) / 100 - g, '€', `${e(a)} : 100 × ${d} = ${e(a * d / 100)} subsidie. ${e(a)} − ${e(a * d / 100)} − ${e(g)} = ${e(a * (100 - d) / 100 - g)}`); };
  const stijging = () => { const a = k(1400, 1700, 2300), b = a + k(150, 250, 380), p = (b - a) / a * 100; return q(`De beveiliging kostte vorig jaar ${e(a)} en nu ${e(b)}. Hoeveel procent is de prijs gestegen?`, p, '%', `${e(b - a)} : ${e(a)} × 100 = ${c(p, 1)}%`, 1); };
  const btw = () => { const p = k(15, 20, 25, 35), a = p / 1.09; return q(`Een kaartje kost ${e(p)}, met 9% btw erbij. Hoeveel is de prijs zonder btw?`, a, '€', `${e(p)} : 109 × 100 = ${e(rond(a, 2))}`, 2); };
  const terugkomst = () => { const n = k(1400, 1800, 2300), r = k(1150, 1270, 1330), p = r / n * 100; return q(`Van de ${c(n)} statiegeldbekers komen er ${c(r)} terug. Hoeveel procent is dat?`, p, '%', `${c(r)} : ${c(n)} × 100 = ${c(p, 1)}%`, 1); };

  const statiegeld = kies(
    t('Waarom werkt statiegeld goed tegen zwerfafval?', 'Mensen krijgen geld terug als ze inleveren', ['Bekers worden er sterker van', 'Drinken wordt er gratis van'], 'Wat geld waard is, gooi je minder snel weg.'),
    t('Wat is statiegeld?', 'Geld dat je terugkrijgt als je de verpakking inlevert', ['Belasting op eten en drinken', 'De huur voor een kraam op het festival'], 'Je betaalt het bij het kopen en krijgt het terug bij het inleveren.'));
  const recyclen = kies(
    t('Wat is recyclen?', 'Afval gebruiken om iets nieuws te maken', ['Afval verbranden', 'Afval naar een ander land sturen'], 'Van oude flesjes maken ze bijvoorbeeld nieuwe flesjes.'),
    t('Welke keuze is het meest duurzaam?', 'Bekers die je vaak opnieuw gebruikt', ['Bekers die je na één keer weggooit', 'Voor elk drankje twee bekers'], 'Duurzaam betekent dat mensen later er ook nog goed kunnen leven.'));
  const overheid = kies(
    t('Wat wil de gemeente bereiken met een milieuheffing?', 'Dat vervuilen duurder wordt, dus minder gebeurt', ['Dat er meer afval komt', 'Dat kaartjes goedkoper worden'], 'Een heffing maakt slecht gedrag duurder. Een subsidie maakt goed gedrag goedkoper.'),
    t('Waarom geeft de gemeente subsidie voor schone stroom?', 'Dan kiezen meer mensen voor schone stroom', ['Dan wordt vieze stroom goedkoper', 'Dan hoeft niemand meer te betalen'], 'Met subsidie wordt de schone keuze goedkoper.'));
  const schade = kies(
    t('Wat is een voorbeeld van milieuschade door een festival?', 'Het gras en de lucht worden vuiler', ['De artiest zingt vals', 'De kaartjes zijn uitverkocht'], 'Milieuschade is schade aan de natuur, zoals afval en uitstoot.'),
    t('Wie betaalt als een organisator zijn afval laat liggen?', 'De gemeente, dus alle inwoners samen', ['Niemand, afval verdwijnt vanzelf', 'Alleen de artiest'], 'De gemeente ruimt op van belastinggeld.'));
  const effect = kies(
    t('Wat is een extern effect?', 'Een gevolg voor anderen dat niet in de prijs zit', ['De winst die een ander bedrijf maakt', 'De prijs die je in het buitenland betaalt'], 'De buurt heeft last van het lawaai, maar krijgt daar niets voor.'),
    t('Welk voorbeeld is een positief extern effect?', 'De buurt geniet mee van het mooie park', ['De buurt slaapt slecht door de muziek', 'De organisator maakt veel winst'], 'Anderen hebben er voordeel van, zonder dat ze ervoor betalen.'));
  const vervuiler = kies(
    t('De vervuiler betaalt. Welke maatregel past daarbij?', 'Een heffing per kilo afval', ['Een subsidie voor elke bezoeker', 'Een hogere belasting voor iedereen'], 'Wie meer vervuilt, betaalt meer.'),
    t('Een bedrijf moet milieuheffing betalen. Wat gebeurt er met het verschil tussen eigen en maatschappelijke kosten?', 'Dat wordt kleiner', ['Dat wordt groter', 'Dat blijft altijd gelijk'], 'Door de heffing betaalt het bedrijf een deel van de schade zelf.'));
  return {
    bk3: [omzet, statie, winst, persoon, gescheiden, heffing1, statiegeld, recyclen, overheid, schade],
    bk4: [omzet, winst, korting, minder, quitte, gescheiden, subsidie, heffing1, overheid, schade],
    gt3: [omzet, korting, minder, maatschap, quitte, stijging, terugkomst, bus, overheid, effect],
    gt4: [extern, heffing, subsidie, quitte, stijging, btw, bus, terugkomst, effect, vervuiler],
  };
})();
/* Zes verschillende vragen per spel. Wat je vorige keer kreeg, komt zo laat mogelijk terug. */
function kiesVragen(niveau, klas) {
  const sleutel = niveau + klas, stapel = VRAGEN[sleutel], naam = `mijn-festival-vragen-${sleutel}`, oud = (haal(naam) || '').split(',').filter(Boolean).map(Number);
  const nieuw = schud(stapel.map((_, i) => i).filter((i) => !oud.includes(i))), rij = [...nieuw, ...schud(oud.filter((i) => stapel[i]))].slice(0, REGELS.rondes * 2);
  zet(naam, rij.join(','));
  return schud(rij).map((i) => stapel[i]);
}
