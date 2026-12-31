/* Wisselende vragen: bij elk nieuw spel andere getallen, en theorievragen op verschillende manieren gesteld.
   Sleutel = nummer van de situatie of som, bij twee niveaus met bk of gt erachter. De vaste vraag staat bij de situatie zelf.
   q = rekenvraag (getallen wisselen), t = theorievraag (komt naast de vaste vraag). */
const WISSEL = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n, r }), t = (v, a, o, u) => ({ v, a, o, u });
  return {
    '1bk': () => { const a = k(450000, 500000, 600000), b = k(280000, 310000, 350000); return q(`Het zwembad kost ${e(a)} per jaar. De kaartjes leveren ${e(b)} op. Hoeveel legt de gemeente bij?`, a - b, '€', `${e(a)} − ${e(b)} = ${e(a - b)}`); },
    '1gt': () => { const a = k(8, 10, 12), b = k(4, 5, 6), p = b / a * 100; return q(`Eén bezoek kost de gemeente ${e(a)}. Een kaartje kost ${e(b)}. Hoeveel procent van de kosten betaalt de bezoeker?`, p, '%', `${e(b)} : ${e(a)} × 100 = ${c(p, 1)}%`, 1); },
    '2bk': [
      t('Waar gaat de btw naartoe?', 'Naar het Rijk', ['Naar de gemeente', 'Naar de winkel'], 'Btw is een belasting van het Rijk. De winkel betaalt hem door.'),
      t('Wie bepaalt hoe hoog de afvalstoffenheffing is?', 'De gemeente', ['Het Rijk', 'De Europese Unie'], 'De afvalstoffenheffing is een belasting van de gemeente.')],
    '2gt': () => { const a = k(60, 75, 80, 120), p = k(40, 55, 60, 65), b = a * p / 100; return q(`De gemeente heeft € ${a} miljoen aan inkomsten. Daarvan komt € ${c(b)} miljoen van het Rijk. Hoeveel procent is dat?`, p, '%', `€ ${c(b)} miljoen : € ${a} miljoen × 100 = ${p}%`); },
    '3bk': [
      t('Welk voorbeeld is een collectief goed?', 'Een dijk', ['Een telefoon', 'Een pizza'], 'Een dijk beschermt iedereen. Een telefoon of pizza koop je voor jezelf.'),
      t('Wat hoort bij een collectief goed?', 'Iedereen kan er gebruik van maken', ['Je koopt het in een winkel', 'Alleen wie betaalt, mag het gebruiken'], 'Een collectief goed is er voor iedereen. De overheid betaalt het met belasting.')],
    '3gt': [
      t('Wat is een kenmerk van een zuiver collectief goed?', 'Je kunt niemand uitsluiten', ['Het maakt altijd winst', 'Je betaalt per keer'], 'Ook wie niet betaalt, heeft er iets aan. Daarom regelt de overheid het.'),
      t('Waarom verkoopt een bedrijf geen straatverlichting aan losse mensen?', 'Ook wie niet betaalt, heeft er licht van', ['Lampen zijn te goedkoop', 'Bedrijven mogen geen stroom gebruiken'], 'Je kunt niemand uitsluiten. Een bedrijf verdient er dus niets aan.')],
    '4bk': [
      t('De overheid wil dat meer mensen zonnepanelen kopen. Wat helpt?', 'Subsidie geven', ['Een heffing op zonnepanelen', 'De btw op stroom afschaffen'], 'Met subsidie worden zonnepanelen goedkoper. Dan kopen meer mensen ze.'),
      t('Op sigaretten zit extra belasting. Waarom doet de overheid dat?', 'Dan roken minder mensen', ['Dan verkopen winkels meer', 'Dan worden sigaretten goedkoper'], 'Door de belasting zijn sigaretten duurder. Zo stuurt de overheid gedrag.')],
    '4gt': () => { const l = k(48000, 52000, 55000), n = k(2, 3, 4), j = k(3, 4, 5); return q(`Een toezichthouder kost ${e(l)} per jaar. De gemeente neemt er ${n} aan. Hoeveel kost dat in ${j} jaar?`, l * n * j, '€', `${n} × ${e(l)} × ${j} = ${e(l * n * j)}`); },
    '5bk': () => { const b = k(150000, 200000, 250000, 300000), j = k(4, 5, 6, 8); return q(`Isoleren kost ${e(b * j)} en bespaart ${e(b)} per jaar. Na hoeveel jaar heb je het terug?`, j, 'jaar', `${e(b * j)} : ${e(b)} = ${j} jaar`); },
    '5gt': () => { const a = k(2, 2.5, 4), p = k(15, 20, 30, 40), b = a * (1 + p / 100); return q(`De energierekening stijgt van € ${c(a)} miljoen naar € ${c(b)} miljoen. Hoeveel procent is dat?`, p, '%', `€ ${c(b - a)} miljoen : € ${c(a)} miljoen × 100 = ${p}%`); },
    '6bk': () => { const a = k(64, 78, 85, 92), x = k(2, 3, 4, 5); return q(`Een gemeente verwacht € ${a} miljoen aan inkomsten en € ${a + x} miljoen aan uitgaven. Hoeveel miljoen is het tekort?`, x, 'miljoen', `€ ${a + x} miljoen − € ${a} miljoen = € ${x} miljoen`); },
    '6gt': [
      t('Wat is de staatsschuld?', 'Alle schulden van het Rijk samen', ['Het tekort van één jaar', 'De belasting die nog betaald moet worden'], 'De staatsschuld is alles wat het Rijk nog moet terugbetalen.'),
      t('De overheid geeft in een jaar minder uit dan er binnenkomt. Hoe heet dat?', 'Een begrotingsoverschot', ['Een begrotingstekort', 'Een staatsschuld'], 'Er blijft geld over. Dat is een overschot.'),
      t('Het Rijk heeft een begrotingstekort en leent geld. Wat gebeurt er met de staatsschuld?', 'Die stijgt', ['Die daalt', 'Die blijft gelijk'], 'Het geleende geld komt bij de schulden. De staatsschuld stijgt.')],
    '7bk': [
      t('Een fabriek maakt de lucht vies. Wie heeft daar last van, zonder dat de fabriek ervoor betaalt?', 'De mensen in de buurt', ['De baas van de fabriek', 'De bank'], 'De schade voor de buurt zit niet in de prijs van het product.'),
      t('Welke kosten betaalt een bedrijf wél zelf?', 'Het loon van het personeel', ['De drukte op de weg', 'De stank voor de buurt'], 'Loon is een kostenpost van het bedrijf. Van drukte en stank hebben anderen last.')],
    '7gt': () => { const a = k(300, 400, 500, 600), p = k(5, 10, 12, 15, 20), b = a * p / 100; return q(`Er zijn ${a} werklozen. Het bedrijf neemt er ${b} aan. Met hoeveel procent daalt het aantal werklozen?`, p, '%', `${b} : ${a} × 100 = ${p}%`); },
    '8bk': () => { const m = k(24, 27, 29, 32, 36); return q(`Een gezin betaalt ${e(12 * m)} afvalstoffenheffing per jaar. Hoeveel is dat per maand?`, m, '€', `${e(12 * m)} : 12 = ${e(m)}`); },
    '8gt': [
      t('Wie meer verdient, betaalt meer belasting. Bij welk beginsel hoort dat?', 'Draagkrachtbeginsel', ['Profijtbeginsel', 'Spaarbeginsel'], 'Wie meer kan dragen, betaalt meer. Dat is het draagkrachtbeginsel.'),
      t('Wat is een voorbeeld van het profijtbeginsel?', 'Betalen voor een paspoort', ['Hogere belasting bij een hoger inkomen', 'Kinderbijslag'], 'Je betaalt voor iets wat je zelf gebruikt. Dat is het profijtbeginsel.')],
    '9bk': () => { const d = k(36, 42, 45, 54), n = k(8, 10, 12); return q(`Een rekening van ${e(d * n)} mag je betalen in ${n} gelijke delen. Hoeveel is één deel?`, d, '€', `${e(d * n)} : ${n} = ${e(d)}`); },
    '9gt': () => { const w = k(240000, 280000, 320000, 350000), p = k(0.1, 0.2); return q(`De ozb is ${c(p)}% van de woz-waarde. Een huis is ${e(w)} waard. Hoeveel ozb betaalt de eigenaar?`, w * p / 100, '€', `${e(w)} : 100 × ${c(p)} = ${e(w * p / 100)}`); },
    '10bk': () => { const a = k(750000, 800000, 900000), s = k(350000, 400000), z = k(180000, 220000, 250000); return q(`De kleedkamers kosten ${e(a)}. De club krijgt ${e(s)} subsidie en heeft zelf ${e(z)}. Hoeveel is er nog nodig?`, a - s - z, '€', `${e(a)} − ${e(s)} − ${e(z)} = ${e(a - s - z)}`); },
    '10gt': () => { const a = k(150, 180, 200, 240), p = k(5, 10, 15), b = a * (1 - p / 100); return q(`Door de subsidie daalt de contributie van ${e(a)} naar ${e(b)}. Hoeveel procent is dat?`, p, '%', `${e(a - b)} : ${e(a)} × 100 = ${p}%`); },
  };
})();
/* Kiest de vraag. Een theorievraag is nooit twee keer achter elkaar op dezelfde manier gesteld. */
function wissel(vast, sleutel) {
  const w = WISSEL[sleutel];
  if (!w) return vast;
  if (typeof w === 'function') return w();
  const lijst = [vast, ...w], naam = 'mijn-gemeente-vorige', oud = JSON.parse(haal(naam) || '{}');
  const kan = lijst.map((_, i) => i).filter((i) => i !== oud[sleutel]), i = kan[Math.floor(Math.random() * kan.length)];
  zet(naam, JSON.stringify({ ...oud, [sleutel]: i }));
  return typeof lijst[i] === 'function' ? lijst[i]() : lijst[i];
}
