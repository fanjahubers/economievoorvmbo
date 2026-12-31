/* Mijn bank: alle klanten, gebeurtenissen en teksten. Alle bedragen en rentes zijn verzonnen spelbedragen in euro's.
   Alleen bedrijven en clubs lenen geld, nooit gezinnen of jongeren (geldzorgen thuis). */
const BELOFTES = {
  groen: { naam: 'Groen', titel: 'Een groene bank', doel: { 3: 7, 4: 9 }, gelukt: 'Door jouw leningen is het dorp een stuk groener.' },
  sport: { naam: 'Clubs', titel: 'Een bank voor clubs', doel: { 3: 7, 4: 9 }, gelukt: 'Door jouw leningen bloeien de clubs in het dorp.' },
  winkels: { naam: 'Winkels', titel: 'Een bank voor winkels', doel: { 3: 7, 4: 9 }, gelukt: 'Door jouw leningen is de winkelstraat weer vol.' },
  nieuw: { naam: 'Nieuw', titel: 'Een bank voor starters', doel: { 3: 6, 4: 8 }, gelukt: 'Door jouw leningen kregen nieuwe bedrijven een kans.' },
};
/* v = verdient (0 nog niets, 1 wisselt, 2 al jaren goed), a = achter de hand (0 niets, 1 een beetje, 2 genoeg).
   Samen bepalen ze het risico. b = bij welke bank dit past, p = plaatje, g = hoeveel de klant wil lenen. */
