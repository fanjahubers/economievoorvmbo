/* Mijn klassenfeest: de schermen. Inhoud in inhoud.js, regels in regels.js, tekeningen in figuur.js en tekening.js. */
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
/* Record en welke gebeurtenissen je al had. Alleen op dit toestel. */
const gezien = () => (haal('mijn-klassenfeest-gezien') || '').split(',').map(Number).filter(Boolean);
const record = () => haal('mijn-klassenfeest-record');

const vast = (t) => t.replace(/€ (?=\d)/g, '€\u00a0');
function toon(html) {
  vak.innerHTML = vast(html);
  window.scrollTo(0, 0);
  const h = $('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const deel = (n, van) => Math.max(0, Math.min(100, Math.round(n / van * 100)));
const meter = (naam, waarde, n, van, onder) => `<div class="meter"><div><span>${naam}</span><b>${waarde}</b></div><div class="lijn${n >= van ? ' vol' : ''}"><i style="width:${deel(n, van)}%"></i></div><small>${onder}</small></div>`;
const meters = () => `<div class="meters">${meter('Geld', euro(s.kas), s.kas, BUDGET, `Van de ${euro(BUDGET)}`).replace(' vol', '')}${meter('Sfeer', s.sfeer, s.sfeer, DOEL, `Doel: ${DOEL}`)}</div>`;
const pad = () => `<div class="pad" role="img" aria-label="Onderdeel ${Math.min(s.i + 1, 5)} van 5">${DELEN.map((_, i) => `<i class="${i < s.i ? 'af' : i === s.i ? 'nu' : ''}"></i>`).join('')}</div>`;
const balk = () => `<div class="balk"><span>${FEESTEN[s.feest].naam}</span><span class="rechts">${pad()}${OPNIEUW}</span></div>${meters()}`;
const chip = (naam, n, tekst) => n ? `<span class="${n > 0 ? 'op' : 'neer'}">${naam} ${n > 0 ? '+' : '−'} ${tekst}</span>` : '';
const chips = (g, sf) => g || sf ? `<div class="gevolg">${chip('Geld', g, euro(Math.abs(g)))}${chip('Sfeer', sf, Math.abs(sf))}</div>` : '';
const REKENMACHINE = `<button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`;

/* Terug naar alle games: in de app naar het startscherm, op de website met het kruimelpad naar Oefenen. */
const GAMES = window.webkit?.messageHandlers?.deel ? '../index.html' : '', ALLE = GAMES || '../?leerling#/';
const TERUG = GAMES ? `<a class="terug" href="${GAMES}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>Alle games</a>` : `<nav class="kruimel" aria-label="Kruimelpad"><a href="${ALLE}">Oefenen</a><span aria-current="page">Mijn klassenfeest</span></nav>`;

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

let feest = 'disco';
function start() {
  const r = record(), leeg = { feest, gekozen: { versiering: 'papier', muziek: 'box' } };
  toon(`${TERUG}<div id="zaal">${zaal(leeg, 'Wij geven een feest!')}</div><h1>Mijn klassenfeest</h1><p class="label">Vmbo klas 2</p>
    <p>${ik.naam ? `Hoi ${ik.naam}! ` : ''}Jij regelt het klassenfeest. De school betaalt ${euro(BUDGET)} voor ${KLAS} leerlingen en een docent. Dat is ${euro(BUDGET / (KLAS + 1))} per persoon.</p>
    ${r !== null ? `<p class="kop"><b>Jouw record: ${r} sfeer</b></p>` : ''}
    <h2>Welk feest geef je?</h2><div class="dromen">${Object.entries(FEESTEN).map(([k, f]) => `<button class="droom" data-f="${k}" aria-pressed="${k === feest}">${feestkaart(k)}<span>${f.naam}<small>${f.zin}</small></span></button>`).join('')}</div>
    <div class="knoppen"><button id="ga">Start</button><button id="uitleg" class="tekstknop">Hoe werkt het?</button></div>`);
  alle('[data-f]').forEach((b) => { b.onclick = () => { feest = b.dataset.f; alle('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b)); $('#zaal').innerHTML = zaal({ ...leeg, feest }, 'Wij geven een feest!'); }; });
  const begin = () => { s = nieuwSpel(feest, gezien()); s.extra = 0; onderdeel(); };
  $('#ga').onclick = () => { if (haal('mijn-klassenfeest-uitleg')) return begin(); rondleiding(begin); };
  $('#uitleg').onclick = () => rondleiding(start);
}

/* Korte rondleiding: de eerste keer vanzelf, daarna via 'Hoe werkt het?'. */
function rondleiding(klaar) {
  const z = (gekozen, zin) => zaal({ feest, gekozen }, zin);
  const stap = [
    { beeld: z({ eten: 'pizza', drinken: 'sap' }, 'Wat kiezen we?'), kop: 'Kies vijf onderdelen', tekst: 'Eten, drinken, versiering, muziek en een activiteit. Duurder geeft meer sfeer, maar je geld is zo op. Gratis kan ook.' },
    { beeld: z({ eten: 'pizza', drinken: 'sap', versiering: 'ballonnen' }, 'Even rekenen'), kop: 'Zoek de goedkoopste', tekst: 'Je ziet steeds drie aanbiedingen. Reken uit wat je echt betaalt. De rekenmachine mag.' },
    { beeld: z({ eten: 'pizza', drinken: 'sap', versiering: 'ballonnen', muziek: 'box', activiteit: 'karaoke' }, 'Dit wordt leuk!'), kop: `Haal ${DOEL} sfeer`, tekst: `Bij een ${FEESTEN[feest].naam.toLowerCase()} telt ${ONDERDELEN[FEESTEN[feest].dubbel].naam.toLowerCase()} dubbel. Bewaar daar dus geld voor.` },
  ];
  let i = 0;
  const einde = () => { zet('mijn-klassenfeest-uitleg', '1'); klaar(); };
  const laat = () => {
    const x = stap[i], laatste = i === stap.length - 1;
    toon(`${x.beeld}<h1>${x.kop}</h1><p>${x.tekst}</p><div class="stippen" role="img" aria-label="Stap ${i + 1} van ${stap.length}">${stap.map((_, j) => `<i class="${j === i ? 'nu' : ''}"></i>`).join('')}</div>
      <div class="knoppen"><button id="ga">${laatste ? 'Begrepen' : 'Volgende'}</button>${laatste ? '' : '<button id="over" class="tekstknop">Sla over</button>'}</div>`);
    $('#ga').onclick = () => { if (laatste) return einde(); i++; laat(); };
    if (!laatste) $('#over').onclick = einde;
  };
  laat();
}

/* Eerst kiezen wat je wilt, dan bij wie je het koopt. */
function onderdeel() { zetKlaar(s); keuzescherm(); }
function keuzescherm() {
  const d = deelNu(s), deel = DELEN[s.i], dubbel = FEESTEN[s.feest].dubbel === deel, na = DELEN.slice(s.i + 1).map((x) => ONDERDELEN[x].naam.toLowerCase());
  toon(`${balk()}${zaal(s, ['Waar beginnen we?', 'Dat ziet er goed uit', 'De zaal is nog kaal', 'Nu nog muziek', 'Bijna klaar!'][s.i])}<h1>${d.vraag}</h1>${dubbel ? '<p class="dubbel">Telt dubbel bij dit feest</p>' : ''}
    <div class="keuzes">${s.nu.map((x, i) => `<button class="plan" data-i="${i}"${kanBetalen(s, x) ? '' : ' disabled'}>${plaatje(x.k.id)}<span><b>${x.k.naam}</b>${!x.k.prijs ? 'Gratis' : kanBetalen(s, x) ? `Ongeveer € ${x.k.prijs}` : 'Te duur voor wat er over is'} · <i>sfeer + ${telt(s, deel, x.k.sfeer)}</i></span></button>`).join('')}</div>
    <p class="zacht">${na.length ? `Hierna nog: ${na.length > 1 ? `${na.slice(0, -1).join(', ')} en ${na[na.length - 1]}` : na[0]}.` : 'Dit is het laatste onderdeel.'}</p>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => { const x = s.nu[b.dataset.i]; if (x.lijst.length) aanbod(x); else gekocht(x, null); }; });
}

function aanbod(x) {
  const k = x.k;
  toon(`${balk()}<h1>Wat is het goedkoopst?</h1><p>${k.huur ? `Je huurt ${k.wat} voor ${UREN} uur.` : `Je hebt ${k.n} ${k.wat} nodig.`}</p>
    <div class="keuzes">${x.lijst.map((o, i) => `<button class="keuze" data-i="${i}"${o.t > s.kas ? ' disabled' : ''}><b>${o.kop}</b>${o.onder ? `<small>${o.onder}</small>` : ''}${o.t > s.kas ? '<small>Te duur voor wat er over is</small>' : ''}</button>`).join('')}</div>
    <div class="reken los">${REKENMACHINE}</div><button id="terug" class="tekstknop">Toch iets anders kiezen</button>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => gekocht(x, x.lijst[b.dataset.i]); });
  $('#terug').onclick = keuzescherm;
  rekenmachine();
}

function gekocht(x, o) {
  const e = koop(s, x.k, o), beste = o && besteVan(x.lijst);
  s.extra = rond(s.extra + e.teveel);
  s.i++;
  const kop = !o ? 'Gratis en gezellig' : e.teveel ? `Dit kon ${euro(e.teveel)} goedkoper` : 'Slim gekocht!';
  toon(`${balk()}${zaal(s, !o ? 'Dat kost niets!' : e.teveel ? 'De volgende keer beter' : 'Dat is de laagste prijs!')}<h1 class="${o && !e.teveel ? 'goed' : ''}">${kop}</h1>${chips(o ? -o.t : 0, e.erbij)}
    ${o ? `<div class="kaart"><div class="sommen">${[...x.lijst].sort((a, b) => a.t - b.t).map((a) => `<div class="${a === beste ? 'beste' : ''}"><b>${a.kop}${a === o ? ' (jouw keuze)' : ''}</b><span>${a.som.split(/\. (?=[\d€])/).join('<br>')}</span></div>`).join('')}</div><p>${TIPS[beste.soort]}</p></div>` : ''}
    <button id="ga">Verder</button>`);
  $('#ga').onclick = () => { if (pauze(s)) return gebeurt(); verder(); };
}
function verder() { if (s.i >= DELEN.length) return einde(); onderdeel(); }

function gebeurt() {
  const x = gebeurtenis(s);
  toon(`${balk()}${zaal(s, 'O, wacht even!', { stand: 'neutraal' })}<p class="label">Onverwacht</p><h1>${x.titel}</h1><p>${x.tekst}</p><div class="keuzes">${x.keuzes.map((k, i) => `<button class="keuze" data-i="${i}"${s.kas + k.g < 0 ? ' disabled' : ''}>${k.k}</button>`).join('')}</div>`);
  alle('[data-i]').forEach((b) => { b.onclick = () => {
    const k = x.keuzes[b.dataset.i];
    kiesGebeurtenis(s, k);
    toon(`${balk()}${zaal(s, 'Dat is geregeld')}<h1>${k.u}</h1>${chips(k.g, k.s)}<div class="kaart"><p>${x.zit}</p></div><button id="ga">Verder</button>`);
    $('#ga').onclick = () => { const q = s.sommen[s.i === 2 ? 0 : 1]; vraag(wissel(q, q.nr)); };
  }; });
}

function vraag(q) {
  const kies = !!q.o, eenheid = q.e || '';
  toon(`${balk()}<div class="kaart reken"><p class="label goed">Som voor ${euro(BONUS)}</p><h1>${q.v}</h1>
    ${kies ? `<div class="keuzes">${schud([q.a, ...q.o]).map((o) => `<button class="keuze" data-o="${o}">${o}</button>`).join('')}</div>` : `
    <form><label class="invoer">${eenheid === '€' ? '€' : ''}<input inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord">${eenheid !== '€' ? eenheid : ''}</label><button>Klaar</button></form>
    <p id="hulp" role="status">${q.n === 2 ? 'Rond af op twee cijfers achter de komma.' : q.n === 1 ? 'Rond af op één cijfer achter de komma.' : ''}</p>
    <button id="machine" type="button" aria-label="Rekenmachine" title="Rekenmachine" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12v.1M12 12v.1M16 12v.1M8 17v.1M12 17v.1M16 17v.1"/></svg></button><div id="toetsen" hidden></div>`}</div>`);
  const klaar = (goed, afronden) => {
    somKlaar(s, goed);
    toon(`${balk()}<h1 class="${goed ? 'goed' : ''}">${goed ? 'Goed!' : afronden ? 'Bijna! Let op het afronden:' : 'Net niet. Zo zit het:'}</h1><p>${q.u}</p>${goed ? chips(BONUS, 0) : ''}<button id="ga">Verder</button>`);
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

function einde() {
  const win = gelukt(s), oud = record(), nieuw = oud === null || s.sfeer > Number(oud), al = gezien().filter((n) => !s.gehad.includes(n));
  if (nieuw) zet('mijn-klassenfeest-record', s.sfeer);
  zet('mijn-klassenfeest-gezien', [...al, ...s.gehad].join(','));
  const uitslag = ['Mijn klassenfeest, vmbo klas 2', `Feest: ${FEESTEN[s.feest].naam}`, `Sfeer: ${s.sfeer} (doel ${DOEL})`, `Slim gekocht: ${s.slim} van de ${s.keren}`, `Over van € ${BUDGET}: € ${kaal(s.kas)}`].join('\n');
  toon(`${TERUG}${zaal(s, win ? 'Wat een feest!' : 'Gezellig, toch?', { arm: 'op' })}<h1 class="${win ? 'goed' : ''}">${win ? 'Het feest is een succes!' : 'Een gezellig feest'}</h1><p class="cijfer">${s.sfeer}</p>
    ${nieuw ? '<p class="kop goed"><b>Nieuw record!</b></p>' : `<p class="kop"><b>Jouw record: ${oud} sfeer</b></p>`}
    <p>${win ? `Je doel was ${DOEL} sfeer en dat is gelukt.` : `Je doel was ${DOEL} sfeer. Je zat er ${DOEL - s.sfeer} onder.`} Er is ${euro(s.kas)} over.</p>
    <div class="kaart"><h2>Zo heb je ingekocht</h2><p>${s.keren ? `Je koos ${s.slim} van de ${s.keren} keer de goedkoopste aanbieding.${s.extra ? ` Je betaalde ${euro(s.extra)} meer dan nodig.` : ''}` : 'Je hield alles gratis.'} Van de 2 sommen had je er ${s.somGoed} goed.</p>${win ? '' : `<p>Tip: ${s.kas >= 40 ? 'er was nog geld over. Kies een keer iets duurders.' : `spaar geld voor ${ONDERDELEN[FEESTEN[s.feest].dubbel].naam.toLowerCase()}, want dat telt dubbel.`}</p>`}</div>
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
    if (!vak.hidden) { $('input')?.blur(); vak.scrollIntoView({ block: 'nearest' }); }
  };
  laat();
}

start();
