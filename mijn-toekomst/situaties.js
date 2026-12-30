/* Mijn toekomst: alle situaties, bedragen en vragen. Nummers zoals in Situaties.md. * = verzonnen spelprijs.
   Keuze: k = tekst op de knop, u = gevolg, g = geld, r = rust, s = schuld erbij, per = verschil in wat je elk volgend level overhoudt,
   later = gevolg aan het eind van het level, zet/wis = onthouden, opnieuw = mag niet, nodig = geld dat je moet hebben.
   Vraag: v = vraag, a = antwoord (getal of tekst), o = foute opties, e = '€', '%' of eenheid, n = afronden op zoveel cijfers. */
const SITUATIES = [
  /* 16 en 17 jaar */
  { nr: 1, level: 0, beeld: 'school', ballon: 'Welke kant op?', titel: 'Je opleiding kiezen', tekst: 'Je hebt je vmbo-diploma en gaat naar het mbo. Hoe wil je leren?',
    keuzes: [
      { k: 'Bol: 4 of 5 dagen per week naar school', u: 'Je zit vooral op school en loopt stage. Met een bijbaan verdien je wat bij.', g: 200, r: 5, zet: 'bol' },
      { k: 'Bbl: 1 of 2 dagen naar school, de rest werken', u: 'Je werkt bij een leerbedrijf en krijgt loon. De weken zijn wel vol.', g: 900, r: -6, zet: 'bbl' },
      { k: 'Stoppen met school', u: 'Dat mag nog niet. Kies iets anders.', opnieuw: true }],
    zit: 'Je moet naar school tot je 18e, of tot je een diploma havo, vwo of mbo niveau 2 hebt.',
    bk: { v: 'Waar hoort loon bij?', a: 'Inkomen uit arbeid', o: ['Inkomen uit bezit', 'Inkomen van de overheid'], u: 'Loon krijg je voor werk. Dat is inkomen uit arbeid.' },
    gt: { v: 'Wie langer doorleert, verdient later vaak meer. Welke oorzaak van inkomensverschil is dat?', a: 'Scholing', o: ['Leeftijd', 'Bezit'], u: 'Meer opleiding geeft vaak meer loon. De oorzaak is scholing.' } },
  { nr: 2, level: 0, beeld: 'winkel', ballon: 'Hoeveel uur?', titel: 'Je bijbaan', tekst: 'Je kunt in de supermarkt werken voor € 6,12 per uur. Hoeveel uur werk je?', mag: (v) => !v.bbl,
    keuzes: [
      { k: '8 uur per week', u: 'Je verdient ongeveer € 212 per maand. Een deel spaar je, en je houdt tijd over.', g: 500, r: 2 },
      { k: '16 uur per week', u: 'Je verdient ongeveer € 424 per maand. School en slapen schieten er soms bij in.', g: 1000, r: -12 },
      { k: 'Tot 1 uur ’s nachts doorwerken', u: 'Dat mag nog niet. Kies iets anders.', opnieuw: true }],
    zit: 'Op je 16e en 17e mag je tussen 23.00 en 06.00 uur niet werken. Schooltijd telt mee als werktijd.',
    bk: { v: 'Je werkt 8 uur voor € 6,12 per uur. Hoeveel verdien je per week?', a: 48.96, e: '€', u: '8 × € 6,12 = € 48,96' },
    gt: { v: 'Op je 17e stijgt het minimumloon van € 6,12 naar € 7,65 per uur. Hoeveel procent is dat?', a: 25, e: '%', u: '(€ 7,65 − € 6,12) : € 6,12 × 100 = 25%' } },
  { nr: 3, level: 0, beeld: 'spaarpot', ballon: 'Voor mij?', titel: 'Je eerste eigen geld', tekst: 'Er komt nu elke maand loon binnen. Wat doe je ermee?',
    keuzes: [
      { k: 'Lekker uitgeven', u: 'Je hebt een leuke tijd. Er blijft niets over voor later.', g: 0, r: 8 },
      { k: 'Elke maand meteen € 50 sparen', u: 'Na twee jaar heb je 24 × € 50 = € 1.200. Dat is een fijne buffer.', g: 1200, r: 3 },
      { k: 'Sparen wat er overblijft', u: 'Soms blijft er iets over, soms niet. Na twee jaar heb je € 400.', g: 400, r: 3 }],
    zit: 'Sparen lukt beter als je het meteen doet zodra je loon binnenkomt.',
    bk: { v: 'Je spaart € 50 per maand. Hoeveel is dat per jaar?', a: 600, e: '€', u: '12 × € 50 = € 600' },
    gt: { v: '€ 1.200 staat 3 jaar vast tegen 2% samengestelde rente. Hoeveel heb je daarna?', a: 1273.45, e: '€', n: 2, u: '€ 1.200 × 1,02 × 1,02 × 1,02 = € 1.273,45' } },

  /* 18 jaar */
  { nr: 4, level: 1, beeld: 'brief', ballon: 'Alweer post', titel: 'Je zorgverzekering', tekst: 'Je bent 18. Je hebt nu een eigen zorgverzekering nodig. Hoe pak je dat aan?',
    keuzes: [
      { k: 'Zelf vergelijken en afsluiten', u: 'Het kost je een avond. Je vindt een verzekering die € 5 per maand goedkoper is.', g: 60, r: 4 },
      { k: 'Iemand vragen om mee te kijken', u: 'Samen is het zo geregeld. Dat geeft rust.', g: 0, r: 8 },
      { k: 'Even laten liggen', u: 'Je hebt er nu geen werk aan, maar het blijft in je hoofd zitten.', g: 0, r: -4, later: { t: 'Je zorgverzekering was nog niet geregeld. Dat kost extra.', g: -300, r: -6 } }],
    zit: 'Regel je zorgverzekering binnen een maand nadat je 18 bent geworden. Vanaf dan betaal je zelf premie, in 2027 gemiddeld ongeveer € 173 per maand.',
    bk: { v: 'Je premie is € 173 per maand. Hoeveel is dat per jaar?', a: 2076, e: '€', u: '12 × € 173 = € 2.076' },
    gt: { v: 'De premie stijgt van € 160 naar € 168. Wat is het nieuwe indexcijfer? (€ 160 = 100)', a: 105, e: '', u: '€ 168 : € 160 × 100 = 105' } },
  { nr: 5, level: 1, beeld: 'laptop', ballon: 'Krijg ik geld?', titel: 'Zorgtoeslag', tekst: 'Je inkomen is laag. Dan kun je zorgtoeslag krijgen: maximaal € 140 per maand. Wat doe je?',
    keuzes: [
      { k: 'Aanvragen', u: 'Je krijgt het hele bedrag: 12 × € 140 = € 1.680.', g: 1680, r: 3 },
      { k: 'Niet aanvragen', u: 'Je hebt er geen werk aan, maar je krijgt ook niets.', g: 0, r: 0 }],
    zit: 'Ga je meer verdienen? Geef dat door, anders moet je later terugbetalen.',
    bk: { v: 'Je krijgt € 140 toeslag per maand. Hoeveel is dat per jaar?', a: 1680, e: '€', u: '12 × € 140 = € 1.680' },
    gt: { v: 'Zorgtoeslag maakt verschillen in inkomen kleiner. Hoe heet dat?', a: 'Nivelleren', o: ['Denivelleren', 'Inflatie'], u: 'Inkomensverschillen kleiner maken heet nivelleren.' } },
  { nr: 6, level: 1, beeld: 'school', ballon: 'Blijf ik of ga ik?', titel: 'Doorleren of stoppen', tekst: 'Je mag nu zelf kiezen of je op school blijft. Een collega verdient al een volledig loon.',
    keuzes: [
      { k: 'Doorleren met bol', u: 'Je vraagt studiefinanciering aan bij DUO. Daar houd je € 600 van over.', g: 600, r: 4, zet: 'bol', wis: 'bbl' },
      { k: 'Doorleren met bbl', u: 'Je loon loopt door. Je krijgt geen studiefinanciering.', g: 1000, r: -4, zet: 'bbl', wis: 'bol' },
      { k: 'Stoppen en werken', u: 'Je verdient nu meer. Later heb je minder keuze in banen.', g: 1900, r: 0, per: -400, zet: 'gestopt', wis: 'bol' }],
    zit: 'Bij niveau 3 en 4 hoef je de basisbeurs niet terug te betalen als je binnen 10 jaar je diploma haalt.',
    bk: { v: 'De basisbeurs is € 110,76 per maand als je thuis woont. Hoeveel is dat per jaar?', a: 1329.12, e: '€', u: '12 × € 110,76 = € 1.329,12' },
    gt: { v: 'De basisbeurs is € 110,76 per maand als je thuis woont en € 361,44 op kamers. Hoeveel scheelt dat per jaar?', a: 3008.16, e: '€', u: '€ 361,44 − € 110,76 = € 250,68. 12 × € 250,68 = € 3.008,16' } },
  { nr: 7, level: 1, beeld: 'brief', ballon: 'Klopt dit wel?', titel: 'Je loonstrook', tekst: 'Je werkt 10 uur per week voor € 9,56 per uur. Je krijgt je loonstrook.',
    keuzes: [
      { k: 'De uren controleren', u: 'Er missen 4 uren. Je baas betaalt ze alsnog: 4 × € 9,56 = € 38,24.', g: 38.24, r: 4 },
      { k: 'Het zal wel kloppen', u: 'Er missen 4 uren, maar je merkt het niet.', g: 0, r: 0 }],
    zit: 'Bruto min loonheffing is netto. Netto is wat er op je rekening komt.',
    bk: { v: 'Je brutoloon is € 400. De loonheffing is € 32. Hoeveel is je nettoloon?', a: 368, e: '€', u: '€ 400 − € 32 = € 368' },
    gt: { v: 'Je brutoloon is € 400. De loonheffing is € 32. Hoeveel procent is dat?', a: 8, e: '%', u: '€ 32 : € 400 × 100 = 8%' } },
  { nr: 8, level: 1, beeld: 'stembus', ballon: 'Mijn eerste keer!', titel: 'Stemmen', tekst: 'Er zijn verkiezingen. Je mag voor het eerst stemmen.', neutraal: true,
    keuzes: [
      { k: 'Je verdiepen en stemmen', u: 'Je vergelijkt een paar partijen en brengt je stem uit.', g: 0, r: 0 },
      { k: 'Iemand anders voor je laten stemmen', u: 'Je geeft iemand die je vertrouwt een volmacht.', g: 0, r: 0 },
      { k: 'Niet gaan', u: 'Je stemt deze keer niet. Dat mag.', g: 0, r: 0 }],
    zit: 'De politiek beslist over dingen die jou raken, zoals het minimumloon, studiefinanciering en huren.',
    bk: { v: 'Wat is een collectieve voorziening?', a: 'Een dijk', o: ['Een fiets', 'Een telefoon'], u: 'Een dijk is er voor iedereen en wordt samen betaald.' },
    gt: { v: 'Wie controleert de regering?', a: 'Het parlement', o: ['De rechter', 'De koning'], u: 'Het parlement (de Eerste en Tweede Kamer) controleert de regering.' } },

  /* 19 en 20 jaar */
  { nr: 9, level: 2, beeld: 'telefoon', ballon: 'Die wil ik!', titel: 'Een nieuwe telefoon', tekst: 'Je telefoon is stuk. Wat kies je?',
    keuzes: [
      { k: 'Abonnement met toestel, € 43 per maand', u: 'Je hebt meteen een nieuwe telefoon. In 24 maanden betaal je € 1.032.', g: -1032, r: 5 },
      { k: 'Sparen en los kopen, met sim-only', u: 'Je wacht even. Daarna betaal je € 720 en 24 × € 10. Samen € 960.', g: -960, r: 4 },
      { k: 'Tweedehands, met sim-only', u: 'Hij is niet nieuw, maar werkt goed. € 250 en 24 × € 10 is € 490.', g: -490, r: 2 }],
    zit: 'Een toestel op afbetaling van meer dan € 250 is een lening. Die staat bij het BKR.',
    bk: { v: 'Je betaalt 24 maanden € 43. Hoeveel is dat in totaal?', a: 1032, e: '€', u: '24 × € 43 = € 1.032' },
    gt: { v: 'Los kopen kost € 960. Het abonnement met toestel kost € 1.032. Hoeveel procent is dat duurder?', a: 7.5, e: '%', u: '€ 72 : € 960 × 100 = 7,5%' } },
  { nr: 10, level: 2, beeld: 'pakket', ballon: 'Ze zijn er!', titel: 'Achteraf betalen', tekst: 'Je ziet drie mooie jassen van € 80. Je kunt nu bestellen en later betalen.',
    keuzes: [
      { k: 'Alle drie bestellen, later betalen', u: 'De jassen zijn er morgen. De rekening komt later.', g: 0, r: 5, later: { t: 'De rekening van de jassen: 3 × € 80, plus € 15 omdat je te laat was.', g: -255, r: -8 } },
      { k: 'Eén jas kopen en meteen betalen', u: 'Je hebt een mooie jas en geen rekening meer open.', g: -80, r: 4 },
      { k: 'Nog even wachten', u: 'Na een week vind je ze eigenlijk niet meer zo mooi.', g: 0, r: 1 }],
    zit: 'Later betalen is ook een schuld. Er komen strengere regels voor. Lukt betalen niet? Bel dan snel, vaak kan er een regeling.',
    bk: { v: 'Je koopt 3 jassen van € 80. Omdat je te laat betaalt, komt er € 15 bij. Hoeveel betaal je samen?', a: 255, e: '€', u: '3 × € 80 + € 15 = € 255' },
    gt: { v: 'Een jas kost € 80 met 21% btw. Wat is de prijs zonder btw?', a: 66.12, e: '€', n: 2, u: '€ 80 : 121 × 100 = € 66,12' } },
  { nr: 11, level: 2, beeld: 'halter', ballon: 'Morgen begin ik', titel: 'De sportschool', tekst: 'Je wilt gaan sporten. Welk contract neem je?',
    keuzes: [
      { k: 'Een jaar vast, € 20 per maand', u: 'Na 4 maanden stop je met sporten. Je betaalt het hele jaar: € 240.', g: -240, r: 3 },
      { k: 'Elke maand opzegbaar, € 28 per maand', u: 'Na 4 maanden stop je met sporten. Je zegt op en betaalde € 112.', g: -112, r: 4 }],
    zit: 'Na het eerste contract kun je met een maand opzegtermijn stoppen. Sluit je online iets af, dan heb je meestal 14 dagen bedenktijd.',
    bk: { v: 'Het jaarcontract kostte € 240. Per maand opzegbaar kostte € 112. Hoeveel scheelt dat?', a: 128, e: '€', u: '€ 240 − € 112 = € 128' },
    gt: { v: '€ 28 in plaats van € 20 per maand. Hoeveel procent is dat duurder?', a: 40, e: '%', u: '€ 8 : € 20 × 100 = 40%' } },
  { nr: 12, level: 2, sip: true, beeld: 'ziekenhuis', ballon: 'Au!', titel: 'Naar het ziekenhuis', tekst: 'Je breekt je pols. Een deel betaal je zelf: € 320.',
    keuzes: [
      { k: 'Betalen van je spaargeld', nodig: 400, u: 'Je hebt een buffer. Vervelend, maar het is meteen klaar.', g: -320, r: 2 },
      { k: 'Vragen of je in delen mag betalen', u: 'Dat mag. Je betaalt nu € 160 en later nog € 160.', g: -160, r: 2, later: { t: 'Het tweede deel van de ziekenhuisrekening.', g: -160, r: 0 } },
      { k: 'Geld lenen', u: 'De rekening is betaald. Je betaalt later € 360 terug.', g: 0, r: -5, s: 360 }],
    zit: 'De eerste € 400 aan zorgkosten per jaar betaal je zelf. Dat is het eigen risico. De huisarts valt daar niet onder.',
    bk: { v: 'Je eigen risico is € 400 per jaar. Je betaalde al € 320. Hoeveel eigen risico is er nog over?', a: 80, e: '€', u: '€ 400 − € 320 = € 80' },
    gt: { v: 'Je eigen risico is € 400 en je betaalde al € 320. In hetzelfde jaar komt er een rekening van € 250 bij. Hoeveel betaal je daarvan zelf?', a: 80, e: '€', u: '€ 400 − € 320 = € 80. De rest betaalt de verzekering.' } },
  { nr: 13, level: 2, sip: true, beeld: 'laptop', ballon: 'Oeps…', titel: 'Schade bij een ander', tekst: 'Je stoot de laptop van een vriend van tafel. De schade is € 600.',
    keuzes: [
      { k: 'Eerst uitzoeken of je verzekerd bent', u: 'Je blijkt verzekerd voor schade bij een ander. De verzekering betaalt.', g: 0, r: 3 },
      { k: 'Meteen zelf betalen', u: 'Je vriend is blij. Achteraf had de verzekering het kunnen betalen.', g: -600, r: 3 },
      { k: 'Niets zeggen', u: 'Je houdt je geld, maar het zit je dwars. Je vriend is boos.', g: 0, r: -12 }],
    zit: 'Schade bij een ander valt onder de aansprakelijkheidsverzekering. Ga je uit huis? Vraag na of je nog verzekerd bent.',
    bk: { v: 'Een verzekering kost € 4 per maand. Hoeveel betaal je in 5 jaar?', a: 240, e: '€', u: '5 × 12 = 60 maanden. 60 × € 4 = € 240' },
    gt: { v: 'Een verzekering kost € 4 per maand. Na hoeveel jaar heb je € 600 aan premie betaald?', a: 12.5, e: 'jaar', u: '12 × € 4 = € 48 per jaar. € 600 : € 48 = 12,5 jaar' } },
  { nr: 14, level: 2, beeld: 'laptop', ballon: '20 minuten maar', titel: 'Belasting terugvragen', tekst: 'Je had een bijbaan. Misschien is er te veel belasting ingehouden.',
    keuzes: [
      { k: 'Aangifte doen', u: 'Na 20 minuten ben je klaar. Je krijgt € 180 terug.', g: 180, r: 2 },
      { k: 'Niet doen', u: 'Je laat het zitten. Later kan het nog, tot 5 jaar terug.', g: 0, r: 0 }],
    zit: 'Bij een bijbaan is vaak te veel ingehouden. Je kunt het tot 5 jaar terug vragen.',
    bk: { v: 'Je krijgt € 180 terug. Dat verdeel je over 12 maanden. Hoeveel is dat per maand?', a: 15, e: '€', u: '€ 180 : 12 = € 15' },
    gt: { v: 'Wat voor belasting is loonheffing?', a: 'Een directe belasting', o: ['Een indirecte belasting', 'Een accijns'], u: 'Loonheffing gaat rechtstreeks van je inkomen af. Dat is een directe belasting.' } },

  /* 21 tot en met 23 jaar */
  { nr: 17, level: 3, beeld: 'bank', ballon: 'Nu of later?', titel: 'Lenen bij DUO', tekst: 'Je leert nog en komt soms geld tekort. Je kunt lenen bij DUO.', mag: (v) => !v.gestopt && !v.bbl,
    keuzes: [
      { k: 'Niet lenen en meer werken', u: 'Je hebt geen schuld, maar wel volle weken.', g: 500, r: -8 },
      { k: 'Een jaar lang € 120 per maand lenen', u: 'Je leent € 1.440. Met de rente erbij is je schuld € 1.478,88.', g: 1440, r: 3, s: 1478.88 },
      { k: 'Een jaar lang het maximum lenen', u: 'Je leent 12 × € 241,27 = € 2.895,24. Met rente is je schuld € 2.973,41.', g: 2895.24, r: 1, s: 2973.41 }],
    zit: 'Een lening bij DUO betaal je altijd terug. De rente is in 2027 voor de meeste studenten 2,70%.',
    bk: { v: 'Je leent € 241,27 per maand. Hoeveel is dat in een jaar?', a: 2895.24, e: '€', u: '12 × € 241,27 = € 2.895,24' },
    gt: { v: 'Je schuld is € 2.895,24. De rente is 2,70% per jaar. Hoeveel rente is dat over een heel jaar?', a: 78.17, e: '€', n: 2, u: '€ 2.895,24 : 100 × 2,7 = € 78,17' } },
  { nr: 20, level: 3, beeld: 'hbo', ballon: 'En nu?', titel: 'Studeren of niet', tekst: 'Je hebt je mbo-diploma niveau 4. Wat ga je doen?', mag: (v) => !v.gestopt,
    keuzes: [
      { k: 'Naar het hbo, 4 jaar', u: 'Je leert iets wat bij je past. Collegegeld kost € 2.771 per jaar, dus je houdt nu minder over. Later heb je meer keuze.', g: -500, r: 5, per: 900 },
      { k: 'Een associate degree, 2 jaar', u: 'Een korte studie op het hbo. Daarna ga je werken, met een iets hoger loon.', g: -200, r: 3, per: 800 },
      { k: 'Gaan werken', u: 'Je krijgt meteen een volledig loon en doet ervaring op.', g: 1200, r: 0 }],
    zit: 'Op het hbo begint je studiefinanciering opnieuw. De maanden van het mbo tellen niet mee.',
    bk: { v: 'Het hbo duurt 4 jaar en kost € 2.771 per jaar. Hoeveel collegegeld is dat samen?', a: 11084, e: '€', u: '4 × € 2.771 = € 11.084' },
    gt: { v: 'Je startloon is € 2.000 met mbo of € 2.500 met hbo. Hoeveel procent is dat meer?', a: 25, e: '%', u: '€ 500 : € 2.000 × 100 = 25%' } },
  { nr: 15, level: 3, beeld: 'huis', ballon: 'Mijn eigen plek?', titel: 'Blijven of op kamers', tekst: 'Je denkt na over een eigen plek. Wat past bij je?',
    keuzes: [
      { k: 'Nog even blijven waar je woont', u: 'Dat is goedkoper. Je mist wel wat vrijheid.', g: 500, r: -3, zet: 'thuis' },
      { k: 'Een kamer van € 600 per maand', u: 'Je hebt vrijheid en huisgenoten. Je houdt in deze jaren € 900 minder over.', g: -900, r: 8 },
      { k: 'Een studio van € 850 per maand', u: 'Je hebt een eigen keuken en badkamer. Je houdt in deze jaren € 2.000 minder over.', g: -2000, r: 11 }],
    zit: 'Voor een kamer met een gedeelde keuken of badkamer krijg je meestal geen huurtoeslag. Voor een studio soms wel.',
    bk: { v: 'Een kamer kost € 600 per maand. Hoeveel is dat per jaar?', a: 7200, e: '€', u: '12 × € 600 = € 7.200' },
    gt: { v: 'Je inkomen is € 1.600 per maand. De kamer kost € 600. Hoeveel procent van je inkomen is dat?', a: 37.5, e: '%', u: '€ 600 : € 1.600 × 100 = 37,5%' } },
  { nr: 16, level: 3, beeld: 'sleutel', ballon: 'Vandaag nog?!', titel: 'Het huurcontract', tekst: 'Je vindt een kamer van € 600 kale huur. De verhuurder wil € 1.800 borg, en wel vandaag.', wis: 'thuis',
    keuzes: [
      { k: 'Meteen betalen', u: 'Je hebt de kamer. Later blijkt de borg € 600 te hoog, en dat geld krijg je niet terug.', g: -600, r: -8 },
      { k: 'Eerst uitzoeken wat mag', u: 'Je laat zien dat € 1.200 het maximum is. De verhuurder gaat akkoord.', g: 0, r: 5 },
      { k: 'Een andere kamer zoeken', u: 'Je zoekt wat langer en reist heen en weer. Het contract is wel in orde.', g: -60, r: 2 }],
    zit: 'De borg is maximaal 2 keer de kale huur. Haast is vaak een teken van oplichting.',
    bk: { v: 'De kale huur is € 600. De borg is hooguit 2 keer de kale huur. Hoeveel is dat?', a: 1200, e: '€', u: '2 × € 600 = € 1.200' },
    gt: { v: 'De borg mag € 1.200 zijn. De verhuurder vraagt € 1.800. Hoeveel procent is dat te veel?', a: 50, e: '%', u: '€ 600 : € 1.200 × 100 = 50%' } },
  { nr: 23, level: 3, beeld: 'flat', ballon: 'Welke wordt het?', titel: 'Een huis huren', tekst: 'Je zoekt een eigen huis. Wat kies je?', wis: 'thuis',
    keuzes: [
      { k: 'Wachten op sociale huur, € 650 per maand', u: 'Het duurt lang voor je aan de beurt bent. Daarna woon je betaalbaar.', g: -200, r: -3 },
      { k: 'Vrije sector, € 1.100 per maand', u: 'Je kunt er snel in. Je houdt in deze jaren veel minder over.', g: -2200, r: 7 },
      { k: 'Samen met een vriend, ieder € 550', u: 'Jullie delen de huur en de afwas.', g: -500, r: 3 }],
    zit: 'Voor sociale huur mag je inkomen niet te hoog zijn. In 2027 is de grens voor één persoon € 53.305 per jaar. Schrijf je op tijd in, want wachten duurt vaak jaren.',
    bk: { v: 'Vrije sector kost € 1.100 per maand, sociale huur € 650. Hoeveel scheelt dat per jaar?', a: 5400, e: '€', u: '€ 1.100 − € 650 = € 450. 12 × € 450 = € 5.400' },
    gt: { v: 'De huur van € 650 stijgt met 3,7%. Hoeveel is de nieuwe huur?', a: 674.05, e: '€', u: '€ 650 × 1,037 = € 674,05' } },
  { nr: 22, level: 3, beeld: 'dozen', ballon: 'Til jij even?', titel: 'Verhuizen', tekst: 'Je gaat verhuizen. Hoe pak je het aan?', wis: 'thuis',
    keuzes: [
      { k: 'Een week de tijd, spullen tweedehands', u: 'Een week extra huur kost € 150. Je spullen kosten € 350. Het gaat rustig.', g: -500, r: 5 },
      { k: 'Alles op één dag, spullen tweedehands', u: 'Je betaalt alleen € 350 voor je spullen. Het is wel een zware dag.', g: -350, r: -3 },
      { k: 'Een week de tijd, alles nieuw', u: 'Een week extra huur is € 150. Nieuwe spullen kosten € 1.200.', g: -1350, r: 7 }],
    zit: 'Geef je nieuwe adres uiterlijk 5 dagen na de verhuizing door aan de gemeente. Doe je dat niet, dan kun je een boete krijgen.',
    bk: { v: 'Nieuw kost € 1.200, tweedehands € 350. Hoeveel bespaar je met tweedehands?', a: 850, e: '€', u: '€ 1.200 − € 350 = € 850' },
    gt: { v: 'Nieuw kost € 1.200, tweedehands € 350. Hoeveel procent bespaar je met tweedehands?', a: 70.8, e: '%', n: 1, u: '€ 850 : € 1.200 × 100 = 70,8%' } },
  { nr: 21, level: 3, beeld: 'stel', ballon: 'Wie betaalt wat?', titel: 'Samenwonen', tekst: 'Je kunt gaan samenwonen. De huur is € 900. Jij verdient € 1.000, je partner € 2.000.',
    keuzes: [
      { k: 'Ieder de helft', u: 'Jullie betalen allebei € 450. Voor jou is dat bijna de helft van je loon.', g: 200, r: 0, zet: 'samen', wis: 'thuis' },
      { k: 'Naar inkomen', u: 'Jij betaalt € 300, je partner € 600. Jullie zetten het op papier.', g: 700, r: 5, zet: 'samen', wis: 'thuis' },
      { k: 'Geen afspraken maken', u: 'Dat is nu lekker makkelijk.', g: 300, r: 3, zet: 'samen', wis: 'thuis', later: { t: 'Jullie krijgen ruzie over geld, omdat er niets is afgesproken.', g: 0, r: -10 } },
      { k: 'Nog niet samenwonen', u: 'Je houdt je eigen plek en je eigen geld.', g: 0, r: 2 }],
    zit: 'Er is niets automatisch geregeld als je samenwoont. Afspraken zet je in een samenlevingscontract. Het inkomen van je partner kan meetellen voor je toeslagen.',
    bk: { v: 'De huur is € 900. Jullie betalen ieder de helft. Hoeveel is dat per persoon?', a: 450, e: '€', u: '€ 900 : 2 = € 450' },
    gt: { v: 'Jullie verdelen € 900 huur naar inkomen: € 1.000 en € 2.000. Hoeveel betaalt wie het minst verdient?', a: 300, e: '€', u: '€ 1.000 : € 3.000 = 1/3 deel. € 900 : 3 = € 300' } },

  /* 24 en 25 jaar */
  { nr: 18, level: 4, beeld: 'brief', ballon: 'Tekenen maar?', titel: 'Vast contract of meer loon', tekst: 'Je kunt kiezen: een vast contract, of een tijdelijk contract met € 150 meer per maand.',
    keuzes: [
      { k: 'Een vast contract', u: 'Je weet waar je aan toe bent.', g: 0, r: 7, zet: 'vast', later: { t: 'Het bedrijf heeft minder werk. Met je vaste contract sta je sterk.', g: 0, r: 3 } },
      { k: 'Tijdelijk, met meer loon', u: 'In twee jaar krijg je 24 × € 150 = € 3.600 extra.', g: 3600, r: 0, later: { t: 'Het bedrijf heeft minder werk. Je contract stopt en je zit een tijd zonder loon.', g: -2400, r: -10 } }],
    zit: 'Zekerheid is ook iets waard. Met een tijdelijk contract kun je soms ook een huis kopen, maar dan gelden er extra voorwaarden.',
    bk: { v: 'Je krijgt € 150 per maand meer. Hoeveel is dat per jaar?', a: 1800, e: '€', u: '12 × € 150 = € 1.800' },
    gt: { v: 'Je loon stijgt 3%, de prijzen stijgen 2%. Hoeveel procent stijgt je koopkracht ongeveer?', a: 1, e: '%', u: '3% − 2% = ongeveer 1%' } },
  { nr: 19, level: 4, beeld: 'auto', ballon: 'Wat zou jij doen?', titel: 'Geld over', tekst: 'Je houdt elke maand wat geld over. Wat doe je ermee?',
    keuzes: [
      { k: 'Sparen', u: 'Je zet 24 × € 50 opzij. Dat is € 1.200.', g: 1200, r: 4 },
      { k: 'Een auto op krediet', u: 'Je hebt een auto. Je betaalt 24 × € 120 en moet daarna nog 12 × € 120.', g: -2880, r: 6, s: 1440 },
      { k: 'Beleggen', kans: [
        { u: 'Je legt € 1.200 in. Het gaat goed: je hebt nu € 1.550.', g: 1550, r: 0 },
        { u: 'Je legt € 1.200 in. Het gaat tegen: je hebt nu € 850.', g: 850, r: -3 }] }],
    zit: 'Beleggen kan meer én minder opleveren. Zorg eerst voor een buffer, dan pas voor de rest.',
    bk: { v: 'Je betaalt een auto af in 36 maanden van € 120. Hoeveel betaal je in totaal?', a: 4320, e: '€', u: '36 × € 120 = € 4.320' },
    gt: { v: 'Een auto kost € 3.600. Na 48 maanden is hij nog € 1.200 waard. Hoeveel schrijf je per maand af?', a: 50, e: '€', u: '(€ 3.600 − € 1.200) : 48 = € 50' } },
  { nr: 24, level: 4, beeld: 'huis', ballon: 'Te koop!', titel: 'Een huis kopen', tekst: 'Er staat een huis te koop voor € 300.000. De bank leent je hooguit de waarde van het huis. Kosten zoals de notaris betaal je zelf: € 7.000.',
    keuzes: [
      { k: 'Kopen', nodig: 7500, u: 'Je hebt een eigen huis. De € 7.000 aan kosten betaal je van je spaargeld.', g: -7000, r: 4, zet: 'huis', huis: 7000 },
      { k: 'Samen met iemand kopen', nodig: 4000, u: 'Jullie delen de kosten: ieder € 3.500. Afspraken zetten jullie op papier.', g: -3500, r: 4, zet: 'huis', huis: 3500 },
      { k: 'Blijven huren en sparen', u: 'Je bent vrij en betaalt geen onderhoud. Je spaart 24 × € 50 = € 1.200.', g: 1200, r: 3 }],
    zit: 'Een studieschuld telt mee, waardoor je minder kunt lenen. Ben je jonger dan 35, dan betaal je bij je eerste huis meestal geen overdrachtsbelasting.',
    bk: { v: 'Je spaart € 200 per maand voor € 7.000 aan kosten. Hoeveel maanden duurt dat?', a: 35, e: 'maanden', u: '€ 7.000 : € 200 = 35 maanden' },
    gt: { v: 'Je hypotheek is € 300.000 en de rente 4% per jaar. Hoeveel rente betaal je de eerste maand?', a: 1000, e: '€', u: '€ 300.000 : 100 × 4 = € 12.000 per jaar. € 12.000 : 12 = € 1.000' } },
  { nr: 25, level: 4, beeld: 'wieg', ballon: 'Wat willen we?', titel: 'Een kind krijgen', tekst: 'Jij en je partner praten over kinderen. Geen keuze is goed of fout.', neutraal: true, mag: (v) => !v.uit,
    keuzes: [
      { k: 'Nu, en allebei blijven werken', u: 'Een kind kost slaap en opvang kost geld. Jullie zijn blij.', g: -900, r: 3 },
      { k: 'Nu, en één van jullie werkt minder', u: 'Jullie hebben meer tijd samen en minder loon.', g: -1200, r: 5 },
      { k: 'Later misschien', u: 'Jullie praten er later nog eens over.', g: 0, r: 2 },
      { k: 'Geen kinderen', u: 'Jullie weten wat jullie willen.', g: 0, r: 2 }],
    zit: 'Je krijgt kinderbijslag, in 2027 ongeveer € 305 per 3 maanden. Kinderopvangtoeslag krijg je alleen als jullie allebei werken of studeren.',
    bk: { v: 'Kinderbijslag is € 304,88 per 3 maanden. Hoeveel is dat per jaar?', a: 1219.52, e: '€', u: '4 × € 304,88 = € 1.219,52' },
    gt: { v: 'Wat is kinderbijslag?', a: 'Een volksverzekering', o: ['Een werknemersverzekering', 'Een belasting'], u: 'Kinderbijslag is er voor iedereen die hier woont, niet alleen voor werknemers. Dat is een volksverzekering.' } },
];

