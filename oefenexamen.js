// Oefenexamen economie (GL/TL): eigen vragen in examenstijl, met verzonnen namen en cijfers.
// Afspraak: nooit vragen overnemen uit echte examens, methodes of andere oefensites.
// Soorten: mc (opties, goed = index, uitleg per optie), getal (goed, e = eenheid, model = stappen met punten, valkuil = [fout antwoord, uitleg, punten]),
// open (model = onderdelen met punten; de leerling kijkt zelf na). De punten van model tellen op tot punten.
// term = onderdeel van de syllabus economie vmbo 2027.
const OEFENEXAMEN = (() => {
  const tabel = (kop, rijen) => `<table><thead><tr>${kop.map((k) => `<th>${k}</th>`).join('')}</tr></thead><tbody>${rijen.map((r) => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
  // Lijngrafiek met jaren onder en waarden links.
  const grafiek = (punten, max, stap, asLinks) => {
    const x = (i) => 60 + i * (400 / (punten.length - 1)), y = (v) => 210 - (v / max) * 180;
    let s = '';
    for (let v = 0; v <= max; v += stap) s += `<line x1="60" x2="460" y1="${y(v)}" y2="${y(v)}" stroke="#E8E2D6"/><text x="50" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
    punten.forEach(([j], i) => { s += `<text x="${x(i)}" y="232" text-anchor="middle">${j}</text>`; });
    s += `<polyline points="${punten.map(([, v], i) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="#1F4FD1" stroke-width="3"/>`;
    punten.forEach(([, v], i) => { s += `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="#1F4FD1"/><text x="${x(i)}" y="${y(v) - 12}" text-anchor="middle" font-weight="700">${v}</text>`; });
    return `<p class="ox-as">${asLinks}</p><svg viewBox="0 0 490 240" role="img" aria-label="${asLinks}: ${punten.map(([j, v]) => `${j}: ${v}`).join(', ')}">${s}</svg>`;
  };
  // Vraag en aanbod: vraag p = 200 - 0,2q; aanbod p = 50 + 0,1q; evenwicht bij 500 stuks en € 100.
  const markt = (() => {
    const x = (q) => 60 + q * 0.5, y = (p) => 230 - p;
    let s = '';
    for (let p = 0; p <= 200; p += 20) s += `<line x1="60" x2="460" y1="${y(p)}" y2="${y(p)}" stroke="#E8E2D6"/>${p % 40 ? '' : `<text x="50" y="${y(p) + 5}" text-anchor="end">${p}</text>`}`;
    for (let q = 0; q <= 800; q += 100) s += `<line x1="${x(q)}" x2="${x(q)}" y1="30" y2="230" stroke="#E8E2D6"/><text x="${x(q)}" y="250" text-anchor="middle">${q}</text>`;
    const lijn = (a, b, kl, naam, ty) => `<line x1="${x(0)}" y1="${y(a)}" x2="${x(800)}" y2="${y(b)}" stroke="${kl}" stroke-width="3"/><text x="468" y="${ty}" fill="${kl}" font-weight="700">${naam}</text>`;
    return `<p class="ox-as">Prijs in euro</p><svg viewBox="0 0 540 278" role="img" aria-label="Grafiek met een dalende vraaglijn en een stijgende aanbodlijn. De lijnen snijden elkaar bij 500 telefoons en een prijs van 100 euro.">${s}${lijn(200, 40, '#C2306F', 'vraag', y(40) + 5)}${lijn(50, 130, '#1F4FD1', 'aanbod', y(130) + 5)}<text x="460" y="272" text-anchor="end" font-weight="600">Aantal telefoons</text></svg>`;
  })();
  return {
    onderwerpen: [
      {
        naam: 'Consumeren, geld en banken', stof: 'consumeren',
        advies: [['#/rekentrainer/sparen-lenen', 'Reken met sparen en lenen'], ['#/begrippenquiz/geld-schulden', 'Quiz: geld en schulden']],
        casussen: [
          { verhaal: 'Noa wil een scooter',
            bron: '<p>Noa (17) wil een scooter kopen van € 1.800. Ze heeft € 600 spaargeld. De rest kan ze lenen of eerst bij elkaar sparen.</p>' + tabel(['', 'Lenen', 'Sparen'], [
              ['Bedrag dat nog nodig is', '€ 1.200', '€ 1.200'], ['Per maand', '€ 56 terugbetalen', '€ 100 opzijzetten'], ['Aantal maanden', '24', '12']]),
            vragen: [
              { soort: 'mc', punten: 1, term: 'K/4A', v: 'Wat voor goed is de scooter voor Noa?',
                opties: ['Een collectief goed', 'Een gebruiksgoed', 'Een verbruiksgoed', 'Een dienst'], goed: 1,
                uitleg: ['Een collectief goed is voor iedereen en wordt door de overheid betaald, zoals een dijk.', 'Een gebruiksgoed kun je vaker gebruiken. Een scooter gaat jaren mee.', 'Een verbruiksgoed is na gebruik op, zoals een broodje.', 'Een dienst kun je niet vastpakken. Een scooter wel.'] },
              { soort: 'getal', punten: 2, term: 'K/4A', v: 'Hoeveel euro kredietkosten betaalt Noa als ze gaat lenen?', goed: 144, e: '€',
                model: [['24 × 56 = 1.344 (alles wat Noa terugbetaalt)', 1], ['1.344 − 1.200 = 144', 1]],
                valkuil: [[1344, 'Dat is alles wat Noa terugbetaalt. Het geleende bedrag moet er nog af.', 1], [1200, 'Dat is het bedrag dat ze leent. Kredietkosten zijn wat ze extra terugbetaalt.', 0]] },
              { soort: 'getal', punten: 2, term: 'K/4A', v: 'Stel dat Noa haar € 600 twee jaar op een spaarrekening laat staan, met 3% rente per jaar. De rente blijft op de rekening staan. Hoeveel euro staat er na twee jaar op? Rond af op twee cijfers achter de komma.', goed: 636.54, e: '€',
                model: [['Na jaar 1: 600 + 3% = 618', 1], ['Na jaar 2: 618 + 3% = 636,54', 1]],
                valkuil: [[636, 'Bijna. In het tweede jaar krijg je ook rente over de rente van jaar 1.', 1], [618, 'Dat is het bedrag na één jaar.', 1], [36, 'Dat is alleen de rente, zonder rente over rente. De vraag is hoeveel er op de rekening staat.', 0], [36.54, 'Dat is alleen de rente. De vraag is hoeveel er in totaal op de rekening staat.', 1]] },
              { soort: 'open', punten: 2, term: 'K/4A', v: 'Noa twijfelt tussen lenen en sparen. Noem één voordeel en één nadeel van lenen voor Noa.',
                model: [['Voordeel: ze heeft de scooter meteen en hoeft niet een jaar te wachten.', 1], ['Nadeel: ze betaalt kredietkosten (de scooter wordt duurder). Ook goed: ze zit twee jaar vast aan een maandbedrag.', 1]] },
            ] },
          { verhaal: 'Daan woont op kamers',
            bron: '<p>Daan (19) studeert en werkt. Dit is zijn begroting voor één maand.</p>' + tabel(['Inkomsten', 'Bedrag'], [['Loon', '€ 750'], ['Studiefinanciering', '€ 480']]) + tabel(['Uitgaven', 'Bedrag'], [['Huur', '€ 560'], ['Boodschappen', '€ 260'], ['Zorgverzekering', '€ 150'], ['Telefoon', '€ 25'], ['Kleding en uitgaan', '€ 210']]),
            vragen: [
              { soort: 'mc', punten: 1, term: 'K/4A', v: 'Welke uitgave van Daan hoort bij de vaste lasten?',
                opties: ['Boodschappen', 'Kleding', 'Huur', 'Uitgaan'], goed: 2,
                uitleg: ['Boodschappen zijn dagelijkse uitgaven. Het bedrag is elke week anders.', 'Kleding koop je af en toe. Dat is een incidentele uitgave.', 'De huur is elke maand hetzelfde en je moet hem betalen.', 'Uitgaan kies je zelf en kost niet elke maand hetzelfde.'] },
              { soort: 'getal', punten: 2, term: 'K/4A', v: 'Hoeveel euro houdt Daan per maand over?', goed: 25, e: '€',
                model: [['Inkomsten: 750 + 480 = 1.230 en uitgaven: 560 + 260 + 150 + 25 + 210 = 1.205', 1], ['1.230 − 1.205 = 25', 1]],
                valkuil: [[1230, 'Dat zijn alle inkomsten. De uitgaven moeten er nog af.', 0], [1205, 'Dat zijn alle uitgaven. Trek ze af van de inkomsten.', 0]] },
              { soort: 'getal', punten: 2, term: 'K/4A', v: 'Daan kocht een laptop van € 760. Over 4 jaar wil hij een nieuwe kopen voor dezelfde prijs. Zijn oude laptop is dan nog € 40 waard. Hoeveel euro moet hij per maand reserveren?', goed: 15, e: '€',
                model: [['Nodig: 760 − 40 = 720', 1], ['4 jaar is 48 maanden: 720 : 48 = 15', 1]],
                valkuil: [[180, 'Dat is het bedrag per jaar. Deel nog door 12.', 1], [15.83, 'Je vergat de restwaarde van € 40.', 1], [190, 'Dat is per jaar, en je vergat de restwaarde.', 0]] },
              { soort: 'open', punten: 2, term: 'K/4A', v: 'De huur van Daan gaat met € 40 per maand omhoog. Leg uit welk probleem hij krijgt en bedenk een oplossing.',
                model: [['Probleem: hij houdt nu € 25 over, dus hij komt elke maand € 15 tekort.', 1], ['Oplossing: minder uitgeven, bijvoorbeeld aan uitgaan, of meer gaan werken.', 1]] },
            ] },
          { verhaal: 'Yara kiest een telefoon',
            bron: '<p>Yara (16) wil een nieuwe telefoon. Ze kan het toestel los kopen of het krijgen bij een abonnement.</p>' + tabel(['', 'Toestel los', 'Bij abonnement'], [['Toestel', '€ 480', '€ 0'], ['Abonnement per maand', '€ 12', '€ 35'], ['Looptijd', '24 maanden', '24 maanden']]),
            vragen: [
              { soort: 'getal', punten: 2, term: 'K/4A', v: 'Hoeveel euro is Yara in 24 maanden in totaal kwijt als ze het toestel los koopt?', goed: 768, e: '€',
                model: [['24 × 12 = 288', 1], ['288 + 480 = 768', 1]],
                valkuil: [[288, 'Dat is alleen het abonnement. Tel het toestel er nog bij op.', 1], [492, 'Je telde maar één maand abonnement mee. Het zijn er 24.', 0], [840, 'Dat zijn de kosten bij het abonnement van € 35.', 0]] },
              { soort: 'getal', punten: 2, term: 'K/4A', v: 'Hoeveel procent is Yara duurder uit als ze het toestel bij een abonnement neemt? Vergelijk met het toestel los. Rond af op één cijfer achter de komma.', goed: 9.4, e: '%',
                model: [['Bij abonnement: 24 × 35 = 840', 1], ['(840 − 768) : 768 × 100 = 9,4%', 1]],
                valkuil: [[72, 'Dat is het verschil in euro. Reken dat nog om naar procenten.', 1], [8.6, 'Je deelde door 840. Je vergelijkt met het toestel los, dus deel door 768.', 1]] },
              { soort: 'mc', punten: 1, term: 'K/4A', v: 'Yara zoekt informatie van iemand die er geen belang bij heeft welke telefoon ze koopt. Waar vindt ze die?',
                opties: ['In de reclame van de telefoonmaker', 'Bij een influencer die voor zijn filmpje wordt betaald', 'In een test van de Consumentenbond', 'Bij de verkoper in de winkel'], goed: 2,
                uitleg: ['De maker wil zijn eigen telefoon verkopen.', 'Wie betaald wordt, is meestal niet onafhankelijk.', 'De Consumentenbond verkoopt zelf geen telefoons en vergelijkt merken met elkaar.', 'De verkoper wil graag iets verkopen. Dat hoeft niet de beste keuze voor Yara te zijn.'] },
              { soort: 'open', punten: 2, term: 'K/4A', v: 'Een verkoper staat vaak sterker dan een klant. Leg uit waarom dat zo is, en noem één ding dat Yara vooraf kan doen om sterker te staan.',
                model: [['De verkoper weet meer van het product en de prijs dan de klant.', 1], ['Yara kan vooraf prijzen en tests vergelijken. Ook goed: de voorwaarden lezen, of iemand meenemen die er verstand van heeft.', 1]] },
            ] },
        ],
      },
      {
        naam: 'Werken, produceren en ondernemen', stof: 'produceren',
        advies: [['#/rekentrainer/winst', 'Reken met omzet, kosten en winst'], ['#/begrippenquiz/ondernemen', 'Quiz: ondernemen']],
        casussen: [
          { verhaal: 'Broodjeszaak De Korst',
            bron: '<p>Sem heeft een broodjeszaak. Dit zijn de cijfers van één maand. Alle prijzen zijn zonder btw.</p>' + tabel(['', 'Maart'], [
              ['Verkochte broodjes', '2.000'], ['Verkoopprijs per broodje', '€ 5,00'], ['Inkoopprijs per broodje', '€ 1,80'], ['Huur', '€ 1.900'], ['Loon', '€ 2.700'], ['Overige kosten', '€ 600']]),
            vragen: [
              { soort: 'getal', punten: 1, term: 'K/5A', v: 'Hoeveel euro is de omzet in maart?', goed: 10000, e: '€',
                model: [['2.000 × 5 = 10.000', 1]], valkuil: [[2000, 'Dat is de afzet: het aantal verkochte broodjes. Omzet = afzet × verkoopprijs.', 0], [3600, 'Je rekende met de inkoopprijs. Voor de omzet gebruik je de verkoopprijs.', 0]] },
              { soort: 'getal', punten: 3, term: 'K/5A', v: 'Hoeveel euro is de nettowinst in maart?', goed: 1200, e: '€',
                model: [['Inkoopwaarde: 2.000 × 1,80 = 3.600', 1], ['Brutowinst: 10.000 − 3.600 = 6.400', 1], ['Nettowinst: 6.400 − 1.900 − 2.700 − 600 = 1.200', 1]],
                valkuil: [[6400, 'Dat is de brutowinst. De huur, het loon en de overige kosten moeten er nog af.', 2], [4800, 'Je vergat de inkoopwaarde van de broodjes.', 0]] },
              { soort: 'getal', punten: 2, term: 'K/5A', v: 'Over een broodje betaalt de klant 9% btw. Hoeveel euro betaalt een klant voor één broodje?', goed: 5.45, e: '€',
                model: [['5,00 : 100 × 9 = 0,45', 1], ['5,00 + 0,45 = 5,45', 1]],
                valkuil: [[0.45, 'Dat is alleen de btw. Tel die nog bij de prijs op.', 1], [6.05, 'Je rekende met 21%. Voor dit broodje geldt 9%.', 0]] },
              { soort: 'open', punten: 2, term: 'K/5A', v: 'In april verkoopt Sem 2.500 broodjes. Zijn huur blijft gelijk. Leg uit dat de huurkosten per broodje dan lager worden.',
                model: [['De huur is een vaste kostenpost: het bedrag verandert niet als je meer verkoopt.', 1], ['Dat bedrag wordt over meer broodjes verdeeld, dus per broodje is het minder. (Van € 0,95 naar € 0,76.)', 1]] },
            ] },
          { verhaal: 'Fietstassen en robots',
            bron: '<p>Een fabriek maakt fietstassen. Dit jaar doen robots een deel van het werk.</p>' + tabel(['', 'Vorig jaar', 'Dit jaar'], [['Productie (tassen)', '60.000', '72.000'], ['Aantal werknemers', '20', '16']]),
            vragen: [
              { soort: 'getal', punten: 1, term: 'K/5A', v: 'Hoeveel tassen maakte één werknemer vorig jaar gemiddeld?', goed: 3000, e: '',
                model: [['60.000 : 20 = 3.000', 1]], valkuil: [[4500, 'Dat is de uitkomst van dit jaar.', 0]] },
              { soort: 'getal', punten: 2, term: 'K/5A', v: 'Met hoeveel procent is de arbeidsproductiviteit dit jaar gestegen?', goed: 50, e: '%',
                model: [['Dit jaar: 72.000 : 16 = 4.500 tassen per werknemer', 1], ['(4.500 − 3.000) : 3.000 × 100 = 50%', 1]],
                valkuil: [[20, 'Dat is de stijging van de hele productie. Arbeidsproductiviteit gaat over de productie per werknemer.', 0], [33.33, 'Je deelde door het nieuwe getal. Deel altijd door het oude.', 1], [33, 'Je deelde door het nieuwe getal. Deel altijd door het oude.', 1], [1500, 'Dat is de stijging in tassen. Reken die nog om naar procenten.', 1], [150, 'De nieuwe productiviteit is 150% van de oude. De stijging is dus 150 − 100.', 1]] },
              { soort: 'mc', punten: 1, term: 'K/5A', v: 'Wat is er door de robots veranderd aan de productie?',
                opties: ['De productie is arbeidsintensiever geworden', 'De productie is kapitaalintensiever geworden', 'De fabriek hoort nu bij de tertiaire sector', 'De fabriek heeft nu minder investeringen nodig'], goed: 1,
                uitleg: ['Arbeidsintensief betekent dat mensen het meeste werk doen. Hier werken juist minder mensen.', 'Machines nemen werk over van mensen. Dan is de productie kapitaalintensiever.', 'Een fabriek hoort bij de secundaire sector, ook met robots.', 'Robots kopen is juist een investering.'] },
              { soort: 'open', punten: 2, term: 'K/5A', v: 'Door de robots verliezen vier mensen hun baan. Welk soort werkloosheid is dit? Leg je antwoord uit.',
                model: [['Dit is structurele werkloosheid.', 1], ['De oorzaak is een verandering in de manier van produceren (nieuwe techniek), niet dat klanten minder kopen.', 1]] },
            ] },
          { verhaal: 'Monteurs gezocht',
            bron: '<p>In een verzonnen stad zijn te weinig monteurs. Esra is monteur en werkt als zzp\'er.</p>' + tabel(['Monteurs in de stad', '2024', '2026'], [['Vacatures', '200', '320'], ['Werkzoekenden', '250', '160']]) + tabel(['Esra', 'Bedrag'], [['Uurtarief zonder btw', '€ 50'], ['Btw', '21%']]),
            vragen: [
              { soort: 'mc', punten: 1, term: 'K/5A', v: 'Hoe ziet de arbeidsmarkt voor monteurs eruit in 2026?',
                opties: ['Ruim, want er zijn meer vacatures dan in 2024', 'Krap, want er zijn meer vacatures dan werkzoekenden', 'Ruim, want er zijn minder werkzoekenden dan vacatures', 'Krap, want er zijn meer werkzoekenden dan vacatures'], goed: 1,
                uitleg: ['Ruim betekent dat er meer werkzoekenden zijn dan vacatures. Dat is hier niet zo.', 'Er zijn 320 vacatures en maar 160 werkzoekenden. Bedrijven vinden moeilijk personeel.', 'De cijfers kloppen, maar dit heet juist een krappe arbeidsmarkt.', 'Het is andersom: er zijn meer vacatures dan werkzoekenden.'] },
              { soort: 'open', punten: 2, term: 'K/5A', v: 'Leg uit wat er door deze arbeidsmarkt waarschijnlijk gebeurt met het loon van monteurs.',
                model: [['Bedrijven zoeken allemaal dezelfde monteurs en moeten hun best doen om er één te krijgen.', 1], ['Daardoor bieden ze meer loon, dus het loon stijgt.', 1]] },
              { soort: 'getal', punten: 2, term: 'K/5A', v: 'Esra werkt 6 uur bij een klant. Hoeveel euro betaalt de klant, inclusief btw?', goed: 363, e: '€',
                model: [['6 × 50 = 300', 1], ['300 × 1,21 = 363', 1]],
                valkuil: [[300, 'Dat is het bedrag zonder btw. De klant betaalt ook 21% btw.', 1], [63, 'Dat is alleen de btw. Tel die nog bij de € 300 op.', 1], [60.5, 'Dat is één uur met btw. Esra werkt 6 uur.', 1]] },
              { soort: 'getal', punten: 2, term: 'K/5A', v: 'Esra koopt een kraan voor € 96,80, inclusief 21% btw. Hoeveel euro kost de kraan zonder btw?', goed: 80, e: '€',
                model: [['De prijs met btw is 121%', 1], ['96,80 : 121 × 100 = 80', 1]],
                valkuil: [[76.47, 'Je haalde 21% van de prijs met btw af. De btw is berekend over de prijs zonder btw. Deel dus door 1,21.', 0], [16.8, 'Dat is het bedrag aan btw. De vraag is de prijs zonder btw.', 1], [117.13, 'Je telde er nog een keer btw bij op.', 0]] },
            ] },
        ],
      },
      {
        naam: 'De overheid', stof: 'overheid',
        advies: [['#/begrippenquiz/overheid', 'Quiz: overheid'], ['#/rekentrainer/loon', 'Reken met loon']],
        casussen: [
          { verhaal: 'Een land wordt ouder',
            bron: '<p>In de grafiek zie je hoeveel 67-plussers er zijn in een verzonnen land. In dit land krijgt iedereen vanaf 67 jaar AOW, net als in Nederland nu. De cijfers na 2026 zijn een verwachting.</p>' + grafiek([['2000', 20], ['2010', 24], ['2020', 30], ['2030', 38], ['2040', 45]], 50, 10, 'Aantal 67-plussers per 100 werkenden'),
            vragen: [
              { soort: 'mc', punten: 1, term: 'K/6', v: 'In welke periode stijgt het aantal 67-plussers per 100 werkenden het meest?',
                opties: ['2000 tot 2010', '2010 tot 2020', '2020 tot 2030', '2030 tot 2040'], goed: 2,
                uitleg: ['Hier is de stijging 24 − 20 = 4.', 'Hier is de stijging 30 − 24 = 6.', 'Van 30 naar 38 is een stijging van 8. Dat is de grootste stijging.', 'In 2040 is het aantal het hoogst, maar de stijging is 45 − 38 = 7.'] },
              { soort: 'open', punten: 2, term: 'K/6', v: 'Leg met de grafiek uit dat het voor dit land moeilijker wordt om de AOW te betalen.',
                model: [['Er komen meer ouderen per 100 werkenden (van 20 naar 45), dus er moet meer AOW worden betaald.', 1], ['Er zijn per oudere minder werkenden die de premie voor de AOW betalen.', 1]] },
              { soort: 'mc', punten: 1, term: 'K/6', v: 'Welke uitkering is een sociale voorziening?',
                opties: ['De bijstand', 'De AOW', 'De WW', 'De WIA'], goed: 0,
                uitleg: ['De bijstand wordt betaald uit belastinggeld en is voor mensen die niets anders hebben.', 'De AOW is een volksverzekering. Daarvoor betaal je premie.', 'De WW is een werknemersverzekering.', 'De WIA is een werknemersverzekering voor mensen die door ziekte minder kunnen werken.'] },
              { soort: 'getal', punten: 2, term: 'K/6', v: 'De overheid in dit land heft accijns op benzine. Een liter kost aan de pomp € 2,00. Daarvan is € 0,80 accijns. Hoeveel procent van de prijs is accijns?', goed: 40, e: '%',
                model: [['Het deel gedeeld door het geheel: 0,80 : 2,00 = 0,4', 1], ['0,4 × 100 = 40%', 1]],
                valkuil: [[250, 'Je deelde andersom. Deel de accijns door de hele prijs.', 0], [60, 'Dat is het deel van de prijs dat géén accijns is.', 1], [0.4, 'Bijna. Doe dit nog keer 100 om er procenten van te maken.', 1], [80, 'Dat is 80 cent, niet 80 procent. Deel de accijns door de hele prijs.', 0]] },
            ] },
          { verhaal: 'De loonstrook van Mila',
            bron: '<p>Mila werkt bij een tuincentrum. Dit staat op haar loonstrook van mei.</p>' + tabel(['', 'Bedrag'], [['Brutoloon', '€ 2.400'], ['Loonheffing', '€ 360'], ['Pensioenpremie', '€ 120'], ['Nettoloon', '?']]),
            vragen: [
              { soort: 'getal', punten: 1, term: 'K/6', v: 'Hoeveel euro is het nettoloon van Mila?', goed: 1920, e: '€',
                model: [['2.400 − 360 − 120 = 1.920', 1]], valkuil: [[2040, 'Je vergat de pensioenpremie.', 0], [2880, 'Je telde de inhoudingen erbij op. Ze gaan er juist af.', 0]] },
              { soort: 'mc', punten: 1, term: 'K/6', v: 'In de loonheffing zit loonbelasting. Wat voor belasting is dat?',
                opties: ['Een accijns', 'Een indirecte belasting', 'Een belasting van de gemeente', 'Een directe belasting'], goed: 3,
                uitleg: ['Accijns betaal je op producten zoals benzine en alcohol.', 'Een indirecte belasting zit in de prijs van wat je koopt, zoals btw.', 'Loonbelasting gaat naar het Rijk. De ozb is een voorbeeld van een gemeentelijke belasting.', 'Loonbelasting betaal je over je inkomen. Dat is een directe belasting.'] },
              { soort: 'getal', punten: 2, term: 'K/6', v: 'Hoeveel procent van haar brutoloon betaalt Mila aan loonheffing?', goed: 15, e: '%',
                model: [['360 : 2.400 = 0,15', 1], ['0,15 × 100 = 15%', 1]],
                valkuil: [[20, 'Je rekende met alle inhoudingen. De vraag gaat alleen over de loonheffing.', 1], [18.75, 'Je deelde door het nettoloon. De vraag gaat over het brutoloon.', 0], [0.15, 'Bijna. Doe dit nog keer 100 om er procenten van te maken.', 1]] },
              { soort: 'open', punten: 2, term: 'K/6', v: 'Mila krijgt nu geen uitkering, maar ze betaalt wel premies voor de sociale zekerheid. Geef twee redenen waarom dat zo geregeld is.',
                model: [['Van de premies worden uitkeringen betaald aan mensen die nu geld nodig hebben, zoals ouderen (solidariteit).', 1], ['Mila is zelf ook verzekerd. Zij krijgt later AOW, of eerder een uitkering als ze die nodig heeft.', 1]] },
            ] },
          { verhaal: 'Een heffing op frisdrank',
            bron: '<p>In een verzonnen land komt er een heffing op frisdrank met veel suiker. De winkels rekenen de heffing door in de prijs.</p>' + tabel(['', 'Vóór de heffing', 'Na de heffing'], [['Prijs per fles', '€ 1,50', '€ 1,80'], ['Waarvan heffing', '€ 0', '€ 0,30'], ['Verkochte flessen per week', '40.000', '30.000']]),
            vragen: [
              { soort: 'getal', punten: 1, term: 'K/6', v: 'Hoeveel euro krijgt de overheid per week binnen door de heffing?', goed: 9000, e: '€',
                model: [['30.000 × 0,30 = 9.000', 1]], valkuil: [[12000, 'Je rekende met de verkoop van vóór de heffing. Nu worden er 30.000 flessen verkocht.', 0], [54000, 'Dat is de hele omzet. De overheid krijgt alleen de heffing van € 0,30 per fles.', 0]] },
              { soort: 'getal', punten: 2, term: 'K/6', v: 'Met hoeveel procent is de verkoop door de heffing gedaald?', goed: 25, e: '%',
                model: [['40.000 − 30.000 = 10.000', 1], ['10.000 : 40.000 × 100 = 25%', 1]],
                valkuil: [[33.33, 'Je deelde door het nieuwe getal. Deel altijd door het oude.', 1], [33, 'Je deelde door het nieuwe getal. Deel altijd door het oude.', 1], [75, 'Dat is het deel dat over is. De daling is 100 − 75.', 1], [10000, 'Dat is de daling in flessen. Reken die nog om naar procenten.', 1]] },
              { soort: 'mc', punten: 1, term: 'K/6', v: 'De heffing zit in de prijs van de fles. Wat voor belasting is dat?',
                opties: ['Een directe belasting', 'Een indirecte belasting', 'Een premie', 'Een belasting van de gemeente'], goed: 1,
                uitleg: ['Een directe belasting betaal je over bijvoorbeeld je inkomen.', 'Je betaalt hem via de prijs van een product. Dat is een indirecte belasting.', 'Een premie betaal je voor een verzekering.', 'Deze heffing is van het land, niet van een gemeente.'] },
              { soort: 'open', punten: 2, term: 'K/6', v: 'Noem twee doelen die de overheid met deze heffing kan bereiken.',
                model: [['Mensen kopen minder frisdrank met suiker. Dat is beter voor hun gezondheid (gedrag sturen).', 1], ['De overheid krijgt extra inkomsten, bijvoorbeeld om zorg van te betalen.', 1]] },
            ] },
        ],
      },
      {
        naam: 'Internationale handel en ontwikkeling', stof: 'internationaal',
        advies: [['#/rekentrainer/wisselkoersen', 'Reken met wisselkoersen'], ['#/begrippenquiz/internationale-handel', 'Quiz: internationale handel']],
        casussen: [
          { verhaal: 'Fietsen voor Amerika',
            bron: '<p>Een Nederlands bedrijf verkoopt fietsen aan klanten in de Verenigde Staten. Een fiets kost € 900. De Amerikaanse klant betaalt in dollars.</p>' + tabel(['', 'Januari', 'Juni'], [['€ 1 is waard', '1,10 dollar', '1,20 dollar']]) + tabel(['', 'Vorig jaar', 'Dit jaar'], [['Exportwaarde', '€ 240.000', '€ 276.000']]),
            vragen: [
              { soort: 'getal', punten: 1, term: 'K/7', v: 'Hoeveel dollar kost een fiets in januari?', goed: 990, e: '$',
                model: [['900 × 1,10 = 990', 1]], valkuil: [[818.18, 'Je hebt gedeeld. Van euro naar dollar vermenigvuldig je met de koers.', 0], [1080, 'Je gebruikte de koers van juni.', 0]] },
              { soort: 'mc', punten: 1, term: 'K/7', v: 'De koers van de euro stijgt tussen januari en juni. Wat gebeurt er daardoor waarschijnlijk met de export van deze fietsen naar Amerika?',
                opties: ['De export stijgt, want de fiets wordt in dollars goedkoper', 'De export stijgt, want de euro is meer waard', 'De export blijft gelijk, want de prijs in euro\'s verandert niet', 'De export daalt, want de fiets wordt in dollars duurder'], goed: 3,
                uitleg: ['De fiets wordt in dollars juist duurder: van 990 naar 1.080 dollar.', 'Een duurdere euro is voor Amerikaanse klanten juist een nadeel.', 'De prijs in euro\'s blijft gelijk, maar de Amerikaan betaalt in dollars en is meer kwijt.', 'De prijs gaat van 990 naar 1.080 dollar. Dan kopen Amerikanen waarschijnlijk minder fietsen.'] },
              { soort: 'getal', punten: 2, term: 'K/7', v: 'Met hoeveel procent is de exportwaarde dit jaar gestegen?', goed: 15, e: '%',
                model: [['276.000 − 240.000 = 36.000', 1], ['36.000 : 240.000 × 100 = 15%', 1]],
                valkuil: [[13.04, 'Je deelde door het nieuwe getal. Deel altijd door het oude.', 1], [13, 'Je deelde door het nieuwe getal. Deel altijd door het oude.', 1], [115, 'Het nieuwe bedrag is 115% van het oude. De stijging is dus 115 − 100.', 1], [36000, 'Dat is de stijging in euro. Reken die nog om naar procenten.', 1]] },
              { soort: 'open', punten: 2, term: 'K/7', v: 'Stel dat Amerika een invoerrecht gaat heffen op buitenlandse fietsen. Leg uit waarom een land dat doet, en noem één nadeel voor de Amerikaanse consument.',
                model: [['Reden: buitenlandse fietsen worden duurder. Zo beschermt het land zijn eigen bedrijven en banen.', 1], ['Nadeel: de consument betaalt meer voor een fiets. Ook goed: er is minder keuze.', 1]] },
            ] },
          { verhaal: 'Een land dat leeft van cacao',
            bron: '<p>Land A en land B zijn verzonnen. Land A verdient het meeste geld met cacao.</p>' + tabel(['', 'Land A', 'Land B'], [['Nationaal inkomen', '€ 24 miljard', '€ 480 miljard'], ['Aantal inwoners', '16 miljoen', '12 miljoen'], ['Deel van de export dat cacao is', '70%', '0%']]),
            vragen: [
              { soort: 'getal', punten: 2, term: 'K/7', v: 'Hoeveel euro is het inkomen per hoofd van de bevolking in land A?', goed: 1500, e: '€',
                model: [['Maak er allebei miljoenen van: 24 miljard is 24.000 miljoen', 1], ['24.000 : 16 = 1.500', 1]],
                valkuil: [[1.5, 'Je deelde miljarden door miljoenen. Maak er eerst allebei miljoenen van.', 1], [40000, 'Dat is het inkomen per hoofd van land B.', 0]] },
              { soort: 'mc', punten: 1, term: 'K/7', v: 'Boeren in land A verbouwen bijna alleen cacao. Hoe heet dat?',
                opties: ['Monocultuur', 'Protectionisme', 'Wederuitvoer', 'Globalisering'], goed: 0,
                uitleg: ['Bij een monocultuur wordt er vooral één gewas verbouwd.', 'Protectionisme is het beschermen van eigen bedrijven tegen het buitenland.', 'Wederuitvoer is import die bijna zonder bewerking weer wordt geëxporteerd.', 'Globalisering betekent dat landen steeds meer met elkaar handelen en samenwerken.'] },
              { soort: 'open', punten: 2, term: 'K/7', v: 'De wereldprijs van cacao daalt sterk. Leg uit dat land A daardoor in de problemen komt.',
                model: [['70% van de export is cacao, dus het land verdient veel minder aan de export.', 1], ['Daardoor is er minder geld voor bijvoorbeeld onderwijs, wegen en investeringen. Ook goed: boeren verliezen inkomen of werk.', 1]] },
              { soort: 'open', punten: 1, term: 'K/7', v: 'Het inkomen per hoofd zegt niet alles over hoe goed mensen het hebben. Geef daarvoor één reden.',
                model: [['Het inkomen kan ongelijk verdeeld zijn. Ook goed: onbetaald werk en eigen voedsel tellen niet mee, of de prijzen zijn in elk land anders.', 1]] },
            ] },
          { verhaal: 'Een land dat veel handelt',
            bron: '<p>Land C is verzonnen. Het is lid van de Europese Unie, maar betaalt met zijn eigen munt.</p>' + tabel(['Land C', 'Bedrag per jaar'], [['Nationaal inkomen', '€ 400 miljard'], ['Exportwaarde', '€ 120 miljard'], ['Importwaarde', '€ 100 miljard']]),
            vragen: [
              { soort: 'getal', punten: 2, term: 'K/7', v: 'Hoeveel procent is de exportquote van land C?', goed: 30, e: '%',
                model: [['120 : 400 = 0,3', 1], ['0,3 × 100 = 30%', 1]],
                valkuil: [[25, 'Dat is de importquote. Gebruik de exportwaarde.', 0], [120, 'Je deelde de export door de import. Dat is de dekkingsgraad.', 0], [0.3, 'Bijna. Doe dit nog keer 100 om er procenten van te maken.', 1], [333.33, 'Je deelde andersom. Deel de export door het nationaal inkomen.', 0]] },
              { soort: 'mc', punten: 1, term: 'K/7', v: 'Wat klopt er over land C?',
                opties: ['Het hoort bij de eurozone, maar niet bij de EU', 'Het hoort bij de EU en bij de eurozone', 'Het hoort bij de EU, maar niet bij de eurozone', 'Het hoort niet bij de EU en niet bij de eurozone'], goed: 2,
                uitleg: ['Land C is juist wel lid van de EU.', 'Bij de eurozone horen alleen EU-landen die met de euro betalen.', 'Het is lid van de EU, maar het heeft een eigen munt.', 'In de tekst staat dat land C lid is van de EU.'] },
              { soort: 'open', punten: 2, term: 'K/7', v: 'Een arm buurland wordt getroffen door een overstroming. Land C wil helpen. Geef één voorbeeld van noodhulp en één voorbeeld van structurele hulp.',
                model: [['Noodhulp: hulp die meteen nodig is, zoals eten, tenten of medicijnen.', 1], ['Structurele hulp: hulp voor de lange termijn, zoals het bouwen van dijken, scholen of wegen.', 1]] },
              { soort: 'open', punten: 2, term: 'K/7', v: 'Een boerin in het buurland krijgt een microkrediet. Leg uit hoe zo\'n kleine lening haar kan helpen om uit de armoede te komen.',
                model: [['Met de lening kan ze investeren, bijvoorbeeld in zaaigoed of een waterpomp.', 1], ['Daardoor produceert en verdient ze meer. Dan kan ze sparen of opnieuw investeren.', 1]] },
            ] },
        ],
      },
      {
        naam: 'Verrijkingsstof', stof: 'verrijking',
        advies: [['#/rekentrainer/indexcijfers', 'Reken met indexcijfers'], ['#/begrippenquiz/markt-prijs', 'Quiz: markt en prijs']],
        casussen: [
          { verhaal: 'Alles wordt duurder',
            bron: '<p>In een verzonnen land is gemeten hoeveel de prijzen zijn gestegen. Het basisjaar is 2024 (indexcijfer 100).</p>' + tabel(['Uitgaven', 'Gewicht', 'Indexcijfer 2026'], [['Wonen', '50', '108'], ['Eten en drinken', '30', '110'], ['Overig', '20', '105']]),
            vragen: [
              { soort: 'getal', punten: 2, term: 'V/1', v: 'Bereken het gewogen gemiddelde indexcijfer voor 2026.', goed: 108, e: '',
                model: [['50 × 108 + 30 × 110 + 20 × 105 = 10.800', 1], ['10.800 : 100 = 108', 1]],
                valkuil: [[107.67, 'Je telde alle drie de groepen even zwaar. Gebruik de gewichten.', 0], [107.7, 'Je telde alle drie de groepen even zwaar. Gebruik de gewichten.', 0], [10800, 'Deel nog door de som van de gewichten (100).', 1]] },
              { soort: 'mc', punten: 1, term: 'V/1', v: 'Waarom heeft wonen het hoogste gewicht?',
                opties: ['Omdat huizen het meest in prijs zijn gestegen', 'Omdat iedereen een huis nodig heeft', 'Omdat mensen aan wonen het grootste deel van hun geld uitgeven', 'Omdat de overheid de huren bepaalt'], goed: 2,
                uitleg: ['Het gewicht zegt niets over de prijsstijging. Eten en drinken steeg hier het meest.', 'Eten heeft ook iedereen nodig, maar dat heeft een lager gewicht.', 'Hoe meer geld mensen ergens aan uitgeven, hoe zwaarder het meetelt.', 'Het gewicht hangt af van wat mensen uitgeven, niet van de overheid.'] },
              { soort: 'getal', punten: 1, term: 'V/1', v: 'De prijzen zijn dus 8% gestegen. De lonen stegen in dezelfde tijd met 6%. Met hoeveel procent is de koopkracht ongeveer gedaald?', goed: 2, e: '%',
                model: [['8 − 6 = 2', 1]], valkuil: [[14, 'Je telde de percentages op. Trek ze van elkaar af.', 0]] },
              { soort: 'open', punten: 2, term: 'V/1', v: 'De vakbond wil volledige prijscompensatie. Leg uit wat dat betekent voor de koopkracht van werknemers, en noem één nadeel voor werkgevers.',
                model: [['De lonen stijgen even hard als de prijzen, dus de koopkracht blijft gelijk.', 1], ['Nadeel: de loonkosten stijgen. Daardoor is er minder winst of moeten de prijzen omhoog.', 1]] },
            ] },
          { verhaal: 'De markt voor tweedehands telefoons',
            bron: '<p>In de grafiek zie je de vraag naar en het aanbod van tweedehands telefoons in een stad.</p>' + markt,
            vragen: [
              { soort: 'getal', punten: 1, term: 'V/1', v: 'Lees de evenwichtsprijs af. Hoeveel euro is die?', goed: 100, e: '€',
                model: [['De lijnen snijden elkaar bij een prijs van € 100.', 1]], valkuil: [[500, 'Dat is de evenwichtshoeveelheid. De prijs lees je links af.', 0]] },
              { soort: 'mc', punten: 1, term: 'V/1', v: 'Stel dat de prijs € 80 is. Wat is er dan aan de hand?',
                opties: ['Er worden meer telefoons gevraagd dan aangeboden', 'Er worden meer telefoons aangeboden dan gevraagd', 'Vraag en aanbod zijn gelijk', 'Niemand wil een telefoon kopen'], goed: 0,
                uitleg: ['Bij € 80 worden 600 telefoons gevraagd en maar 300 aangeboden.', 'Dat is zo bij een prijs boven de evenwichtsprijs.', 'Dat is alleen zo bij de evenwichtsprijs van € 100.', 'Bij een lage prijs willen juist meer mensen kopen.'] },
              { soort: 'open', punten: 2, term: 'V/1', v: 'Nieuwe telefoons worden veel duurder. Leg uit wat er daardoor gebeurt met de prijs van tweedehands telefoons.',
                model: [['Meer mensen willen een tweedehands telefoon: de vraag stijgt (de vraaglijn schuift naar rechts).', 1], ['Daardoor stijgt de prijs van tweedehands telefoons.', 1]] },
              { soort: 'mc', punten: 1, term: 'V/1', v: 'Er zijn veel verkopers. Hun telefoons verschillen van elkaar. Welke marktvorm past hierbij?',
                opties: ['Monopolie', 'Volkomen concurrentie', 'Oligopolie', 'Monopolistische concurrentie'], goed: 3,
                uitleg: ['Bij een monopolie is er maar één aanbieder.', 'Dan zijn er ook veel aanbieders, maar is het product overal precies hetzelfde.', 'Bij een oligopolie zijn er maar een paar grote aanbieders.', 'Veel aanbieders met producten die van elkaar verschillen: dat is monopolistische concurrentie.'] },
            ] },
          { verhaal: 'Een land komt geld tekort',
            bron: '<p>Dit zijn de cijfers van de overheid van een verzonnen land in 2026. Het land leent geld voor het hele tekort.</p>' + tabel(['', 'Bedrag'], [['Inkomsten van de overheid', '€ 280 miljard'], ['Uitgaven van de overheid', '€ 295 miljard'], ['Staatsschuld op 1 januari', '€ 485 miljard'], ['Bbp', '€ 1.000 miljard']]),
            vragen: [
              { soort: 'getal', punten: 1, term: 'V/1', v: 'Hoeveel miljard euro is het begrotingstekort in 2026?', goed: 15, e: '',
                model: [['295 − 280 = 15', 1]], valkuil: [[485, 'Dat is de staatsschuld: alle schulden samen. Het tekort gaat over één jaar.', 0]] },
              { soort: 'getal', punten: 2, term: 'V/1', v: 'Hoeveel procent van het bbp is de staatsschuld aan het eind van 2026?', goed: 50, e: '%',
                model: [['Staatsschuld: 485 + 15 = 500', 1], ['500 : 1.000 × 100 = 50%', 1]],
                valkuil: [[48.5, 'Je rekende met de schuld aan het begin van het jaar. Tel het tekort er nog bij op.', 1], [47, 'Je trok het tekort van de schuld af. Door een tekort wordt de schuld juist groter.', 0], [1.5, 'Dat is het tekort als deel van het bbp. De vraag gaat over de hele schuld.', 0]] },
              { soort: 'mc', punten: 1, term: 'V/1', v: 'De overheid laat mensen met een hoog inkomen een hoger percentage belasting betalen. Welk beginsel hoort daarbij?',
                opties: ['Het profijtbeginsel', 'Het draagkrachtbeginsel', 'Protectionisme', 'Vrijhandel'], goed: 1,
                uitleg: ['Bij het profijtbeginsel betaalt wie ergens gebruik van maakt.', 'Wie meer verdient, kan meer betalen. Dat is het draagkrachtbeginsel.', 'Protectionisme is het beschermen van eigen bedrijven tegen het buitenland.', 'Vrijhandel is handel zonder belemmeringen tussen landen.'] },
              { soort: 'open', punten: 2, term: 'V/1', v: 'Leg uit dat een hogere staatsschuld later voor problemen kan zorgen op de begroting van de overheid.',
                model: [['Over een hogere schuld moet de overheid meer rente en aflossing betalen.', 1], ['Daardoor blijft er minder geld over voor bijvoorbeeld zorg en onderwijs. Ook goed: de belastingen moeten omhoog.', 1]] },
            ] },
        ],
      },
    ],
  };
})();
