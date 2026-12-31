/* Mijn festival: de schermen. Inhoud in inhoud.js, regels in regels.js, vragen in vragen.js, tekeningen in figuur.js en tekening.js. */
const vak = document.getElementById('scherm');
const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const $ = (q) => vak.querySelector(q), alle = (q) => [...vak.querySelectorAll(q)];
let s, niveau = haal('mijn-festival-niveau') === 'gt' ? 'gt' : 'bk', klas = haal('mijn-festival-klas') === '4' ? '4' : '3', soort = null, vragen = [];

/* Het figuurtje en de naam uit Mijn toekomst, als die op dit toestel staan. */
try {
  const w = JSON.parse(haal('mijn-toekomst-figuur') || '{}');
  for (const k in KEUS) if (KEUS[k].includes(w[k])) ik[k] = w[k];
  ik.naam = String(w.naam || '').replace(/[<>&"]/g, '').trim().slice(0, 14);
} catch {}
/* Record en gehaalde doelen, per klas en niveau. Alleen op dit toestel. */
const plek = (n) => `mijn-festival-${n}-${niveau}${klas}`;
const record = () => Number(haal(plek('record'))) || 0;
const gelukt = () => (haal(plek('doelen')) || '').split(',').filter((b) => SOORTEN[b]);

const vast = (t) => t.replace(/€ (?=\d)/g, '€\u00a0');
function toon(html) {
  vak.innerHTML = vast(html);
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const deel = (n, van) => Math.max(0, Math.min(100, Math.round(n / van * 100)));
const meter = (naam, waarde, n, van, tekst) => `<div class="meter"><div><span>${naam}</span><b>${waarde}</b></div><div class="lijn${n >= van ? ' vol' : ''}"><i style="width:${deel(n, van)}%"></i></div><small>Doel: ${tekst || van}</small></div>`;
const procent = (n) => `${String(n).replace('.', ',')}%`;
const chip = (naam, n, geld) => n ? `<span class="${n > 0 ? 'op' : 'neer'}">${naam} ${n > 0 ? '+' : '−'} ${geld ? euro(Math.abs(n)) : Math.abs(n)}</span>` : '';
const chips = (e) => { const v = e.v ? chip('Bezoekers', Math.round(e.v * 100)).replace('</span>', '%</span>') : '', c = chip('Geld', e.g, 1) + chip('Buurt', e.b) + chip('Park', e.p) + v; return c ? `<div class="gevolg">${c}</div>` : ''; };
function meters() {
  const d = doel(s);
  return `<div class="meters drie">${meter('Geld', euro(s.geld), s.geld, d.geld, euro(d.geld))}${meter('Buurt', s.buurt, s.buurt, d.buurt)}${meter('Park', s.park, s.park, d.park)}</div>`;
}
const pad = () => `<div class="pad drie-pad" role="img" aria-label="Festival ${s.ronde + 1} van ${REGELS.rondes}">${[...Array(REGELS.rondes).keys()].map((i) => `<i class="${i < s.ronde ? (s.doelen[i] ? 'af' : 'net') : i === s.ronde ? 'nu' : ''}"></i>`).join('')}</div>`;
const balk = () => `<div class="balk"><span>Festival ${s.ronde + 1} van ${REGELS.rondes}</span><span class="rechts">${pad()}${OPNIEUW}</span></div>${meters()}`;
/* Het geld was op: je leent, en dat is duur. */
const leegKaart = (l) => l ? `<div class="kaart"><h2>Je geld is op</h2><p>Je komt ${euro(l.bedrag)} tekort en leent dat. Dat kost je ${euro(l.kost)}. Na het festival betaal je alles terug.</p><p>Met meer geld achter de hand had je dit zelf kunnen betalen.</p></div>` : '';

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn festival</span></nav>`;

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

const KLASSEN = [['bk', '3'], ['gt', '3'], ['bk', '4'], ['gt', '4']];
function start() {
  const r = record(), af = gelukt();
  toon(`${TERUG}${tafereel('podium', 'Wie komt er kijken?', null)}<h1>Mijn festival</h1>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Jij organiseert drie festivals in het park. Verdien genoeg, en houd de buurt en het park tevreden.</p>
    <div class="klassen rij2" role="group" aria-label="Kies je klas">${KLASSEN.map(([n, j]) => `<button data-k="${n}" data-j="${j}" aria-pressed="${n === niveau && j === klas}">Vmbo klas ${j} ${n}</button>`).join('')}</div>
    ${r ? `<p class="kop"><b>Jouw record: ${euro(r)} winst</b></p>` : ''}<h2>Wat voor festival wordt het?</h2>
    <div class="dromen">${Object.entries(SOORTEN).map(([k, b]) => `<button class="droom" data-d="${k}" aria-pressed="${k === soort}">${kaartje(k)}<span>${b.titel}${af.includes(k) ? '<small class="af">Gelukt</small>' : ''}</span></button>`).join('')}</div>
    <p id="let" role="status">${soort ? SOORTEN[soort].let : ''}</p>
    <div class="knoppen"><button id="ga"${soort ? '' : ' disabled'}>Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>`);
  alle('[data-k]').forEach((k) => { k.onclick = () => { niveau = k.dataset.k; klas = k.dataset.j; zet('mijn-festival-niveau', niveau); zet('mijn-festival-klas', klas); start(); }; });
  alle('[data-d]').forEach((k) => { k.onclick = () => { soort = k.dataset.d; alle('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x === k)); $('#let').textContent = SOORTEN[soort].let; $('#ga').disabled = false; }; });
  $('#ga').onclick = () => { if (haal('mijn-festival-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
}
function begin() { s = nieuwSpel(soort, niveau, klas); vragen = kiesVragen(niveau, klas); rondeStart(); }

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const stap = [
    { beeld: tafereel('microfoon', 'Boek mij!', 0), kop: 'Jij kiest het programma', tekst: 'Een grote ster trekt veel mensen, maar is duur. Een hoge prijs levert meer op per kaartje, maar dan komen er minder mensen.' },
    { beeld: tafereel('bekers', 'Denk je ook aan ons?', 2), kop: 'De buurt en het park tellen mee', tekst: 'Je kiest ook hoe mensen komen, welke bekers je gebruikt en hoe laat de muziek stopt.' },
    { beeld: tafereel('cheque', 'Voor als het tegenzit.', null), kop: 'Houd geld achter de hand', tekst: 'Er gebeurt altijd iets wat je niet had verwacht. Is je geld dan op, dan moet je duur lenen.' },
    { beeld: `<div class="meters drie">${meter('Geld', euro(13400), 13400, 13000, euro(13000))}${meter('Buurt', 64, 64, 60)}${meter('Park', 52, 52, 60)}</div>`, kop: 'Drie meters', tekst: 'Haal na elk festival alle drie de doelen. Mis je er een, dan krijg je één kans om in te halen. In klas 4 is het moeilijker: dan lukt het niet altijd.' },
  ];
  let i = 0;
  const einde = () => { zet('mijn-festival-uitleg', '1'); klaar(); };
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
  const d = doel(s), krap = s.park < 50 ? '<p>Het gras is nog kapot. Daarom mogen er minder mensen in het park.</p>' : '';
  toon(`${balk()}${park(s)}<div class="kaart"><h1>Festival ${s.ronde + 1}</h1><table><tr><td>In kas</td><td>${euro(s.geld)}</td></tr><tr><td>Plek in het park</td><td>${plaats(s).toLocaleString('nl-NL')} mensen</td></tr><tr><td>Kans op regen</td><td>${s.kansRegen}%</td></tr></table>${krap}
    <p><b>Je doel na dit festival:</b> ${euro(d.geld)} in kas, en ${d.buurt} punten voor de buurt en het park.</p></div>${s.ronde ? '<p>Dit festival is groter. Alles kost meer, maar er kunnen ook meer mensen komen.</p>' : ''}<button id="ga">Kies je programma</button>`);
  $('#ga').onclick = programma;
}

/* Twee keuzeschermen: eerst artiest en prijs, dan alles voor regen, buurt en park. Onderaan zie je steeds wat je overhoudt. */
const DEEL1 = ['artiest', 'prijs'], NAMEN = { b: 'Buurt', p: 'Park' };
function optie(o) {
  const g = bedrag(s, o.g), r = [o.t, o.g !== undefined ? (g > 0 ? `+ ${euro(g)}` : g ? euro(-g) : '') : '', ...['b', 'p'].map((m) => o[m] ? `${NAMEN[m]} ${o[m] > 0 ? '+' : '−'} ${Math.abs(o[m])}` : ''), o.v ? `${o.v > 0 ? 'Meer' : 'Minder'} mensen` : ''].filter(Boolean);
  return `${o.k}${r.map((x) => `<small>${x}</small>`).join('')}`;
}
function keuzeScherm(titel, vragenlijstje, knop, verder) {
  toon(`${balk()}<h1>${titel}</h1><div class="kiezers">${vragenlijstje.map((w) => { const x = KEUZES[w], n = Object.keys(x.o).length; return `<div class="klant" data-w="${w}"><h2>${x.naam}${w === 'regen' ? ` <small>Kans: ${s.kansRegen}%</small>` : ''}</h2><div class="drieknop${n === 2 ? ' twee' : ''}" role="group" aria-label="${x.naam}">${Object.entries(x.o).map(([k, o]) => `<button data-l="${k}" aria-pressed="${s.plan[w] === k}">${optie(o)}</button>`).join('')}</div></div>`; }).join('')}</div>
    <div class="onder"><p><span>Verwachte bezoekers</span><span id="mens" role="status"></span></p><p><span>Achter de hand</span><span id="over" role="status"></span></p><p class="fout" id="let"></p><button id="ga">${knop}</button></div>`);
  const ververs = () => {
    const rest = s.geld - planKosten(s), n = bezoekers(s);
    $('#mens').textContent = n ? n.toLocaleString('nl-NL') + (n === plaats(s) ? ' (vol)' : '') : '?'; $('#over').textContent = euro(rest).replace(/€ /, '€\u00a0');
    $('#let').textContent = rest < 0 ? 'Zoveel geld heb je niet. Je moet dan duur lenen.' : rest < bedrag(s, 1200) ? 'Weinig achter de hand. Durf je dat?' : '';
    $('#ga').disabled = vragenlijstje.some((w) => !s.plan[w]);
    alle('.klant').forEach((v) => { v.classList.toggle('aan', !!s.plan[v.dataset.w]); v.querySelectorAll('[data-l]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === s.plan[v.dataset.w])); });
  };
  alle('[data-l]').forEach((b) => { b.onclick = () => { s.plan[b.closest('.klant').dataset.w] = b.dataset.l; ververs(); }; });
  $('#ga').onclick = verder;
  ververs();
}
const programma = () => keuzeScherm('Je programma', DEEL1, 'Verder', omgeving);
const omgeving = () => keuzeScherm('Regen, buurt en park', vragenlijst(s).filter((w) => !DEEL1.includes(w)), 'Alles bestellen', () => {
  const e = voerUit(s);
  if (!e.leeg) return vraag(vragen[s.ronde * 2](s), () => gebeurtenis(false));
  toon(`${balk()}<h1>Alles is besteld</h1>${leegKaart(e.leeg)}<button id="ga">Verder</button>`);
  $('#ga').onclick = () => vraag(vragen[s.ronde * 2](s), () => gebeurtenis(false));
});

function gebeurtenis(dag) {
  const x = nu(s, dag);
  toon(`${balk()}${tafereel(x.beeld, x.ballon, x.wie, x.titel, x.pech ? 'sip' : 'blij')}<div><p class="label${x.pech ? '' : ' goed'}">${dag ? 'Op het festival' : 'Voor het festival'}: ${x.pech ? 'tegenslag' : 'meevaller'}</p><h1>${x.titel}</h1><p>${x.tekst}</p></div><div class="keuzes"></div>`);
  for (const k of schud(x.keuzes)) {
    const b = document.createElement('button');
    b.className = 'keuze'; b.innerHTML = vast(`${k.k}${chips(keusGevolg(s, x, k))}`);
    b.onclick = () => gevolg(x, k, kiesKeuze(s, x, k), dag);
    $('.keuzes').append(b);
  }
}
function gevolg(x, k, e, dag) {
  toon(`${balk()}<p class="label${x.pech ? '' : ' goed'}">${x.titel}</p><h1>${k.k}</h1><p>${k.u}</p>${chips(e)}${leegKaart(e.leeg)}
    ${x.pech && e.g < -500 && !e.leeg ? '<p><b>Je had genoeg achter de hand.</b> Je lost het op en gaat gewoon door.</p>' : ''}<div class="kaart"><h2>Zo zit het</h2><p>${x.zit}</p></div><button id="ga">Verder</button>`);
  $('#ga').onclick = () => !dag ? festivaldag() : magGooien(s) ? gooien() : tweedeVraag();
}
/* De dag zelf: nu pas weet je het weer. */
function festivaldag() {
  const nat = weer(s), r = s.plan.regen, t = nat ? { niets: 'Je had niets geregeld. Een deel van de mensen blijft thuis.', zeker: 'Een deel van de mensen blijft thuis. Je verzekering betaalt je straks geld.', tent: 'In de tenten blijft iedereen droog. Goed geregeld!' }[r]
    : { niets: 'Je gok op droog weer pakt goed uit.', zeker: 'Je verzekering heb je niet nodig gehad. Je betaalde voor de zekerheid.', tent: 'De tenten geven nu lekker schaduw.' }[r];
  toon(`${balk()}${park(s, true)}<h1>${nat ? 'Het regent!' : 'Het is droog!'}</h1><p>${t}</p><button id="ga">Naar het festival</button>`);
  $('#ga').onclick = () => gebeurtenis(true);
}
const tweedeVraag = () => vraag(vragen[s.ronde * 2 + 1](s), afrekenen);

/* Alleen bij gt: pech, geluk of niks. */
function gooien() {
  toon(`${balk()}<div><h1>Gooi de dobbelsteen</h1><p>Pech, geluk of gebeurt er niets?</p></div><button id="steen" class="steen" aria-label="Gooi de dobbelsteen">${steen(1)}</button><div id="worp" role="status"></div><button id="ga">Gooien</button>`);
  let bezig = false;
  const rol = () => {
    if (bezig) return;
    bezig = true; $('#ga').disabled = true; $('#steen').disabled = true; $('#steen').classList.add('rolt');
    let n = 0;
    const eerst = 1 + Math.floor(Math.random() * 6), stap = () => {
      if (!$('#steen')) return;
      if (n++ < 11) { $('#steen').innerHTML = steen(1 + (n * 5 + eerst) % 6); setTimeout(stap, 70 + n * 9); return; }
      const e = gooi(s), oud = $('.meters');
      $('#steen').innerHTML = steen(e.n); $('#steen').classList.remove('rolt'); oud.outerHTML = vast(meters());
      $('#worp').innerHTML = vast(`<div class="kaart"><h2>${DOBBEL[e.n].t}</h2>${chips(e)}</div>${leegKaart(e.leeg)}`);
      const ga = $('#ga'); ga.disabled = false; ga.textContent = 'Verder'; ga.onclick = () => tweedeVraag(); ga.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    stap();
  };
  $('#ga').onclick = rol; $('#steen').onclick = rol;
}

function vraag(q, verder) {
  const kies = !!q.o, eenheid = q.e || '';
  s.vragen++;
  toon(`${balk()}<div class="kaart reken"><p class="label goed">Vraag voor ${euro(REGELS.bonus)}</p><h1>${q.v}</h1>
    ${kies ? `<div class="keuzes">${schud([q.a, ...q.o]).map((o) => `<button class="keuze" data-o="${o}">${o}</button>`).join('')}</div>` : `
    <form><label class="invoer">${eenheid === '€' ? '€' : ''}<input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord">${eenheid !== '€' ? eenheid : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${q.n === 2 ? 'Rond af op twee cijfers achter de komma.' : q.n === 1 ? 'Rond af op één cijfer achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`}</div>`);
  const klaar = (goed, afronden) => {
    if (goed) { s.goed++; voeg(s, { g: REGELS.bonus }); }
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips({ g: REGELS.bonus }) : ''}<button id="ga">Verder</button>`);
    $('#ga').onclick = verder;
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

/* De rekening na afloop: hier zie je waar een festival van leeft. */
function afrekenen() {
  const r = rekening(s), rij = (n, g) => g ? `<tr><td>${n}</td><td class="${g < 0 ? 'fout' : 'goed'}">${g < 0 ? '−' : '+'} ${euro(Math.abs(g))}</td></tr>` : '';
  toon(`${balk()}<div class="kaart"><h1>De rekening</h1><p>Er kwamen ${r.n.toLocaleString('nl-NL')} mensen.</p><table>${rij(`Kaartjes van ${euro(r.e)}`, r.kaart)}${rij('Eten en drinken', r.drank)}${rij('Van de verzekering', r.zeker)}${rij('Subsidie voor een schoon park', r.subsidie)}${rij('Milieuheffing, het park is vies', -r.heffing)}${rij('Geleend geld terugbetaald', -r.nood)}
    <tr class="totaal"><td>Nu in kas</td><td>${euro(s.geld)}</td></tr></table></div>${leegKaart(r.leeg)}<button id="ga">Verder</button>`);
  $('#ga').onclick = rondeEinde;
}

const mist = () => { const d = doel(s), l = [s.geld < d.geld ? euro(d.geld - s.geld) : '', s.buurt < d.buurt ? `${d.buurt - s.buurt} bij de buurt` : '', s.park < d.park ? `${d.park - s.park} bij het park` : ''].filter(Boolean); return l.length > 1 ? `${l.slice(0, -1).join(', ')} en ${l[l.length - 1]}` : l[0]; };
function rondeEinde() {
  if (doelGehaald(s)) return rondeUitslag(false);
  const kansen = Object.keys(s.st.inhaal).filter((i) => kanInhalen(s, i));
  toon(`${balk()}<h1>Je mist nog ${mist()}</h1><h2>Eén kans om in te halen</h2>
    <div class="keuzes">${kansen.map((i) => `<button class="keuze" data-i="${i}">${s.st.inhaal[i].k}${chips(inhaalGevolg(s, i))}</button>`).join('')}</div><button id="niet" class="tekstknop">Niet inhalen</button>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => { haalIn(s, b.dataset.i); rondeUitslag(true); }; });
  $('#niet').onclick = () => rondeUitslag(true);
}
function rondeUitslag(ingehaald) {
  const ok = doelGehaald(s), laatste = s.ronde === REGELS.rondes - 1, d = doel(s);
  s.doelen.push(ok);
  for (const m in s.gemist) if (s[m] < d[m]) s.gemist[m]++;
  toon(`${balk()}${park(s)}<h1 class="${ok ? 'goed' : ''}">Festival ${s.ronde + 1} ${ok ? `${ingehaald ? 'toch ' : ''}gehaald!` : 'nog niet gehaald'}</h1>
    ${ok ? '<p>De buurt en het park zijn tevreden, en jij ook.</p>' : `<p>Je mist ${mist()}. ${laatste ? '' : 'Je gaat gewoon verder. Bij het volgende festival kan het wel lukken.'}</p>`}
    ${s.nood ? `<p>Je moet nog ${euro(s.nood)} terugbetalen na het volgende festival.</p>`.replace('na het volgende festival', laatste ? 'aan de bank' : 'na het volgende festival') : ''}
    <button id="ga">${laatste ? 'Bekijk je uitslag' : 'Naar het volgende festival'}</button>`);
  $('#ga').onclick = () => { if (laatste) return einde(); s.ronde++; startRonde(s); rondeStart(); };
}

function einde() {
  const x = SOORTEN[s.soort], alles = terug(s), w = winst(s), oud = record(), nieuw = w > oud, aantal = s.doelen.filter(Boolean).length, d = doel(s), totaal = s.bezocht.reduce((a, b) => a + b, 0).toLocaleString('nl-NL');
  if (nieuw) zet(plek('record'), w);
  if (alles) zet(plek('doelen'), [...new Set([...gelukt(), s.soort])].join(','));
  const af = gelukt(), regel = (ok, t) => `<li class="${ok ? 'goed' : ''}">${ok ? 'Gelukt: ' : 'Nog niet: '}${t}</li>`;
  const uitslag = [`Mijn festival, vmbo klas ${s.klas} ${s.niveau}`, `${x.titel}: ${alles ? 'ik mag terugkomen' : 'nog niet gelukt'}`, `${w < 0 ? 'Verlies' : 'Winst'}: ${euro(Math.abs(w))}`, `Buurt ${s.buurt}, park ${s.park}`, `Festivals gehaald: ${aantal} van de ${REGELS.rondes}`, `Vragen goed: ${s.goed} van de ${s.vragen}`].join('\n');
  toon(`${TERUG}${park(s, true)}<h1 class="${alles ? 'goed' : ''}">${alles ? `${ik.naam ? `${ik.naam}, je` : 'Je'} mag volgend jaar terugkomen!` : 'Deze keer nog niet gelukt'}</h1><p class="cijfer"${w < 0 ? ' style="color:inherit"' : ''}>${euro(Math.abs(w))}</p><p>${w < 0 ? 'verlies' : 'winst'} met drie festivals</p>
    ${nieuw ? '<p class="kop goed"><b>Nieuw record!</b></p>' : oud ? `<p class="kop"><b>Jouw record: ${euro(oud)}</b></p>` : ''}
    <div class="kaart"><ul class="feiten">${regel(s.geld >= d.geld, `genoeg geld verdiend (${euro(s.geld)} van de ${euro(d.geld)})`)}${regel(s.buurt >= d.buurt, `een tevreden buurt (${s.buurt} van de ${d.buurt})`)}${regel(s.park >= d.park, `een schoon park (${s.park} van de ${d.park})`)}</ul></div>
    <p>Er kwamen in totaal ${totaal} mensen. Je had ${s.goed} van de ${s.vragen} vragen goed.</p>
    ${alles ? '' : `<div class="kaart"><h2>Tip voor de volgende keer</h2><p>${tip(s)}</p></div>`}
    ${alles ? `<p>${af.length === 4 ? 'Je hebt nu alle vier de festivals gehad!' : `Dit is festival ${af.length} van de 4 soorten.`}</p>` : ''}
    <div class="knoppen"><button id="weer">${alles ? 'Speel opnieuw' : 'Speel nog eens, met andere vragen'}</button>${alles ? '' : '<button id="kies" class="wit">Kies een ander festival</button>'}<button id="deel" class="wit">Deel je uitslag</button></div>`);
  $('#weer').onclick = () => { if (alles) { soort = null; return start(); } begin(); };
  if (!alles) $('#kies').onclick = () => { soort = null; start(); };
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
