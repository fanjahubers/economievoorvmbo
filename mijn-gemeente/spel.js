/* Mijn gemeente: de schermen. Inhoud in inhoud.js, regels in regels.js, tekeningen in figuur.js en tekening.js. */
const vak = document.getElementById('scherm');
const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const $ = (q) => vak.querySelector(q), alle = (q) => [...vak.querySelectorAll(q)];
const KLASSEN = [['bk', '3'], ['gt', '3'], ['bk', '4'], ['gt', '4']];
let s, niveau = haal('mijn-gemeente-niveau') === 'gt' ? 'gt' : 'bk', klas = haal('mijn-gemeente-klas') === '4' ? '4' : '3', belofte = null;

/* Het figuurtje en de naam uit Mijn toekomst, als die op dit toestel staan. */
try {
  const w = JSON.parse(haal('mijn-toekomst-figuur') || '{}');
  for (const k in KEUS) if (KEUS[k].includes(w[k])) ik[k] = w[k];
  ik.naam = String(w.naam || '').replace(/[<>&"]/g, '').trim().slice(0, 14);
} catch {}
/* Record en waargemaakte beloftes, per niveau. Alleen op dit toestel. */
/* Klas 3 gebruikt de oude plek, zodat een bestaand record blijft staan. */
const plek = (n) => `mijn-gemeente-${n}-${niveau}${klas === '4' ? '4' : ''}`;
const record = () => Number(haal(plek('record'))) || 0;
const gelukt = () => (haal(plek('beloftes')) || '').split(',').filter((b) => BELOFTES[b]);

const vast = (t) => t.replace(/€ (?=\d)/g, '€\u00a0');
function toon(html) {
  vak.innerHTML = vast(html);
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const deel = (n, van) => Math.max(0, Math.min(100, Math.round(n / van * 100)));
const meter = (naam, waarde, n, van, tekst) => `<div class="meter"><div><span>${naam}</span><b>${waarde}</b></div><div class="lijn${n >= van ? ' vol' : ''}"><i style="width:${deel(n, van)}%"></i></div><small>Doel: ${tekst || van}</small></div>`;
function meters() {
  const d = doel(s), b = BELOFTES[s.belofte];
  return `<div class="meters drie">${meter('Geld', miljoen(s.kas, true), s.kas, d.geld, miljoen(d.geld, true))}${meter('Tevreden', tevreden(s), tevreden(s), d.tevreden)}${meter(b.naam, s.punten, s.punten, nodig(s))}</div>`;
}
const pad = () => `<div class="pad vier" role="img" aria-label="Jaar ${s.jaar + 1} van 4">${[0, 1, 2, 3].map((i) => `<i class="${i < s.jaar ? (s.doelen[i] ? 'af' : 'net') : i === s.jaar ? 'nu' : ''}"></i>`).join('')}</div>`;
const balk = () => `<div class="balk"><span>Jaar ${s.jaar + 1} van 4</span><span class="rechts">${pad()}${OPNIEUW}</span></div>${meters()}`;
const chip = (naam, n, tekst, omgekeerd) => n ? `<span class="${(n > 0) !== !!omgekeerd ? 'op' : 'neer'}">${naam} ${n > 0 ? '+' : '−'} ${tekst(Math.abs(n))}</span>` : '';
const chips = (e) => { const c = chip('Geld', e.g, miljoen) + chip('Tevreden', e.t, String) + (e.v ? chip('Elk jaar', -e.v, miljoen) : ''); return c ? `<div class="gevolg">${c}</div>` : ''; };

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn gemeente</span></nav>`;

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
  const r = record(), af = gelukt();
  toon(`${TERUG}${tafereel('gemeentehuis', 'Ik heb een plan!', null)}<h1>Mijn gemeente</h1>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Je bent de nieuwe wethouder en gaat over het geld. Maak in vier jaar je belofte waar.</p>
    <div class="klassen rij2" role="group" aria-label="Kies je klas">${KLASSEN.map(([n, j]) => `<button data-k="${n}" data-j="${j}" aria-pressed="${n === niveau && j === klas}">Vmbo klas ${j} ${n}</button>`).join('')}</div>
    ${r ? `<p class="kop"><b>Jouw record: een ${komma(r)}</b></p>` : ''}<h2>Kies je belofte</h2>
    <div class="dromen">${Object.entries(BELOFTES).map(([k, b]) => `<button class="droom" data-d="${k}" aria-pressed="${k === belofte}">${kaartje(k)}<span>${b.titel}${af.includes(k) ? '<small class="af">Waargemaakt</small>' : ''}</span></button>`).join('')}</div>
    <div class="knoppen"><button id="ga"${belofte ? '' : ' disabled'}>Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>`);
  alle('[data-k]').forEach((k) => { k.onclick = () => { niveau = k.dataset.k; klas = k.dataset.j; zet('mijn-gemeente-niveau', niveau); zet('mijn-gemeente-klas', klas); start(); }; });
  alle('[data-d]').forEach((k) => { k.onclick = () => { belofte = k.dataset.d; alle('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x === k)); $('#ga').disabled = false; }; });
  const begin = () => { s = nieuwSpel(belofte, niveau, klas); jaarStart(); };
  $('#ga').onclick = () => { if (haal('mijn-gemeente-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
}

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const stap = [
    { beeld: tafereel('zwembad', 'Dit wil ik!', 0), kop: 'Kies je plannen', tekst: 'Elk jaar krijg je geld. Jij kiest wat je ermee doet. Veel plannen kosten daarna elk jaar geld.' },
    { beeld: mensen([75, 68, 42, 55]), kop: 'Vier inwoners', tekst: 'Een scholier, een ouder, een oudere en een winkelier. Ze willen niet allemaal hetzelfde.' },
    { beeld: `<div class="meters drie">${meter('Geld', miljoen(0.6, true), 0.6, 1, miljoen(1, true))}${meter('Tevreden', 65, 65, 61)}${meter('Groen', 2, 2, 5)}</div>`, kop: 'Drie meters', tekst: 'Houd geld achter de hand, want er gebeurt altijd iets. Houd je inwoners tevreden. En denk aan je belofte.' },
    { beeld: tafereel('brief', 'Een acht!', 3), kop: 'Je krijgt een cijfer', tekst: 'Na vier jaar geven je inwoners je een cijfer. Mis je het doel van een jaar? Dan krijg je één kans om in te halen. In klas 4 is het moeilijker: dan moet je ook het laatste jaar halen.' },
  ];
  let i = 0;
  const einde = () => { zet('mijn-gemeente-uitleg', '1'); klaar(); };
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
  const d = doel(s);
  toon(`${balk()}${gemeente(s)}<div class="kaart"><h1>Jaar ${s.jaar + 1}</h1><table><tr><td>Nieuw geld</td><td class="goed">+ ${miljoen(s.st.inkomen)}</td></tr>
    ${s.vast ? `<tr><td>Kosten van eerdere keuzes</td><td class="${s.vast > 0 ? 'fout' : 'goed'}">${s.vast > 0 ? '−' : '+'} ${miljoen(Math.abs(s.vast))}</td></tr>` : ''}<tr class="totaal"><td>Dit heb je nu</td><td>${miljoen(s.kas)}</td></tr></table>
    <p><b>Je doel:</b> tevreden op ${d.tevreden} en nog ${miljoen(d.geld)} over aan het eind van het jaar.${s.klas === '4' && s.jaar === REGELS.jaren - 1 ? ' Dit is het laatste jaar. Haal je dit doel, dan telt je belofte.' : ''}</p><button id="ga">Kies je plannen</button></div>`);
  $('#ga').onclick = plannen;
}

function plannen() {
  let keus = [];
  const blij = (m) => { const top = Math.max(...m); return INWONERS.filter((_, i) => m[i] >= Math.min(6, top)).join(' en ').toLowerCase(); };
  const later = (v) => v > 0 ? `, daarna ${miljoen(v)} per jaar` : v < 0 ? `, daarna bespaar je ${miljoen(-v)} per jaar` : '';
  toon(`${balk()}<h1>Kies je plannen</h1><div class="keuzes">${s.aanbod.map((p) => { const x = PLANNEN[p], b = x.b[s.belofte]; return `<button class="plan" data-p="${p}" aria-pressed="false">${plaatje(p)}<span><b>${x.naam}</b>${miljoen(x.g)}${later(x.v)}<br>Blij: ${blij(x.m)}${b ? `<br><i>${BELOFTES[s.belofte].naam} + ${b}</i>` : ''}</span></button>`; }).join('')}</div>
    <div class="onder"><p><span>Nog over</span><span id="over" role="status"></span></p><button id="ga"></button></div>`);
  const ververs = () => {
    const rest = rond(s.kas - kosten(keus));
    $('#over').textContent = miljoen(rest); $('#ga').textContent = keus.length ? 'Uitvoeren' : 'Dit jaar geen plannen';
    alle('.plan').forEach((b) => { const aan = keus.includes(b.dataset.p); b.setAttribute('aria-pressed', aan); b.disabled = !aan && PLANNEN[b.dataset.p].g > rest; });
  };
  alle('.plan').forEach((b) => { b.onclick = () => { const p = b.dataset.p; keus = keus.includes(p) ? keus.filter((x) => x !== p) : [...keus, p]; ververs(); }; });
  $('#ga').onclick = () => reactie(keus, voerUit(s, keus));
  ververs();
}

/* Twee inwoners zeggen iets: iemand die blij is met een plan en iemand die weinig merkt. */
const MOPPER = ['En wanneer mag ik iets kiezen?', 'Mijn kinderen vragen of er nog iets komt.', 'Vroeger vroegen ze mij ook wat.', 'Mijn winkel staat er ook nog.'];
function reactie(keus, e) {
  const min = e.m.indexOf(Math.min(...e.m)), zeg = keus.length ? PLANNEN[keus[Math.floor(Math.random() * keus.length)]].zeg : null;
  const regel = (i, t) => `<p class="zeg"><b>${INWONERS[i]}:</b> “${t}”</p>`;
  toon(`${balk()}${gemeente(s)}<h1>Zo reageren je inwoners</h1>${mensen(s.m, e.m)}${zeg ? regel(...zeg) : ''}${e.m[min] < 0 && (!zeg || zeg[0] !== min) ? regel(min, MOPPER[min]) : ''}<button id="ga">Verder</button>`);
  $('#ga').onclick = gebeurtenis;
}

function gebeurtenis() {
  const x = nu(s);
  toon(`${balk()}${tafereel(x.beeld, x.ballon, x.wie, x.titel)}<div><h1>${x.titel}</h1><p>${x.tekst}</p></div><div class="keuzes"></div>`);
  for (const k of schud(x.keuzes)) {
    const b = document.createElement('button');
    b.className = 'keuze'; b.innerHTML = vast(`${k.k}<small>${k.g ? `Geld ${k.g > 0 ? '+' : '−'} ${miljoen(Math.abs(k.g))}` : 'Kost geen geld'}</small>`);
    if (!kan(s, k)) { b.disabled = true; b.innerHTML += `<small>Hiervoor heb je ${miljoen(k.nodig)} nodig</small>`; }
    b.onclick = () => gevolg(x, k, kiesKeuze(s, x, k));
    $('.keuzes').append(b);
  }
}
function gevolg(x, k, e) {
  toon(`${balk()}<p class="label">${x.titel}</p><h1>${k.k}</h1><p>${k.u}</p>${chips(e)}${mensen(s.m, k.m)}
    <div class="kaart"><h2>Zo zit het</h2><p>${x.zit}</p></div><button id="ga">Verder</button>`);
  $('#ga').onclick = () => vraag(wissel(x[s.niveau], x.nr + s.niveau));
}

function vraag(q) {
  const kies = !!q.o, eenheid = q.e || '';
  s.vragen++;
  toon(`${balk()}<div class="kaart reken"><p class="label goed">Vraag voor ${miljoen(REGELS.bonus)}</p><h1>${q.v}</h1>
    ${kies ? `<div class="keuzes">${schud([q.a, ...q.o]).map((o) => `<button class="keuze" data-o="${o}">${o}</button>`).join('')}</div>` : `
    <form><label class="invoer">${eenheid === '€' ? '€' : ''}<input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord">${eenheid !== '€' ? eenheid : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${q.n === 2 ? 'Rond af op twee cijfers achter de komma.' : q.n === 1 ? 'Rond af op één cijfer achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`}</div>`);
  const klaar = (goed, afronden) => {
    if (goed) { s.goed++; s.kas = rond(s.kas + REGELS.bonus); }
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips({ g: REGELS.bonus }) : ''}<button id="ga">Verder</button>`);
    $('#ga').onclick = jaarEinde;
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

/* Wat er nog mist voor het doel van dit jaar. */
const punten = (n) => `${n} ${n === 1 ? 'punt' : 'punten'} bij tevreden`;
const mist = () => { const d = doel(s); return [s.kas < d.geld ? miljoen(rond(d.geld - s.kas)) : '', tevreden(s) < d.tevreden ? punten(d.tevreden - tevreden(s)) : ''].filter(Boolean).join(' en '); };
function jaarEinde() {
  if (doelGehaald(s)) return jaarUitslag(false);
  const kansen = Object.keys(INHAAL).filter((i) => kanInhalen(s, i));
  toon(`${balk()}<h1>Je mist nog ${mist()}</h1>${mensen(s.m)}<h2>Eén kans om in te halen</h2>
    <div class="keuzes">${kansen.map((i) => `<button class="keuze" data-i="${i}">${INHAAL[i].k}${chips(inhaalGevolg(s, i))}</button>`).join('')}</div><button id="niet" class="tekstknop">Niet inhalen</button>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => { haalIn(s, b.dataset.i); jaarUitslag(true); }; });
  $('#niet').onclick = () => jaarUitslag(true);
}
function jaarUitslag(ingehaald) {
  const ok = doelGehaald(s), laatste = s.jaar === REGELS.jaren - 1, b = BELOFTES[s.belofte], nog = nodig(s) - s.punten;
  s.doelen.push(ok);
  if (!ok) { s.gemist = s.gemist || { geld: 0, tevreden: 0 }; for (const [m, n] of [['geld', s.kas], ['tevreden', tevreden(s)]]) if (n < doel(s)[m]) s.gemist[m]++; }
  toon(`${balk()}${gemeente(s)}<h1 class="${ok ? 'goed' : ''}">Jaar ${s.jaar + 1} ${ok ? `${ingehaald ? 'toch ' : ''}gehaald!` : 'nog niet gehaald'}</h1>
    ${ok ? '' : `<p>Je mist ${mist()}. ${laatste ? '' : 'Je gaat gewoon verder: je belofte kan nog lukken.'}</p>`}
    ${s.kas < 0 ? '<p>Je hebt een tekort. De provincie kijkt nu mee met je begroting.</p>' : ''}
    <p><b>${b.titel}:</b> ${nog > 0 ? `nog ${nog} ${nog === 1 ? 'punt' : 'punten'} te gaan` : 'je belofte is waargemaakt'}.</p>
    <button id="ga">${laatste ? 'Bekijk je cijfer' : 'Naar het volgende jaar'}</button>`);
  $('#ga').onclick = () => { if (laatste) return einde(); s.jaar++; startJaar(s); jaarStart(); };
}

function einde() {
  const b = BELOFTES[s.belofte], win = gewonnen(s), c = cijfer(s), oud = record(), nieuw = c > oud, jaren = s.doelen.filter(Boolean).length, top = belangrijk(s);
  if (nieuw) zet(plek('record'), c);
  if (win) zet(plek('beloftes'), [...new Set([...gelukt(), s.belofte])].join(','));
  const af = gelukt(), over = Object.keys(BELOFTES).filter((k) => !af.includes(k));
  const uitslag = [`Mijn gemeente, vmbo klas ${s.klas} ${s.niveau}`, `Cijfer van mijn inwoners: ${komma(c)}`, `Belofte: ${b.titel.toLowerCase()}, ${win ? 'waargemaakt' : 'nog niet waargemaakt'}`, `Jaren gehaald: ${jaren} van de 4`].join('\n');
  toon(`${TERUG}${gemeente(s)}<h1>${ik.naam ? `${ik.naam}, je` : 'Je'} inwoners geven je een</h1><p class="cijfer">${komma(c)}</p>
    ${nieuw ? '<p class="kop goed"><b>Nieuw record!</b></p>' : `<p class="kop"><b>Jouw record: een ${komma(oud)}</b></p>`}${mensen(s.m)}
    <p>${win ? `<b class="goed">Je belofte is waargemaakt.</b> ${b.gelukt}` : waargemaakt(s) ? `<b>Je belofte is gelukt, maar het laatste jaar nog niet.</b> Je miste nog ${mist()}.` : `<b>Je belofte is nog niet gelukt.</b> Je miste nog ${nodig(s) - s.punten} ${nodig(s) - s.punten === 1 ? 'punt' : 'punten'} voor ${b.titel.toLowerCase()}.`} Je haalde ${jaren} van de 4 jaren en had ${s.goed} van de ${s.vragen} vragen goed.</p>
    ${win ? '' : `<div class="kaart"><h2>Tip voor de volgende keer</h2><p>${tip(s)}</p></div>`}
    <div class="kaart"><h2>Deze keuzes telden het meest</h2><ol>${top.map((x) => `<li><b>${x.titel}</b>${x.keuze ? `: ${x.keuze}` : ''}${chips({ g: x.g, t: Math.round(x.t) })}</li>`).join('')}</ol></div>
    <p>${over.length ? `Je maakte ${af.length} van de 4 beloftes waar.` : 'Je maakte alle 4 de beloftes waar!'}</p>
    <div class="knoppen"><button id="weer">${win ? 'Speel opnieuw' : 'Speel nog eens, met andere vragen'}</button><button id="deel" class="wit">Deel je uitslag</button></div>`);
  $('#weer').onclick = () => { belofte = null; start(); };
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
