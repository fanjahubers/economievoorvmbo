// Eindtermenkaart (pagina #/eindtermen, voor docenten). De lessen komen vanzelf uit ideeen.js, via het veld 'doelen'.
// De namen van de eindtermen en kerndoelen staan in DOELEN in app.js.
// groepen: de volgorde op de pagina.
// oefen: oefenstof per code. Voor examenonderwerpen komen de links uit 'oefen' in examenstof.js (stof = de slug daar);
//        extra = links die daar niet staan. Eigen koppeling, geen officiële.
const EINDTERMENKAART = {
  // Volgorde van de lessen binnen een eindterm: eerst de uitleg, dan oefenen en toepassen.
  volgorde: ['Theorieles', 'Rekenles', 'Praktische opdracht', 'Spel', 'Escaperoom', 'Actueel', 'Lesopening', 'Werkvorm'],
  // Korte namen voor de knoppen bovenaan; zonder korte naam staat er de naam uit DOELEN.
  kort: { 'EC/K/2': 'Basisvaardigheden', 'EC/K/3': 'Leervaardigheden en rekenen', 'EC/V/2': 'Zelfstandig informatie verwerken', '27A': 'De Nederlandse economie', '10A': 'Rekenen met getallen', '17A': 'Wiskunde in het dagelijks leven', '23A': 'Veilig omgaan met data en privacy' },
  groepen: {
    eindtermen: [
      ['Kerndeel', ['EC/K/1', 'EC/K/2', 'EC/K/3', 'EC/K/4A', 'EC/K/4B', 'EC/K/5A', 'EC/K/5B', 'EC/K/6', 'EC/K/7', 'EC/K/8']],
      ['Verrijkingsdeel, alleen gt', ['EC/V/1', 'EC/V/2', 'EC/V/3']],
    ],
    kerndoelen: [
      ['Rekenen en wiskunde', ['10A', '17A']],
      ['Digitale geletterdheid', ['23A']],
      ['Mens en maatschappij', ['27A', '27B']],
    ],
  },
  oefen: {
    'EC/K/3': { stof: 'vaardigheden' },
    'EC/K/4A': { stof: 'consumeren' },
    'EC/K/4B': { extra: [['#/rekentrainer/wisselkoersen', 'Reken met wisselkoersen'], ['#/begrippen/verzekering', 'Begrip: verzekering'], ['#/begrippen/consumentenbond', 'Begrip: Consumentenbond']] },
    'EC/K/5A': { stof: 'produceren', extra: [['#/begrippenquiz/arbeid-inkomen', 'Quiz: arbeid en inkomen']] },
    'EC/K/6': { stof: 'overheid' },
    'EC/K/7': { stof: 'internationaal' },
    'EC/K/8': { extra: [['#/begrippen/extern-effect', 'Begrip: extern effect'], ['#/begrippen/milieuschade', 'Begrip: milieuschade'], ['#/begrippen/milieuheffing', 'Begrip: milieuheffing'], ['#/begrippen/recyclen', 'Begrip: recyclen']] },
    'EC/V/1': { stof: 'verrijking' },
    'EC/V/3': { extra: [['#/oefenexamen/alles', 'Maak een heel oefenexamen']] },
    '27A': { extra: [['#/begrippenquiz/markt-prijs', 'Quiz: markt en prijs'], ['#/begrippenquiz/overheid', 'Quiz: overheid'], ['#/begrippenquiz/internationale-handel', 'Quiz: internationale handel']] },
    '27B': { extra: [['#/begrippenquiz/consumeren', 'Quiz: consumeren'], ['#/rekentrainer/budget', 'Reken met je budget']] },
    '10A': { extra: [['#/rekentrainer/procenten', 'Reken met procenten en korting'], ['#/rekentrainer/verandering', 'Reken met verandering in procenten']] },
    '17A': { extra: [['#/rekentrainer/loon', 'Reken met loon'], ['#/rekentrainer/winst', 'Reken met omzet, kosten en winst']] },
    '23A': { extra: [['#/begrippen/phishing', 'Begrip: phishing'], ['#/begrippen/geldezel', 'Begrip: geldezel']] },
  },
};