const VERDIENT = ['Verdient nog niets', 'Verdient het ene jaar meer dan het andere', 'Verdient al jaren goed'];
const ACHTER = ['Niets achter de hand', 'Een beetje geld achter de hand', 'Genoeg geld achter de hand'];
const KLANTEN = {
  zonboer: { naam: 'Boerderij', wil: 'Zonnepanelen op de stal', g: 20000, v: 2, a: 1, b: 'groen', p: 'zon' },
  laad: { naam: 'Garage', wil: 'Laadpalen voor de deur', g: 15000, v: 1, a: 2, b: 'groen', p: 'laadpaal' },
  buurttuin: { naam: 'Buurttuin', wil: 'Een kas en een waterpomp', g: 8000, v: 1, a: 1, b: 'groen', p: 'bomen' },
  windmolen: { naam: 'Molenclub', wil: 'Een kleine windmolen', g: 25000, v: 0, a: 1, b: 'groen', p: 'molen' },
  bezorg: { naam: 'Bezorgdienst', wil: 'Vijf elektrische bakfietsen', g: 18000, v: 2, a: 2, b: 'groen', p: 'fiets' },
  isoleer: { naam: 'Dorpshuis', wil: 'Isolatie en ledlampen', g: 12000, v: 1, a: 1, b: 'groen', p: 'huis' },
  repair: { naam: 'Reparatiewerkplaats', wil: 'Gereedschap om spullen te maken', g: 9000, v: 0, a: 1, b: 'groen', p: 'gereedschap' },
  voetbal: { naam: 'Voetbalclub', wil: 'Nieuwe lampen op het veld', g: 12000, v: 2, a: 1, b: 'sport', p: 'veld' },
  zwem: { naam: 'Zwemclub', wil: 'Startblokken en een klok', g: 9000, v: 1, a: 1, b: 'sport', p: 'zwembad' },
  skate: { naam: 'Skateclub', wil: 'Een nieuwe baan', g: 16000, v: 0, a: 1, b: 'sport', p: 'skatebaan' },
  muziek: { naam: 'Muziekvereniging', wil: 'Nieuwe instrumenten', g: 10000, v: 1, a: 2, b: 'sport', p: 'muziek' },
  toneel: { naam: 'Toneelclub', wil: 'Een podium met licht', g: 14000, v: 1, a: 0, b: 'sport', p: 'podium' },
  judo: { naam: 'Judoschool', wil: 'Een grotere zaal', g: 22000, v: 2, a: 2, b: 'sport', p: 'judo' },
  tennis: { naam: 'Tennisclub', wil: 'Twee banen erbij', g: 20000, v: 2, a: 0, b: 'sport', p: 'veld' },
  bakker: { naam: 'Bakkerij', wil: 'Een nieuwe oven', g: 20000, v: 2, a: 2, b: 'winkels', p: 'oven' },
  fietsen: { naam: 'Fietsenmaker', wil: 'Een tweede winkel', g: 28000, v: 2, a: 0, b: 'winkels', p: 'fiets' },
  kapper: { naam: 'Kapsalon', wil: 'Nieuwe stoelen en spiegels', g: 10000, v: 1, a: 1, b: 'winkels', p: 'schaar' },
  boek: { naam: 'Boekwinkel', wil: 'Een leescafé erbij', g: 15000, v: 1, a: 0, b: 'winkels', p: 'boeken' },
  bloem: { naam: 'Bloemenwinkel', wil: 'Een koelruimte', g: 9000, v: 2, a: 1, b: 'winkels', p: 'bloem' },
  kaas: { naam: 'Kaasboer', wil: 'Een verkoopwagen', g: 17000, v: 1, a: 2, b: 'winkels', p: 'kraam' },
  speel: { naam: 'Speelgoedwinkel', wil: 'Meer voorraad voor december', g: 14000, v: 1, a: 1, b: 'winkels', p: 'blokken' },
  food: { naam: 'Foodtruck', wil: 'Een bus met keuken', g: 15000, v: 0, a: 1, b: 'nieuw', p: 'bus' },
  game: { naam: 'Gamemaker', wil: 'Computers voor de eerste game', g: 12000, v: 0, a: 0, b: 'nieuw', p: 'computer' },
  ijs: { naam: 'IJssalon', wil: 'Een ijsmachine', g: 11000, v: 1, a: 1, b: 'nieuw', p: 'ijs' },
  truien: { naam: 'Truienmerk', wil: 'De eerste 500 truien', g: 8000, v: 0, a: 2, b: 'nieuw', p: 'trui' },
  drone: { naam: 'Dronefotograaf', wil: 'Een drone en een camera', g: 7000, v: 0, a: 2, b: 'nieuw', p: 'drone' },
  hond: { naam: 'Hondenoppas', wil: 'Een busje met hokken', g: 13000, v: 1, a: 0, b: 'nieuw', p: 'bus' },
  bijles: { naam: 'Bijlesbedrijf', wil: 'Een lokaal met laptops', g: 10000, v: 1, a: 2, b: 'nieuw', p: 'computer' },
};
/* Eén gebeurtenis per jaar: pech of geluk. g = winst (en kluis), s = spaargeld (en kluis),
   later = wat er volgend jaar gebeurt: kans, g en een zin. */
