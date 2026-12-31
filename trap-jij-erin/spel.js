/* Trap jij erin?: de schermen. Berichten in berichten.js, regels in regels.js, tekeningen in figuur.js en tekening.js. */
const vak = document.getElementById('scherm');
const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const $ = (q) => vak.querySelector(q), alle = (q) => [...vak.querySelectorAll(q)];
let s;

/* Het figuurtje en de naam uit de app met games, als die op dit toestel staan. */
try {
  const w = JSON.parse(haal('mijn-toekomst-figuur') || '{}');
  for (const k in KEUS) if (KEUS[k].includes(w[k])) ik[k] = w[k];
  ik.naam = String(w.naam || '').replace(/[<>&"]/g, '').trim().slice(0, 14);
} catch {}
/* Record en welke berichten je al zag. Alleen op dit toestel. */
const gezien = () => (haal('trap-jij-erin-gezien') || '').split(',').map(Number).filter(Boolean);
const record = () => haal('trap-jij-erin-record');

const vast = (t) => t.replace(/€ (?=\d)/g, '€\u00a0');
function toon(html) {
  vak.innerHTML = vast(html);
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const deel = (n, van) => Math.max(0, Math.min(100, Math.round(n / van * 100)));
const meter = (naam, waarde, n, van, onder) => `<div class="meter"><div><span>${naam}</span><b>${waarde}</b></div><div class="lijn${n >= van ? ' vol' : ''}"><i style="width:${deel(n, van)}%"></i></div><small>${onder}</small></div>`;
const meters = () => `<div class="meters">${meter('Geld van Sam', euro(s.kas), s.kas, KAARTJE, `Kaartje: ${euro(KAARTJE)}`)}${meter('Punten', s.punten, s.punten, MAX, `Van de ${MAX}`)}</div>`;
function pad() {
  const n = s.inhaal ? REGELS.extra : REGELS.per;
  return `<div class="pad${s.inhaal ? ' een' : ''}" role="img" aria-label="Bericht ${Math.min(s.i + 1, n)} van ${n}">${[...Array(n)].map((_, i) => `<i class="${i < s.i ? (s.rij[i] ? 'af' : 'net') : i === s.i ? 'nu' : ''}"></i>`).join('')}</div>`;
}
const balk = () => `<div class="balk"><span>${s.inhaal ? 'Extra kans' : `Ronde ${s.ronde + 1} van 3`}</span><span class="rechts">${pad()}${OPNIEUW}</span></div>${meters()}`;
const chips = (g) => g ? `<div class="gevolg"><span class="${g > 0 ? 'op' : 'neer'}">Geld ${g > 0 ? '+' : '−'} ${euro(Math.abs(g))}</span></div>` : '';

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Trap jij erin?</span></nav>`;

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

function start() {
  const r = record();
  toon(`${TERUG}${tafereel('telefoon', 'Is dit wel echt?', 'neutraal', true)}<h1>Trap jij erin?</h1><p class="label">Vmbo klas 2</p>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Sam spaart voor een concertkaartje van € 60. Maar er komen de hele tijd aanbiedingen en appjes binnen. Help jij Sam?</p>
    ${r !== null ? `<p class="kop"><b>Jouw record: ${r} van de ${MAX} punten</b></p>` : ''}
    <div class="knoppen"><button id="ga">Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>`);
  const begin = () => { s = nieuwSpel(gezien()); rondeStart(); };
  $('#ga').onclick = () => { if (haal('trap-jij-erin-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
}

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const rij = (k, naam, wat) => `<div class="plan">${plaatje(k)}<span><b>${naam}</b>${wat}</span></div>`;
  const stap = [
    { beeld: `<div class="keuzes">${rij('e', 'Eerlijk', 'Het klopt en je weet wat je betaalt.')}${rij('t', 'Trucje', 'Het is echt te koop, maar je wordt verleid om snel of meer te kopen.')}${rij('o', 'Oplichting', 'Iemand wil je geld of je gegevens stelen.')}</div>`, kop: 'Drie antwoorden', tekst: 'Lees elk bericht goed en kies wat het is.' },
    { beeld: tafereel('winkel', 'Ik zie het!', 'blij'), kop: 'Waar zie je het aan?', tekst: 'Goed gekozen? Wijs dan aan wat je opviel. Je kunt per bericht twee punten halen.' },
    { beeld: tafereel('kaartje', 'Nog even sparen', 'blij'), kop: 'Houd geld over', tekst: 'Trapt Sam ergens in, dan kost dat geld. Na elke ronde verdien je iets terug met een som.' },
  ];
  let i = 0;
  const einde = () => { zet('trap-jij-erin-uitleg', '1'); klaar(); };
  const laat = () => {
    const x = stap[i], laatste = i === stap.length - 1;
    toon(`${x.beeld}<h1>${x.kop}</h1><p>${x.tekst}</p><div class="stippen" role="img" aria-label="Stap ${i + 1} van ${stap.length}">${stap.map((_, j) => `<i class="${j === i ? 'nu' : ''}"></i>`).join('')}</div>
      <div class="knoppen"><button id="ga">${laatste ? 'Begrepen' : 'Volgende'}</button>${laatste ? '' : '<button id="over" class="tekstknop">Sla over</button>'}</div>`);
    $('#ga').onclick = () => { if (laatste) return einde(); i++; laat(); };
    if (!laatste) $('#over').onclick = einde;
  };
  laat();
}

function rondeStart() {
  s.i = 0; s.rij = [];
  const [ding, zin] = [['winkel', 'Even winkelen'], ['telefoon', 'Weer drie berichten'], ['kaartje', 'Bijna!']][s.ronde];
  toon(`${balk()}${tafereel(ding, zin)}<h1>${REGELS.ronden[s.ronde]}</h1><p>${['Sam loopt langs winkels en kijkt in webshops.', 'Sam krijgt appjes, reclames en telefoontjes.', 'De laatste vijf. Nu kan alles voorbijkomen.'][s.ronde]}</p><button id="ga">Bekijk het eerste bericht</button>`);
  $('#ga').onclick = laatBericht;
}

const kaart = (x, klein = '') => `<div class="bericht ${x.plek} ${klein}"><header>${x.plek === 'telefoon' ? `<i aria-hidden="true">${/^(Onbekend|Iemand)/.test(x.van) ? '?' : x.van.replace(/[^A-Za-z]/g, '')[0]}</i>` : ''}<span>${x.van}</span></header><h1>${x.tekst}</h1></div>`;
function laatBericht() {
  const x = bericht(s);
  toon(`${balk()}${kaart(x)}<h2>Wat is dit?</h2><div class="drieknop" role="group" aria-label="Wat is dit?">${Object.entries(SOORT).map(([k, n]) => `<button class="waar" data-a="${k}">${plaatje(k)}<span>${n}</span></button>`).join('')}</div>`);
  alle('[data-a]').forEach((b) => { b.onclick = () => {
    const e = kies(s, b.dataset.a);
    s.rij.push(e.goed);
    if (e.goed) aanwijzing(x, e); else uitleg(x, e, b.dataset.a);
  }; });
}

function aanwijzing(x, e) {
  toon(`${balk()}${kaart(x, 'klein')}<h2 class="goed">Klopt: ${SOORT[x.soort].toLowerCase()}. Waar zie je het aan?</h2><div class="keuzes"></div>`);
  for (const t of schud([x.zie, ...x.niet])) {
    const b = document.createElement('button');
    b.className = 'keuze'; b.innerHTML = vast(t);
    b.onclick = () => uitleg(x, { ...e, gezien: wijsAan(s, t) }, x.soort);
    $('.keuzes').append(b);
  }
}

/* Uitleg na elk bericht. Erin trappen is nooit dom. */
function uitleg(x, e, koos) {
  const kop = e.goed ? (e.gezien ? 'Goed gezien!' : 'Goed gekozen!') : { e: 'Dit was eerlijk', t: 'Dit was een trucje', o: 'Dit was oplichting' }[x.soort];
  const zin = e.kwijt ? 'Oeps, daar trapte ik in' : e.goed ? (x.soort === 'e' ? 'Dit kan ik vertrouwen' : 'Daar trap ik niet in!') : x.soort === 'e' ? 'O, dit was wel goed' : 'Fijn, ik betaalde niets';
  toon(`${balk()}${samZegt(zin, e.kwijt ? 'sip' : 'blij')}<h1 class="${e.goed ? 'goed' : ''}">${kop}</h1>
    ${e.gezien ? '' : `<p><b>Hier zie je het aan:</b> ${x.zie.charAt(0).toLowerCase() + x.zie.slice(1)}.</p>`}
    ${chips(e.erbij - e.kwijt)}
    <div class="kaart"><p>${x.zit}</p><div class="punt"><b>Wat kan Sam doen?</b><p>${x.doe}</p></div></div>
    ${e.kwijt && x.soort === 'o' ? '<p>Dit overkomt veel mensen. Praat erover met iemand die je vertrouwt.</p>' : ''}
    <button id="ga">Verder</button>`);
  $('#ga').onclick = volgende;
}
function volgende() {
  s.i++;
  if (s.i < (s.inhaal ? REGELS.extra : REGELS.per)) return laatBericht();
  if (s.inhaal) return einde();
  vraag(wissel(s.sommen[s.ronde], s.sommen[s.ronde].nr));
}
const naSom = () => {
  if (s.ronde < 2) { s.ronde++; return rondeStart(); }
  if (gelukt(s)) return einde();
  const tekort = mist(s);
  startInhaal(s); s.rij = [];
  toon(`${balk()}${tafereel('spaarpot', 'Ik verkoop oude spullen', 'blij')}<h1>Je mist nog ${euro(tekort)}</h1><p>Sam verkoopt een paar oude spullen. Er komen nog drie berichten. Voor elk goed antwoord krijgt Sam ${euro(s.inhaal)}.</p><div class="knoppen"><button id="ga">Pak je extra kans</button><button id="niet" class="tekstknop">Stoppen</button></div>`);
  $('#ga').onclick = laatBericht;
  $('#niet').onclick = einde;
};

function vraag(q) {
  const kies = !!q.o, eenheid = q.e || '';
  toon(`${balk()}<div class="kaart reken"><p class="label goed">Som voor ${euro(BONUS)}</p><h1>${q.v}</h1>
    ${kies ? `<div class="keuzes">${schud([q.a, ...q.o]).map((o) => `<button class="keuze" data-o="${o}">${o}</button>`).join('')}</div>` : `
    <form><label class="invoer">${eenheid === '€' ? '€' : ''}<input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord">${eenheid !== '€' ? eenheid : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${q.n === 2 ? 'Rond af op twee cijfers achter de komma.' : q.n === 1 ? 'Rond af op één cijfer achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`}</div>`);
  const klaar = (goed, afronden) => {
    somKlaar(s, goed);
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips(BONUS) : ''}<button id="ga">Verder</button>`);
    $('#ga').onclick = naSom;
  };
  if (kies) { alle('[data-o]').forEach((b) => { b.onclick = () => klaar(b.dataset.o === q.a); }); return; }
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const x = leesGetal($('input').value);
    if (x === null) { $('#hulp').textContent = 'Vul een getal in, bijvoorbeeld 12,50.'; return; }
    /* Afronden telt mee: alleen het precies goed afgeronde antwoord is goed. */
    const goed = Math.abs(x - q.a) < 0.0001;
    klaar(goed, !goed && q.n && Math.abs(x - q.a) < Math.min(1, q.a / 10));
  };
  rekenmachine();
}

