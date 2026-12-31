/* Wisselende vragen: bij elk nieuw spel andere getallen, en theorievragen op verschillende manieren gesteld.
   Sleutel = nummer van de situatie of som, bij twee niveaus met bk of gt erachter. De vaste vraag staat bij de situatie zelf.
   q = rekenvraag (getallen wisselen), t = theorievraag (komt naast de vaste vraag). */
const WISSEL = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n, r }), t = (v, a, o, u) => ({ v, a, o, u });
  return {
    '1bk': [
      t('Je krijgt rente over je spaargeld. Wat voor inkomen is dat?', 'Inkomen uit bezit', ['Inkomen uit arbeid', 'Inkomen van de overheid'], 'Rente krijg je omdat je geld hebt. Dat is inkomen uit bezit.'),
      t('Wat is een voorbeeld van inkomen uit arbeid?', 'Je loon van de supermarkt', ['Rente op je spaarrekening', 'Zorgtoeslag'], 'Voor loon moet je werken. Dat is inkomen uit arbeid.'),
      t('Je krijgt een basisbeurs. Van wie komt dat inkomen?', 'Van de overheid', ['Van een werkgever', 'Van de bank'], 'DUO hoort bij de overheid. Een beurs is dus inkomen van de overheid.')],
    '1gt': [
      t('Een arts verdient meer dan een hulp in de keuken. Wat is de belangrijkste oorzaak?', 'Verschil in scholing', ['Verschil in leeftijd', 'Verschil in bezit'], 'Voor arts moet je jaren studeren. De oorzaak is scholing.'),
      t('Iemand van 16 krijgt een lager minimumloon dan iemand van 21. Welke oorzaak van inkomensverschil is dat?', 'Leeftijd', ['Scholing', 'Bezit'], 'Het minimumjeugdloon hangt af van je leeftijd.'),
      t('Iemand krijgt huur voor een huis dat hij verhuurt. Welke oorzaak van inkomensverschil is dat?', 'Bezit', ['Scholing', 'Leeftijd'], 'Wie een huis verhuurt, krijgt inkomen uit bezit.')],
    '2bk': () => { const u = k(6, 8, 9, 10, 12), l = k(6.12, 7.65); return q(`Je werkt ${u} uur voor ${e(l)} per uur. Hoeveel verdien je per week?`, u * l, '€', `${u} × ${e(l)} = ${e(u * l)}`); },
    '2gt': () => { const [a, b, x, y] = k([17, 7.65, 18, 9.56], [16, 6.12, 17, 7.65], [18, 9.56, 19, 11.47], [19, 11.47, 20, 13.38]), p = (y - b) / b * 100; return q(`Op je ${x}e stijgt het minimumloon van ${e(b)} naar ${e(y)} per uur. Hoeveel procent is dat?`, p, '%', `(${e(y)} − ${e(b)}) : ${e(b)} × 100 = ${c(p, 1)}%`, 1); },
    '3bk': () => { const m = k(25, 35, 40, 45, 60, 75, 80); return q(`Je spaart ${e(m)} per maand. Hoeveel is dat per jaar?`, 12 * m, '€', `12 × ${e(m)} = ${e(12 * m)}`); },
    '3gt': () => { const b = k(800, 900, 1200, 1500, 1800, 2400), p = k(1.5, 2, 2.5, 3), j = k(2, 3), f = 1 + p / 100, a = b * f ** j; return q(`${e(b)} staat ${j} jaar vast tegen ${c(p)}% samengestelde rente. Hoeveel heb je daarna?`, a, '€', `${e(b)} × ${c(f, 3)}${j === 2 ? '²' : '³'} = ${e(a)}`, 2); },
    '26bk': () => { const m = k(30, 40, 50, 60), n = k(8, 9, 11, 12, 14); return q(`Een laptop kost ${e(m * n)}. Je spaart ${e(m)} per maand. Hoeveel maanden duurt dat?`, n, 'maanden', `${e(m * n)} : ${e(m)} = ${n} maanden`); },
    '26gt': () => { const b = k(450, 500, 550, 600, 650, 700), a = b / 121 * 100; return q(`Een laptop kost ${e(b)} met 21% btw. Wat is de prijs zonder btw?`, a, '€', `${e(b)} : 121 × 100 = ${e(a)}`, 2); },
    '27bk': () => { const a = k(220, 240, 260, 290, 310), b = k(75, 80, 85, 95); return q(`Een origineel scherm kost ${e(a)}, een ander scherm ${e(b)}. Hoeveel scheelt dat?`, a - b, '€', `${e(a)} − ${e(b)} = ${e(a - b)}`); },
    '27gt': () => { const a = k(200, 250, 300), p = k(60, 64, 68, 70, 72), b = a - a * p / 100; return q(`Een origineel scherm kost ${e(a)}, een ander scherm ${e(b)}. Hoeveel procent goedkoper is het andere scherm?`, p, '%', `${e(a - b)} : ${e(a)} × 100 = ${p}%`); },
    '28bk': () => { const n = k(3, 4, 5, 6), p = k(90, 110, 120, 130, 140); return q(`Een huisje kost ${e(n * p)} voor ${n} personen. Hoeveel betaalt ieder?`, p, '€', `${e(n * p)} : ${n} = ${e(p)}`); },
    '28gt': () => { const n = k(4, 5, 6), h = n * (n - 1) * k(20, 30, 40), a = h / n, b = h / (n - 1); return q(`Een huisje kost ${e(h)} voor ${n} personen. Eén vriend zegt af. Hoeveel moet ieder nu extra betalen?`, b - a, '€', `Eerst: ${e(h)} : ${n} = ${e(a)}. Nu: ${e(h)} : ${n - 1} = ${e(b)}. Verschil: ${e(b - a)}`); },
    '4bk': () => { const p = k(158, 164, 169, 173, 177, 182); return q(`Je premie is ${e(p)} per maand. Hoeveel is dat per jaar?`, 12 * p, '€', `12 × ${e(p)} = ${e(12 * p)}`); },
    '4gt': () => { const a = k(150, 160, 200), i = k(102, 104, 106, 108, 110), b = a * i / 100; return q(`De premie stijgt van ${e(a)} naar ${e(b)}. Wat is het nieuwe indexcijfer? (${e(a)} = 100)`, i, '', `${e(b)} : ${e(a)} × 100 = ${i}`); },
    '5bk': () => { const p = k(85, 95, 110, 125, 140); return q(`Je krijgt ${e(p)} toeslag per maand. Hoeveel is dat per jaar?`, 12 * p, '€', `12 × ${e(p)} = ${e(12 * p)}`); },
    '5gt': [
      t('Wat betekent nivelleren?', 'Inkomensverschillen worden kleiner', ['Inkomensverschillen worden groter', 'Alle prijzen worden hoger'], 'Bij nivelleren komen hoge en lage inkomens dichter bij elkaar.'),
      t('Welke maatregel maakt inkomensverschillen kleiner?', 'Hogere toeslagen voor lage inkomens', ['Lagere belasting voor hoge inkomens', 'Hogere btw op eten'], 'Lage inkomens krijgen er iets bij. Dat is nivelleren.'),
      t('Hoge inkomens gaan minder belasting betalen en lage inkomens niet. Hoe heet dat?', 'Denivelleren', ['Nivelleren', 'Bezuinigen'], 'De verschillen worden groter. Dat heet denivelleren.')],
    '6bk': () => { const m = k(3, 6, 9, 10, 12); return q(`De basisbeurs is € 110,76 per maand als je thuis woont. Hoeveel krijg je in ${m} maanden?`, m * 110.76, '€', `${m} × € 110,76 = ${e(m * 110.76)}`); },
    '6gt': () => { const m = k(3, 6, 9, 10, 12); return q(`De basisbeurs is € 110,76 per maand als je thuis woont en € 361,44 op kamers. Hoeveel scheelt dat in ${m} maanden?`, m * 250.68, '€', `€ 361,44 − € 110,76 = € 250,68. ${m} × € 250,68 = ${e(m * 250.68)}`); },
    '7bk': () => { const b = k(350, 420, 480, 560, 640), h = k(18, 24, 32, 45); return q(`Je brutoloon is ${e(b)}. De loonheffing is ${e(h)}. Hoeveel is je nettoloon?`, b - h, '€', `${e(b)} − ${e(h)} = ${e(b - h)}`); },
    '7gt': () => { const b = k(300, 400, 500, 600), p = k(4, 5, 6, 8, 9), h = b * p / 100; return q(`Je brutoloon is ${e(b)}. De loonheffing is ${e(h)}. Hoeveel procent is dat?`, p, '%', `${e(h)} : ${e(b)} × 100 = ${p}%`); },
    '8bk': [
      t('Welk voorbeeld is een collectieve voorziening?', 'De politie', ['Een bioscoop', 'Een sportschool'], 'De politie is er voor iedereen en wordt samen betaald.'),
      t('Wie betaalt een collectieve voorziening, zoals een weg?', 'Iedereen samen, via de belasting', ['Alleen wie hem gebruikt', 'De winkels in de buurt'], 'Collectieve voorzieningen betalen we samen met belasting.')],
    '8gt': [
      t('Wie maakt samen met het parlement de wetten?', 'De regering', ['De rechters', 'De gemeenten'], 'De regering en het parlement maken samen de wetten.'),
      t('Waaruit bestaat het parlement?', 'De Eerste en de Tweede Kamer', ['De koning en de ministers', 'De burgemeesters'], 'De Eerste en Tweede Kamer vormen samen het parlement.'),
      t('Welke taak heeft de Tweede Kamer?', 'De regering controleren', ['Straffen geven', 'De koning kiezen'], 'De Tweede Kamer controleert de regering en stemt over wetten.')],
    '29bk': () => { const l = k(64, 66, 68, 70, 72), n = k(20, 25, 30, 35); return q(`Een rijles kost ${e(l)}. Je neemt ${n} lessen. Hoeveel kost dat samen?`, l * n, '€', `${n} × ${e(l)} = ${e(l * n)}`); },
    '29gt': () => { const l = k(65, 68, 70, 72), n = k(20, 25, 30), a = l * n, w = k(90, 110, 130, 150), p = w / a * 100; return q(`${n} losse lessen kosten ${e(a)}. Een pakket kost ${e(a - w)}. Hoeveel procent goedkoper is het pakket?`, p, '%', `${e(w)} : ${e(a)} × 100 = ${c(p, 1)}%`, 1); },
    '9bk': () => { const m = k(12, 24), b = k(28, 34, 39, 43, 47); return q(`Je betaalt ${m} maanden ${e(b)}. Hoeveel is dat in totaal?`, m * b, '€', `${m} × ${e(b)} = ${e(m * b)}`); },
    '9gt': () => { const m = k(35, 38, 41, 43, 46), a = 24 * m, l = a - k(60, 72, 84, 96), p = (a - l) / l * 100; return q(`Los kopen kost ${e(l)}. Het abonnement met toestel kost ${e(a)}. Hoeveel procent is dat duurder?`, p, '%', `${e(a - l)} : ${e(l)} × 100 = ${c(p, 1)}%`, 1); },
    '10bk': () => { const n = k(2, 3, 4), p = k(45, 60, 70, 85), b = k(12.5, 15, 17.5); return q(`Je koopt ${n} jassen van ${e(p)}. Omdat je te laat betaalt, komt er ${e(b)} bij. Hoeveel betaal je samen?`, n * p + b, '€', `${n} × ${e(p)} + ${e(b)} = ${e(n * p + b)}`); },
    '10gt': () => { const b = k(65, 75, 80, 90, 110), a = b / 121 * 100; return q(`Een jas kost ${e(b)} met 21% btw. Wat is de prijs zonder btw?`, a, '€', `${e(b)} : 121 × 100 = ${e(a)}`, 2); },
    '11bk': () => { const m = k(18, 20, 22, 25), n = k(3, 4, 5), l = m + k(6, 8, 10); return q(`Een jaarcontract kost ${e(12 * m)}. Je stopt al na ${n} maanden. Per maand opzegbaar had je ${e(n * l)} betaald. Hoeveel scheelt dat?`, 12 * m - n * l, '€', `${e(12 * m)} − ${e(n * l)} = ${e(12 * m - n * l)}`); },
    '11gt': () => { const a = k(20, 25, 40), p = k(20, 40, 60, 80), b = a * (1 + p / 100); return q(`${e(b)} in plaats van ${e(a)} per maand. Hoeveel procent is dat duurder?`, p, '%', `${e(b - a)} : ${e(a)} × 100 = ${p}%`); },
    '12bk': () => { const b = k(130, 185, 240, 275, 320); return q(`Je eigen risico is € 400 per jaar. Je betaalde al ${e(b)}. Hoeveel eigen risico is er nog over?`, 400 - b, '€', `€ 400 − ${e(b)} = ${e(400 - b)}`); },
    '12gt': () => { const b = k(210, 265, 290, 320, 345), r = k(220, 250, 310, 480); return q(`Je eigen risico is € 400 en je betaalde al ${e(b)}. In hetzelfde jaar komt er een rekening van ${e(r)} bij. Hoeveel betaal je daarvan zelf?`, 400 - b, '€', `€ 400 − ${e(b)} = ${e(400 - b)}. De rest betaalt de verzekering.`); },
    '13bk': () => { const m = k(3, 4, 5, 6), j = k(3, 4, 5, 6); return q(`Een verzekering kost ${e(m)} per maand. Hoeveel betaal je in ${j} jaar?`, m * 12 * j, '€', `${j} × 12 = ${12 * j} maanden. ${12 * j} × ${e(m)} = ${e(m * 12 * j)}`); },
    '13gt': () => { const m = k(4, 5), j = k(7.5, 8, 10, 12.5), b = 12 * m * j; return q(`Een verzekering kost ${e(m)} per maand. Na hoeveel jaar heb je ${e(b)} aan premie betaald?`, j, 'jaar', `12 × ${e(m)} = ${e(12 * m)} per jaar. ${e(b)} : ${e(12 * m)} = ${c(j)} jaar`); },
    '14bk': () => { const m = k(12, 14, 16, 18, 22); return q(`Je krijgt ${e(12 * m)} terug. Dat verdeel je over 12 maanden. Hoeveel is dat per maand?`, m, '€', `${e(12 * m)} : 12 = ${e(m)}`); },
    '14gt': [
      t('Welke belasting is een indirecte belasting?', 'Btw', ['Loonheffing', 'Inkomstenbelasting'], 'Btw zit in de prijs. De winkel betaalt hem door aan de Belastingdienst. Dat is indirect.'),
      t('Wat is een directe belasting?', 'Belasting die je betaalt over je inkomen', ['Belasting die in de prijs van een product zit', 'Belasting die alleen winkels betalen'], 'Een directe belasting gaat rechtstreeks van jou naar de overheid, zoals loonheffing.'),
      t('Op benzine zit accijns. Wat voor belasting is dat?', 'Een indirecte belasting', ['Een directe belasting', 'Een premie'], 'Accijns zit in de prijs. Dat is een indirecte belasting.')],
    '30bk': () => { const m = k(45, 55, 65, 70), n = k(8, 9, 11, 12); return q(`Een reis kost ${e(m * n)}. Je spaart ${e(m)} per maand. Hoeveel maanden duurt dat?`, n, 'maanden', `${e(m * n)} : ${e(m)} = ${n} maanden`); },
    '30gt': () => { const b = k(580, 620, 650, 690, 740), p = k(4, 6, 7, 8), a = b / (100 + p) * 100; return q(`Een reis kost nu ${e(b)}. Dat is ${p}% meer dan vorig jaar. Wat kostte de reis vorig jaar?`, a, '€', `${e(b)} : ${100 + p} × 100 = ${e(a)}`, 2); },
    '31bk': [
      t('Waar heb je de minste kans om je geld te verliezen?', 'Een spaarrekening', ['Aandelen', 'Crypto'], 'Op een spaarrekening is het risico klein. De rente is dan ook lager.'),
      t('Iemand biedt je heel veel winst “zonder risico”. Wat klopt?', 'Dat kan niet, dus pas op', ['Dat kan bij crypto altijd', 'Dat is een gewone spaarrekening'], 'Veel winst zonder risico bestaat niet. Vaak is het oplichting.')],
    '31gt': () => { const b = k(300, 400, 500, 750), p = k(4, 5, 6, 7), j = k(2, 3), a = b * (1 + p / 100) ** j; return q(`Je belegt ${e(b)}. Je geld groeit ${j} jaar lang met ${p}% per jaar. Hoeveel heb je daarna?`, a, '€', `${e(b)} × ${c(1 + p / 100)}${j === 2 ? '²' : '³'} = ${e(a)}`, 2); },
    '17bk': () => { const m = k(3, 6, 8, 10, 12); return q(`Je leent € 241,27 per maand. Hoeveel is dat in ${m} maanden?`, m * 241.27, '€', `${m} × € 241,27 = ${e(m * 241.27)}`); },
    '17gt': () => { const b = k(2400, 2895, 3350, 4825, 5790), a = b * 0.027; return q(`Je schuld is ${e(b)}. De rente is 2,70% per jaar. Hoeveel rente is dat over een heel jaar?`, a, '€', `${e(b)} : 100 × 2,7 = ${e(a)}`, 2); },
    '20bk': () => { const j = k(2, 3, 4); return q(`Een hbo-opleiding duurt ${j} jaar en kost € 2.771 per jaar. Hoeveel collegegeld is dat samen?`, j * 2771, '€', `${j} × € 2.771 = ${e(j * 2771)}`); },
    '20gt': () => { const a = k(2000, 2200, 2400, 2500), p = k(10, 15, 20, 25, 30), b = a * (1 + p / 100); return q(`Je startloon is ${e(a)} met mbo of ${e(b)} met hbo. Hoeveel procent is dat meer?`, p, '%', `${e(b - a)} : ${e(a)} × 100 = ${p}%`); },
    '15bk': () => { const p = k(480, 525, 560, 610, 640); return q(`Een kamer kost ${e(p)} per maand. Hoeveel is dat per jaar?`, 12 * p, '€', `12 × ${e(p)} = ${e(12 * p)}`); },
    '15gt': () => { const i = k(1400, 1500, 1600, 1750, 1800), h = k(480, 550, 600, 650), p = h / i * 100; return q(`Je inkomen is ${e(i)} per maand. De kamer kost ${e(h)}. Hoeveel procent van je inkomen is dat?`, p, '%', `${e(h)} : ${e(i)} × 100 = ${c(p, 1)}%`, 1); },
    '16bk': () => { const p = k(475, 520, 560, 610, 645); return q(`De kale huur is ${e(p)}. De borg is hooguit 2 keer de kale huur. Hoeveel is dat?`, 2 * p, '€', `2 × ${e(p)} = ${e(2 * p)}`); },
    '16gt': () => { const h = k(500, 600, 700), p = k(25, 50, 75), b = 2 * h, v = b * (1 + p / 100); return q(`De borg mag ${e(b)} zijn. De verhuurder vraagt ${e(v)}. Hoeveel procent is dat te veel?`, p, '%', `${e(v - b)} : ${e(b)} × 100 = ${p}%`); },
    '23bk': () => { const a = k(1050, 1100, 1150, 1200), b = k(600, 650, 700); return q(`Vrije sector kost ${e(a)} per maand, sociale huur ${e(b)}. Hoeveel scheelt dat per jaar?`, 12 * (a - b), '€', `${e(a)} − ${e(b)} = ${e(a - b)}. 12 × ${e(a - b)} = ${e(12 * (a - b))}`); },
    '23gt': () => { const h = k(620, 650, 680, 700), p = k(2.5, 3, 3.7, 4.1), a = h * (1 + p / 100); return q(`De huur van ${e(h)} stijgt met ${c(p)}%. Hoeveel is de nieuwe huur?`, a, '€', `${e(h)} × ${c(1 + p / 100, 3)} = ${e(a)}`, 2); },
    '22bk': () => { const a = k(1100, 1200, 1350, 1500), b = k(320, 350, 410, 475); return q(`Nieuw kost ${e(a)}, tweedehands ${e(b)}. Hoeveel bespaar je met tweedehands?`, a - b, '€', `${e(a)} − ${e(b)} = ${e(a - b)}`); },
    '22gt': () => { const a = k(1100, 1200, 1350, 1500), b = k(320, 350, 410, 475), p = (a - b) / a * 100; return q(`Nieuw kost ${e(a)}, tweedehands ${e(b)}. Hoeveel procent bespaar je met tweedehands?`, p, '%', `${e(a - b)} : ${e(a)} × 100 = ${c(p, 1)}%`, 1); },
    '21bk': () => { const h = k(780, 850, 940, 990, 1060); return q(`De huur is ${e(h)}. Jullie betalen ieder de helft. Hoeveel is dat per persoon?`, h / 2, '€', `${e(h)} : 2 = ${e(h / 2)}`); },
    '21gt': () => { const [x, y, d, n] = k([1000, 2000, 1, 3], [1500, 3000, 1, 3], [1000, 3000, 1, 4], [1600, 2400, 2, 5]), h = k(900, 960, 1020, 1080) , w = h * d / n; return q(`Jullie verdelen ${e(h)} huur naar inkomen: ${e(x)} en ${e(y)}. Hoeveel betaalt wie het minst verdient?`, w, '€', `${e(x)} : ${e(x + y)} = ${d}/${n} deel. ${e(h)} : ${n}${d > 1 ? ` × ${d}` : ''} = ${e(w)}`); },
    '32bk': () => { const j = k(8, 10, 12), p = k(40, 45, 50, 55); return q(`Een wasmachine kost ${e(j * p)} en gaat ${j} jaar mee. Hoeveel kost hij per jaar?`, p, '€', `${e(j * p)} : ${j} = ${e(p)}`); },
    '32gt': () => { const a = k(400, 430, 450), w = k(20, 25, 30), j = k(4, 5, 6, 8), s = k(35, 40, 45), b = a + w * j; return q(`Machine A kost ${e(a)} en ${e(s + w)} stroom per jaar. Machine B kost ${e(b)} en ${e(s)} stroom per jaar. Na hoeveel jaar zijn ze even duur?`, j, 'jaar', `B is ${e(b - a)} duurder, maar bespaart ${e(w)} per jaar. ${e(b - a)} : ${e(w)} = ${j} jaar`); },
    '18bk': () => { const m = k(85, 110, 125, 150, 175); return q(`Je krijgt ${e(m)} per maand meer. Hoeveel is dat per jaar?`, 12 * m, '€', `12 × ${e(m)} = ${e(12 * m)}`); },
    '18gt': () => { const p = k(1, 1.5, 2, 2.5), w = k(0.5, 1, 1.5, 2), l = p + w; return k(true, false)
      ? q(`Je loon stijgt ${c(l)}%, de prijzen stijgen ${c(p)}%. Hoeveel procent stijgt je koopkracht ongeveer?`, w, '%', `${c(l)}% − ${c(p)}% = ongeveer ${c(w)}%`)
      : q(`Je loon stijgt ${c(p)}%, de prijzen stijgen ${c(l)}%. Hoeveel procent daalt je koopkracht ongeveer?`, w, '%', `${c(l)}% − ${c(p)}% = ongeveer ${c(w)}%`); },
    '19bk': () => { const m = k(24, 36, 48), b = k(85, 95, 110, 120, 135); return q(`Je betaalt een auto af in ${m} maanden van ${e(b)}. Hoeveel betaal je in totaal?`, m * b, '€', `${m} × ${e(b)} = ${e(m * b)}`); },
    '19gt': () => { const m = k(36, 48, 60), a = k(40, 45, 50, 60), r = k(900, 1200, 1500), b = r + m * a; return q(`Een auto kost ${e(b)}. Na ${m} maanden is hij nog ${e(r)} waard. Hoeveel schrijf je per maand af?`, a, '€', `(${e(b)} − ${e(r)}) : ${m} = ${e(a)}`); },
    '24bk': () => { const m = k(150, 200, 250, 300), n = k(24, 28, 32, 35); return q(`Je spaart ${e(m)} per maand voor ${e(m * n)} aan kosten. Hoeveel maanden duurt dat?`, n, 'maanden', `${e(m * n)} : ${e(m)} = ${n} maanden`); },
    '24gt': () => { const h = k(240000, 270000, 300000, 330000), p = k(3, 4, 5), j = h * p / 100; return q(`Je hypotheek is ${e(h)} en de rente ${p}% per jaar. Hoeveel rente betaal je de eerste maand?`, j / 12, '€', `${e(h)} : 100 × ${p} = ${e(j)} per jaar. ${e(j)} : 12 = ${e(j / 12)}`); },
    '25bk': () => { const n = k(1, 2, 3); return q(`Kinderbijslag is € 304,88 per kind per 3 maanden. Hoeveel is dat per jaar voor ${n} ${n === 1 ? 'kind' : 'kinderen'}?`, 4 * n * 304.88, '€', `${n > 1 ? `4 × ${n}` : 4} × € 304,88 = ${e(4 * n * 304.88)}`); },
    '25gt': [
      t('Welke uitkering is een volksverzekering?', 'De AOW', ['De WW', 'De bijstand'], 'De AOW is er voor iedereen die in Nederland woont of werkt. Dat is een volksverzekering.'),
      t('Je verliest je baan en krijgt WW. Wat voor verzekering is dat?', 'Een werknemersverzekering', ['Een volksverzekering', 'Een particuliere verzekering'], 'De WW is er alleen voor werknemers. Dat is een werknemersverzekering.'),
      t('Voor wie is een volksverzekering?', 'Voor iedereen die in Nederland woont', ['Alleen voor werknemers', 'Alleen voor wie zelf een polis koopt'], 'Een volksverzekering geldt voor alle inwoners, zoals kinderbijslag en AOW.')],
    '33bk': () => { const o = k(1800, 2100, 2400, 2750), i = k(620, 740, 860, 980); return q(`Je omzet is ${e(o)}. Je kosten zijn ${e(i)}. Hoeveel winst maak je?`, o - i, '€', `${e(o)} − ${e(i)} = ${e(o - i)}`); },
    '33gt': () => { const o = k(1800, 2000, 2400, 3000), i = k(620, 740, 860, 980); return q(`Je rekent ${e(o)} zonder btw. Daar komt 21% btw bij. Je kosten zijn ${e(i)}. Hoeveel winst maak je?`, o - i, '€', `Btw is geen winst, die betaal je aan de Belastingdienst. ${e(o)} − ${e(i)} = ${e(o - i)}`); },
    '34bk': () => { const b = k(2100, 2200, 2300, 2500), p = k(2, 3, 4, 5), x = b * p / 100; return q(`Je verdient ${e(b)}. Je krijgt er ${p}% bij. Hoeveel verdien je dan?`, b + x, '€', `${e(b)} : 100 × ${p} = ${e(x)}. ${e(b)} + ${e(x)} = ${e(b + x)}`); },
    '34gt': () => { const b = k(2100, 2200, 2350, 2500), p = k(2, 3, 4), j = k(2, 3), a = b * (1 + p / 100) ** j; return q(`Je verdient ${e(b)}. Je loon stijgt ${j} jaar achter elkaar met ${p}%. Hoeveel verdien je dan?`, a, '€', `${e(b)} × ${c(1 + p / 100)}${j === 2 ? '²' : '³'} = ${e(a)}`, 2); },
  };
})();
/* Kiest de vraag. Een theorievraag is nooit twee keer achter elkaar op dezelfde manier gesteld. */
function wissel(vast, sleutel) {
  const w = WISSEL[sleutel];
  if (!w) return vast;
  if (typeof w === 'function') return w();
  const lijst = [vast, ...w], naam = 'mijn-toekomst-vorige', oud = JSON.parse(haal(naam) || '{}');
  const kan = lijst.map((_, i) => i).filter((i) => i !== oud[sleutel]), i = kan[Math.floor(Math.random() * kan.length)];
  zet(naam, JSON.stringify({ ...oud, [sleutel]: i }));
  return typeof lijst[i] === 'function' ? lijst[i]() : lijst[i];
}
