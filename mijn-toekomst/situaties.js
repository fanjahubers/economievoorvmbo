/* Mijn toekomst: alle situaties, bedragen en vragen. Nummers zoals in Situaties.md. * = verzonnen spelprijs.
   Keuze: k = tekst op de knop, u = gevolg, g = geld, r = rust, s = schuld erbij, per = verschil in wat je elk volgend level overhoudt,
   later = gevolg aan het eind van het level, zet/wis = onthouden, opnieuw = mag niet, nodig = geld dat je moet hebben,
   vervolg = tweede stap die meteen na deze keuze komt, kans = twee mogelijke aflopen, nieuws = komt uit het nieuws.
   Vraag: v = vraag, a = antwoord (getal of tekst), o = foute opties, e = '€', '%' of eenheid, n = afronden op zoveel cijfers. */
/* Tweede stappen die bij meer keuzes horen. */
const LAPTOP = { titel: 'Welke laptop?', ballon: 'Even vergelijken', tekst: 'Een gewone laptop is genoeg voor jouw opleiding. Wat kies je?',
  keuzes: [
    { k: 'Een nieuwe, € 450', nodig: 500, u: 'Hij gaat je hele opleiding mee.', g: -450, r: 5 },
    { k: 'Tweedehands met garantie, € 200', u: 'Hij is wat zwaarder, maar doet alles wat je nodig hebt.', g: -200, r: 2 },
    { k: 'Op school vragen of je er een kunt lenen', u: 'Na wat formulieren krijg je een laptop te leen. Die is wel traag.', g: 0, r: -2 }],
  zit: 'Is een laptop te duur? Op het mbo kun je hulp vragen bij het studentenfonds. En ouders blijven tot je 21e mee verantwoordelijk voor de kosten van je studie.' };
