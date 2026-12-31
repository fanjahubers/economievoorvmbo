// Formules voor "Welke formule?" op de site en voor de app (haal-inhoud.sh neemt dit bestand over).
// o = onderwerp bij Rekenen, n = naam, f = formule, v = voorbeeld, s = twee situaties met uitwerking.
// Zonder `voor` is de formule voor iedereen; voor: '34' = alleen klas 3-4, 'gt' = alleen gt, '2' = alleen klas 2.
const FORMULES = [
  { o: 'omrekenen', n: 'Van maand naar jaar', f: 'bedrag per maand × 12', v: '€ 15 × 12 = € 180 per jaar.',
    s: [["Je telefoonabonnement kost € 18 per maand. Hoeveel kost het per jaar?", "€ 18 × 12 = € 216"], ["Je betaalt elke maand € 25 voor de sportschool. Hoeveel is dat in een jaar?", "€ 25 × 12 = € 300"]] },
  { o: 'omrekenen', n: 'Van week naar jaar', f: 'bedrag per week × 52', v: '€ 10 × 52 = € 520 per jaar.',
    s: [["Je krijgt € 7 zakgeld per week. Hoeveel krijg je in een jaar?", "€ 7 × 52 = € 364"], ["Je geeft elke week € 4 uit aan snoep. Hoeveel is dat per jaar?", "€ 4 × 52 = € 208"]] },
  { o: 'omrekenen', n: 'Van week naar maand', f: 'bedrag per week × 52 : 12', v: '€ 12 × 52 : 12 = € 52 per maand.',
    s: [["Je verdient € 60 per week. Je wilt weten hoeveel dat per maand is. Hoe reken je dat uit?", "€ 60 × 52 : 12 = € 260"], ["Een gezin geeft € 150 per week uit aan boodschappen. Hoeveel is dat per maand?", "€ 150 × 52 : 12 = € 650"]] },
  { o: 'omrekenen', n: 'Van maand naar week', f: 'bedrag per maand × 12 : 52', v: '€ 26 × 12 : 52 = € 6 per week.',
    s: [["Je krijgt € 52 kleedgeld per maand. Hoeveel is dat per week?", "€ 52 × 12 : 52 = € 12"], ["Een busabonnement kost € 78 per maand. Hoeveel is dat per week?", "€ 78 × 12 : 52 = € 18"]] },
  { o: 'procenten', n: 'Deel van een bedrag', f: 'bedrag : 100 × percentage', v: '20% van € 60 is 60 : 100 × 20 = € 12.',
    s: [["Je koopt schoenen van € 90. Je krijgt 20% korting. Hoeveel euro korting krijg je?", "€ 90 : 100 × 20 = € 18"], ["Van de 600 leerlingen komt 70% op de fiets. Hoeveel leerlingen zijn dat?", "600 : 100 × 70 = 420 leerlingen"]] },
  { o: 'procenten', n: 'Hoeveel procent is het?', f: 'deel : geheel × 100', v: '6 van de 24 leerlingen is 6 : 24 × 100 = 25%.',
    s: [["In een klas zitten 25 leerlingen. Er zijn 4 leerlingen ziek. Hoeveel procent van de klas is ziek?", "4 : 25 × 100 = 16%"], ["Je verdient € 200 en spaart daarvan € 50. Hoeveel procent van je loon spaar je?", "€ 50 : € 200 × 100 = 25%"]] },
  { o: 'procenten', n: 'Prijs na korting', f: 'oude prijs − korting', v: '€ 80 − € 20 = € 60.',
    s: [["Een jas kost € 120. Je krijgt € 30 korting. Hoeveel betaal je?", "€ 120 − € 30 = € 90"], ["Een game kost € 60. De korting is € 12. Wat is de nieuwe prijs?", "€ 60 − € 12 = € 48"]] },
  { o: 'verandering', n: 'Verandering in procenten', f: '(nieuw − oud) : oud × 100', v: 'Van € 50 naar € 60 is (60 − 50) : 50 × 100 = 20%.',
    s: [["Een broek gaat van € 50 naar € 35. Met hoeveel procent is de prijs gedaald?", "(35 − 50) : 50 × 100 = −30%"], ["Vorig jaar kostte een kaartje € 20 en nu € 23. Met hoeveel procent is de prijs gestegen?", "(23 − 20) : 20 × 100 = 15%"]] },
  { o: 'btw', n: 'Btw in euro\'s', f: 'prijs zonder btw : 100 × btw-percentage', v: '21% btw over € 50 is 50 : 100 × 21 = € 10,50.',
    s: [["Een fiets kost € 400 zonder btw. De btw is 21%. Hoeveel euro btw komt erbij?", "€ 400 : 100 × 21 = € 84"], ["Een boek kost € 20 zonder btw. Op boeken zit 9% btw. Hoeveel euro is de btw?", "€ 20 : 100 × 9 = € 1,80"]] },
  { o: 'btw', n: 'Prijs met btw', f: 'prijs zonder btw + btw', v: '€ 50 + € 10,50 = € 60,50.',
    s: [["Een stoel kost € 100 zonder btw. De btw is € 21. Welke prijs betaal je in de winkel?", "€ 100 + € 21 = € 121"], ["Een kapper rekent € 30 zonder btw. Daar komt € 2,70 btw bij. Hoeveel betaalt de klant?", "€ 30 + € 2,70 = € 32,70"]] },
  { o: 'btw', n: 'Prijs zonder btw', f: 'prijs met btw : (100 + btw-percentage) × 100', v: '€ 218 met 9% btw is 218 : 109 × 100 = € 200 zonder btw.',
    s: [["Een koptelefoon kost in de winkel € 60,50. Daar zit al 21% btw in. Wat is de prijs zonder btw?", "€ 60,50 : 121 × 100 = € 50"], ["Op je bon staat € 10,90 voor boodschappen, met 9% btw erin. Hoeveel is dat zonder btw?", "€ 10,90 : 109 × 100 = € 10"]] },
  { o: 'winst', voor: '2', n: 'Omzet', f: 'aantal verkochte producten × verkoopprijs', v: '200 × € 3 = € 600.',
    s: [["Een ijskar verkoopt 150 ijsjes voor € 2 per stuk. Wat is de omzet?", "150 × € 2 = € 300"], ["Je verkoopt 40 armbandjes voor € 5 per stuk. Hoeveel geld komt er binnen?", "40 × € 5 = € 200"]] },
  { o: 'winst', voor: '34', n: 'Omzet', f: 'afzet × verkoopprijs zonder btw', v: '200 × € 3 = € 600.',
    s: [["Een bakker verkoopt 300 broden voor € 2,50 per stuk, zonder btw. Wat is de omzet?", "300 × € 2,50 = € 750"], ["De afzet van een winkel is 80 tassen. De verkoopprijs zonder btw is € 40. Wat is de omzet?", "80 × € 40 = € 3.200"]] },
  { o: 'winst', n: 'Winst', f: 'omzet − alle kosten', v: '€ 600 − € 450 = € 150.',
    s: [["Een kraam heeft € 900 omzet. Alle kosten samen zijn € 650. Hoeveel blijft er over voor de ondernemer?", "€ 900 − € 650 = € 250"], ["Een foodtruck verkoopt voor € 2.000. In totaal heeft de eigenaar € 1.700 kosten. Wat is de winst?", "€ 2.000 − € 1.700 = € 300"]] },
  { o: 'winst', voor: '34', n: 'Brutowinst', f: 'omzet − inkoopwaarde', v: '€ 600 − € 200 = € 400.',
    s: [["Een winkel heeft € 8.000 omzet. De verkochte spullen zijn ingekocht voor € 5.000. Wat is de brutowinst?", "€ 8.000 − € 5.000 = € 3.000"], ["Een kledingzaak verkoopt voor € 12.000. De inkoopwaarde van die kleding is € 7.000. Hoeveel brutowinst maakt de zaak?", "€ 12.000 − € 7.000 = € 5.000"]] },
  { o: 'winst', voor: '34', n: 'Nettowinst', f: 'brutowinst − bedrijfskosten', v: '€ 400 − € 250 = € 150.',
    s: [["De brutowinst van een winkel is € 5.000. De huur, het loon en de andere bedrijfskosten zijn samen € 3.500. Wat is de nettowinst?", "€ 5.000 − € 3.500 = € 1.500"], ["Een fietsenmaker heeft € 9.000 brutowinst en € 6.000 bedrijfskosten. Hoeveel nettowinst houdt de fietsenmaker over?", "€ 9.000 − € 6.000 = € 3.000"]] },
  { o: 'productie', voor: '34', n: 'Totale kosten', f: 'vaste kosten + variabele kosten', v: '€ 3.000 + € 2.000 = € 5.000.',
    s: [["Een drukker heeft € 4.000 vaste kosten. De variabele kosten zijn € 1.500. Hoe hoog zijn alle kosten samen?", "€ 4.000 + € 1.500 = € 5.500"], ["Een ijssalon betaalt € 1.200 aan vaste kosten en € 800 aan variabele kosten. Wat zijn de totale kosten?", "€ 1.200 + € 800 = € 2.000"]] },
  { o: 'productie', voor: '34', n: 'Kostprijs', f: 'totale kosten : aantal producten', v: '€ 5.000 : 1.000 = € 5 per product.',
    s: [["Een fabriek maakt 2.000 bekers. De totale kosten zijn € 6.000. Wat kost het om één beker te maken?", "€ 6.000 : 2.000 = € 3"], ["Een timmerman maakt 50 tafels. Alle kosten samen zijn € 4.000. Wat is de kostprijs van een tafel?", "€ 4.000 : 50 = € 80"]] },
  { o: 'productie', voor: '34', n: 'Loonkosten per product', f: 'loonkosten : aantal producten', v: '€ 120 : 400 broden = € 0,30 per brood.',
    s: [["Een bakker betaalt € 200 aan loon. Daarvoor worden 500 broden gebakken. Hoeveel loon zit er in één brood?", "€ 200 : 500 = € 0,40"], ["Een naaiatelier maakt 90 jurken. De loonkosten zijn € 1.800. Hoeveel loonkosten zijn dat per jurk?", "€ 1.800 : 90 = € 20"]] },
  { o: 'productie', voor: '34', n: 'Arbeidsproductiviteit', f: 'productie : aantal werknemers', v: '600 broden : 5 werknemers = 120 broden per werknemer.',
    s: [["In een fabriek maken 8 werknemers samen 400 stoelen per week. Hoeveel stoelen maakt één werknemer gemiddeld?", "400 : 8 = 50 stoelen"], ["Een pizzeria maakt 240 pizza's op een avond met 6 werknemers. Hoe hoog is de arbeidsproductiviteit?", "240 : 6 = 40 pizza's"]] },
  { o: 'productie', voor: '34', n: 'Marktaandeel', f: 'afzet van het bedrijf : totale afzet × 100', v: '300 : 2.000 × 100 = 15%.',
    s: [["Een winkel verkoopt 400 telefoons. In het hele land worden er 5.000 verkocht. Welk deel van de markt heeft de winkel?", "400 : 5.000 × 100 = 8%"], ["Van de 1.000 verkochte fietsen in een stad komen er 250 van één fietsenmaker. Hoe groot is het marktaandeel?", "250 : 1.000 × 100 = 25%"]] },
  { o: 'productie', voor: '34', n: 'Afschrijving per jaar', f: '(aanschafprijs − restwaarde) : aantal jaren', v: '(€ 5.000 − € 1.000) : 4 = € 1.000 per jaar.',
    s: [["Een bedrijf koopt een machine van € 20.000. Na 5 jaar is die nog € 5.000 waard. Hoeveel wordt de machine per jaar minder waard?", "(€ 20.000 − € 5.000) : 5 = € 3.000"], ["Een bezorgbus kost € 30.000. Na 6 jaar is de restwaarde € 6.000. Hoeveel schrijft het bedrijf elk jaar af?", "(€ 30.000 − € 6.000) : 6 = € 4.000"]] },
  { o: 'productie', voor: 'gt', n: 'Bezettingsgraad', f: 'productie : productiecapaciteit × 100', v: '800 : 1.000 × 100 = 80%.',
    s: [["Een fabriek kan 2.000 fietsen per maand maken, maar maakt er nu 1.500. Hoeveel procent van de capaciteit wordt gebruikt?", "1.500 : 2.000 × 100 = 75%"], ["Een drukkerij kan 500 boeken per dag drukken. Vandaag zijn het er 450. Wat is de bezettingsgraad?", "450 : 500 × 100 = 90%"]] },
  { o: 'loon', n: 'Loon', f: 'uurloon × aantal uren', v: '€ 8 × 10 uur = € 80.',
    s: [["Je werkt 12 uur in de supermarkt en verdient € 7 per uur. Hoeveel loon krijg je?", "€ 7 × 12 = € 84"], ["Je past 5 uur op en krijgt € 6 per uur. Hoeveel verdien je?", "€ 6 × 5 = € 30"]] },
  { o: 'loon', n: 'Nettoloon', f: 'brutoloon − belasting en premies', v: '€ 2.400 − € 500 = € 1.900.',
    s: [["Een werknemer verdient € 2.800 bruto. Daar gaat € 600 aan belasting en premies af. Hoeveel komt er op de bankrekening?", "€ 2.800 − € 600 = € 2.200"], ["Op een loonstrook staat € 1.500 brutoloon en € 200 aan belasting en premies. Wat is het nettoloon?", "€ 1.500 − € 200 = € 1.300"]] },
  { o: 'loon', n: 'Vakantiegeld', f: 'brutoloon per jaar : 100 × 8', v: '20.000 : 100 × 8 = € 1.600.',
    s: [["Een kapper verdient € 25.000 bruto per jaar. Hoeveel vakantiegeld krijgt de kapper?", "€ 25.000 : 100 × 8 = € 2.000"], ["Je verdient met je bijbaan € 3.000 bruto in een jaar. In mei krijg je vakantiegeld. Hoeveel is dat?", "€ 3.000 : 100 × 8 = € 240"]] },
  { o: 'sparen-lenen', n: 'Rente per jaar', f: 'spaargeld : 100 × rentepercentage', v: '2% over € 500 is 500 : 100 × 2 = € 10.',
    s: [["Je hebt € 800 op je spaarrekening. De rente is 2% per jaar. Hoeveel euro krijg je er in een jaar bij?", "€ 800 : 100 × 2 = € 16"], ["Op een spaarrekening staat een heel jaar € 1.500. De bank geeft 1% rente. Hoeveel rente is dat?", "€ 1.500 : 100 × 1 = € 15"]] },
  { o: 'sparen-lenen', n: 'Kredietkosten', f: 'alles wat je terugbetaalt − het geleende bedrag', v: '€ 540 − € 500 = € 40.',
    s: [["Je leent € 1.000. In totaal betaal je € 1.150 terug. Hoeveel kost de lening je extra?", "€ 1.150 − € 1.000 = € 150"], ["Je koopt een telefoon van € 600 op afbetaling. Alles bij elkaar betaal je € 680 terug. Wat zijn de kredietkosten?", "€ 680 − € 600 = € 80"]] },
  { o: 'budget', n: 'Wat houd je over?', f: 'inkomsten − uitgaven', v: '€ 300 − € 220 = € 80.',
    s: [["Je krijgt deze maand € 180 binnen en geeft € 130 uit. Hoeveel kun je sparen?", "€ 180 − € 130 = € 50"], ["Een gezin heeft € 3.200 inkomsten en € 2.900 uitgaven. Hoeveel geld is er aan het eind van de maand over?", "€ 3.200 − € 2.900 = € 300"]] },
  { o: 'budget', n: 'Reserveren per maand', f: '(aanschafprijs − restwaarde) : aantal maanden', v: '(€ 700 − € 100) : 48 = € 12,50 per maand.',
    s: [["Je koopt een scooter van € 1.800. Na 48 maanden krijg je er nog € 360 voor. Hoeveel moet je elke maand opzijzetten voor een nieuwe?", "(€ 1.800 − € 360) : 48 = € 30"], ["Een wasmachine kost € 600 en gaat 60 maanden mee. Daarna is hij niets meer waard. Hoeveel leg je per maand opzij?", "(€ 600 − € 0) : 60 = € 10"]] },
  { o: 'budget', n: 'Kosten per kilometer', f: 'totale kosten : aantal kilometers', v: '€ 400 : 2.000 = € 0,20 per kilometer.',
    s: [["Een auto kost in een jaar € 3.600. De eigenaar rijdt 12.000 kilometer. Wat kost één kilometer?", "€ 3.600 : 12.000 = € 0,30"], ["Je scooter kost € 500 per jaar. Je rijdt er 2.500 kilometer mee. Hoeveel betaal je per kilometer?", "€ 500 : 2.500 = € 0,20"]] },
  { o: 'wisselkoersen', voor: '34', n: 'Van euro naar vreemd geld', f: 'bedrag in euro × koers', v: '€ 100 × 1,10 = 110 dollar.',
    s: [["Je gaat naar Amerika en wisselt € 200. Voor € 1 krijg je 1,10 dollar. Hoeveel dollar krijg je?", "€ 200 × 1,10 = 220 dollar"], ["Je wisselt € 50 voor je reis naar Engeland. De koers is € 1 = 0,80 pond. Hoeveel pond krijg je?", "€ 50 × 0,80 = 40 pond"]] },
  { o: 'wisselkoersen', voor: '34', n: 'Van vreemd geld naar euro', f: 'bedrag in vreemd geld : koers', v: '110 dollar : 1,10 = € 100.',
    s: [["Een trui in New York kost 55 dollar. Voor € 1 krijg je 1,10 dollar. Hoeveel euro kost de trui?", "55 : 1,10 = € 50"], ["Je hebt na je vakantie nog 24 pond over. De koers is € 1 = 0,80 pond. Hoeveel euro krijg je terug?", "24 : 0,80 = € 30"]] },
  { o: 'indexcijfers', voor: 'gt', n: 'Indexcijfer', f: 'bedrag nu : bedrag in het basisjaar × 100', v: '€ 2,40 : € 2,00 × 100 = 120.',
    s: [["In het basisjaar kostte een brood € 2,00. Nu kost het € 2,50. Wat is het indexcijfer van nu?", "€ 2,50 : € 2,00 × 100 = 125"], ["Een bioscoopkaartje kostte in het basisjaar € 10. Nu is dat € 13. Je wilt de prijs als indexcijfer. Hoe reken je dat uit?", "€ 13 : € 10 × 100 = 130"]] },
  { o: 'indexcijfers', voor: 'gt', n: 'Ongewogen gemiddeld indexcijfer', f: 'alle indexcijfers optellen : aantal', v: '(110 + 100) : 2 = 105.',
    s: [["De indexcijfers van voeding, kleding en vervoer zijn 108, 102 en 105. Alle drie tellen even zwaar mee. Wat is het gemiddelde?", "(108 + 102 + 105) : 3 = 105"], ["Twee artikelen hebben indexcijfer 120 en 110. Er zijn geen gewichten. Wat is het gemiddelde indexcijfer?", "(120 + 110) : 2 = 115"]] },
  { o: 'indexcijfers', voor: 'gt', n: 'Gewogen gemiddeld indexcijfer', f: 'indexcijfer × gewicht, alles optellen, en dan : som van de gewichten', v: '(110 × 3 + 100 × 1) : 4 = 107,5.',
    s: [["Wonen heeft indexcijfer 110 en gewicht 6. Kleding heeft indexcijfer 100 en gewicht 4. Wat is het gemiddelde indexcijfer?", "(110 × 6 + 100 × 4) : 10 = 106"], ["Een gezin geeft veel meer uit aan voeding dan aan reizen. Voeding: index 120, gewicht 3. Reizen: index 108, gewicht 1. Hoe reken je het gemiddelde uit?", "(120 × 3 + 108 × 1) : 4 = 117"]] },
  { o: 'indexcijfers', voor: 'gt', n: 'Verandering van je koopkracht', f: 'loonstijging in % − inflatie in % (ongeveer)', v: '5% − 3% = 2% erbij.',
    s: [["Je loon stijgt dit jaar met 4%. De prijzen stijgen gemiddeld met 3%. Hoeveel procent kun je ongeveer meer kopen?", "4 − 3 = 1%"], ["De inflatie is 5%. De lonen gaan 2% omhoog. Wat gebeurt er ongeveer met de koopkracht?", "2 − 5 = −3%"]] },
  { o: 'landen', voor: '34', n: 'Handelsoverschot', f: 'export − import', v: '€ 300 miljard − € 250 miljard = € 50 miljard.',
    s: [["Een land verkoopt voor € 500 miljard aan het buitenland en koopt daar voor € 420 miljard. Hoe groot is het overschot?", "€ 500 − € 420 = € 80 miljard"], ["De export van een land is € 90 miljard en de import € 75 miljard. Hoeveel miljard komt er meer binnen dan eruit gaat?", "€ 90 − € 75 = € 15 miljard"]] },
  { o: 'landen', voor: '34', n: 'Exportquote', f: 'export : nationaal inkomen × 100', v: '400 miljard : 500 miljard × 100 = 80%.',
    s: [["Een land verdient € 800 miljard per jaar. De export is € 600 miljard. Hoe groot is de export in procenten van het nationaal inkomen?", "€ 600 : € 800 × 100 = 75%"], ["Het nationaal inkomen is € 200 miljard. Het land verkoopt voor € 50 miljard aan het buitenland. Wat is de exportquote?", "€ 50 : € 200 × 100 = 25%"]] },
  { o: 'landen', voor: '34', n: 'Importquote', f: 'import : nationaal inkomen × 100', v: '350 miljard : 500 miljard × 100 = 70%.',
    s: [["Een land koopt voor € 240 miljard in het buitenland. Het nationaal inkomen is € 400 miljard. Hoe groot is de import in procenten van het nationaal inkomen?", "€ 240 : € 400 × 100 = 60%"], ["Het nationaal inkomen is € 500 miljard. De import is € 150 miljard. Wat is de importquote?", "€ 150 : € 500 × 100 = 30%"]] },
  { o: 'landen', voor: '34', n: 'Dekkingsgraad', f: 'export : import × 100', v: '300 miljard : 250 miljard × 100 = 120%.',
    s: [["Een land exporteert voor € 180 miljard en importeert voor € 200 miljard. Hoeveel procent van de import wordt betaald met de export?", "€ 180 : € 200 × 100 = 90%"], ["De export is € 330 miljard en de import € 300 miljard. Wat is de dekkingsgraad?", "€ 330 : € 300 × 100 = 110%"]] },
  { o: 'landen', voor: '34', n: 'Inkomen per hoofd', f: 'nationaal inkomen : aantal inwoners', v: '€ 600 miljard : 20 miljoen = € 30.000.',
    s: [["Een land verdient € 400 miljard per jaar en heeft 10 miljoen inwoners. Hoeveel is dat gemiddeld per persoon?", "400.000 miljoen : 10 miljoen = € 40.000"], ["Een land verdient € 300 miljard per jaar en heeft 15 miljoen inwoners. Je wilt het vergelijken met een kleiner land. Hoeveel is het gemiddelde inkomen per inwoner?", "300.000 miljoen : 15 miljoen = € 20.000"]] },
  { o: 'landen', voor: '34', n: 'Accijns in procenten', f: 'accijns : prijs × 100', v: '€ 1 : € 2,50 × 100 = 40%.',
    s: [["Een liter benzine kost € 2,00. Daarvan is € 0,80 accijns. Hoeveel procent van de prijs is accijns?", "€ 0,80 : € 2,00 × 100 = 40%"], ["In een fles van € 15 zit € 6 accijns. Welk deel van de prijs is accijns, in procenten?", "€ 6 : € 15 × 100 = 40%"]] },
  { o: 'landen', voor: 'gt', n: 'Begrotingstekort', f: 'uitgaven van de overheid − ontvangsten', v: '€ 420 miljard − € 400 miljard = € 20 miljard.',
    s: [["De overheid geeft € 430 miljard uit en ontvangt € 415 miljard. Hoeveel komt de overheid tekort?", "€ 430 − € 415 = € 15 miljard"], ["De overheid ontvangt € 390 miljard, vooral uit belastingen. De uitgaven zijn € 400 miljard. Hoe groot is het begrotingstekort?", "€ 400 − € 390 = € 10 miljard"]] },
  { o: 'landen', voor: 'gt', n: 'Staatsschuldquote', f: 'staatsschuld : bbp × 100', v: '500 miljard : 1.000 miljard × 100 = 50%.',
    s: [["Een land heeft € 450 miljard schuld. Het bbp is € 900 miljard. Hoe groot is de schuld in procenten van het bbp?", "€ 450 : € 900 × 100 = 50%"], ["De staatsschuld is € 600 miljard en het bbp € 1.000 miljard. Een land wil weten of het onder de 60% blijft. Wat reken je uit?", "€ 600 : € 1.000 × 100 = 60%"]] },
];