function einde() {
  const win = gelukt(s), oud = record(), nieuw = oud === null || s.punten > Number(oud), al = gezien().filter((n) => !s.log.includes(n));
  if (nieuw) zet('trap-jij-erin-record', s.punten);
  zet('trap-jij-erin-gezien', [...al, ...s.log].join(','));
  const uitslag = ['Trap jij erin?, vmbo klas 2', `Punten: ${s.punten} van de ${MAX}`, `Berichten goed: ${s.goed} van de 15`, `Concertkaartje: ${win ? 'gehaald' : 'nog niet gehaald'}`].join('\n');
  const mis = s.gemist.slice(0, 3);
  toon(`${TERUG}${win ? tafereel('podium', 'Wat een concert!', 'blij', true) : tafereel('spaarpot', 'Ik spaar gewoon verder', 'blij', true)}<h1>${ik.naam ? `${ik.naam}, je` : 'Je'} score is</h1><p class="cijfer">${s.punten}</p>
    ${nieuw ? '<p class="kop goed"><b>Nieuw record!</b></p>' : `<p class="kop"><b>Jouw record: ${oud} van de ${MAX} punten</b></p>`}
    <p>${win ? `<b class="goed">Het kaartje is gekocht!</b> Sam houdt ${euro(s.kas - KAARTJE)} over.` : `<b>Het kaartje is nog niet gelukt.</b> Sam heeft ${euro(s.kas)} en mist nog ${euro(mist(s))}.`} Je had ${s.goed} van de 15 berichten en ${s.somGoed} van de 3 sommen goed.</p>
    ${mis.length ? `<div class="kaart"><h2>Hier kun je op letten</h2><ol>${mis.map((x) => `<li><b>${x.van}</b> (${SOORT[x.soort].toLowerCase()}): ${x.zie.charAt(0).toLowerCase() + x.zie.slice(1)}.</li>`).join('')}</ol></div>` : ''}
    <div class="knoppen"><button id="weer">Speel opnieuw</button><button id="deel" class="wit">Deel je uitslag</button></div>`);
  $('#weer').onclick = start;
  $('#deel').onclick = async () => {
    const app = window.webkit?.messageHandlers?.deel;
    if (app) return app.postMessage(uitslag);
    if (navigator.share) return navigator.share({ text: uitslag }).catch(() => {});
    try { await navigator.clipboard.writeText(uitslag); $('#deel').textContent = 'Gekopieerd. Plak het in je bericht.'; } catch { $('#deel').textContent = 'Delen lukt niet. Maak een schermafdruk.'; }
  };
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

start();