/* Onverwacht: per spel één keer pech en één meevaller. levels = waar het kan voorkomen. */
const PECH = [
  { nr: 'P1', levels: [2, 3, 4], beeld: 'brief', ballon: 'O nee…', titel: 'Je baan kwijt', tekst: 'Je tijdelijke contract stopt. Je verdiende € 1.600 per maand. Wat doe je eerst?', mag: (v) => !v.vast,
    keuzes: [
      { k: 'Een uitkering aanvragen', u: 'Je krijgt WW: twee maanden € 1.200, daarna € 1.120. Intussen vind je nieuw werk.', g: -500, r: -3 },
      { k: 'Meteen ander werk zoeken', u: 'Je vindt snel iets, maar het zijn drukke weken.', g: -300, r: -8 },
      { k: 'Iemand om hulp vragen', u: 'Samen vragen jullie WW aan en maken jullie je cv af. Dat scheelt zorgen.', g: -500, r: 0 }],
    zit: 'Wie 26 van de laatste 36 weken werkte, krijgt minstens 3 maanden WW: eerst 75% van het loon, daarna 70%.' },
  { nr: 'P2', levels: [1, 2, 3], beeld: 'bed', ballon: 'Hatsjoe!', titel: 'Ziek, met een nulurencontract', tekst: 'Je ligt twee weken met griep in bed. Je bent niet opgeroepen, dus je krijgt geen loon.',
    keuzes: [
      { k: 'Goed uitzieken', u: 'Je mist twee weken loon, maar je bent snel weer de oude.', g: -300, r: 0 },
      { k: 'Toch gaan werken', u: 'Je verdient wat, maar je blijft weken moe.', g: -100, r: -9 }],
    zit: 'Met een nulurencontract krijg je alleen loon bij ziekte als je was opgeroepen.' },
  { nr: 'P3', levels: [1, 2, 3, 4], beeld: 'fiets', ballon: 'Waar is mijn fiets?', titel: 'Je fiets is gestolen', tekst: 'Het slot ligt er nog, de fiets niet.',
    keuzes: [
      { k: 'Een nieuwe fiets, € 700', nodig: 800, u: 'Een mooie fiets, met een goed slot.', g: -700, r: 2 },
      { k: 'Een tweedehands fiets, € 150', u: 'Hij piept een beetje, maar rijdt prima.', g: -150, r: 0 },
      { k: 'Voorlopig lopen', u: 'Het kost niets, alleen veel tijd.', g: 0, r: -5 }],
    zit: 'Doe altijd aangifte. Dat heb je ook nodig als je fiets verzekerd is.' },
  { nr: 'P4', levels: [1, 2, 3, 4], beeld: 'telefoon', ballon: 'Is dit echt?', titel: 'Een appje van “je bank”', tekst: '“Uw rekening is gehackt. Klik snel op deze link.” Wat doe je?',
    keuzes: [
      { k: 'Op de link klikken', u: 'Het is oplichting. Je bent € 400 kwijt. Dit overkomt heel veel mensen. Je belt meteen de bank.', g: -400, r: -8 },
      { k: 'Negeren en verwijderen', u: 'Goed gezien. Er gebeurt niets.', g: 0, r: 0 },
      { k: 'Zelf de bank bellen', u: 'De bank zegt dat het nep is. Fijn om te weten.', g: 0, r: 3 }],
    zit: 'Een bank vraagt nooit om je pincode of om geld over te boeken naar een andere rekening.' },
  { nr: 'P5', levels: [4], beeld: 'huis', ballon: 'Wat stil hier', titel: 'Je relatie is uit', tekst: 'Je partner verhuist. Je betaalt de huur van € 900 nu alleen.', mag: (v) => v.samen, zet: 'uit',
    keuzes: [
      { k: 'Een huisgenoot zoeken', u: 'Na twee maanden deel je de huur weer.', g: -900, r: -3 },
      { k: 'Kleiner gaan wonen', u: 'Je verhuist naar een plek die je alleen kunt betalen.', g: -700, r: -6 },
      { k: 'Alleen blijven wonen', u: 'Het is rustig en vertrouwd, maar duur.', g: -1600, r: 0 }],
    zit: 'Staat het contract op twee namen? Dan zijn jullie allebei verantwoordelijk voor de huur. Regel dat met de verhuurder.' },
];
const MEE = [
  { nr: 'M1', levels: [1, 2, 3], beeld: 'winkel', ballon: 'Ik?', titel: 'Meer uren', tekst: 'Je baas is tevreden en biedt je meer uren aan.',
    keuzes: [
      { k: 'Aannemen', u: 'Je verdient meer en hebt minder vrije tijd.', g: 600, r: -4 },
      { k: 'Bedanken', u: 'Je houdt tijd over voor jezelf.', g: 0, r: 6 }],
    zit: 'Meer verdienen kan betekenen dat je minder toeslag krijgt. Geef het dus door.' },
  { nr: 'M2', levels: [3, 4], beeld: 'lamp', ballon: 'Geld terug!', titel: 'Geld terug van energie', tekst: 'Je hebt minder energie gebruikt dan verwacht. Je krijgt € 120 terug.', mag: (v) => !v.thuis,
    keuzes: [
      { k: 'Sparen', u: 'Je buffer groeit.', g: 120, r: 1 },
      { k: 'Iets leuks doen', u: 'Je gaat een dag weg.', g: 0, r: 5 }],
    zit: 'Eén keer per jaar kijkt je energiebedrijf wat je echt hebt gebruikt. Dan krijg je geld terug of betaal je bij.' },
  { nr: 'M3', levels: [1, 2, 3, 4], beeld: 'spaarpot', ballon: 'Echt waar?', titel: '€ 500 gekregen', tekst: 'Je wint een prijs van € 500. Wat doe je ermee?',
    keuzes: [
      { k: 'Uitgeven', u: 'Je geniet ervan.', g: 0, r: 7 },
      { k: 'Sparen', u: 'Je buffer groeit met € 500.', g: 500, r: 2 },
      { k: 'Een schuld aflossen', schuld: true, u: 'Je schuld is € 500 lager. Dat lucht op.', g: 0, r: 5, s: -500 }],
    zit: 'Een lening aflossen scheelt rente. Een buffer scheelt zorgen.' },
];