const EXAMEN = { titel: 'Je rijexamen', ballon: 'Spannend…', tekst: 'Je lessen zitten erop. Je instructeur twijfelt nog een beetje. Het examen kost ongeveer € 145.',
  keuzes: [
    { k: 'Nu examen doen', kans: [
      { u: 'Geslaagd! Je mag de weg op.', g: -145, r: 10 },
      { u: 'Gezakt. Na extra lessen en een nieuw examen lukt het wel.', g: -430, r: -5 }] },
    { k: 'Eerst nog drie lessen, € 204', u: 'Je bent er klaar voor en slaagt in één keer.', g: -349, r: 6 }],
  zit: 'Ongeveer de helft slaagt de eerste keer. Houd dus geld apart voor een tweede keer.' };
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
    gt: { v: '€ 1.200 staat 3 jaar vast tegen 2% samengestelde rente. Hoeveel heb je daarna?', a: 1273.45, e: '€', n: 2, u: '€ 1.200 × 1,02³ = € 1.273,45' } },
  { nr: 26, level: 0, beeld: 'laptop', ballon: 'Die heb ik nodig', titel: 'Een laptop voor school', tekst: 'Voor je opleiding heb je een laptop nodig. Wat doe je eerst?',
    keuzes: [
      { k: 'Thuis bespreken wat kan', u: 'Samen zetten jullie op een rij wat je nodig hebt en wat er kan.', g: 0, r: 3, vervolg: LAPTOP },
      { k: 'School vragen wat je nodig hebt', u: 'School stuurt een lijstje. De duurste laptop is niet nodig.', g: 0, r: 3, vervolg: LAPTOP },
      { k: 'Meteen een snelle kopen, € 600', nodig: 650, u: 'Hij is mooi en snel. Later hoor je dat een goedkopere ook goed was.', g: -600, r: 5 }],
    zit: 'Een laptop koop je op het mbo meestal zelf. School kan je vertellen wat hij moet kunnen.',
    bk: { v: 'Een laptop kost € 600. Je spaart € 50 per maand. Hoeveel maanden duurt dat?', a: 12, e: 'maanden', u: '€ 600 : € 50 = 12 maanden' },
    gt: { v: 'Een laptop kost € 600 met 21% btw. Wat is de prijs zonder btw?', a: 495.87, e: '€', n: 2, u: '€ 600 : 121 × 100 = € 495,87' } },
  { nr: 27, level: 0, sip: true, beeld: 'barst', ballon: 'Krak!', titel: 'Je scherm is stuk', tekst: 'Je telefoon valt op de stoep. Het scherm zit vol barsten.',
    keuzes: [
      { k: 'Vragen wat repareren kost', u: 'De reparateur noemt twee prijzen.', g: 0, r: 1, vervolg: { titel: 'Welk scherm?', ballon: 'Dat scheelt!', tekst: 'Een origineel scherm kost € 250. Een ander scherm kost € 80.',
        keuzes: [
          { k: 'Het originele scherm, € 250', nodig: 300, u: 'Je telefoon is weer als nieuw.', g: -250, r: 5 },
          { k: 'Het andere scherm, € 80', u: 'De kleuren zijn iets anders, maar hij doet het prima.', g: -80, r: 2 },
          { k: 'Toch nog even wachten', u: 'Je houdt je geld. De barsten worden wel groter.', g: 0, r: -4, later: { t: 'Je scherm deed niets meer. De reparatie kostte € 80.', g: -80, r: -3 } }],
        zit: 'Een scherm dat niet van het merk zelf is, is vaak veel goedkoper. Vraag altijd eerst wat het kost.' } },
      { k: 'Zelf repareren met een setje van € 30', kans: [
        { u: 'Het lukt! Na een uur prutsen heb je een heel scherm.', g: -30, r: 5 },
        { u: 'Nu doet de camera het niet meer. De reparateur lost het op voor € 130.', g: -160, r: -5 }] },
      { k: 'Doorgaan met barsten', u: 'Het gaat nog net. Je ergert je er elke dag aan.', g: 0, r: -4, later: { t: 'Je scherm deed niets meer. De reparatie kostte € 80.', g: -80, r: -3 } }],
    zit: 'Bij een reparatie verschillen de prijzen veel. Vergelijken loont.',
    bk: { v: 'Een origineel scherm kost € 250, een ander scherm € 80. Hoeveel scheelt dat?', a: 170, e: '€', u: '€ 250 − € 80 = € 170' },
    gt: { v: 'Een origineel scherm kost € 250, een ander scherm € 80. Hoeveel procent goedkoper is het andere scherm?', a: 68, e: '%', u: '€ 170 : € 250 × 100 = 68%' } },
  { nr: 28, level: 0, beeld: 'huis', ballon: 'Ga je mee?', titel: 'Een weekend weg', tekst: 'Je vrienden willen een huisje huren. Dat kost € 150 per persoon.',
    keuzes: [
      { k: 'Meegaan', nodig: 200, u: 'Het is een geweldig weekend.', g: -150, r: 8 },
      { k: 'Een goedkoper plan bedenken', u: 'Jullie gaan een dag naar het strand. De anderen zijn ook blij met het plan.', g: -30, r: 5 },
      { k: 'Deze keer niet', u: 'Je werkt een extra dienst, maar je mist je vrienden wel.', g: 80, r: -4 }],
    zit: 'Je bent niet de enige die op geld let. Een goedkoper plan voorstellen mag altijd.',
    bk: { v: 'Een huisje kost € 600 voor 4 personen. Hoeveel betaalt ieder?', a: 150, e: '€', u: '€ 600 : 4 = € 150' },
    gt: { v: 'Een huisje kost € 600 voor 4 personen. Eén vriend zegt af. Hoeveel moet ieder nu extra betalen?', a: 50, e: '€', u: '€ 600 : 3 = € 200. € 200 − € 150 = € 50' } },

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
  { nr: 29, level: 1, beeld: 'auto', ballon: 'Mag ik rijden?', titel: 'Je rijbewijs', tekst: 'Je wilt je rijbewijs halen. Een rijles kost € 68.',
    keuzes: [
      { k: 'Een pakket van 25 lessen, € 1.550', nodig: 1700, u: 'Je betaalt alles vooruit. Dat is € 150 goedkoper dan losse lessen.', g: -1550, r: 2, per: 300, vervolg: EXAMEN },
      { k: 'Rustig aan, losse lessen', nodig: 1000, u: 'Je neemt eerst 12 lessen: 12 × € 68 = € 816. De rest betaal je later.', g: -816, r: 0, per: 100, vervolg: EXAMEN },
      { k: 'Nog even wachten', u: 'Je blijft fietsen en reizen met de bus.', g: 0, r: -2 }],
    zit: 'Betaal je een pakket vooruit en gaat de rijschool failliet? Dan ben je dat geld vaak kwijt. Betaal liever in delen.',
    bk: { v: 'Een rijles kost € 68. Je neemt 25 lessen. Hoeveel kost dat samen?', a: 1700, e: '€', u: '25 × € 68 = € 1.700' },
    gt: { v: '25 losse lessen kosten € 1.700. Een pakket kost € 1.550. Hoeveel procent goedkoper is het pakket?', a: 8.8, e: '%', n: 1, u: '€ 150 : € 1.700 × 100 = 8,8%' } },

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
  { nr: 30, level: 2, beeld: 'reis', ballon: 'Zon!', titel: 'Op vakantie', tekst: 'Je vrienden gaan een week naar Spanje. Dat kost € 650.',
    keuzes: [
      { k: 'Meegaan', nodig: 900, u: 'Je hebt een topweek. Tot de laatste dag…', g: -650, r: 12, vervolg: { titel: 'Je vlucht gaat niet door', ballon: 'Geannuleerd?!', tekst: 'Er is een staking. Je vlucht naar huis valt uit. Wat doe je?', nieuws: true, sip: true,
        keuzes: [
          { k: 'Zelf snel een ander ticket kopen, € 180', u: 'Je bent op tijd thuis. Het geld krijg je niet terug.', g: -180, r: 0 },
          { k: 'Bij de balie om een andere vlucht vragen', u: 'Na vijf uur wachten kun je een dag later mee. Je mist een werkdag.', g: -70, r: -4 },
          { k: 'Met de bus naar huis, € 90', u: 'Het duurt 24 uur. Je bent gebroken.', g: -90, r: -7 }],
        zit: 'Valt je vlucht uit? Dan moet de maatschappij een andere vlucht regelen of je geld teruggeven. Koop dus niet te snel zelf iets.' } },
      { k: 'Een week kamperen, € 220', u: 'Het regent twee dagen, maar jullie lachen veel.', g: -220, r: 7 },
      { k: 'Thuisblijven en extra werken', u: 'Je verdient goed. De foto’s van je vrienden bekijk je liever niet.', g: 450, r: -7 }],
    zit: 'Tel bij een vakantie ook mee wat je daar uitgeeft. Dat is vaak meer dan je denkt.',
    bk: { v: 'Een reis kost € 650. Je spaart € 65 per maand. Hoeveel maanden duurt dat?', a: 10, e: 'maanden', u: '€ 650 : € 65 = 10 maanden' },
    gt: { v: 'Een reis kost nu € 650. Dat is 8% meer dan vorig jaar. Wat kostte de reis vorig jaar?', a: 601.85, e: '€', n: 2, u: '€ 650 : 108 × 100 = € 601,85' } },
  { nr: 31, level: 2, beeld: 'telefoon', ballon: 'Snel rijk?', titel: 'Een gouden tip', tekst: 'Iemand op sociale media belooft dat je je geld in een maand verdubbelt met crypto.',
    keuzes: [
      { k: 'Eerst € 100 proberen', nodig: 200, u: 'Op de site staat al snel € 180. Je bent blij.', g: -100, r: 4, vervolg: { titel: 'Meer inleggen?', ballon: 'Het werkt!', tekst: 'De site zegt dat je € 180 hebt. “Leg nu € 500 in, dan gaat het nog sneller.” Wat doe je?',
        keuzes: [
          { k: 'Nog € 500 inleggen', nodig: 550, u: 'Opnemen lukt ineens niet meer. De site was nep en je geld is weg. Dit overkomt veel mensen.', g: -500, r: -12 },
          { k: 'Eerst je geld laten uitbetalen', u: 'Dat kan niet, zegt de site. Nu weet je genoeg. Je bent € 100 kwijt en stopt.', g: 0, r: -3 },
          { k: 'Iemand laten meekijken', u: 'Die herkent het meteen: oplichting. Je meldt het en stopt.', g: 0, r: 0 }],
        zit: 'Bij nepbeleggen zie je eerst winst op het scherm. Je geld opnemen lukt dan niet. De AFM waarschuwt voor zulke sites.' } },
      { k: 'Uitzoeken wie dit is', u: 'Je vindt waarschuwingen over dit account. Goed dat je keek.', g: 0, r: 2 },
      { k: 'Wegswipen', u: 'Je scrolt verder.', g: 0, r: 0 }],
    zit: 'Veel winst zonder risico bestaat niet. Hoe hoger de beloofde winst, hoe groter het risico.',
    bk: { v: 'Iemand belooft heel veel winst. Wat hoort daar altijd bij?', a: 'Een hoog risico', o: ['Een vaste rente', 'Geen risico'], u: 'Hoe hoger de beloofde winst, hoe groter de kans dat je geld verliest.' },
    gt: { v: 'Je belegt € 400. Je geld groeit 3 jaar lang met 6% per jaar. Hoeveel heb je daarna?', a: 476.41, e: '€', n: 2, u: '€ 400 × 1,06³ = € 476,41' } },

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
  { nr: 32, level: 3, sip: true, beeld: 'wasmachine', ballon: 'Niet nu…', titel: 'Je wasmachine is stuk', tekst: 'Midden in de was stopt je wasmachine. Er staat water op de vloer.', mag: (v) => !v.thuis,
    keuzes: [
      { k: 'Laten repareren, € 110', kans: [
        { u: 'Er zat een sok in de pomp. Hij doet het weer.', g: -110, r: 4 },
        { u: 'Na een maand is hij weer stuk. Je koopt alsnog een andere voor € 200.', g: -310, r: -5 }] },
      { k: 'Een nieuwe kopen, € 450', nodig: 550, u: 'Je hebt twee jaar garantie en geen zorgen.', g: -450, r: 4 },
      { k: 'Voorlopig naar de wasserette', u: 'Elke week sjouwen met tassen. Het kost je in deze jaren € 350.', g: -350, r: -4 }],
    zit: 'Spullen gaan kapot, vaak op een slecht moment. Zet daarom elke maand iets opzij.',
    bk: { v: 'Een wasmachine kost € 450 en gaat 10 jaar mee. Hoeveel kost hij per jaar?', a: 45, e: '€', u: '€ 450 : 10 = € 45' },
    gt: { v: 'Machine A kost € 450 en € 60 stroom per jaar. Machine B kost € 600 en € 35 stroom per jaar. Na hoeveel jaar zijn ze even duur?', a: 6, e: 'jaar', u: 'B is € 150 duurder, maar bespaart € 25 per jaar. € 150 : € 25 = 6 jaar' } },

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
  { nr: 33, level: 4, beeld: 'zaak', ballon: 'Eigen baas!', titel: 'Voor jezelf beginnen', tekst: 'Je bent ergens goed in. Je kunt er naast je werk een eigen zaak van maken.',
    keuzes: [
      { k: 'Klein beginnen, met € 300', nodig: 400, u: 'Je maakt een website en krijgt je eerste klanten.', g: -300, r: -2, vervolg: { titel: 'Een grote klant', ballon: '€ 2.000?!', tekst: 'Een bedrijf wil voor € 2.000 werk van je. Het betaalt pas als alles klaar is. Wat doe je?',
        keuzes: [
          { k: 'Aannemen en hard werken', kans: [
            { u: 'De klant is tevreden en betaalt alles.', g: 2000, r: -5 },
            { u: 'De klant gaat failliet. Je hebt voor niets gewerkt.', g: 0, r: -12 }] },
          { k: 'Eerst de helft laten betalen', u: 'De klant vindt het goed, als je iets van de prijs af doet. Je krijgt € 1.600.', g: 1600, r: -5 },
          { k: 'Nee zeggen, dit is te groot', u: 'Je houdt het bij kleine klussen.', g: 400, r: 2 }],
        zit: 'Een ondernemer loopt risico. Een deel vooraf laten betalen maakt dat risico kleiner.' } },
      { k: 'Meteen een ruimte huren, € 1.500', nodig: 2000, kans: [
        { u: 'Het loopt storm. Je verdient je geld terug en houdt € 1.200 over.', g: 1200, r: -6 },
        { u: 'Er komen te weinig klanten. Je stopt en bent je € 1.500 kwijt.', g: -1500, r: -8 }] },
      { k: 'Nu nog niet', u: 'Je houdt je vrije avonden.', g: 0, r: 2 }],
    zit: 'Wie voor zichzelf werkt, regelt zelf belasting, verzekeringen en pensioen.',
    bk: { v: 'Je omzet is € 2.000. Je kosten zijn € 650. Hoeveel winst maak je?', a: 1350, e: '€', u: '€ 2.000 − € 650 = € 1.350' },
    gt: { v: 'Je rekent € 2.000 zonder btw. Daar komt 21% btw bij. Je kosten zijn € 650. Hoeveel winst maak je?', a: 1350, e: '€', u: 'Btw is geen winst, die betaal je aan de Belastingdienst. € 2.000 − € 650 = € 1.350' } },
  { nr: 34, level: 4, beeld: 'brief', ballon: 'Durf ik het?', titel: 'Meer loon vragen', tekst: 'Een collega met hetzelfde werk verdient meer dan jij. Wat doe je?',
    keuzes: [
      { k: 'Een gesprek aanvragen', u: 'Je schrijft op wat je goed doet. Best spannend.', g: 0, r: -3, vervolg: { titel: 'Het gesprek', ballon: 'En nu?', tekst: 'Je baas biedt je 3% meer loon. Wat zeg je?',
        keuzes: [
          { k: 'Dat neem ik aan', u: 'Je hebt meer loon en een goed gevoel.', g: 1200, r: 4 },
          { k: 'Ik wil graag 5%', kans: [
            { u: 'Je baas lacht en gaat akkoord. Goed gedaan!', g: 2000, r: 6 },
            { u: 'Je baas vindt het te veel. Het blijft bij 2%.', g: 800, r: -4 }] },
          { k: 'Liever een cursus', u: 'Je leert iets nieuws op kosten van de zaak.', g: 300, r: 4, per: 0 }],
        zit: 'Vraag je om meer? Dan helpt het als je voorbeelden geeft van wat je goed doet.' } },
      { k: 'Eerst in de cao kijken', u: 'Je staat in de verkeerde loonschaal. Je krijgt € 700 alsnog.', g: 700, r: 1 },
      { k: 'Niets zeggen', u: 'Je blijft eraan denken.', g: 0, r: -6 }],
    zit: 'In een cao staan afspraken over loon en vrije dagen. Je kunt altijd nakijken in welke loonschaal je hoort.',
    bk: { v: 'Je verdient € 2.200. Je krijgt er 3% bij. Hoeveel verdien je dan?', a: 2266, e: '€', u: '€ 2.200 : 100 × 3 = € 66. € 2.200 + € 66 = € 2.266' },
    gt: { v: 'Je verdient € 2.200. Je loon stijgt 2 jaar achter elkaar met 3%. Hoeveel verdien je dan?', a: 2333.98, e: '€', n: 2, u: '€ 2.200 × 1,03² = € 2.333,98' } },
];

