// Leertips en examentips voor leerlingen (pagina economievoorvmbo.nl/leertips).
// Afspraak: alles in eigen woorden, met een link naar de bron. Geen teksten, plaatjes of examenvragen overnemen.
const LEERTIPS = {
  leren: [
    { titel: 'Test jezelf', tekst: 'Leg je boek weg en probeer te vertellen wat je nog weet. Dat is lastiger dan lezen, maar juist daardoor onthoud je het beter.',
      doe: ['#/begrippenquiz', 'Speel een ronde van de quiz'], bron: 'test-jezelf-door-kennis-op-je-geheugen-op-te-halen-retrieval-practice' },
    { titel: 'Leer liever vaak kort dan één keer lang', tekst: 'Vier keer een kwartier op verschillende dagen werkt beter dan een uur op de avond voor de toets. Begin dus op tijd en herhaal oude stof.',
      doe: ['#/begrippen', 'Leer vandaag vijf begrippen'], bron: 'gespreid-herhalen-spaced-practice' },
    { titel: 'Wissel onderwerpen af', tekst: 'Maak niet tien dezelfde sommen achter elkaar. Als alles door elkaar staat, leer je ook kiezen welke aanpak je nodig hebt. Net als op een toets.',
      doe: ['#/rekentrainer/alles', 'Oefen sommen door elkaar'], bron: 'wissel-onderwerpen-af-bij-het-leren-interleaved-practice' },
    { titel: 'Leg het uit aan iemand anders', tekst: 'Vertel thuis of aan een klasgenoot wat bijvoorbeeld inflatie is. Loop je vast? Dan weet je precies wat je nog moet leren.',
      bron: 'leg-het-een-ander-uit' },
    { titel: 'Lees niet steeds dezelfde tekst', tekst: 'Na drie keer lezen komt de tekst je bekend voor, maar dan ken je hem nog niet. Maak liever vragen over de tekst en beantwoord ze zonder te spieken.',
      bron: 'lees-niet-steeds-dezelfde-tekst' },
    { titel: 'Leg je telefoon ver weg', tekst: 'In een andere kamer is het best. Dan hoef je er niet steeds aan te denken en ben je sneller klaar.',
      bron: 'leg-je-telefoon-ver-weg' },
    { titel: 'Werk in blokjes van 25 minuten', tekst: 'Dit heet de pomodorotechniek. Zet een timer op 25 minuten en werk aan één ding. Neem daarna 5 minuten pauze. Na vier blokjes neem je een langere pauze, van ongeveer een kwartier. Lukt 25 minuten nog niet? Begin dan met 15.',
      bron: 'neem-na-25-minuten-pauze' },
  ],
  // bron: 'me' = Mijn Eindexamen (tips), 'sy' = syllabus economie vmbo 2027, leeg = eigen tip
  examen: [
    { titel: 'Schrijf altijd je berekening op', tekst: 'Wordt er om een berekening of uitleg gevraagd? Dan krijg je voor alleen het goede antwoord geen punten.', bron: 'me' },
    { titel: 'Begin bij de vraag, niet bij de tekst', tekst: 'Kijk eerst wat je moet doen. Zoek daarna in de tekst, tabel of grafiek alleen op wat je daarvoor nodig hebt.', bron: 'me' },
    { titel: 'Geef precies wat er gevraagd wordt', tekst: 'Staat er "noem twee gevolgen", geef er dan twee. Een derde antwoord telt niet mee.', bron: 'me' },
    { titel: 'Weet door welk getal je deelt', tekst: 'Bij een stijging of daling deel je altijd door het oude getal: (nieuw − oud) : oud × 100. Dit gaat vaak mis.', doe: ['#/rekentrainer/verandering', 'Oefen dit in de rekentrainer'] },
    { titel: 'Let op hoe je moet afronden', tekst: 'Rond pas aan het eind af, en doe het zoals het in de vraag staat. Zet ook de eenheid erbij: euro, procent of aantal.', bron: 'sy' },
    { titel: 'Bekijk eerst de assen van een grafiek', tekst: 'Wat staat er onder en wat staat er links? Gaat het om euro\'s, procenten of indexcijfers? Lees dan pas de lijn af.', bron: 'sy' },
    { titel: 'Haal lastige paren uit elkaar', tekst: 'Afzet en omzet, brutowinst en nettowinst, import en export, directe en indirecte belasting. Schrijf van elk het verschil in één zin op.', doe: ['#/begrippenquiz', 'Oefen met de begrippenquiz'] },
    { titel: 'Maak je uitleg af', tekst: 'Gebruik bij "leg uit" de woorden doordat en daardoor. Bijvoorbeeld: doordat de rente stijgt, wordt lenen duurder. Daardoor lenen mensen minder.' },
    { titel: 'Vul altijd iets in', tekst: 'Twijfel je lang? Sla de vraag over en kom later terug. Laat een meerkeuzevraag nooit leeg.', bron: 'me' },
  ],
  stof: [
    // [naam op deze site, naam in het examenprogramma, code, alleen voor]
    ['Consumeren, geld en banken', 'Consumptie', 'K/4A'],
    ['Werken, produceren en ondernemen', 'Arbeid en productie', 'K/5A'],
    ['De overheid', 'Overheid en bestuur', 'K/6', 'alleen GL en TL'],
    ['Internationale handel en ontwikkeling', 'Internationale ontwikkelingen', 'K/7'],
    ['Staatsschuld, inflatie en markten', 'Verrijkingsstof', 'V/1', 'alleen GL en TL'],
    ['Rekenen, grafieken en uitleggen', 'Vaardigheden', 'K/3 en V/3'],
  ],
};