const GEBEURTENISSEN = [
  { pech: 1, beeld: 'koffer', ballon: 'Ik ga op reis!', titel: 'Vakantiegeld', tekst: 'De vakantie begint. Veel spaarders halen geld van hun rekening.', keuzes: [
    { k: 'Iedereen meteen uitbetalen', u: 'Iedereen krijgt zijn geld. Daar heb je een volle kluis voor nodig.', s: -9000 },
    { k: 'Extra rente geven aan wie wacht', u: 'Een deel van de spaarders laat het geld staan. Dat kost je wel wat rente.', s: -4500, g: -350 }],
    zit: 'Een bank leent het meeste spaargeld uit. In de kluis blijft genoeg over voor wie geld komt halen.' },
  { pech: 1, beeld: 'computer', ballon: 'Hij doet niks…', titel: 'De computers vallen uit', tekst: 'Niemand kan betalen of geld overmaken. Wat doe je?', keuzes: [
    { k: 'Alles goed laten maken', u: 'Na een dag werkt alles weer, en het blijft werken.', g: -700 },
    { k: 'De goedkoopste oplossing', u: 'Het werkt weer. Maar houdt het ook?', g: -300, later: { kans: 0.5, g: -700, t: 'De computers vielen weer uit' } }],
    zit: 'Goedkoop is soms duur. Met geld achter de hand kun je het meteen goed doen.' },
  { pech: 1, beeld: 'telefoon', ballon: 'Is dat echt zo?', titel: 'Een gerucht', tekst: 'Op internet staat dat jouw bank geen geld meer heeft. Het klopt niet, maar spaarders schrikken.', keuzes: [
    { k: 'Een open dag houden', u: 'Je legt uit hoe de bank werkt. De meeste spaarders blijven.', g: -300, s: -3000 },
    { k: 'Niets zeggen', u: 'Het gerucht gaat verder. Veel spaarders halen hun geld op.', s: -10000 }],
    zit: 'Een bank draait op vertrouwen. In het echt is spaargeld tot € 100.000 per persoon per bank beschermd.' },
  { pech: 1, beeld: 'oven', ballon: 'Mijn oven is stuk!', titel: 'Pech bij een oude klant', tekst: 'Een bakker met een oude lening kan niet bakken en verdient nu niets. De bakker vraagt om uitstel.', keuzes: [
    { k: 'Uitstel geven', u: 'Dit jaar krijg je niets. De bakker kan eerst de oven maken.', g: -600, later: { kans: 1, g: 500, t: 'De bakker betaalde het uitstel terug' } },
    { k: 'Geen uitstel geven', u: 'De bakker betaalt een deel en moet daarna stoppen. De rest krijg je niet meer terug.', g: -500 }],
    zit: 'Pech kan iedereen gebeuren. Kun je even niet betalen? Bel dan op tijd en vraag om uitstel of een regeling.' },
  { pech: 1, beeld: 'weg', ballon: 'Alles ligt open!', titel: 'De winkelstraat ligt open', tekst: 'Winkels verkopen maandenlang minder door werk aan de weg.', keuzes: [
    { k: 'Winkels tijdelijk minder laten betalen', u: 'De winkels houden het vol. Jij krijgt dit jaar minder rente.', g: -550 },
    { k: 'Alles laten betalen zoals afgesproken', u: 'De winkels betalen, maar halen daarvoor hun spaargeld bij je weg.', g: -100, s: -6000 }],
    zit: 'Ook een goed bedrijf kan een slecht jaar hebben. Geld achter de hand helpt om door te gaan.' },
  { pech: 1, beeld: 'dak', ballon: 'Het drupt hier!', titel: 'Het dak lekt', tekst: 'Er drupt water op de balie van je bank.', keuzes: [
    { k: 'Het dak goed laten maken', u: 'Duur, maar daarna is het klaar.', g: -800 },
    { k: 'Een emmer neerzetten', u: 'Dat kost bijna niets. Hopelijk regent het niet te hard.', g: -100, later: { kans: 0.6, g: -1100, t: 'Het dak lekte veel erger' } }],
    zit: 'Kleine schade wordt groter als je wacht. Reserveren is geld apart zetten voor zulke kosten.' },
  { pech: 1, beeld: 'bank', ballon: 'Kijk, een cadeau!', titel: 'De andere bank stunt', tekst: 'De andere bank geeft iedereen die overstapt een cadeaubon.', keuzes: [
    { k: 'Ook een cadeaubon geven', u: 'De meeste spaarders blijven bij je.', g: -500 },
    { k: 'Niets doen', u: 'Een deel van je spaarders stapt over.', s: -7000 }],
    zit: 'Banken zijn concurrenten van elkaar. Let als klant op de rente, niet alleen op het cadeau.' },
  { pech: 1, beeld: 'telefoon', ballon: 'Is dit van jullie?', titel: 'Nepberichten', tekst: 'Klanten krijgen berichten die van jouw bank lijken te komen. Ze zijn nep.', keuzes: [
    { k: 'Iedereen bellen en helpen', u: 'Klanten weten nu waar ze op moeten letten.', g: -450 },
    { k: 'Alleen iets op de website zetten', u: 'Niet iedereen leest het.', g: -100, later: { kans: 0.6, g: -800, t: 'Je hielp klanten die waren opgelicht' } }],
    zit: 'Dit heet phishing. Een echte bank vraagt nooit om je pincode of wachtwoord. Bij twijfel bel je de bank zelf.' },
  { beeld: 'beker', ballon: 'Wij hebben gewonnen!', titel: 'Een club betaalt extra', tekst: 'Een club met een oude lening krijgt een sponsor en betaalt je eerder terug.', keuzes: [
    { k: 'Het geld in de kluis houden', u: 'Je buffer groeit. Fijn voor als er iets tegenzit.', g: 600 },
    { k: 'Er een spaaractie van betalen', u: 'Nieuwe spaarders brengen hun geld naar jouw bank.', g: 100, s: 7000 }],
    zit: 'Een meevaller kun je bewaren of gebruiken. Wie bewaart, heeft iets achter de hand bij pech.' },
  { beeld: 'fabriek', ballon: 'Mag dit bij jou?', titel: 'Een groot bedrijf komt sparen', tekst: 'Een fabriek wil geld op een spaarrekening bij jouw bank zetten.', keuzes: [
    { k: 'Alles aannemen', u: 'Je kunt meer uitlenen, maar je betaalt ook meer rente aan spaarders.', s: 12000 },
    { k: 'De helft aannemen', u: 'Je kluis groeit een beetje en de rente blijft te betalen.', s: 6000 }],
    zit: 'Spaargeld is niet van de bank. De bank moet het teruggeven én er rente over betalen.' },
  { beeld: 'zon', ballon: 'Lekker laag!', titel: 'Lage energierekening', tekst: 'De winter was zacht. Je houdt geld over op de energierekening.', keuzes: [
    { k: 'Het geld in de kluis houden', u: 'Je buffer groeit.', g: 500 },
    { k: 'Zonnepanelen kopen', u: 'Nu kost het geld, maar volgend jaar bespaar je.', g: -300, later: { kans: 1, g: 1000, t: 'Je zonnepanelen leverden geld op' } }],
    zit: 'Dit heet investeren: nu geld uitgeven om er later meer aan over te houden.' },
  { beeld: 'krant', ballon: 'Jij staat erin!', titel: 'Goed nieuws in de krant', tekst: 'De krant schrijft dat jouw bank goed uitlegt wat een lening kost.', keuzes: [
    { k: 'Er reclame mee maken', u: 'Veel nieuwe spaarders openen een rekening.', g: -300, s: 9000 },
    { k: 'Gewoon doorgaan', u: 'Een paar nieuwe spaarders komen vanzelf.', s: 4000 }],
    zit: 'Eerlijk zijn over de kosten levert vertrouwen op.' },
  { beeld: 'brief', ballon: 'Eindelijk betaald!', titel: 'Toch nog terugbetaald', tekst: 'Een bedrijf dat jaren geleden pech had, betaalt nu alsnog zijn lening terug.', keuzes: [
    { k: 'Het geld in de kluis houden', u: 'Je buffer groeit.', g: 700 },
    { k: 'Een deel aan het dorpsfeest geven', u: 'Het dorp is blij, en er komen spaarders bij.', g: 250, s: 6000 }],
    zit: 'Na pech weer opkrabbelen kan. Dat kost soms een paar jaar.' },
];
/* De dobbelsteen, alleen bij gt, in jaar 2, 4 en 6. */
const DOBBEL = [null,
  { t: 'Een ruit is kapot. Je laat hem maken.', g: -400 }, { t: 'De verwarming doet het niet. Je belt de monteur.', g: -300 },
  { t: 'Er gebeurt niets.' }, { t: 'Er gebeurt niets.' },
  { t: 'Je krijgt geld terug van de belasting.', g: 350 }, { t: 'Een nieuwe spaarder komt langs.', s: 5000 }];