/* Onverwacht: per spel drie keer pech en één meevaller. levels = waar het kan voorkomen. */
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
  { nr: 'P3', levels: [0, 1, 2, 3, 4], beeld: 'fiets', ballon: 'Waar is mijn fiets?', titel: 'Je fiets is gestolen', tekst: 'Het slot ligt er nog, de fiets niet.',
    keuzes: [
      { k: 'Een nieuwe fiets, € 700', nodig: 800, u: 'Een mooie fiets, met een goed slot.', g: -700, r: 2 },
      { k: 'Een tweedehands fiets, € 150', u: 'Hij piept een beetje, maar rijdt prima.', g: -150, r: 0 },
      { k: 'Voorlopig lopen', u: 'Het kost niets, alleen veel tijd.', g: 0, r: -5 }],
    zit: 'Doe altijd aangifte. Dat heb je ook nodig als je fiets verzekerd is.' },
  { nr: 'P4', levels: [0, 1, 2, 3, 4], beeld: 'telefoon', ballon: 'Is dit echt?', titel: 'Een appje van “je bank”', tekst: '“Uw rekening is gehackt. Klik snel op deze link.” Wat doe je?',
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
  { nr: 'P6', levels: [1, 2, 3, 4], nieuws: true, beeld: 'telefoon', ballon: 'Mijn gegevens?!', titel: 'Je gegevens zijn gestolen', tekst: 'Je telefoonbedrijf is gehackt. Dieven hebben nu je naam, adres en rekeningnummer. Wat doe je?',
    keuzes: [
      { k: 'Wachtwoorden veranderen en goed opletten', u: 'Het kost een hele avond. Een week later herken je een nepmail meteen.', g: 0, r: -4 },
      { k: 'Het zal wel meevallen', u: 'Je gaat verder met je dag.', g: 0, r: 0, later: { t: 'Je kreeg een mail die heel echt leek, met je eigen rekeningnummer. Je bent € 350 kwijt.', g: -350, r: -6 } },
      { k: 'Overstappen naar een ander bedrijf', u: 'Dat kost € 60. Je oude gegevens zijn nog steeds gestolen, dus je blijft opletten.', g: -60, r: -2 }],
    zit: 'In 2026 zijn bij een telefoonbedrijf de gegevens van ruim 6 miljoen klanten gestolen. Oplichters gebruiken die om echt te lijken.' },
  { nr: 'P7', levels: [3, 4], nieuws: true, beeld: 'lamp', ballon: 'Zoveel?!', titel: 'Energie wordt duurder', tekst: 'Door onrust in de wereld stijgen de prijzen van gas en stroom. Je betaalt € 30 per maand meer. Wat doe je?', mag: (v) => !v.thuis,
    keuzes: [
      { k: 'Gewoon betalen', u: 'In twee jaar kost dat 24 × € 30 = € 720.', g: -720, r: 0 },
      { k: 'Zuiniger leven', u: 'Korter douchen en een trui aan. Je betaalt € 300 meer in plaats van € 720.', g: -300, r: -6 },
      { k: 'Een ander contract zoeken', u: 'Na een avond vergelijken betaal je nog € 450 meer.', g: -450, r: -3 }],
    zit: 'Energieprijzen hangen af van wat er in de wereld gebeurt. Met een vast contract weet je een tijd lang wat je betaalt.' },
  { nr: 'P8', levels: [3, 4], nieuws: true, beeld: 'laptop', ballon: 'En ik dan?', titel: 'AI doet jouw werk', tekst: 'Een computerprogramma met AI neemt een deel van je werk over. Je krijgt minder uren. Wat doe je?',
    keuzes: [
      { k: 'Een cursus doen, € 400', nodig: 500, u: 'Je leert met het programma werken. Je baas geeft je je uren terug.', g: -400, r: -2 },
      { k: 'Ander werk zoeken', u: 'Je vindt iets nieuws. Het zijn onzekere weken.', g: -300, r: -9 },
      { k: 'Afwachten', u: 'Je houdt minder uren en dus minder loon.', g: -800, r: -3 }],
    zit: 'Door nieuwe techniek verdwijnt werk, en er komt ook ander werk bij. Blijven leren maakt je sterker.' },
  { nr: 'P9', levels: [1, 2], beeld: 'telefoon', ballon: 'Nep?!', titel: 'Een vals kaartje', tekst: 'Je kocht via een onbekende een concertkaartje van € 90. Bij de ingang blijkt het nep. Wat doe je?',
    keuzes: [
      { k: 'De bank bellen en aangifte doen', u: 'Je geld krijg je niet terug, maar de politie kan de oplichter zoeken.', g: -90, r: -2 },
      { k: 'Aan de deur een echt kaartje kopen, € 120', nodig: 260, u: 'Het concert is geweldig. Duur was het wel.', g: -210, r: 4 },
      { k: 'Naar huis gaan', u: 'Je baalt de hele avond.', g: -90, r: -7 }],
    zit: 'Koop kaartjes via de officiële verkoop. Daar kun je vaak ook veilig een kaartje van iemand anders overnemen.' },
  { nr: 'P10', levels: [0, 1, 2], nieuws: true, beeld: 'winkel', ballon: 'Gesloten?', titel: 'De winkel is failliet', tekst: 'De winkel waar je werkt is failliet. Je laatste loon is niet betaald. Wat doe je?', mag: (v) => !v.bbl,
    keuzes: [
      { k: 'Je loon aanvragen bij het UWV', u: 'Het UWV betaalt je loon. Het duurt wel even voor je weer werk hebt.', g: -100, r: -4 },
      { k: 'Meteen ergens anders beginnen', u: 'Je hebt snel nieuw werk. Je oude loon laat je zitten.', g: -200, r: -2 },
      { k: 'Eerst even niets', u: 'Je hebt rust, maar er komt geen loon binnen.', g: -300, r: 4 }],
    zit: 'Gaat je baas failliet? Dan kan het UWV het loon betalen dat je nog krijgt.' },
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
