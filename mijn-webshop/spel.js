/* Mijn webshop: de schermen. Inhoud in inhoud.js, regels in regels.js, tekeningen in figuur.js en tekening.js. */
const vak = document.getElementById('scherm');
const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const $ = (q) => vak.querySelector(q), alle = (q) => [...vak.querySelectorAll(q)];
const KLASSEN = [['bk', '3'], ['gt', '3'], ['bk', '4'], ['gt', '4']];
let s, niveau = haal('mijn-webshop-niveau') === 'gt' ? 'gt' : 'bk', klas = haal('mijn-webshop-klas') === '4' ? '4' : '3', product = 'pet', gekozen = null;

/* Het figuurtje en de naam uit de app met games, als die op dit toestel staan. */
try {
  const w = JSON.parse(haal('mijn-toekomst-figuur') || '{}');
  for (const k in KEUS) if (KEUS[k].includes(w[k])) ik[k] = w[k];
  ik.naam = String(w.naam || '').replace(/[<>&"]/g, '').trim().slice(0, 14);
} catch {}
/* Record en gehaalde doelen per niveau, en alle landen waarmee je ooit handelde. Alleen op dit toestel. */
const lijst = (k, van) => (haal(k) || '').split(',').filter((x) => van[x]);
const erbij = (k, van, nieuw) => zet(k, [...new Set([...lijst(k, van), ...nieuw])].join(','));
/* Klas 3 gebruikt de oude plek, zodat een bestaand record blijft staan. */
const plek = (n) => `mijn-webshop-${n}-${niveau}${klas === '4' ? '4' : ''}`;
const record = () => haal(plek('record')), gehaald = () => lijst(plek('doelen'), DOELEN), wereld = () => lijst('mijn-webshop-landen', LANDEN);

const vast = (t) => t.replace(/€ (?=\d)/g, '€\u00a0');
function toon(html) {
  vak.innerHTML = vast(html);
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const hoofd = (t) => t[0].toUpperCase() + t.slice(1), kort = (l) => LANDEN[l].kort || LANDEN[l].naam, wat = () => PRODUCTEN[s.product];
const deel = (n, van) => Math.max(0, Math.min(100, Math.round(n / van * 100)));
const meter = (naam, waarde, n, van, tekst) => `<div class="meter"><div><span>${naam}</span><b>${waarde}</b></div><div class="lijn${n >= van ? ' vol' : ''}"><i style="width:${deel(n, van)}%"></i></div><small>Doel: ${tekst || van}</small></div>`;
function meters() {
  const d = doel(s), b = DOELEN[s.doel];
  return `<div class="meters drie">${meter('Geld', euro(eigen(s)), eigen(s), d.geld, euro(d.geld))}${meter('Sterren', sterren(s.st), s.st, d.st, sterren(d.st))}${meter(b.naam, s.punten, s.punten, nodig(s))}</div>`;
}
const pad = () => `<div class="pad zes" role="img" aria-label="Bestelling ${s.nr + 1} van 6">${[0, 1, 2, 3, 4, 5].map((i) => `<i class="${i < s.nr ? (s.doelen[i] ? 'af' : 'net') : i === s.nr ? 'nu' : ''}"></i>`).join('')}</div>`;
const balk = () => `<div class="balk"><span>Bestelling ${s.nr + 1}</span><span class="rechts">${pad()}${OPNIEUW}</span></div>${meters()}`;
const chip = (naam, n, tekst) => n ? `<span class="${n > 0 ? 'op' : 'neer'}">${naam} ${n > 0 ? '+' : '−'} ${tekst(Math.abs(n))}</span>` : '';
const chips = (e) => { const c = chip('Geld', e.g, euro) + chip('Sterren', e.s, sterren); return c ? `<div class="gevolg">${c}</div>` : ''; };

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn webshop</span></nav>`;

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
  const r = record(), af = gehaald(), w = wereld(), totaal = Object.keys(LANDEN).length - 1;
  toon(`${TERUG}${tafereel('laptop', 'Mijn webshop is open!', null)}<h1>Mijn webshop</h1>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Je hebt € 1.000 en koopt spullen in, dichtbij of ver weg. Haal je doel in zes bestellingen.</p>
    <div class="klassen rij2" role="group" aria-label="Kies je klas">${KLASSEN.map(([n, j]) => `<button data-k="${n}" data-j="${j}" aria-pressed="${n === niveau && j === klas}">Vmbo klas ${j} ${n}</button>`).join('')}</div>
    ${r !== null ? `<p class="kop"><b>Jouw record: ${euro(Number(r))} winst</b></p>` : ''}
    <h2>Wat verkoop je?</h2><div class="drieknop" role="group" aria-label="Wat verkoop je?">${Object.entries(PRODUCTEN).map(([k, p]) => `<button class="waar" data-p="${k}" aria-pressed="${k === product}">${plaatje(k)}<span>${k === 'hoesje' ? 'Hoesjes' : p.naam}</span></button>`).join('')}</div>
    <h2>Kies je doel</h2>
    <div class="dromen">${Object.entries(DOELEN).map(([k, b]) => `<button class="droom" data-d="${k}" aria-pressed="${k === gekozen}">${kaartje(k)}<span>${b.titel}${af.includes(k) ? '<small class="af">Gehaald</small>' : ''}</span></button>`).join('')}</div>
    <p id="wat" class="kop" role="status">${gekozen ? doelTekst(gekozen, klas) : ''}</p>
    <div class="knoppen"><button id="ga"${gekozen ? '' : ' disabled'}>Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>
    ${w.length ? `<h2>Jouw wereld: ${w.length} van de ${totaal} landen</h2>${wereldkaart(w)}` : ''}`);
  alle('[data-k]').forEach((k) => { k.onclick = () => { niveau = k.dataset.k; klas = k.dataset.j; zet('mijn-webshop-niveau', niveau); zet('mijn-webshop-klas', klas); start(); }; });
  const kies = (q, k) => alle(q).forEach((x) => x.setAttribute('aria-pressed', x === k));
  alle('[data-p]').forEach((k) => { k.onclick = () => { product = k.dataset.p; kies('[data-p]', k); }; });
  alle('[data-d]').forEach((k) => { k.onclick = () => { gekozen = k.dataset.d; kies('[data-d]', k); $('#wat').textContent = doelTekst(gekozen, klas); $('#ga').disabled = false; }; });
  const begin = () => { s = nieuwSpel(product, gekozen, niveau, klas); keerStart(); };
  $('#ga').onclick = () => { if (haal('mijn-webshop-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
}

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const stap = [
    { beeld: wereldkaart(['CN'], { land: 'CN', vervoer: 'boot' }), kop: 'Koop slim in', tekst: 'Je bestelt zes keer. De laagste prijs is niet altijd het voordeligst: er komen nog kosten bij.' },
    { beeld: tafereel('munten', 'Hoeveel is dat in euro’s?', null), kop: 'Let op de wisselkoers', tekst: 'Sommige landen hebben ander geld. Is de euro veel waard? Dan koop je daar goedkoper.' },
    { beeld: tafereel('telefoon', 'Vijf sterren!', 1), kop: 'Klanten geven sterren', tekst: 'Ze houden van snel en van een keurmerk. Meer sterren betekent dat je meer verkoopt.' },
    { beeld: `<div class="meters drie">${meter('Geld', euro(1240), 1240, 1300, euro(1300))}${meter('Sterren', '3,6', 36, 33, '3,3')}${meter('Snel', 2, 2, 5)}</div>`, kop: 'Drie meters', tekst: 'Houd geld en sterren op peil, en werk aan je eigen doel. Mis je iets? Dan krijg je per bestelling één kans om in te halen. In klas 4 is het moeilijker: dan moet je ook de laatste bestelling halen.' },
  ];
  let i = 0;
  const einde = () => { zet('mijn-webshop-uitleg', '1'); klaar(); };
  const laat = () => {
    const x = stap[i], laatste = i === stap.length - 1;
    toon(`${x.beeld}<h1>${x.kop}</h1><p>${x.tekst}</p><div class="stippen" role="img" aria-label="Stap ${i + 1} van ${stap.length}">${stap.map((_, j) => `<i class="${j === i ? 'nu' : ''}"></i>`).join('')}</div>
      <div class="knoppen"><button id="ga">${laatste ? 'Begrepen' : 'Volgende'}</button>${laatste ? '' : '<button id="over" class="tekstknop">Sla over</button>'}</div>`);
    $('#ga').onclick = () => { if (laatste) return einde(); i++; laat(); };
    if (!laatste) $('#over').onclick = einde;
  };
  laat();
}

const geld = (n, munt) => `${cijfers(n)} ${n !== 1 && MUNTEN[munt].meer || munt}`;
const koersTekst = (m) => `€ 1 = ${geld(koers(s, m), m)}`;
function keerStart() {
  const d = doel(s), p = wat();
  toon(`${balk()}${wereldkaart(s.landen)}<div class="kaart"><h1>Bestelling ${s.nr + 1}</h1>
    ${s.geleend ? `<p>Je geld is bijna op. De bank leent je ${euro(REGELS.lening)}. Straks betaal je ${euro(REGELS.terug)} terug.</p>` : ''}
    <p>Je bestelt ${p.aantal} ${p.meer} en verkoopt ze voor ${euro(p.prijs)} per stuk.</p>
    ${s.nr === REGELS.exportVanaf ? '<p><b>Nieuw:</b> vanaf nu kun je ook verkopen in andere landen.</p>' : ''}
    <p><b>Je doel:</b> ${euro(d.geld)} en ${sterren(d.st)} sterren aan het eind.${s.klas === '4' && s.nr === REGELS.keer - 1 ? ' Dit is de laatste bestelling. Haal je dit doel, dan telt je eigen doel mee.' : ''}</p><button id="ga">Kies je leverancier</button></div>`);
  $('#ga').onclick = leveranciers;
}

function leveranciers() {
  let keus = null;
  const p = wat();
  toon(`${balk()}<h1>Waar bestel je?</h1><div class="keuzes">${s.aanbod.map((a, i) => `<button class="plan" data-i="${i}" aria-pressed="false"${a.samen > s.kas ? ' disabled' : ''}>${plaatje(a.vervoer)}<span><b>${hoofd(kort(a.land))}</b>${a.munt ? `${geld(a.prijs, a.munt)} per ${p.een} (${koersTekst(a.munt)})` : `${euro(a.prijs)} per ${p.een}`}<br>${VERVOER[a.vervoer]}, ${a.dagen} dagen${a.keurmerk ? '<br><i>Met keurmerk</i>' : ''}</span></button>`).join('')}</div>
    <div id="bon" role="status"></div><button id="ga" disabled>Bestel</button>`);
  alle('.plan').forEach((b) => { b.onclick = () => {
    keus = s.aanbod[b.dataset.i];
    alle('.plan').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $('#bon').innerHTML = vast(`<div class="kaart"><table><tr><td>${p.aantal} ${p.meer}</td><td>${euro(keus.inkoop)}</td></tr><tr><td>Vervoer</td><td>${euro(keus.vracht)}</td></tr>
      <tr><td>Invoerrecht${keus.rechtP ? ` (${keus.rechtP}%)` : ''}</td><td>${keus.recht ? euro(keus.recht) : 'geen'}</td></tr><tr class="totaal"><td>Samen</td><td>${euro(keus.samen)}</td></tr></table></div>`);
    $('#ga').disabled = false;
    $('#ga').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }; });
  $('#ga').onclick = () => { bestel(s, keus); onderweg(); };
}

function onderweg() {
  const a = s.lev, l = LANDEN[a.land];
  const zit = a.land === 'NL' ? 'Je koopt in eigen land. Er is dus geen import.' : l.soort !== 'ver' ? 'Binnen de EU is er vrij verkeer van goederen. Je betaalt geen invoerrecht.' : l.recht ? (a.rechtP ? `De EU heeft in dit spel geen handelsafspraak met ${l.naam}. Je betaalt ${a.rechtP}% invoerrecht.` : 'Door de nieuwe handelsafspraak betaal je geen invoerrecht.') : `De EU heeft een handelsafspraak met ${l.naam}. Je betaalt hier geen invoerrecht.`;
  toon(`${balk()}${wereldkaart(s.landen, a)}<h1>Je ${wat().meer} zijn onderweg</h1><p>${zit}</p><button id="ga">${a.dagen} dagen later</button>`);
  $('#ga').onclick = gebeurtenis;
}

function gebeurtenis() {
  const x = s.nu;
  toon(`${balk()}${tafereel(x.beeld, x.ballon, x.wie)}<div><h1>${x.titel}</h1><p>${x.tekst}</p></div><div class="keuzes"></div>`);
  for (const k of schud(x.keuzes)) {
    const b = document.createElement('button');
    b.className = 'keuze'; b.innerHTML = vast(`${k.k}<small>${k.g ? `Geld ${k.g > 0 ? '+' : '−'} ${euro(Math.abs(k.g))}` : 'Kost geen geld'}</small>`);
    b.disabled = s.kas + k.g < 0;
    b.onclick = () => gevolg(x, k, kiesKeuze(s, x, k));
    $('.keuzes').append(b);
  }
}
function gevolg(x, k, e) {
  toon(`${balk()}<p class="label">${x.titel}</p><h1>${k.k}</h1><p>${k.u}</p>${chips(e)}<div class="kaart"><h2>Zo zit het</h2><p>${x.zit}</p></div><button id="ga">Verder</button>`);
  $('#ga').onclick = s.nr >= REGELS.exportVanaf ? markt : () => verkocht('NL');
}

/* Vanaf bestelling 4: ook verkopen over de grens. */
function markt() {
  const l = markten(s);
  toon(`${balk()}<h1>Waar verkoop je?</h1><div class="keuzes">${l.map((k) => { const m = LANDEN[k].munt; return `<button class="keuze" data-l="${k}">${k === 'NL' ? 'Alleen in Nederland' : `Ook in ${LANDEN[k].naam}`}<small>${k === 'NL' ? 'Geen extra kosten' : ['eu', 'dicht'].includes(LANDEN[k].soort) ? 'Binnen de EU' : `Buiten de EU. ${koersTekst(m)}, normaal ${cijfers(MUNTEN[m].koers[1])}`}</small></button>`; }).join('')}</div>`);
  alle('[data-l]').forEach((b) => { b.onclick = () => verkocht(b.dataset.l); });
}

function verkocht(waar) {
  const a = s.lev, e = verkoop(s, waar), p = wat(), wie = Math.floor(Math.random() * 4), soort = e.s < 0 ? 'traag' : a.keurmerk && Math.random() < 0.5 ? 'eerlijk' : a.dagen <= 2 ? 'snel' : 'gewoon', zin = ZEG[soort][Math.floor(Math.random() * 3)];
  const st = waar !== 'NL' && LANDEN[waar].munt && !['eu'].includes(LANDEN[waar].soort) ? s.stand[LANDEN[waar].munt] : null;
  const uitleg = st === null ? '' : ['De euro was goedkoop. Jouw spullen waren daar dus voordelig en je verkocht extra veel.', 'De koers was gewoon. Je verkocht daar een klein beetje extra.', 'De euro was duur. Jouw spullen waren daar dus ook duur. Bijna niemand kocht iets, maar je had wel kosten.'][st];
  toon(`${balk()}${tafereel(s.product, e.s < 0 ? 'Hè hè, eindelijk' : 'Mijn pakje!', wie, e.s < 0 ? 'neutraal' : 'blij')}<h1>${e.stuks} van de ${p.aantal} ${p.meer} verkocht</h1>
    <p class="zeg">“${zin}”</p>
    <div class="kaart"><table><tr><td>Omzet in Nederland</td><td class="goed">+ ${euro(e.omzet)}</td></tr>${waar !== 'NL' ? `<tr><td>Extra in ${LANDEN[waar].naam}</td><td class="${e.extra > 0 ? 'goed' : 'fout'}">${e.extra > 0 ? '+' : '−'} ${euro(Math.abs(e.extra))}</td></tr>` : ''}
    <tr><td>Bestelling</td><td class="fout">− ${euro(a.samen)}</td></tr><tr class="totaal"><td>Over van deze bestelling</td><td>${euro(e.winst)}</td></tr></table>${uitleg ? `<p>${uitleg}</p>` : ''}</div>
    ${chips({ s: e.s })}<button id="ga">Verder</button>`);
  $('#ga').onclick = () => vraag(wissel(s.nu[s.niveau], s.nu.id + s.niveau));
}

function vraag(q) {
  const kies = !!q.o, eenheid = q.e || '';
  s.vragen++;
  toon(`${balk()}<div class="kaart reken"><p class="label goed">Vraag voor ${euro(REGELS.bonus)}</p><h1>${q.v}</h1>
    ${kies ? `<div class="keuzes">${schud([q.a, ...q.o]).map((o) => `<button class="keuze" data-o="${o}">${o}</button>`).join('')}</div>` : `
    <form><label class="invoer">${eenheid === '€' ? '€' : ''}<input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord">${eenheid !== '€' ? eenheid : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${q.n === 2 ? 'Rond af op twee cijfers achter de komma.' : q.n === 1 ? 'Rond af op één cijfer achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`}</div>`);
  const klaar = (goed, afronden) => {
    if (goed) { s.goed++; s.kas += REGELS.bonus; }
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips({ g: REGELS.bonus }) : ''}<button id="ga">Verder</button>`);
    $('#ga').onclick = keerEinde;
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

const mist = () => { const d = doel(s); return [eigen(s) < d.geld ? euro(d.geld - eigen(s)) : '', s.st < d.st ? `${sterren(d.st - s.st)} sterren` : ''].filter(Boolean).join(' en '); };
function keerEinde() {
  if (doelGehaald(s)) return keerUitslag(false);
  toon(`${balk()}<h1>Je mist nog ${mist()}</h1><h2>Eén kans om in te halen</h2>
    <div class="keuzes">${Object.keys(INHAAL).filter((i) => kanInhalen(s, i)).map((i) => `<button class="keuze" data-i="${i}">${INHAAL[i].k}${chips(inhaalGevolg(s, i))}</button>`).join('')}</div><button id="niet" class="tekstknop">Niet inhalen</button>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => { haalIn(s, b.dataset.i); keerUitslag(true); }; });
  $('#niet').onclick = () => keerUitslag(true);
}
function keerUitslag(ingehaald) {
  const ok = doelGehaald(s), laatste = s.nr === REGELS.keer - 1, b = DOELEN[s.doel], nog = nodig(s) - s.punten;
  s.doelen.push(ok);
  if (!ok) { s.gemist = s.gemist || { geld: 0, st: 0 }; for (const [m, n] of [['geld', eigen(s)], ['st', s.st]]) if (n < doel(s)[m]) s.gemist[m]++; }
  toon(`${balk()}${wereldkaart(s.landen)}<h1 class="${ok ? 'goed' : ''}">Bestelling ${s.nr + 1} ${ok ? `${ingehaald ? 'toch ' : ''}gehaald!` : 'nog niet gehaald'}</h1>
    ${ok ? '' : `<p>Je mist ${mist()}. ${laatste ? '' : 'Je gaat gewoon verder: je eigen doel kan nog lukken.'}</p>`}
    <p><b>${b.titel}:</b> ${nog > 0 ? (s.doel === 'grens' ? `nog ${nog} ${nog === 1 ? 'land' : 'landen'} te gaan` : `nog ${nog} keer te gaan`) : 'je doel is gehaald'}.</p>
    <button id="ga">${laatste ? 'Bekijk je winst' : 'Naar de volgende bestelling'}</button>`);
  $('#ga').onclick = () => { if (laatste) return einde(); s.nr++; startKeer(s); keerStart(); };
}

function einde() {
  const b = DOELEN[s.doel], win = gewonnen(s), w = winst(s), oud = record(), nieuw = oud === null || w > Number(oud), keren = s.doelen.filter(Boolean).length, nog = nodig(s) - s.punten;
  if (nieuw) zet(plek('record'), w);
  if (win) erbij(plek('doelen'), DOELEN, [s.doel]);
  erbij('mijn-webshop-landen', LANDEN, s.landen);
  const af = gehaald(), hier = wereld();
  const uitslag = [`Mijn webshop, vmbo klas ${s.klas} ${s.niveau}`, `Winst: ${euro(w)}`, `Sterren: ${sterren(s.st)}`, `Doel: ${b.titel.toLowerCase()}, ${win ? 'gehaald' : 'nog niet gehaald'}`, `Landen: ${s.landen.length}`].join('\n');
  toon(`${TERUG}${wereldkaart(hier)}<h1>${ik.naam ? `${ik.naam}, je` : 'Je'} winst is</h1><p class="cijfer">${euro(w)}</p>
    ${nieuw ? '<p class="kop goed"><b>Nieuw record!</b></p>' : `<p class="kop"><b>Jouw record: ${euro(Number(oud))} winst</b></p>`}
    <p>${win ? `<b class="goed">Je doel is gehaald.</b> ${b.gelukt}` : gelukt(s) ? `<b>Je eigen doel is gelukt, maar de laatste bestelling nog niet.</b> Je miste nog ${mist()}.` : `<b>Je doel is nog niet gelukt.</b> Je miste nog ${s.doel === 'grens' ? `${nog} ${nog === 1 ? 'land' : 'landen'}` : `${nog} keer`} voor ${b.titel.toLowerCase()}.`} Je webshop heeft ${sterren(s.st)} sterren. Je haalde ${keren} van de 6 bestellingen en had ${s.goed} van de ${s.vragen} vragen goed.</p>
    ${win ? '' : `<div class="kaart"><h2>Tip voor de volgende keer</h2><p>${tip(s)}</p></div>`}
    <div class="kaart"><h2>Deze keuzes telden het meest</h2><ol>${belangrijk(s).map((x) => `<li><b>${x.titel}</b>${x.keuze ? `: ${x.keuze}` : ''}${chips(x)}</li>`).join('')}</ol></div>
    <p>Je haalde ${af.length} van de 4 doelen. Op je wereldkaart staan ${hier.length} van de ${Object.keys(LANDEN).length - 1} landen.</p>
    <div class="knoppen"><button id="weer">${win ? 'Speel opnieuw' : 'Speel nog eens, met andere vragen'}</button><button id="deel" class="wit">Deel je uitslag</button></div>`);
  $('#weer').onclick = () => { gekozen = null; start(); };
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
