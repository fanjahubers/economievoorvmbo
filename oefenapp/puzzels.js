// Puzzel van de week: één puzzel per week, de week begint op maandag (datum = die maandag, JJJJ-MM-DD).
// De site toont automatisch de puzzel van deze week. Toekomstige puzzels blijven een verrassing,
// maar zijn wel te bekijken via het directe adres, bijv. economievoorvmbo.nl/#/puzzel/2027-01-04.
//
// Soorten:
// - woordzoeker:  woorden: [...]                      (de site maakt zelf het rooster)
// - kruiswoord:   woorden: [{ woord, omschrijving }]  (de site maakt zelf het rooster)
// - codepuzzel:   vragen: [{ vraag, antwoord }], code: 'WOORD' (elk antwoord levert één letter op)
// extra: 'Vakantiebonus' = bonuspuzzel zonder vaste week: meteen zichtbaar bij Alle puzzels. week is dan een korte naam voor het adres.
// Gebruik in woorden alleen letters, zonder spaties of streepjes.
const PUZZELS = [
  {
    week: '2026-12-07', soort: 'kruiswoord', onderwerp: 'Ondernemen',
    titel: 'Kruiswoord: begin je eigen bedrijf',
    intro: 'Wat moet je weten als ondernemer? Vul de begrippen in. Elk vakje is één letter.',
    woorden: [
      { woord: 'OMZET', omschrijving: 'Afzet × verkoopprijs' },
      { woord: 'AFZET', omschrijving: 'Het aantal producten dat je verkoopt' },
      { woord: 'WINST', omschrijving: 'Wat je overhoudt: omzet min alle kosten' },
      { woord: 'VERLIES', omschrijving: 'De kosten zijn hoger dan de omzet' },
      { woord: 'KOSTEN', omschrijving: 'Alles wat je als bedrijf moet betalen' },
      { woord: 'HUUR', omschrijving: 'Vaste kosten voor een winkelpand dat niet van jou is' },
      { woord: 'PROMOTIE', omschrijving: 'De P van reclame maken' },
      { woord: 'KLANT', omschrijving: 'Iemand die iets bij je koopt' },
      { woord: 'DOELGROEP', omschrijving: 'De groep mensen voor wie je product bedoeld is' },
      { woord: 'PRODUCENT', omschrijving: 'Een bedrijf of persoon die goederen maakt of diensten levert' },
    ],
    bonus: 'Welk bedrijf zou jij willen beginnen? Wat is jouw doelgroep?',
  },
  {
    week: '2026-12-14', soort: 'woordzoeker', onderwerp: 'Kerst en economie',
    titel: 'Woordzoeker: geld onder de kerstboom',
    intro: 'Zoek de 12 begrippen. Ze staan van links naar rechts, van boven naar beneden of schuin.',
    woorden: ['VRAAG', 'AANBOD', 'PRIJS', 'OMZET', 'WINST', 'KOSTEN', 'KORTING', 'CADEAU', 'BUDGET', 'SPAREN', 'WENS', 'BEHOEFTE'],
    bonus: 'Kies drie begrippen en leg aan je buur uit wat ze met kerst te maken hebben.',
  },
  {
    week: '2027-01-04', soort: 'kruiswoord', onderwerp: 'Geld & budget',
    titel: 'Kruiswoord: goede voornemens met geld',
    intro: 'Nieuw jaar, nieuwe voornemens. Vul de begrippen in. Elk vakje is één letter.',
    woorden: [
      { woord: 'BEGROTING', omschrijving: 'Overzicht van je inkomsten en uitgaven voor later' },
      { woord: 'INKOMEN', omschrijving: 'Al het geld dat je binnenkrijgt' },
      { woord: 'UITGAVEN', omschrijving: 'Al het geld dat je kwijt bent' },
      { woord: 'SPAREN', omschrijving: 'Geld opzijzetten voor later' },
      { woord: 'RENTE', omschrijving: 'Vergoeding die je krijgt op je spaargeld' },
      { woord: 'LENEN', omschrijving: 'Geld gebruiken dat niet van jou is en dat je moet terugbetalen' },
      { woord: 'SCHULD', omschrijving: 'Geld dat je nog aan iemand moet betalen' },
      { woord: 'BUFFER', omschrijving: 'Spaargeld voor onverwachte uitgaven' },
      { woord: 'LOON', omschrijving: 'Wat je verdient met je bijbaan' },
      { woord: 'TEKORT', omschrijving: 'Je geeft meer uit dan je binnenkrijgt' },
    ],
    bonus: 'Wat is jouw goede voornemen met geld dit jaar?',
  },
  {
    week: '2027-01-11', soort: 'codepuzzel', onderwerp: 'Rekenen',
    titel: 'Codepuzzel: kraak de kortingscode',
    intro: 'Reken elke som uit. Zoek je antwoord op in de codetabel en schrijf de letter in het vakje. Welk woord krijg je?',
    vragen: [
      { vraag: 'Een jas kost € 80. Je krijgt 25% korting. Hoeveel euro korting krijg je?', antwoord: 20 },
      { vraag: 'Een spel kost € 60 en krijgt 10% korting. Hoeveel euro betaal je nog?', antwoord: 54 },
      { vraag: 'Een broek gaat van € 50 naar € 35. Hoeveel procent korting is dat?', antwoord: 30 },
      { vraag: 'Je koopt twee shirts van € 16 met "2e halve prijs". Hoeveel euro betaal je samen?', antwoord: 24 },
      { vraag: 'Een telefoon van € 300 wordt 15% duurder. Hoeveel euro kost hij nu?', antwoord: 345 },
    ],
    code: 'PRIJS',
    // Foute antwoorden die leerlingen vaak geven; die krijgen in de codetabel een andere letter.
    afleiders: [60, 45, 26, 15, 8, 36, 315, 32, 75, 6],
    bonus: 'Bij welke som maakte jij (of je buur) een fout? Leg uit waar het misging.',
  },
  {
    week: 'vakantie-oliebollen', extra: 'Vakantiebonus', soort: 'codepuzzel', onderwerp: 'Ondernemen en rekenen',
    titel: 'Codepuzzel: de oliebollenkraam',
    intro: 'Reken elke som uit. Zoek je antwoord op in de codetabel en schrijf de letter in het vakje. Welk woord krijg je?',
    vragen: [
      { vraag: 'Een oliebol kost € 1,50. Je koopt er 12. Hoeveel euro betaal je?', antwoord: 18 },
      { vraag: 'Een kraam verkoopt 200 oliebollen voor € 2 per stuk. Hoeveel euro is de omzet?', antwoord: 400 },
      { vraag: 'De omzet van een andere kraam is € 600. De inkoopwaarde is € 350. Hoeveel euro is de brutowinst?', antwoord: 250 },
      { vraag: 'De brutowinst is € 300. De andere kosten zijn € 140. Hoeveel euro is de nettowinst?', antwoord: 160 },
      { vraag: 'Een doos appelflappen kost € 15. Je krijgt 20% korting. Hoeveel euro betaal je?', antwoord: 12 },
      { vraag: 'Je werkt 6 uur in de kraam en verdient € 7 per uur. Hoeveel euro verdien je?', antwoord: 42 },
      { vraag: 'Een zak oliebollen kostte vorig jaar € 8 en nu € 10. Met hoeveel procent is de prijs gestegen?', antwoord: 25 },
    ],
    code: 'OLIEBOL',
    afleiders: [2, 3, 13, 20, 80, 100, 202, 440, 950, 5],
    bonus: 'Verzin zelf een som over de jaarwisseling en laat iemand thuis hem uitrekenen.',
  },
  {
    week: 'vakantie-op-reis', extra: 'Vakantiebonus', soort: 'woordzoeker', onderwerp: 'Internationale handel',
    titel: 'Woordzoeker: op reis met je euro\'s',
    intro: 'Zoek de 12 woorden. Ze staan van links naar rechts, van boven naar beneden of schuin.',
    woorden: ['WISSELKOERS', 'VERZEKERING', 'DOLLAR', 'EURO', 'VALUTA', 'TOERISME', 'DOUANE', 'IMPORT', 'EXPORT', 'BUDGET', 'GRENS', 'HOTEL'],
    grootte: 14,
    bonus: 'Naar welk land zou jij willen? Zoek op met welk geld je daar betaalt en hoeveel je krijgt voor € 1.',
  },
  {
    week: 'vakantie-koopjes', extra: 'Vakantiebonus', soort: 'kruiswoord', onderwerp: 'Consumeren',
    titel: 'Kruiswoord: koopjes in de vakantie',
    intro: 'Ga jij winkelen in de vakantie? Vul de begrippen in. Elk vakje is één letter.',
    woorden: [
      { woord: 'CONSUMENT', omschrijving: 'Iemand die goederen en diensten koopt en gebruikt' },
      { woord: 'KORTING', omschrijving: 'Een bedrag of percentage dat van de prijs af gaat' },
      { woord: 'KEURMERK', omschrijving: 'Een logo dat laat zien dat een product aan eisen voldoet' },
      { woord: 'BEHOEFTE', omschrijving: 'Iets wat je nodig hebt of graag wilt hebben' },
      { woord: 'GOEDEREN', omschrijving: 'Spullen die je kunt vastpakken' },
      { woord: 'DIENST', omschrijving: 'Iets wat iemand voor je doet, zoals je haar knippen' },
      { woord: 'GARANTIE', omschrijving: 'Belofte dat een kapot product gratis wordt gemaakt of vervangen' },
      { woord: 'KASSABON', omschrijving: 'Papiertje dat bewijst dat je iets hebt gekocht' },
      { woord: 'WEBWINKEL', omschrijving: 'Winkel op internet' },
      { woord: 'RUILEN', omschrijving: 'Iets terugbrengen en er iets anders voor krijgen' },
      { woord: 'RECLAME', omschrijving: 'Boodschap van een bedrijf om jou iets te laten kopen' },
    ],
    bonus: 'Zoek thuis een product met een keurmerk. Wat betekent dat keurmerk?',
  },
];
