/* Mijn kraam: de schermen. De regels staan in regels.js, de tekeningen in tekening.js. */
const vak = document.getElementById('scherm');
const RECORD = 'mijn-kraam-record', KLAS = 'mijn-kraam-klas';
let s, klas = '2', klok = [];

const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const lees = () => Number(haal(`${RECORD}-${klas}`)) || 0, bewaar = (n) => zet(`${RECORD}-${klas}`, n);
if (NIVEAUS[haal(KLAS)]) klas = haal(KLAS);
const waarvan = (u) => PRODUCTEN[u.product], hoofd = (w) => w[0].toUpperCase() + w.slice(1);
const $ = (q) => vak.querySelector(q);

function toon(html) {
  vak.innerHTML = html;
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const balk = () => `<div class="balk"><span>Dag ${s.dag + 1} van ${REGELS.dagen}</span><span class="kas">In kas: ${euro(s.kas)}</span>${OPNIEUW}</div>`;

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn kraam</span></nav>`;

/* Halverwege opnieuw beginnen, met een controlevraag. */
const OPNIEUW = `<button type="button" class="opnieuw" aria-label="Opnieuw beginnen" title="Opnieuw beginnen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v5h5M5.5 10a7.5 7.5 0 1 1 -1 4.5"/></svg></button>`;
vak.addEventListener('click', (e) => {
  if (!e.target.closest('.opnieuw')) return;
  const d = document.createElement('dialog');
  d.innerHTML = `<h2>Opnieuw beginnen?</h2><p>Dit spel stopt dan.</p><button data-ja>Opnieuw beginnen</button><button class="wit">Verder spelen</button><button class="tekstknop" data-games>Naar alle games</button>`;
  document.body.append(d);
  d.onclick = (k) => { if (k.target.tagName !== 'BUTTON') return; d.close(); if (k.target.dataset.games !== undefined) location.href = ALLE; if (k.target.dataset.ja !== undefined) start(); };
  d.onclose = () => d.remove();
  d.showModal();
});

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const n = NIVEAUS[klas], winst = n.markt ? 'nettowinst' : 'winst';
  const stap = [
    { beeld: wereld('zon', [], '', false, false, 'limonade'), kop: 'Kijk naar het weer', tekst: 'Elke dag zie je het weer en hoeveel mensen je verwacht. Bij zon wil iedereen limonade, bij regen iets warms.' },
    { beeld: '<div class="kaart"><div class="kiezer"><b>Limonade</b><span></span><output>30</output><span></span></div><div class="kiezer"><b>Prijs</b><span></span><output>€\u00a02</output><span></span></div></div>', kop: 'Kies hoeveel en welke prijs', tekst: 'Wat je niet verkoopt, gooi je weg. Is je prijs te hoog? Dan lopen mensen door.' },
    { beeld: wereld('wolk', ['bord'], '', false, false, 'tosti'), kop: 'Reken je dag uit', tekst: `Na elke dag maak je één som. In één keer goed: ${euro(REGELS.bonus)} bonus. Je mag de rekenmachine gebruiken.` },
    { beeld: wereld('zon', ['bord', 'parasol'], '', false, false, 'limonade'), kop: `Maak zoveel mogelijk ${winst}`, tekst: `Je hebt ${REGELS.dagen} dagen. Met een reclamebord of parasol trek je meer klanten.${n.gooit ? ' Om de dag gooi je met de dobbelsteen: pech, geluk of niks.' : ''}` },
  ];
  let i = 0;
  const einde = () => { zet('mijn-kraam-uitleg', '1'); klaar(); };
  const laat = () => {
    const x = stap[i], laatste = i === stap.length - 1;
    toon(`${x.beeld}<h1>${x.kop}</h1><p>${x.tekst}</p><div class="stippen" role="img" aria-label="Stap ${i + 1} van ${stap.length}">${stap.map((_, j) => `<i class="${j === i ? 'nu' : ''}"></i>`).join('')}</div>
      <button id="ga">${laatste ? 'Begrepen' : 'Volgende'}</button>${laatste ? '' : '<button id="over" class="tekstknop">Sla over</button>'}`);
    $('#ga').onclick = () => { if (laatste) return einde(); i++; laat(); };
    if (!laatste) $('#over').onclick = einde;
  };
  laat();
}

function start() {
  klok.forEach(clearTimeout);
  const r = lees(), n = NIVEAUS[klas];
  toon(`${TERUG}${wereld('zon', [])}<h1>Mijn kraam</h1>
    <div class="klassen" role="group" aria-label="Kies je klas">${['2', 'bk', 'gt', 'bk4', 'gt4'].map((k) => `<button data-k="${k}" aria-pressed="${k === klas}">${NIVEAUS[k].naam}</button>`).join('')}</div>
    <p>Je hebt ${euro(n.start)} en een limonadekraam. Hoeveel ${n.markt ? 'nettowinst' : 'winst'} maak jij in ${REGELS.dagen} dagen?${n.doel ? ` Je doel is ${euro(n.doel)}. Dat lukt niet altijd.` : ''}</p>
    ${r ? `<p class="kop"><b>Jouw record: ${euro(r)}</b></p>` : ''}<button id="ga">Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button>`);
  vak.querySelectorAll('[data-k]').forEach((k) => { k.onclick = () => { klas = k.dataset.k; zet(KLAS, klas); start(); $(`[data-k="${klas}"]`).focus(); }; });
  $('#uitleg').onclick = () => rondleiding(start);
  const begin = () => {
    s = { n, dag: 0, kas: n.start, dagen: maakDagen(Math.random, klas), sommen: maakSommen(Math.random, klas), extras: [], product: 'limonade', bekers: 30, wens: 30, prijs: n.markt ? 2.5 : 2, verslag: [], fouten: new Set(), ineens: 0, geleend: false };
    kies();
  };
  $('#ga').onclick = () => { if (haal('mijn-kraam-uitleg')) begin(); else rondleiding(begin); };
}

function kies() {
  const dag = s.dagen[s.dag], g = s.verslag.at(-1);
  const keus = Object.keys(PRODUCTEN).filter((k) => s.dag >= PRODUCTEN[k].vanaf), wat = () => PRODUCTEN[s.product];
  let nieuw = [], hulp = false, lening = false;
  const ziek = !!dag.worp?.ziek;
  const kas = () => s.kas + (lening ? REGELS.lening : 0);
  const vast = () => huurVan(dag) + (dag.worp?.reparatie || 0) + (hulp || ziek ? loonVan(dag) : 0) + nieuw.reduce((n, x) => n + REGELS.extra[x].prijs, 0);
  const max = (k = s.product) => Math.min(REGELS.maxBekers, Math.floor((kas() - vast()) / PRODUCTEN[k].inkoop / REGELS.stap) * REGELS.stap);
  /* Bij wisselen blijft het verschil tussen inkoopprijs en prijs gelijk. */
  const wissel = (k) => { s.prijs += PRODUCTEN[k].inkoop - wat().inkoop; s.product = k; };
  if (max() < REGELS.stap) wissel('limonade');
  const teKoop = s.dag || s.n.btw ? Object.keys(REGELS.extra).filter((x) => !s.extras.includes(x)) : [];
  const knop = (x, naam, tekst, prijs) => `<button class="extra" data-x="${x}" aria-pressed="false"><span><b>${naam}</b>${tekst}</span><b>${prijs}</b></button>`;
  toon(`${balk()}<div id="beeld"></div>
    <div><h1>${REGELS.weer[dag.weer].naam}</h1><p>${dag.nieuws ? dag.nieuws.tekst + ' ' : ''}<b id="drukte"></b></p>
    ${dag.worp && dag.worp.soort !== 'niks' ? `<p class="worp ${dag.worp.soort}"><b>${dag.worp.naam}:</b> ${dag.worp.kort}</p>` : ''}
    ${dag.ander ? '<p>De andere kraam verkoopt hetzelfde voor <b id="ander"></b>.</p>' : ''}
    ${g ? `<p class="zacht">Gisteren: ${g.verkocht} ${g.verkocht === 1 ? waarvan(g).een : waarvan(g).wat} voor ${euro(g.prijs)}${g.gemist ? ', uitverkocht' : g.over ? `, ${g.over} over` : ''}.</p>` : ''}</div>
    ${keus.length > 1 ? `<div class="klassen" role="group" aria-label="Wat verkoop je vandaag?">${keus.map((k) => `<button data-p="${k}">${PRODUCTEN[k].naam}${PRODUCTEN[k].vanaf === s.dag ? '<span class="nieuw">nieuw</span>' : ''}</button>`).join('')}</div>` : ''}
    <div class="kaart">
      <div class="kiezer"><span><b id="soort"></b><br><span class="zacht" id="per"></span></span><button id="bmin" aria-label="Minder inkopen">−</button><output id="b"></output><button id="bplus" aria-label="Meer inkopen">+</button></div>
      <p id="krap" role="status"></p>
      <div class="kiezer"><span><b>Prijs</b>${s.n.btw ? `<br><span class="zacht">met ${REGELS.btw}% btw</span>` : ''}</span><button id="pmin" aria-label="Lagere prijs">−</button><output id="p"></output><button id="pplus" aria-label="Hogere prijs">+</button></div>
    </div>
    ${s.n.markt && !ziek ? knop('hulp', 'Hulp voor vandaag', `Alleen verkoop je er hooguit ${REGELS.alleen}`, euro(REGELS.loon)) : ''}
    ${teKoop.map((x) => knop(x, REGELS.extra[x].naam, REGELS.extra[x].tekst, euro(REGELS.extra[x].prijs))).join('')}
    ${s.n.btw && !s.dag ? knop('lening', `${euro(REGELS.lening)} lenen`, `Na dag ${REGELS.dagen} betaal je ${euro(REGELS.terug)} terug`, `+ ${euro(REGELS.lening)}`) : ''}
    <p class="zacht">${dag.worp?.gratis ? 'De huur van je plek is vandaag gratis.' : `De huur van je plek is ${euro(dag.huur)} per dag.`} Wat overblijft, gooi je weg.</p>
    <button id="open">Open je kraam</button>`);
  const teken = () => {
    const ex = [...s.extras, ...nieuw], n = verwacht(dag, ex);
    /* wens = wat de leerling koos. Is er te weinig geld, dan zakt het aantal tijdelijk en staat erbij waarom. */
    s.bekers = Math.max(REGELS.stap, Math.min(s.wens, max()));
    $('#krap').textContent = s.bekers >= max() && max() < REGELS.maxBekers ? `Je hebt geld voor hooguit ${max()} ${wat().meer}.` : '';
    $('#beeld').innerHTML = wereld(dag.weer, ex, '', false, hulp || ziek, s.product, ziek);
    $('#soort').textContent = hoofd(wat().meer); $('#per').textContent = `Inkoop ${euro(wat().inkoop)}`;
    if (dag.ander) $('#ander').textContent = euro(wat().inkoop + dag.ander);
    $('.kas').textContent = `In kas: ${euro(kas())}`;
    $('#drukte').textContent = `Verwacht: ${n - 5} tot ${n + 5} mensen.`;
    $('#b').textContent = s.bekers; $('#p').textContent = euro(s.prijs);
    $('#bmin').disabled = s.bekers <= REGELS.stap; $('#bplus').disabled = s.bekers >= max();
    $('#pmin').disabled = s.prijs <= wat().inkoop; $('#pplus').disabled = s.prijs >= wat().inkoop + (REGELS.koopt.length - 1) / 2;
    vak.querySelectorAll('[data-p]').forEach((k) => { k.setAttribute('aria-pressed', k.dataset.p === s.product); k.disabled = max(k.dataset.p) < REGELS.stap; });
    vak.querySelectorAll('.extra').forEach((k) => {
      const x = k.dataset.x, aan = x === 'hulp' ? hulp : x === 'lening' ? lening : nieuw.includes(x), rest = kas() - vast() - REGELS.stap * wat().inkoop;
      k.setAttribute('aria-pressed', aan);
      /* De lening kan niet meer uit als je het geleende geld al nodig hebt. */
      k.disabled = x === 'lening' ? aan && rest < REGELS.lening : !aan && rest < (x === 'hulp' ? REGELS.loon : REGELS.extra[x].prijs);
    });
  };
  vak.querySelectorAll('[data-p]').forEach((k) => { k.onclick = () => { wissel(k.dataset.p); teken(); }; });
  $('#bmin').onclick = () => { s.wens = s.bekers - REGELS.stap; teken(); };
  $('#bplus').onclick = () => { s.wens = s.bekers + REGELS.stap; teken(); };
  $('#pmin').onclick = () => { s.prijs -= 0.5; teken(); };
  $('#pplus').onclick = () => { s.prijs += 0.5; teken(); };
  vak.querySelectorAll('.extra').forEach((k) => { k.onclick = () => { const x = k.dataset.x; if (x === 'hulp') hulp = !hulp; else if (x === 'lening') lening = !lening; else nieuw = nieuw.includes(x) ? nieuw.filter((y) => y !== x) : [...nieuw, x]; teken(); }; });
  $('#open').onclick = () => {
    s.extras.push(...nieuw);
    s.kas = kas();
    if (lening) s.geleend = true;
    markt(speelDag(dag, { bekers: s.bekers, prijs: s.prijs, extras: s.extras, nieuw, niveau: klas, hulp, product: s.product }));
  };
  teken();
}

function markt(u) {
  const dag = s.dagen[s.dag], aantal = 10, duur = 4.2, tussen = 0.75;
  const kopers = u.verkocht ? Math.max(1, Math.round(aantal * u.verkocht / u.klanten)) : 0;
  const mis = u.gemist ? Math.min(aantal - kopers, Math.max(1, Math.round(aantal * u.gemist / u.klanten))) : 0;
  const rij = [...schud([...Array(kopers).fill('koopt'), ...Array(aantal - kopers - mis).fill('door')], Math.random), ...Array(mis).fill('op')];
  /* Tekstballonnen: nooit bij twee mensen vlak na elkaar, anders vallen ze over elkaar. */
  let vorige = -3;
  const zin = (x, i) => {
    const tekst = i - vorige < 3 ? '' : x === 'op' ? (u.uitverkocht ? 'Al op? Jammer!' : 'Wat een rij!') : x === 'door' ? (u.prijs - waarvan(u).inkoop >= (u.ander ? dag.ander + 0.5 : 1.5) ? 'Te duur!' : '') : i % 2 ? 'Lekker!' : '';
    if (tekst) vorige = i;
    return tekst;
  };
  toon(`${balk()}${wereld(dag.weer, s.extras, rij.map((x, i) => loper(i + s.dag, x, zin(x, i), i * tussen, duur, u.product)).join(''), false, u.loon > 0 || !!dag.worp?.ziek, u.product, !!dag.worp?.ziek)}
    <h1>De kraam is open</h1><p class="groot" aria-live="off"><span id="tel">0</span> verkocht</p><button id="over" class="wit">Sla over</button>`);
  let gedaan = 0; klok = [];
  const klaar = () => { klok.forEach(clearTimeout); reken(u); };
  rij.forEach((x, i) => { if (x === 'koopt') klok.push(setTimeout(() => { gedaan++; $('#tel').textContent = Math.round(u.verkocht * gedaan / kopers); }, (i * tussen + duur * 0.45) * 1000)); });
  klok.push(setTimeout(klaar, (aantal * tussen + duur * 0.8) * 1000));
  $('#over').onclick = klaar;
}

const verloop = (u) => `Je verkocht ${u.verkocht} van de ${u.bekers} ${waarvan(u).wat} voor ${euro(u.prijs)}. ` +
  (u.gemist && u.uitverkocht ? `Daarna was je uitverkocht: ${u.gemist} ${u.gemist === 1 ? 'klant wilde' : 'klanten wilden'} nog ${waarvan(u).wil}. ` :
    u.gemist ? `${s.dagen[s.dag].worp?.ziek ? 'Je hulp kon alleen de drukte niet aan' : 'Alleen kon je de drukte niet aan'}: ${u.gemist} ${u.gemist === 1 ? 'klant liep' : 'klanten liepen'} weg. ` : '') +
  (u.over ? `Er ${u.over === 1 ? `is 1 ${waarvan(u).een}` : `zijn ${u.over} ${waarvan(u).meer}`} over. Die gooi je weg.` : u.gemist ? '' : 'Precies genoeg!');

/* De bedrijfskosten van een dag: huur, loon, weggegooide producten en wat je extra kocht. */
const lasten = (u) => [...(u.huur ? [['Huur', u.huur]] : []), ...(u.reparatie ? [['Reparatie', u.reparatie]] : []), ...(u.loon ? [['Loon hulp', u.loon]] : []), ...(u.weg ? [[`Weggegooide ${waarvan(u).meer}`, u.weg]] : []), ...u.nieuw.map((x) => [REGELS.extra[x].naam, REGELS.extra[x].prijs])];
const plus = (lijst) => lijst.map((x) => euro(x[1])).join(' + ');

function som(u) {
  const w = waarvan(u);
  let soort = s.sommen[s.dag];
  const winst = s.n.markt ? 'nettowinst' : 'winst', verlies = s.n.markt ? 'nettoverlies' : 'verlies';
  if (soort === 'winst' && u.winst === 0) soort = 'kosten';
  if (/^brutowinst/.test(soort) && u.brutowinst <= 0) soort = 'inkoopwaarde';
  const v = u.winst < 0, uitkomst = v ? verlies : winst, Uitkomst = uitkomst[0].toUpperCase() + uitkomst.slice(1);
  const verkocht = [s.n.markt ? 'Afzet' : 'Verkocht', `${u.verkocht} ${w.meer}`], prijs = ['Verkoopprijs', euro(u.prijs)], inkoop = ['Inkoopprijs', `${euro(w.inkoop)} per ${w.een}`];
  const omzet = ['Omzet', euro(u.omzet)], uit = lasten(u).map(([a, b]) => [a, euro(b)]);
  switch (soort) {
    case 'omzet': return s.n.btw
      ? { soort: 'btw', vraag: 'Hoeveel omzet heb je, zonder btw?', regels: [verkocht, ['Prijs met 9% btw', euro(u.prijs)]], antwoord: u.omzet, rond: true, hulp: 'Bereken eerst wat je ontvangt: afzet × prijs met btw. Dan : 109 × 100.', uitleg: `${u.verkocht} × ${euro(u.prijs)} = ${euro(u.ontvangen)}. ${euro(u.ontvangen)} : 109 × 100 = ${euro(u.omzet)}` }
      : { soort, vraag: 'Hoeveel omzet heb je?', regels: [verkocht, prijs], antwoord: u.omzet, hulp: s.n.markt ? 'Omzet = afzet × verkoopprijs' : 'Omzet = aantal verkocht × verkoopprijs', uitleg: `${u.verkocht} × ${euro(u.prijs)} = ${euro(u.omzet)}` };
    case 'btw': return { soort, vraag: 'Hoeveel btw moet je betalen?', regels: [['Ontvangen, met 9% btw', euro(u.ontvangen)]], antwoord: u.btw, rond: true, hulp: 'Met btw is het bedrag 109%. De btw is 9%.', uitleg: `${euro(u.ontvangen)} : 109 × 9 = ${euro(u.btw)}` };
    case 'kosten': return { soort, vraag: 'Hoeveel kosten heb je?', regels: [['Ingekocht', `${u.bekers} ${w.meer} van ${euro(w.inkoop)}`], ['Huur', euro(REGELS.huur)], ...u.nieuw.map((x) => [REGELS.extra[x].naam, euro(REGELS.extra[x].prijs)])], antwoord: u.kosten, hulp: 'Kosten = alles wat je moet betalen', uitleg: `${[u.inkoop, REGELS.huur, ...u.nieuw.map((x) => REGELS.extra[x].prijs)].map(euro).join(' + ')} = ${euro(u.kosten)}` };
    case 'inkoopwaarde': return { soort, vraag: 'Wat is de inkoopwaarde?', regels: [verkocht, inkoop], antwoord: u.inkoopwaarde, hulp: 'Inkoopwaarde = afzet × inkoopprijs', uitleg: `${u.verkocht} × ${euro(w.inkoop)} = ${euro(u.inkoopwaarde)}` };
    case 'brutowinst': return { soort, vraag: 'Hoeveel brutowinst maak je?', regels: [omzet, ['Inkoopwaarde', euro(u.inkoopwaarde)]], antwoord: u.brutowinst, hulp: 'Brutowinst = omzet − inkoopwaarde', uitleg: `${euro(u.omzet)} − ${euro(u.inkoopwaarde)} = ${euro(u.brutowinst)}` };
    case 'brutowinst2': return { soort: 'brutowinst', vraag: 'Hoeveel brutowinst maak je?', regels: [omzet, verkocht, inkoop], antwoord: u.brutowinst, hulp: 'Bereken eerst de inkoopwaarde: afzet × inkoopprijs.', uitleg: `Inkoopwaarde: ${u.verkocht} × ${euro(w.inkoop)} = ${euro(u.inkoopwaarde)}. Brutowinst: ${euro(u.omzet)} − ${euro(u.inkoopwaarde)} = ${euro(u.brutowinst)}` };
    case 'bedrijfskosten': return { soort, vraag: 'Hoeveel bedrijfskosten heb je?', regels: [['Inkoopwaarde', euro(u.inkoopwaarde)], ...uit], antwoord: u.bedrijfskosten, hulp: 'Bedrijfskosten = alle kosten behalve de inkoopwaarde', uitleg: lasten(u).length ? `${plus(lasten(u))} = ${euro(u.bedrijfskosten)}` : `Je hebt vandaag geen bedrijfskosten, dus ${euro(0)}` };
    case 'marktaandeel': return { soort, procent: true, vraag: 'Hoe groot is je marktaandeel?', regels: [['Jouw afzet', `${u.verkocht} ${w.meer}`], ['Afzet van de andere kraam', `${u.ander} ${w.meer}`]], antwoord: Math.round(u.aandeel), hulp: 'Tel eerst de totale afzet op. Marktaandeel = jouw afzet : totale afzet × 100', uitleg: `${u.verkocht} : ${u.verkocht + u.ander} × 100 = ${Math.round(u.aandeel)}%${Number.isInteger(u.aandeel) ? '' : ' (afgerond)'}` };
    case 'nettowinst2': return { soort: 'nettowinst', vraag: `Hoeveel ${uitkomst} maak je?`, regels: [omzet, ['Inkoopwaarde', euro(u.inkoopwaarde)], ...uit], antwoord: Math.abs(u.winst), hulp: 'Bereken eerst de brutowinst. Haal daar alle bedrijfskosten van af.', uitleg: `Brutowinst: ${euro(u.brutowinst)}. Bedrijfskosten: ${euro(u.bedrijfskosten)}. ${Uitkomst}: ${euro(Math.abs(u.winst))}` };
    case 'nettowinst': return { soort, vraag: `Hoeveel ${uitkomst} maak je?`, regels: [['Brutowinst', euro(u.brutowinst)], ['Bedrijfskosten', euro(u.bedrijfskosten)]], antwoord: Math.abs(u.winst), hulp: v ? 'Nettoverlies = bedrijfskosten − brutowinst' : 'Nettowinst = brutowinst − bedrijfskosten', uitleg: `${euro(v ? u.bedrijfskosten : u.brutowinst)} − ${euro(v ? u.brutowinst : u.bedrijfskosten)} = ${euro(Math.abs(u.winst))}` };
    default: return { soort, vraag: `Hoeveel ${uitkomst} maak je?`, regels: [omzet, ['Kosten', euro(u.kosten)]], antwoord: Math.abs(u.winst), hulp: v ? 'Verlies = kosten − omzet' : 'Winst = omzet − kosten', uitleg: `${euro(v ? u.kosten : u.omzet)} − ${euro(v ? u.omzet : u.kosten)} = ${euro(Math.abs(u.winst))}` };
  }
}

function reken(u) {
  const v = som(u);
  let poging = 0;
  toon(`${balk()}<h1>${u.uitverkocht ? 'Uitverkocht!' : u.gemist ? 'Wat een drukte!' : 'De dag is voorbij'}</h1><p>${verloop(u)}</p>
    <div class="kaart reken"><h2>${v.vraag}</h2><table>${v.regels.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
    <form><label class="invoer">${v.procent ? '' : '€'}<input inputmode="decimal" autocomplete="off" aria-label="${v.vraag}">${v.procent ? '%' : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${v.procent ? 'Rond af op een heel getal.' : v.rond ? 'Rond af op twee cijfers achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div></div><p class="zacht">In één keer goed: ${euro(REGELS.bonus)} bonus.</p>`);
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const x = leesBedrag($('input').value.replace('%', ''));
    if (x === null) { $('#hulp').textContent = v.procent ? 'Vul een getal in, bijvoorbeeld 45.' : 'Vul een bedrag in, bijvoorbeeld 12,50.'; return; }
    const goed = Math.abs(Math.abs(x) - v.antwoord) < 0.0001, afronden = !goed && (v.procent || v.rond) && Math.abs(Math.abs(x) - v.antwoord) < 1;
    poging++;
    if (goed) return bon(u, v, poging === 1);
    s.fouten.add(v.soort);
    if (poging === 2) return bon(u, v, false, true);
    $('#hulp').innerHTML = afronden ? `<b class="fout">Bijna!</b> Let op het afronden: ${v.procent ? 'op een heel getal' : 'op twee cijfers achter de komma'}.` : `<b class="fout">Nog niet goed.</b> ${v.hulp}`;
    $('input').select();
  };
  rekenmachine();
}

/* Alleen bij gt: om de dag gooit de leerling met een dobbelsteen. Pech, geluk of er gebeurt niks. */
const OGEN = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
const steen = (n) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#1E1A4A" stroke-width="5"/>${OGEN[n].map((p) => `<circle cx="${26 + (p - 1) % 3 * 24}" cy="${26 + Math.floor((p - 1) / 3) * 24}" r="9" fill="#1E1A4A"/>`).join('')}</svg>`;
function gooien() {
  toon(`${balk()}<div><h1>Gooi de dobbelsteen</h1><p>Wat gebeurt er vandaag?</p></div>
    <button id="steen" class="steen" aria-label="Gooi de dobbelsteen">${steen(1)}</button>
    <div class="vakken">${VAKKEN.map((v, i) => `<div class="vakje ${v.soort}" data-v="${i + 1}">${steen(i + 1)}<span>${v.naam}</span></div>`).join('')}</div>
    <div id="worp" role="status"></div><button id="ga">Gooien</button>`);
  const worp = gooi(s.kas); let bezig = false;
  const rol = () => {
    if (bezig) return;
    bezig = true; $('#ga').disabled = true; $('#steen').disabled = true; $('#steen').classList.add('rolt');
    let n = 0;
    klok = [];
    const stap = () => {
      if (!$('#steen')) return;
      if (n++ < 11) { $('#steen').innerHTML = steen(1 + (n * 5 + worp.nr) % 6); klok.push(setTimeout(stap, 70 + n * 9)); return; }
      s.dagen[s.dag].worp = worp;
      $('#steen').innerHTML = steen(worp.nr); $('#steen').classList.remove('rolt');
      $(`[data-v="${worp.nr}"]`).classList.add('raak');
      $('#worp').innerHTML = `<div class="kaart"><h2>${worp.naam}</h2><p>${worp.tekst}</p></div>`;
      const ga = $('#ga'); ga.disabled = false; ga.textContent = 'Naar je kraam'; ga.onclick = kies; ga.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    stap();
  };
  $('#ga').onclick = rol; $('#steen').onclick = rol;
}

/* Rekenmachine onder de opgave. De leerling typt het antwoord zelf over. */
function rekenmachine() {
  let rij = [], klaar = false;
  const knop = $('#machine'), vak = $('#toetsen'), namen = { C: 'Alles wissen', '⌫': 'Laatste wissen', ':': 'Delen', '×': 'Keer', '−': 'Min', '+': 'Plus', ',': 'Komma', '=': 'Is' };
  vak.innerHTML = `<output></output>${[...'C⌫:789×456−123+0,='].map((t) => `<button type="button" data-t="${t}"${namen[t] ? ` aria-label="${namen[t]}"` : ''}>${t}</button>`).join('')}`;
  const laat = () => { const tekst = rij.map(getal).join(' '); vak.querySelector('output').innerHTML = klaar ? `<small>${tekst} =</small>${getal(rekenUit(rij))}` : tekst || '0'; };
  const isGetal = (x) => typeof x === 'number' || /^\d/.test(x || '');
  vak.onclick = (e) => {
    const t = e.target.dataset.t, i = rij.length - 1;
    if (!t) return;
    if (t === 'C') { rij = []; klaar = false; }
    else if (t === '⌫') { if (klaar) klaar = false; else if (typeof rij[i] === 'string' && rij[i].length > 1) rij[i] = rij[i].slice(0, -1); else rij.pop(); }
    else if (t === '=') { if (rij.length > 2 && isGetal(rij[i])) klaar = true; }
    else if (/[\d,]/.test(t)) {
      if (klaar) { rij = []; klaar = false; }
      const j = rij.length - 1;
      if (typeof rij[j] === 'number') rij.pop();
      if (!isGetal(rij[rij.length - 1])) rij.push(t === ',' ? '0,' : t);
      else if (rij[j].length < 9 && !(t === ',' && rij[j].includes(','))) rij[j] = rij[j] === '0' && t !== ',' ? t : rij[j] + t;
    } else if (rij.length) {
      if (klaar) { const u = rekenUit(rij); klaar = false; if (!Number.isFinite(u)) { rij = []; return laat(); } rij = [u]; }
      if (isGetal(rij[rij.length - 1])) rij.push(t); else rij[rij.length - 1] = t;
    }
    laat();
  };
  knop.onclick = () => {
    vak.hidden = !vak.hidden; knop.setAttribute('aria-expanded', String(!vak.hidden));
    if (!vak.hidden) { $('input').blur(); vak.scrollIntoView({ block: 'nearest' }); }
  };
  laat();
}

function bon(u, v, ineens, fout) {
  const bonus = ineens ? REGELS.bonus : 0;
  if (ineens) s.ineens++;
  s.kas = cent(s.kas + u.winst + bonus);
  s.verslag.push(u);
  toon(`${balk()}<h1 class="${fout ? 'fout' : 'goed'}">${fout ? 'Helaas, dit was de som' : 'Goed gerekend!'}</h1><p>${v.uitleg}</p>
    <div class="kaart"><table>
      ${(s.n.markt
        ? [...(s.n.btw ? [['Ontvangen', u.ontvangen], ['Btw', -u.btw]] : []), ['Omzet', u.omzet, s.n.btw], ['Inkoopwaarde', -u.inkoopwaarde], ['Brutowinst', u.brutowinst, true], ...lasten(u).map(([a, b]) => [a, -b])]
        : [['Omzet', u.omzet], ['Inkoop', -u.inkoop], ['Huur', -REGELS.huur], ...u.nieuw.map((x) => [REGELS.extra[x].naam, -REGELS.extra[x].prijs])]
      ).map(([a, b, dik]) => `<tr${dik ? ' class="totaal"' : ''}><td>${a}</td><td>${euro(b)}</td></tr>`).join('')}
      <tr class="totaal"><td>${s.n.markt ? (u.winst < 0 ? 'Nettoverlies' : 'Nettowinst') : u.winst < 0 ? 'Verlies' : 'Winst'}</td><td class="${u.winst < 0 ? 'fout' : 'goed'}">${euro(Math.abs(u.winst))}</td></tr>
      ${bonus ? `<tr><td>Bonus voor je som</td><td>${euro(bonus)}</td></tr>` : ''}</table></div>
    <button id="verder"></button>`);
  const platzak = s.kas < (s.n.huur || REGELS.huur) + REGELS.stap * PRODUCTEN.limonade.inkoop, laatste = s.dag === REGELS.dagen - 1;
  $('#verder').textContent = laatste || platzak ? 'Bekijk je resultaat' : 'Naar de volgende dag';
  $('#verder').onclick = () => { if (laatste || platzak) return einde(platzak && !laatste); s.dag++; if (s.n.gooit && REGELS.gooien.includes(s.dag)) gooien(); else kies(); };
}

function tip() {
  const som = (f) => s.verslag.reduce((n, u) => n + f(u), 0), over = som((u) => u.over), op = s.verslag.filter((u) => u.uitverkocht).length;
  const nat = s.verslag.filter((u, i) => s.dagen[i].weer === 'regen' && i >= PRODUCTEN.choco.vanaf && u.product === 'limonade').length;
  if (nat >= 2) return 'Je verkocht limonade in de regen. Wat zouden mensen dan liever willen?';
  if (over >= 4 * s.verslag.length) return `Je gooide ${over} ${s.verslag.some((u) => u.over && u.product === 'tosti') ? 'producten' : 'bekers'} weg. Dat kostte ${euro(som((u) => u.weg))}. Koop op rustige dagen minder in.`;
  const wegloop = s.verslag.filter((u, i) => u.gemist && !u.uitverkocht && !s.dagen[i].worp?.ziek).length;
  if (wegloop >= 3) return `Op ${wegloop} dagen kon je de drukte niet aan. Reken uit of een hulp dan meer oplevert dan het loon.`;
  if (op >= 4) return `Je was ${op} dagen uitverkocht. Koop dan meer in of vraag een hogere prijs.`;
  if (!s.extras.includes('bord')) return 'Probeer eens vroeg een reclamebord te kopen. Verdien je het terug?';
  return 'Goed ingekocht! Probeer eens een andere prijs. Wat gebeurt er met je ' + (s.n.markt ? 'nettowinst?' : 'winst?');
}

function einde(platzak) {
  const krediet = s.geleend ? REGELS.terug - REGELS.lening : 0, winst = cent(s.verslag.reduce((n, u) => n + u.winst, 0) - krediet), oud = lees(), record = winst > oud, doel = s.n.doel, gehaald = !platzak && winst >= doel;
  if (record) bewaar(winst);
  /* Winst en verlies op dezelfde schaal: 80 pixels omhoog, 40 omlaag. */
  const top = Math.max(1, ...s.verslag.map((u) => Math.max(u.winst, -u.winst * 2)));
  const f = [...s.fouten], lastig = f.join(' en ').replace(/ en (?=.* en )/g, ', '), dagen = s.verslag.length, soort = winst < 0 ? 'verlies' : s.n.markt ? 'nettowinst' : 'winst';
  /* Geen naam erin: de docent ziet aan de afzender van wie het is. */
  const uitslag = [`Mijn kraam, ${s.n.naam.toLowerCase()}`, `${euro(Math.abs(winst))} ${soort} in ${dagen} ${dagen === 1 ? 'dag' : 'dagen'}${platzak ? ' (geld op)' : ''}`, `Sommen in één keer goed: ${s.ineens} van de ${dagen}`, ...(doel ? [`Doel van ${euro(doel)}: ${gehaald ? 'gehaald' : 'nog niet gehaald'}`] : []), ...(f.length ? [`Nog lastig: ${lastig}`] : []), 'https://economievoorvmbo.nl/mijn-kraam/'].join('\n').replace(/\u00a0/g, ' ');
  toon(`${TERUG}${wereld(platzak ? 'regen' : 'zon', s.extras, '', platzak, false, s.product)}
    <h1>${platzak ? 'Je geld is op' : gehaald ? 'Je doel is gehaald!' : record ? 'Nieuw record!' : 'Klaar!'}</h1>
    <p class="groot ${winst < 0 ? 'fout' : 'goed'}">${euro(Math.abs(winst))} ${soort}</p>
    ${doel ? `<p>${gehaald ? `Je doel was ${euro(doel)}. Goed ondernomen!` : `Je doel was ${euro(doel)}. Je miste nog ${euro(cent(doel - winst))}.`}</p>` : ''}${krediet ? `<p>Je lening kostte je ${euro(krediet)} aan kredietkosten. Die zijn er al af.</p>` : ''}<p>${oud && !record ? `Jouw record is ${euro(oud)}. ` : ''}Je rekende ${s.ineens} van de ${s.verslag.length} ${s.verslag.length === 1 ? 'som' : 'sommen'} in één keer goed.</p>
    <div class="kaart"><h2>${s.n.markt ? 'Nettowinst' : 'Winst'} per dag</h2><div class="staven">${s.verslag.map((u, i) => `<div class="staaf" role="img" aria-label="Dag ${i + 1}: ${euro(Math.abs(u.winst))} ${u.winst < 0 ? 'verlies' : 'winst'}">${u.winst < 0 ? `<span></span><i class="min" style="height:${Math.max(3, -u.winst / top * 80)}px"></i>` : `<i style="height:${Math.max(3, u.winst / top * 80)}px"></i><span></span>`}<span>${i + 1}</span></div>`).join('')}</div><p>${tip()}</p></div>
    ${f.length ? `<p>Nog lastig: ${lastig}. <a href="https://economievoorvmbo.nl/?leerling&niveau=${klas.replace('4', '')}#/rekentrainer/${s.fouten.size > 1 || !{ btw: 1, marktaandeel: 1 }[f[0]] ? 'winst' : f[0] === 'btw' ? 'btw' : 'productie'}" target="_blank" rel="noopener">Oefen dit in de economietrainer</a></p>` : ''}
    <button id="weer">${doel && !gehaald ? 'Speel nog eens, met andere vragen' : 'Speel opnieuw'}</button><button id="deel" class="wit">Deel je uitslag</button>`);
  $('#weer').onclick = start;
  $('#deel').onclick = () => deel(uitslag);
}

/* In de app opent de app het deelmenu, op de website de browser. Kan dat niet, dan wordt de tekst gekopieerd. */
async function deel(tekst) {
  const app = window.webkit?.messageHandlers?.deel;
  if (app) return app.postMessage(tekst);
  if (navigator.share) return navigator.share({ text: tekst }).catch(() => {});
  try { await navigator.clipboard.writeText(tekst); $('#deel').textContent = 'Gekopieerd. Plak het in je bericht.'; }
  catch { $('#deel').textContent = 'Delen lukt niet. Maak een schermafdruk.'; }
}

start();
