/* Mijn webshop: alle landen, gebeurtenissen en vragen. Prijzen, koersen en percentages zijn verzonnen. */
const PRODUCTEN = {
  pet: { naam: 'Petten', een: 'pet', meer: 'petten', aantal: 100, prijs: 12, maal: 1 },
  hoesje: { naam: 'Telefoonhoesjes', een: 'hoesje', meer: 'hoesjes', aantal: 200, prijs: 6, maal: 0.5 },
  rugzak: { naam: 'Rugzakken', een: 'rugzak', meer: 'rugzakken', aantal: 40, prijs: 30, maal: 2.5 },
};
const DOELEN = {
  voordelig: { naam: 'Voordelig', titel: 'De voordeligste', uitleg: 'Kies 5 keer de voordeligste bestelling, alles meegerekend.', nodig: 5, gelukt: 'Jij kijkt verder dan de prijs op het kaartje.' },
  snel: { naam: 'Snel', titel: 'De snelste', uitleg: 'Heb 5 keer je bestelling binnen 5 dagen.', nodig: 5, gelukt: 'Bij jou hoeft niemand lang te wachten.' },
  eerlijk: { naam: 'Eerlijk', titel: 'De eerlijkste', uitleg: 'Bestel 4 keer iets met een keurmerk.', nodig: 4, gelukt: 'Jij weet waar je spullen vandaan komen.' },
  grens: { naam: 'Landen', titel: 'De grootste over de grens', uitleg: 'Handel met 6 andere landen.', nodig: 6, gelukt: 'Ze kennen je webshop in de halve wereld.' },
};
/* Koers: zoveel vreemd geld krijg je voor € 1. Links is de euro goedkoop, rechts is de euro duur. */
const MUNTEN = {
  dollar: { koers: [1, 1.1, 1.25], n: 1 }, pond: { koers: [0.8, 0.85, 0.9], n: 1 }, zloty: { koers: [4, 4.25, 4.5], n: 0 },
  kroon: { koers: [10, 11, 12], n: 0, meer: 'kronen' }, yen: { koers: [150, 165, 180], n: -1 },
};
/* soort: dicht, eu of ver. p = gewone prijs van een pet in euro. recht = geen afspraak met de EU, dus invoerrecht. plek = lengte en breedte op de kaart. */
const LANDEN = {
  NL: { naam: 'Nederland', soort: 'dicht', p: 9, plek: [5.3, 52.3] },
  DE: { naam: 'Duitsland', soort: 'dicht', p: 8.8, plek: [11, 50.5] },
  FR: { naam: 'Frankrijk', soort: 'dicht', p: 8.9, plek: [2, 46.5] },
  PT: { naam: 'Portugal', soort: 'eu', p: 7.5, plek: [-8, 39.5] },
  IT: { naam: 'Italië', soort: 'eu', p: 7.8, plek: [12.5, 43] },
  PL: { naam: 'Polen', soort: 'eu', p: 7.2, munt: 'zloty', plek: [19.5, 52] },
  SE: { naam: 'Zweden', soort: 'eu', p: 8, munt: 'kroon', plek: [16, 61] },
  GB: { naam: 'het Verenigd Koninkrijk', kort: 'Verenigd Koninkrijk', soort: 'ver', p: 7.5, munt: 'pond', weg: true, plek: [-2, 53.5] },
  MA: { naam: 'Marokko', soort: 'ver', p: 6.7, weg: true, plek: [-6, 32] },
  TR: { naam: 'Turkije', soort: 'ver', p: 6.6, weg: true, plek: [34, 39] },
  JP: { naam: 'Japan', soort: 'ver', p: 7, munt: 'yen', plek: [138, 36.5] },
  CN: { naam: 'China', soort: 'ver', p: 5.3, munt: 'dollar', recht: true, plek: [108, 33] },
  TH: { naam: 'Thailand', soort: 'ver', p: 5.5, munt: 'dollar', recht: true, plek: [101, 16] },
  US: { naam: 'de Verenigde Staten', kort: 'Verenigde Staten', soort: 'markt', munt: 'dollar', plek: [-98, 39] },
};
/* Wat klanten zeggen. */
const ZEG = {
  snel: ['Zo snel? Ik had nog niet eens gewacht.', 'De bel ging voor ik mijn telefoon weglegde.', 'Sneller dan mijn broer met de afwas.'],
  traag: ['O ja, dit had ik ooit besteld.', 'Mijn plantje is intussen een boom.', 'Ik dacht dat de postbode verhuisd was.'],
  eerlijk: ['Fijn dat ik weet waar het vandaan komt.', 'Een keurmerk, dat zie ik graag.', 'Mooi gemaakt, en met goede afspraken.'],
  gewoon: ['Precies zoals op de foto.', 'De doos is ook leuk, zegt mijn kat.', 'Netjes, ik ben tevreden.'],
};

