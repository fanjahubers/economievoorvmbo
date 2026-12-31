/* Mijn festival: alle keuzes, gebeurtenissen en teksten. Alle bedragen en gevolgen zijn verzonnen spelbedragen in euro's.
   g = geld, b = buurt, p = park, v = deel meer of minder bezoekers. Bedragen gelden voor festival 1 en groeien mee (SCHAAL in regels.js). */
const SOORTEN = {
  muziek: { titel: 'Muziekfestival', let: 'Een grote artiest trekt extra veel mensen, maar de muziek is hard.', ster: 1.12, buurt: -2, park: 0, drank: 1, nat: 1 },
  eten: { titel: 'Foodfestival', let: 'Je verdient veel aan eten en drinken, maar er is meer afval.', ster: 0.95, buurt: 1, park: -3, drank: 1.5, nat: 1 },
  dans: { titel: 'Dansfestival', let: 'Met goedkope kaartjes komt iedereen. Dure kaartjes verkopen slecht.', ster: 1, buurt: 0, park: 0, drank: 1.1, nat: 1, prijs: 1.5 },
  game: { titel: 'Gamefestival', let: 'Bijna alles is binnen, dus regen is minder erg. Je verkoopt wel minder drinken.', ster: 1, buurt: 2, park: 0, drank: 0.7, nat: 0.4 },
};
/* Het programma en de keuzes voor buurt en park. gt: alleen bij gt. */
const KEUZES = {
  artiest: { naam: 'Wie treedt er op?', o: { lokaal: { k: 'Band uit de buurt', g: -900, trek: 400, b: 2 }, bekend: { k: 'Bekende artiest', g: -2200, trek: 560 }, ster: { k: 'Grote ster', g: -4200, trek: 740, b: -3 } } },
  prijs: { naam: 'Wat kost een kaartje?', o: { laag: { k: '€ 10', e: 10 }, midden: { k: '€ 15', e: 15 }, hoog: { k: '€ 20', e: 20 } } },
  regen: { naam: 'Wat doe je tegen regen?', o: { niets: { k: 'Niets', g: 0, t: 'Gokken op droog weer' }, zeker: { k: 'Verzekeren', g: -400, t: 'Bij regen krijg je geld' }, tent: { k: 'Tenten huren', g: -900, t: 'Iedereen blijft droog' } } },
  beker: { naam: 'Welke bekers?', o: { weg: { k: 'Wegwerp', g: -100, p: -8 }, stat: { k: 'Met statiegeld', g: -500, p: 6 } } },
  vervoer: { naam: 'Hoe komen mensen er?', o: { auto: { k: 'Groot parkeerveld', g: 300, b: -7, p: -5 }, fiets: { k: 'Fiets met korting', g: -250, b: 2, p: 3 }, bus: { k: 'Gratis bus', g: -750, b: 7, p: 4 } } },
  geluid: { naam: 'Tot hoe laat is er muziek?', o: { laat: { k: 'Twaalf uur', b: -10, v: 0.08 }, elf: { k: 'Elf uur', b: 1 }, tien: { k: 'Tien uur', b: 7, v: -0.08 } } },
  afval: { gt: 1, naam: 'Wat doe je met afval?', o: { weinig: { k: 'Een paar bakken', g: -100, p: -6 }, scheiden: { k: 'Overal afval scheiden', g: -500, p: 5 } } },
  stroom: { gt: 1, naam: 'Waar komt de stroom vandaan?', o: { diesel: { k: 'Dieselgenerator', g: -200, b: -2, p: -6 }, groen: { k: 'Accu’s en zon', g: -550, p: 5 } } },
};
/* wanneer: 'voor' = in de weken ervoor, 'dag' = op het festival zelf. */
const GEBEURTENISSEN = [
  { pech: 1, wanneer: 'voor', beeld: 'microfoon', ballon: 'Mijn stem is weg…', wie: 1, titel: 'De artiest is ziek', tekst: 'Een week voor het festival zegt je artiest af. Wat doe je?', keuzes: [
    { k: 'Snel iemand anders zoeken', u: 'Vervanging op het laatste moment is duur, maar iedereen komt.', g: -1000 },
    { k: 'Doorgaan zonder artiest', u: 'Een deel van de bezoekers krijgt geld terug en blijft thuis.', v: -0.15 }],
    zit: 'Een artiest kan altijd ziek worden. Daarom houdt een organisator geld achter de hand.' },
  { pech: 1, wanneer: 'voor', beeld: 'hek', ballon: 'Dit wordt duurder.', wie: 3, titel: 'De beveiliging is duurder', tekst: 'Het bedrijf dat de ingang bewaakt, vraagt meer geld dan vorig jaar.', keuzes: [
    { k: 'Betalen', u: 'Het is duurder, maar iedereen is veilig en de rij gaat snel.', g: -800 },
    { k: 'Minder kaartjes verkopen', u: 'Met minder mensen heb je minder beveiliging nodig. Je verdient ook minder.', g: -200, v: -0.1 }],
    zit: 'Lonen en prijzen stijgen vaak. Reken in je begroting dus nooit precies met de prijs van vorig jaar.' },
  { pech: 1, wanneer: 'voor', beeld: 'brief', ballon: 'Alweer dat lawaai!', wie: 2, titel: 'De buurt maakt bezwaar', tekst: 'Buren sturen een brief naar de gemeente. Ze zijn bang voor drukte en lawaai.', keuzes: [
    { k: 'Een schutting tegen het geluid plaatsen', u: 'De buren horen minder en zijn blij dat je luistert.', g: -850, b: 5 },
    { k: 'Alleen een brief terugsturen', u: 'De buren voelen zich niet gehoord.', b: -8 }],
    zit: 'Lawaai is een nadeel voor mensen die er niets voor krijgen. Dat zie je niet terug in de prijs van een kaartje.' },
  { pech: 1, wanneer: 'voor', beeld: 'laptop', ballon: 'De site doet niks!', wie: 0, titel: 'De kaartverkoop ligt plat', tekst: 'De website met kaartjes werkt niet, net nu iedereen wil kopen.', keuzes: [
    { k: 'Een expert laten komen', u: 'Dezelfde dag werkt alles weer.', g: -700 },
    { k: 'Zelf proberen', u: 'Het duurt drie dagen. Een deel van de mensen koopt toch geen kaartje.', g: -100, v: -0.1 }],
    zit: 'Zonder verkoop komt er geen geld binnen. Een snelle oplossing kost geld, maar wachten vaak ook.' },
  { wanneer: 'voor', beeld: 'cheque', ballon: 'Wij doen mee!', wie: 1, titel: 'Een sponsor', tekst: 'Een bedrijf uit de buurt wil je festival sponsoren.', keuzes: [
    { k: 'Het geld achter de hand houden', u: 'Fijn, want je weet nooit wat er nog komt.', g: 900 },
    { k: 'Er gratis water van uitdelen', u: 'Bezoekers en buren vinden het geweldig. Je hebt minder flesjes in het park.', g: 200, b: 5, p: 4 }],
    zit: 'Een sponsor geeft geld en krijgt daar reclame voor terug.' },
  { wanneer: 'voor', beeld: 'zonpaneel', ballon: 'Goed bezig!', wie: 3, titel: 'Subsidie van de gemeente', tekst: 'De gemeente geeft geld aan festivals die beter zijn voor het milieu.', keuzes: [
    { k: 'Er bomen van planten', u: 'Het park wordt mooier dan het was.', g: 200, p: 8 },
    { k: 'Er je schone spullen mee betalen', u: 'Je houdt geld over dat je anders kwijt was.', g: 800, p: 1 }],
    zit: 'Met subsidie maakt de overheid iets goedkoper wat goed is voor iedereen.' },
  { wanneer: 'voor', beeld: 'telefoon', ballon: 'Kijk, dat ben jij!', wie: 0, titel: 'Je filmpje gaat rond', tekst: 'Een filmpje over je festival wordt overal gedeeld.', keuzes: [
    { k: 'Extra kaartjes verkopen', u: 'Er komen meer mensen. Dat merkt de buurt ook.', v: 0.12, b: -3 },
    { k: 'Spullen met je logo verkopen', u: 'Je verdient er wat aan, zonder extra drukte.', g: 700 }],
    zit: 'Als meer mensen iets willen, stijgt de vraag. Dan kun je meer verkopen of een hogere prijs vragen.' },
  { pech: 1, wanneer: 'dag', beeld: 'stekker', ballon: 'Alles is donker!', wie: 0, titel: 'De stroom valt uit', tekst: 'Midden in het optreden stopt de muziek. Het podium is donker.', keuzes: [
    { k: 'Meteen een andere installatie huren', u: 'Na een half uur gaat het feest verder.', g: -1100 },
    { k: 'Wachten op de monteur', u: 'Het duurt twee uur. Veel mensen gaan naar huis en kopen niets meer.', g: -700, b: 2 }],
    zit: 'Wie geld achter de hand heeft, kan kiezen voor de snelste oplossing.' },
  { pech: 1, wanneer: 'dag', beeld: 'afvalberg', ballon: 'Wat een troep!', wie: 2, titel: 'Een berg afval', tekst: 'Er ligt veel meer afval in het park dan je had verwacht.', keuzes: [
    { k: 'Een schoonmaakbedrijf bellen', u: 'De volgende ochtend is het park weer schoon.', g: -900, p: 4 },
    { k: 'Vrijwilligers laten opruimen', u: 'Ze doen hun best, maar er blijft veel liggen.', g: -150, p: -9 }],
    zit: 'Afval opruimen kost geld. Betaalt de organisator het niet, dan betaalt de gemeente het, dus iedereen.' },
  { pech: 1, wanneer: 'dag', beeld: 'kraan', ballon: 'Mijn schoenen!', wie: 1, titel: 'Een lek in de waterleiding', tekst: 'Een hoek van het park staat onder water. Het gras wordt modder.', keuzes: [
    { k: 'Rijplaten huren en laten repareren', u: 'Iedereen kan weer lopen en het gras blijft heel.', g: -1000 },
    { k: 'De hoek afzetten', u: 'Goedkoop, maar het gras is daarna kapot.', g: -250, p: -8 }],
    zit: 'Schade aan het park is ook een kostenpost. Alleen betaal jij die niet altijd zelf.' },
  { pech: 1, wanneer: 'dag', beeld: 'trein', ballon: 'Hoe kom ik thuis?', wie: 0, titel: 'Er rijden geen treinen', tekst: 'Na afloop staan honderden bezoekers bij het station. Er rijdt niets meer.', keuzes: [
    { k: 'Bussen regelen', u: 'Iedereen komt veilig thuis en de straat is snel leeg.', g: -900, b: 3 },
    { k: 'Mensen zelf laten bellen', u: 'Er komen veel auto’s de wijk in. De buren slapen slecht.', b: -9 }],
    zit: 'Niet alles ligt aan jou. Toch moet je als organisator een oplossing kunnen betalen.' },
  { wanneer: 'dag', beeld: 'zonnig', ballon: 'Wat een weer!', wie: 1, titel: 'Een prachtige avond', tekst: 'De avond is droog en warm. Niemand wil naar huis.', keuzes: [
    { k: 'Extra ijs en drinken verkopen', u: 'De rijen zijn lang en je verkoopt alles.', g: 900, p: -2 },
    { k: 'De buren uitnodigen', u: 'De hele straat danst mee.', g: 200, b: 8 }],
    zit: 'Een meevaller komt net zo onverwacht als pech. Bewaar je hem, dan heb je er later iets aan.' },
  { wanneer: 'dag', beeld: 'hesje', ballon: 'Wij helpen mee!', wie: 3, titel: 'Een school komt helpen', tekst: 'Een klas doet een project over afval en komt je helpen.', keuzes: [
    { k: 'Het hele park laten opruimen', u: 'Het park is schoner dan ervoor.', p: 8 },
    { k: 'Statiegeldbekers laten ophalen', u: 'Bekers die niemand terugbracht, leveren nu geld op.', g: 600, p: 3 }],
    zit: 'Statiegeld werkt: wat geld waard is, laten mensen minder snel liggen.' },
  { wanneer: 'dag', beeld: 'foodtruck', ballon: 'Alles is op!', wie: 1, titel: 'De kramen verkopen alles', tekst: 'De eetkramen hebben een topdag en betalen je extra huur.', keuzes: [
    { k: 'Het geld achter de hand houden', u: 'Je buffer voor het volgende festival groeit.', g: 800 },
    { k: 'Een bankje voor het park kopen', u: 'De buurt heeft er het hele jaar plezier van.', g: 200, b: 4, p: 4 }],
    zit: 'Van een meevaller kun je sparen of iets kopen. Allebei mag, als je maar bewust kiest.' },
];
/* De dobbelsteen, alleen bij gt, bij elk festival. */
const DOBBEL = [null,
  { t: 'Een tent waait om. Je huurt een nieuwe.', g: -400 }, { t: 'De wc’s zijn te vol. Je laat ze legen.', g: -300 },
  { t: 'Er gebeurt niets.' }, { t: 'Er gebeurt niets.' },
  { t: 'De eetkramen betalen wat extra.', g: 350 }, { t: 'Een buurman deelt koffie uit. De buurt is trots.', b: 3 }];
