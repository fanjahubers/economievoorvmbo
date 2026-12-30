/* Mijn klassenfeest: alle inhoud. Prijzen zijn verzonnen. De aanbiedingen zelf maakt regels.js, elke keer met andere getallen. */
const BUDGET = 250, KLAS = 24, DOEL = 14, BONUS = 5;
/* Bij elk feest telt één onderdeel dubbel. */
const FEESTEN = {
  disco: { naam: 'Disco', dubbel: 'muziek', zin: 'Muziek telt dubbel' },
  film: { naam: 'Filmmiddag', dubbel: 'eten', zin: 'Eten telt dubbel' },
  spel: { naam: 'Spelmiddag', dubbel: 'activiteit', zin: 'De activiteit telt dubbel' },
  zomer: { naam: 'Zomerfeest', dubbel: 'drinken', zin: 'Drinken telt dubbel' },
};
/* Per onderdeel: gratis (1 sfeer), gewoon (2) en luxe (3). n = hoeveel je er nodig hebt, prijs = ongeveer in totaal. huur = je huurt het voor drie uur. */
const ONDERDELEN = {
  eten: { naam: 'Eten', vraag: 'Wat eten jullie?', keuzes: [
    { id: 'cakejes', naam: 'Cakejes van de kookclub', sfeer: 1 },
    { id: 'tosti', naam: 'Tosti’s', sfeer: 2, prijs: 42, n: 24, wat: 'tosti’s' },
    { id: 'pizza', naam: 'Pizza', sfeer: 3, prijs: 84, n: 6, wat: 'grote pizza’s' }] },
  drinken: { naam: 'Drinken', vraag: 'Wat drinken jullie?', keuzes: [
    { id: 'water', naam: 'Kraanwater met fruit', sfeer: 1 },
    { id: 'sap', naam: 'Pakjes sap', sfeer: 2, prijs: 36, n: 24, wat: 'pakjes sap' },
    { id: 'smoothie', naam: 'Smoothies', sfeer: 3, prijs: 72, n: 24, wat: 'smoothies' }] },
  versiering: { naam: 'Versiering', vraag: 'Hoe versier je de zaal?', keuzes: [
    { id: 'papier', naam: 'Slingers van oud papier', sfeer: 1 },
    { id: 'ballonnen', naam: 'Ballonnen', sfeer: 2, prijs: 36, n: 12, wat: 'zakjes ballonnen' },
    { id: 'lampen', naam: 'Discolampen', sfeer: 3, prijs: 76, huur: true, wat: 'discolampen' }] },
  muziek: { naam: 'Muziek', vraag: 'Waar komt de muziek vandaan?', keuzes: [
    { id: 'lijst', naam: 'Afspeellijst op het digibord', sfeer: 1 },
    { id: 'box', naam: 'Grote muziekbox', sfeer: 2, prijs: 48, huur: true, wat: 'een muziekbox' },
    { id: 'dj', naam: 'Een dj', sfeer: 3, prijs: 96, huur: true, wat: 'een dj', reis: true }] },
  activiteit: { naam: 'Activiteit', vraag: 'Wat gaan jullie doen?', keuzes: [
    { id: 'quiz', naam: 'Zelfgemaakte quiz', sfeer: 1 },
    { id: 'karaoke', naam: 'Karaoke', sfeer: 2, prijs: 46, huur: true, wat: 'een karaokeset' },
    { id: 'foto', naam: 'Fotohoek', sfeer: 3, prijs: 90, huur: true, wat: 'een fotohoek' }] },
};
/* Uitleg bij het soort aanbieding dat het goedkoopst was. */
const TIPS = {
  stuk: 'Een gewone prijs zonder actie kan het goedkoopst zijn.',
  pak: 'Reken bij een pak uit hoeveel pakken je nodig hebt.',
  drie: 'Bij 3 halen, 2 betalen is één op de drie gratis.',
  half: 'Bij tweede halve prijs krijg je op twee stuks samen 25% korting.',
  korting: 'Kijk bij korting altijd naar wat je echt betaalt.',
  bezorg: 'Tel de bezorgkosten altijd mee.',
  uur: 'Reken een prijs per uur om naar de hele tijd.',
  vast: 'Bij een vaste prijs weet je meteen wat je betaalt.',
};
/* Onverwachte gebeurtenissen: twee per spel. g = geld, s = sfeer. als = alleen na deze keuze. */
const GEBEURTENISSEN = [
  { nr: 1, titel: 'Een notenallergie', tekst: 'Een klasgenoot is allergisch voor noten. Wat doe je?', keuzes: [
    { k: 'Iets lekkers zonder noten kopen', u: 'Iedereen kan meeëten.', g: -5, s: 1 },
    { k: 'Alle etiketten controleren', u: 'Je weet nu precies wat wel en niet kan.', g: 0, s: 0 }],
    zit: 'Op een etiket moet staan of er noten in zitten. Zo kun je veilig kiezen.' },
  { nr: 2, titel: 'De bakker wil sponsor zijn', tekst: 'Bakkerij De Krokante Korst geeft € 15 als de naam op jullie poster komt.', keuzes: [
    { k: 'Ja, zet de naam erop', u: 'Je hebt meer geld voor het feest.', g: 15, s: 0 },
    { k: 'Nee, geen reclame op ons feest', u: 'De klas maakt zelf een mooie poster.', g: 0, s: 1 }],
    zit: 'Dit heet sponsoring. Een bedrijf geeft geld en krijgt er reclame voor terug.' },
  { nr: 3, titel: 'Een actie met een klok', tekst: 'Glowsticks voor € 10. De actie stopt over 5 minuten!', keuzes: [
    { k: 'Meteen kopen', u: 'Leuk, maar bij een andere winkel kostten ze € 6.', g: -10, s: 1 },
    { k: 'Eerst ergens anders kijken', u: 'Je vindt dezelfde glowsticks voor € 6.', g: -6, s: 1 }],
    zit: 'Een klok geeft je haast. Wie rustig vergelijkt, is vaak goedkoper uit.' },
  { nr: 4, titel: 'De box doet het niet', tekst: 'Je haalt de muziekbox op, maar er komt geen geluid uit.', als: 'box', keuzes: [
    { k: 'Terugbrengen naar de verhuurder', u: 'Je krijgt meteen een andere box.', g: 0, s: 0 },
    { k: 'Zelf een nieuwe kabel kopen', u: 'De box doet het, maar jij hebt de kabel betaald.', g: -8, s: 0 }],
    zit: 'Wat je huurt, moet gewoon werken. De verhuurder moet het oplossen.' },
  { nr: 5, titel: 'Bekers voor het feest', tekst: 'Er zijn nog bekers nodig.', keuzes: [
    { k: 'Stevige bekers lenen van de kantine', u: 'Na het feest was je ze af. Er is geen afval.', g: 0, s: 0 },
    { k: 'Gekleurde wegwerpbekers kopen', u: 'Ze zien er vrolijk uit, maar je hebt veel afval.', g: -5, s: 1 }],
    zit: 'Lenen en vaker gebruiken is duurzaam: je hoeft minder te kopen en weg te gooien.' },
  { nr: 6, titel: 'Hulp van klas 1', tekst: 'Zes leerlingen uit klas 1 willen helpen met opruimen.', keuzes: [
    { k: 'Ze iets lekkers geven', u: 'Ze helpen graag en het is extra gezellig.', g: -6, s: 1 },
    { k: 'Ze bedanken en zelf opruimen', u: 'Samen is de klas snel klaar.', g: 0, s: 0 }],
    zit: 'Hulp kan geld kosten, maar je krijgt er ook iets voor terug: tijd en gezelligheid.' },
  { nr: 7, titel: 'De school heeft nog spullen', tekst: 'In het magazijn staan lampjes van een oud feest. Je mag ze gebruiken.', keuzes: [
    { k: 'Lampjes gebruiken', u: 'De zaal ziet er meteen gezelliger uit.', g: 0, s: 1 },
    { k: 'Lampjes verkopen aan klas 3', u: 'Van de school mag het. Je krijgt er € 8 voor.', g: 8, s: 0 }],
    zit: 'Iets dat je al hebt, is ook geld waard. Je kunt het gebruiken of verkopen.' },
  { nr: 8, titel: 'Loten verkopen', tekst: 'Een ouder geeft een spel. Je mag er iets mee doen voor het feest.', keuzes: [
    { k: 'Een loterij houden voor de docenten', u: 'De docenten kopen loten voor € 12.', g: 12, s: 0 },
    { k: 'Het spel op het feest gebruiken', u: 'Er wordt de hele middag mee gespeeld.', g: 0, s: 1 }],
    zit: 'Je kunt meer geld ophalen of iets direct gebruiken. Dat is een keuze tussen inkomsten en plezier.' },
  { nr: 9, titel: 'De bon is kwijt', tekst: 'Je kocht € 9 te veel aan spullen. Terugbrengen kan alleen met bon.', keuzes: [
    { k: 'De bon zoeken', u: 'Hij zat in de tas. Je krijgt € 9 terug.', g: 9, s: 0 },
    { k: 'De spullen op het feest gebruiken', u: 'Er is van alles genoeg.', g: 0, s: 1 }],
    zit: 'Bewaar altijd je bon. Daarmee bewijs je waar en wanneer je iets kocht. Of je mag ruilen zonder reden, bepaalt een winkel zelf.' },
  { nr: 10, titel: 'De dj wil eten', tekst: 'De dj vraagt of er ook eten is.', als: 'dj', keuzes: [
    { k: 'Een bord eten geven', u: 'De dj draait vrolijk door.', g: -5, s: 1 },
    { k: 'In de afspraak kijken', u: 'Daar staat dat de dj zelf eten meeneemt.', g: 0, s: 0 }],
    zit: 'Zet vooraf op papier wat je afspreekt. Dat heet een contract.' },
];
/* Twee sommen per spel. r = de berekening, voor de controle. */
const SOMMEN = [
  { nr: 1, v: 'Het budget is € 250. Er is € 85 uitgegeven. Hoeveel is er over?', a: 165, e: '€', r: '250-85', u: '€ 250 − € 85 = € 165' },
  { nr: 2, v: 'Het budget is € 250 voor 24 leerlingen en 1 docent. Hoeveel is dat per persoon?', a: 10, e: '€', r: '250/25', u: 'Samen 25 personen. € 250 : 25 = € 10' },
  { nr: 3, v: 'Slingers van € 16 zijn nu 25% goedkoper. Hoeveel betaal je?', a: 12, e: '€', r: '16-16*0.25', u: '25% van € 16 = € 4. Je betaalt € 16 − € 4 = € 12' },
  { nr: 4, v: 'Een zak chips kost € 1,50. Bij 3 halen, 2 betalen neem je er 6. Hoeveel betaal je?', a: 6, e: '€', r: '4*1.5', u: 'Je betaalt er 4. 4 × € 1,50 = € 6' },
  { nr: 5, v: 'In een pak zitten 10 bekers. Je hebt er 24 nodig. Hoeveel pakken koop je?', a: 3, e: 'pakken', r: 'Math.ceil(24/10)', u: '24 : 10 = 2,4. Met 2 pakken heb je te weinig, dus je koopt 3 pakken' },
  { nr: 6, v: 'Een muziekbox kost € 11 per uur. Je huurt hem 3 uur. Hoeveel betaal je?', a: 33, e: '€', r: '3*11', u: '3 × € 11 = € 33' },
  { nr: 7, v: 'Taart kost € 18 en bezorgen kost € 4. Bij de bakker haal je dezelfde taart voor € 20. Hoeveel goedkoper is de bakker?', a: 2, e: '€', r: '18+4-20', u: 'Bezorgd: € 18 + € 4 = € 22. De bakker is € 22 − € 20 = € 2 goedkoper' },
  { nr: 8, v: 'Een pak met 8 broodjes kost € 4. Hoeveel kost één broodje?', a: 0.5, e: '€', r: '4/8', u: '€ 4 : 8 = € 0,50' },
  { nr: 9, v: 'Op een flesje zit € 0,15 statiegeld. Je levert 20 flesjes in. Hoeveel krijg je terug?', a: 3, e: '€', r: '20*0.15', u: '20 × € 0,15 = € 3' },
  { nr: 10, v: 'Je wilde € 40 uitgeven aan eten. Het werd € 46. Hoeveel euro is dat te veel?', a: 6, e: '€', r: '46-40', u: '€ 46 − € 40 = € 6' },
  { nr: 11, v: 'Spelletjes kosten € 10 per stuk. Het tweede is voor de halve prijs. Hoeveel kosten er twee?', a: 15, e: '€', r: '10+5', u: '€ 10 + € 5 = € 15' },
  { nr: 12, v: 'Van het budget van € 250 gaat 30% naar eten. Hoeveel euro is dat?', a: 75, e: '€', r: '250*0.3', u: '30% van € 250 = € 75' },
];
