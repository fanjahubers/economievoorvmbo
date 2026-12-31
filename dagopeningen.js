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
  {
    datum: '2027-01-27', onderwerp: 'Ondernemen', titel: 'Warme chocolademelk',
    vraag: 'Je staat met een kraam op de ijsbaan. De huur van de kraam is € 42. Een beker chocolademelk kost jou € 0,60 en je verkoopt hem voor € 2. Hoeveel bekers moet je verkopen om de huur eruit te halen?',
    opties: ['21 bekers', '30 bekers', '42 bekers', '70 bekers'],
    antwoord: '30 bekers',
    uitleg: 'Per beker houd je € 2,00 − € 0,60 = € 1,40 over. € 42 ÷ € 1,40 = 30 bekers. Wie € 42 ÷ € 2 doet, komt op 21, maar vergeet dat de chocolademelk zelf ook geld kost. Vanaf beker 31 maak je winst.',
    praat: 'Wat kun je doen om sneller winst te maken? Bedenk ook wat er dan mis kan gaan.'
  },
  {
    datum: '2027-01-28', onderwerp: 'Verzekeren', titel: 'Telefoon verzekeren?',
    vraag: 'Je telefoon is € 250 waard. Een verzekering kost € 8 per maand. Bij schade betaal je zelf de eerste € 50 (eigen risico). Na precies een jaar is je telefoon total loss. Hoeveel voordeel had je van de verzekering?',
    opties: ['€ 104', '€ 154', '€ 200', '€ 250'],
    antwoord: '€ 104',
    uitleg: 'Je krijgt € 250 − € 50 eigen risico = € 200. Maar je betaalde 12 × € 8 = € 96 premie. € 200 − € 96 = € 104. Blijft je telefoon heel, dan ben je de € 96 kwijt.',
    praat: 'Wanneer is verzekeren slim, en wanneer kun je beter zelf wat geld opzijzetten?'
  },
  {
    datum: '2027-01-29', onderwerp: 'Werk en loon', titel: 'Bruto is geen netto',
    vraag: 'Stel: iemand verdient € 2.400 bruto per maand. Daar gaat 18% aan belasting en premies af. Hoeveel krijgt die persoon netto?',
    opties: ['€ 432', '€ 1.968', '€ 2.382', '€ 2.832'],
    antwoord: '€ 1.968',
    uitleg: '18% van € 2.400 is € 432. € 2.400 − € 432 = € 1.968 netto. Wie € 432 kiest, heeft uitgerekend wat eraf gaat. Wie € 2.382 kiest, trok € 18 af in plaats van 18%.',
    praat: 'Wat krijg je terug voor de belasting en premies die van je loon af gaan?'
  },
  {
    datum: '2027-02-01', onderwerp: 'Procenten', titel: 'Volgers erbij, volgers eraf',
    vraag: 'Je gaat van 400 naar 500 volgers: 25% erbij. Een maand later zijn het er weer 400. Met hoeveel procent is het aantal gedaald?',
    opties: ['20%', '25%', '80%', '100%'],
    antwoord: '20%',
    uitleg: 'Je bent 100 volgers kwijt. Nu reken je vanaf het nieuwe begin, en dat is 500: 100 ÷ 500 × 100 = 20%. Het verschil is steeds 100 volgers, maar het percentage is anders omdat je vanaf een ander getal begint.',
    praat: 'Een bedrijf schrijft: "25% meer volgers!" Welke vraag moet je dan altijd stellen?'
  },
  {
    datum: '2027-02-02', onderwerp: 'Vraag en aanbod', titel: 'Aardbeien in februari',
    vraag: 'Een bakje aardbeien is in februari vaak veel duurder dan in juni. Wat is de belangrijkste reden?',
    opties: ['In februari wil iedereen aardbeien', 'De overheid bepaalt de prijs', 'Winkels zijn in februari vaker dicht', 'Het aanbod is klein en telen of vervoeren kost meer'],
    antwoord: 'Het aanbod is klein en telen of vervoeren kost meer.',
    uitleg: 'In juni groeien aardbeien hier gewoon buiten: veel aanbod, lage prijs. In februari komen ze uit een verwarmde kas of uit een warm land. Dat kost meer en er zijn er minder.',
    praat: 'Welke producten koop jij alleen in een bepaald seizoen? Wat gebeurt er dan met de prijs?'
  },
  {
    datum: '2027-02-03', onderwerp: 'Budget', titel: 'Wat kost een kat?',
    vraag: 'Je haalt een kat uit het asiel voor € 100. Eten, kattenbakvulling en de dierenarts kosten gemiddeld € 40 per maand. Wat kost de kat in het eerste jaar?',
    opties: ['€ 140', '€ 480', '€ 580', '€ 1.680'],
    antwoord: '€ 580',
    uitleg: '12 × € 40 = € 480. Daar komt € 100 voor het asiel bij: € 580. De € 100 betaal je maar één keer. Wie € 140 × 12 doet, telt het asiel twaalf keer mee.',
    praat: 'Noem nog iets wat goedkoop is om te kopen, maar duur om te houden.'
  },
  {
    datum: '2027-02-04', onderwerp: 'Consumeren', titel: 'De prijs van bezorgen',
    vraag: 'Een pizza kost € 10 als je hem ophaalt. In de bezorgapp kost hij € 11,50. Daar komen € 2,50 bezorgkosten en € 1 servicekosten bij. Hoeveel procent duurder ben je met de app uit?',
    opties: ['15%', '35%', '50%', '150%'],
    antwoord: '50%',
    uitleg: 'In de app betaal je € 11,50 + € 2,50 + € 1,00 = € 15,00. Dat is € 5 meer. € 5 ÷ € 10 × 100 = 50% duurder. Let op: de pizza zelf is in de app ook al duurder.',
    praat: 'Waarom kiezen mensen toch voor bezorgen? En wie verdient er allemaal aan jouw pizza?'
  },
  {
    datum: '2027-02-05', onderwerp: 'Kiezen', titel: 'Verkleedpak: huren of kopen?',
    vraag: 'Een verkleedpak kopen kost € 36. Huren kost € 15 per keer. Vanaf hoeveel keer dragen is kopen goedkoper?',
    opties: ['Vanaf 2 keer', 'Vanaf 3 keer', 'Vanaf 4 keer', 'Vanaf 5 keer'],
    antwoord: 'Vanaf 3 keer.',
    uitleg: '2 keer huren is € 30: nog goedkoper dan kopen. 3 keer huren is € 45: meer dan € 36. Als som: € 36 ÷ € 15 = 2,4, dus vanaf de derde keer.',
    praat: 'Er is nog een derde keuze: lenen of ruilen met iemand. Wat zijn daar de voordelen van?'
  },
  {
    datum: '2027-02-08', onderwerp: 'Overheid', titel: 'Wat kost een schooldag?',
    vraag: 'Stel: de overheid betaalt € 11.000 per jaar voor één leerling. Een jaar heeft ongeveer 200 schooldagen. Hoeveel kost één schooldag van één leerling?',
    opties: ['€ 5,50', '€ 55', '€ 220', '€ 550'],
    antwoord: '€ 55',
    uitleg: '€ 11.000 ÷ 200 = € 55 per dag. Voor een klas van 25 leerlingen is dat 25 × € 55 = € 1.375 per dag. Dat wordt betaald van belastinggeld.',
    praat: 'Ook mensen zonder kinderen betalen hieraan mee. Waarom is dat ook goed voor hen?'
  },
  {
    datum: '2027-02-09', onderwerp: 'Veilig met geld', titel: '"Hoi, dit is mijn nieuwe nummer"',
    vraag: 'Je krijgt een appje van een onbekend nummer: "Hoi, met je neef! Nieuw nummer. Kun jij snel € 180 voorschieten? Morgen krijg je het terug." Wat doe je als eerste?',
    opties: ['Het geld snel overmaken', 'Terugappen of het echt je neef is', 'Je neef bellen op zijn oude nummer', 'Je rekeningnummer sturen'],
    antwoord: 'Je neef bellen op zijn oude nummer.',
    uitleg: 'Een oplichter die je appt, zegt natuurlijk "ja, ik ben het echt". Bel daarom het nummer dat je al had. Neemt niemand op? Dan wacht je. Haast is bijna altijd een teken van oplichting. Vandaag is het Safer Internet Day, een dag over veilig internet.',
    praat: 'Aan welke dingen in het appje zie je dat er iets niet klopt?'
  },
  {
    datum: '2027-02-10', lesdia: { id: 'rente', titel: 'Enkelvoudig of samengesteld?' }, onderwerp: 'Sparen', titel: 'Rente over rente',
    vraag: 'Je zet € 1.000 twee jaar op een spaarrekening met 4% rente per jaar. De rente blijft erop staan. Hoeveel heb je na 2 jaar?',
    opties: ['€ 1.040,00', '€ 1.080,00', '€ 1.081,60', '€ 1.160,00'],
    antwoord: '€ 1.081,60',
    uitleg: 'Jaar 1: 4% van € 1.000 = € 40, dus € 1.040. Jaar 2: 4% van € 1.040 = € 41,60, dus € 1.081,60. In het tweede jaar krijg je ook rente over de rente. Dat heet samengestelde rente.',
    praat: '€ 1,60 extra lijkt weinig. Wat gebeurt er als je het geld 30 jaar laat staan?'
  },
  {
    datum: '2027-02-11', onderwerp: 'Vraag en aanbod', titel: 'Rozen voor Valentijn',
    vraag: 'Een roos kost normaal € 2. In de week van Valentijn kost dezelfde roos € 3,50. Hoeveel procent duurder is dat?',
    opties: ['43%', '75%', '150%', '175%'],
    antwoord: '75%',
    uitleg: 'De roos is € 1,50 duurder. € 1,50 ÷ € 2,00 × 100 = 75%. Je deelt door de oude prijs. Wie 175% kiest, rekende uit hoeveel procent de nieuwe prijs is van de oude.',
    praat: 'Is het eerlijk dat rozen duurder zijn als veel mensen ze willen hebben?'
  },
  {
    datum: '2027-02-12', onderwerp: 'Ondernemen', titel: 'Minder bezoekers dan gedacht',
    vraag: 'Jullie organiseren een schoolfeest. De kosten zijn € 900. Een kaartje kost € 6. Je rekende op 200 leerlingen, maar er komen er 160. Hoeveel winst blijft er over?',
    opties: ['€ 60', '€ 300', '€ 900', '€ 960'],
    antwoord: '€ 60',
    uitleg: 'De omzet is 160 × € 6 = € 960. € 960 − € 900 = € 60 winst. Met 200 leerlingen was het € 1.200 − € 900 = € 300 geweest. 20% minder bezoekers betekent hier 80% minder winst, want de kosten blijven gelijk.',
    praat: 'Wat had je vooraf kunnen doen om minder risico te lopen?'
  },
  {
    datum: '2027-02-15', onderwerp: 'Wisselkoers', titel: 'Lunch in de sneeuw',
    vraag: 'Stel: voor € 1 krijg je 0,95 Zwitserse frank. In een skihut kost de lunch 19 frank. Hoeveel euro is dat?',
    opties: ['€ 18,05', '€ 19,00', '€ 19,95', '€ 20,00'],
    antwoord: '€ 20,00',
    uitleg: 'Je hebt franken en wilt euro\'s, dus je deelt: 19 ÷ 0,95 = € 20. Wie keer doet, komt op € 18,05. Controle: € 20 × 0,95 = 19 frank.',
    praat: 'Zwitserland heeft geen euro. Wat is daar lastig aan voor toeristen en winkels?'
  },
  {
    datum: '2027-02-16', lesdia: { id: 'groei', titel: 'Groei is nog geen koopkracht' }, onderwerp: 'Werk en loon', titel: 'Een klein beetje meer loon',
    vraag: 'Je uurloon gaat van € 8,00 naar € 8,40. Met hoeveel procent stijgt je loon?',
    opties: ['0,4%', '4%', '5%', '40%'],
    antwoord: '5%',
    uitleg: 'Je krijgt € 0,40 per uur meer. € 0,40 ÷ € 8,00 × 100 = 5%. Wie 40% kiest, kijkt alleen naar de 40 cent. Werk je 10 uur per week, dan is het € 4 extra per week.',
    praat: 'In dat jaar worden de prijzen 5% hoger. Ben je er dan echt op vooruitgegaan?'
  },
  {
    datum: '2027-02-17', onderwerp: 'Consumeren', titel: 'Goedkoop tweedehands?',
    vraag: 'Je koopt een jas van € 15 op een tweedehands-app. Er komt 5% bij voor kopersbescherming, plus € 0,70 vaste kosten en € 3,50 verzending. Wat betaal je in totaal?',
    opties: ['€ 15,75', '€ 18,50', '€ 19,25', '€ 19,95'],
    antwoord: '€ 19,95',
    uitleg: '5% van € 15 is € 0,75. Dan tel je alles op: € 15,00 + € 0,75 + € 0,70 + € 3,50 = € 19,95. Bijna € 5 meer dan de prijs die je bij de foto zag.',
    praat: 'Waarom laten webshops en apps de extra kosten vaak pas aan het eind zien?'
  },
  {
    datum: '2027-02-18', onderwerp: 'Energie', titel: 'Wat kost gamen aan stroom?',
    vraag: 'Een game-pc gebruikt 0,4 kWh stroom per uur. Je gamet 3 uur per dag, 30 dagen lang. Stel dat 1 kWh € 0,30 kost. Hoeveel betaal je voor die stroom?',
    opties: ['€ 0,36', '€ 3,60', '€ 10,80', '€ 36,00'],
    antwoord: '€ 10,80',
    uitleg: '3 uur × 30 dagen = 90 uur. 90 × 0,4 = 36 kWh. 36 × € 0,30 = € 10,80 per maand. € 0,36 is wat het per dag kost.',
    praat: 'Welke apparaten in huis gebruiken volgens jou de meeste stroom?'
  },
  {
    datum: '2027-02-19', onderwerp: 'Reclame', titel: 'Waarom € 99,99?',
    vraag: 'Een winkel verkoopt schoenen voor € 99,99 en niet voor € 100. Dat scheelt maar 1 cent. Waarom doet de winkel dat?',
    opties: ['De belasting is dan veel lager', 'Dat is verplicht', 'De winkel heeft dan minder kosten', 'Het voelt voor klanten een stuk goedkoper'],
    antwoord: 'Het voelt voor klanten een stuk goedkoper.',
    uitleg: 'Je kijkt vooral naar het eerste cijfer. € 99,99 voelt als "negentig en nog wat", terwijl het gewoon € 100 is. Dit heet een psychologische prijs.',
    praat: 'Welke trucs van winkels ken je nog meer? Trap jij er wel eens in?'
  },
  {
    datum: '2027-02-22', onderwerp: 'Internationale handel', titel: 'Wie verdient aan jouw trui?',
    vraag: 'Stel: van een trui van € 25 gaat 2% naar de mensen die hem naaien. Zij krijgen twee keer zo veel, en de winkel telt dat bedrag bij de prijs op. Wat kost de trui dan?',
    opties: ['€ 25,02', '€ 25,50', '€ 27,00', '€ 50,00'],
    antwoord: '€ 25,50',
    uitleg: '2% van € 25 is € 0,50. Dat wordt twee keer zo veel, dus € 1,00. Er komt € 0,50 bij: € 25,50. Een dubbel loon maakt de trui dus maar een klein beetje duurder.',
    praat: 'Zou jij € 0,50 meer betalen? Waarom gebeurt dit dan niet overal?'
  },
  {
    datum: '2027-02-23', lesdia: { id: 'suikertaks', titel: 'Hoeveel belasting zit er in je blikje?' }, onderwerp: 'Overheid', titel: 'Belasting op benzine',
    vraag: 'Op benzine, alcohol en sigaretten zit extra belasting: accijns. Waarom doet de overheid dat?',
    opties: ['Alleen om de winkels te helpen', 'Omdat deze producten uit het buitenland komen', 'Om geld binnen te krijgen én te zorgen dat mensen er minder van gebruiken', 'Om de prijs lager te maken'],
    antwoord: 'Om geld binnen te krijgen én te zorgen dat mensen er minder van gebruiken.',
    uitleg: 'Door accijns wordt een product duurder, dus kopen sommige mensen er minder van. Dat is beter voor de gezondheid of het milieu. De overheid krijgt er ook geld door.',
    praat: 'Zou accijns op energiedrank een goed idee zijn? Wie is dan blij en wie niet?'
  },
  {
    datum: '2027-02-24', onderwerp: 'Procenten', titel: '3 halen, 2 betalen',
    vraag: 'In de winkel staat: 3 halen, 2 betalen. Hoeveel procent korting krijg je als je er 3 meeneemt?',
    opties: ['20%', '33%', '50%', '67%'],
    antwoord: 'Ongeveer 33%',
    uitleg: 'Je krijgt 1 van de 3 gratis. 1 ÷ 3 × 100 = 33,3%. Wie 50% kiest, deelde door de 2 die je betaalt. Heb je er maar 1 nodig, dan is je korting 0%.',
    praat: 'Voor welke producten is zo\'n actie handig, en voor welke juist niet?'
  },
  {
    datum: '2027-02-25', lesdia: { id: 'prijsoorlog', titel: 'Prijsoorlog in de supermarkt: wie wint?' }, onderwerp: 'Concurrentie', titel: 'Nog maar één bakker',
    vraag: 'In een dorp zijn twee bakkers. Eén bakker stopt en er is geen supermarkt in de buurt. Wat gebeurt er waarschijnlijk met de prijs van brood?',
    opties: ['Die gaat eerder omhoog', 'Die gaat eerder omlaag', 'Die blijft altijd gelijk', 'Brood wordt gratis'],
    antwoord: 'Die gaat eerder omhoog.',
    uitleg: 'Klanten kunnen niet meer kiezen. De bakker die overblijft heeft geen concurrent en hoeft dus minder op de prijs te letten. Heel hoog wordt de prijs meestal niet: dan rijden mensen naar een ander dorp.',
    praat: 'Wat kan een bedrijf nog meer slechter gaan doen als er geen concurrent is?'
  },
  {
    datum: '2027-02-26', onderwerp: 'Rekenen', titel: 'Gemiddeld klinkt mooi',
    vraag: 'In een bedrijf verdienen 4 mensen € 2.000 per maand. De baas verdient € 12.000. Hoeveel van deze 5 mensen verdienen het gemiddelde loon of meer?',
    opties: ['1', '2', '4', '5'],
    antwoord: '1, alleen de baas.',
    uitleg: 'Samen: 4 × € 2.000 + € 12.000 = € 20.000. Gedeeld door 5 is het gemiddelde € 4.000. Alleen de baas zit daarboven. Eén hoog bedrag trekt het gemiddelde flink omhoog.',
    praat: 'Het bedrijf schrijft in een vacature: "Bij ons verdien je gemiddeld € 4.000." Is dat gelogen?'
  },
  {
    datum: '2027-03-01', onderwerp: 'Kiezen', titel: 'Abonnement of losse les?',
    vraag: 'Een abonnement op de sportschool kost € 24 per maand. Een losse les kost € 6. Hoe vaak per maand moet je gaan, zodat het abonnement goedkoper is?',
    opties: ['3 keer', '4 keer', '5 keer', '24 keer'],
    antwoord: '5 keer.',
    uitleg: '4 losse lessen kosten 4 × € 6 = € 24: precies even duur. Pas bij 5 lessen (€ 30) is het abonnement goedkoper. Ga je maar 2 keer, dan zijn losse lessen het voordeligst.',
    praat: 'Een sportschool verdient goed aan mensen die niet komen. Hoe kan dat?'
  },
  {
    datum: '2027-03-02', lesdia: { id: 'pof', titel: 'Sinterklaas op de pof?' }, onderwerp: 'Geld lenen', titel: 'Koop nu, betaal later',
    vraag: 'Je koopt schoenen van € 75 en betaalt achteraf. Je vergeet te betalen en er komt € 15 bij. Hoeveel procent duurder zijn de schoenen nu?',
    opties: ['5%', '15%', '20%', '25%'],
    antwoord: '20%',
    uitleg: '€ 15 ÷ € 75 × 100 = 20%. Je betaalt € 90 voor schoenen van € 75. Achteraf betalen is handig, maar je moet de datum goed in de gaten houden. Lukt betalen niet op tijd? Neem dan meteen contact op: vaak is er een oplossing.',
    praat: 'Waarom bieden webshops achteraf betalen zo graag aan?'
  },
  {
    datum: '2027-03-03', onderwerp: 'Produceren', titel: 'De bakker koopt een machine',
    vraag: 'Een bakker maakt 120 broden in 4 uur. Met een nieuwe machine zijn het er 200 in 4 uur. Hoeveel broden per uur maakt de bakker nu méér?',
    opties: ['20', '30', '50', '80'],
    antwoord: '20 broden per uur meer.',
    uitleg: 'Eerst: 120 ÷ 4 = 30 per uur. Nu: 200 ÷ 4 = 50 per uur. 50 − 30 = 20 meer. Hoeveel iemand in een bepaalde tijd maakt, heet arbeidsproductiviteit.',
    praat: 'Wat zijn de voordelen van zo\'n machine? En is er ook iemand die een nadeel heeft?'
  },
  {
    datum: '2027-03-04', onderwerp: 'Bewust kopen', titel: 'Eerlijke bananen',
    vraag: 'Een kilo gewone bananen kost € 1,60. Een kilo met een keurmerk voor eerlijke handel kost € 2,00. Hoeveel procent duurder zijn de eerlijke bananen?',
    opties: ['20%', '25%', '40%', '80%'],
    antwoord: '25%',
    uitleg: 'Het verschil is € 0,40. € 0,40 ÷ € 1,60 × 100 = 25%. Je deelt door de prijs waarmee je vergelijkt: de gewone bananen. Wie door € 2,00 deelt, komt op 20%.',
    praat: 'Waar gaat dat extra geld naartoe? Hoe kun je dat controleren?'
  },
  {
    datum: '2027-03-05', onderwerp: 'Ondernemen', titel: 'De ijssalon gaat open',
    vraag: 'Een ijssalon verkoopt op de eerste dag 250 ijsjes voor € 1,80. Per ijsje zijn de ingrediënten € 0,50. De andere kosten zijn die dag € 175. Hoeveel is de winst?',
    opties: ['€ 150', '€ 275', '€ 325', '€ 450'],
    antwoord: '€ 150',
    uitleg: 'Omzet: 250 × € 1,80 = € 450. Ingrediënten: 250 × € 0,50 = € 125. € 450 − € 125 − € 175 = € 150 winst. € 325 is wat overblijft voordat de andere kosten eraf gaan.',
    praat: 'Morgen regent het. Welke kosten worden dan lager en welke niet?'
  },
];
