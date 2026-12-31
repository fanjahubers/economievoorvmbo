// Rekentrainer: sommen met steeds nieuwe getallen.
// Elke som geeft: v = vraag, a = antwoord, e = eenheid ('€', '%', '$' of ''), hint, stappen (som = uitkomst), en eventueel
// valkuil: [[fout antwoord, uitleg], ...] voor veelgemaakte fouten.
// makkelijk en pittig: elke ronde begint makkelijk en eindigt pittig.
const REKENEN = (() => {
  const r = (van, tot, stap = 1) => van + stap * Math.floor(Math.random() * ((tot - van) / stap + 1));
  const kies = (a) => a[Math.floor(Math.random() * a.length)];
  const rond = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
  const g = (x) => { const heel = Math.abs(x - Math.round(x)) < 1e-9; return x.toLocaleString('nl-NL', { minimumFractionDigits: heel ? 0 : 2, maximumFractionDigits: 2 }); };
  const n = (x) => x.toLocaleString('nl-NL', { maximumFractionDigits: 4 });
  const eu = (x) => '€\u00a0' + g(x);

  const S = (v, a, e, hint, stappen, valkuil = []) => ({ v, a, e, hint, stappen, valkuil });

  const ONDERWERPEN = [
    {
      id: 'procenten', naam: 'Procenten en korting', uitleg: 'Deel van een bedrag en korting',
      makkelijk: [
        () => { const p = kies([10, 20, 25, 50, 5]), b = r(40, 400, 20), a = rond(b * p / 100); return { v: `Hoeveel is ${p}% van ${eu(b)}?`, a, e: '€', hint: `Reken eerst 1% uit: deel ${eu(b)} door 100.`, stappen: [`${g(b)} : 100 × ${p} = ${g(a)}`] }; },
        () => { const p = kies([10, 15, 20, 30, 40]), b = r(20, 200, 20), a = rond(b * p / 100), w = kies(['Een trui', 'Een tas', 'Een spel', 'Een koptelefoon']); return { v: `${w} kost ${eu(b)}. Je krijgt ${p}% korting. Hoeveel euro korting krijg je?`, a, e: '€', hint: `Bereken ${p}% van ${eu(b)}.`, stappen: [`${g(b)} : 100 × ${p} = ${g(a)}`], valkuil: [[rond(b - a), 'Dat is de nieuwe prijs. De vraag is hoeveel korting je krijgt.']] }; },
        () => { const N = kies([20, 40, 60, 80, 100, 120, 200]), p = kies([5, 10, 20, 25, 30, 40, 75]), a = N * p / 100; return S(`Er zitten ${N} leerlingen in leerjaar 4. Daarvan heeft ${p}% een bijbaan. Hoeveel leerlingen zijn dat?`, a, '', `Bereken ${p}% van ${N}.`, [`${N} : 100 × ${p} = ${a}`], [[N - a, 'Dat zijn de leerlingen zonder bijbaan.']]); },
        () => { const N = kies([20, 40, 50, 200]), p = kies([10, 20, 30, 40, 60, 80]), d = N * p / 100; return S(`Van de ${N} klanten betalen er ${d} met hun telefoon. Hoeveel procent is dat?`, p, '%', 'Deel het deel door het geheel en doe dat × 100.', [`${d} : ${N} × 100 = ${p}`], [[100 - p, 'Dat is het deel dat níét met de telefoon betaalt.'], [rond(N / d * 100), 'Je deelde andersom. Deel het deel door het geheel.']]); },
        () => { const b = r(6, 60, 2), h = b / 2, a = b + h; return S(`Een shirt kost ${eu(b)}. Actie: de tweede voor de halve prijs. Hoeveel betaal je voor twee shirts?`, a, '€', 'Bereken eerst de helft van de prijs.', [`${g(b)} : 2 = ${g(h)}`, `${g(b)} + ${g(h)} = ${g(a)}`], [[b, 'Dan is het tweede shirt gratis. Je betaalt er nog de helft voor.']]); },
      ],
      pittig: [
        () => { const p = kies([10, 15, 20, 25, 30, 35]), b = r(40, 300, 20), k = rond(b * p / 100), a = rond(b - k), w = kies(['Een jas', 'Een paar sneakers', 'Een fietstas', 'Een toetsenbord']); return { v: `${w} kost ${eu(b)}. Je krijgt ${p}% korting. Hoeveel betaal je?`, a, e: '€', hint: 'Bereken eerst de korting en haal die van de prijs af.', stappen: [`${g(b)} : 100 × ${p} = ${g(k)}`, `${g(b)} − ${g(k)} = ${g(a)}`], valkuil: [[k, 'Dat is de korting. Haal die nog van de prijs af.']] }; },
        () => { const p = kies([10, 20, 25, 50]), a = r(40, 200, 20), b = rond(a * (100 - p) / 100); return { v: `Na ${p}% korting betaal je ${eu(b)}. Wat was de oude prijs?`, a, e: '€', hint: `De nieuwe prijs is ${100 - p}% van de oude prijs. Reken terug naar 100%.`, stappen: [`100 − ${p} = ${100 - p}`, `${g(b)} : ${100 - p} × 100 = ${g(a)}`], valkuil: [[rond(b + b * p / 100), `Je telde ${p}% van de nieuwe prijs erbij. De korting ging over de oude prijs.`]] }; },
        () => { const p = kies([10, 15, 20, 25, 30, 40]), o = r(40, 300, 20), k = rond(o * p / 100), nw = rond(o - k); return S(`${kies(['Een bureau', 'Een telefoonhoesje met oplader', 'Een winterjas'])} kostte ${eu(o)} en kost nu ${eu(nw)}. Hoeveel procent korting is dat?`, p, '%', 'Bereken eerst de korting in euro. Deel die door de oude prijs.', [`${g(o)} − ${g(nw)} = ${g(k)}`, `${g(k)} : ${g(o)} × 100 = ${p}`], [[k, 'Dat is de korting in euro. Reken die nog om naar procenten.'], [rond(k / nw * 100), 'Je deelde door de nieuwe prijs. Deel door de oude prijs.']]); },
        () => { const q = r(2, 5), b = r(10, 40, 5), p = kies([10, 20, 30]), tot = q * b, k = rond(tot * p / 100), a = rond(tot - k); return S(`Je koopt ${q} concertshirts van ${eu(b)} per stuk. Over het totaal krijg je ${p}% korting. Hoeveel betaal je?`, a, '€', 'Bereken eerst de prijs van alle shirts samen.', [`${q} × ${g(b)} = ${g(tot)}`, `${g(tot)} : 100 × ${p} = ${g(k)}`, `${g(tot)} − ${g(k)} = ${g(a)}`], [[k, 'Dat is de korting. Haal die nog van het totaal af.'], [tot, 'Vergeet de korting niet.']]); },
        () => { const p1 = kies([20, 30, 50]), p2 = kies([10, 20]), b = r(100, 400, 100), k1 = b * p1 / 100, t1 = b - k1, k2 = rond(t1 * p2 / 100), a = rond(t1 - k2); return S(`Een scooterhelm kost ${eu(b)}. Je krijgt ${p1}% korting. Over de nieuwe prijs gaat nog ${p2}% extra korting af. Hoeveel betaal je?`, a, '€', 'Doe het in twee keer. De tweede korting gaat over de nieuwe prijs.', [`${g(b)} : 100 × ${p1} = ${g(k1)}`, `${g(b)} − ${g(k1)} = ${g(t1)}`, `${g(t1)} : 100 × ${p2} = ${g(k2)}`, `${g(t1)} − ${g(k2)} = ${g(a)}`], [[rond(b * (100 - p1 - p2) / 100), 'Je telde de kortingen bij elkaar op. De tweede korting gaat over de nieuwe prijs.'], [t1, 'De extra korting moet er nog af.']]); },
      ],
    },
    {
      id: 'verandering', naam: 'Procentuele verandering', uitleg: 'Hoeveel procent meer of minder?',
      makkelijk: [
        () => { const p = kies([5, 10, 15, 20, 25, 50]), o = r(20, 200, 20), v = rond(o * p / 100), nw = rond(o + v); return { v: `De prijs van ${kies(['een abonnement', 'een toegangskaartje', 'een rugzak'])} stijgt van ${eu(o)} naar ${eu(nw)}. Met hoeveel procent stijgt de prijs?`, a: p, e: '%', hint: '(nieuw − oud) : oud × 100.', stappen: [`${g(nw)} − ${g(o)} = ${g(v)}`, `${g(v)} : ${g(o)} × 100 = ${p}`], valkuil: [[v, 'Dat is het verschil in euro. Reken dat nog om naar procenten.']] }; },
        () => { const p = kies([5, 10, 20, 25, 30, 40, 50]), o = r(20, 200, 20), v = rond(o * p / 100), nw = rond(o - v); return S(`De prijs van ${kies(['een game', 'een boek', 'een stoel'])} daalt van ${eu(o)} naar ${eu(nw)}. Met hoeveel procent daalt de prijs?`, p, '%', 'Deel het verschil door de oude prijs, en doe dat × 100.', [`${g(o)} − ${g(nw)} = ${g(v)}`, `${g(v)} : ${g(o)} × 100 = ${p}`], [[v, 'Dat is het verschil in euro. Reken dat nog om naar procenten.'], [rond(v / nw * 100), 'Je deelde door de nieuwe prijs. Deel door de oude prijs.']]); },
        () => { const p = kies([5, 10, 15, 20, 30, 50]), o = r(200, 2000, 100), v = o * p / 100, nw = o + v; return S(`Een account heeft ${g(o)} volgers. Een maand later zijn het er ${g(nw)}. Met hoeveel procent is het aantal gestegen?`, p, '%', '(nieuw − oud) : oud × 100.', [`${g(nw)} − ${g(o)} = ${g(v)}`, `${g(v)} : ${g(o)} × 100 = ${p}`], [[v, 'Dat is het verschil in volgers. Reken dat nog om naar procenten.']]); },
        () => { const p = kies([2, 3, 4, 5, 6]), o = r(400, 1200, 50), a = rond(o * p / 100); return S(`De huur is ${eu(o)} per maand en gaat met ${p}% omhoog. Hoeveel euro komt er per maand bij?`, a, '€', `Bereken ${p}% van ${eu(o)}.`, [`${g(o)} : 100 × ${p} = ${g(a)}`], [[rond(o + a), 'Dat is de nieuwe huur. De vraag is hoeveel erbij komt.']]); },
      ],
      pittig: [
        () => { const p = kies([5, 10, 15, 20, 25, 40]), o = r(20, 400, 20), v = rond(o * p / 100), nw = rond(o - v); return { v: `Een winkel verkocht vorige maand ${g(o)} tassen. Deze maand zijn het er ${g(nw)}. Met hoeveel procent is de verkoop gedaald?`, a: p, e: '%', hint: 'Deel het verschil door het oude aantal, en doe dat × 100.', stappen: [`${g(o)} − ${g(nw)} = ${g(v)}`, `${g(v)} : ${g(o)} × 100 = ${p}`], valkuil: [[v, 'Dat is het verschil in aantal. Reken dat nog om naar procenten.'], [100 - p, 'Dat is hoeveel procent er over is. De vraag is hoeveel het gedaald is.']] }; },
        () => { const p = kies([2, 3, 4, 5, 6, 8]), o = r(1500, 3500, 100), v = rond(o * p / 100), a = rond(o + v); return { v: `Je verdient ${eu(o)} per maand. Je loon stijgt met ${p}%. Hoeveel verdien je dan per maand?`, a, e: '€', hint: 'Bereken eerst de verhoging en tel die bij het loon op.', stappen: [`${g(o)} : 100 × ${p} = ${g(v)}`, `${g(o)} + ${g(v)} = ${g(a)}`], valkuil: [[v, 'Dat is alleen de verhoging. Tel die nog bij het oude loon op.']] }; },
        () => { const p = kies([5, 10, 20, 25, 50]), a = r(20, 200, 20), b = rond(a * (100 + p) / 100); return S(`De prijs van een kaartje steeg met ${p}%. Het kost nu ${eu(b)}. Wat was de oude prijs?`, a, '€', `De nieuwe prijs is ${100 + p}% van de oude prijs. Reken terug naar 100%.`, [`100 + ${p} = ${100 + p}`, `${g(b)} : ${100 + p} × 100 = ${g(a)}`], [[rond(b - b * p / 100), `Je haalde ${p}% van de nieuwe prijs af. De stijging ging over de oude prijs.`]]); },
        () => { const y = r(1, 5), x = y + r(1, 4); return S(`Je loon stijgt met ${x}%. De prijzen stijgen met ${y}%. Met hoeveel procent stijgt je koopkracht ongeveer?`, x - y, '%', 'Koopkracht is wat je met je loon kunt kopen. Kijk naar het verschil.', [`${x} − ${y} = ${x - y}`], [[x + y, 'Je telde op. Hogere prijzen maken je koopkracht juist kleiner.']]); },
        () => { const p = kies([10, 20, 30]), o = r(1000, 4000, 500), v1 = o * p / 100, t1 = o - v1, v2 = rond(t1 * p / 100), a = rond(t1 - v2); return S(`Een scooter van ${eu(o)} wordt elk jaar ${p}% minder waard. Hoeveel is hij na twee jaar nog waard?`, a, '€', 'Reken eerst het eerste jaar uit. Het tweede jaar gaat over de nieuwe waarde.', [`${g(o)} : 100 × ${p} = ${g(v1)}`, `${g(o)} − ${g(v1)} = ${g(t1)}`, `${g(t1)} : 100 × ${p} = ${g(v2)}`, `${g(t1)} − ${g(v2)} = ${g(a)}`], [[o - 2 * v1, 'In het tweede jaar gaat het percentage over de waarde na jaar één.'], [t1, 'Dat is de waarde na één jaar.']]); },
      ],
    },
    {
      id: 'btw', naam: 'Rekenen met btw', uitleg: 'Prijs met en zonder btw',
      makkelijk: [
        () => { const t = kies([9, 21]), b = r(10, 300, 10), a = rond(b * t / 100); return { v: `Een product kost ${eu(b)} zonder btw. De btw is ${t}%. Hoeveel euro btw komt erbij?`, a, e: '€', hint: `Bereken ${t}% van ${eu(b)}.`, stappen: [`${g(b)} : 100 × ${t} = ${g(a)}`], valkuil: [[rond(b + a), 'Dat is de prijs met btw. De vraag is hoeveel btw erbij komt.']] }; },
        () => { const t = kies([9, 21]), b = r(10, 300, 10), k = rond(b * t / 100), a = rond(b + k); return { v: `Een product kost ${eu(b)} zonder btw. De btw is ${t}%. Wat is de prijs met btw?`, a, e: '€', hint: 'Bereken eerst de btw en tel die bij de prijs op.', stappen: [`${g(b)} : 100 × ${t} = ${g(k)}`, `${g(b)} + ${g(k)} = ${g(a)}`], valkuil: [[k, 'Dat is alleen de btw. Tel die nog bij de prijs op.']] }; },
        () => { const t = kies([9, 21]), z = r(10, 300, 10), m = rond(z * (100 + t) / 100), a = rond(m - z); return S(`Een product kost ${eu(z)} zonder btw en ${eu(m)} met btw. Hoeveel euro btw zit erin?`, a, '€', 'Haal de prijs zonder btw van de prijs met btw af.', [`${g(m)} − ${g(z)} = ${g(a)}`]); },
        () => { const b = r(20, 200, 20), k = rond(b * 9 / 100), a = rond(b + k); return S(`Je eet met vrienden in een restaurant. Het eten kost ${eu(b)} zonder btw. Over eten betaal je 9% btw. Hoeveel staat er op de rekening?`, a, '€', 'Bereken 9% en tel dat bij de prijs op.', [`${g(b)} : 100 × 9 = ${g(k)}`, `${g(b)} + ${g(k)} = ${g(a)}`], [[k, 'Dat is alleen de btw. Tel die nog bij de prijs op.'], [rond(b * 1.21), 'Je rekende met 21%. Hier geldt 9%.']]); },
      ],
      pittig: [
        () => { const t = kies([9, 21]), a = r(10, 300, 10), b = rond(a * (100 + t) / 100), f = rond(b * (100 - t) / 100); return { v: `In de winkel kost een product ${eu(b)}, met ${t}% btw. Wat is de prijs zonder btw?`, a, e: '€', hint: `De winkelprijs is ${100 + t}%. Reken terug naar 100%.`, stappen: [`100 + ${t} = ${100 + t}`, `${g(b)} : ${100 + t} × 100 = ${g(a)}`], valkuil: [[f, `Je haalde ${t}% van de winkelprijs af. Maar de winkelprijs is ${100 + t}%, niet 100%.`]] }; },
        () => { const t = kies([9, 21]), z = r(10, 300, 10), b = rond(z * (100 + t) / 100), a = rond(z * t / 100); return { v: `Je betaalt ${eu(b)} in de winkel. Daar zit ${t}% btw in. Hoeveel euro btw betaal je?`, a, e: '€', hint: `De winkelprijs is ${100 + t}%. De btw is ${t}% daarvan.`, stappen: [`100 + ${t} = ${100 + t}`, `${g(b)} : ${100 + t} × ${t} = ${g(a)}`], valkuil: [[z, 'Dat is de prijs zonder btw. De vraag is hoeveel btw je betaalt.'], [rond(b * t / 100), `De winkelprijs is ${100 + t}%, niet 100%.`]] }; },
        () => { const i = r(10, 100, 5), w = r(5, 60, 5), z = i + w, k = rond(z * 21 / 100), a = rond(z + k); return S(`Een winkel koopt een tas in voor ${eu(i)}. De brutowinst is ${eu(w)} per tas. Daar komt 21% btw bij. Wat is de winkelprijs?`, a, '€', 'Tel eerst de brutowinst bij de inkoopprijs op. Daarna komt de btw erbij.', [`${g(i)} + ${g(w)} = ${g(z)}`, `${g(z)} : 100 × 21 = ${g(k)}`, `${g(z)} + ${g(k)} = ${g(a)}`], [[z, 'Dat is de prijs zonder btw.'], [rond(i * 1.21 + w), 'De btw gaat ook over de brutowinst.']]); },
        () => { const t = kies([9, 21]), z = r(20, 400, 20), m = rond(z * (100 + t) / 100), k = rond(m - z); return S(`Een product kost ${eu(z)} zonder btw. De klant betaalt ${eu(m)}. Hoeveel procent btw is dat?`, t, '%', 'Bereken eerst de btw in euro. Deel die door de prijs zonder btw.', [`${g(m)} − ${g(z)} = ${g(k)}`, `${g(k)} : ${g(z)} × 100 = ${t}`], [[k, 'Dat is de btw in euro. Reken die nog om naar procenten.']]); },
        () => { const q = r(2, 12), z = r(5, 40, 5), tot = q * z, k = rond(tot * 21 / 100), a = rond(tot + k); return S(`Een school bestelt ${q} rekenmachines van ${eu(z)} per stuk, zonder btw. De btw is 21%. Hoeveel betaalt de school?`, a, '€', 'Bereken eerst de prijs van alles samen, zonder btw.', [`${q} × ${g(z)} = ${g(tot)}`, `${g(tot)} : 100 × 21 = ${g(k)}`, `${g(tot)} + ${g(k)} = ${g(a)}`], [[tot, 'Vergeet de btw niet.'], [k, 'Dat is alleen de btw.']]); },
      ],
    },
    {
      id: 'winst', naam: 'Omzet, kosten en winst', uitleg: 'Rekenen als een ondernemer',
      // Extra sommen voor klas 2, in plaats van de sommen met afzet, brutowinst, nettowinst en inkoopwaarde (zie klas2 onderaan).
      klas2: {
        makkelijk: [
          () => { const q = r(20, 200, 10), p = r(2, 15), a = q * p; return S(`Een winkel verkoopt ${q} producten voor ${eu(p)} per stuk. Hoe groot is de omzet?`, a, '€', 'Vermenigvuldig het aantal met de prijs.', [`${q} × ${g(p)} = ${g(a)}`]); },
          () => { const a = r(20, 200, 10), p = r(2, 10), o = a * p; return S(`Een kraam heeft een omzet van ${eu(o)}. Een portie kost ${eu(p)}. Hoeveel porties zijn er verkocht?`, a, '', 'Deel de omzet door de prijs.', [`${g(o)} : ${g(p)} = ${a}`], [[o * p, 'Je vermenigvuldigde. Deel de omzet door de prijs.']]); },
          () => { const k = r(200, 4000, 100), a = r(100, 3000, 100), o = k + a; return S(`Een winkel heeft een omzet van ${eu(o)}. De kosten zijn ${eu(k)}. Hoe groot is de winst?`, a, '€', 'Winst = omzet − kosten.', [`${g(o)} − ${g(k)} = ${g(a)}`], [[o + k, 'Kosten gaan van de omzet af.']]); },
          () => { const o = r(200, 4000, 100), a = r(100, 1500, 100), k = o + a; return S(`Een kraam heeft een omzet van ${eu(o)}. De kosten zijn ${eu(k)}. Er is verlies. Hoe groot is het verlies?`, a, '€', 'Verlies = kosten − omzet.', [`${g(k)} − ${g(o)} = ${g(a)}`], [[o + k, 'Haal de omzet van de kosten af.']]); },
        ],
        pittig: [
          () => { const q = r(20, 100, 10), p = r(3, 10), o = q * p, k = r(10, o - 10, 10), a = o - k; return S(`Je verkoopt ${q} broodjes voor ${eu(p)} per stuk. Je kosten zijn ${eu(k)}. Hoe groot is je winst?`, a, '€', 'Bereken eerst de omzet. Haal daar de kosten van af.', [`${q} × ${g(p)} = ${g(o)}`, `${g(o)} − ${g(k)} = ${g(a)}`], [[o, 'Dat is de omzet. De kosten moeten er nog af.']]); },
          () => { const h = r(200, 900, 50), l = r(500, 2000, 100), v = r(300, 1500, 100), a = r(100, 2000, 100), k = h + l + v, o = k + a; return S(`Een winkel betaalt ${eu(h)} huur, ${eu(l)} loon en ${eu(v)} voor spullen. De omzet is ${eu(o)}. Hoe groot is de winst?`, a, '€', 'Tel eerst alle kosten bij elkaar op.', [`${g(h)} + ${g(l)} + ${g(v)} = ${g(k)}`, `${g(o)} − ${g(k)} = ${g(a)}`], [[k, 'Dat zijn alle kosten samen. Haal die van de omzet af.']]); },
          () => { const a = r(200, 2000, 100), k = r(500, 4000, 100), o = k + a; return S(`Een bedrijf heeft een omzet van ${eu(o)} en maakt ${eu(a)} winst. Hoe hoog zijn de kosten?`, k, '€', 'Haal de winst van de omzet af. Wat overblijft, zijn de kosten.', [`${g(o)} − ${g(a)} = ${g(k)}`], [[o + a, 'De kosten zijn lager dan de omzet, want er is winst.']]); },
          () => { const q = r(10, 60, 5), i = r(2, 10), w = r(1, 8), p = i + w, a = q * w; return S(`Je koopt ${q} petten voor ${eu(i)} per stuk. Je verkoopt ze allemaal voor ${eu(p)} per stuk. Hoeveel winst maak je?`, a, '€', 'Bereken eerst hoeveel je verdient aan één pet.', [`${g(p)} − ${g(i)} = ${g(w)}`, `${q} × ${g(w)} = ${g(a)}`], [[w, 'Dat is de winst op één pet. Reken het uit voor alle petten.'], [q * p, 'Dat is de omzet. De kosten moeten er nog af.']]); },
        ],
      },
      makkelijk: [
        () => { const q = r(50, 400, 10), p = r(2, 25), a = q * p; return { v: `Een winkel verkoopt ${g(q)} producten voor ${eu(p)} per stuk. Hoe groot is de omzet?`, a, e: '€', hint: 'Omzet = afzet × verkoopprijs.', stappen: [`${g(q)} × ${g(p)} = ${g(a)}`] }; },
        () => { const i = r(1000, 6000, 100), br = r(1000, 5000, 100), o = i + br; return { v: `De omzet is ${eu(o)} en de inkoopwaarde is ${eu(i)}. Hoe groot is de brutowinst?`, a: br, e: '€', hint: 'Brutowinst = omzet − inkoopwaarde.', stappen: [`${g(o)} − ${g(i)} = ${g(br)}`] }; },
        () => { const a = r(200, 4000, 100), k = r(500, 4000, 100), b = a + k; return S(`De brutowinst is ${eu(b)}. De bedrijfskosten zijn ${eu(k)}. Hoe groot is de nettowinst?`, a, '€', 'Nettowinst = brutowinst − bedrijfskosten.', [`${g(b)} − ${g(k)} = ${g(a)}`], [[b + k, 'Kosten gaan van de winst af.']]); },
        () => { const a = r(50, 600, 10), p = r(2, 20), o = a * p; return S(`Een kraam heeft een omzet van ${eu(o)}. Een portie kost ${eu(p)}. Hoe groot is de afzet?`, a, '', 'Afzet is het aantal dat je verkoopt. Deel de omzet door de prijs.', [`${g(o)} : ${g(p)} = ${g(a)}`], [[o * p, 'Je vermenigvuldigde. De omzet is al afzet × prijs, dus nu moet je delen.']]); },
      ],
      pittig: [
        () => { const q = r(100, 500, 50), ip = r(2, 10), m = r(3, 12), vp = ip + m, o = q * vp, iw = q * ip, a = o - iw; return { v: `Een ondernemer koopt ${g(q)} petten in voor ${eu(ip)} en verkoopt ze allemaal voor ${eu(vp)} per stuk. Hoe groot is de brutowinst?`, a, e: '€', hint: 'Bereken de omzet en de inkoopwaarde, en trek ze van elkaar af.', stappen: [`${g(q)} × ${g(vp)} = ${g(o)}`, `${g(q)} × ${g(ip)} = ${g(iw)}`, `${g(o)} − ${g(iw)} = ${g(a)}`], valkuil: [[o, 'Dat is de omzet. De inkoopwaarde moet er nog af.']] }; },
        () => { const i = r(1000, 6000, 100), k = r(500, 2500, 100), a = r(200, 3000, 100), o = i + k + a, b = o - i; return { v: `De omzet is ${eu(o)}, de inkoopwaarde ${eu(i)} en de andere kosten zijn ${eu(k)}. Hoe groot is de nettowinst?`, a, e: '€', hint: 'Bereken eerst de brutowinst en haal daar de andere kosten af.', stappen: [`${g(o)} − ${g(i)} = ${g(b)}`, `${g(b)} − ${g(k)} = ${g(a)}`], valkuil: [[b, 'Dat is de brutowinst. De andere kosten moeten er nog af.']] }; },
        () => { const o = r(2000, 8000, 100), a = r(200, 1500, 100), i = r(1000, Math.min(o - 200, 5000), 100), k = o + a - i; return S(`De omzet is ${eu(o)}, de inkoopwaarde ${eu(i)} en de andere kosten zijn ${eu(k)}. Er is verlies. Hoe groot is het verlies?`, a, '€', 'Tel alle kosten op en haal de omzet daarvan af.', [`${g(i)} + ${g(k)} = ${g(i + k)}`, `${g(i + k)} − ${g(o)} = ${g(a)}`], [[i + k, 'Dat zijn alle kosten samen. Haal de omzet er nog af.']]); },
        () => { const i = r(10, 200, 10), p = kies([20, 25, 30, 40, 50, 60]), w = rond(i * p / 100), a = rond(i + w); return S(`Een winkel koopt een lamp in voor ${eu(i)}. De brutowinst is ${p}% van de inkoopprijs. Wat is de verkoopprijs zonder btw?`, a, '€', 'Bereken eerst de brutowinst en tel die bij de inkoopprijs op.', [`${g(i)} : 100 × ${p} = ${g(w)}`, `${g(i)} + ${g(w)} = ${g(a)}`], [[w, 'Dat is de brutowinst. Tel die nog bij de inkoopprijs op.']]); },
        () => { const o = r(2000, 20000, 1000), p = kies([20, 25, 30, 40, 45, 60]), w = o * p / 100, i = o - w; return S(`De omzet is ${eu(o)} en de inkoopwaarde ${eu(i)}. Hoeveel procent van de omzet is brutowinst?`, p, '%', 'Bereken de brutowinst en deel die door de omzet.', [`${g(o)} − ${g(i)} = ${g(w)}`, `${g(w)} : ${g(o)} × 100 = ${p}`], [[100 - p, 'Dat is het deel van de inkoopwaarde.'], [rond(w / i * 100), 'Je deelde door de inkoopwaarde. De vraag gaat over de omzet.'], [w, 'Dat is de brutowinst in euro. Reken die nog om naar procenten.']]); },
      ],
    },
    {
      id: 'loon', naam: 'Loon en vakantiegeld', uitleg: 'Wat verdien je?',
      makkelijk: [
        () => { const u = r(3, 20), l = r(6, 16) + kies([0, 0.5]), a = rond(u * l); return { v: `Je uurloon is ${eu(l)}. Je werkt deze week ${u} uur. Hoeveel verdien je?`, a, e: '€', hint: 'Loon = uurloon × aantal uren.', stappen: [`${g(l)} × ${u} = ${g(a)}`] }; },
        () => { const b = r(1800, 4000, 50), h = r(200, 900, 10), a = b - h; return { v: `Je brutoloon is ${eu(b)}. Er gaat ${eu(h)} aan belasting en premies af. Hoe hoog is je nettoloon?`, a, e: '€', hint: 'Nettoloon = brutoloon − wat eraf gaat.', stappen: [`${g(b)} − ${g(h)} = ${g(a)}`] }; },
        () => { const u = r(4, 20), a = r(6, 16) + kies([0, 0.5]), b = rond(u * a); return S(`Je werkte ${u} uur en kreeg daar ${eu(b)} voor. Wat is je uurloon?`, a, '€', 'Deel het loon door het aantal uren.', [`${g(b)} : ${u} = ${g(a)}`]); },
        () => { const m = r(200, 3000, 50), a = m * 12; return S(`Je verdient ${eu(m)} per maand. Hoeveel verdien je in een jaar, zonder vakantiegeld?`, a, '€', 'Een jaar heeft 12 maanden.', [`${g(m)} × 12 = ${g(a)}`], [[m * 52, 'Je rekende met 52 weken. Dit is loon per maand.']]); },
      ],
      pittig: [
        () => { const m = r(200, 2500, 50), j = m * 12, a = rond(j * 8 / 100); return { v: `Je verdient ${eu(m)} bruto per maand. Je krijgt 8% vakantiegeld over je jaarloon. Hoeveel vakantiegeld krijg je voor een heel jaar?`, a, e: '€', hint: 'Bereken eerst het loon van 12 maanden. Neem daar 8% van.', stappen: [`${g(m)} × 12 = ${g(j)}`, `${g(j)} : 100 × 8 = ${g(a)}`], valkuil: [[rond(m * 8 / 100), 'Dat is 8% van één maand. Reken met het loon van 12 maanden.']] }; },
        () => { const u = r(4, 12), l = r(6, 14), k = r(2, 4), z = u * k, a = z * l; return { v: `Je werkt ${k} dagen van ${u} uur. Je uurloon is ${eu(l)}. Hoeveel verdien je in totaal?`, a, e: '€', hint: 'Bereken eerst het totale aantal uren.', stappen: [`${k} × ${u} = ${z}`, `${z} × ${g(l)} = ${g(a)}`], valkuil: [[u * l, 'Dat is het loon van één dag.']] }; },
        () => { const l = r(6, 16), u = r(3, 8), t = kies([25, 50, 100]), x = rond(l * t / 100), z = rond(l + x), a = rond(z * u); return S(`Je uurloon is ${eu(l)}. Op zondag krijg je ${t}% extra. Je werkt zondag ${u} uur. Hoeveel verdien je die dag?`, a, '€', 'Bereken eerst je uurloon op zondag.', [`${g(l)} : 100 × ${t} = ${g(x)}`, `${g(l)} + ${g(x)} = ${g(z)}`, `${g(z)} × ${u} = ${g(a)}`], [[l * u, 'Vergeet de extra toeslag op zondag niet.'], [rond(x * u), 'Dat is alleen de toeslag. Je gewone loon komt er nog bij.']]); },
        () => { const b = r(1500, 4000, 100), p = kies([10, 15, 20, 25, 30]), h = b * p / 100, a = b - h; return S(`Je brutoloon is ${eu(b)}. Daar gaat ${p}% loonheffing van af. Hoeveel houd je over?`, a, '€', 'Bereken eerst de loonheffing en haal die van het brutoloon af.', [`${g(b)} : 100 × ${p} = ${g(h)}`, `${g(b)} − ${g(h)} = ${g(a)}`], [[h, 'Dat is de loonheffing. Haal die nog van je brutoloon af.']]); },
        () => { const b = r(1000, 4000, 200), p = kies([10, 15, 20, 25, 30]), h = b * p / 100; return S(`Op een loonstrook staat een brutoloon van ${eu(b)} en een nettoloon van ${eu(b - h)}. Hoeveel procent van het brutoloon is ingehouden?`, p, '%', 'Bereken eerst hoeveel euro is ingehouden.', [`${g(b)} − ${g(b - h)} = ${g(h)}`, `${g(h)} : ${g(b)} × 100 = ${p}`], [[h, 'Dat is het bedrag in euro. Reken dat nog om naar procenten.'], [100 - p, 'Dat is het deel dat je overhoudt.']]); },
      ],
    },
    {
      id: 'sparen-lenen', naam: 'Sparen en lenen', uitleg: 'Rente en kredietkosten',
      makkelijk: [
        () => { const b = r(200, 5000, 100), p = kies([1, 2, 3, 4, 1.5, 2.5]), a = rond(b * p / 100); return { v: `Je hebt ${eu(b)} op je spaarrekening. De rente is ${n(p)}% per jaar. Hoeveel rente krijg je na één jaar?`, a, e: '€', hint: `Bereken ${n(p)}% van ${eu(b)}.`, stappen: [`${g(b)} : 100 × ${n(p)} = ${g(a)}`], valkuil: [[rond(b + a), 'Dat is je hele spaargeld met rente. De vraag is alleen hoeveel rente je krijgt.']] }; },
        () => { const b = r(200, 5000, 100), p = kies([1, 2, 3, 4, 5]), k = rond(b * p / 100), a = rond(b + k); return S(`Je zet ${eu(b)} op een spaarrekening met ${p}% rente per jaar. Hoeveel staat er na één jaar op?`, a, '€', 'Bereken de rente en tel die bij je spaargeld op.', [`${g(b)} : 100 × ${p} = ${g(k)}`, `${g(b)} + ${g(k)} = ${g(a)}`], [[k, 'Dat is alleen de rente. Tel die nog bij je spaargeld op.']]); },
        () => { const m = kies([6, 12, 18, 24, 36]), t = r(20, 150, 5), a = m * t; return S(`Je betaalt een lening terug in ${m} maanden. Elke maand betaal je ${eu(t)}. Hoeveel betaal je in totaal terug?`, a, '€', 'Aantal maanden × bedrag per maand.', [`${m} × ${g(t)} = ${g(a)}`]); },
        () => { const l = r(500, 4000, 100), k = r(40, 400, 10), t = l + k; return S(`Je leende ${eu(l)} en betaalde in totaal ${eu(t)} terug. Hoe hoog waren de kredietkosten?`, k, '€', 'Kredietkosten zijn wat je extra terugbetaalt.', [`${g(t)} − ${g(l)} = ${g(k)}`]); },
      ],
      pittig: [
        () => { const m = kies([12, 24, 36]), t = r(25, 150, 5), tot = m * t, k = r(40, 190, 10), l = tot - k; return { v: `Je leent ${eu(l)}. Je betaalt ${m} maanden lang ${eu(t)} terug. Hoe hoog zijn de kredietkosten?`, a: k, e: '€', hint: 'Kredietkosten = alles wat je terugbetaalt − het geleende bedrag.', stappen: [`${m} × ${g(t)} = ${g(tot)}`, `${g(tot)} − ${g(l)} = ${g(k)}`], valkuil: [[tot, 'Dat is alles wat je terugbetaalt. Haal het geleende bedrag er nog af.']] }; },
        () => { const b = r(1000, 5000, 1000), p = kies([2, 3, 4, 5]), r1 = rond(b * p / 100), t1 = rond(b + r1), r2 = rond(t1 * p / 100), a = rond(t1 + r2); return { v: `Je zet ${eu(b)} op een spaarrekening met ${p}% rente per jaar. Je laat de rente staan. Hoeveel staat er na twee jaar op je rekening?`, a, e: '€', hint: 'In het tweede jaar krijg je ook rente over de rente van het eerste jaar.', stappen: [`${g(b)} : 100 × ${p} = ${g(r1)}`, `${g(b)} + ${g(r1)} = ${g(t1)}`, `${g(t1)} : 100 × ${p} = ${g(r2)}`, `${g(t1)} + ${g(r2)} = ${g(a)}`], valkuil: [[rond(b + 2 * r1), 'Bijna. In het tweede jaar krijg je ook rente over de rente van jaar één.']] }; },
        () => { const b = r(1200, 6000, 600), p = kies([2, 3, 4, 5]), m = kies([3, 6, 9]), j = b * p / 100, a = rond(j / 12 * m); return S(`Je hebt ${eu(b)} op een spaarrekening met ${p}% rente per jaar. Na ${m} maanden haal je het geld eraf. Hoeveel rente krijg je?`, a, '€', 'Bereken eerst de rente voor een heel jaar.', [`${g(b)} : 100 × ${p} = ${g(j)}`, `${g(j)} : 12 × ${m} = ${g(a)}`], [[j, `Dat is de rente van een heel jaar. Je spaarde maar ${m} maanden.`]]); },
        () => { const a = r(4, 24), s = r(20, 100, 5), h = r(50, 500, 50), d = h + a * s; return S(`Je spaart voor een laptop van ${eu(d)}. Je hebt al ${eu(h)}. Je legt elke maand ${eu(s)} opzij. Na hoeveel maanden kun je hem kopen?`, a, '', 'Bereken eerst hoeveel je nog nodig hebt.', [`${g(d)} − ${g(h)} = ${g(d - h)}`, `${g(d - h)} : ${g(s)} = ${a}`], [[rond(d / s), 'Vergeet niet dat je al een deel hebt.']]); },
        () => { const m = kies([12, 24, 36]), a = r(25, 150, 5), tot = m * a, k = r(40, 190, 10), l = tot - k; return S(`Je leent ${eu(l)}. De kredietkosten zijn ${eu(k)}. Je betaalt alles terug in ${m} gelijke maandbedragen. Hoeveel betaal je per maand?`, a, '€', 'Tel eerst de kredietkosten bij de lening op.', [`${g(l)} + ${g(k)} = ${g(tot)}`, `${g(tot)} : ${m} = ${g(a)}`], [[rond(l / m), 'Vergeet de kredietkosten niet.']]); },
      ],
    },
    {
      id: 'wisselkoersen', naam: 'Wisselkoersen', uitleg: 'Van euro naar dollar en terug',
      makkelijk: [
        () => { const k = r(1.04, 1.2, 0.01), w = rond(k), b = r(50, 500, 50), a = rond(b * w); return { v: `€\u00a01 is ${g(w)} dollar waard. Je wisselt ${eu(b)} om. Hoeveel dollar krijg je?`, a, e: '$', hint: 'Voor elke euro krijg je de koers: vermenigvuldig.', stappen: [`${g(b)} × ${g(w)} = ${g(a)}`], valkuil: [[rond(b / w), 'Je hebt gedeeld. Van euro naar dollar moet je vermenigvuldigen met de koers.']] }; },
        () => { const w = rond(r(1.04, 1.2, 0.01)), b = r(20, 200, 10), a = rond(b * w); return S(`Een Amerikaanse toerist koopt in Amsterdam een trui van ${eu(b)}. €\u00a01 is ${g(w)} dollar waard. Hoeveel dollar is dat?`, a, '$', 'Van euro naar dollar: vermenigvuldig met de koers.', [`${g(b)} × ${g(w)} = ${g(a)}`], [[rond(b / w), 'Je hebt gedeeld. Van euro naar dollar moet je vermenigvuldigen.']]); },
        () => { const w = rond(r(1.04, 1.2, 0.01)), a = r(10, 200, 10), d = rond(a * w); return S(`Je hebt na je vakantie nog ${g(d)} dollar over. €\u00a01 is ${g(w)} dollar waard. Hoeveel euro krijg je terug?`, a, '€', 'Van dollar naar euro: deel door de koers.', [`${g(d)} : ${g(w)} = ${g(a)}`], [[rond(d * w), 'Je hebt vermenigvuldigd. Van dollar naar euro moet je delen.']]); },
      ],
      pittig: [
        () => { const w = rond(r(1.04, 1.2, 0.01)), a = r(20, 90, 5), d = rond(a * w); return { v: `€\u00a01 is ${g(w)} dollar waard. Een trui kost in een Amerikaanse webshop ${g(d)} dollar. Hoeveel euro is dat?`, a, e: '€', hint: 'Van dollar naar euro: deel door de koers.', stappen: [`${g(d)} : ${g(w)} = ${g(a)}`], valkuil: [[rond(d * w), 'Je hebt vermenigvuldigd. Van dollar naar euro moet je delen door de koers.']] }; },
        () => { const w = rond(r(1.04, 1.2, 0.01)), b = r(100, 500, 50), kst = kies([5, 10]), na = b - kst, a = rond(na * w); return { v: `Je hebt ${eu(b)}. Het wisselkantoor houdt eerst ${eu(kst)} kosten in. €\u00a01 is ${g(w)} dollar waard. Hoeveel dollar krijg je?`, a, e: '$', hint: 'Haal eerst de kosten van je euro\'s af.', stappen: [`${g(b)} − ${g(kst)} = ${g(na)}`, `${g(na)} × ${g(w)} = ${g(a)}`], valkuil: [[rond(b * w), 'Vergeet de kosten niet. Haal die eerst van je euro\'s af.']] }; },
        () => { const w = rond(r(1.04, 1.2, 0.01)), q = r(2, 7), e = r(40, 120, 10), p = rond(e * w), tot = rond(q * p), a = q * e; return S(`Een hotel in New York kost ${g(p)} dollar per nacht. Je blijft ${q} nachten. €\u00a01 is ${g(w)} dollar waard. Hoeveel euro kost dat samen?`, a, '€', 'Bereken eerst het totaal in dollars. Deel daarna door de koers.', [`${q} × ${g(p)} = ${g(tot)}`, `${g(tot)} : ${g(w)} = ${g(a)}`], [[tot, 'Dat is het bedrag in dollars. Reken het nog om naar euro.'], [e, 'Dat is de prijs van één nacht.']]); },
        () => { const w1 = rond(r(1.04, 1.12, 0.01)), w2 = rond(w1 + r(0.02, 0.1, 0.01)), b = r(200, 900, 100), d1 = rond(b * w1), d2 = rond(b * w2), a = rond(d2 - d1); return S(`Een fiets van ${eu(b)} wordt verkocht in Amerika. De koers van €\u00a01 stijgt van ${g(w1)} naar ${g(w2)} dollar. Hoeveel dollar wordt de fiets duurder voor een Amerikaan?`, a, '$', 'Reken de prijs twee keer om naar dollars.', [`${g(b)} × ${g(w1)} = ${g(d1)}`, `${g(b)} × ${g(w2)} = ${g(d2)}`, `${g(d2)} − ${g(d1)} = ${g(a)}`], [[d2, 'Dat is de nieuwe prijs. De vraag is hoeveel duurder hij wordt.']]); },
        () => { const w = rond(r(1.04, 1.2, 0.01)), e = r(50, 300, 10), v = r(5, 40, 5), d = rond(e * w); return S(`Schoenen kosten in Nederland ${eu(e + v)} en in Amerika ${g(d)} dollar. €\u00a01 is ${g(w)} dollar waard. Hoeveel euro zijn ze goedkoper in Amerika?`, v, '€', 'Reken de dollars eerst om naar euro.', [`${g(d)} : ${g(w)} = ${g(e)}`, `${g(e + v)} − ${g(e)} = ${g(v)}`], [[e, 'Dat is de prijs in Amerika. De vraag is hoeveel goedkoper het is.']]); },
      ],
    },
    {
      id: 'indexcijfers', naam: 'Indexcijfers', uitleg: 'Vergelijken met het basisjaar',
      makkelijk: [
        () => { const a = r(101, 130), o = kies([2, 4, 5, 10, 20, 50]), nw = rond(o * a / 100); return { v: `In het basisjaar kostte een product ${eu(o)}. Nu kost het ${eu(nw)}. Wat is het indexcijfer nu?`, a, e: '', hint: 'Indexcijfer = nieuwe prijs : prijs in het basisjaar × 100.', stappen: [`${g(nw)} : ${g(o)} × 100 = ${a}`], valkuil: [[a - 100, 'Dat is de stijging in procenten. Het basisjaar is 100, tel dat er nog bij op.']] }; },
        () => { const i = r(102, 135); return { v: `Het prijsindexcijfer is nu ${i}. Met hoeveel procent zijn de prijzen gestegen sinds het basisjaar?`, a: i - 100, e: '%', hint: 'Het basisjaar heeft altijd indexcijfer 100.', stappen: [`${i} − 100 = ${i - 100}`], valkuil: [[i, 'Het basisjaar is 100. Haal dat er nog af.']] }; },
        () => { const o = kies([100, 200, 500, 1000]), a = r(102, 140), nw = o * a / 100; return S(`In het basisjaar had een festival ${g(o)} bezoekers. Nu zijn het er ${g(nw)}. Wat is het indexcijfer nu?`, a, '', 'Nieuw : basisjaar × 100.', [`${g(nw)} : ${g(o)} × 100 = ${a}`], [[a - 100, 'Dat is de stijging in procenten. Het basisjaar is 100, tel dat er nog bij op.']]); },
        () => { const d = r(2, 30); return S(`Het prijsindexcijfer van laptops is nu ${100 - d}. Met hoeveel procent zijn laptops goedkoper geworden sinds het basisjaar?`, d, '%', 'Het basisjaar heeft altijd indexcijfer 100.', [`100 − ${100 - d} = ${d}`], [[100 - d, 'Dat is het indexcijfer. Vergelijk het met 100.']]); },
      ],
      pittig: [
        () => { const i = r(104, 130), o = r(100, 800, 100), a = rond(o * i / 100); return { v: `In het basisjaar kostte een telefoon ${eu(o)}. Het indexcijfer is nu ${i}. Wat kost de telefoon nu?`, a, e: '€', hint: 'Deel door 100 en vermenigvuldig met het indexcijfer.', stappen: [`${g(o)} : 100 × ${i} = ${g(a)}`], valkuil: [[rond(o * (i - 100) / 100), 'Dat is alleen de stijging. Tel die nog bij de oude prijs op.']] }; },
        () => { const oud = kies([110, 120, 125, 150]), p = kies([10, 20, 40]), v = oud * p / 100, nw = rond(oud + v); return { v: `Het indexcijfer stijgt van ${oud} naar ${n(nw)}. Met hoeveel procent zijn de prijzen in die tijd gestegen?`, a: p, e: '%', hint: 'Let op: je vergelijkt met het oude indexcijfer, niet met 100.', stappen: [`${n(nw)} − ${oud} = ${n(v)}`, `${n(v)} : ${oud} × 100 = ${p}`], valkuil: [[v, 'Je vergelijkt nu met 100. Deel het verschil door het oude indexcijfer.']] }; },
        () => { const a = r(104, 120), d1 = r(1, 4), d2 = r(1, 6), x = a - d1, y = a + d2, z = a + d1 - d2; return S(`Eten heeft indexcijfer ${x}, wonen ${y} en kleding ${z}. Ze tellen alle drie even zwaar. Wat is het gemiddelde indexcijfer?`, a, '', 'Tel de indexcijfers op en deel door het aantal.', [`${x} + ${y} + ${z} = ${3 * a}`, `${3 * a} : 3 = ${a}`], [[3 * a, 'Deel nog door het aantal.']]); },
        () => { const [a1, a2, a3] = kies([[50, 30, 20], [40, 40, 20], [60, 30, 10], [50, 40, 10]]), x = r(101, 120), y = r(101, 120), z = r(101, 120), som = a1 * x + a2 * y + a3 * z, a = rond(som / 100); return S(`Wonen heeft gewicht ${a1} en indexcijfer ${x}. Eten heeft gewicht ${a2} en indexcijfer ${y}. Kleding heeft gewicht ${a3} en indexcijfer ${z}. Wat is het gewogen indexcijfer?`, a, '', 'Doe elk indexcijfer × het gewicht. Tel alles op en deel door de gewichten samen.', [`${a1} × ${x} + ${a2} × ${y} + ${a3} × ${z} = ${n(som)}`, `${n(som)} : 100 = ${n(a)}`], [[som, 'Deel nog door de gewichten samen (100).'], [rond((x + y + z) / 3), 'Je telde alles even zwaar. Gebruik de gewichten.']]); },
        () => { const a = r(20, 400, 20), i = r(105, 135, 5), nw = rond(a * i / 100); return S(`Een jas kost nu ${eu(nw)}. Het indexcijfer is ${i}. Wat kostte de jas in het basisjaar?`, a, '€', `De prijs van nu hoort bij ${i}. Reken terug naar 100.`, [`${g(nw)} : ${i} × 100 = ${g(a)}`], [[rond(nw - nw * (i - 100) / 100), `Je haalde ${i - 100}% van de nieuwe prijs af. Deel door ${i} en doe × 100.`]]); },
      ],
    },
    {
      id: 'budget', naam: 'Budget en reserveren', uitleg: 'Rondkomen en geld opzijzetten',
      makkelijk: [
        () => { const a = r(10, 300, 10), u = r(100, 1500, 50), i = u + a; return S(`Je krijgt per maand ${eu(i)} binnen en geeft ${eu(u)} uit. Hoeveel houd je over?`, a, '€', 'Inkomsten − uitgaven.', [`${g(i)} − ${g(u)} = ${g(a)}`]); },
        () => { const p = r(5, 60) + kies([0, 0.5]), a = rond(p * 12); return S(`${kies(['Je telefoonabonnement', 'Je sportschool', 'Je streamingdienst'])} kost ${eu(p)} per maand. Hoeveel is dat per jaar?`, a, '€', 'Een jaar heeft 12 maanden.', [`${g(p)} × 12 = ${g(a)}`]); },
        () => { const a = r(20, 150, 5), k = a * 3; return S(`Je betaalt ${eu(k)} per kwartaal voor een verzekering. Hoeveel is dat per maand?`, a, '€', 'Een kwartaal is drie maanden.', [`${g(k)} : 3 = ${g(a)}`], [[rond(k / 4), 'Er zitten vier kwartalen in een jaar, maar drie maanden in een kwartaal.']]); },
        () => { const a = r(5, 80, 5), j = a * 12; return S(`Je fietsverzekering kost ${eu(j)} per jaar. Hoeveel moet je per maand opzijzetten?`, a, '€', 'Een jaar heeft 12 maanden.', [`${g(j)} : 12 = ${g(a)}`]); },
      ],
      pittig: [
        () => { const a = r(5, 40, 5), j = r(2, 5), rw = r(20, 200, 10), m = j * 12, d = a * m, p = d + rw; return S(`Een laptop kost ${eu(p)}. Je gebruikt hem ${j} jaar. Daarna is hij nog ${eu(rw)} waard. Hoeveel reserveer je per maand voor een nieuwe?`, a, '€', 'Haal eerst de restwaarde van de prijs af. Deel door het aantal maanden.', [`${g(p)} − ${g(rw)} = ${g(d)}`, `${j} × 12 = ${m}`, `${g(d)} : ${m} = ${g(a)}`], [[a * 12, 'Dat is het bedrag per jaar.'], [rond(p / m), 'Vergeet de restwaarde niet.']]); },
        () => { const w = r(15, 120, 3), j = w * 52, a = j / 12; return S(`Je krijgt ${eu(w)} per week. Hoeveel is dat gemiddeld per maand? Reken met 52 weken en 12 maanden.`, a, '€', 'Bereken eerst het bedrag per jaar.', [`${g(w)} × 52 = ${g(j)}`, `${g(j)} : 12 = ${g(a)}`], [[w * 4, 'Een maand is iets langer dan vier weken. Reken via een heel jaar.']]); },
        () => { const c = r(2, 12), m = c * 13, j = m * 12, a = c * 3; return S(`Je geeft ${eu(m)} per maand uit aan eten. Hoeveel is dat gemiddeld per week? Reken met 12 maanden en 52 weken.`, a, '€', 'Bereken eerst het bedrag per jaar.', [`${g(m)} × 12 = ${g(j)}`, `${g(j)} : 52 = ${g(a)}`], [[rond(m / 4), 'Een maand is iets langer dan vier weken. Reken via een heel jaar.']]); },
        () => { const a = kies([0.1, 0.15, 0.2, 0.25, 0.3]), km = r(1000, 8000, 500), k = rond(a * km); return S(`Je scooter kost ${eu(k)} per jaar. Je rijdt ${g(km)} kilometer per jaar. Hoeveel euro kost één kilometer?`, a, '€', 'Deel de kosten door het aantal kilometers.', [`${g(k)} : ${g(km)} = ${g(a)}`], [[rond(km / k), 'Je deelde andersom. Deel de kosten door de kilometers.']]); },
        () => { const h = r(400, 700, 20), e = r(150, 350, 10), o = r(100, 300, 10), tot = h + e + o, a = r(10, 150, 10), i = tot - a; return S(`Je inkomen is ${eu(i)} per maand. Je betaalt ${eu(h)} huur, ${eu(e)} eten en ${eu(o)} andere kosten. Hoeveel kom je per maand tekort?`, a, '€', 'Tel eerst alle uitgaven op.', [`${g(h)} + ${g(e)} + ${g(o)} = ${g(tot)}`, `${g(tot)} − ${g(i)} = ${g(a)}`], [[tot, 'Dat zijn alle uitgaven samen. Vergelijk ze met je inkomen.']]); },
      ],
    },
    {
      id: 'productie', naam: 'Kosten en productie', uitleg: 'Kostprijs, marktaandeel en productiviteit',
      makkelijk: [
        () => { const a = r(20, 500, 10), w = r(4, 40), q = a * w; return S(`Een bakkerij maakt ${g(q)} broden per dag met ${w} werknemers. Hoe hoog is de arbeidsproductiviteit per werknemer per dag?`, a, '', 'Deel de productie door het aantal werknemers.', [`${g(q)} : ${w} = ${g(a)}`]); },
        () => { const a = r(2, 30) + kies([0, 0.5]), q = r(100, 1000, 100), k = rond(a * q); return S(`Een fabriek maakt ${g(q)} mokken. De totale kosten zijn ${eu(k)}. Hoeveel kost één mok om te maken?`, a, '€', 'Deel de totale kosten door het aantal producten.', [`${g(k)} : ${g(q)} = ${g(a)}`]); },
        () => { const q = r(100, 2000, 100), v = r(2, 15), a = q * v; return S(`De variabele kosten zijn ${eu(v)} per product. Een bedrijf maakt ${g(q)} producten. Hoe hoog zijn de totale variabele kosten?`, a, '€', 'Variabele kosten groeien mee met het aantal producten.', [`${g(q)} × ${g(v)} = ${g(a)}`]); },
        () => { const v = r(1000, 9000, 500), b = r(500, 8000, 500), a = v + b; return S(`De vaste kosten zijn ${eu(v)} en de variabele kosten ${eu(b)}. Hoe hoog zijn de totale kosten?`, a, '€', 'Tel de vaste en variabele kosten op.', [`${g(v)} + ${g(b)} = ${g(a)}`]); },
      ],
      pittig: [
        () => { const q = r(500, 4000, 500), c = r(1, 8), vk = q * c, v = r(2, 12), a = c + v; return S(`Een bedrijf heeft ${eu(vk)} vaste kosten en maakt ${g(q)} producten. De variabele kosten zijn ${eu(v)} per product. Wat zijn de totale kosten per product?`, a, '€', 'Verdeel eerst de vaste kosten over alle producten.', [`${g(vk)} : ${g(q)} = ${g(c)}`, `${g(c)} + ${g(v)} = ${g(a)}`], [[c, 'Dat zijn alleen de vaste kosten per product.'], [v, 'Vergeet de vaste kosten niet.']]); },
        () => { const vk = r(1000, 9000, 500), q = r(100, 1000, 100), v = r(2, 12), b = q * v, a = vk + b; return S(`De vaste kosten zijn ${eu(vk)}. De variabele kosten zijn ${eu(v)} per product. Wat zijn de totale kosten bij ${g(q)} producten?`, a, '€', 'Bereken eerst alle variabele kosten samen.', [`${g(q)} × ${g(v)} = ${g(b)}`, `${g(vk)} + ${g(b)} = ${g(a)}`], [[b, 'Dat zijn alleen de variabele kosten.'], [vk + v, 'De variabele kosten gelden voor elk product.']]); },
        () => { const t = r(2000, 20000, 2000), p = kies([5, 10, 15, 20, 25, 30, 40]), d = t * p / 100; return S(`In een stad worden ${g(t)} fietsen per jaar verkocht. Eén winkel verkoopt er ${g(d)}. Hoe groot is het marktaandeel van die winkel?`, p, '%', 'Deel de afzet van de winkel door de totale afzet.', [`${g(d)} : ${g(t)} × 100 = ${p}`], [[100 - p, 'Dat is het marktaandeel van alle andere winkels.']]); },
        () => { const o = r(20, 200, 20), p = kies([5, 10, 15, 20, 25, 50]), v = o * p / 100, nw = o + v, w = r(5, 20), q = nw * w; return S(`Vorig jaar maakte elke werknemer ${o} producten per dag. Nu maken ${w} werknemers samen ${g(q)} producten per dag. Met hoeveel procent steeg de arbeidsproductiviteit?`, p, '%', 'Bereken eerst hoeveel één werknemer nu maakt.', [`${g(q)} : ${w} = ${g(nw)}`, `${g(nw)} − ${o} = ${g(v)}`, `${g(v)} : ${o} × 100 = ${p}`], [[v, 'Dat is de stijging in producten. Reken die nog om naar procenten.']]); },
        () => { const a = r(500, 4000, 100), j = r(3, 8), rw = r(500, 3000, 500), p = a * j + rw; return S(`Een machine kost ${eu(p)}. Na ${j} jaar is hij nog ${eu(rw)} waard. Hoeveel schrijft het bedrijf elk jaar af?`, a, '€', 'Haal de restwaarde van de prijs af en deel door het aantal jaren.', [`${g(p)} − ${g(rw)} = ${g(a * j)}`, `${g(a * j)} : ${j} = ${g(a)}`], [[a * j, 'Dat is de afschrijving over alle jaren samen.'], [rond(p / j), 'Vergeet de restwaarde niet.']]); },
      ],
    },
    {
      id: 'landen', naam: 'Overheid en buitenland', uitleg: 'Begroting, export en inkomen per hoofd',
      makkelijk: [
        () => { const a = r(2, 30), o = r(200, 400, 5), u = o + a; return S(`De overheid ontvangt ${o} miljard euro en geeft ${u} miljard euro uit. Hoeveel miljard is het begrotingstekort?`, a, '', 'Haal de ontvangsten van de uitgaven af.', [`${u} − ${o} = ${a}`]); },
        () => { const i = r(100, 600, 10), a = r(5, 90, 5), x = i + a; return S(`Een land exporteert voor ${x} miljard euro en importeert voor ${i} miljard euro. Hoeveel miljard is het handelsoverschot?`, a, '', 'Haal de import van de export af.', [`${x} − ${i} = ${a}`]); },
        () => { const p = kies([2, 2.5, 4, 5, 10]), t = kies([20, 30, 40, 50, 60]), c = rond(p * t / 100); return S(`Een product kost ${eu(p)}. Daarvan is ${eu(c)} accijns. Hoeveel procent van de prijs is accijns?`, t, '%', 'Deel de accijns door de prijs en doe dat × 100.', [`${g(c)} : ${g(p)} × 100 = ${t}`], [[100 - t, 'Dat is het deel van de prijs dat geen accijns is.']]); },
        () => { const s = r(300, 600, 10), k = r(2, 30), a = s + k; return S(`De staatsschuld is ${s} miljard euro. Dit jaar leent de overheid er ${k} miljard bij. Hoeveel miljard is de staatsschuld dan?`, a, '', 'Een tekort komt boven op de schuld die er al was.', [`${s} + ${k} = ${a}`]); },
      ],
      pittig: [
        () => { const a = r(1500, 45000, 500), m = r(4, 80, 2), ni = a * m / 1000; return S(`Een land heeft een nationaal inkomen van ${n(ni)} miljard euro en ${m} miljoen inwoners. Hoeveel euro is het inkomen per hoofd?`, a, '€', 'Maak van miljarden eerst miljoenen: doe × 1.000.', [`${n(ni)} × 1.000 = ${n(ni * 1000)}`, `${n(ni * 1000)} : ${m} = ${g(a)}`], [[rond(a / 1000), 'Je deelde miljarden door miljoenen. Maak er eerst allebei miljoenen van.']]); },
        () => { const ni = r(200, 1000, 100), q = kies([10, 20, 30, 40, 60, 70, 80]), x = ni * q / 100; return S(`Het nationaal inkomen is ${g(ni)} miljard euro. De export is ${g(x)} miljard euro. Hoe hoog is de exportquote?`, q, '%', 'Deel de export door het nationaal inkomen.', [`${g(x)} : ${g(ni)} × 100 = ${q}`], [[rond(ni / x * 100), 'Je deelde andersom. Deel de export door het nationaal inkomen.']]); },
        () => { const i = r(100, 500, 20), q = kies([75, 80, 90, 110, 120, 125]), x = i * q / 100; return S(`Een land exporteert voor ${n(x)} miljard euro en importeert voor ${i} miljard euro. Hoe hoog is de dekkingsgraad?`, q, '%', 'Dekkingsgraad = export : import × 100.', [`${n(x)} : ${i} × 100 = ${q}`], [[rond(i / x * 100), 'Je deelde andersom. Deel de export door de import.']]); },
        () => { const b = r(400, 1200, 100), q = kies([30, 40, 45, 50, 60, 75]), s = b * q / 100; return S(`De staatsschuld is ${g(s)} miljard euro. Het bbp is ${g(b)} miljard euro. Hoeveel procent van het bbp is de staatsschuld?`, q, '%', 'Deel de staatsschuld door het bbp en doe dat × 100.', [`${g(s)} : ${g(b)} × 100 = ${q}`], [[rond(b / s * 100), 'Je deelde andersom. Deel de staatsschuld door het bbp.']]); },
        () => { const p = r(50, 400, 10), t = kies([5, 10, 15, 20, 25]), k = rond(p * t / 100), a = rond(p + k); return S(`Een fiets uit het buitenland kost ${eu(p)}. Er komt ${t}% invoerrecht bij. Wat kost de fiets dan?`, a, '€', 'Bereken eerst het invoerrecht en tel dat bij de prijs op.', [`${g(p)} : 100 × ${t} = ${g(k)}`, `${g(p)} + ${g(k)} = ${g(a)}`], [[k, 'Dat is alleen het invoerrecht. Tel dat nog bij de prijs op.']]); },
      ],
    },
  ];

  // Leest een getal zoals leerlingen het typen: 1.250,50 · 1250,5 · 1250.50 · € 12,- · 15%
  const lees = (t) => {
    let s = String(t).replace(/[€$%\s\u00a0]/g, '').replace(/(euro|dollar|procent)$/i, '').replace(/,-+$/, '');
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    return /^\d+(\.\d*)?$|^\.\d+$/.test(s) ? parseFloat(s) : NaN;
  };
  const gelijk = (x, y) => Math.abs(x - y) < 0.0051;
  const toonAntwoord = (s) => s.e === '€' ? eu(s.a) : s.e === '%' ? `${n(s.a)}%` : s.e === '$' ? `${g(s.a)} dollar` : n(s.a);

  // Schudt een lijst.
  const schud = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // Een ronde van 10. Niveau 1: vijf makkelijk en vijf pittig; niveau 2: drie en zeven; niveau 3: alleen pittig.
  // had = de vragen die in deze sessie al geweest zijn; die komen niet terug. Binnen een ronde wisselen de soorten sommen steeds af.
  const NIVEAUS = ['van makkelijk naar lastig', 'iets lastiger', 'alleen lastige sommen'];
  // id mag ook een lijst met onderwerpen zijn. opbouw = aantal makkelijke sommen per niveau.
  const ronde = (id, niveau = 1, had = new Set(), aantal = 10, opbouw = [5, 3, 0]) => sommen([].concat(id), aantal, opbouw[Math.min(niveau, 3) - 1], had);
  // Sommen bij een of meer onderwerpen (onbekend, zoals 'alles' = alle onderwerpen); de eerste zijn makkelijk. Ook voor de werkbladenmaker.
  const sommen = (ids, aantal, makkelijk, had = new Set()) => {
    const keus = ONDERWERPEN.flatMap((x) => ids.filter((i) => i === x.id).map(() => x)), // staat een onderwerp er twee keer in, dan komt het vaker voor
       lijst = keus.length ? keus : ONDERWERPEN, uit = [], zak = {};
    const volgende = (naam, lijst) => { if (!zak[naam]?.length) zak[naam] = schud(lijst); return zak[naam].pop(); };
    for (let i = 0; i < aantal; i++) {
      const ond = volgende('onderwerp', lijst), soort = i < makkelijk ? 'makkelijk' : 'pittig', maak = volgende(ond.id + soort, ond[soort]);
      let s, t = 0;
      do { s = maak(); } while (had.has(s.v) && ++t < 50);
      had.add(s.v); s.onderwerp = ond.naam;
      // Dezelfde soort som met andere getallen, uitgewerkt: de uitleg die een leerling vooraf kan vragen.
      const deze = s;
      s.voorbeeld = () => { let x, k = 0; do { x = maak(); } while ((x.v === deze.v || gelijk(x.a, deze.a)) && ++k < 50); return x; };
      s.valkuil = (s.valkuil || []).filter(([f]) => !gelijk(f, s.a));
      uit.push(s);
    }
    return uit;
  };
  // Voor alle klassen: bedragen omrekenen van week naar maand naar jaar, en terug.
  const OMREKENEN = {
    id: 'omrekenen', naam: 'Bedragen omrekenen', uitleg: 'Van week naar maand naar jaar',
    makkelijk: [
      () => { const p = r(5, 60, 5), a = p * 12; return S(`${kies(['Je telefoonabonnement', 'Je sportschool', 'Een streamingdienst'])} kost ${eu(p)} per maand. Hoeveel is dat per jaar?`, a, '€', 'Een jaar heeft 12 maanden.', [`${g(p)} × 12 = ${g(a)}`]); },
      () => { const a = r(5, 60, 5), j = a * 12; return S(`Een verzekering kost ${eu(j)} per jaar. Hoeveel is dat per maand?`, a, '€', 'Een jaar heeft 12 maanden.', [`${g(j)} : 12 = ${g(a)}`], [[j * 12, 'Je vermenigvuldigde. Per maand is het minder dan per jaar, dus deel.']]); },
      () => { const w = r(2, 20), a = w * 52; return S(`Je krijgt ${eu(w)} zakgeld per week. Hoeveel is dat per jaar?`, a, '€', 'Een jaar heeft 52 weken.', [`${g(w)} × 52 = ${g(a)}`], [[w * 12, 'Een jaar heeft 12 maanden, maar 52 weken.']]); },
      () => { const k = r(20, 150, 10), a = k * 4; return S(`Een sportclub kost ${eu(k)} per kwartaal. Hoeveel is dat per jaar?`, a, '€', 'Een kwartaal is drie maanden. Een jaar heeft vier kwartalen.', [`${g(k)} × 4 = ${g(a)}`], [[k * 3, 'Een kwartaal is drie maanden, maar een jaar heeft vier kwartalen.']]); },
      () => { const a = r(5, 50, 5), h = a * 6; return S(`Je betaalt ${eu(h)} per half jaar. Hoeveel is dat per maand?`, a, '€', 'Een half jaar is 6 maanden.', [`${g(h)} : 6 = ${g(a)}`], [[h / 12, 'Een half jaar is 6 maanden, niet 12.']]); },
    ],
    pittig: [
      () => { const w = r(3, 60, 3), j = w * 52, a = j / 12; return S(`Je verdient ${eu(w)} per week. Hoeveel is dat gemiddeld per maand?`, a, '€', 'Bereken eerst het bedrag per jaar: 52 weken. Deel daarna door 12 maanden.', [`${g(w)} × 52 = ${g(j)}`, `${g(j)} : 12 = ${g(a)}`], [[w * 4, 'Een maand is iets langer dan vier weken. Reken via een heel jaar.']]); },
      () => { const c = r(1, 8), m = c * 13, j = m * 12, a = c * 3; return S(`Je geeft ${eu(m)} per maand uit. Hoeveel is dat gemiddeld per week?`, a, '€', 'Bereken eerst het bedrag per jaar: 12 maanden. Deel daarna door 52 weken.', [`${g(m)} × 12 = ${g(j)}`, `${g(j)} : 52 = ${g(a)}`], [[rond(m / 4), 'Een maand is iets langer dan vier weken. Reken via een heel jaar.']]); },
      () => { const a = r(5, 60, 5), k = a * 3; return S(`Je betaalt ${eu(k)} per kwartaal. Hoeveel is dat per maand?`, a, '€', 'Een kwartaal is drie maanden.', [`${g(k)} : 3 = ${g(a)}`], [[rond(k / 4), 'Een jaar heeft vier kwartalen, maar een kwartaal heeft drie maanden.']]); },
      () => { const m = r(10, 40, 5), a = r(10, 60, 10), j = m * 12 - a; return S(`Een abonnement kost ${eu(m)} per maand of ${eu(j)} per jaar. Hoeveel ben je per jaar goedkoper uit als je per jaar betaalt?`, a, '€', 'Reken het bedrag per maand eerst om naar een jaar.', [`${g(m)} × 12 = ${g(m * 12)}`, `${g(m * 12)} − ${g(j)} = ${g(a)}`], [[m * 12, 'Dat kost het per jaar als je per maand betaalt. Haal daar de prijs per jaar van af.']]); },
      () => { const w = r(2, 10), m = r(10, 40, 5), x = w * 52, y = m * 12, a = x + y; return S(`Je geeft ${eu(w)} per week uit aan snacks en ${eu(m)} per maand aan je telefoon. Hoeveel is dat samen per jaar?`, a, '€', 'Reken allebei de bedragen om naar een jaar en tel ze op.', [`${g(w)} × 52 = ${g(x)}`, `${g(m)} × 12 = ${g(y)}`, `${g(x)} + ${g(y)} = ${g(a)}`], [[(w + m) * 12, 'Het ene bedrag is per week. Een jaar heeft 52 weken.']]); },
    ],
  };
  // De onderwerpen staan overal op alfabet.
  ONDERWERPEN.push(OMREKENEN);
  ONDERWERPEN.sort((a, b) => a.naam.localeCompare(b.naam, 'nl'));
  let alKlas2 = false;
  // Klas 2: sommen met woorden die daar niet op de lijst staan eruit, eigen sommen erbij.
  const klas2 = () => { if (alKlas2) return; alKlas2 = true; ONDERWERPEN.forEach((o) => ['makkelijk', 'pittig'].forEach((soort) => {
    o[soort] = [...o[soort].filter((f) => !/afzet|brutowinst|nettowinst|inkoopwaarde|koopkracht/i.test(f.toString())), ...(o.klas2 ? o.klas2[soort] : [])];
  })); };
  return { klas2, ONDERWERPEN, NIVEAUS, ronde, sommen, lees, gelijk, toonAntwoord };
})();