/* g = geld in euro, s = sterren (1 = een tiende ster). als = alleen als dit past bij de bestelling. recht = nieuw invoerrecht voor de rest van het spel.
   Vraag: v, a = antwoord, o = foute opties, e = eenheid, n = afronden, u = uitleg. */
const GEBEURTENISSEN = [
  { id: 'schip', als: (s) => s.lev.vervoer === 'boot', beeld: 'schip', ballon: 'File op zee?', wie: 0, titel: 'Het schip heeft vertraging', tekst: 'In de haven is het druk. Je bestelling komt een week later. Wat doe je?',
    keuzes: [
      { k: 'Klanten een bericht en korting geven', u: 'Klanten weten waar ze aan toe zijn. Dat vinden ze fijn.', g: -45, s: 1 },
      { k: 'Een deel met het vliegtuig laten komen', u: 'De eerste klanten krijgen hun pakje op tijd. Vliegen is wel duur.', g: -110, s: 3 },
      { k: 'Niets zeggen', u: 'Je mailbox loopt vol met vragen.', g: 0, s: -3 }],
    zit: 'Een schip is langzaam, maar er passen duizenden dozen op. Daarom kost het vervoer per stuk weinig.',
    bk: { v: 'Waarom laten webshops veel spullen met een schip komen?', a: 'Per stuk is dat goedkoop', o: ['Het is de snelste manier', 'Dan betaal je geen invoerrecht'], u: 'Er passen heel veel dozen op een schip. Zo kost het vervoer per stuk weinig.' },
    gt: { v: 'Een container vervoeren kost € 3.000. Er passen 6.000 petten in. Hoeveel kost het vervoer per pet?', a: 0.5, e: '€', u: '€ 3.000 : 6.000 = € 0,50' } },
  { id: 'douane', als: (s) => LANDEN[s.lev.land].soort === 'ver', beeld: 'douane', ballon: 'Papieren, graag', wie: 3, titel: 'De douane heeft een vraag', tekst: 'Je bestelling komt van buiten de EU. Er mist een formulier. Wat doe je?',
    keuzes: [
      { k: 'Een expert laten helpen', u: 'Dezelfde dag is alles geregeld.', g: -60, s: 1 },
      { k: 'Het zelf uitzoeken', u: 'Het lukt, maar het kost je een paar dagen.', g: 0, s: -2 }],
    zit: 'Binnen de EU mogen spullen zonder controle de grens over. Van buiten de EU controleert de douane ze.',
    bk: { v: 'Een bestelling van buiten de EU kost € 500. Je betaalt 10% invoerrecht. Hoeveel euro is dat?', a: 50, e: '€', u: '€ 500 : 100 × 10 = € 50' },
    gt: { v: 'Een bestelling kost 480 dollar. € 1 is 1,20 dollar. Daarna komt er 10% invoerrecht bij. Hoeveel euro betaal je samen?', a: 440, e: '€', u: '480 : 1,20 = € 400. Invoerrecht: € 40. Samen € 440.' } },
  { id: 'koers', beeld: 'munten', ballon: 'Waarom dollars?', wie: 2, titel: 'De euro is minder waard', tekst: 'Je betaalt het programma van je webshop in dollars. Dat wordt nu duurder. Wat doe je?',
    keuzes: [
      { k: 'Blijven betalen', u: 'Alles blijft werken. Je bent wel meer euro’s kwijt.', g: -80, s: 0 },
      { k: 'Overstappen naar een Europees programma', u: 'Je betaalt in euro’s. In het begin gaat er af en toe iets mis.', g: -40, s: -1 },
      { k: 'Een gratis programma nemen', u: 'Het kost niets, maar je webshop is traag.', g: 0, s: -3 }],
    zit: 'Is de euro minder waard? Dan betaal je meer euro’s voor spullen uit landen met ander geld.',
    bk: { v: 'Een programma kost 60 dollar. € 1 is 1,20 dollar. Hoeveel euro betaal je?', a: 50, e: '€', u: '60 : 1,20 = € 50' },
    gt: { v: 'De koers van € 1 daalt van 1,20 naar 1,08 dollar. Met hoeveel procent daalt de koers?', a: 10, e: '%', u: '0,12 : 1,20 × 100 = 10%' } },
  { id: 'hoger', als: (s) => s.recht === 10, recht: 20, beeld: 'douane', ballon: 'Alweer duurder', wie: 3, titel: 'Het invoerrecht gaat omhoog', tekst: 'De EU verhoogt het invoerrecht van 10% naar 20%, voor landen zonder handelsafspraak. Dat geldt de rest van het spel. Wat doe je nu?',
    keuzes: [
      { k: 'Je prijs iets verhogen', u: 'Klanten betalen meer. Niet iedereen is blij.', g: 50, s: -2 },
      { k: 'Je prijs gelijk houden', u: 'Je verdient minder, maar klanten merken niets.', g: -50, s: 1 }],
    zit: 'Een land of de EU beschermt zo de eigen bedrijven. Dat heet protectionisme.',
    bk: { v: 'Waarom vraagt een land invoerrecht op buitenlandse schoenen?', a: 'Om eigen bedrijven te beschermen', o: ['Om schoenen goedkoper te maken', 'Om meer te kunnen exporteren'], u: 'Buitenlandse schoenen worden duurder. Eigen bedrijven verkopen dan makkelijker.' },
    gt: { v: 'Met 10% invoerrecht kost een bestelling € 660. Met 20% is dat € 720. Hoeveel procent duurder is de bestelling?', a: 9.1, n: 1, e: '%', u: '€ 60 : € 660 × 100 = 9,1%' } },
  { id: 'vrij', als: (s) => s.recht > 0, recht: 0, beeld: 'schip', ballon: 'Dat scheelt!', wie: 1, titel: 'Een nieuwe handelsafspraak', tekst: 'De EU maakt een afspraak met meer landen. Het invoerrecht verdwijnt voor de rest van het spel. Wat doe je?',
    keuzes: [
      { k: 'Je prijs verlagen', u: 'Klanten vertellen het door.', g: -40, s: 3 },
      { k: 'Je prijs gelijk houden', u: 'Je houdt per stuk wat meer over.', g: 40, s: 0 }],
    zit: 'Handelen zonder invoerrecht en andere drempels heet vrijhandel. In het echt duurt zo’n afspraak vaak jaren.',
    bk: { v: 'Wat is vrijhandel?', a: 'Handel zonder drempels, zoals invoerrecht', o: ['Handel waarbij alles gratis is', 'Handel alleen in eigen land'], u: 'Landen maken het elkaar makkelijk om te handelen.' },
    gt: { v: 'Een rugzak kost met 10% invoerrecht € 22. Hoeveel kost hij zonder invoerrecht?', a: 20, e: '€', u: '€ 22 is 110%. € 22 : 110 × 100 = € 20' } },
  { id: 'retour', beeld: 'doos', ballon: 'Past niet…', wie: 1, titel: 'Pakjes komen terug', tekst: 'Sommige klanten sturen hun bestelling terug. Wat doe je?',
    keuzes: [
      { k: 'Terugsturen gratis maken', u: 'Klanten durven makkelijker te bestellen.', g: -75, s: 3 },
      { k: 'Betere foto’s en maten op je site', u: 'De volgende klanten kiezen meteen goed.', g: -30, s: 1 },
      { k: 'Klanten zelf laten betalen', u: 'Dat mag, als je het vooraf vertelt. Leuk vinden ze het niet.', g: 0, s: -2 }],
    zit: 'Koop je iets online? Dan mag je het binnen 14 dagen meestal zonder reden terugsturen.',
    bk: { v: 'Van de 200 pakjes komen er 30 terug. Hoeveel procent is dat?', a: 15, e: '%', u: '30 : 200 × 100 = 15%' },
    gt: { v: 'Je verkoopt 250 pakjes. Daarvan komt 12% terug. Elk pakje terug kost je € 4. Hoeveel kost dat samen?', a: 120, e: '€', u: '250 : 100 × 12 = 30 pakjes. 30 × € 4 = € 120' } },
  { id: 'nep', beeld: 'telefoon', ballon: '5 sterren te koop!', wie: 0, titel: 'Sterren te koop', tekst: 'Iemand biedt je 100 goede reviews aan voor € 40. Wat doe je?',
    keuzes: [
      { k: 'Kopen', u: 'Het komt uit. Klanten vertrouwen je minder.', g: -40, s: -5 },
      { k: 'Echte klanten om een review vragen', u: 'De meeste klanten zijn best aardig.', g: 0, s: 2 },
      { k: 'Het bericht weggooien', u: 'Je hoort er nooit meer iets van.', g: 0, s: 0 }],
    zit: 'Nepreviews zijn verboden. Kijk bij een webshop dus niet alleen naar de sterren.',
    bk: { v: 'Drie klanten geven 5, 4 en 3 sterren. Hoeveel sterren is dat gemiddeld?', a: 4, e: 'sterren', u: '5 + 4 + 3 = 12. 12 : 3 = 4' },
    gt: { v: 'Je hebt 40 reviews met gemiddeld 4 sterren. Er komen 10 reviews met 5 sterren bij. Wat is het nieuwe gemiddelde?', a: 4.2, e: 'sterren', u: '40 × 4 + 10 × 5 = 210. 210 : 50 = 4,2' } },
  { id: 'vlog', beeld: 'telefoon', ballon: 'Hoi volgers!', wie: 3, titel: 'Een vlogger mailt je', tekst: 'Een bekende vlogger wil je spullen laten zien. Wat doe je?',
    keuzes: [
      { k: 'Betalen voor een filmpje', u: 'Het filmpje is grappig. Veel mensen kijken.', g: -90, s: 4 },
      { k: 'Iets gratis opsturen', u: 'Je spullen zijn vier seconden te zien.', g: -20, s: 1 },
      { k: 'Nee, bedankt', u: 'Er verandert niets.', g: 0, s: 0 }],
    zit: 'Krijgt iemand geld of spullen voor een filmpje? Dan moet erbij staan dat het reclame is.',
    bk: { v: 'Een filmpje kost € 90. Je krijgt er 30 klanten door. Hoeveel kost het per klant?', a: 3, e: '€', u: '€ 90 : 30 = € 3' },
    gt: { v: 'Een filmpje kost € 90. Op elke pet verdien je € 4,50. Hoeveel petten moet je extra verkopen om de kosten terug te verdienen?', a: 20, e: 'petten', u: '€ 90 : € 4,50 = 20 petten' } },
  { id: 'keten', beeld: 'fabriek', ballon: 'Wie maakt dit?', wie: 2, titel: 'Een klant wil het weten', tekst: 'Een klant vraagt wie je spullen maakt en hoe het werk daar is. Wat doe je?',
    keuzes: [
      { k: 'De hele weg uitzoeken', u: 'Je zet het op je site. Klanten waarderen dat.', g: -50, s: 3 },
      { k: 'Het vragen aan je leverancier', u: 'Je krijgt een kort antwoord en stuurt het door.', g: 0, s: 1 },
      { k: 'Zeggen dat je het niet weet', u: 'Dat is eerlijk, maar de klant had meer verwacht.', g: 0, s: -2 }],
    zit: 'Overal zijn goede en slechte fabrieken. Een keurmerk helpt je kiezen.',
    bk: { v: 'Katoen plukken, stof maken, naaien en verkopen. Hoe heten die stappen samen?', a: 'Een productieketen', o: ['Een wisselkoers', 'Een handelsafspraak'], u: 'Alle stappen van grondstof tot klant heten samen de productieketen.' },
    gt: { v: 'Een land maakt vooral de spullen waar het goed in is. Hoe heet dat?', a: 'Specialisatie', o: ['Protectionisme', 'Doorvoer'], u: 'Landen specialiseren zich en kopen de rest in andere landen.' } },
  { id: 'rivaal', beeld: 'laptop', ballon: 'Daar is het goedkoper', wie: 1, titel: 'Een andere webshop stunt', tekst: 'Een webshop verkoopt hetzelfde voor een lagere prijs. Wat doe je?',
    keuzes: [
      { k: 'Ook je prijs verlagen', u: 'Klanten blijven, maar je verdient minder.', g: -90, s: 3 },
      { k: 'Pakjes extra leuk inpakken', u: 'Klanten zetten er foto’s van online.', g: -40, s: 2 },
      { k: 'Niets doen', u: 'Een paar klanten stappen over.', g: 0, s: -2 }],
    zit: 'Bedrijven concurreren met hun prijs, maar ook met kwaliteit en service.',
    bk: { v: 'Een pet kost € 12. Je geeft 25% korting. Wat is de nieuwe prijs?', a: 9, e: '€', u: '€ 12 : 100 × 25 = € 3 korting. € 12 − € 3 = € 9' },
    gt: { v: 'De euro wordt duurder. Wat gebeurt er met de concurrentiepositie van Nederlandse webshops in Amerika?', a: 'Die wordt slechter', o: ['Die wordt beter', 'Die blijft gelijk'], u: 'Amerikanen betalen meer dollars voor dezelfde spullen. Ze kopen dan liever ergens anders.' } },
  { id: 'nat', beeld: 'doos', ballon: 'Het druppelt', wie: 0, titel: 'Een natte doos', tekst: 'Eén doos is nat geworden onderweg. Wat doe je met de spullen?',
    keuzes: [
      { k: 'Nieuwe spullen bestellen', u: 'Iedere klant krijgt iets moois.', g: -80, s: 2 },
      { k: 'Goedkoop verkopen, met uitleg erbij', u: 'Klanten weten wat ze kopen. Je krijgt een deel terug.', g: -35, s: 0 },
      { k: 'Gewoon opsturen', u: 'Klanten merken het. Dat kost je sterren.', g: 0, s: -4 }],
    zit: 'Een product moet doen wat je ervan mag verwachten. Is dat niet zo, dan moet de winkel het oplossen.',
    bk: { v: 'Je koopt spullen in Polen en verkoopt ze in Nederland. Wat is dit voor Nederland?', a: 'Import', o: ['Export', 'Doorvoer'], u: 'De spullen komen Nederland in om hier te blijven. Dat is import.' },
    gt: { v: 'Een land exporteert voor € 300 miljard. Het nationaal inkomen is € 750 miljard. Hoeveel procent is de exportquote?', a: 40, e: '%', u: '€ 300 miljard : € 750 miljard × 100 = 40%' } },
  { id: 'druk', beeld: 'doos', ballon: 'Nog 80 dozen…', wie: 3, titel: 'Het is ineens heel druk', tekst: 'Je krijgt veel bestellingen tegelijk. Wat doe je?',
    keuzes: [
      { k: 'Iemand inhuren', u: 'Alles gaat dezelfde dag de deur uit.', g: -70, s: 3 },
      { k: 'Vrienden vragen, met pizza', u: 'Het gaat snel. Op één doos zit wel kaas.', g: -30, s: 1 },
      { k: 'Alles zelf doen', u: 'Het lukt, maar een paar pakjes zijn te laat.', g: 0, s: -2 }],
    zit: 'Van je omzet gaan de inkoop en alle andere kosten af. Wat overblijft, is je nettowinst.',
    bk: { v: 'Eén pakje versturen kost € 5. Je verstuurt er 80. Hoeveel kost dat samen?', a: 400, e: '€', u: '80 × € 5 = € 400' },
    gt: { v: 'Je omzet is € 1.200. De inkoop kost € 780 en de andere kosten zijn € 140. Hoeveel is je nettowinst?', a: 280, e: '€', u: '€ 1.200 − € 780 − € 140 = € 280' } },
];
