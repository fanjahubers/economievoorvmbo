/* Mijn bank: de schermen. Inhoud in inhoud.js, regels in regels.js, vragen in vragen.js, tekeningen in figuur.js en tekening.js. */
const vak = document.getElementById('scherm');
const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const $ = (q) => vak.querySelector(q), alle = (q) => [...vak.querySelectorAll(q)];
let s, niveau = haal('mijn-bank-niveau') === 'gt' ? 'gt' : 'bk', klas = haal('mijn-bank-klas') === '4' ? '4' : '3', belofte = null, vragen = [];

/* Het figuurtje en de naam uit Mijn toekomst, als die op dit toestel staan. */
try {
  const w = JSON.parse(haal('mijn-toekomst-figuur') || '{}');
  for (const k in KEUS) if (KEUS[k].includes(w[k])) ik[k] = w[k];
  ik.naam = String(w.naam || '').replace(/[<>&"]/g, '').trim().slice(0, 14);
} catch {}
/* Record en gehaalde doelen, per klas en niveau. Alleen op dit toestel. */
const plek = (n) => `mijn-bank-${n}-${niveau}${klas}`;
const record = () => Number(haal(plek('record'))) || 0;
const gelukt = () => (haal(plek('doelen')) || '').split(',').filter((b) => BELOFTES[b]);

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
const honderd = (n) => euro(op(n, 10));
function meters() {
  const d = doel(s), b = BELOFTES[s.belofte];
  return `<div class="meters drie">${meter('Winst', euro(s.winst), s.winst, d.winst, euro(d.winst))}${meter('Kluis', euro(s.kluis), s.kluis, d.kluis, euro(d.kluis))}${meter(b.naam, s.punten, s.punten, beloofd(s))}</div>`;
}
const pad = () => `<div class="pad zes" role="img" aria-label="Jaar ${s.jaar + 1} van ${REGELS.jaren}">${[...Array(REGELS.jaren).keys()].map((i) => `<i class="${i < s.jaar ? (s.doelen[i] ? 'af' : 'net') : i === s.jaar ? 'nu' : ''}"></i>`).join('')}</div>`;
const balk = () => `<div class="balk"><span>Jaar ${s.jaar + 1} van ${REGELS.jaren}</span><span class="rechts">${pad()}${OPNIEUW}</span></div>${meters()}`;
const chip = (naam, n) => n ? `<span class="${n > 0 ? 'op' : 'neer'}">${naam} ${n > 0 ? '+' : '−'} ${euro(Math.abs(n))}</span>` : '';
/* Kluis = winst + spaargeld + verkochte leningen: alles wat er echt in of uit gaat. */
const chips = (e) => { const c = chip('Winst', e.g) + chip('Kluis', (e.g || 0) + (e.s || 0) + (e.u || 0)); return c ? `<div class="gevolg">${c}</div>` : ''; };
/* De kluis was leeg: je leent zelf, en dat is duur. */
const leegKaart = (l) => l ? `<div class="kaart"><h2>Je kluis is leeg</h2><p>Je komt ${honderd(l.bedrag)} tekort en leent dat bij een andere bank. Dat kost je ${honderd(l.kost)}. Volgend jaar betaal je het terug.</p><p>Met meer geld achter de hand had je dit zelf kunnen betalen.</p></div>` : '';

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn bank</span></nav>`;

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
  toon(`${TERUG}${tafereel('bank', 'Kom maar binnen!', null)}<h1>Mijn bank</h1>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Jij bent de baas van een kleine bank. Kies wie een lening krijgt en houd genoeg geld achter de hand.</p>
    <div class="klassen rij2" role="group" aria-label="Kies je klas">${KLASSEN.map(([n, j]) => `<button data-k="${n}" data-j="${j}" aria-pressed="${n === niveau && j === klas}">Vmbo klas ${j} ${n}</button>`).join('')}</div>
    ${r ? `<p class="kop"><b>Jouw record: ${euro(r)} winst</b></p>` : ''}<h2>Wat voor bank wil je zijn?</h2>
    <div class="dromen">${Object.entries(BELOFTES).map(([k, b]) => `<button class="droom" data-d="${k}" aria-pressed="${k === belofte}">${kaartje(k)}<span>${b.titel}${af.includes(k) ? '<small class="af">Gelukt</small>' : ''}</span></button>`).join('')}</div>
    <div class="knoppen"><button id="ga"${belofte ? '' : ' disabled'}>Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>`);
  alle('[data-k]').forEach((k) => { k.onclick = () => { niveau = k.dataset.k; klas = k.dataset.j; zet('mijn-bank-niveau', niveau); zet('mijn-bank-klas', klas); start(); }; });
  alle('[data-d]').forEach((k) => { k.onclick = () => { belofte = k.dataset.d; alle('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x === k)); $('#ga').disabled = false; }; });
  $('#ga').onclick = () => { if (haal('mijn-bank-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
}
function begin() { s = nieuwSpel(belofte, niveau, klas); vragen = kiesVragen(niveau, klas); jaarStart(); }

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const stap = [
    { beeld: tafereel('spaarpot', 'Pas je hierop?', 0), kop: 'Mensen sparen bij jou', tekst: 'Jij kiest de spaarrente. Geef je meer dan de andere bank, dan komen er spaarders bij. Maar je betaalt ook meer.' },
    { beeld: tafereel('oven', 'Mag ik geld lenen?', 1), kop: 'Jij leent geld uit', tekst: 'Bedrijven en clubs betalen jou rente. Kijk goed of een klant de lening kan terugbetalen.' },
    { beeld: tafereel('kluis', 'Voor als het tegenzit.', null), kop: 'Houd geld achter de hand', tekst: 'Er gebeurt altijd iets wat je niet had verwacht. Is je kluis dan leeg, dan moet je zelf duur lenen.' },
    { beeld: `<div class="meters drie">${meter('Winst', euro(900), 900, 700, euro(700))}${meter('Kluis', euro(3000), 3000, 4500, euro(4500))}${meter('Groen', 4, 4, 7)}</div>`, kop: 'Drie meters', tekst: `Haal elk jaar het doel voor winst en kluis. Mis je het, dan krijg je één kans om in te halen. In klas 4 is het moeilijker: dan lukt het niet altijd.` },
  ];
  let i = 0;
  const einde = () => { zet('mijn-bank-uitleg', '1'); klaar(); };
  const laat = () => {
    const x = stap[i], laatste = i === stap.length - 1;
    toon(`${x.beeld}<h1>${x.kop}</h1><p>${x.tekst}</p><div class="stippen" role="img" aria-label="Stap ${i + 1} van ${stap.length}">${stap.map((_, j) => `<i class="${j === i ? 'nu' : ''}"></i>`).join('')}</div>
      <div class="knoppen"><button id="ga">${laatste ? 'Begrepen' : 'Volgende'}</button>${laatste ? '' : '<button id="over" class="tekstknop">Sla over</button>'}</div>`);
    $('#ga').onclick = () => { if (laatste) return einde(); i++; laat(); };
    if (!laatste) $('#over').onclick = einde;
  };
  laat();
}

function jaarStart() {
  const d = doel(s), b = s.begin, rij = (n, g) => `<tr><td>${n}</td><td class="${g < 0 ? 'fout' : 'goed'}">${g < 0 ? '−' : '+'} ${euro(Math.abs(g))}</td></tr>`;
  toon(`${balk()}${dorp(s)}<div class="kaart"><h1>Jaar ${s.jaar + 1}</h1><table>${s.jaar ? '' : `<tr><td>Van spaarders</td><td>${euro(s.spaar)}</td></tr><tr><td>Van de bank zelf</td><td>${euro(REGELS.eigen)}</td></tr>`}
    ${b.af ? rij('Afgelost door klanten', b.af) : ''}${b.nood ? rij('Jouw dure lening terugbetaald', -b.nood) : ''}${b.later.map((x) => rij(x.t, x.g)).join('')}<tr class="totaal"><td>Nu in de kluis</td><td>${euro(s.kluis)}</td></tr></table>
    <p><b>Je doel:</b> ${euro(d.winst)} winst in totaal, en ${euro(d.kluis)} in de kluis aan het eind van het jaar.</p></div>${leegKaart(b.leeg)}<button id="ga">Kies je spaarrente</button>`);
  $('#ga').onclick = spaarrente;
}

function spaarrente() {
  toon(`${balk()}<h1>Kies je spaarrente</h1><p>Er staat ${euro(s.spaar)} spaargeld bij je. De andere bank geeft ${procent(s.ander)}.</p><div class="keuzes">${[1, 2, 3].map((r) => { const n = spaarGevolg(s, r); return `<button class="keuze rente" data-r="${r}"><b>${r}%</b><span>${n < 0 ? `${euro(-n)} spaargeld gaat weg` : n ? `${euro(n)} spaargeld erbij` : 'Evenveel spaargeld'}<small>Kost je dit jaar ${euro((s.spaar + n) * r / 100)} rente</small></span></button>`; }).join('')}</div>`);
  alle('[data-r]').forEach((b) => { b.onclick = () => { const e = kiesRente(s, Number(b.dataset.r)); if (!e.leeg) return leningen(); toon(`${balk()}<h1>Veel spaarders halen hun geld op</h1>${leegKaart(e.leeg)}<button id="ga">Verder</button>`); $('#ga').onclick = leningen; }; });
}

const RISICO = ['laag', 'gemiddeld', 'hoog'];
function leningen() {
  const keus = {};
  toon(`${balk()}<h1>Wie krijgt een lening?</h1><div class="kiezers">${s.aanbod.map((k) => { const x = KLANTEN[k], z = risico(k); return `<div class="klant" data-w="${k}"><div class="wie">${plaatje(x.p)}<span><b>${x.naam}</b>${x.wil}</span></div>
      <ul class="feiten"><li>${VERDIENT[x.v]}</li><li>${ACHTER[x.a]}</li><li>Betaalt jou ${REGELS.rente[z]}% rente per jaar</li>${s.niveau === 'bk' ? `<li>Risico: <b>${RISICO[z]}</b></li>` : ''}${x.b === s.belofte ? `<li class="past">Past bij jouw bank: + 2, bij de helft + 1</li>` : ''}</ul>
      <div class="drieknop" role="group" aria-label="Lening voor ${x.naam}"><button data-l="0" aria-pressed="true">Nee</button><button data-l="0.5" aria-pressed="false">De helft<small>${euro(bedrag(k, 0.5))}</small></button><button data-l="1" aria-pressed="false">Alles<small>${euro(bedrag(k, 1))}</small></button></div></div>`; }).join('')}</div>
    <div class="onder"><p><span>Nog in de kluis</span><span id="over" role="status"></span></p><p class="fout" id="let"></p><button id="ga"></button></div>`);
  const ververs = () => {
    const rest = s.kluis - telUit(keus), min = doel(s).kluis;
    $('#over').textContent = euro(rest); $('#let').textContent = rest < min ? `Minder dan je doel van ${euro(min)}. Durf je dat?` : '';
    $('#ga').textContent = Object.keys(keus).length ? 'Uitlenen' : 'Dit jaar niets uitlenen';
    alle('.klant').forEach((v) => { const w = v.dataset.w, nu = keus[w] || 0; v.classList.toggle('aan', nu > 0); v.querySelectorAll('[data-l]').forEach((b) => { const d = Number(b.dataset.l); b.setAttribute('aria-pressed', d === nu); b.disabled = d > nu && bedrag(w, d) - (nu ? bedrag(w, nu) : 0) > rest; }); });
  };
  alle('[data-l]').forEach((b) => { b.onclick = () => { const w = b.closest('.klant').dataset.w, d = Number(b.dataset.l); if (d) keus[w] = d; else delete keus[w]; ververs(); }; });
  $('#ga').onclick = () => { leenUit(s, keus); gebeurtenis(); };
  ververs();
}

function gebeurtenis() {
  const x = nu(s), wie = { koffer: 0, oven: 1, weg: 1, beker: 2, fabriek: 3, telefoon: 3, brief: 1 }[x.beeld];
  toon(`${balk()}${tafereel(x.beeld, x.ballon, wie ?? null, x.titel, x.pech ? 'sip' : 'blij')}<div><p class="label${x.pech ? '' : ' goed'}">${x.pech ? 'Tegenslag' : 'Meevaller'}</p><h1>${x.titel}</h1><p>${x.tekst}</p></div><div class="keuzes"></div>`);
  for (const k of schud(x.keuzes)) {
    const b = document.createElement('button'), e = keusGevolg(s, k);
    b.className = 'keuze'; b.innerHTML = vast(`${k.k}${chips(e)}`);
    b.onclick = () => gevolg(x, k, kiesKeuze(s, k));
    $('.keuzes').append(b);
  }
}
function gevolg(x, k, e) {
  toon(`${balk()}<p class="label${x.pech ? '' : ' goed'}">${x.titel}</p><h1>${k.k}</h1><p>${k.u}</p>${chips(e)}${leegKaart(e.leeg)}
    ${x.pech && !e.leeg ? `<p><b>Je had genoeg achter de hand.</b> Je lost het op en gaat gewoon door.</p>` : ''}<div class="kaart"><h2>Zo zit het</h2><p>${x.zit}</p></div><button id="ga">Verder</button>`);
  $('#ga').onclick = () => magGooien(s) ? gooien() : vraag(vragen[s.jaar](s));
}

/* Alleen bij gt, om het jaar: pech, geluk of niks. */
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
      const ga = $('#ga'); ga.disabled = false; ga.textContent = 'Verder'; ga.onclick = () => vraag(vragen[s.jaar](s)); ga.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    stap();
  };
  $('#ga').onclick = rol; $('#steen').onclick = rol;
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
    if (goed) { s.goed++; voeg(s, { g: REGELS.bonus }); }
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips({ g: REGELS.bonus }) : ''}<button id="ga">Verder</button>`);
    $('#ga').onclick = afrekenen;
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

/* De jaarrekening: hier zie je waar de bank van leeft. */
function afrekenen() {
  const r = rekening(s), rij = (n, g) => `<tr><td>${n}</td><td class="${g < 0 ? 'fout' : 'goed'}">${g < 0 ? '−' : '+'} ${euro(Math.abs(g))}</td></tr>`;
  toon(`${balk()}<div class="kaart"><h1>De rekening van jaar ${s.jaar + 1}</h1><table>${rij('Rente van klanten', r.in)}${rij('Rente aan spaarders', -r.uit)}${rij('Kosten van de bank', -r.kosten)}${r.pech.map((p) => rij(`${KLANTEN[p.k].naam} kan niet alles terugbetalen`, -p.v)).join('')}
    <tr class="totaal"><td>${r.netto < 0 ? 'Verlies' : 'Winst'}</td><td class="${r.netto < 0 ? 'fout' : 'goed'}">${euro(Math.abs(r.netto))}</td></tr></table>${r.pech.length ? `<p>Dat is pech, voor de klant en voor jou. De rest van de lening krijg je volgend jaar terug.</p>` : ''}</div>${leegKaart(r.leeg)}<button id="ga">Verder</button>`);
  $('#ga').onclick = jaarEinde;
}

const mist = () => { const d = doel(s); return [s.winst < d.winst ? `${euro(d.winst - s.winst)} winst` : '', s.kluis < d.kluis ? `${euro(d.kluis - s.kluis)} in de kluis` : ''].filter(Boolean).join(' en '); };
function jaarEinde() {
  if (doelGehaald(s)) return jaarUitslag(false);
  const kansen = Object.keys(s.st.inhaal).filter((i) => kanInhalen(s, i));
  toon(`${balk()}<h1>Je mist nog ${mist()}</h1><h2>Eén kans om in te halen</h2>
    <div class="keuzes">${kansen.map((i) => `<button class="keuze" data-i="${i}">${s.st.inhaal[i].k}${chips(s.st.inhaal[i])}</button>`).join('')}</div><button id="niet" class="tekstknop">Niet inhalen</button>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => { haalIn(s, b.dataset.i); jaarUitslag(true); }; });
  $('#niet').onclick = () => jaarUitslag(true);
}
function jaarUitslag(ingehaald) {
  const ok = doelGehaald(s), laatste = s.jaar === REGELS.jaren - 1, b = BELOFTES[s.belofte], nog = beloofd(s) - s.punten, d = doel(s);
  s.doelen.push(ok);
  if (!ok) { if (s.winst < d.winst) s.gemist.winst++; if (s.kluis < d.kluis) s.gemist.kluis++; }
  toon(`${balk()}${dorp(s)}<h1 class="${ok ? 'goed' : ''}">Jaar ${s.jaar + 1} ${ok ? `${ingehaald ? 'toch ' : ''}gehaald!` : 'nog niet gehaald'}</h1>
    ${ok ? '' : `<p>Je mist ${mist()}. ${laatste ? '' : 'Je gaat gewoon verder. Volgend jaar kan het wel lukken.'}</p>`}
    ${s.winst < 0 ? '<p>Je bank staat op verlies. De toezichthouder van de banken kijkt nu met je mee.</p>' : ''}
    <p><b>${b.titel}:</b> ${nog > 0 ? `nog ${nog} ${nog === 1 ? 'punt' : 'punten'} te gaan` : 'dat is je gelukt'}.</p>
    <button id="ga">${laatste ? 'Bekijk je uitslag' : 'Naar het volgende jaar'}</button>`);
  $('#ga').onclick = () => { if (laatste) return einde(); s.jaar++; startJaar(s); jaarStart(); };
}

function einde() {
  const b = BELOFTES[s.belofte], past = waargemaakt(s), sterk = gezond(s), alles = past && sterk, oud = record(), nieuw = s.winst > oud, jaren = s.doelen.filter(Boolean).length, d = doel(s);
  if (nieuw) zet(plek('record'), s.winst);
  if (alles) zet(plek('doelen'), [...new Set([...gelukt(), s.belofte])].join(','));
  const af = gelukt(), regel = (ok, t) => `<li class="${ok ? 'goed' : ''}">${ok ? 'Gelukt: ' : 'Nog niet: '}${t}</li>`;
  const uitslag = [`Mijn bank, vmbo klas ${s.klas} ${s.niveau}`, `Winst: ${euro(s.winst)}`, `${b.titel}: ${alles ? 'gelukt' : 'nog niet gelukt'}`, `Jaren gehaald: ${jaren} van de ${REGELS.jaren}`, `Vragen goed: ${s.goed} van de ${s.vragen}`].join('\n');
  toon(`${TERUG}${dorp(s)}<h1 class="${alles ? 'goed' : ''}">${alles ? `${ik.naam ? `${ik.naam}, het` : 'Het'} is je gelukt!` : 'Deze keer nog niet gelukt'}</h1><p class="cijfer"${s.winst < 0 ? ' style="color:inherit"' : ''}>${euro(Math.abs(s.winst))}</p><p>${s.winst < 0 ? 'verlies' : 'winst'} in ${REGELS.jaren} jaar</p>
    ${nieuw ? '<p class="kop goed"><b>Nieuw record!</b></p>' : oud ? `<p class="kop"><b>Jouw record: ${euro(oud)}</b></p>` : ''}
    <div class="kaart"><ul class="feiten">${regel(past, `${b.titel.toLowerCase()} (${s.punten} van de ${beloofd(s)} punten)`)}${regel(sterk, sterk ? 'genoeg winst en genoeg in de kluis' : `je miste ${mist()}`)}</ul>${alles ? `<p>${b.gelukt}</p>` : ''}</div>
    <p>Je haalde ${jaren} van de ${REGELS.jaren} jaren en had ${s.goed} van de ${s.vragen} vragen goed.</p>
    ${alles ? '' : `<div class="kaart"><h2>Tip voor de volgende keer</h2><p>${tip(s)}</p></div>`}
    ${alles ? `<p>${af.length === 4 ? 'Je hebt nu alle vier de banken gehad!' : `Dit is bank ${af.length} van de 4.`}</p>` : ''}
    <div class="knoppen"><button id="weer">${alles ? 'Speel opnieuw' : 'Speel nog eens, met andere vragen'}</button>${alles ? '' : '<button id="kies" class="wit">Kies een andere bank</button>'}<button id="deel" class="wit">Deel je uitslag</button></div>`);
  $('#weer').onclick = () => { if (alles) { belofte = null; return start(); } begin(); };
  if (!alles) $('#kies').onclick = () => { belofte = null; start(); };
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