// Een ronde van 10 situaties: welke formule past erbij? niveau = '2', 'bk' of 'gt'. Wat al geweest is, komt achteraan.
const FORMULE_RONDE = (() => {
  // Deze formules kunnen allebei kloppen en staan daarom nooit samen bij één vraag.
  const NIET_SAMEN = [
    ["Deel van een bedrag", "Btw in euro's", "Vakantiegeld", "Rente per jaar"],
    ["Hoeveel procent is het?", "Verandering in procenten", "Marktaandeel", "Bezettingsgraad", "Exportquote", "Importquote", "Dekkingsgraad", "Accijns in procenten", "Staatsschuldquote", "Indexcijfer"],
    ["Winst", "Nettowinst"], ["Reserveren per maand", "Afschrijving per jaar"], ["Kostprijs", "Kosten per kilometer", "Loonkosten per product"],
  ];
  const botst = (a, b) => NIET_SAMEN.some(([x, ...rest]) => (a.n === x && rest.includes(b.n)) || (b.n === x && rest.includes(a.n)));
  const hussel = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const lijst = (niveau) => FORMULES.filter((f) => !f.voor || (niveau === '2' ? f.voor === '2' : f.voor === '34' || f.voor === niveau));
  let gehad = [];
  const ronde = (niveau) => {
    const alle = lijst(niveau), uit = [];
    const situaties = hussel(alle.flatMap((f) => f.s.map(([tekst, zo]) => ({ f, tekst, zo })))).sort((a, b) => gehad.indexOf(a.tekst) - gehad.indexOf(b.tekst));
    for (const x of situaties) if (uit.length < 10 && !uit.some((y) => y.f === x.f)) uit.push(x);
    gehad = [...gehad.filter((t) => !uit.some((x) => x.tekst === t)), ...uit.map((x) => x.tekst)];
    return hussel(uit).map(({ f, tekst, zo }) => {
      // Twee foute antwoorden uit hetzelfde onderwerp en de rest van elders.
      const kan = hussel(alle.filter((x) => x !== f && !botst(x, f))), dicht = kan.filter((x) => x.o === f.o).slice(0, 2);
      const opties = hussel([f, ...[...dicht, ...kan.filter((x) => x.o !== f.o)].slice(0, 3)]).map((x) => x.f);
      return { soort: 'Welke formule past hierbij?', tekst, opties, goed: f.f, gt: f.voor === 'gt', hulp: `Dit zoek je: ${f.n.replace(/\?$/, '').replace(/^./, (l) => l.toLowerCase())}.`, uitleg: `${f.n.replace(/\?$/, '')}: ${f.f}. Hier is dat: ${zo}.` };
    });
  };
  return { lijst, ronde };
})();
