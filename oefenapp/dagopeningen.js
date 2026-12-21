// Lesopeningen: één per schooldag. De site toont automatisch die van vandaag.
// Op een dag zonder lesopening (weekend, vakantie) toont de site de eerstvolgende.
// lesdia (mag weg) = passende lesdia op onderwijsontwikkelaar.nl/lesdias/ met id (het stuk achter #) en titel.
// Nieuwe toevoegen: kopieer een blok, pas de datum (JJJJ-MM-DD) en de tekst aan.
const DAGOPENINGEN = [
  {
    datum: '2026-12-15', lesdia: { id: 'blackfriday', titel: 'Black Friday: echt een koopje?' }, onderwerp: 'Kortingen', titel: 'Welke actie is goedkoper?',
    vraag: 'Je wilt twee hoodies van € 40. Winkel A geeft 25% korting op alles. Winkel B heeft "2e halve prijs". Waar ben je goedkoper uit?',
    opties: ['Winkel A', 'Winkel B', 'Het maakt niet uit', 'Dat kun je niet uitrekenen'],
    antwoord: 'Het maakt niet uit: je betaalt allebei € 60.',
    uitleg: 'Winkel A: € 80 − 25% (€ 20) = € 60. Winkel B: € 40 + € 20 = € 60. Maar koop je maar één hoodie, dan is A goedkoper: bij B krijg je dan geen korting.',
    praat: 'Waarom kiezen winkels zo vaak voor "2e halve prijs"?'
  },
  {
    datum: '2026-12-16', onderwerp: 'Rekenen', titel: 'Oliebollen per zak',
    vraag: 'Een losse oliebol kost € 1,40. Een zak met 10 oliebollen kost € 12,50. Hoeveel bespaar je met de zak?',
    opties: ['€ 0,15', '€ 1,40', '€ 1,50', '€ 2,50'],
    antwoord: '€ 1,50',
    uitleg: '10 losse oliebollen kosten 10 × € 1,40 = € 14,00. De zak kost € 12,50. Je bespaart € 1,50, dat is 15 cent per oliebol.',
    praat: 'Is de grote zak altijd de slimste keuze? Wanneer niet?'
  },
  {
    datum: '2026-12-17', onderwerp: 'Kiezen', titel: 'Echte boom of nepboom?',
    vraag: 'Een nepboom kost eenmalig € 110. Een echte kerstboom kost dit jaar € 35, maar wordt elk jaar € 2 duurder. Na hoeveel kerstfeesten heb je met de nepboom in totaal minder uitgegeven?',
    opties: ['Na 3 kerstfeesten', 'Na 4 kerstfeesten', 'Na 5 kerstfeesten', 'Nooit, een echte boom blijft goedkoper'],
    antwoord: 'Na 3 kerstfeesten.',
    uitleg: 'Tel de echte bomen bij elkaar op: € 35 + € 37 + € 39 = € 111. Dat is na 3 kerstfeesten al meer dan € 110. Wie alleen € 110 ÷ € 35 = 3,1 rekent, denkt dat je een vierde jaar nodig hebt. Maar omdat de echte boom elk jaar duurder wordt, ben je al na 3 jaar goedkoper uit met de nepboom.',
    praat: 'De nepboom is na 3 jaar goedkoper, maar is hij ook beter voor het milieu? Hoe lang moet een nepboom volgens jou meegaan voordat hij echt de betere keuze is? Waar let je nog meer op dan de prijs?'
  },
  {
    datum: '2026-12-18', lesdia: { id: 'tiktokboete', titel: 'Recordboete voor TikTok' }, onderwerp: 'Verdienmodel', titel: 'Recordboete voor TikTok',
    vraag: 'TikTok krijgt een boete van € 1,91 miljard van de Europese Unie, omdat de app te verslavend zou zijn. TikTok heeft 189 miljoen gebruikers in de EU. Hoeveel boete is dat ongeveer per gebruiker?',
    opties: ['€ 0,10', '€ 1', '€ 10', '€ 100'],
    antwoord: 'Ongeveer € 10 per gebruiker.',
    uitleg: '€ 1,91 miljard is € 1.910 miljoen. € 1.910 miljoen ÷ 189 miljoen gebruikers ≈ € 10,11. TikTok is gratis, maar verdient vooral aan reclame: hoe langer je kijkt, hoe meer advertenties je ziet. Dat heet een verdienmodel. Je betaalt dus niet met geld, maar met je tijd en aandacht. TikTok is het niet eens met de boete en stapt naar de rechter.',
    praat: 'Stelling: TikTok moet eindeloos scrollen uitzetten voor iedereen onder de 18. Eens of oneens? Wat betekent dat voor de omzet van TikTok, voor adverteerders en voor makers die er geld verdienen?',
    bron: { naam: 'NOS', url: 'https://nos.nl/artikel/2644330-eu-boete-van-1-9-miljard-euro-voor-tiktok-vanwege-verslavende-app-grootste-bedrag-ooit' }
  },
  {
    // Vakantieslide: geldt van datum t/m tot. Kan bij elke vakantie opnieuw gebruikt worden.
    datum: '2026-12-19', tot: '2027-01-03', vakantie: true, onderwerp: 'Kerstvakantie', titel: 'Fijne kerstvakantie!',
    vraag: 'Twee weken vrij. Geniet ervan en rust lekker uit. Tot in het nieuwe jaar!',
    afbeelding: 'vakantie-kerst.svg'
  },
  {
    datum: '2027-01-04', onderwerp: 'Budget', titel: 'Goede voornemens',
    vraag: 'Je stopt met je snack van € 2,50 op elke schooldag (5 per week). Je spaart dat geld voor een koptelefoon van € 120. Na hoeveel schoolweken kun je hem kopen?',
    opties: ['8 weken', '9 weken', '10 weken', '48 weken'],
    antwoord: '10 weken',
    uitleg: 'Per week bespaar je 5 × € 2,50 = € 12,50. € 120 ÷ € 12,50 = 9,6. Na 9 weken heb je € 112,50: net te weinig. Na 10 weken heb je € 125 en kun je hem kopen.',
    praat: 'Waarom houden veel mensen hun goede voornemens niet vol? Wat helpt wel?'
  },
  {
    datum: '2027-01-05', onderwerp: 'Budget', titel: 'Per maand of per jaar?',
    vraag: 'Een streamingdienst kost € 13,99 per maand. Een jaarabonnement kost € 139 in één keer. Hoeveel bespaar je met het jaarabonnement?',
    opties: ['€ 0,99', '€ 25,00', '€ 28,88', '€ 139,00'],
    antwoord: '€ 28,88',
    uitleg: '12 × € 13,99 = € 167,88 per jaar. Min € 139 is € 28,88 voordeel. Maar alleen als je het hele jaar blijft kijken: stop je na 9 maanden, dan was per maand goedkoper (9 × € 13,99 = € 125,91).',
    praat: 'Waarom willen bedrijven zo graag dat je een jaarabonnement neemt?'
  },
  {
    datum: '2027-01-06', lesdia: { id: 'chocoladeletter', titel: 'Chocoladeletters: prijs per 100 gram' }, onderwerp: 'Prijs per kilo', titel: 'Is de actie echt voordelig?',
    vraag: 'Een grote zak chips van 225 gram kost € 1,89. De actie: 2 zakken van 150 gram voor € 2,50. Wat is goedkoper per 100 gram?',
    opties: ['De grote zak', 'De actie', 'Ze zijn precies even duur'],
    antwoord: 'De actie, maar het scheelt maar 1 cent per 100 gram.',
    uitleg: 'Grote zak: € 1,89 ÷ 2,25 = € 0,84 per 100 gram. Actie: € 2,50 ÷ 3 = ongeveer € 0,83 per 100 gram. Het verschil is heel klein, en je koopt wel 75 gram meer dan je misschien wilde.',
    praat: 'Waarom zetten winkels de actie op het grote bord en de prijs per kilo heel klein op het kaartje?'
  },
  {
    datum: '2027-01-07', lesdia: { id: 'jeugdloon', titel: 'Bijbaan? Meer loon vanaf 1 januari' }, onderwerp: 'Werk en loon', titel: 'Werken op zondag',
    vraag: 'Stel: je verdient € 7,50 per uur. Op zondag krijg je 50% toeslag. Je werkt zaterdag 6 uur en zondag 4 uur. Hoeveel verdien je dat weekend?',
    opties: ['€ 75,00', '€ 82,50', '€ 90,00', '€ 112,50'],
    antwoord: '€ 90,00',
    uitleg: 'Zaterdag: 6 × € 7,50 = € 45. Op zondag is je uurloon € 7,50 + 50% = € 11,25. Zondag: 4 × € 11,25 = € 45. Samen € 90. Je verdient op zondag in 4 uur evenveel als op zaterdag in 6 uur.',
    praat: 'Waarom betalen werkgevers extra voor werken op zondag?'
  },
  {
    datum: '2027-01-08', lesdia: { id: 'stapelkorting', titel: 'Korting op korting: 20% + 10% is geen 30%' }, onderwerp: 'Procenten', titel: 'Duurder en weer goedkoper',
    vraag: 'Een hoodie van € 50 wordt 10% duurder. Later gaat er in de uitverkoop 10% vanaf. Wat kost de hoodie dan?',
    opties: ['€ 45,00', '€ 49,50', '€ 50,00', '€ 50,50'],
    antwoord: '€ 49,50',
    uitleg: 'Eerst 10% erbij: € 50 + € 5 = € 55. Dan 10% eraf, maar nu van € 55: dat is € 5,50. € 55 − € 5,50 = € 49,50. De korting wordt over een hoger bedrag berekend, daarom kom je niet terug op € 50.',
    praat: 'Hoe kun je in de uitverkoop zien of een korting echt een korting is?'
  },
  {
    datum: '2027-01-11', lesdia: { id: 'pof', titel: 'Sinterklaas op de pof?' }, onderwerp: 'Lenen', titel: 'Een gratis telefoon?',
    vraag: 'Keuze 1: een abonnement met "gratis" telefoon voor € 45 per maand, 24 maanden. Keuze 2: dezelfde telefoon los kopen voor € 600 en een sim-only abonnement van € 15 per maand. Wat is goedkoper over 2 jaar?',
    opties: ['Keuze 1', 'Keuze 2', 'Ze zijn even duur'],
    antwoord: 'Keuze 2, die is € 120 goedkoper.',
    uitleg: 'Keuze 1: 24 × € 45 = € 1.080. Keuze 2: € 600 + 24 × € 15 = € 600 + € 360 = € 960. De "gratis" telefoon betaal je dus gewoon, verstopt in het maandbedrag, en nog extra ook.',
    praat: 'Waarom kiezen veel mensen toch voor keuze 1?'
  },
  {
    datum: '2027-01-12', lesdia: { id: 'btw', titel: 'Hoeveel btw zit er in je kerstboom?' }, onderwerp: 'Btw', titel: 'Hoeveel btw zit erin?',
    vraag: 'Een game kost € 60,50, inclusief 21% btw. Hoeveel daarvan is btw?',
    opties: ['€ 6,05', '€ 10,50', '€ 12,71', '€ 21'],
    antwoord: '€ 10,50',
    uitleg: 'De prijs zonder btw is 100%, met btw 121%. € 60,50 ÷ 121 × 100 = € 50. De btw is € 60,50 − € 50 = € 10,50. Let op: 21% van € 60,50 is fout!',
    praat: 'Wie krijgt dat btw-geld, en wat wordt ermee betaald?'
  },
  {
    datum: '2027-01-13', lesdia: { id: 'amer', titel: 'Eén centrale weg: wordt stroom duurder?' }, onderwerp: 'Vraag en aanbod', titel: 'Uitverkocht in 5 minuten',
    vraag: 'Een festivalkaartje kost € 80. Binnen 5 minuten is alles uitverkocht. Daarna worden kaartjes doorverkocht voor € 250. Wat zegt dat over de prijs van € 80?',
    opties: ['De prijs was te hoog', 'Veel mensen wilden meer betalen dan € 80', 'De prijs was precies goed', 'Het zegt niets over de prijs'],
    antwoord: 'Veel mensen wilden meer betalen dan € 80.',
    uitleg: 'Bij € 80 is de vraag veel groter dan het aanbod. Daarom zijn ze zo snel op en willen mensen er later € 250 voor geven. De organisator kiest soms bewust een lagere prijs, zodat ook echte fans met weinig geld kunnen komen.',
    praat: 'Zou de organisator meteen € 250 moeten vragen? Wie wint en wie verliest er dan?'
  },
  {
    datum: '2027-01-14', lesdia: { id: 'tiktokboete', titel: 'Recordboete voor TikTok' }, onderwerp: 'Verdienmodel', titel: 'Rijk worden met een gratis game',
    vraag: 'Een gratis game heeft 2 miljoen spelers. 3% van hen koopt elke maand voor gemiddeld € 10 aan skins. Hoeveel verdient de maker per maand aan skins?',
    opties: ['€ 60.000', '€ 600.000', '€ 6 miljoen', '€ 20 miljoen'],
    antwoord: '€ 600.000',
    uitleg: '3% van 2.000.000 is 60.000 spelers. 60.000 × € 10 = € 600.000 per maand. 97% speelt dus gratis: een kleine groep betalers houdt de game in de lucht.',
    praat: 'Hoe proberen games jou over te halen om toch iets te kopen?'
  },
  {
    datum: '2027-01-15', onderwerp: 'Wisselkoers', titel: 'Shoppen in New York',
    vraag: 'Stel: voor € 1 krijg je $ 1,10. In New York kost een sweater $ 66. Hoeveel euro is dat?',
    opties: ['€ 55,00', '€ 60,00', '€ 66,00', '€ 72,60'],
    antwoord: '€ 60,00',
    uitleg: 'Je hebt dollars en wilt euro\'s, dus deel je: $ 66 ÷ 1,10 = € 60. Wie keer 1,10 doet, komt op € 72,60. Dat is fout. Controle: € 60 × 1,10 = $ 66.',
    praat: 'Is het voor jou als toerist fijn als de euro meer dollars waard wordt? En voor een Amerikaan die naar Nederland komt?'
  },
  {
    datum: '2027-01-18', onderwerp: 'Overheid', titel: 'Statiegeld vergeten',
    vraag: 'Een blikje kost € 0,85 plus € 0,15 statiegeld. Jij levert maar 1 van elke 3 blikjes in. Wat kost een blikje jou dan gemiddeld?',
    opties: ['€ 0,85', '€ 0,90', '€ 0,95', '€ 1,00'],
    antwoord: '€ 0,95',
    uitleg: 'Je betaalt elke keer € 1,00. Per 3 blikjes krijg je maar één keer € 0,15 terug, dus gemiddeld € 0,05 per blikje. € 1,00 − € 0,05 = € 0,95.',
    praat: 'Wie krijgt het statiegeld van alle blikjes die niet worden ingeleverd?'
  },
  {
    datum: '2027-01-19', lesdia: { id: 'rente', titel: 'Enkelvoudig of samengesteld?' }, onderwerp: 'Lenen', titel: 'Per maand of per jaar?',
    vraag: 'Je leent € 200 en betaalt na een jaar terug. App A rekent 1% rente per maand. Bank B rekent 10% rente per jaar. Wat is goedkoper?',
    opties: ['App A', 'Bank B', 'Ze zijn even duur'],
    antwoord: 'Bank B.',
    uitleg: 'Bank B: 10% van € 200 = € 20. App A: 1% van € 200 = € 2 per maand, en 12 maanden is € 24 (en zelfs iets meer als er rente op rente bijkomt). 1% klinkt laag, maar het is per maand.',
    praat: 'Waarom noemen sommige bedrijven de rente per maand en niet per jaar?'
  },
  {
    datum: '2027-01-20', onderwerp: 'Sparen', titel: 'Sparen voor een scooter',
    vraag: 'Een tweedehands scooter kost € 900. Je hebt al € 180 gespaard en je spaart € 40 per week. Hoeveel weken moet je nog sparen?',
    opties: ['18 weken', '20 weken', '22 weken', '23 weken'],
    antwoord: '18 weken',
    uitleg: 'Je hebt nog € 900 − € 180 = € 720 nodig. € 720 ÷ € 40 = 18 weken. Wie vergeet dat je al € 180 hebt, komt op 23 weken (€ 900 ÷ € 40 = 22,5).',
    praat: 'Welke kosten komen er nog bij als je eenmaal een scooter hebt?'
  },
  {
    datum: '2027-01-21', onderwerp: 'Rekenen', titel: 'Eerlijk pizza delen',
    vraag: 'Je bestelt met z\'n vieren 3 pizza\'s van € 12,50. De bezorgkosten zijn € 4,40. Eén vriend eet niet mee, maar betaalt wel zijn deel van de bezorging. Wat betalen de andere drie ieder?',
    opties: ['€ 10,48', '€ 12,50', '€ 13,60', '€ 13,97'],
    antwoord: '€ 13,60',
    uitleg: 'Bezorging per persoon: € 4,40 ÷ 4 = € 1,10. De pizza\'s: 3 × € 12,50 = € 37,50, gedeeld door 3 is € 12,50. Ieder van de drie betaalt € 12,50 + € 1,10 = € 13,60.',
    praat: 'Is het eerlijk dat iemand die niet eet, toch meebetaalt aan de bezorging?'
  },
  {
    datum: '2027-01-22', onderwerp: 'Overheid', titel: 'Wie betaalt de dijk?',
    vraag: 'Waarom betaalt de overheid de dijken, en niet ieder huishouden zijn eigen stukje dijk?',
    opties: ['Dijken zijn heel duur', 'Je kunt niemand buitensluiten: wie niet betaalt, is ook beschermd', 'De overheid weet meer van water', 'Dat is altijd zo geweest'],
    antwoord: 'Je kunt niemand buitensluiten: wie niet betaalt, is ook beschermd.',
    uitleg: 'Als de dijk er ligt, is iedereen erachter veilig. Dan wacht iedereen tot een ander betaalt, en komt er geen dijk. Daarom betaalt de overheid het met belastinggeld: een collectieve voorziening.',
    praat: 'Noem nog iets waarbij je niemand kunt buitensluiten. Denk aan de straat waar je woont.'
  },
  {
    datum: '2027-01-25', onderwerp: 'Kiezen', titel: 'Merk in de aanbieding',
    vraag: 'Een fles cola van een bekend merk kost € 2,49, maar nu is het 1 + 1 gratis. Het huismerk kost € 0,99 per fles. Je hebt 2 flessen nodig. Hoeveel duurder is het merk?',
    opties: ['Het merk is nu goedkoper', '€ 0,51', '€ 1,50', '€ 3,00'],
    antwoord: '€ 0,51',
    uitleg: 'Merk: 2 flessen voor € 2,49. Huismerk: 2 × € 0,99 = € 1,98. Het verschil is € 2,49 − € 1,98 = € 0,51. Zelfs met 1 + 1 gratis is het huismerk nog goedkoper.',
    praat: 'Proef jij het verschil? Waarom betalen mensen extra voor een merk?'
  },
  {
    datum: '2027-01-26', lesdia: { id: 'inflatie', titel: 'Inflatie: alles 3,7% duurder?' }, onderwerp: 'Sparen', titel: 'Rijker door te sparen?',
    vraag: 'Je zet € 50 op een spaarrekening met 2% rente. In datzelfde jaar worden de prijzen 3% hoger. Kun je na een jaar meer of minder kopen dan nu?',
    opties: ['Meer', 'Minder', 'Evenveel', 'Dat kun je niet zeggen'],
    antwoord: 'Minder.',
    uitleg: 'Je hebt na een jaar € 51 (2% erbij). Maar wat nu € 50 kost, kost dan € 51,50 (3% erbij). Je hebt meer euro\'s, maar je kunt er minder voor kopen.',
    praat: 'Is sparen dan zinloos? Wat zou je anders met je geld kunnen doen?'
  },
];
