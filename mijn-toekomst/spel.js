/* Mijn toekomst: de schermen. Inhoud in situaties.js, regels in regels.js, tekeningen in tekening.js. */
const vak = document.getElementById('scherm');
const haal = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const zet = (k, w) => { try { localStorage.setItem(k, w); } catch {} };
const $ = (q) => vak.querySelector(q), alle = (q) => [...vak.querySelectorAll(q)];
const KLASSEN = [['bk', '3'], ['gt', '3'], ['bk', '4'], ['gt', '4']];
let s, niveau = haal('mijn-toekomst-niveau') === 'gt' ? 'gt' : 'bk', klas = haal('mijn-toekomst-klas') === '4' ? '4' : '3', droom = null;

/* Naam en figuurtje blijven op dit toestel en gaan niet mee met de uitslag. */
const FIGUUR = 'mijn-toekomst-figuur', netjes = (n) => String(n || '').replace(/[<>&"]/g, '').trim().slice(0, 14);
try {
  const w = JSON.parse(haal(FIGUUR) || '{}');
  for (const k in KEUS) if (KEUS[k].includes(w[k])) ik[k] = w[k];
  if (KEUS.hoofd.includes(w.kapsel)) ik.hoofd = w.kapsel;
  ik.naam = netjes(w.naam);
} catch {}

/* Euroteken en bedrag blijven op één regel. */
const vast = (t) => t.replace(/€ (?=\d)/g, '€\u00a0');
function toon(html) {
  vak.innerHTML = vast(html);
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const stand = () => s.w.rust >= 45 ? 'blij' : s.w.rust >= 20 ? 'neutraal' : 'sip';
const deel = (n, van) => Math.max(0, Math.min(100, Math.round(n / van * 100)));
const meter = (naam, waarde, p, vol, van) => `<div class="meter"><div><span>${naam}</span><b>${waarde}</b></div><div class="lijn${vol ? ' vol' : ''}"><i style="width:${p}%"></i></div><small>Doel: ${van}</small></div>`;
/* Beide meters lopen tot het doel van dit level. Groen = genoeg. */
function meters() {
  const d = doel(s), t = telt(s);
  return `<div class="meters">${meter('Geld', euro(Math.round(s.w.geld)), deel(t, d.geld), t >= d.geld, euro(d.geld))}${meter('Rust', s.w.rust, deel(s.w.rust, d.rust), s.w.rust >= d.rust, d.rust)}</div>${s.w.schuld > 0 ? `<p class="zacht">Schuld: ${euro(Math.round(s.w.schuld))}</p>` : ''}`;
}
const balk = () => `<div class="balk"><span>${REGELS.levels[s.level].naam}</span><span class="rechts">${pad(s.level, s.doelen)}${OPNIEUW}</span></div>${meters()}`;
const chip = (naam, n, tekst, omgekeerd) => n ? `<span class="${(n > 0) !== !!omgekeerd ? 'op' : 'neer'}">${naam} ${n > 0 ? '+' : '−'} ${tekst(Math.abs(n))}</span>` : '';
const chips = (e) => { const c = chip('Geld', e.g, euro) + chip('Rust', e.r, String) + chip('Schuld', e.s, euro, true); return c ? `<div class="gevolg">${c}</div>` : ''; };

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn toekomst</span></nav>`;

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
  toon(`${TERUG}${tafereel('school', 'Wat wil ik later?', 0, 'blij', 'Jij staat voor het mbo')}${GAMES ? '' : `<button id="figuur" class="wit">${haal(FIGUUR) ? 'Pas je figuurtje aan' : 'Maak je figuurtje'}</button>`}<h1>Mijn toekomst</h1>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Je bent 16 jaar en net klaar met het vmbo. Lukt het om je droom te halen voor je 26e?</p>
    <div class="klassen rij2" role="group" aria-label="Kies je klas">${KLASSEN.map(([n, j]) => `<button data-k="${n}" data-j="${j}" aria-pressed="${n === niveau && j === klas}">Vmbo klas ${j} ${n}</button>`).join('')}</div>
    <h2>Kies je droom</h2>
    <div class="dromen">${Object.keys(DROMEN).map((k) => [k, droomVan(k, klas)]).map(([k, d]) => `<button class="droom" data-d="${k}" aria-pressed="${k === droom}"><svg viewBox="210 50 180 142" aria-hidden="true"><rect x="210" y="50" width="180" height="142" fill="${LUCHT[Object.keys(DROMEN).indexOf(k)]}"/>${DING[k]()}</svg><span>${d.naam}<small>${euro(d.geld)} en ${d.rust} rust</small></span></button>`).join('')}</div>
    <div class="knoppen"><button id="ga"${droom ? '' : ' disabled'}>Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>`);
  alle('[data-k]').forEach((k) => { k.onclick = () => { niveau = k.dataset.k; klas = k.dataset.j; zet('mijn-toekomst-niveau', niveau); zet('mijn-toekomst-klas', klas); start(); }; });
  alle('[data-d]').forEach((k) => { k.onclick = () => { droom = k.dataset.d; alle('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x === k)); $('#ga').disabled = false; }; });
  const begin = () => { s = nieuwSpel(droom, niveau, klas); levelStart(); };
  $('#ga').onclick = () => { if (haal('mijn-toekomst-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
  if (!GAMES) $('#figuur').onclick = maakFiguur;
}

/* Je eigen figuurtje: naam, huidskleur, haar en trui. Het gezicht hoort bij het spel: dat laat zien hoeveel rust je hebt. */
/* Je figuurtje als tekening bewaren, zodat het startscherm van de app en Mijn kraam het ook laten zien. */
function deelFiguur() {
  if (haal(FIGUUR)) zet('mijn-figuurtje', JSON.stringify({ op: mijnFiguur(0, { arm: 'op' }), blij: mijnFiguur(0), sip: mijnFiguur(0, { stand: 'sip' }) }));
}
function maakFiguur() {
  const w = { ...ik, trui: ik.trui || T };
  const kleur = (soort, naam, c, i) => `<button type="button" class="kleur" data-s="${soort}" data-w="${c}" style="background:${c}" aria-label="${naam} ${i + 1}"></button>`;
  const rij = (id, kop) => `<div data-rij="${id}"><h2>${kop}</h2><div class="kleuren" id="${id}" role="group" aria-label="${kop}"></div></div>`;
  toon(`${TERUG}<div id="voorbeeld"></div><h1>Maak je figuurtje</h1>
    <label class="naam"><b>Je naam</b><input id="naam" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" value="${w.naam}"></label>
    ${rij('r-huid', 'Huidskleur')}${rij('r-kapsel', 'Haar')}${rij('r-haar', 'Haarkleur')}${rij('r-extra', 'Accessoires')}${rij('r-doek', 'Kleur')}${rij('r-trui', 'Trui')}
    <button id="ga">Klaar</button>`);
  const teken = (nieuw) => {
    $('#voorbeeld').innerHTML = `<svg class="beeld" viewBox="0 48 300 152" role="img" aria-label="Jouw figuurtje"><rect y="48" width="300" height="152" fill="${LUCHT[0]}"/><rect y="190" width="300" height="10" fill="#E9DFC9"/><path d="M0 190h300" stroke="${D}" stroke-width="2"/>${mijnFiguur(150, { arm: 'op' }, w)}</svg>`;
    if (nieuw) {
      $('#r-huid').innerHTML = KEUS.huid.map((c, i) => kleur('huid', 'Huidskleur', c, i)).join('');
      $('#r-trui').innerHTML = KEUS.trui.map((c, i) => kleur('trui', 'Trui', c, i)).join('');
      $('#r-haar').innerHTML = KEUS.haar.map((c, i) => kleur('haar', 'Haarkleur', c, i)).join('');
      $('#r-doek').innerHTML = KEUS.doek.map((c, i) => kleur('doek', 'Kleur', c, i)).join('');
      const plaatje = (soort) => KEUS[soort].map((k) => `<button type="button" class="kapsel" data-s="${soort}" data-w="${k}" aria-label="${k}"></button>`).join('');
      $('#r-kapsel').innerHTML = plaatje('kapsel'); $('#r-extra').innerHTML = plaatje('hoofd') + plaatje('bril');
    }
    /* De kleur van een pet, muts of hoofddoek. */
    $('[data-rij=r-doek]').hidden = !w.hoofd; $('[data-rij=r-doek] h2').textContent = `Kleur ${w.hoofd}`;
    alle('.kapsel').forEach((b) => { b.innerHTML = `<svg viewBox="16 52 68 68" aria-hidden="true">${mijnFiguur(50, {}, { ...w, hoofd: '', bril: '', [b.dataset.s]: b.dataset.w })}</svg>`; });
    alle('[data-s]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.w === w[b.dataset.s]));
  };
  teken(true);
  vak.querySelectorAll('.kleuren').forEach((r) => { r.onclick = (e) => { const b = e.target.closest('[data-s]'); if (!b) return; const { s: soort, w: keus } = b.dataset; w[soort] = ['hoofd', 'bril'].includes(soort) && w[soort] === keus ? '' : keus; teken(); }; });
  $('#naam').onkeydown = (e) => { if (e.key === 'Enter') $('#naam').blur(); };
  $('#ga').onclick = () => { ik = { ...w, naam: netjes($('#naam').value) }; zet(FIGUUR, JSON.stringify(ik)); deelFiguur(); if (GAMES) location.href = GAMES; else start(); };
}

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const stap = [
    { beeld: tafereel('sleutel', 'Wat doe ik?', 3, 'neutraal'), kop: 'Jij kiest', tekst: 'Je krijgt situaties uit het echte leven. Jij kiest wat je doet en ziet wat er gebeurt.' },
    { beeld: `<div class="meters">${meter('Geld', euro(1200), 60, false, euro(2000))}${meter('Rust', 60, 100, true, 50)}</div>`, kop: 'Let op geld en rust', tekst: 'Bijna elke keuze verandert je geld of je rust. Een meter is groen als je je doel hebt. Een schuld gaat van je geld af.' },
    { beeld: tafereel('laptop', 'Even rekenen', 1), kop: 'Twee vragen per level', tekst: `Heb je een vraag goed? Dan krijg je ${euro(REGELS.bonus)}. Rond precies af, anders is hij fout.` },
    { beeld: tafereel('spaarpot', 'Bijna genoeg!', 4), kop: 'Haal je droom', tekst: 'Er zijn vijf levels met elk een doel. Nog niet gehaald? Dan krijg je één kans om in te halen. Is je geld of rust op? Dan krijg je hulp. In klas 4 is het moeilijker: dan lukt het niet altijd.' },
  ];
  let i = 0;
  const einde = () => { zet('mijn-toekomst-uitleg', '1'); klaar(); };
  const laat = () => {
    const x = stap[i], laatste = i === stap.length - 1;
    toon(`${x.beeld}<h1>${x.kop}</h1><p>${x.tekst}</p><div class="stippen" role="img" aria-label="Stap ${i + 1} van ${stap.length}">${stap.map((_, j) => `<i class="${j === i ? 'nu' : ''}"></i>`).join('')}</div>
      <div class="knoppen"><button id="ga">${laatste ? 'Begrepen' : 'Volgende'}</button>${laatste ? '' : '<button id="over" class="tekstknop">Sla over</button>'}</div>`);
    $('#ga').onclick = () => { if (laatste) return einde(); i++; laat(); };
    if (!laatste) $('#over').onclick = einde;
  };
  laat();
}

function levelStart() {
  const l = REGELS.levels[s.level];
  toon(`${balk()}<div class="kaart"><p class="label">${ik.naam ? `${ik.naam}, level` : 'Level'} ${s.level + 1} van 5</p><h1>${l.naam}: ${l.kop.toLowerCase()}</h1><p><b>${s.level === 4 ? 'Je droom' : 'Je doel'}:</b> ${euro(doel(s).geld)} en ${doel(s).rust} rust. Aan het eind van het level komt er ${euro(l.over + s.w.per)} inkomen bij.</p><button id="ga">Verder</button></div>`);
  $('#ga').onclick = situatie;
}

function situatie() {
  const x = huidige(s);
  if (!x) return levelEinde();
  const extra = (x.soort || x.nieuws || x.deel) && `<p class="label">${x.nieuws ? 'Uit het nieuws' : x.soort === 'pech' ? 'Onverwacht: pech' : x.soort ? 'Onverwacht: geluk' : x.deel}</p>`;
  toon(`${balk()}${tafereel(x.beeld, x.ballon, s.level, x.soort === 'pech' || x.sip ? 'sip' : stand(), x.titel)}<div>${extra || ''}<h1>${x.titel}</h1><p>${x.tekst}</p></div>
    <div class="keuzes"></div>`);
  /* Volgorde wisselt, zodat de beste keuze niet steeds op dezelfde plek staat. */
  for (const k of schud(x.keuzes)) {
    if (k.schuld && !kan(s, k)) continue;
    const b = document.createElement('button');
    b.className = 'keuze'; b.innerHTML = vast(k.k);
    if (!kan(s, k)) { b.disabled = true; b.innerHTML += `<small>Hiervoor heb je ${euro(k.nodig)} nodig</small>`; }
    b.onclick = () => {
      if (k.opnieuw) { b.disabled = true; b.innerHTML = vast(`${k.k}<small>${k.u} ${x.zit}</small>`); return; }
      gevolg(x, k, kiesKeuze(s, x, k));
    };
    $('.keuzes').append(b);
  }
}

function gevolg(x, k, e) {
  toon(`${balk()}<p class="label">${x.titel}</p><h1>${k.k}</h1><p>${e.u}</p>${chips(e)}
    <div class="kaart"><h2>Zo zit het</h2><p>${x.zit}</p></div><button id="ga">Verder</button>`);
  $('#ga').onclick = () => s.vraagNrs.includes(x.nr) && x[s.niveau] ? vraag(wissel(x[s.niveau], parseInt(x.nr) + s.niveau)) : volgende();
}
function volgende() { const nul = opNul(s); if (nul) return hulpScherm(nul); situatie(); }

function vraag(q) {
  const kies = !!q.o, eenheid = q.e || '';
  s.vragen++;
  toon(`${balk()}<div class="kaart reken"><p class="label goed">Vraag voor ${euro(REGELS.bonus)}</p><h1>${q.v}</h1>
    ${kies ? `<div class="keuzes">${schud([q.a, ...q.o]).map((o) => `<button class="keuze" data-o="${o}">${o}</button>`).join('')}</div>` : `
    <form><label class="invoer">${eenheid === '€' ? '€' : ''}<input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord">${eenheid !== '€' ? eenheid : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${q.n === 2 ? 'Rond af op twee cijfers achter de komma.' : q.n === 1 ? 'Rond af op één cijfer achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`}</div>`);
  const klaar = (goed, afronden) => {
    if (goed) { s.goed++; s.w.geld = cent(s.w.geld + REGELS.bonus); }
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips({ g: REGELS.bonus }) : ''}<button id="ga">Verder</button>`);
    $('#ga').onclick = volgende;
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

function hulpScherm(nul) {
  toon(`${balk()}${tafereel('hulp', 'Wie kan mij helpen?', s.level, 'neutraal')}<h1>${nul === 'geld' ? 'Je geld is op' : 'Het is even te veel'}</h1>
    <p>Dit kan iedereen gebeuren. Hulp vragen is slim. Wie vraag je?</p>
    <div class="keuzes">${['Iemand die ik vertrouw', 'Mijn mentor of begeleider', 'De gemeente of een jongerenwerker'].map((k) => `<button class="keuze">${k}</button>`).join('')}</div>`);
  alle('.keuze').forEach((b) => { b.onclick = () => {
    hulp(s);
    toon(`${balk()}<h1>Goed dat je het vraagt</h1><p>Samen maken jullie een plan. Je hebt weer wat geld en rust, en begint opnieuw aan dit level.</p><button id="ga">Verder</button>`);
    $('#ga').onclick = situatie;
  }; });
}

function levelEinde() {
  const e = sluitLevel(s), nul = opNul(s), ok = doelGehaald(s), kansen = nul || ok ? [] : ['werken', 'rusten'].filter((k) => kanInhalen(s, k));
  const kaart = `<div class="kaart"><table class="uitkomst"><tr><td>Overgehouden van je inkomen</td><td class="goed">+ ${euro(e.over)}</td></tr></table>
    ${e.later.map((l) => `<div><p>${l.t}</p>${chips(l)}</div>`).join('')}</div>`;
  if (nul) {
    toon(`${balk()}<p class="label">${REGELS.levels[s.level].naam}</p><h1>Deze jaren waren zwaar</h1>${kaart}<button id="ga">Verder</button>`);
    $('#ga').onclick = () => hulpScherm(nul);
    return;
  }
  if (ok || !kansen.length) return levelUitslag(ok, false, kaart);
  toon(`${balk()}<p class="label">${REGELS.levels[s.level].naam}</p><h1>Je mist nog ${mist(doel(s))}</h1>${kaart}
    <h2>Eén kans om in te halen</h2><div class="keuzes">${kansen.map((k) => `<button class="keuze" data-i="${k}">${k === 'werken' ? 'Extra werken' : 'Rust nemen'}${chips(inhaalGevolg(s, k))}</button>`).join('')}</div>
    <button id="niet" class="tekstknop">Niet inhalen</button>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => { haalIn(s, b.dataset.i); levelUitslag(doelGehaald(s), true); }; });
  $('#niet').onclick = () => levelUitslag(false, true);
}
/* Wat er nog mist voor een doel, bijvoorbeeld '€ 300 en 4 rust'. */
const mist = (d) => [telt(s) < d.geld ? euro(Math.ceil(d.geld - telt(s))) : '', s.w.rust < d.rust ? `${d.rust - s.w.rust} rust` : ''].filter(Boolean).join(' en ');

function levelUitslag(ok, ingehaald, kaart = '') {
  const d = droomVan(s.droom, s.klas), laatste = s.level === 4, nog = mist(d);
  s.doelen.push(ok);
  toon(`${balk()}<p class="label">${REGELS.levels[s.level].naam}</p><h1 class="${ok ? 'goed' : ''}">${ok ? `Level ${s.level + 1} ${ingehaald ? 'toch ' : ''}gehaald!` : `Level ${s.level + 1} nog niet gehaald`}</h1>${kaart}
    ${ok ? '' : `<p>Je mist ${mist(doel(s))}. ${laatste ? '' : 'Je speelt gewoon verder: je droom kan nog lukken.'}</p>`}
    ${laatste ? '' : `<p><b>${d.naam}:</b> ${nog ? `nog ${nog} te gaan` : 'je hebt nu al genoeg'}.</p>`}
    <button id="ga">${laatste ? 'Bekijk hoe het afloopt' : 'Naar het volgende level'}</button>`);
  $('#ga').onclick = () => { if (laatste) return einde(); s.level++; startLevel(s); levelStart(); };
}

function einde() {
  const d = droomVan(s.droom, s.klas), win = gehaald(s), levels = s.doelen.filter(Boolean).length, top = belangrijk(s);
  const uitslag = [`Mijn toekomst, vmbo klas ${s.klas} ${s.niveau}`, `Droom: ${d.naam.toLowerCase()}, ${win ? 'gehaald' : 'nog niet gehaald'}`, `Levels gehaald: ${levels} van de 5`, `Vragen goed: ${s.goed} van de ${s.vragen}`].join('\n');
  toon(`${TERUG}${tafereel(s.droom, win ? 'Gelukt!' : 'Ik ben er bijna', 4, win ? 'blij' : 'neutraal')}<h1 class="${win ? 'goed' : ''}">${ik.naam ? `${ik.naam}, je` : 'Je'} ${win ? 'droom is gehaald!' : 'bent al een eind op weg'}</h1>
    <p>${win ? d.gelukt : `Voor ${d.naam.toLowerCase()} mis je nog ${mist(d)}.`} Je haalde ${levels} van de 5 levels en had ${s.goed} van de ${s.vragen} vragen goed.</p>${meters()}
    ${top.length ? `<div class="kaart"><h2>Deze keuzes telden het meest</h2><ol>${top.map((x) => `<li><b>${x.titel}:</b> ${x.keuze}${chips({ g: Math.round(x.g), r: x.r })}</li>`).join('')}</ol><p>Wat zou je de volgende keer anders doen?</p></div>` : ''}
    ${win ? '' : `<div class="kaart"><h2>Tip voor de volgende keer</h2><p>${tip(s)}</p></div>`}
    <div class="knoppen"><button id="weer">${win ? 'Speel opnieuw' : 'Speel nog eens, met andere vragen'}</button><button id="deel" class="wit">Deel je uitslag</button></div>
    <p class="zacht">Vragen over geld in het echt? Praat met je mentor, of kijk op <a href="https://www.nibud.nl" target="_blank" rel="noopener">nibud.nl</a> of bij je gemeente.</p>`);
  $('#weer').onclick = start;
  $('#deel').onclick = async () => {
    const app = window.webkit?.messageHandlers?.deel;
    if (app) return app.postMessage(uitslag);
    if (navigator.share) return navigator.share({ text: uitslag }).catch(() => {});
    try { await navigator.clipboard.writeText(uitslag); $('#deel').textContent = 'Gekopieerd. Plak het in je bericht.'; } catch { $('#deel').textContent = 'Delen lukt niet. Maak een schermafdruk.'; }
  };
}

/* Rekenmachine onder de opgave. De leerling typt het antwoord zelf over. Bij gt ook met machten en haakjes. */
function rekenmachine() {
  let rij = [], klaar = false;
  const gt = s.niveau === 'gt';
  const knop = $('#machine'), vak = $('#toetsen'), namen = { C: 'Alles wissen', '⌫': 'Laatste wissen', ':': 'Delen', '×': 'Keer', '−': 'Min', '+': 'Plus', ',': 'Komma', '=': 'Is', '^': 'Tot de macht', '(': 'Haakje openen', ')': 'Haakje sluiten' };
  vak.classList.toggle('groot', gt);
  vak.innerHTML = `<output></output>${[...(gt ? 'C⌫^()789:456×123−0,=+' : 'C⌫:789×456−123+0,=')].map((t) => `<button type="button" data-t="${t}"${namen[t] ? ` aria-label="${namen[t]}"` : ''}>${t === '^' ? '<i>x<sup>y</sup></i>' : t}</button>`).join('')}`;
  const net = () => rij.map(getal).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ \^ ([\d,]+)/g, '<sup>$1</sup>').replace(/ \^( \(|$)/g, '<sup>…</sup>$1');
  const laat = () => { vak.querySelector('output').innerHTML = klaar ? `<small>${net()} =</small>${getal(rekenUit(rij))}` : net() || '0'; };
  const isGetal = (x) => typeof x === 'number' || /^\d/.test(x || ''), isAf = (x) => isGetal(x) || x === ')';
  vak.onclick = (e) => {
    const t = e.target.closest('[data-t]')?.dataset.t, i = rij.length - 1;
    if (!t) return;
    if (t === 'C') { rij = []; klaar = false; }
    else if (t === '⌫') { if (klaar) klaar = false; else if (typeof rij[i] === 'string' && rij[i].length > 1) rij[i] = rij[i].slice(0, -1); else rij.pop(); }
    else if (t === '=') { if (rij.length > 2 && isAf(rij[i])) klaar = true; }
    else if (t === '(') { if (klaar) { rij = []; klaar = false; } if (isAf(rij[rij.length - 1])) rij.push('×'); rij.push('('); }
    else if (t === ')') { if (!klaar && isAf(rij[i]) && rij.filter((x) => x === '(').length > rij.filter((x) => x === ')').length) rij.push(')'); }
    else if (/[\d,]/.test(t)) {
      if (klaar) { rij = []; klaar = false; }
      if (typeof rij[rij.length - 1] === 'number') rij.pop();
      if (rij[rij.length - 1] === ')') rij.push('×');
      const j = rij.length - 1;
      if (!isGetal(rij[j])) rij.push(t === ',' ? '0,' : t);
      else if (rij[j].length < 9 && !(t === ',' && rij[j].includes(','))) rij[j] = rij[j] === '0' && t !== ',' ? t : rij[j] + t;
    } else if (rij.length) {
      if (klaar) { const u = rekenUit(rij); klaar = false; if (!Number.isFinite(u)) { rij = []; return laat(); } rij = [u]; }
      const w = rij[rij.length - 1];
      if (isAf(w)) rij.push(t); else if (w !== '(') rij[rij.length - 1] = t;
    }
    laat();
  };
  knop.onclick = () => {
    vak.hidden = !vak.hidden; knop.setAttribute('aria-expanded', String(!vak.hidden));
    if (!vak.hidden) { $('input').blur(); vak.scrollIntoView({ block: 'nearest' }); }
  };
  laat();
}

deelFiguur();
/* In de app opent het startscherm hiermee meteen het figuurtje. */
if (location.hash === '#figuurtje') maakFiguur(); else start();
