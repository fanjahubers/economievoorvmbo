/* Wisselende vragen: bij elk nieuw spel andere getallen, en theorievragen op verschillende manieren gesteld.
   Sleutel = nummer van de situatie of som, bij twee niveaus met bk of gt erachter. De vaste vraag staat bij de situatie zelf.
   q = rekenvraag (getallen wisselen), t = theorievraag (komt naast de vaste vraag). */
const WISSEL = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n, r }), t = (v, a, o, u) => ({ v, a, o, u });
  return {
    'schipbk': [
      t('Wat is een nadeel van vervoer met een schip?', 'Het duurt lang', ['Er passen weinig dozen in', 'Het is per stuk heel duur'], 'Een schip is goedkoop per stuk, maar is soms weken onderweg.'),
      t('Je wilt dat je bestelling zo snel mogelijk komt. Welk vervoer kies je?', 'Een vliegtuig', ['Een schip', 'Een trein'], 'Een vliegtuig is het snelst, maar per stuk ook het duurst.')],
    'schipgt': () => { const n = k(4000, 5000, 6000, 8000), p = k(0.4, 0.5, 0.6, 0.75); return q(`Een container vervoeren kost ${e(n * p)}. Er passen ${c(n)} petten in. Hoeveel kost het vervoer per pet?`, p, '€', `${e(n * p)} : ${c(n)} = ${e(p)}`); },
    'douanebk': () => { const b = k(350, 400, 600, 750, 900), p = k(5, 10, 12); return q(`Een bestelling van buiten de EU kost ${e(b)}. Je betaalt ${p}% invoerrecht. Hoeveel euro is dat?`, b * p / 100, '€', `${e(b)} : 100 × ${p} = ${e(b * p / 100)}`); },
    'douanegt': () => { const x = k(1.1, 1.2, 1.25), b = k(300, 400, 500, 600), i = b / 10; return q(`Een bestelling kost ${c(b * x)} dollar. € 1 is ${c(x)}${/,\d$/.test(c(x)) ? '0' : ''} dollar. Daarna komt er 10% invoerrecht bij. Hoeveel euro betaal je samen?`, b + i, '€', `${c(b * x)} : ${c(x)} = ${e(b)}. Invoerrecht: ${e(i)}. Samen ${e(b + i)}.`); },
    'koersbk': () => { const x = k(1.1, 1.2, 1.25), b = k(20, 40, 60, 80); return q(`Een programma kost ${c(b * x)} dollar. € 1 is ${c(x)}${/,\d$/.test(c(x)) ? '0' : ''} dollar. Hoeveel euro betaal je?`, b, '€', `${c(b * x)} : ${c(x)} = ${e(b)}`); },
    'koersgt': () => { const [a, b] = k([1.2, 1.14], [1.2, 1.08], [1.25, 1.15], [1.2, 1.02], [1.25, 1.1]), p = (a - b) / a * 100, d = (n) => c(n) + (/,\d$/.test(c(n)) ? '0' : ''); return q(`De koers van € 1 daalt van ${d(a)} naar ${d(b)} dollar. Met hoeveel procent daalt de koers?`, p, '%', `${d(a - b)} : ${d(a)} × 100 = ${c(p)}%`); },
    'hogerbk': [
      t('Waarom heft een land soms invoerrecht?', 'Om eigen bedrijven te beschermen', ['Om spullen uit andere landen goedkoper te maken', 'Om meer te kunnen importeren'], 'Door invoerrecht worden buitenlandse spullen duurder. Dan kopen mensen eerder van eigen bedrijven.'),
      t('Het invoerrecht op telefoons gaat omlaag. Wat gebeurt er meestal met de prijs?', 'Die gaat omlaag', ['Die gaat omhoog', 'Die verandert nooit'], 'De winkel betaalt minder om telefoons in te voeren.')],
    'hogergt': () => { const b = k(400, 600, 800, 900), [x, y] = k([10, 20], [5, 15], [10, 25]), a = b * (1 + x / 100), n = b * (1 + y / 100), p = (n - a) / a * 100; return q(`Met ${x}% invoerrecht kost een bestelling ${e(a)}. Met ${y}% is dat ${e(n)}. Hoeveel procent duurder is de bestelling?`, p, '%', `${e(n - a)} : ${e(a)} × 100 = ${c(p, 1)}%`, 1); },
    'vrijbk': [
      t('Uit welk land kun je spullen halen zonder invoerrecht te betalen?', 'Polen', ['China', 'Thailand'], 'Polen zit in de EU. Binnen de EU betaal je geen invoerrecht.'),
      t('Wat is een voordeel van handel binnen de EU?', 'Je betaalt geen invoerrecht', ['Je betaalt nooit btw', 'Alles wordt gratis bezorgd'], 'De landen van de EU rekenen elkaar geen invoerrecht.')],
    'vrijgt': () => { const b = k(15, 20, 25, 30, 40), a = b * 1.1; return q(`Een rugzak kost met 10% invoerrecht ${e(a)}. Hoeveel kost hij zonder invoerrecht?`, b, '€', `${e(a)} is 110%. ${e(a)} : 110 × 100 = ${e(b)}`); },
    'retourbk': () => { const n = k(150, 200, 250, 300), p = k(8, 10, 12, 16, 20); return q(`Van de ${n} pakjes komen er ${n * p / 100} terug. Hoeveel procent is dat?`, p, '%', `${n * p / 100} : ${n} × 100 = ${p}%`); },
    'retourgt': () => { const n = k(150, 200, 250, 300), p = k(8, 10, 12, 14), m = k(3, 4, 5), r = n * p / 100; return q(`Je verkoopt ${n} pakjes. Daarvan komt ${p}% terug. Elk pakje terug kost je ${e(m)}. Hoeveel kost dat samen?`, r * m, '€', `${n} : 100 × ${p} = ${r} pakjes. ${r} × ${e(m)} = ${e(r * m)}`); },
    'nepbk': () => { const [x, y, z] = k([5, 5, 2], [4, 3, 2], [5, 3, 1], [5, 4, 3], [4, 4, 1]), s = x + y + z; return q(`Drie klanten geven ${x}, ${y} en ${z} sterren. Hoeveel sterren is dat gemiddeld?`, s / 3, 'sterren', `${x} + ${y} + ${z} = ${s}. ${s} : 3 = ${s / 3}`); },
    'nepgt': () => { const n = k(30, 40), g = k(3, 4), m = 50 - n, s = n * g + m * 5; return q(`Je hebt ${n} reviews met gemiddeld ${g} sterren. Er komen ${m} reviews met 5 sterren bij. Wat is het nieuwe gemiddelde?`, s / 50, 'sterren', `${n} × ${g} + ${m} × 5 = ${s}. ${s} : 50 = ${c(s / 50)}`); },
    'vlogbk': () => { const n = k(20, 25, 30, 40), p = k(2, 3, 4, 5); return q(`Een filmpje kost ${e(n * p)}. Je krijgt er ${n} klanten door. Hoeveel kost het per klant?`, p, '€', `${e(n * p)} : ${n} = ${e(p)}`); },
    'vloggt': () => { const p = k(2.5, 3.5, 4.5, 6), n = k(16, 20, 24, 30); return q(`Een filmpje kost ${e(n * p)}. Op elke pet verdien je ${e(p)}. Hoeveel petten moet je extra verkopen om de kosten terug te verdienen?`, n, 'petten', `${e(n * p)} : ${e(p)} = ${n} petten`); },
    'ketenbk': [
      t('Wat is de eerste stap in de productieketen van een katoenen trui?', 'Katoen plukken', ['De trui verkopen', 'De trui naaien'], 'Een keten begint bij de grondstof. Bij een trui is dat katoen.'),
      t('Wat is een productieketen?', 'Alle stappen van grondstof tot klant', ['Een rij winkels met dezelfde naam', 'Een machine in een fabriek'], 'Elk bedrijf in de keten doet een stap, tot de klant het product koopt.')],
    'ketengt': [
      t('Wat is een voordeel van specialisatie?', 'Er kan goedkoper worden gemaakt', ['Je hebt andere landen niet nodig', 'Er is geen vervoer nodig'], 'Wie zich op één ding richt, wordt er goed en snel in. Dat maakt het goedkoper.'),
      t('Wat is een nadeel als een land zich sterk specialiseert?', 'Het hangt meer af van andere landen', ['Het kan niets meer exporteren', 'De producten worden altijd slechter'], 'Andere spullen moet het land kopen in het buitenland.')],
    'rivaalbk': () => { const b = k(12, 16, 20, 24), p = k(25, 50, 75), x = b * p / 100; return q(`Een pet kost ${e(b)}. Je geeft ${p}% korting. Wat is de nieuwe prijs?`, b - x, '€', `${e(b)} : 100 × ${p} = ${e(x)} korting. ${e(b)} − ${e(x)} = ${e(b - x)}`); },
    'rivaalgt': [
      t('De euro wordt goedkoper. Wat betekent dat voor Nederlandse webshops die in Amerika verkopen?', 'Hun concurrentiepositie wordt beter', ['Hun concurrentiepositie wordt slechter', 'Er verandert niets'], 'Amerikanen betalen minder dollars voor dezelfde spullen. Ze kopen dan eerder hier.'),
      t('Wat verbetert de concurrentiepositie van een webshop?', 'Lagere kosten per product', ['Een hogere prijs dan de rest', 'Langere levertijden'], 'Met lagere kosten kun je een lagere prijs vragen dan je concurrent.')],
    'natbk': [
      t('Een Nederlandse kweker verkoopt tulpen aan Frankrijk. Wat is dit voor Nederland?', 'Export', ['Import', 'Doorvoer'], 'De tulpen gaan Nederland uit. Dat is export.'),
      t('Spullen uit China komen in Rotterdam aan en gaan meteen door naar Duitsland. Hoe heet dat?', 'Doorvoer', ['Import', 'Export'], 'De spullen blijven niet hier en veranderen niet. Dat is doorvoer.')],
    'natgt': () => { const n = k(500, 600, 800, 900), p = k(25, 40, 60, 75), x = n * p / 100; return q(`Een land exporteert voor € ${x} miljard. Het nationaal inkomen is € ${n} miljard. Hoeveel procent is de exportquote?`, p, '%', `€ ${x} miljard : € ${n} miljard × 100 = ${p}%`); },
    'drukbk': () => { const n = k(60, 70, 90, 120), p = k(4, 4.5, 5, 6); return q(`Eén pakje versturen kost ${e(p)}. Je verstuurt er ${n}. Hoeveel kost dat samen?`, n * p, '€', `${n} × ${e(p)} = ${e(n * p)}`); },
    'drukgt': () => { const o = k(1200, 1400, 1650, 1800), i = k(680, 740, 820), a = k(130, 160, 210); return q(`Je omzet is ${e(o)}. De inkoop kost ${e(i)} en de andere kosten zijn ${e(a)}. Hoeveel is je nettowinst?`, o - i - a, '€', `${e(o)} − ${e(i)} − ${e(a)} = ${e(o - i - a)}`); },
  };
})();
/* Kiest de vraag. Een theorievraag is nooit twee keer achter elkaar op dezelfde manier gesteld. */
function wissel(vast, sleutel) {
  const w = WISSEL[sleutel];
  if (!w) return vast;
  if (typeof w === 'function') return w();
  const lijst = [vast, ...w], naam = 'mijn-webshop-vorige', oud = JSON.parse(haal(naam) || '{}');
  const kan = lijst.map((_, i) => i).filter((i) => i !== oud[sleutel]), i = kan[Math.floor(Math.random() * kan.length)];
  zet(naam, JSON.stringify({ ...oud, [sleutel]: i }));
  return typeof lijst[i] === 'function' ? lijst[i]() : lijst[i];
}
