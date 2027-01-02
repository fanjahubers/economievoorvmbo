// Weergave van de lesideeën. De inhoud zelf staat in ideeen.js.
(function () {
  const app = document.getElementById('app');
  // Soorten les, op alfabet (zo staan ook de knoppen).
  const TYPES = {
    Actueel: 'var(--actueel)',
    Escaperoom: 'var(--escaperoom)',
    Lesopening: 'var(--dagopening)',
    'Praktische opdracht': 'var(--praktisch)',
    Rekenles: 'var(--rekenles)',
    Spel: 'var(--spel)',
    Theorieles: 'var(--theorie)',
    Werkvorm: 'var(--werkvorm)',
  };
  const TITEL = 'Economie voor vmbo – lesideeën';

  // Leerlingmodus: via economievoorvmbo.nl/leerling en de korte adressen /quiz, /rekentrainer, /begrippen en /puzzel (zie _redirects).
  // Leerlingen hebben een eigen startpagina en menu, zonder lessen, docententeksten en oplossingen.
  (() => {
    const q = new URLSearchParams(location.search);
    const l = q.get('l');
    if (l !== null) {
      const [soort, rest] = l.split('/');
      const paden = { leerling: '#/', quiz: '#/begrippenquiz/', flashcards: '#/flashcards/', rekentrainer: '#/rekentrainer/', begrippen: '#/begrippen/', puzzel: '#/puzzel/', leertips: '#/leertips/', examen: '#/leertips/examen', oefenexamen: '#/oefenexamen/', examenstof: '#/examenstof/', examenroute: '#/examenroute/', nakijkhulp: '#/nakijkhulp/' };
      const hash = (paden[soort] || '#/') + (soort === 'leerling' ? '' : rest || '');
      history.replaceState(null, '', location.pathname + '?leerling' + hash);
    }
  })();
  const LEERLING = new URLSearchParams(location.search).has('leerling') || !!window.ALLEEN_LEERLING;
  // Niveau dat de leerling op de startpagina kiest: '2' (klas 2), 'bk' of 'gt'. Leeg = alles. Blijft op het apparaat bewaard.
  const NIVEAUS = { 2: 'Klas 2', bk: 'Klas 3-4 bk', gt: 'Klas 3-4 gt' };
  const NIV = (() => {
    if (!LEERLING) return '';
    const u = new URLSearchParams(location.search).get('niveau');
    try {
      if (NIVEAUS[u]) localStorage.setItem('evv-niveau', u);
      const n = NIVEAUS[u] ? u : localStorage.getItem('evv-niveau');
      return NIVEAUS[n] ? n : '';
    } catch (e) { return NIVEAUS[u] ? u : ''; }
  })();
  if (LEERLING) {
    document.body.classList.add('leerling');
    // De leerlingpagina als app: icoon op het beginscherm en oefenen zonder internet (manifest en sw.js). Alleen bij /oefenapp/.
    if (window.ALLEEN_LEERLING) document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="leerling.webmanifest"><meta name="apple-mobile-web-app-title" content="Economie"><meta name="theme-color" content="#fbf7ef">');
    if (window.ALLEEN_LEERLING && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* zonder kan ook */ });
    // Het menu volgt de kopjes van de startpagina; de rest staat daar onder Meer. Examen alleen bij gt, net als op de startpagina.
    const docent = window.ALLEEN_LEERLING ? '' : '<a class="wissel" href="' + location.pathname + '#/">Voor docenten</a>';
    document.querySelector('.top nav').innerHTML = [['begrippen', 'Begrippen'], ['rekenen', 'Rekenen'], ['games', 'Games'], ...(NIV === 'gt' || !NIV ? [['examen', 'Examen']] : [])]
      .map(([d, naam]) => `<a data-deel="${d}" href="#/start/${d}">${naam}</a>`).join('') + docent;
    // Op een telefoon staat Voor docenten onderaan de pagina.
    if (docent) document.querySelector('.bottom p').insertAdjacentHTML('beforeend', `<span class="voet-docent"> · ${docent}</span>`);
    // Nog een keer op hetzelfde kopje klikken: er weer naartoe.
    document.querySelector('.top nav').addEventListener('click', (e) => { const a = e.target.closest('[data-deel]'); if (a && a.hash === location.hash) naarDeel(); });
  }
  // Springt op de startpagina naar het kopje uit het menu (#/start/rekenen).
  function naarDeel() {
    const kop = document.querySelector(`#deel-${(location.hash.match(/^#\/start\/([a-z]+)$/) || [])[1]} h2`);
    if (!kop) return;
    kop.tabIndex = -1; kop.focus({ preventScroll: true }); kop.scrollIntoView();
  }
  // Laat in het menu zien bij welk onderdeel deze pagina hoort. Zonder gekozen klas is er op de startpagina nog niets om naartoe te gaan.
  function toonMenu(h) {
    const soort = h.split('/')[0];
    const deel = /^(begrippen|begrippenquiz|flashcards)$/.test(soort) ? 'begrippen' : soort === 'rekentrainer' ? 'rekenen'
      : /^(examenroute|oefenexamen|oude-examens|nakijkhulp|examenstof)$/.test(soort) || h === 'leertips/examen' ? 'examen' : '';
    document.querySelectorAll('.top nav [data-deel]').forEach((a) => {
      a.hidden = !NIV && (!soort || soort === 'start');
      if (a.dataset.deel === deel) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  // Presenteren op het digibord: het blok schermvullend (met de fullscreen-functie van de browser waar die er is).
  let presenteerStraks = false;
  // Maakt de tekst zo groot als kan, maar altijd zo dat alles zonder scrollen op het scherm past.
  function pasOpScherm(el) {
    if (!el.classList.contains('presenteer')) return;
    let px = Math.min(innerWidth * 0.021, innerHeight * 0.037, 44);
    el.style.fontSize = px + 'px';
    while (px > 12 && el.scrollHeight > el.clientHeight + 1) { px -= 0.5; el.style.fontSize = px + 'px'; }
  }
  function presenteer(el) {
    el.classList.add('presenteer');
    document.body.classList.add('presenteert');
    const pas = () => pasOpScherm(el);
    const stop = () => { el.classList.remove('presenteer'); document.body.classList.remove('presenteert'); el.style.fontSize = ''; removeEventListener('resize', pas); };
    addEventListener('resize', pas); pas();
    el.querySelector('.pres-sluit')?.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else stop(); });
    document.addEventListener('fullscreenchange', function wissel() { if (!document.fullscreenElement) { stop(); document.removeEventListener('fullscreenchange', wissel); } });
    addEventListener('keydown', function esc_(e) { if (e.key === 'Escape' && !document.fullscreenElement) { stop(); removeEventListener('keydown', esc_); } });
    addEventListener('hashchange', function weg() { stop(); if (document.fullscreenElement) document.exitFullscreen(); removeEventListener('hashchange', weg); });
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  }

  // Klik op de lesopening op de homepagina: meteen schermvullend presenteren.
  document.addEventListener('click', (e) => { if (e.target.closest('.dag-teaser, .dag-vak')) presenteerStraks = true; });

  // Kruimelpad bovenaan elke pagina: kruimel(['Lesideeën', '#/lessen'], 'Titel van de les'). Het laatste stuk is de pagina waar je nu bent.
  // Kom je uit de examenroute of de examenstof, dan staat die er ook in en blijft het pad in beeld, zodat je met één klik terug kunt.
  const kruimel = (...delen) => {
    const via = herkomst.map((x) => [TB_NAMEN[tbSoort(x.hash)], x.hash]);
    const pad = [[LEERLING ? 'Oefenen' : 'Home', '#/'], ...via, ...delen];
    return `<nav class="kruimel${via.length ? ' plak' : ''}" aria-label="Kruimelpad"><ol>${pad.map((d) => Array.isArray(d) ? `<li><a href="${esc(d[1])}">${esc(d[0])}</a></li>` : `<li aria-current="page">${esc(d)}</li>`).join('')}</ol></nav>`;
  };

  // Deelknop voor docenten: kort adres in het groot (voor het digibord) en een kopieerknop.
  const deelKnop = (pad) => LEERLING ? '' : `<button type="button" class="knop deel-knop" data-pad="${pad}">Deel met leerlingen</button>`;
  const qrSvg = (url) => {
    if (typeof qrcode !== 'function') return '';
    const q = qrcode(0, 'M'); q.addData(url); q.make();
    return q.createSvgTag({ cellSize: 8, margin: 2, scalable: true, alt: 'QR-code naar ' + url });
  };
  const deelPaneel = () => {
    document.querySelectorAll('.deel-knop').forEach((k) => k.addEventListener('click', () => {
      const pad = k.dataset.pad, url = 'https://www.economievoorvmbo.nl/' + pad, kort = 'economievoorvmbo.nl/' + pad;
      let d = document.getElementById('deel-paneel');
      if (d) d.remove();
      d = document.createElement('div');
      d.id = 'deel-paneel'; d.className = 'deel-paneel'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Deel met leerlingen');
      d.innerHTML = `
        <div class="deel-kaart">
          <button type="button" class="deel-sluit" aria-label="Sluiten">×</button>
          <span class="label">Deel met leerlingen</span>
          <p>Laat leerlingen de QR-code scannen of dit adres intypen op hun telefoon, tablet of laptop. ${pad === 'leerling' ? 'Ze komen op hun eigen pagina met de quiz, de rekentrainer, de begrippenlijst, examentraining, puzzels en leertips. Een account is niet nodig.' : pad === 'flashcards' ? 'Ze kiezen een onderwerp en leren de begrippen met kaartjes. Een account is niet nodig.' : pad === 'oefenexamen' ? 'Ze kiezen een examenonderwerp, krijgen uitleg bij elke vraag en zien aan het eind hun score.' : pad === 'examenstof' ? 'Ze zien alle examenstof in gewone taal en vinken af wat ze al kunnen.' : pad === 'nakijkhulp' ? 'Ze vullen in hoeveel punten ze hadden bij een oud examen en zien hun cijfer en wat ze nog moeten oefenen.' : pad === 'leertips' ? 'Ze vinden er tips om slim te leren en informatie over het examen economie.' : pad.startsWith('puzzel') ? 'Ze zien de puzzel zonder de oplossing.' : 'Ze oefenen in hun eigen tempo en hebben geen account nodig.'}</p>
          <div class="deel-qr">${qrSvg(url)}</div>
          <p class="deel-url">${esc(kort)}</p>
          <div class="knoppen"><button type="button" class="knop" id="deel-kopieer">Kopieer de link</button></div>
          <p class="deel-tip">Of zet de link in Magister, Teams of Classroom.</p>
        </div>`;
      document.body.appendChild(d);
      const sluit = () => d.remove();
      d.querySelector('.deel-sluit').addEventListener('click', sluit);
      d.addEventListener('click', (e) => { if (e.target === d) sluit(); });
      addEventListener('keydown', function esc_(e) { if (e.key === 'Escape') { sluit(); removeEventListener('keydown', esc_); } });
      const kk = d.querySelector('#deel-kopieer');
      kk.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(url); kk.textContent = 'Gekopieerd!'; } catch { kk.textContent = url; }
      });
      kk.focus();
    }));
  };
  // De vier categorieën van de examenstof, met de begrippenthema's die eronder vallen. slug = ook het adres bij de flashcards.
  const CATEGORIEEN = [
    { slug: 'consumeren', naam: 'Consumeren, geld en banken', themas: ['Consumeren', 'Geld & schulden'], doelen: ['EC/K/4A', 'EC/K/4B'] },
    { slug: 'produceren', naam: 'Werken, produceren en ondernemen', themas: ['Arbeid & inkomen', 'Ondernemen', 'Markt & prijs'], doelen: ['EC/K/5A', 'EC/K/5B'] },
    { slug: 'overheid', naam: 'De overheid', themas: ['Overheid'], doelen: ['EC/K/6'] },
    { slug: 'internationaal', naam: 'Internationale handel en ontwikkeling', themas: ['Internationale handel'], doelen: ['EC/K/7'] },
    { slug: 'rekenen', naam: 'Rekenen', themas: ['Rekenen'], doelen: [] },
  ];
  // Een les hoort bij zijn eigen categorie, en ook bij de categorieën van zijn eindtermen.
  const inCategorie = (i, naam) => i.onderwerp === naam || (CATEGORIEEN.find((c) => c.naam === naam) || { doelen: [] }).doelen.some((d) => (i.doelen || []).includes(d));
  const filter = { type: 'Alle', onderwerp: '', niveau: '', leerjaar: '', zoek: '' };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kleur = (i) => TYPES[i.type] || 'var(--navy)';
  // Een les kan naast zijn hoofdtype ook onder andere types vallen (ookType), bv. Actueel + Spel.
  const types = (i) => [i.type, ...(i.ookType || [])];
  const heeftType = (i, t) => types(i).includes(t);
  // Label: het hoofdtype in de kaartkleur, extra types elk in hun eigen kleur.
  const typeLabel = (i) => [esc(i.type), ...(i.ookType || []).map((t) => `<span style="color:${TYPES[t] || 'inherit'}">${esc(t)}</span>`)].join(' · ');
  const datumNL = (d) => !d ? '' : new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
  // "Nieuw" alleen voor lessen die na de startcollectie (t/m 16-12-2026) zijn toegevoegd, en maximaal 1 week.
  const NIEUW_VANAF = '2026-12-17';
  const isNieuw = (i) => !!i.datum && i.datum >= NIEUW_VANAF && (Date.now() - new Date(i.datum + 'T12:00:00')) / 864e5 < 7;
  const ideeen = [...IDEEEN].sort((a, b) => b.datum.localeCompare(a.datum));
  // Op de homepagina: drie uitgelichte lessen die elke week (op maandag) wisselen.
  // Ideeën met uitgelicht: true staan er altijd; de rest van de plekken rouleert over alle lessen
  // (geen lesopeningen, werkvormen en Actueel-lessen, die laatste zijn seizoensgebonden). Bij voorkeur drie verschillende types.
  const UITGELICHT = (() => {
    const vast = ideeen.filter((i) => i.uitgelicht).slice(0, 3);
    const pool = ideeen.filter((i) => !i.uitgelicht && i.type !== 'Lesopening' && i.type !== 'Actueel' && i.type !== 'Werkvorm');
    const maandag = new Date(); maandag.setHours(12, 0, 0, 0); maandag.setDate(maandag.getDate() - (maandag.getDay() + 6) % 7);
    let seed = Math.floor(maandag.getTime() / 6048e5) + 1;
    const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    const geschud = [...pool].sort((a, b) => a.id.localeCompare(b.id));
    for (let k = geschud.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [geschud[k], geschud[j]] = [geschud[j], geschud[k]]; }
    const keuze = [...vast];
    for (const i of geschud) if (keuze.length < 3 && !keuze.some((x) => x.type === i.type)) keuze.push(i);
    for (const i of geschud) if (keuze.length < 3 && !keuze.includes(i)) keuze.push(i);
    return keuze;
  })();
  const DO = (typeof DAGOPENINGEN !== 'undefined' ? [...DAGOPENINGEN] : []).sort((a, b) => a.datum.localeCompare(b.datum));
  const vandaagISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dagNL = (d) => new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
  // Die van vandaag; anders de eerstvolgende; na de laatste de laatste.
  function dagopeningVoor(iso) {
    return DO.find((d) => (d.tot || d.datum) >= iso) || DO[DO.length - 1];
  }
  // Puzzel van de week (puzzels.js): de week begint op maandag.
  // Klas 2 ziet geen puzzels met stof die er niet bij hoort (net als in de app).
  const PZ_ALLE = (typeof PUZZELS !== 'undefined' ? PUZZELS : []).filter((p) => NIV !== '2' || !/inkoopwaarde|brutowinst|nettowinst|afzet|wisselkoers|valuta|dollar/i.test(JSON.stringify(p)));
  const PZ = PZ_ALLE.filter((x) => !x.extra).sort((a, b) => a.week.localeCompare(b.week));
  const maandagISO = () => { const d = new Date(vandaagISO() + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
  // Deze week; anders de laatste van vóór vandaag; nog niets gestart: de eerste.
  const PZX = PZ_ALLE.filter((x) => x.extra); // bonuspuzzels, niet aan een week gebonden
  const pzNu = () => [...PZ].reverse().find((x) => x.week <= maandagISO()) || PZ[0];
  const PZ_GRENS = PZ.length ? pzNu().week : '';
  const weekNL = (w) => `week van ${new Date(w + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' })}`;
  const kortNL = (d) => new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
  const dagLabel = (d) => d.vakantie ? `${kortNL(d.datum)} t/m ${kortNL(d.tot)}` : d.datum === vandaagISO() ? 'Lesopening van vandaag' : `Lesopening van ${dagNL(d.datum)}`;

  const cartoon = `
  <svg class="cartoon" viewBox="0 0 300 220" role="img" aria-label="Lachend lampje met een spaarvarken">
    <image href="logo-op-donker.svg" x="0" y="10" width="180" height="180"/>
    <g class="varken">
      <path d="M170 160c-10-2-14 8-8 12s12-2 6-8" fill="none" stroke="#E8879F" stroke-width="4" stroke-linecap="round"/>
      <rect x="186" y="188" width="16" height="22" rx="7" fill="#E8879F"/>
      <rect x="236" y="188" width="16" height="22" rx="7" fill="#E8879F"/>
      <rect x="202" y="188" width="16" height="22" rx="7" fill="#F6A5C0"/>
      <rect x="252" y="188" width="16" height="22" rx="7" fill="#F6A5C0"/>
      <path d="M244 132 254 104 270 134Z" fill="#E8879F" stroke="#E8879F" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="228" cy="164" rx="58" ry="42" fill="#F6A5C0"/>
      <ellipse cx="210" cy="146" rx="22" ry="9" fill="#fff" opacity=".35"/>
      <path d="M232 134 244 108 258 138Z" fill="#F6A5C0" stroke="#F6A5C0" stroke-width="6" stroke-linejoin="round"/>
      <path d="M238 128 245 114 251 130Z" fill="#E8879F"/>
      <ellipse cx="284" cy="166" rx="13" ry="16" fill="#EF8FAB"/>
      <ellipse cx="280" cy="161" rx="2.6" ry="4" fill="#0F1B3D"/>
      <ellipse cx="288" cy="161" rx="2.6" ry="4" fill="#0F1B3D"/>
      <circle cx="262" cy="150" r="4.5" fill="#0F1B3D"/><circle cx="263.5" cy="148.5" r="1.4" fill="#fff"/>
      <ellipse cx="262" cy="170" rx="8" ry="5" fill="#EE7F9E" opacity=".7"/>
      <path d="M268 186q6 5 12 0" fill="none" stroke="#0F1B3D" stroke-width="3" stroke-linecap="round"/>
      <rect x="208" y="126" width="30" height="6" rx="3" fill="#0F1B3D"/>
    </g>
    <circle cx="223" cy="98" r="16" fill="#FFC857" stroke="#E0A800" stroke-width="4"/>
    <text x="223" y="105" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18" fill="#0F1B3D">€</text>
  </svg>`;

  // 'vmbo BKGT 3-4' → labels 'vmbo-bk', 'vmbo-gt' en 'leerjaar 3-4'.
  function niveauLabels(i) {
    const code = ((String(i.leerjaar).match(/vmbo\s+([A-Z]+)/i) || [])[1] || '').toUpperCase();
    const jaren = (String(i.leerjaar).match(/\d(\s*-\s*\d)?/) || [''])[0].replace(/\s/g, '');
    return [...['BK', 'GT'].filter((n) => code.includes(n)).map((n) => `vmbo-${n.toLowerCase()}`), jaren && `leerjaar ${jaren}`].filter(Boolean);
  }

  // De lesopeningen van elke dag (dagopeningen.js) als kaarten, voor het filter Lesopening.
  // Alleen t/m vandaag (in het weekend t/m de eerstvolgende, die ook op de home staat): de rest blijft een verrassing.
  // Zichtbaar t/m de lesopening van morgen (of de eerstvolgende daarna), zodat docenten vooruit kunnen kijken.
  const morgenISO = () => { const d = new Date(vandaagISO() + 'T12:00:00'); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); };
  // Is het morgen vakantie, dan is ook de eerste lesopening na de vakantie al te zien.
  const DO_GRENS = DO.length ? (() => { const d = dagopeningVoor(morgenISO()); return ((d.vakantie && DO[DO.indexOf(d) + 1]) || d).datum; })() : '';
  const DO_KAARTEN = DO.filter((d) => d.datum <= DO_GRENS && !d.vakantie).map((d) => ({
    type: 'Lesopening', titel: d.titel, samenvatting: d.vraag, onderwerp: d.onderwerp,
    leerjaar: 'vmbo BKGT 2-4', duur: '5 min', datum: d.datum, href: `#/lesopening/${d.datum}`, dag: true,
  }));

  function kaart(i) {
    const dagTag = i.dag ? `<span class="tag${i.datum === vandaagISO() ? ' nieuw' : ''}">${i.datum === vandaagISO() ? 'Vandaag' : i.datum === morgenISO() ? 'Morgen' : esc(dagNL(i.datum))}</span>` : '';
    return `
    <a class="kaart" href="${i.href || `#/idee/${esc(i.id)}`}" style="--kleur:${kleur(i)}">
      <div class="band"></div>
      <div class="body">
        <span class="label type">${typeLabel(i)}</span>
        <h3>${esc(i.titel)}</h3>
        <p>${esc(i.samenvatting)}</p>
        <div class="meta">
          ${dagTag}${!i.dag && isNieuw(i) ? '<span class="tag nieuw">Nieuw</span>' : ''}
          ${i.lessonup ? '<span class="tag lu">LessonUp</span>' : ''}
          <span class="tag">${esc(i.onderwerp)}</span>
          ${niveauLabels(i).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
          <span class="tag">${esc(i.duur)}</span>
        </div>
      </div>
    </a>`;
  }

  // 'vmbo GT 2-4' bevat leerjaar 3; 'vmbo GT 3-4' bevat 2 niet.
  function inLeerjaar(tekst, j) {
    const m = String(tekst).match(/(\d)\s*-\s*(\d)/);
    if (m) return j >= +m[1] && j <= +m[2];
    return (String(tekst).match(/\d/g) || []).map(Number).includes(j);
  }

  // 'vmbo BKGT 2-4' is geschikt voor BK én GT, 'vmbo GT 3-4' alleen voor GT.
  const inNiveau = (tekst, n) => ((String(tekst).match(/vmbo\s+([A-Z]+)/i) || [])[1] || '').toUpperCase().includes(n);

  function gefilterd() {
    const z = filter.zoek.toLowerCase();
    // Bij Lesopening ook alle lesopeningen van elke dag tonen, op datum.
    const bron = filter.type === 'Lesopening' ? [...ideeen, ...DO_KAARTEN] : ideeen;
    return bron.filter((i) =>
      (filter.type === 'Alle' || heeftType(i, filter.type)) &&
      (!filter.onderwerp || inCategorie(i, filter.onderwerp)) &&
      (!filter.niveau || inNiveau(i.leerjaar, filter.niveau)) &&
      (!filter.leerjaar || inLeerjaar(i.leerjaar, +filter.leerjaar)) &&
      (!z || (i.titel + ' ' + i.samenvatting + ' ' + i.onderwerp + ' ' + (i.doelen || []).join(' ')).toLowerCase().includes(z))
    );
  }

  const UITLEG = {
    Lesopening: 'Start je les met één vraag: 5 minuten, met A–D en een korte "praat erover". Iets uitleggen? Kijk bij de <a href="https://onderwijsontwikkelaar.nl/lesdias/">lesdia\'s</a>. Praten over het nieuws? Kijk bij de <a href="https://www.onderwijsontwikkelaar.nl/#dagopening">dagopening op onderwijsontwikkelaar.nl</a>.',
    Actueel: 'Een hele les over iets uit het nieuws, met uitleg en opdrachten.',
  };

  function toonLijst() {
    document.getElementById('wb-link').hidden = !['Alle', 'Rekenles'].includes(filter.type); // alleen waar rekenwerkbladen passen
    const lijst = gefilterd();
    const u = document.getElementById('type-uitleg');
    if (u) { u.innerHTML = UITLEG[filter.type] || ''; u.hidden = !UITLEG[filter.type]; u.style.borderLeftColor = TYPES[filter.type] || ''; }
    document.getElementById('lijst').innerHTML = lijst.length
      ? lijst.map(kaart).join('')
      : '<div class="leeg">Geen lesideeën gevonden met deze filters.</div>';
    const woord = filter.type === 'Lesopening' ? ['lesopening', 'lesopeningen'] : ['lesidee', 'lesideeën'];
    document.getElementById('aantal').textContent = `${lijst.length} ${woord[lijst.length === 1 ? 0 : 1]}`;
  }

  function home() {
    const dag = DO.length ? dagopeningVoor(vandaagISO()) : null;
    const naDag = dag ? DO[DO.indexOf(dag) + 1] : null;
    const perType = Object.keys(TYPES).map((t) => [t, ideeen.filter((i) => heeftType(i, t)).length + (t === 'Lesopening' ? DO_KAARTEN.length : 0)]).filter(([, n]) => n);
    app.innerHTML = `
      <section class="hero">
        <div>
          <span class="label">Lesideeën economie · vmbo</span>
          <h1>Economie die <em>blijft hangen</em></h1>
          <p>Escaperooms, lesopeningen over het nieuws, spellen en rekenlessen. Kant-en-klaar voor je volgende les, vaak met een LessonUp-les erbij.</p>
          <a class="knop wit" href="https://www.lessonup.com/nl/channel/economievoorvmbo" target="_blank" rel="noopener">Alle lessen op LessonUp ↗</a>
          <a class="knop hero-licht" href="#/eindtermen">Zoek op kerndoel of eindterm →</a>
        </div>
      </section>

      ${dag ? `
      <section class="uitgelicht">
        <span class="label sectie-label">${dag.vakantie ? 'Even vrij' : 'Starter · 5 minuten'}</span>
        <h2>${dag.vakantie ? esc(dag.onderwerp) : esc(dagLabel(dag))}</h2>
        <a class="dag-teaser${dag.vakantie ? ' vakantie' : ''}" href="#/lesopening/${dag.datum}">
          ${dag.vakantie ? `<img src="${esc(dag.afbeelding)}" alt="">` : ''}
          <span class="label">${dag.vakantie ? esc(dagLabel(dag)) : `${esc(dag.onderwerp)} · 5 minuten`}</span>
          <h3>${esc(dag.titel)}</h3>
          <p>${esc(dag.vraag)}</p>
          <span class="knop">Open op het digibord →</span>
        </a>
        <p class="pres-tip">Klik en de ${dag.vakantie ? 'slide' : 'lesopening'} staat schermvullend op het bord. Met Esc ga je terug.${naDag?.vakantie ? ` Laatste les voor de vakantie? <a class="dag-vak" href="#/lesopening/${naDag.datum}">Toon de vakantieslide →</a>` : ''}${dag.vakantie && naDag ? ` Alvast voorbereiden? <a href="#/lesopening/${naDag.datum}">Lesopening van ${esc(dagNL(naDag.datum))} →</a>` : ''}</p>
      </section>` : ''}

      ${PZ.length ? (() => { const z = pzNu(); return `
      <section class="uitgelicht">
        <span class="label sectie-label">Puzzelen</span>
        <div class="lijst-kop"><h2>Puzzel van de week</h2><a class="meer" href="#/puzzels">Alle puzzels${PZX.length ? ' en vakantiebonus' : ''} →</a></div>
        <a class="pz-teaser" href="#/puzzel/${z.week}">
          <span class="label">${esc(PUZZEL.soortNaam(z))} · ${esc(z.onderwerp)}</span>
          <h3>${esc(z.titel)}</h3>
          <p>${esc(z.intro)}</p>
          <span class="knop">Puzzel op het digibord of print hem →</span>
        </a>
      </section>`; })() : ''}

      <section class="uitgelicht">
        <span class="label sectie-label">Lesideeën</span>
        <div class="lijst-kop"><h2>Uitgelichte lessen</h2><a class="meer" href="#/lessen">Alle ${ideeen.length} lesideeën →</a></div>
        <div class="grid">${UITGELICHT.map(kaart).join('')}</div>
      </section>

      <section class="soorten">
        <h2>Zoek op soort les</h2>
        <div class="filters">
          ${perType.map(([t, n]) => `<a class="chip" href="#/lessen/${encodeURIComponent(t)}" style="--kleur:${kleur({ type: t })}">${esc(t)} <span>${n}</span></a>`).join('')}
        </div>
        <a class="knop" href="#/lessen">Bekijk alle ${ideeen.length} lesideeën →</a>
        <a class="knop licht" href="#/eindtermen">Zoek op kerndoel of eindterm →</a>
      </section>

      ${BG.length ? `
      <section class="uitgelicht bg-sectie">
        <a class="bg-teaser" href="#/begrippen">
          <span class="label">Begrippenlijst</span>
          <h3>Economie in gewone woorden</h3>
          <p>${BG.length} begrippen van <i>aanbod</i> tot <i>winst</i>, met korte uitleg en de lessen waarin ze voorkomen.</p>
          <span class="knop">Naar de begrippenlijst →</span>
        </a>
      </section>` : ''}

      <section class="uitgelicht">
        <span class="label sectie-label">Voor leerlingen</span>
        <h2>Laat je leerlingen zelf oefenen</h2>
        <div class="ll-blok">
          <p>Op hun eigen pagina vinden leerlingen de begrippenquiz, de rekentrainer, de begrippenlijst, examentraining, puzzels en leertips. Ze hebben geen account nodig.</p>
          <div class="knoppen">
            ${deelKnop('leerling')}
            <a class="knop licht" href="?leerling#/">Bekijk de leerlingpagina →</a>
          </div>
        </div>
      </section>`;
    deelPaneel();
  }

  function lessen(type) {
    if (type !== undefined) filter.type = TYPES[type] ? type : 'Alle';
    const onderwerpen = [...new Set([...CATEGORIEEN.map((c) => c.naam), ...ideeen.map((i) => i.onderwerp)])];
    document.title = `Alle lesideeën – Economie voor vmbo`;
    app.innerHTML = `
      ${kruimel('Lesideeën')}
      <section>
        <div class="lijst-kop"><h1 class="lijst-titel">Alle lesideeën</h1><span class="aantal" id="aantal"></span></div>
        <p class="ek-link">Zoek je lessen bij een kerndoel of eindterm? <a href="#/eindtermen">Bekijk het overzicht →</a><span id="wb-link" hidden><br>Rekensommen op papier? <a href="#/werkblad">Maak een rekenwerkblad →</a></span></p>
        <div class="filters">
          ${['Alle', ...Object.keys(TYPES)].map((t) => `<button class="chip" data-type="${t}"${TYPES[t] ? ` style="--kleur:${TYPES[t]}"` : ''} aria-pressed="${filter.type === t}"${UITLEG[t] ? ` title="${esc(UITLEG[t])}"` : ''}>${t}</button>`).join('')}
        </div>
        <p class="type-uitleg" id="type-uitleg" hidden></p>
        <div class="filters">
          <select id="onderwerp" aria-label="Onderwerp">
            <option value="">Alle onderwerpen</option>
            ${onderwerpen.map((o) => `<option ${filter.onderwerp === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
          </select>
          <select id="niveau" aria-label="Niveau">
            <option value="">Alle niveaus</option>
            ${[['BK', 'vmbo-bk'], ['GT', 'vmbo-gt']].map(([w, t]) => `<option value="${w}" ${filter.niveau === w ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
          <select id="leerjaar" aria-label="Leerjaar">
            <option value="">Alle leerjaren</option>
            ${['2', '3', '4'].map((j) => `<option value="${j}" ${filter.leerjaar === j ? 'selected' : ''}>Leerjaar ${j}</option>`).join('')}
          </select>
          <input id="zoek" type="search" placeholder="Zoek een lesidee…" value="${esc(filter.zoek)}">
        </div>
        ${NIVEAU_UITLEG}
        <div class="grid" id="lijst"></div>
      </section>`;

    app.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      filter.type = b.dataset.type;
      app.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
      // Adres bijwerken zonder de pagina opnieuw op te bouwen, zodat de link te delen is.
      history.replaceState(null, '', filter.type === 'Alle' ? '#/lessen' : `#/lessen/${encodeURIComponent(filter.type)}`);
      toonLijst();
    }));
    document.getElementById('onderwerp').addEventListener('change', (e) => { filter.onderwerp = e.target.value; toonLijst(); });
    document.getElementById('niveau').addEventListener('change', (e) => { filter.niveau = e.target.value; toonLijst(); });
    document.getElementById('leerjaar').addEventListener('change', (e) => { filter.leerjaar = e.target.value; toonLijst(); });
    document.getElementById('zoek').addEventListener('input', (e) => { filter.zoek = e.target.value; toonLijst(); });
    toonLijst();
  }

  // Eindtermen (examenprogramma economie vmbo; examen volgens de syllabus 2027) en kerndoelen onderbouw (SLO, 2025).
  const DOELEN = {
    'EC/K/1': ['Oriëntatie op leren en werken', 'schoolexamen'],
    'EC/K/2': ['Basisvaardigheden: communiceren, samenwerken en informatie verwerken', 'schoolexamen'],
    'EC/K/3': ['Leervaardigheden in het vak economie, waaronder rekenen', 'centraal examen'],
    'EC/K/4A': ['Consumptie', 'centraal examen'],
    'EC/K/4B': ['Consumptie en consumentenorganisaties', 'schoolexamen'],
    'EC/K/5A': ['Arbeid en productie', 'centraal examen'],
    'EC/K/5B': ['Arbeid en bedrijfsleven', 'schoolexamen'],
    'EC/K/6': ['Overheid en bestuur', 'centraal examen voor gt, schoolexamen voor bk'],
    'EC/K/7': ['Internationale ontwikkelingen', 'centraal examen'],
    'EC/K/8': ['Natuur en milieu', 'schoolexamen'],
    'EC/V/1': ['Verrijkingsstof', 'centraal examen, alleen gt'],
    'EC/V/2': ['Zelfstandig informatie zoeken, verwerken en presenteren', 'schoolexamen, alleen gt · voorbereiding op het sectorwerkstuk'],
    'EC/V/3': ['Vaardigheden in samenhang', 'centraal examen, alleen gt'],
    '10A': ['Redeneren en rekenen met getallen en grootheden', 'rekenen en wiskunde'],
    '17A': ['Wiskunde gebruiken in alledaagse, maatschappelijke en beroepsmatige situaties', 'rekenen en wiskunde'],
    '23A': ['Veilig omgaan met digitale systemen, data en privacy', 'digitale geletterdheid'],
    '27A': ['De structuur en werking van de Nederlandse economie', 'mens en maatschappij'],
    '27B': ['Economische keuzes en hun gevolgen', 'mens en maatschappij'],
  };
  // Eindtermenkaart: alle lessen en oefenstof per eindterm (leerjaar 3-4) of kerndoel (leerjaar 2). Indeling in eindtermen.js.
  const ekSlug = (c) => c.replace(/\//g, '-');
  const ekFilter = { niveau: '', leerjaar: '' };
  function eindtermen(doel) {
    const K = EINDTERMENKAART;
    const code = Object.keys(DOELEN).find((c) => ekSlug(c) === doel);
    const onderbouw = doel === 'leerjaar-2' || (!!code && !code.startsWith('EC'));
    document.title = 'Kerndoelen en eindtermen – Economie voor vmbo';
    app.innerHTML = `
      ${kruimel(['Lesideeën', '#/lessen'], 'Kerndoelen en eindtermen')}
      <section class="pagina-kop ek-kop">
        <span class="label">Voor je planning</span>
        <h1>Kerndoelen en eindtermen</h1>
        <p>Zoek je lessen bij een kerndoel of eindterm? Hier staat alles bij elkaar: lessen, spellen, escaperooms en oefenstof voor je leerlingen.</p>
      </section>
      <div class="filters ek-filters">
        <a class="chip${onderbouw ? ' gekozen' : ''}" href="#/eindtermen/leerjaar-2"${onderbouw ? ' aria-current="page"' : ''}>Leerjaar 2 · kerndoelen</a>
        <a class="chip${onderbouw ? '' : ' gekozen'}" href="#/eindtermen"${onderbouw ? '' : ' aria-current="page"'}>Leerjaar 3-4 · eindtermen</a>
        <select id="ek-niveau" aria-label="Niveau">
          ${[['', 'Alle niveaus'], ['BK', 'vmbo-bk'], ['GT', 'vmbo-gt']].map(([w, t]) => `<option value="${w}"${ekFilter.niveau === w ? ' selected' : ''}>${t}</option>`).join('')}
        </select>
        ${onderbouw ? '' : `<select id="ek-leerjaar" aria-label="Leerjaar">
          ${[['', 'Leerjaar 3 en 4'], ['3', 'Leerjaar 3'], ['4', 'Leerjaar 4']].map(([w, t]) => `<option value="${w}"${ekFilter.leerjaar === w ? ' selected' : ''}>${t}</option>`).join('')}
        </select>`}
        <button type="button" class="knop licht" id="ek-print">Afdrukken</button>
      </div>
      ${NIVEAU_UITLEG}
      <div id="ek-inhoud"></div>
      <p class="ek-bron">De koppeling van lessen aan ${onderbouw ? 'kerndoelen' : 'eindtermen'} is van mijzelf en niet officieel. Een les kan op meer plekken staan. ${onderbouw
        ? 'De kerndoelen komen uit de uitgave van SLO uit 2025. Meer lezen: <a href="https://www.allekerndoelen.nl/vo/" target="_blank" rel="noopener">allekerndoelen.nl ↗</a>'
        : `Het PTA van je school bepaalt wat in het schoolexamen komt. Meer lezen: <a href="https://alleeindtermen.nl/programma.html?type=vo&amp;niveau=vmbo-gl%2Ftl" target="_blank" rel="noopener">alleeindtermen.nl ↗</a> · <a href="${esc(EXAMENSTOF.bron)}" target="_blank" rel="noopener">syllabus economie vmbo ${EXAMENSTOF.jaar} ↗</a>`}</p>`;

    const jaren = () => onderbouw ? [2] : ekFilter.leerjaar ? [+ekFilter.leerjaar] : [3, 4];
    const lessenBij = (c) => ideeen.filter((i) => (i.doelen || []).includes(c) && jaren().some((j) => inLeerjaar(i.leerjaar, j)) && (!ekFilter.niveau || inNiveau(i.leerjaar, ekFilter.niveau)))
      .sort((a, b) => K.volgorde.indexOf(a.type) - K.volgorde.indexOf(b.type) || a.titel.localeCompare(b.titel, 'nl'));
    const examen = (c) => c === 'EC/K/6' && ekFilter.niveau ? (ekFilter.niveau === 'GT' ? 'centraal examen' : 'schoolexamen') : DOELEN[c][1];
    const oefen = (c) => { const o = K.oefen[c] || {}; return [...((EXAMENSTOF.delen.find((d) => d.slug === o.stof) || {}).oefen || []), ...(o.extra || [])]; };
    const les = (i) => `<li style="--kleur:${kleur(i)}"><span class="label type">${typeLabel(i)}</span><a href="#/idee/${esc(i.id)}">${esc(i.titel)}</a><span class="ek-info">${niveauLabels(i).map(esc).join(' · ')} · ${esc(i.duur)}${i.lessonup ? ' · LessonUp' : ''}</span><span class="ek-week" aria-hidden="true">week</span></li>`;
    const toon = () => {
      // Verrijkingsstof (EC/V) geldt alleen voor gt.
      const groepen = K.groepen[onderbouw ? 'kerndoelen' : 'eindtermen'].map(([naam, codes]) => [naam, codes.filter((c) => !(ekFilter.niveau === 'BK' && c.startsWith('EC/V'))).map((c) => [c, lessenBij(c)]).filter(([, l]) => l.length)]);
      const keuze = [onderbouw ? 'Leerjaar 2' : ekFilter.leerjaar ? 'Leerjaar ' + ekFilter.leerjaar : 'Leerjaar 3 en 4', ekFilter.niveau ? 'vmbo-' + ekFilter.niveau.toLowerCase() : 'alle niveaus'].join(' · ');
      document.getElementById('ek-inhoud').innerHTML = `
        <p class="ek-keuze">${keuze}</p>
        <nav class="ek-index" aria-label="Spring naar een ${onderbouw ? 'kerndoel' : 'eindterm'}">
          ${groepen.map(([, r]) => r.map(([c, l]) => `<button type="button" data-naar="${ekSlug(c)}"><b>${c.replace('EC/', '')}</b><span>${esc(K.kort[c] || DOELEN[c][0])}</span><i>${l.length}<span class="vh"> ${l.length === 1 ? 'les' : 'lessen'}</span></i></button>`).join('')).join('')}
        </nav>
        ${groepen.map(([naam, r]) => r.length ? `<h2 class="ek-groep">${esc(naam)}</h2>${r.map(([c, l]) => `
          <section class="blok ek-term" id="ek-${ekSlug(c)}">
            <header><b class="ek-code">${c}</b><h3>${esc(DOELEN[c][0])}</h3><span class="tag${examen(c).startsWith('centraal') ? ' ek-ce' : ''}">${esc(examen(c))}</span></header>
            <ul class="ek-lessen">${l.map(les).join('')}</ul>
            ${oefen(c).length ? `<div class="ek-oefen"><h4>Oefenen voor leerlingen</h4><p>${oefen(c).map(([h, n]) => `<a href="${h}">${esc(n)} →</a>`).join('')}</p></div>` : ''}
          </section>`).join('')}` : '').join('')}`;
      app.querySelectorAll('.ek-index button').forEach((b) => b.addEventListener('click', () => {
        history.replaceState(null, '', '#/eindtermen/' + b.dataset.naar);
        document.getElementById('ek-' + b.dataset.naar).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }));
    };
    toon();
    document.getElementById('ek-niveau').addEventListener('change', (e) => { ekFilter.niveau = e.target.value; toon(); });
    document.getElementById('ek-leerjaar')?.addEventListener('change', (e) => { ekFilter.leerjaar = e.target.value; toon(); });
    document.getElementById('ek-print').addEventListener('click', () => window.print());
    if (code) setTimeout(() => document.getElementById('ek-' + doel)?.scrollIntoView(), 60);
  }
  function doelenBlok(i) {
    const d = Object.keys(DOELEN).filter((c) => (i.doelen || []).includes(c));
    if (!d.length) return '';
    const alleenGT = !/vmbo\s+BK/i.test(i.leerjaar);
    const extra = (c) => alleenGT && c === 'EC/K/6' ? 'centraal examen' : alleenGT && c === 'EC/V/1' ? 'centraal examen' : DOELEN[c][1];
    const rij = (c) => `<li><b><a href="#/eindtermen/${ekSlug(c)}">${c}</a></b><span>${esc(DOELEN[c][0])}<small>${esc(extra(c))}</small></span></li>`;
    const eind = d.filter((c) => c.startsWith('EC')), kern = d.filter((c) => !c.startsWith('EC'));
    return `<div class="blok doelen"><h2>Past bij</h2>
      ${kern.length ? `<h3>Kerndoelen · leerjaar 2</h3><ul>${kern.map(rij).join('')}</ul>` : ''}
      ${eind.length ? `<h3>Eindtermen economie · leerjaar 3-4</h3><ul>${eind.map(rij).join('')}</ul>` : ''}
      <p class="doelen-bron">Meer lezen: <a href="https://alleeindtermen.nl/programma.html?type=vo&amp;niveau=vmbo-gl%2Ftl" target="_blank" rel="noopener">alleeindtermen.nl ↗</a> · <a href="https://www.allekerndoelen.nl/vo/" target="_blank" rel="noopener">allekerndoelen.nl ↗</a></p></div>`;
  }

  // Vrijwillige bijdrage, alleen voor docenten (leerlingen zien lespagina's en Over niet).
  // Betaallinks, de eerste is de hoofdkeuze. Verloopt het Rabobank-betaalverzoek, dan hier de nieuwe link zetten. Lege lijst = geen blok.
  const BIJDRAGE = [
    ['Geef een bijdrage via iDEAL | Wero', 'https://betaalverzoek.rabobank.nl/betaalverzoek/?id=-u2UY7iARQWeQmuLY1N6wQ'],
    ['Of via PayPal', 'https://www.paypal.com/ncp/payment/CVBLF6GSJ5RX6'],
  ];
  const bijdrage = () => !LEERLING && BIJDRAGE.length ? `
      <section class="bijdrage">
        <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 17h26v14a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 31zM34 21h3a6 6 0 0 1 0 12h-3M16 11V6M22 11V6M28 11V6"/></svg>
        <div>
          <h2>Heb je hier iets aan?</h2>
          <p>Al het materiaal is gratis. De website online houden kost wel geld. Wil je meebetalen? Dat mag, het hoeft niet.</p>
          <p class="bijdrage-links">${BIJDRAGE.map(([naam, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(naam)} ↗</a>`).join('')}</p>
        </div>
      </section>` : '';

  function detail(id) {
    const i = ideeen.find((x) => x.id === id);
    if (!i) { app.innerHTML = '<p>Dit lesidee bestaat niet (meer). <a href="#/lessen">Terug naar alle lesideeën</a></p>'; return; }
    document.title = `${i.titel} – Economie voor vmbo`;
    const lijst = (arr) => arr.map((x) => `<li>${x}</li>`).join('');
    app.innerHTML = `
      ${kruimel(['Lesideeën', '#/lessen'], i.titel)}
      <section class="detail-kop" style="--kleur:${kleur(i)}">
        <span class="label">${[i.type, ...(i.ookType || [])].map(esc).join(' · ')} · ${esc(i.onderwerp)}</span>
        <h1>${esc(i.titel)}</h1>
        <p>${esc(i.samenvatting)}</p>
        <div class="feiten">
          ${niveauLabels(i).map((t) => `<span>${esc(t)}</span>`).join('')}<span>${esc(i.duur)}</span>
        </div>
        ${i.lessonup ? `<a class="knop wit" href="${esc(i.lessonup)}" target="_blank" rel="noopener">Open de les in LessonUp ↗</a>${i.lessonupNoot ? `<p class="lu-noot">${esc(i.lessonupNoot)}</p>` : ''}` : ''}
      </section>
      <div class="detail-grid">
        <div>
          ${i.actueel ? `<div class="blok waarschuwing"><h2>Actueel</h2><p>${i.actueel}</p></div>` : ''}
          <div class="blok"><h2>Leerdoel</h2><p>${i.leerdoel}</p></div>
          ${doelenBlok(i)}
          <div class="blok"><h2>${esc(i.stappenKop || 'Zo pak je het aan')}</h2><ol>${lijst(i.stappen)}</ol></div>
          ${i.vragen ? `<div class="blok"><h2>Vragen voor de klas</h2><ul>${lijst(i.vragen)}</ul></div>` : ''}
        </div>
        <aside>
          <div class="blok"><h2>Nodig</h2><ul>${lijst(i.materialen)}</ul></div>
          ${i.trucje ? `<div class="blok trucje"><h2>Tip</h2><p>${i.trucje}</p></div>` : ''}
          ${(() => { const bg = BG.filter((b) => (b.lessen || []).includes(i.id)); return bg.length ? `<div class="blok bg-blok"><h2>Begrippen</h2><div class="bg-chips">${bg.map((b) => `<a class="tag" href="#/begrippen/${bgSlug(b.woord)}">${esc(b.woord)}</a>`).join('')}</div></div>` : ''; })()}
          <div class="blok materiaal-blok">
            <h2>Materiaal</h2>
            ${i.lessonup ? `<a class="knop" href="${esc(i.lessonup)}" target="_blank" rel="noopener">LessonUp-les ↗</a>${i.lessonupNoot ? `<p class="lu-noot">${esc(i.lessonupNoot)}</p>` : ''}` : ''}
            ${(i.downloads || []).map((d) => d.url.includes('codeslot.html')
              ? `<a class="knop" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.naam)} ↗</a>`
              : `<a class="knop" href="${esc(d.url)}">${esc(d.naam)}</a>`).join('')}
            ${!i.lessonup && !(i.downloads || []).length ? '<p>Materiaal volgt binnenkort.</p>' : ''}
            ${i.lesdias ? `<p class="les-lesdia"><span class="label">TikTok hierbij</span>${i.lesdias.map((d) => `<a href="https://onderwijsontwikkelaar.nl/lesdias/#${esc(d.id)}" target="_blank" rel="noopener">${esc(d.titel)} ↗</a>`).join('')}</p>` : ''}
            <button type="button" class="knop licht" id="afdrukken">Afdrukken</button>
          </div>
        </aside>
      </div>
      ${reactieBlok(i)}
      ${bijdrage()}`;
    document.getElementById('re-mail').addEventListener('click', () => tel('les gebruikt ' + i.id, true));
    document.getElementById('afdrukken').addEventListener('click', () => window.print());
  }

  const lesdiaUrl = (d) => `https://onderwijsontwikkelaar.nl/lesdias/#${esc(d.lesdia.id)}`;

  function dagopening(iso) {
    if (!DO.length) { home(); return; }
    const d = DO.find((x) => x.datum === iso) || dagopeningVoor(iso || vandaagISO());
    const n = DO.indexOf(d), vorige = DO[n - 1], volgende = DO[n + 1];
    document.title = `${d.titel} – Lesopening – Economie voor vmbo`;
    const letters = 'ABCD';
    app.innerHTML = `
      ${kruimel('Lesopening')}
      <section class="dag${d.vakantie ? ' vakantie' : ''}">
        <button type="button" class="pres-sluit" aria-label="Stop met presenteren">×</button>
        <div class="dag-kop">
          <span class="label">${esc(dagLabel(d))} · ${esc(d.onderwerp)}</span>
          <h1>${esc(d.titel)}</h1>
        </div>
        <p class="dag-vraag">${esc(d.vraag)}</p>
        ${d.vakantie ? `<img class="vak-beeld" src="${esc(d.afbeelding)}" alt="Sneeuwpop met zonnebril en chocolademelk naast een kerstboom">` : ''}
        ${d.opties ? `<ol class="dag-opties">${d.opties.map((o, k) => `<li><b>${letters[k]}</b>${esc(o)}</li>`).join('')}</ol>` : ''}
        ${d.vakantie ? '' : `<button class="knop geel" id="toon">Toon het antwoord</button>
        <div class="dag-antwoord" id="antwoord" hidden>
          <p class="dag-goed">${esc(d.antwoord)}</p>
          <p>${esc(d.uitleg)}</p>
          <p class="dag-praat"><b>Praat erover:</b> ${esc(d.praat)}</p>
          ${d.lesdia ? `<p class="dag-lesdia-kort"><a href="${lesdiaUrl(d)}" target="_blank" rel="noopener">Leg het uit met een lesdia ↗</a></p>` : ''}
          ${d.bron ? `<p class="dag-bron">Bron: <a href="${esc(d.bron.url)}" target="_blank" rel="noopener">${esc(d.bron.naam)} ↗</a></p>` : ''}
        </div>`}
      </section>
      <p class="pres-rij"><button type="button" class="knop" id="presenteer">Presenteer op het digibord ⛶</button></p>
      ${d.lesdia ? `<a class="dag-lesdia" href="${lesdiaUrl(d)}" target="_blank" rel="noopener">
        <img src="https://onderwijsontwikkelaar.nl/lesdias/dia/klein/${esc(d.lesdia.id)}.jpg" width="640" height="360" loading="lazy" alt="">
        <span><span class="label">Daarna uitleggen</span><b>${esc(d.lesdia.titel)}</b>Lesdia over hetzelfde onderwerp, met lestips en antwoorden op onderwijsontwikkelaar.nl ↗</span>
      </a>` : ''}
      <nav class="dag-nav">
        ${vorige ? `<a href="#/lesopening/${vorige.datum}">← ${vorige.vakantie ? esc(vorige.onderwerp) : esc(dagNL(vorige.datum))}</a>` : '<span></span>'}
        ${volgende && volgende.datum <= DO_GRENS ? `<a href="#/lesopening/${volgende.datum}">${volgende.vakantie ? esc(volgende.onderwerp) : esc(dagNL(volgende.datum))} →</a>` : '<span></span>'}
      </nav>
      <p class="dag-ook">Iets anders nodig? Leg iets uit met een <a href="https://onderwijsontwikkelaar.nl/lesdias/">lesdia</a>, of praat over het nieuws van vandaag met de <a href="https://www.onderwijsontwikkelaar.nl/#dagopening">dagopening op onderwijsontwikkelaar.nl</a>.</p>`;
    document.getElementById('toon')?.addEventListener('click', (e) => {
      document.getElementById('antwoord').hidden = false; e.target.hidden = true; pasOpScherm(sectie);
    });
    const sectie = app.querySelector('.dag');
    document.getElementById('presenteer').addEventListener('click', () => presenteer(sectie));
    if (presenteerStraks) { presenteerStraks = false; presenteer(sectie); }
  }

  function puzzel(week) {
    if (!PZ.length) { home(); return; }
    const z = [...PZ, ...PZX].find((x) => x.week === week) || pzNu();
    const n = PZ.indexOf(z), vorige = z.extra ? null : PZ[n - 1], volgende = z.extra ? null : PZ[n + 1];
    document.title = `${z.titel} – Puzzel van de week – Economie voor vmbo`;
    app.innerHTML = `
      ${kruimel(['Puzzels', '#/puzzels'], z.titel)}
      <div class="pz-print-kop"><span><b>economievoorvmbo.nl</b> · Puzzel van de week</span><span class="pz-print-naam">Naam: ______________________</span></div>
      <section class="pz-kop">
        <span class="label">${z.extra ? esc(z.extra) : 'Puzzel van de ' + esc(weekNL(z.week))} · ${esc(PUZZEL.soortNaam(z))} · ${esc(z.onderwerp)}</span>
        <h1>${esc(z.titel)}</h1>
        <p>${esc(z.intro)}</p>
        <div class="pz-knoppen">
          ${deelKnop(z === pzNu() ? 'puzzel' : 'puzzel/' + z.week)}
          <button type="button" class="knop geel" id="pz-opl">Toon de oplossing</button>
          <button type="button" class="knop wit" id="pz-print">Werkblad afdrukken</button>
          <button type="button" class="knop wit" id="pz-print-opl">Antwoorden afdrukken</button>
        </div>
      </section>
      <section class="pz-vel" id="puzzel"></section>
      ${z.bonus ? `<p class="pz-bonus"><b>Extra:</b> ${esc(z.bonus)}</p>` : ''}
      <nav class="dag-nav">
        ${vorige ? `<a href="#/puzzel/${vorige.week}">← ${esc(weekNL(vorige.week))}</a>` : '<span></span>'}
        ${volgende && volgende.week <= PZ_GRENS ? `<a href="#/puzzel/${volgende.week}">${esc(weekNL(volgende.week))} →</a>` : '<span></span>'}
      </nav>
      <p class="dag-ook pz-ook"><a href="#/puzzels">Alle puzzels</a> · Elke maandag een nieuwe puzzel.</p>`;
    const vel = document.getElementById('puzzel');
    PUZZEL.toon(vel, z);
    deelPaneel();
    const knop = document.getElementById('pz-opl');
    knop.addEventListener('click', () => {
      const aan = vel.classList.toggle('toon-opl');
      knop.textContent = aan ? 'Verberg de oplossing' : 'Toon de oplossing';
    });
    document.getElementById('pz-print').addEventListener('click', () => {
      const had = vel.classList.contains('toon-opl'); vel.classList.remove('toon-opl');
      document.body.classList.add('pz-printen'); window.print(); document.body.classList.remove('pz-printen');
      if (had) vel.classList.add('toon-opl');
    });
    document.getElementById('pz-print-opl').addEventListener('click', () => {
      const had = vel.classList.contains('toon-opl'); vel.classList.add('toon-opl');
      document.body.classList.add('pz-printen', 'pz-antwoorden'); window.print(); document.body.classList.remove('pz-printen', 'pz-antwoorden');
      if (!had) vel.classList.remove('toon-opl');
    });
  }

  function puzzels() {
    document.title = 'Alle puzzels – Economie voor vmbo';
    const lijst = PZ.filter((x) => x.week <= PZ_GRENS).reverse();
    const kaartje = (z) => `
          <a class="kaart" href="#/puzzel/${z.week}" style="--kleur:var(--puzzel)">
            <div class="band"></div>
            <div class="body">
              <span class="label type">${esc(PUZZEL.soortNaam(z))}</span>
              <h3>${esc(z.titel)}</h3>
              <p>${esc(z.intro)}</p>
              <div class="meta"><span class="tag${z.week === PZ_GRENS ? ' nieuw' : ''}">${z.extra ? esc(z.extra) : z.week === PZ_GRENS ? 'Deze week' : esc(weekNL(z.week))}</span><span class="tag">${esc(z.onderwerp)}</span></div>
            </div>
          </a>`;
    const totaal = lijst.length + PZX.length;
    app.innerHTML = `
      ${kruimel('Puzzels')}
      <section>
        <div class="lijst-kop"><h1 class="lijst-titel">Puzzels</h1><span class="aantal">${totaal} ${totaal === 1 ? 'puzzel' : 'puzzels'}</span></div>
        <p class="type-uitleg">${LEERLING ? 'Elke maandag komt er een nieuwe puzzel bij.' : 'Elke maandag een nieuwe puzzel met economiebegrippen: een woordzoeker, kruiswoord of codepuzzel. Te spelen op het digibord of af te drukken als werkblad, met een antwoordblad.'}</p>
        <div class="grid">${lijst.map(kaartje).join('')}</div>
        ${PZX.length ? `<h2 class="pz-extra">Bonuspuzzels voor de vakantie</h2><div class="grid">${PZX.map(kaartje).join('')}</div>` : ''}
      </section>`;
  }

  // Begrippenlijst (data in begrippen.js).
  // De begrippen die bij het gekozen niveau horen; docenten zien altijd de hele examenlijst.
  const BG_BRON = NIV === '2' ? BEGRIPPEN_KLAS2 : typeof BEGRIPPEN === 'undefined' ? [] : NIV === 'bk' ? BEGRIPPEN.filter((b) => !b.gt) : BEGRIPPEN;
  const BG_CATS = NIV === '2' ? [...new Set(BEGRIPPEN_KLAS2.map((b) => b.thema))].map((t) => ({ slug: t.toLowerCase().replace(/[^a-z0-9]+/g, '-'), naam: t, themas: [t] })) : CATEGORIEEN;
  // Rekenonderwerpen per niveau. Klas 2 begint met alleen makkelijke sommen; indexcijfers zijn alleen voor gt.
  if (NIV === '2') REKENEN.klas2();
  const RT_ONDERWERPEN = REKENEN.ONDERWERPEN.filter((o) => NIV === '2' ? ['procenten', 'verandering', 'omrekenen', 'budget', 'sparen-lenen', 'winst', 'loon', 'btw'].includes(o.id) : NIV === 'bk' ? o.id !== 'indexcijfers' : true);
  // Alles door elkaar: bij klas 2 komen procenten en omrekenen twee keer zo vaak voor.
  const RT_ALLES = RT_ONDERWERPEN.flatMap((o) => NIV === '2' && ['procenten', 'verandering', 'omrekenen'].includes(o.id) ? [o.id, o.id] : [o.id]);
  const rtTegel = (o) => `<a class="qz-thema" href="#/rekentrainer/${o.id}"><b>${esc(o.naam)}</b><span>${esc(o.uitleg)}</span></a>`;
  const RT_OPBOUW = NIV === '2' ? [10, 5, 3] : [5, 3, 0];
  const RT_NIVEAUS = NIV === '2' ? ['makkelijke sommen', 'van makkelijk naar lastig', 'iets lastiger'] : REKENEN.NIVEAUS;
  const BG = [...BG_BRON].sort((a, b) => a.woord.localeCompare(b.woord, 'nl'));
  const bgSlug = (w) => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const bgLetter = (w) => w.normalize('NFD')[0].toUpperCase();
  const gtLabel = (b) => (b && b.gt ? '<p class="gt-onder"><span class="gt-label">gt</span></p>' : '');
  const GT_UITLEG = NIV === '2' || NIV === 'bk' ? '' : '<p class="gt-uitleg"><span class="gt-label">gt</span> Dit is extra stof voor het examen van gt: de gemengde en theoretische leerweg (gl en tl). Doe je bk (basis of kader)? Dan hoef je deze begrippen niet te kennen voor je centraal examen. Begrippen over de overheid horen bij bk in het schoolexamen.</p>';
  const NIVEAU_UITLEG = '<p class="niveau-uitleg"><b>bk</b> = basis- en kaderberoepsgerichte leerweg · <b>gt</b> = gemengde en theoretische leerweg (gl en tl)</p>';
  function begrippen(focus) {
    document.title = 'Begrippenlijst – Economie voor vmbo';
    const lesTitel = (id) => (ideeen.find((x) => x.id === id) || {}).titel;
    const letters = [...new Set(BG.map((b) => bgLetter(b.woord)))];
    app.innerHTML = `
      ${kruimel('Begrippenlijst')}
      <section class="bg-kop">
        <span class="label">Begrippenlijst</span>
        <h1>Economie in gewone woorden</h1>
        <p>${BG.length} begrippen ${LEERLING ? 'met een korte uitleg. Handig bij je huiswerk of als je leert voor een toets.' : 'met een korte uitleg. Hoort er een les op deze site bij, dan staat die erbij.'}</p>
        ${GT_UITLEG}
        <p class="qz-link"><a class="knop" href="#/flashcards">Leer met flashcards →</a> <a class="knop licht" href="#/begrippenquiz">Doe de begrippenquiz →</a></p>
        <input type="search" id="bg-zoek" placeholder="Zoek een begrip, bijvoorbeeld omzet…" aria-label="Zoek een begrip" autocomplete="off">
        <div class="bg-themas" role="group" aria-label="Kies een thema"><button type="button" data-thema="" aria-pressed="true">Alle thema's</button>${[...new Set(BG.map((b) => b.thema).filter(Boolean))].map((t) => `<button type="button" data-thema="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>
        <nav class="bg-abc" aria-label="Spring naar letter">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l) => letters.includes(l) ? `<a href="#bg-${l}" data-letter="${l}">${l}</a>` : `<span>${l}</span>`).join('')}</nav>
      </section>
      <section class="bg-lijst" id="bg-lijst">
        ${letters.map((l) => `
          <div class="bg-groep" id="bg-${l}">
            <h2 class="bg-letter">${l}</h2>
            ${BG.filter((b) => bgLetter(b.woord) === l).map((b) => `
              <article class="bg-item" id="begrip-${bgSlug(b.woord)}" data-thema="${esc(b.thema || '')}" data-zoek="${esc((b.woord + ' ' + b.uitleg).toLowerCase())}">
                <h3>${esc(b.woord)}</h3>
                ${LEERLING ? `<button type="button" class="bg-bewaar" data-bewaar="${esc(b.woord)}" aria-pressed="${fcLijst.includes(b.woord)}" aria-label="${esc(b.woord)} op mijn lijstje"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button>` : ''}
                <p>${esc(b.uitleg)}</p>
                ${b.voorbeeld ? `<p class="bg-vb"><b>Voorbeeld:</b> ${esc(b.voorbeeld)}</p>` : ''}
                ${gtLabel(b)}
                <div class="bg-links">
                  ${(LEERLING ? [] : b.lessen || []).filter(lesTitel).map((id) => `<a class="tag" href="#/idee/${encodeURIComponent(id)}">${esc(lesTitel(id))}</a>`).join('')}
                  ${(b.zieOok || []).some((w) => BG.some((x) => x.woord === w)) ? `<span class="bg-zie">Zie ook: ${b.zieOok.filter((w) => BG.some((x) => x.woord === w)).map((w) => `<a href="#/begrippen/${bgSlug(w)}">${esc(w)}</a>`).join(', ')}</span>` : ''}
                </div>
              </article>`).join('')}
          </div>`).join('')}
        <p class="bg-leeg" id="bg-leeg" hidden>Geen begrip gevonden. Probeer een ander woord.</p>
      </section>`;
    // Bladwijzer: zet het begrip op Mijn lijstje of haal het eraf.
    app.querySelectorAll('[data-bewaar]').forEach((k) => k.addEventListener('click', () => {
      const w = k.dataset.bewaar, op = fcLijst.includes(w);
      fcLijstZet(op ? fcLijst.filter((x) => x !== w) : [...fcLijst, w]);
      k.setAttribute('aria-pressed', String(!op));
    }));
    const zoek = document.getElementById('bg-zoek');
    // Zoeken en een thema kiezen werken samen.
    let bgThema = '';
    app.querySelectorAll('.bg-themas button').forEach((k) => k.addEventListener('click', () => {
      bgThema = k.dataset.thema;
      app.querySelectorAll('.bg-themas button').forEach((x) => x.setAttribute('aria-pressed', String(x === k)));
      zoek.dispatchEvent(new Event('input'));
    }));
    zoek.addEventListener('input', () => {
      const q = zoek.value.trim().toLowerCase();
      let n = 0;
      app.querySelectorAll('.bg-item').forEach((el) => { const ok = (!q || el.dataset.zoek.includes(q)) && (!bgThema || el.dataset.thema === bgThema); el.hidden = !ok; if (ok) n++; });
      app.querySelectorAll('.bg-groep').forEach((g) => { g.hidden = !g.querySelector('.bg-item:not([hidden])'); });
      document.getElementById('bg-leeg').hidden = n > 0;
    });
    app.querySelectorAll('.bg-abc a').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      if (zoek.value) { zoek.value = ''; zoek.dispatchEvent(new Event('input')); }
      document.getElementById('bg-' + a.dataset.letter).scrollIntoView({ behavior: 'smooth' });
    }));
    if (focus) {
      const el = document.getElementById('begrip-' + focus);
      if (el) setTimeout(() => { el.scrollIntoView({ block: 'center' }); el.classList.add('bg-focus'); }, 30);
    }
  }

  // Begrippenquiz: oefenen per thema, op het digibord of thuis (data in begrippen.js).
  // Per thema kan er ook een LessonUp-quiz zijn; zet de link dan in QUIZ_LU.
  const LU_LES = 'https://www.lessonup.com/nl/channel/economievoorvmbo/lesson/';
  const QUIZ_LU = {
    'Arbeid & inkomen': LU_LES + 'WCG8WtGXMisFsn5Bi',
    'Consumeren': LU_LES + 'w5RQBizTNatpMF4cx',
    'Geld & schulden': LU_LES + 'ZnuHeLqpEG9J6D5vX',
    'Internationale handel': LU_LES + 'wdqzumrQoNseWJdaX',
    'Markt & prijs': LU_LES + 'DwZB9g9BEwWw3PPWH',
    'Ondernemen': LU_LES + 'iFaxRNGemXGxbfBXH',
    'Overheid': LU_LES + 'eKpFnqLMuThLDZJqq',
    'Rekenen': LU_LES + 'N5vZu6rapAYL27DMt',
  };
  const QUIZ_N = 10;
  const temas = () => [...new Set(BG_BRON.map((b) => b.thema).filter(Boolean))]; // volgorde zoals in begrippen.js
  const husselen = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  // Het begrip zelf (en woorden die ermee beginnen) wegstrepen, anders verraadt de uitleg het antwoord.
  const verberg = (tekst, woord) => {
    // Ook samengestelde woorden: 'consumenten' verraadt Consumentenbond, 'inkoop' verraadt Inkoopwaarde.
    const delen = [woord.toLowerCase().replace(/(en|s|e)$/, ''), ...woord.toLowerCase().split(/\s+/).filter((d) => d.length >= 6).map((d) => d.slice(0, 6))];
    const re = delen.map((d) => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return esc(tekst).replace(new RegExp('\\b(' + re + ')\\w*', 'gi'), '…');
  };
  // ---- Vragen maken. Vier soorten: uitleg → begrip, begrip → uitleg, situatievraag (quizvragen.js) en som met nieuwe getallen (rekentrainer.js).
  // Begrippen die op elkaar lijken of waarvan het ene onder het andere valt: nooit samen als antwoord, anders zijn er twee goed.
  const QUIZ_APART = [
    ['Kosten', 'Vaste kosten', 'Inkoopwaarde'], ['Winst', 'Brutowinst', 'Nettowinst'], ['Concurrentie', 'Supermarktoorlog'],
    ['Protectionisme', 'Invoerrecht', 'Invoerquotum'], ['Vrijhandel', 'Vrij verkeer'], ['Open economie', 'Vrijhandel', 'Export', 'Import'], ['Belasting', 'Directe belasting', 'Progressieve belasting', 'Draagkrachtbeginsel'],
    ['Belasting', 'Indirecte belasting', 'Accijns', 'Btw', 'Milieuheffing'],
    ['Sociale zekerheid', 'Volksverzekering', 'Werknemersverzekering', 'Sociale voorziening'], ['Draagkrachtbeginsel', 'Nivelleren', 'Progressieve belasting'],
    ['Milieuschade', 'Maatschappelijke kosten', 'Extern effect'], ['Duurzaam', 'Recyclen'], ['Concurrentie', 'Volkomen concurrentie', 'Monopolistische concurrentie'], ['Markt', 'Arbeidsmarkt'], ['Producent', 'Eenmanszaak', 'Vof', 'Bv', 'Nv'], ['Winst', 'Dividend', 'Toegevoegde waarde', 'Brutowinst'], ['Zwart werk', 'Zwarte markt'], ['Rente', 'Kredietkosten'], ['Uitgaven', 'Vaste lasten', 'Variabele uitgaven'],
    ['Sparen', 'Reserveren', 'Buffer', 'Spaarmiddel'], ['Schuld', 'Rood staan'], ['Hypotheek', 'Persoonlijke lening'],
    ['CPI', 'Inflatie', 'Indexcijfer', 'Wegingsfactor'], ['Koopkracht', 'Reëel inkomen', 'Nominaal inkomen'], ['Prijscompensatie', 'Loon-prijsspiraal'], ['Monocultuur', 'Specialisatie'], ['Premie', 'Vaste lasten'], ['Inkomen', 'Inkomen uit arbeid'], ['Inkomen', 'Inkomen uit bezit'], ['Inkomen', 'Overdrachtsinkomen'], ['Inkomen', 'Modaal inkomen'], ['Inkomen uit bezit', 'Rente', 'Dividend', 'Pacht'], ['Inkomen uit arbeid', 'Loon in natura', 'Vakantiegeld', 'Brutoloon', 'Nettoloon'], ['Overdrachtsinkomen', 'Sociale voorziening', 'Volksverzekering', 'Werknemersverzekering', 'Sociale zekerheid'], ['Premie', 'Verzekering'],
    ['Volkomen concurrentie', 'Homogeen product'], ['Monopolistische concurrentie', 'Heterogeen product'], ['Krappe arbeidsmarkt', 'Vacature'], ['Ruime arbeidsmarkt', 'Sollicitatie', 'Werkloosheid'], ['Arbeidsvoorwaarden', 'Arbeidscontract', 'Deeltijdbaan'],
    // Bij de aanvulling van 19-12-2026 en de lijst voor klas 2
    ['Behoefte', 'Basisbehoefte'], ['Goederen', 'Luxe goederen', 'Verbruiksgoed', 'Gebruiksgoed', 'Grondstof'], ['Collectief goed', 'Collectieve voorziening', 'Infrastructuur'], ['Commerciële reclame', 'Informatieve reclame', 'Merkreclame'],
    ['Ruilmiddel', 'Indirecte ruil'], ['Saldo', 'Debetsaldo', 'Creditsaldo', 'Giraal geld'], ['Rood staan', 'Debetsaldo'], ['Uitgaven', 'Incidentele uitgaven', 'Variabele uitgaven'], ['Persoonlijke lening', 'Doorlopend krediet', 'Hypotheek', 'Microkrediet'],
    ['Uitkering', 'Overdrachtsinkomen', 'Toeslag', 'Kinderbijslag', 'Sociale voorziening', 'Sociale zekerheid', 'Volksverzekering', 'Werknemersverzekering'], ['Subsidie', 'Toeslag', 'Kinderbijslag', 'Loonkostensubsidie'], ['Rente', 'Enkelvoudige rente', 'Samengestelde rente'],
    ['Kosten', 'Kostprijs', 'Bedrijfskosten', 'Variabele kosten', 'Vaste kosten', 'Afschrijving', 'Inkoopwaarde', 'Inkoopprijs'], ['Brutowinst', 'Brutowinstmarge'], ['Duurzaam', 'Maatschappelijk verantwoord ondernemen'], ['Eenmanszaak', 'Zzp’er'], ['Fusie', 'Overname'],
    ['Specialisatie', 'Arbeidsverdeling'], ['Recessie', 'Economische crisis', 'Conjunctuur'], ['Werkloosheid', 'Conjuncturele werkloosheid', 'Structurele werkloosheid', 'Seizoenwerkloosheid', 'Frictiewerkloosheid', 'Regionale werkloosheid', 'Verborgen werkloosheid'],
    ['Mechanisering', 'Automatisering', 'Innovatie', 'Kapitaalintensief'], ['Flexibele baan', 'Uitzendwerk', 'Deeltijdbaan'], ['Bbp', 'Nationaal inkomen', 'Nationaal inkomen per hoofd'], ['Koopkracht', 'Welvaart'], ['Evenwichtsprijs', 'Evenwichtshoeveelheid'],
    ['Begroting', 'Rijksbegroting', 'Miljoenennota'], ['Schuld', 'Staatsschuld', 'Staatsschuldquote'], ['Verlies', 'Begrotingstekort'], ['Overheid', 'Rijk', 'Gemeente', 'Collectieve sector'], ['Producent', 'Particuliere sector'], ['Werknemer', 'Ambtenaar'],
    ['Belasting', 'Directe belasting', 'Inkomstenbelasting', 'Loonheffing', 'Vennootschapsbelasting', 'Motorrijtuigenbelasting', 'Onroerendezaakbelasting', 'Leges'], ['Belasting', 'Btw', 'Invoerrecht'], ['Progressieve belasting', 'Schijventarief', 'Draagkrachtbeginsel', 'Solidariteitsbeginsel'], ['Profijtbeginsel', 'Leges'],
    ['Inkomen', 'Belastbaar inkomen', 'Besteedbaar inkomen', 'Nettoloon'], ['Aftrekpost', 'Heffingskorting'], ['Zwart werk', 'Belastingontduiking', 'Belastingontwijking'], ['Doorvoer', 'Wederuitvoer'], ['Eurozone', 'EMU', 'Europese Unie'], ['Invoerquotum', 'Contingentering', 'Protectionisme'],
    ['Ontwikkelingssamenwerking', 'Noodhulp', 'Structurele hulp', 'Gebonden hulp', 'Ongebonden hulp', 'Bilaterale hulp'], ['IMF', 'Wereldbank', 'Wereldhandelsorganisatie', 'Ngo'], ['Exportquote', 'Dekkingsgraad'],
    ['Inkomsten', 'Loon', 'Uitkering', 'Omzet', 'Subsidie'], ['Lenen', 'Schuld', 'Rente'], ['Duurzaam', 'Recyclen', 'Milieuschade'], ['Samenwerking', 'Algemeen belang', 'Europese Unie'], ['Goederen', 'Bezit'], ['Contract', 'Verzekering'],
    // Bij de aanvulling van 20-12-2026
    ['Schaarste', 'Zeldzaamheid'], ['A-merk', 'B-merk', 'Huismerk'], ['Natuurlijke hulpbronnen', 'Grondstof', 'Productiefactoren'], ['Begroting', 'Budgetplan', 'Rijksbegroting'], ['Liquiditeitstekort', 'Rood staan', 'Schuld'], ['Rente', 'Debetrente', 'Creditrente', 'Kredietkosten', 'Enkelvoudige rente'],
    ['Debetsaldo', 'Rood staan', 'Debetrente'], ['Grijs werk', 'Zwart werk', 'Belastingontduiking'], ['Arbeidstijdverkorting', 'Deeltijdbaan'], ['Brutowinst', 'Brutowinstmarge', 'Brutowinstopslag', 'Winst'], ['Zachte lening', 'Microkrediet', 'Persoonlijke lening', 'Structurele hulp'], ['Buffervoorraad', 'Grondstofovereenkomst'],
    ['Markt', 'Concrete markt', 'Abstracte markt', 'Arbeidsmarkt', 'Veiling'], ['Marktwerking', 'Concurrentie', 'Markteconomie', 'Volkomen concurrentie'], ['Geldontwaarding', 'Inflatie', 'Koopkracht', 'Loon-prijsspiraal'], ['Beleggen', 'Sparen', 'Investeren', 'Aandeel', 'Obligatie'], ['Bezettingsgraad', 'Productiecapaciteit'], ['Collectieve lasten', 'Belasting', 'Niet-belastingontvangsten', 'Sociale zekerheid'],
    ['Secundaire inkomensverdeling', 'Nivelleren', 'Lorenzcurve', 'Besteedbaar inkomen'], ['Arbeidskorting', 'Heffingskorting', 'Aftrekpost'], ['Vermogensrendementsheffing', 'Belasting', 'Directe belasting', 'Inkomstenbelasting'], ['Belastingvlucht', 'Belastingontwijking', 'Belastingontduiking'], ['Nationalisering', 'Overname'], ['Eigenwoningforfait', 'Woz-waarde', 'Onroerendezaakbelasting', 'Belastbaar inkomen'],
    ['Aflossing', 'Persoonlijke lening', 'Kredietkosten'], ['Werkgelegenheid', 'Arbeidsmarkt', 'Vacature'], ['Loonkosten per product', 'Kostprijs'], ['Overheidsbestedingen', 'Uitgaven', 'Rijksbegroting'], ['Primair inkomen', 'Inkomen', 'Inkomen uit arbeid', 'Inkomen uit bezit', 'Brutoloon'], ['Vraaglijn', 'Vraag', 'Marktmodel'],
    ['Aanbodlijn', 'Aanbod', 'Marktmodel'], ['Monopolie', 'Overheidsmonopolie'], ['Basisjaar', 'Indexcijfer'], ['AOW', 'Uitkering', 'Volksverzekering', 'Overdrachtsinkomen', 'Sociale zekerheid'], ['Bijstand', 'Uitkering', 'Sociale voorziening', 'Overdrachtsinkomen', 'Sociale zekerheid'], ['Loonbelasting', 'Loonheffing', 'Belasting', 'Directe belasting', 'Inkomstenbelasting'],
    ['Individueel goed', 'Goederen', 'Verbruiksgoed', 'Gebruiksgoed'], ['Extern effect', 'Positief extern effect', 'Negatief extern effect', 'Maatschappelijke kosten', 'Milieuschade'],
  ];
  const quizApart = (a, b) => QUIZ_APART.some((g) => g.includes(a) && g.includes(b));
  const QUIZ_SOM = NIV === '2' ? {
    'Kiezen en kopen': ['procenten', 'verandering'], 'Omgaan met geld': ['omrekenen', 'budget', 'sparen-lenen'], 'Werken en bedrijven': ['winst', 'loon'], 'De overheid': ['btw'],
  } : {
    'Consumeren': ['procenten'], 'Ondernemen': ['winst', 'productie'], 'Arbeid & inkomen': ['loon'], 'Geld & schulden': ['sparen-lenen', 'budget'],
    'Internationale handel': ['wisselkoersen'], 'Overheid': ['btw'], 'Rekenen': NIV === 'bk' ? ['procenten', 'verandering'] : ['procenten', 'verandering', 'indexcijfers'],
  };
  // Onthoudt op dit apparaat welke vragen al geweest zijn, zodat een nieuwe ronde echt nieuwe vragen geeft.
  let quizGehad = [];
  try { quizGehad = JSON.parse(localStorage.getItem('evv-quiz') || '[]'); if (!Array.isArray(quizGehad)) quizGehad = []; } catch (e) { /* zonder opslag werkt het ook */ }
  const quizOnthoud = (key) => {
    if (!key) return;
    quizGehad = [...quizGehad.filter((k) => k !== key), key];
    try { localStorage.setItem('evv-quiz', JSON.stringify(quizGehad)); } catch (e) { /* idem */ }
  };
  const eersteZin = (b) => (b.uitleg.match(/^.*?[.!?](?=\s|$)/) || [b.uitleg])[0];
  // Beginnen twee begrippen met dezelfde zin (huurkoop en koop op afbetaling), dan de hele uitleg.
  const quizKort = (b) => (BG.some((x) => x !== b && eersteZin(x) === eersteZin(b)) ? b.uitleg : eersteZin(b)).replace(/\.$/, '');
  const quizUitleg = (b) => `Het is <b>${esc(b.woord)}</b>: ${esc(b.uitleg)}${b.voorbeeld ? ` <span class="bg-vb"><b>Voorbeeld:</b> ${esc(b.voorbeeld)}</span>` : ''}`;
  function quizFout(b) {
    const kan = (x) => x !== b && !quizApart(x.woord, b.woord);
    const uit = [];
    for (const x of [...husselen(BG.filter((x) => kan(x) && x.thema === b.thema)), ...husselen(BG.filter((x) => kan(x) && x.thema !== b.thema))]) {
      if (uit.length < 3) uit.push(x);
    }
    return uit;
  }
  // Alle vragen over begrippen en situaties van een thema (of van alles).
  function quizVoorraad(thema) {
    const uit = [];
    BG.filter((b) => !thema || b.thema === thema).forEach((b) => {
      const basis = { woord: b.woord, uitleg: quizUitleg(b) };
      const woorden = () => ({ opties: husselen([b, ...quizFout(b)]).map((x) => x.woord), goed: b.woord });
      uit.push({ ...basis, key: 'u|' + b.woord, groep: 'begrip', soort: 'Welk begrip hoort bij deze uitleg?', tekst: verberg(b.uitleg, b.woord), maak: woorden });
      if (b.voorbeeld) uit.push({ ...basis, key: 'v|' + b.woord, groep: 'begrip', soort: 'Bij welk begrip past dit voorbeeld?', tekst: verberg(b.voorbeeld, b.woord), maak: woorden });
      const kort = quizKort(b);
      // Alleen als de uitleg het begrip niet zelf noemt.
      if (verberg(kort, b.woord) === esc(kort)) uit.push({ ...basis, key: 'w|' + b.woord, groep: 'begrip', soort: 'Wat betekent dit begrip?', tekst: esc(b.woord), maak: () => ({ opties: husselen([b, ...quizFout(b)]).map(quizKort), goed: kort }) });
    });
    (typeof QUIZVRAGEN !== 'undefined' ? QUIZVRAGEN : []).forEach((q) => {
      const b = BG.find((x) => x.woord === q.woord);
      // Alleen situaties bij begrippen van dit niveau; klas 2 heeft eigen thema's.
      if ((NIV && !b) || (thema && (NIV === '2' ? b.thema : q.thema) !== thema)) return;
      uit.push({ key: 's|' + q.v, groep: 'situatie', woord: q.woord, soort: 'Kies het goede antwoord', tekst: esc(q.v),
        uitleg: `Het goede antwoord is <b>${esc(q.goed)}</b>. ${q.uitleg ? esc(q.uitleg) : b ? `<b>${esc(b.woord)}:</b> ${esc(b.uitleg)}` : ''}`,
        maak: () => ({ opties: husselen([q.goed, ...q.fout]), goed: q.goed }) });
    });
    return uit;
  }
  // ---- Uitleg vooraf: hulp die een leerling kan vragen vóór het antwoord. De hulp verklapt het antwoord niet.
  // Som: een tip en dezelfde soort som met andere getallen, stap voor stap uitgewerkt.
  const somHulp = (s) => {
    const x = s.voorbeeld();
    return `<p><b>Tip:</b> ${esc(s.hint)}</p><p><b>Voorbeeld met andere getallen:</b> ${esc(x.v)}</p><ol class="rt-stappen${x.stappen.length === 1 ? ' een' : ''}">${x.stappen.map((t) => `<li>${esc(t)}</li>`).join('')}</ol><p>Het antwoord is daar ${esc(REKENEN.toonAntwoord(x))}. Reken nu jouw som uit.</p>`;
  };
  // Vraag over een begrip of situatie.
  const quizHulp = (v) => {
    if (v.hulp) return v.hulp();
    const b = BG.find((x) => x.woord === v.woord);
    if (v.groep === 'situatie') {
      const verraadt = v.goed.toLowerCase().includes(b.woord.toLowerCase()) || b.woord.toLowerCase().includes(v.goed.toLowerCase().replace(/^(een|het|de) /, ''));
      if (verraadt) return `<p><b>Het begrip dat je zoekt, betekent:</b> ${verberg(b.uitleg, b.woord)}</p>`;
      // Staat het goede antwoord in de uitleg (en de foute niet), laat dat stuk dan weg.
      const kern = (t) => t.toLowerCase().replace(/^(een|het|de) /, '').replace(/s$/, '');
      const noemt = (t, o) => new RegExp('(^|[^a-z0-9])' + kern(o).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|en)?($|[^a-z0-9])').test(t.toLowerCase());
      const hele = b.uitleg.replace(/ \([^)]*\)/g, (h) => (noemt(h, v.goed) ? '' : h));
      const los = !noemt(hele, v.goed) || v.opties.filter((o) => noemt(hele, o)).length > 1;
      const tekst = los ? hele : (hele.replace(/, zoals [^.]*/g, '').match(/[^.!?]+[.!?]+/g) || []).filter((z) => !noemt(z, v.goed)).join('').trim();
      if (tekst) return `<p><b>${esc(b.woord)}:</b> ${esc(tekst)}</p>`;
      return `<p><b>Deze twee zijn het niet:</b></p><ul>${v.opties.filter((o) => o !== v.goed).slice(0, 2).map((o) => `<li>${esc(o)}</li>`).join('')}</ul>`;
    }
    if (v.key.startsWith('v|')) return `<p><b>Het begrip dat je zoekt, betekent:</b> ${verberg(eersteZin(b), b.woord)}</p>`;
    if (b.voorbeeld) return `<p><b>Een voorbeeld:</b> ${v.key.startsWith('w|') ? esc(b.voorbeeld) : verberg(b.voorbeeld, b.woord)}</p>`;
    // Geen voorbeeld: leg twee antwoorden uit die het niet zijn.
    const weg = v.opties.filter((o) => o !== v.goed).slice(0, 2).map((o) => BG.find((x) => (v.key.startsWith('w|') ? quizKort(x) : x.woord) === o));
    return `<p><b>Deze twee zijn het niet:</b></p><ul>${weg.map((x) => `<li><b>${esc(x.woord)}</b>: ${esc(quizKort(x))}.</li>`).join('')}</ul>`;
  };
  // Flashcards: begrippen leren met kaartjes (data in begrippen.js). Wat je nog niet kent, komt in dezelfde ronde terug.
  // Per begrip wordt op het eigen apparaat bewaard hoe vaak het goed ging (0 tot 3). Kaartjes met een laag getal komen het eerst.
  const FC_N = 10;
  // Begrippen die in de eindtermen bij consumeren horen, maar in de quiz bij een ander thema staan.
  const FC_CONSUMEREN = ['Inkomen uit arbeid', 'Inkomen uit bezit', 'Overdrachtsinkomen', 'Loon in natura', 'Pacht', 'Modaal inkomen', 'Lorenzcurve', 'Marketingmix'];
  const fcCat = (b) => NIV !== '2' && FC_CONSUMEREN.includes(b.woord) ? CATEGORIEEN[0] : BG_CATS.find((c) => c.themas.includes(b.thema));
  let fcStand = {}, fcOm = false;
  try { const s = JSON.parse(localStorage.getItem('evv-flashcards')); if (s && typeof s === 'object' && !Array.isArray(s)) fcStand = s; } catch (e) { /* zonder opslag werkt het ook */ }
  // Mijn lijstje: begrippen die de leerling zelf bewaart voor een toets. Staat alleen op het eigen apparaat.
  let fcLijst = [];
  try { const l = JSON.parse(localStorage.getItem('evv-lijstje')); if (Array.isArray(l)) fcLijst = l.filter((w) => typeof w === 'string'); } catch (e) { /* zonder opslag werkt het ook */ }
  const fcLijstZet = (l) => { fcLijst = l; try { localStorage.setItem('evv-lijstje', JSON.stringify(l)); } catch (e) { /* niet bewaard */ } };
  const fcMijn = () => BG.filter((b) => fcLijst.includes(b.woord));
  const fcAantal = (n) => n === 1 ? '1 begrip' : `${n} begrippen`;
  function mijnLijstje() {
    document.title = 'Mijn lijstje – Economie voor vmbo';
    const l = fcMijn();
    app.innerHTML = `
      ${kruimel(['Flashcards', '#/flashcards'], 'Mijn lijstje')}
      <section class="bg-kop quizkleur">
        <span class="label">Flashcards</span>
        <h1>Mijn lijstje</h1>
        ${l.length ? `<div class="knoppen"><a class="knop geel" href="#/flashcards/oefen-lijstje">Oefen met kaartjes →</a></div>
        <ul class="fc-lijst">${l.map((b) => `<li><div><b>${esc(b.woord)}</b>${b.gt ? ' <span class="gt-label">gt</span>' : ''}<p>${esc(b.uitleg)}</p>${b.voorbeeld ? `<p class="fc-vb">Voorbeeld: ${esc(b.voorbeeld)}</p>` : ''}</div><button type="button" class="knop licht" data-ken="${esc(b.woord)}" aria-label="${esc(b.woord)} ken ik, haal weg">Ken ik, haal weg</button></li>`).join('')}</ul>`
          : '<p>Je lijstje is leeg. Zet er begrippen op na de flashcards of de quiz, of met de bladwijzer in de begrippenlijst.</p><div class="knoppen"><a class="knop geel" href="#/flashcards">Naar de flashcards →</a></div>'}
      </section>`;
    app.querySelectorAll('[data-ken]').forEach((k) => k.addEventListener('click', () => { fcLijstZet(fcLijst.filter((w) => w !== k.dataset.ken)); mijnLijstje(); }));
  }
  function flashcards(slug) {
    if (slug === 'lijstje' || (slug === 'oefen-lijstje' && !fcMijn().length)) { mijnLijstje(); return; }
    const eigen = slug === 'oefen-lijstje' && fcMijn();
    // Kaartjes met formules hebben een eigen stand: "Omzet" is ook een begrip.
    const form = slug === 'formules' && FORMULE_RONDE.lijst((NIV || 'gt')).map((f) => ({ woord: f.n, uitleg: f.f, voorbeeld: f.v, gt: f.voor === 'gt' }));
    let stand = fcStand;
    if (form) { try { stand = JSON.parse(localStorage.getItem('evv-formules')) || {}; } catch (e) { stand = {}; } }
    const begin = form ? kruimel(['Formules', '#/rekentrainer/formules'], 'Kaartjes') : '';
    document.title = 'Flashcards – Economie voor vmbo';
    const stof = slug.startsWith('examen-') && EXAMENSTOF.delen.find((d) => d.slug === slug.slice(7));
    const cat = BG_CATS.find((c) => c.slug === slug);
    const ken = (l) => l.filter((b) => stand[b.woord] > 0).length;
    if (!stof && !cat && !eigen && !form && slug !== 'alles') {
      const keus = (s, naam, l) => `<a class="qz-thema${s === 'alles' ? ' qz-alles' : ''}" href="#/flashcards/${s}"><b>${esc(naam)}</b><span>${l.length} kaartjes${ken(l) ? ` · je kent er ${ken(l)}` : ''}</span><i class="fc-ken" aria-hidden="true"><i style="width:${l.length ? (ken(l) / l.length) * 100 : 0}%"></i></i></a>`;
      app.innerHTML = `
        ${kruimel('Flashcards')}
        <section class="bg-kop quizkleur">
          <span class="label">Flashcards</span>
          <h1>Leer de begrippen met kaartjes</h1>
          <p>Lees het begrip en bedenk zelf wat het betekent. Draai daarna het kaartje om. Wist je het niet? Dan komt het kaartje in dezelfde ronde terug.</p>
          ${GT_UITLEG}
          ${deelKnop('flashcards')}
          <div class="qz-themas">
            ${fcMijn().length ? `<a class="qz-thema fc-mijn" href="#/flashcards/lijstje"><b>Mijn lijstje</b><span>${fcAantal(fcMijn().length)}</span></a>` : ''}
            ${BG_CATS.map((c) => keus(c.slug, c.naam, BG.filter((b) => fcCat(b) === c))).join('')}
            ${keus('alles', 'Alles door elkaar', BG)}
          </div>
          <p class="fc-verder">Ken je de kaartjes? <a href="#/begrippenquiz">Test jezelf met de begrippenquiz →</a></p>
        </section>`;
      deelPaneel();
      return;
    }
    const lijst = form || eigen || BG.filter((b) => stof ? stof.woorden.includes(b.woord) : cat ? fcCat(b) === cat : true);
    const naam = form ? 'Formules' : eigen ? 'Mijn lijstje' : stof ? stof.naam + ' · examen' : cat ? cat.naam : 'Alles door elkaar';
    const bewaar = () => { try { localStorage.setItem(form ? 'evv-formules' : 'evv-flashcards', JSON.stringify(stand)); } catch (e) { /* niet bewaard */ } };
    let rij, aantal, fout, weg, open;
    const start = () => {
      rij = husselen(lijst).sort((a, b) => (stand[a.woord] || 0) - (stand[b.woord] || 0)).slice(0, FC_N);
      aantal = rij.length; fout = new Set(); weg = new Set(); open = false; toon(); window.scrollTo(0, 0);
    };
    const antwoord = (wist) => {
      const b = rij.shift();
      if (!wist) { fout.add(b.woord); stand[b.woord] = 0; rij.push(b); }
      else if (!fout.has(b.woord)) stand[b.woord] = Math.min(3, (stand[b.woord] || 0) + 1);
      bewaar(); open = false; toon();
    };
    const toon = () => {
      if (!rij.length) { eind(); return; }
      const b = rij[0], klaar = aantal - rij.length;
      const woord = `<span class="fc-woord">${esc(b.woord)}</span>`;
      const uitleg = (v) => `<span class="fc-uitleg">${v ? verberg(b.uitleg, b.woord) : esc(b.uitleg)}</span>`;
      const vb = b.voorbeeld ? `<span class="fc-vb"><b>Voorbeeld:</b> ${esc(b.voorbeeld)}</span>` : '';
      const gt = b.gt ? '<span class="gt-label">gt</span>' : '';
      app.innerHTML = `
        ${begin || kruimel(['Flashcards', '#/flashcards'], naam)}
        <section class="qz fc${form ? ' rt' : ' spelblok'}">
          <div class="qz-top"><span class="label">${esc(naam)}</span><span class="qz-teller">${klaar} van ${aantal} klaar</span></div>
          <div class="qz-balk"><span style="width:${(klaar / aantal) * 100}%"></span></div>
          ${open
            ? `<div class="fc-kaart om" id="fc-kaart" tabindex="-1">${gt}${woord}${uitleg(false)}${vb}</div>
          <p class="fc-vraag">Wist je het?</p>
          <div class="knoppen fc-knoppen"><button type="button" class="knop licht" data-wist="0">Nog niet</button><button type="button" class="knop geel" data-wist="1">Ja, ik wist het</button></div>`
            : `<button type="button" class="fc-kaart" id="fc-kaart">${gt}${fcOm && !form ? uitleg(true) : woord}<span class="fc-tik">${form ? 'Welke formule hoort hierbij?' : fcOm ? 'Welk begrip is dit?' : 'Wat betekent dit?'} Draai het kaartje om</span></button>
          ${form ? '' : `<div class="knoppen fc-knoppen"><button type="button" class="hulp-knop" id="fc-om">${fcOm ? 'Begin met het begrip' : 'Begin met de uitleg'}</button></div>`}`}
        </section>`;
      const k = document.getElementById('fc-kaart');
      k.focus({ preventScroll: true });
      if (open) app.querySelectorAll('[data-wist]').forEach((x) => x.addEventListener('click', () => antwoord(x.dataset.wist === '1')));
      else {
        k.addEventListener('click', () => { open = true; toon(); });
        if (!form) document.getElementById('fc-om').addEventListener('click', () => { fcOm = !fcOm; toon(); });
      }
    };
    const eind = () => {
      const n = ken(lijst), moeilijk = lijst.filter((b) => fout.has(b.woord) && !weg.has(b.woord));
      const nieuw = form ? [] : moeilijk.filter((b) => !fcLijst.includes(b.woord));
      app.innerHTML = `
        ${begin || kruimel(['Flashcards', '#/flashcards'], naam)}
        <section class="qz qz-eind fc${form ? ' rt' : ' spelblok'}">
          <span class="label">${esc(naam)}</span>
          <h1>Ronde klaar!</h1>
          <p>${aantal - fout.size} van de ${aantal} wist je in één keer. Je kent nu ${n} van de ${lijst.length} ${form ? 'formules' : 'begrippen'}.</p>
          ${moeilijk.length ? `<p>Deze vond je nog lastig:</p><ul class="fc-lastig">${moeilijk.map((b) => `<li><b>${esc(b.woord)}</b>${nieuw.includes(b) ? `<button type="button" data-weg="${esc(b.woord)}" aria-label="${esc(b.woord)} weghalen">×</button>` : form ? '' : '<span>✓ Op je lijstje</span>'}</li>`).join('')}</ul>` : ''}
          <div class="knoppen">${nieuw.length ? '<button type="button" class="knop geel" id="fc-zet">Zet op mijn lijstje</button>' : ''}<button type="button" class="knop ${nieuw.length ? 'licht' : 'geel'}" id="fc-weer">Nog een ronde →</button>${form ? '<a class="knop licht" href="#/rekentrainer/welke-formule">Welke formule?</a>' : '<a class="knop licht" href="#/begrippenquiz">Doe de quiz</a>'}</div>
        </section>`;
      document.getElementById('fc-weer').addEventListener('click', start);
      if (nieuw.length) document.getElementById('fc-zet').addEventListener('click', () => { fcLijstZet([...fcLijst, ...nieuw.map((b) => b.woord)]); eind(); });
      app.querySelectorAll('[data-weg]').forEach((k) => k.addEventListener('click', () => { weg.add(k.dataset.weg); eind(); }));
    };
    start();
  }
  // Leg uit!: samen spelen. Eén leerling omschrijft begrippen zonder het woord te noemen, de rest raadt. Een beurt duurt 60 seconden.
  function legUit(slug) {
    document.title = 'Leg uit! – Economie voor vmbo';
    const DUUR = 60, themas = temas(), thema = themas.find((t) => bgSlug(t) === slug);
    if (!thema && slug !== 'alles') {
      const keus = (s, naam, n) => `<a class="qz-thema${s === 'alles' ? ' qz-alles' : ''}" href="#/leg-uit/${s}"><b>${esc(naam)}</b><span>${n} begrippen</span></a>`;
      app.innerHTML = `
        ${kruimel('Leg uit!')}
        <section class="bg-kop legkleur">
          <span class="label">Samen spelen</span>
          <h1>Leg uit!</h1>
          <p>Leg een begrip uit zonder het woord te noemen. Je groepje raadt. Hoeveel begrippen raden jullie in ${DUUR} seconden?</p>
          ${deelKnop('leg-uit')}
          <div class="qz-themas">
            ${themas.filter((t) => t !== 'Rekenen').map((t) => keus(bgSlug(t), t, BG_BRON.filter((b) => b.thema === t).length)).join('')}
            ${keus('alles', 'Alles door elkaar', BG_BRON.length)}
          </div>
        </section>`;
      deelPaneel();
      return;
    }
    const naam = thema || 'Alles door elkaar', hier = location.hash;
    const kop = kruimel(['Leg uit!', '#/leg-uit'], naam);
    // De stapel loopt door over de beurten heen; pas als alles geweest is, begint hij opnieuw.
    let stapel = [], geraden = 0, over = [], einde = 0, klok = 0;
    const klaarZetten = () => {
      app.innerHTML = `
        ${kop}
        <section class="qz fc legblok">
          <span class="label">${esc(naam)}</span>
          <h1>Wie legt uit?</h1>
          <p>Leg het begrip uit zonder het woord te noemen. Je groepje raadt. Je hebt ${DUUR} seconden.</p>
          <div class="knoppen"><button type="button" class="knop geel" id="lu-start">Start →</button></div>
        </section>`;
      document.getElementById('lu-start').addEventListener('click', start);
    };
    const start = () => {
      if (!stapel.length) stapel = husselen(BG_BRON.filter((b) => !thema || b.thema === thema));
      geraden = 0; over = []; einde = Date.now() + DUUR * 1000;
      app.innerHTML = `
        ${kop}
        <section class="qz fc">
          <div class="qz-top"><span class="label">${esc(naam)}</span><span class="qz-teller" id="lu-teller"></span></div>
          <div class="qz-balk"><span id="lu-balk"></span></div>
          <div class="fc-kaart" id="lu-kaart" aria-live="polite"></div>
          <div class="knoppen fc-knoppen"><button type="button" class="knop licht" id="lu-over">Overslaan</button><button type="button" class="knop geel" id="lu-goed">Geraden</button></div>
        </section>`;
      document.getElementById('lu-over').addEventListener('click', () => volgende(false));
      document.getElementById('lu-goed').addEventListener('click', () => volgende(true));
      toon(); tik(); window.scrollTo(0, 0);
      clearInterval(klok); klok = setInterval(tik, 200);
    };
    const tik = () => {
      if (location.hash !== hier || !document.getElementById('lu-teller')) { clearInterval(klok); return; }
      const nog = Math.max(0, Math.ceil((einde - Date.now()) / 1000));
      document.getElementById('lu-teller').textContent = `Nog ${nog} seconden · ${geraden} geraden`;
      document.getElementById('lu-balk').style.width = (nog / DUUR) * 100 + '%';
      if (!nog) { stapel.shift(); eind(); }
    };
    const toon = () => { const b = stapel[0]; document.getElementById('lu-kaart').innerHTML = `${b.gt ? '<span class="gt-label">gt</span>' : ''}<span class="fc-woord">${esc(b.woord)}</span>`; };
    const volgende = (goed) => {
      const b = stapel.shift();
      if (goed) geraden++; else over.push(b);
      if (stapel.length) { toon(); tik(); } else eind();
    };
    const eind = () => {
      clearInterval(klok);
      app.innerHTML = `
        ${kop}
        <section class="qz qz-eind fc legblok">
          <span class="label">${esc(naam)}</span>
          <h1>${geraden} geraden</h1>
          <p>Wie is er nu aan de beurt?</p>
          <div class="knoppen"><button type="button" class="knop geel" id="lu-weer">Volgende beurt →</button><a class="knop licht" href="#/leg-uit">Ander onderwerp</a></div>
        </section>
        ${over.length ? `<section class="bg-kop lu-over"><h2>Overgeslagen</h2><ul class="fc-lijst">${over.map((b) => `<li><div><b>${esc(b.woord)}</b>${b.gt ? ' <span class="gt-label">gt</span>' : ''}<p>${esc(b.uitleg)}</p>${b.voorbeeld ? `<p class="fc-vb">Voorbeeld: ${esc(b.voorbeeld)}</p>` : ''}</div></li>`).join('')}</ul></section>` : ''}`;
      document.getElementById('lu-weer').addEventListener('click', klaarZetten);
      window.scrollTo(0, 0);
    };
    klaarZetten();
  }
  const HULP_KNOP = '<button type="button" class="hulp-knop" id="hulp-knop" aria-expanded="false" aria-controls="hulp">Eerst uitleg?</button>';
  const HULP_VAK = '<div class="qz-uitleg hulp" id="hulp" aria-live="polite" hidden></div>';
  function hulpAan(maak, daarna) {
    const k = document.getElementById('hulp-knop'), vak = document.getElementById('hulp');
    k.addEventListener('click', () => {
      if (!vak.innerHTML) vak.innerHTML = maak();
      vak.hidden = !vak.hidden;
      k.textContent = vak.hidden ? 'Eerst uitleg?' : 'Verberg de uitleg';
      k.setAttribute('aria-expanded', String(!vak.hidden));
      if (!vak.hidden) vak.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      if (daarna) daarna();
    });
  }
  const hulpWeg = () => { ['hulp-knop', 'hulp'].forEach((id) => { document.getElementById(id).hidden = true; }); };
  // Som als meerkeuzevraag: eerst de veelgemaakte fouten als foute antwoorden, dan getallen in de buurt.
  function quizSom(id) {
    const s = REKENEN.ronde(id, 1, new Set(), 10, RT_OPBOUW)[Math.floor(Math.random() * 10)];
    const stap = s.a % 100 === 0 && s.a >= 200 ? 10 : s.a % 10 === 0 && s.a >= 50 ? 5 : s.a % 1 === 0 ? 1 : 0.1;
    const toonGetal = (a) => REKENEN.toonAntwoord({ ...s, a });
    const goed = toonGetal(s.a), fout = [];
    const rond = (x) => Math.round(Math.round(x / stap) * stap * 100) / 100;
    const buurt = husselen([1.1, 0.9, 1.2, 0.8, 0.5, 2]).map((f) => rond(s.a * f));
    for (const x of [...s.valkuil.map(([f]) => f), ...buurt, ...[1, 2, 3, 4].map((k) => rond(s.a + k * Math.max(stap, 1)))]) {
      const t = toonGetal(x);
      if (fout.length < 3 && x > 0 && t !== goed && !fout.includes(t)) fout.push(t);
    }
    return { groep: 'som', soort: 'Reken uit', tekst: esc(s.v), opties: husselen([goed, ...fout]), goed, hulp: () => somHulp(s), uitleg: `Het antwoord is <b>${esc(goed)}</b>. Zo reken je het uit: ${s.stappen.map(esc).join('; ')}.` };
  }
  // Eén ronde: een mix van de soorten. Vragen die nog niet geweest zijn gaan voor; daarna die van het langst geleden.
  function quizRonde(thema) {
    const voorraad = quizVoorraad(thema), woorden = new Set(), keys = new Set();
    const pak = (groep, n) => {
      const lijst = husselen(voorraad.filter((v) => v.groep === groep)).sort((a, b) => quizGehad.indexOf(a.key) - quizGehad.indexOf(b.key));
      const uit = [];
      for (const [nieuw, streng] of [[true, true], [true, false], [false, true], [false, false]]) for (const v of lijst) {
        if (uit.length >= n || keys.has(v.key) || (nieuw && quizGehad.includes(v.key)) || (streng && woorden.has(v.woord))) continue;
        uit.push(v); keys.add(v.key); woorden.add(v.woord);
      }
      return uit.map((v) => ({ ...v, ...v.maak() }));
    };
    const sommen = thema ? QUIZ_SOM[thema] || [] : RT_ALLES;
    const nSom = thema === 'Rekenen' ? 5 : sommen.length ? 2 : 0;
    const nBegrip = thema === 'Rekenen' ? 2 : 5;
    const uit = [...pak('begrip', nBegrip), ...pak('situatie', QUIZ_N - nSom - nBegrip)];
    // Te weinig situatievragen bij dit thema: vul aan met begripsvragen.
    uit.push(...pak('begrip', QUIZ_N - nSom - uit.length));
    const had = new Set();
    husselen([...sommen, ...sommen, ...sommen, ...sommen, ...sommen]).slice(0, nSom).forEach((id) => {
      let s, t = 0; do { s = quizSom(id); } while (had.has(s.tekst) && ++t < 20);
      had.add(s.tekst); uit.push(s);
    });
    return husselen(uit);
  }
  function quiz(slug) {
    document.title = 'Begrippenquiz – Economie voor vmbo';
    const lijst = temas();
    const thema = lijst.find((t) => bgSlug(t) === slug);
    if (!thema && slug !== 'alles') {
      app.innerHTML = `
        ${kruimel('Begrippenquiz')}
        <section class="bg-kop quizkleur">
          <span class="label">Begrippenquiz</span>
          <h1>Ken jij de begrippen?</h1>
          <p>Kies een thema en speel een ronde van 10 vragen: over begrippen, situaties en sommen. ${LEERLING ? 'Weet je het niet? Vraag dan eerst uitleg. Na elke vraag zie je of je het goed had. Daarna kun je een nieuwe ronde met nieuwe vragen spelen.' : 'Speel hem klassikaal op het digibord, of deel hem met leerlingen zodat ze op hun eigen telefoon, tablet of laptop oefenen. Elke ronde heeft nieuwe vragen.'}</p>
          ${GT_UITLEG}
          ${deelKnop('quiz')}
          <p class="fc-verder">Ken je de begrippen nog niet? <a href="#/flashcards">Leer ze eerst met flashcards →</a></p>
          ${(NIV === '2' ? [{ naam: 'Kies een thema', themas: lijst }] : BG_CATS).map((c) => `<h2 class="qz-cat">${esc(c.naam)}</h2><div class="qz-themas">
            ${c.themas.filter((t) => lijst.includes(t)).map((t) => { const n = quizVoorraad(t).length; return `<a class="qz-thema" href="#/begrippenquiz/${bgSlug(t)}"><b>${esc(t)}</b><span>${n} vragen${QUIZ_SOM[t] ? ' + nieuwe sommen' : ''}</span></a>`; }).join('')}</div>`).join('')}
          <div class="qz-themas qz-los">
            <a class="qz-thema qz-alles" href="#/begrippenquiz/alles"><b>Alles door elkaar</b><span>${quizVoorraad().length} vragen + nieuwe sommen</span></a>
          </div>
          ${!LEERLING && Object.keys(QUIZ_LU).length ? `<p class="qz-lu">Wil je zien wie wat al kent? Elk thema heeft ook een LessonUp-quiz: leerlingen antwoorden op hun eigen apparaat en jij ziet de resultaten. Kies: ${Object.keys(QUIZ_LU).map((t) => `<a href="${QUIZ_LU[t]}" target="_blank" rel="noopener">${esc(t)}</a>`).join(', ')}.</p>` : ''}
        </section>`;
      deelPaneel();
      return;
    }
    let vragen = [], ronde = 0, nr = 0, goed = 0, klaar = false, totGoed = 0, totVragen = 0, geteld = false, lastig = [];
    const naam = esc(thema || 'alles door elkaar');
    const start = () => { vragen = quizRonde(thema); ronde++; nr = 0; goed = 0; geteld = false; lastig = []; toon(); window.scrollTo(0, 0); };
    const toon = () => {
      if (nr >= vragen.length) {
        const pct = goed / vragen.length;
        if (!geteld) { totGoed += goed; totVragen += vragen.length; geteld = true; }
        // Begrippen die je fout had: op Mijn lijstje zetten, net als bij de flashcards.
        const nieuw = lastig.filter((w) => !fcLijst.includes(w));
        app.innerHTML = `
          ${kruimel(['Begrippenquiz', '#/begrippenquiz'], thema || 'Alles door elkaar')}
          <section class="qz qz-eind spelblok">
            <span class="label">Begrippenquiz · ${naam} · ronde ${ronde}</span>
            <h1>${goed} van de ${vragen.length} goed</h1>
            <p>${pct === 1 ? 'Alles goed, top!' : pct >= 0.7 ? 'Goed gedaan! In de volgende ronde krijg je nieuwe vragen.' : 'Nog even oefenen: kijk in de begrippenlijst of speel nog een ronde met nieuwe vragen.'}${ronde > 1 ? ` <b>In totaal: ${totGoed} van de ${totVragen} goed in ${ronde} rondes.</b>` : ''}</p>
            ${lastig.length ? `<p>Deze vond je nog lastig:</p><ul class="fc-lastig">${lastig.map((w) => `<li><div><b>${esc(w)}</b><small>${esc((BG.find((b) => b.woord === w) || {}).uitleg || '')}</small></div>${nieuw.includes(w) ? `<button type="button" data-weg="${esc(w)}" aria-label="${esc(w)} weghalen">×</button>` : '<span>✓ Op je lijstje</span>'}</li>`).join('')}</ul>` : ''}
            <div class="knoppen">
              ${nieuw.length ? '<button type="button" class="knop geel" id="qz-zet">Zet op mijn lijstje</button>' : ''}
              <button type="button" class="knop${nieuw.length ? ' licht' : ''}" id="qz-ronde">Ronde ${ronde + 1} →</button>
              <a class="knop licht" href="#/begrippenquiz">Ander thema</a>
              <a class="knop licht" href="#/begrippen">Naar de begrippenlijst</a>
            </div>
          </section>`;
        const k = document.getElementById('qz-ronde'); k.focus({ preventScroll: true });
        k.addEventListener('click', start);
        if (nieuw.length) document.getElementById('qz-zet').addEventListener('click', () => { fcLijstZet([...fcLijst, ...nieuw]); toon(); });
        app.querySelectorAll('[data-weg]').forEach((x) => x.addEventListener('click', () => { lastig = lastig.filter((w) => w !== x.dataset.weg); toon(); }));
        return;
      }
      const v = vragen[nr]; klaar = false;
      app.innerHTML = `
        ${kruimel(['Begrippenquiz', '#/begrippenquiz'], thema || 'Alles door elkaar')}
        <section class="qz spelblok">
          <div class="qz-top"><span class="label">Begrippenquiz · ${naam} · ronde ${ronde}</span><span class="qz-teller">Vraag ${nr + 1} van ${vragen.length} · ${goed} goed</span></div>
          ${nr === 0 && ronde === 1 ? deelKnop('quiz/' + slug) : ''}
          <div class="qz-balk"><span style="width:${(nr / vragen.length) * 100}%"></span></div>
          <p class="qz-soort">${v.soort}</p>
          <p class="qz-vraag">${v.tekst}</p>
          <div class="opties qz-opties">${v.opties.map((o, i) => `<button type="button" class="optie" data-i="${i}"><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>
          ${HULP_KNOP}${HULP_VAK}
          <div class="qz-uitleg" id="qz-uitleg" hidden></div>
        </section>`;
      app.querySelectorAll('.qz-opties .optie').forEach((k) => k.addEventListener('click', () => kies(+k.dataset.i)));
      hulpAan(() => quizHulp(v));
      deelPaneel();
    };
    const kies = (i) => {
      if (klaar || nr >= vragen.length) return; klaar = true;
      const v = vragen[nr]; const juist = v.opties.indexOf(v.goed);
      if (i === juist) goed++;
      else if (v.woord && !lastig.includes(v.woord)) lastig.push(v.woord);
      quizOnthoud(v.key); hulpWeg();
      app.querySelectorAll('.qz-opties .optie').forEach((k, j) => { k.disabled = true; if (j === juist) k.classList.add('goed'); else if (j === i) k.classList.add('fout'); });
      const u = document.getElementById('qz-uitleg');
      u.innerHTML = `<p><b>${i === juist ? 'Goed!' : 'Helaas.'}</b> ${v.uitleg}</p>${gtLabel(BG.find((b) => b.woord === v.woord))}<button type="button" class="knop" id="qz-volgende">${nr + 1 < vragen.length ? 'Volgende vraag →' : 'Bekijk je score →'}</button>`;
      u.hidden = false;
      const vk = document.getElementById('qz-volgende'); vk.focus({ preventScroll: true }); vk.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      vk.addEventListener('click', () => { nr++; toon(); window.scrollTo(0, 0); });
    };
    // Toetsen A t/m D (of 1 t/m 4) en Enter, handig op het digibord.
    const toets = (e) => {
      if (!location.hash.startsWith('#/begrippenquiz/')) { removeEventListener('keydown', toets); return; }
      const i = 'abcd'.indexOf(e.key.toLowerCase()) >= 0 ? 'abcd'.indexOf(e.key.toLowerCase()) : '1234'.indexOf(e.key);
      if (!klaar && i >= 0) kies(i);
    };
    if (window.__qzToets) removeEventListener('keydown', window.__qzToets);
    window.__qzToets = toets; addEventListener('keydown', toets);
    start();
  }

  // Link naar de app in de App Store. Leeg = de app staat er nog niet in en de kaart blijft weg.
  const APP_STORE = '';

  // Startpagina voor leerlingen (economievoorvmbo.nl/leerling).
  function leerlingHome() {
    document.title = 'Oefenen – Economie voor vmbo';
    const z = PZ.length ? pzNu() : null;
    const woorden = [
      ['#/begrippen', 'Begrippenlijst', `Een moeilijk woord? Zoek het op tussen ${BG.length} begrippen.`, 'Zoek een woord', 'var(--theorie)', '<path d="M24 12c-4-4-10-5-17-5v30c7 0 13 1 17 5 4-4 10-5 17-5V7c-7 0-13 1-17 5zM24 12v30"/>'],
      ['#/flashcards', 'Flashcards', 'Leer de begrippen met kaartjes. Wat je nog niet weet, komt terug.', 'Pak de kaartjes', 'var(--spel)', '<rect x="6" y="14" width="28" height="22" rx="4"/><path d="M14 14v-3a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3h-5M13 25h14"/>'],
      ['#/begrippenquiz', 'Begrippenquiz', `Ken jij de woorden? Kies uit ${temas().length} thema's en speel steeds nieuwe rondes.`, 'Start een quiz', 'var(--spel)', '<circle cx="24" cy="24" r="18"/><path d="M18.5 19a5.5 5.5 0 1 1 8 5c-1.8 1-2.5 2-2.5 4"/><path d="M24 33.5v.1"/>'],
    ];
    const rekenen = [
      ['#/rekentrainer/formules', 'Formules', `${FORMULE_RONDE.lijst((NIV || 'gt')).length} formules op een rij, met voorbeelden en kaartjes.`, 'Bekijk de formules', 'var(--rekenles)', '<path d="M33 9H15l11 15-11 15h18"/>'],
      ['#/rekentrainer/welke-formule', 'Welke formule?', 'Lees een situatie en kies de formule die erbij past.', 'Kies de formule', 'var(--rekenles)', '<path d="M17 33a13 13 0 1 1 14 0v4H17zM19 43h10M20 21h8M20 27h8"/>'],
      ['#/rekentrainer', 'Oefen per onderwerp', `Kies uit ${RT_ONDERWERPEN.length} onderwerpen. Steeds nieuwe sommen, met uitleg.`, 'Kies een onderwerp', 'var(--rekenles)', '<rect x="10" y="5" width="28" height="38" rx="5"/><path d="M16 13h16v5H16zM17 26v.1M24 26v.1M31 26v.1M17 34v.1M24 34v.1M31 34v.1"/>'],
      ['#/rekentrainer/alles', 'Oefen alles door elkaar', 'Sommen van alle onderwerpen. Goed voor je toets.', 'Ga rekenen', 'var(--rekenles)', '<path d="M6 14h8l20 20h8M36 28l6 6-6 6M6 34h8l6-6M28 20l6-6h8M36 8l6 6-6 6"/>'],
    ];
    const meer = [
      ['#/leertips', 'Leertips', 'Zeven tips om slim te leren voor je toets.', 'Bekijk de tips', 'var(--leertips)', '<path d="M17 33a13 13 0 1 1 14 0v4H17zM19 43h10M24 33v-8"/>'],
      ['#/leg-uit', 'Leg uit!', 'Samen spelen: leg een begrip uit zonder het woord te noemen. Je groepje raadt.', 'Speel samen', 'var(--werkvorm)', '<path d="M6 8h26v18H18l-7 6v-6H6zM37 16h5v18h-5v6l-7-6H20"/>'],
      ...(z ? [['#/puzzels', 'Puzzels', `${PZ.filter((x) => x.week <= PZ_GRENS).length + PZX.length} puzzels, ${PZX.length ? 'ook voor in de vakantie' : 'elke week een nieuwe'}.`, 'Kies een puzzel', 'var(--puzzel)', '<path d="M8 14h10a5 5 0 1 1 10 0h10v10a5 5 0 1 0 0 8v9H8z"/>']] : []),
    ];
    const apps = [
      ...(APP_STORE ? [[APP_STORE, 'economievoorvmbo', 'Oefen begrippen en rekenen op je iPhone of iPad, ook zonder internet.', 'Download in de App Store', 'var(--theorie)', '<rect x="13" y="5" width="22" height="38" rx="5"/><path d="M24 13v14M18 22l6 6 6-6M21 36h6"/>']] : []),
      ['mijn-kraam/', 'Mijn kraam', 'Hoeveel winst maak jij in 10 dagen met je eigen kraam?', 'Speel de game', 'var(--spel)', '<path d="M8 8h32l3 11H5zM16 8l-2 11M32 8l2 11M24 8v11M9 19v22h30V19M9 30h30"/>'],
      ...(NIV === '2' ? [
        ['trap-jij-erin/', 'Trap jij erin?', 'Eerlijk, een trucje of oplichting? Help Sam om geld over te houden.', 'Speel de game', 'var(--spel)', '<rect x="13" y="5" width="22" height="38" rx="5"/><path d="M24 14v12M24 33v.1"/>'],
        ['mijn-klassenfeest/', 'Mijn klassenfeest', 'Geef het leukste feest voor € 250.', 'Speel de game', 'var(--spel)', '<path d="M5 10c12 7 26 7 38 0M10 13l3 11 6-8M20 15l4 11 4-11M29 16l6 8 3-11M10 41h28"/>'],
      ] : [
        ['mijn-toekomst/', 'Mijn toekomst', 'Kies een droom en probeer die te halen voor je 26e.', 'Speel de game', 'var(--spel)', '<path d="M6 23L24 8l18 15M11 19v22h26V19M20 41V29h8v12"/>'],
        ['mijn-gemeente/', 'Mijn gemeente', 'Jij bent de baas van de gemeente. Maak je belofte waar in vier jaar.', 'Speel de game', 'var(--spel)', '<path d="M6 18L24 7l18 11zM11 18v19M20 18v19M28 18v19M37 18v19M6 41h36"/>'],
        ['mijn-webshop/', 'Mijn webshop', 'Koop slim in over de hele wereld en haal je doel.', 'Speel de game', 'var(--spel)', '<path d="M7 16l17-9 17 9v18l-17 9-17-9zM7 16l17 9 17-9M24 25v18"/>'],
        ['mijn-bank/', 'Mijn bank', 'Leen geld uit aan bedrijven en clubs. Houd jij genoeg achter de hand?', 'Speel de game', 'var(--spel)', '<rect x="7" y="8" width="34" height="30" rx="4"/><circle cx="24" cy="23" r="7"/><path d="M24 12v4M24 30v4M13 38v4M35 38v4"/>'],
        ['mijn-festival/', 'Mijn festival', 'Organiseer drie festivals. Maak winst en houd de buurt en het park tevreden.', 'Speel de game', 'var(--spel)', '<path d="M6 40V14h36v26zM6 14q0 13 8 18M42 14q0 13-8 18M24 40V28"/><circle cx="24" cy="24" r="4"/>'],
      ]),
    ];
    // Examentraining heeft een eigen kleur (zwart) en het afstudeerhoedje.
    const examen = [
      ['#/examenroute', 'Examenroute', 'Maak een korte starttoets en zie wat je nog moet oefenen.', erStand ? 'Verder met je route' : 'Start de toets', 'var(--examen)', '<circle cx="11" cy="37" r="5"/><circle cx="37" cy="11" r="5"/><path d="M16 37h14a7 7 0 0 0 0-14H18a6 6 0 0 1 0-12h14"/>'],
      ['#/oefenexamen', 'Oefenexamenvragen', 'Kies een examenonderwerp. Met uitleg bij elke vraag en een score.', 'Kies een onderwerp', 'var(--examen)', HOED],
      ['#/oude-examens', 'Oude examens maken', 'Zes echte examens van de afgelopen drie jaar, met het correctievoorschrift.', 'Kies een examen', 'var(--examen)', '<path d="M16 13V6h23v29h-7M9 13h23v29H9zM15 21h11M15 28h11M15 35h6"/>'],
      ['#/nakijkhulp', 'Nakijkhulp', 'Oud examen gemaakt? Vul je punten in en zie je cijfer en je zwakke onderwerpen.', 'Kies je examen', 'var(--examen)', '<path d="M11 7h26v34H11zM17 25l5 5 10-12"/>'],
      ['#/examenstof', 'Wat moet je kennen?', 'Alle examenstof in gewone taal. Vink af wat je al kunt.', 'Bekijk de examenstof', 'var(--examen)', '<path d="M11 7h26v34H11zM17 16l2 2 4-4M27 16h5M17 25l2 2 4-4M27 25h5M17 34l2 2 4-4M27 34h5"/>'],
      ['#/leertips/examen', 'Examentips', 'Negen tips, informatie over de examendag en echte oude examens.', 'Bekijk de examentips', 'var(--examen)', '<circle cx="24" cy="26" r="16"/><path d="M24 17v9l6 4M19 5h10"/>'],
    ];
    const kaart = ([href, naam, tekst, knop, kl, pad]) => `
        <a class="ll-kaart" href="${href}" style="--kleur:${kl}">
          <svg viewBox="0 0 48 48" aria-hidden="true">${pad}</svg>
          <h2>${naam}</h2>
          <p>${tekst}</p>
          <span class="ll-start">${knop} →</span>
        </a>`;
    const keuze = [['2', 'Klas 2', 'De basis van economie'], ['bk', 'Klas 3 en 4 bk', 'Basis en kader'], ['gt', 'Klas 3 en 4 gt', 'Gemengd en theoretisch (mavo)']];
    const groep = (titel, lijst, deel, soort = '') => `<section class="ll-groep ${soort}" id="deel-${deel}"><h2 class="ll-tussen">${titel}</h2><div class="ll-kaarten">${lijst.map(kaart).join('')}</div></section>`;
    const isApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    app.innerHTML = `
      <section class="ll-kop">
        <span class="label sectie-label">Voor leerlingen · economie</span>
        <h1>${NIV ? 'Wat wil je oefenen?' : 'In welke klas zit je?'}</h1>
        <div class="ll-niveaus${NIV ? ' klein' : ''}" role="group" aria-label="Kies je klas">
          ${keuze.map(([n, naam, uitleg]) => `<a class="ll-niveau" href="?leerling&amp;niveau=${n}${!NIV && location.hash.startsWith('#/start/') ? esc(location.hash) : '#/'}"${NIV === n ? ' aria-current="true"' : ''}><b>${NIV ? NIVEAUS[n] : naam}</b><span>${uitleg}</span></a>`).join('')}
        </div>
      </section>
      ${NIV ? `
      ${groep('Begrippen', woorden, 'begrippen')}
      ${groep('Rekenen', rekenen, 'rekenen')}
      ${groep(APP_STORE ? 'Apps en games' : 'Games', apps, 'games', 'll-games')}
      ${NIV === 'gt' ? `<section class="ll-examen" id="deel-examen">
        <div class="ll-examen-kop"><svg class="hoed" viewBox="0 0 48 48" aria-hidden="true">${HOED}</svg><div><h2>Examentraining</h2><p>Voor leerjaar 4, GL en TL.</p></div></div>
        <div class="ll-kaarten">${examen.map(kaart).join('')}</div>
      </section>` : ''}
      ${groep('Meer', meer, 'meer')}
      ${isApp || !window.ALLEEN_LEERLING ? '' : `<details class="ll-installeer"><summary>Zet deze pagina als app op je telefoon</summary>
        <p><b>iPhone of iPad:</b> open de pagina in Safari, tik op Deel en kies “Zet op beginscherm”.</p>
        <p><b>Android of Chromebook:</b> open het menu van Chrome (⋮) en kies “Installeren” of “Toevoegen aan startscherm”.</p>
      </details>`}` : ''}`;
  }

  // Alle formules per onderwerp, met kaartjes en sommen erbij (formules.js).
  function formules() {
    document.title = 'Formules – Economie voor vmbo';
    const alle = FORMULE_RONDE.lijst((NIV || 'gt'));
    app.innerHTML = `
      ${kruimel(['Rekentrainer', '#/rekentrainer'], 'Formules')}
      <section class="bg-kop rt-kop">
        <span class="label">Rekenen</span>
        <h1>Formules</h1>
        <div class="knoppen"><a class="knop" href="#/flashcards/formules">Oefen met kaartjes →</a> <a class="knop licht" href="#/rekentrainer/welke-formule">Welke formule? →</a></div>
        ${deelKnop('rekentrainer/formules')}
        ${RT_ONDERWERPEN.map((o) => [o, alle.filter((f) => f.o === o.id)]).filter(([, l]) => l.length).map(([o, l]) => `
        <h2 class="qz-cat">${esc(o.naam)}</h2>
        <ul class="fc-lijst">${l.map((f) => `<li><div><b>${esc(f.n)}</b>${f.voor === 'gt' ? ' <span class="gt-label">gt</span>' : ''}<p>${esc(f.f)}</p><p class="fc-vb">Voorbeeld: ${esc(f.v)}</p></div></li>`).join('')}</ul>
        <p class="fc-verder rt-maak"><a href="#/rekentrainer/${o.id}">Maak sommen over ${esc(o.naam.toLowerCase())} →</a></p>`).join('')}
      </section>`;
    deelPaneel();
  }

  // Welke formule?: een situatie lezen en de juiste formule kiezen (formules.js).
  function welkeFormule() {
    document.title = 'Welke formule? – Economie voor vmbo';
    let vragen, nr, goed, ronde = 0, klaar;
    const kop = kruimel(['Rekentrainer', '#/rekentrainer'], 'Welke formule?');
    const start = () => { vragen = FORMULE_RONDE.ronde(NIV || 'gt'); nr = 0; goed = 0; ronde++; toon(); window.scrollTo(0, 0); };
    const toon = () => {
      if (nr >= vragen.length) {
        app.innerHTML = `
          ${kop}
          <section class="qz qz-eind rt">
            <span class="label">Welke formule? · ronde ${ronde}</span>
            <h1>${goed} van de ${vragen.length} goed</h1>
            <p>${goed === vragen.length ? 'Alles goed, top!' : goed >= 7 ? 'Goed gedaan! In de volgende ronde krijg je andere situaties.' : 'Nog even oefenen. In de volgende ronde krijg je andere situaties.'}</p>
            <div class="knoppen">
              <button type="button" class="knop" id="qz-ronde">Ronde ${ronde + 1} →</button>
              <a class="knop licht" href="#/rekentrainer">Naar de rekentrainer</a>
            </div>
          </section>`;
        const k = document.getElementById('qz-ronde'); k.focus({ preventScroll: true }); k.addEventListener('click', start);
        return;
      }
      const v = vragen[nr]; klaar = false;
      app.innerHTML = `
        ${kop}
        <section class="qz rt">
          <div class="qz-top"><span class="label">Welke formule? · ronde ${ronde}</span><span class="qz-teller">Vraag ${nr + 1} van ${vragen.length} · ${goed} goed</span></div>
          ${nr === 0 && ronde === 1 ? deelKnop('rekentrainer/welke-formule') : ''}
          <div class="qz-balk"><span style="width:${(nr / vragen.length) * 100}%"></span></div>
          <p class="qz-soort">${esc(v.soort)}</p>
          <p class="qz-vraag">${esc(v.tekst)}</p>
          <div class="opties qz-opties">${v.opties.map((o, i) => `<button type="button" class="optie" data-i="${i}"><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>
          ${HULP_KNOP}${HULP_VAK}
          <div class="qz-uitleg" id="qz-uitleg" hidden></div>
        </section>`;
      app.querySelectorAll('.qz-opties .optie').forEach((k) => k.addEventListener('click', () => kies(+k.dataset.i)));
      hulpAan(() => `<p>${esc(v.hulp)}</p>`);
      deelPaneel();
    };
    const kies = (i) => {
      if (klaar || nr >= vragen.length) return; klaar = true;
      const v = vragen[nr], juist = v.opties.indexOf(v.goed);
      if (i === juist) goed++;
      hulpWeg();
      app.querySelectorAll('.qz-opties .optie').forEach((k, j) => { k.disabled = true; if (j === juist) k.classList.add('goed'); else if (j === i) k.classList.add('fout'); });
      const u = document.getElementById('qz-uitleg');
      u.innerHTML = `<p><b>${i === juist ? 'Goed!' : 'Helaas.'}</b> ${esc(v.uitleg)}</p>${gtLabel(v)}<button type="button" class="knop" id="qz-volgende">${nr + 1 < vragen.length ? 'Volgende vraag →' : 'Bekijk je score →'}</button>`;
      u.hidden = false;
      const vk = document.getElementById('qz-volgende'); vk.focus({ preventScroll: true }); vk.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      vk.addEventListener('click', () => { nr++; toon(); window.scrollTo(0, 0); });
    };
    // Toetsen A t/m D (of 1 t/m 4), net als bij de quiz.
    const toets = (e) => {
      if (location.hash !== '#/rekentrainer/welke-formule') { removeEventListener('keydown', toets); return; }
      const i = Math.max('abcd'.indexOf(e.key.toLowerCase()), '1234'.indexOf(e.key));
      if (!klaar && i >= 0) kies(i);
    };
    if (window.__qzToets) removeEventListener('keydown', window.__qzToets);
    window.__qzToets = toets; addEventListener('keydown', toets);
    start();
  }

  // Rekentrainer: sommen met steeds nieuwe getallen (rekentrainer.js).
  function rekentrainer(id) {
    if (id === 'welke-formule') return welkeFormule();
    if (id === 'formules') return formules();
    document.title = 'Rekentrainer – Economie voor vmbo';
    const ond = RT_ONDERWERPEN.find((o) => o.id === id);
    if (!ond && id !== 'alles') {
      app.innerHTML = `
        ${kruimel('Rekentrainer')}
        <section class="bg-kop rt-kop">
          <span class="label">Rekentrainer</span>
          <h1>Oefen je sommen</h1>
          <p>Kies een onderwerp en maak rondes van 10 sommen. Elke ronde krijg je nieuwe sommen, en je kunt steeds een niveau hoger. Weet je niet hoe het moet? Vraag dan eerst uitleg, met een voorbeeld. Fout? Dan krijg je een tip en mag je het nog een keer proberen.${LEERLING ? '' : ' De getallen zijn elke keer anders, dus leerlingen kunnen blijven oefenen.'}</p>
          ${deelKnop('rekentrainer')}${LEERLING ? '' : ' <a class="knop licht" href="#/werkblad">Liever op papier? Maak een rekenwerkblad →</a>'}
          <div class="qz-themas">
            <a class="qz-thema" href="#/rekentrainer/formules"><b>Formules</b><span>Alle formules met kaartjes</span></a>
            <a class="qz-thema" href="#/rekentrainer/welke-formule"><b>Welke formule?</b><span>Kies wat je moet uitrekenen</span></a>
            ${RT_ONDERWERPEN.map(rtTegel).join('')}
            <a class="qz-thema qz-alles" href="#/rekentrainer/alles"><b>Oefen alles door elkaar</b><span>Goed voor je toets</span></a>
          </div>
        </section>`;
      deelPaneel();
      return;
    }
    const naam = ond ? ond.naam : 'Alles door elkaar';
    const had = new Set();
    let sommen, nr, goed, niveau = 1, ronde = 0, totGoed = 0, totSommen = 0;
    // Per klas en onderwerp het niveau waarop je het laatst oefende, zodat je de volgende keer niet weer bij niveau 1 begint.
    const rnSleutel = `${NIV || 'gt'}|${id}`;
    const rnStand = () => { try { const s = JSON.parse(localStorage.getItem('evv-rekenniveau')); return s && typeof s === 'object' ? s : {}; } catch (e) { return {}; } };
    const start = (n) => { try { localStorage.setItem('evv-rekenniveau', JSON.stringify({ ...rnStand(), [rnSleutel]: n })); } catch (e) { /* niet bewaard */ } niveau = n; ronde++; nr = 0; goed = 0; sommen = REKENEN.ronde(ond ? id : RT_ALLES, niveau, had, 10, RT_OPBOUW); toon(); window.scrollTo(0, 0); };
    const toon = () => {
      if (nr >= sommen.length) {
        totGoed += goed; totSommen += sommen.length;
        // Genoeg goed: een niveau hoger is de eerste keuze. Anders eerst nog een ronde op dit niveau.
        const hoger = niveau < 3 ? niveau + 1 : 0, klaarVoor = hoger && goed >= 6;
        const knop = (n, eerste) => `<button type="button" class="knop${eerste ? '' : ' licht'}" data-niveau="${n}">${n > niveau ? `Niveau ${n}: ${RT_NIVEAUS[n - 1]} →` : n < niveau ? `Terug naar niveau ${n}` : 'Nog een ronde op dit niveau'}</button>`;
        app.innerHTML = `
          ${kruimel(['Rekentrainer', '#/rekentrainer'], naam)}
          <section class="qz qz-eind">
            <span class="label">Rekentrainer · ${esc(naam)} · ronde ${ronde} · niveau ${niveau}</span>
            <h1>${goed} van de ${sommen.length} in één keer goed</h1>
            <p>${goed === sommen.length ? 'Alles in één keer goed, top!' : goed >= 6 ? 'Goed gedaan!' : 'Blijf oefenen. Schrijf de stappen op papier mee, dan gaat het steeds beter.'} In de volgende ronde krijg je nieuwe sommen.${ronde > 1 ? ` <b>In totaal: ${totGoed} van de ${totSommen} goed in ${ronde} rondes.</b>` : ''}</p>
            <div class="knoppen">
              ${klaarVoor ? knop(hoger, true) + knop(niveau, false) : knop(niveau, true) + (hoger ? knop(hoger, false) : '')}${niveau > 1 && goed < 6 ? knop(niveau - 1, false) : ''}
              <a class="knop licht" href="#/rekentrainer">Ander onderwerp</a>
            </div>
          </section>`;
        app.querySelectorAll('[data-niveau]').forEach((k) => k.addEventListener('click', () => start(+k.dataset.niveau)));
        return;
      }
      const s = sommen[nr]; let pogingen = 0, klaar = false;
      const voor = s.e === '€' ? '€' : '', na = s.e === '%' ? '%' : s.e === '$' ? 'dollar' : '';
      app.innerHTML = `
        ${kruimel(['Rekentrainer', '#/rekentrainer'], naam)}
        <section class="qz rt">
          <div class="qz-top"><span class="label">${esc(ond ? naam : s.onderwerp)} · ronde ${ronde} · niveau ${niveau}</span><span class="qz-teller">Som ${nr + 1} van ${sommen.length} · ${goed} goed</span></div>
          ${nr === 0 && ronde === 1 ? deelKnop('rekentrainer/' + id) : ''}
          <div class="qz-balk"><span style="width:${(nr / sommen.length) * 100}%"></span></div>
          <p class="qz-vraag">${esc(s.v)}</p>
          <form class="rt-vorm" id="rt-vorm" novalidate>
            <label class="rt-veld">${voor ? `<span>${voor}</span>` : ''}<input id="rt-in" type="text" inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord${s.e ? ' in ' + ({ '€': 'euro', '%': 'procenten', $: 'dollar' })[s.e] : ''}" aria-describedby="rt-melding">${na ? `<span>${na}</span>` : ''}</label>
            <button type="submit" class="knop geel" id="rt-check">Controleer</button>
            ${HULP_KNOP}
          </form>
          ${HULP_VAK}
          <div id="rt-melding" aria-live="polite"></div>
        </section>`;
      deelPaneel();
      const veld = document.getElementById('rt-in'), melding = document.getElementById('rt-melding');
      veld.focus({ preventScroll: true });
      hulpAan(() => somHulp(s), () => veld.focus({ preventScroll: true }));
      const einde = (kop) => {
        klaar = true; veld.disabled = true; hulpWeg(); document.getElementById('rt-check').hidden = true;
        melding.innerHTML = `<div class="qz-uitleg"><p><b>${kop}</b> Het antwoord is <b>${esc(REKENEN.toonAntwoord(s))}</b>.</p><p class="rt-zo">Zo reken je het uit:</p><ol class="rt-stappen${s.stappen.length === 1 ? ' een' : ''}">${s.stappen.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><button type="button" class="knop" id="rt-volgende">${nr + 1 < sommen.length ? 'Volgende som →' : 'Bekijk je score →'}</button></div>`;
        const vk = document.getElementById('rt-volgende'); vk.focus({ preventScroll: true }); vk.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        vk.addEventListener('click', () => { nr++; toon(); window.scrollTo(0, 0); });
      };
      document.getElementById('rt-vorm').addEventListener('submit', (e) => {
        e.preventDefault(); if (klaar) return;
        const x = REKENEN.lees(veld.value);
        if (Number.isNaN(x)) { melding.innerHTML = '<p class="rt-tip">Typ een getal, bijvoorbeeld 12,50.</p>'; veld.focus(); return; }
        if (REKENEN.gelijk(x, s.a)) { if (pogingen === 0) goed++; einde(pogingen === 0 ? 'Goed!' : 'Ja, nu goed!'); return; }
        pogingen++;
        if (pogingen >= 2) { einde('Helaas.'); return; }
        const val = s.valkuil.find(([f]) => REKENEN.gelijk(x, f));
        melding.innerHTML = `<p class="rt-tip"><b>Nog niet goed.</b> ${esc(val ? val[1] : 'Tip: ' + s.hint)} Probeer het nog een keer.</p>`;
        veld.select();
      });
    };
    start([1, 2, 3].includes(rnStand()[rnSleutel]) ? rnStand()[rnSleutel] : 1);
  }

  // Leertips en examen: eigen woorden, met bronvermelding (leertips.js).
  function leertips(deel) {
    document.title = 'Leertips en examen – Economie voor vmbo';
    const uit = (href, tekst) => `<a href="${href}" target="_blank" rel="noopener">${tekst} ↗</a>`;
    const ME = 'https://www.mijneindexamen.nl/', BLAD = (j) => `https://www.examenblad.nl/${j}/vmbo-tl/vakken/maatschappijvakken/economie-vmbo-gl-tl`;
    const BRON = { me: uit(ME + 'vmbo-tl/economie/tip/', 'Mijn Eindexamen'), sy: uit('https://www.examenblad.nl/2027/vmbo-tl/documenten/syllabus-economie-vmbo-2027', 'syllabus economie vmbo 2027') };
    const tip = (t, i, bron) => `
          <li class="lt-tip"><span class="lt-nr">${i + 1}</span><div><h3>${esc(t.titel)}</h3><p>${esc(t.tekst)}</p>
            ${t.doe ? `<a class="lt-doe" href="${t.doe[0]}">${esc(t.doe[1])} →</a>` : ''}${bron ? `<span class="lt-bron">Bron: ${bron}</span>` : ''}</div></li>`;
    const komt = vandaagISO() <= '2027-05-18';
    app.innerHTML = `
      ${kruimel('Leertips')}
      <section class="ll-kop tipkleur">
        <span class="label sectie-label">Leertips en examen</span>
        <h1>Zo leer je slim</h1>
        <p>Zeven tips die echt helpen, en de belangrijkste informatie over het examen economie.</p>
        <div class="knoppen lt-spring"><button type="button" class="knop licht" data-naar="lt-leren">Slim leren</button><button type="button" class="knop licht" data-naar="lt-examen">Examen economie</button>${deelKnop('leertips')}</div>
      </section>
      <section id="lt-leren" class="tipkleur">
        <h2>Slim leren</h2>
        <ol class="lt-lijst">${LEERTIPS.leren.map((t, i) => tip(t, i, uit(`https://leer.tips/kennisbank/leren/${t.bron}.html`, 'Leer.tips van Vernieuwenderwijs'))).join('')}</ol>
        <p class="lt-meer">Meer tips vind je op ${uit('https://leer.tips/leren.html', 'Leer.tips')}, de website van Vernieuwenderwijs over leren.</p>
      </section>
      <section id="lt-examen" class="examenkleur">
        <h2>${hoedje} Het examen economie</h2>
        <div class="lt-feiten">
          <div><h3>Wanneer?</h3><p>${komt ? 'GL en TL: <b>dinsdag 18 mei 2027</b>, van 13.30 tot 15.30 uur.' : 'Kijk op het officiële rooster voor de datum van jouw examen.'}</p><p>Doe je basis of kader? Je school vertelt wanneer jouw examen is.</p><span class="lt-bron">Bron: ${uit(ME, 'Mijn Eindexamen')}</span></div>
          <div><h3>Wat neem je mee?</h3><p>Een gewone rekenmachine met een volle batterij. Je telefoon en je smartwatch mogen niet.</p><span class="lt-bron">Bron: ${BRON.me}</span></div>
          <div class="lt-breed"><h3>Waar gaat het over?</h3><p>Onder elk onderwerp staat hoe het in het examenprogramma heet.</p><ul class="lt-stof">${LEERTIPS.stof.map(([n, ex, code, wie]) => `<li><b>${esc(n)}</b><span>${esc(ex)} (${esc(code)})${wie ? ' · ' + esc(wie) : ''}</span></li>`).join('')}</ul><p>Doe je basis of kader? Dan zit de overheid alleen in het schoolexamen. V/3 is alleen voor GL en TL.</p><a class="lt-doe" href="#/examenstof">Bekijk precies wat je moet kennen →</a><span class="lt-bron">Bron: ${BRON.sy}</span></div>
        </div>
        <h3 class="lt-tussen">Negen tips voor het examen economie</h3>
        <ol class="lt-lijst">${LEERTIPS.examen.map((t, i) => tip(t, i, BRON[t.bron])).join('')}</ol>
        <div class="lt-oefen">
          <h3>Oefen met echte examens</h3>
          <p>Maak een oud examen in twee uur, zonder hulp. Kijk het daarna na met het correctievoorschrift: daarin staat waar je punten voor krijgt. Vul je punten in bij de <a class="lt-wit" href="#/nakijkhulp">nakijkhulp</a>, dan zie je je cijfer. Deze examens zijn voor GL en TL. Doe je basis of kader, kies dan daar je eigen niveau.</p>
          <p>Liever eerst rustig beginnen? <a class="lt-wit" href="#/oefenexamen">Maak de oefenexamenvragen per onderwerp →</a><br>Daar krijg je na elke vraag uitleg.</p>
          <div class="knoppen">${[2026, 2025, 2024].map((j) => `<a class="knop" href="${BLAD(j)}" target="_blank" rel="noopener">Examen ${j} ↗</a>`).join('')}</div>
          <span class="lt-bron">De examens staan op Examenblad.nl, de officiële website van het College voor Toetsen en Examens.</span>
        </div>
        <p class="lt-meer">Je eigen rooster, de regels en wanneer je geslaagd bent: kijk op ${uit(ME, 'Mijn Eindexamen')}. Die site is van de overheid en speciaal voor leerlingen gemaakt.</p>
      </section>`;
    app.querySelectorAll('[data-naar]').forEach((k) => k.addEventListener('click', () => document.getElementById(k.dataset.naar).scrollIntoView({ behavior: 'smooth' })));
    deelPaneel();
    if (deel === 'examen') setTimeout(() => document.getElementById('lt-examen').scrollIntoView(), 60);
  }

  const HOED = '<path d="M24 11 4 20l20 9 20-9zM13 25v9c6 5 16 5 22 0v-9M43 21v12"/>';
  const hoedje = `<svg class="hoed" viewBox="0 0 48 48" aria-hidden="true">${HOED}</svg>`;

  // Examenstof: de syllabus in leerlingentaal, om af te vinken (examenstof.js).
  function examenstof(open) {
    document.title = 'Wat moet je kennen voor het examen? – Economie voor vmbo';
    const SLEUTEL = 'evv-examenstof-' + EXAMENSTOF.jaar;
    let af = {};
    try { af = JSON.parse(localStorage.getItem(SLEUTEL)) || {}; } catch (e) { /* zonder opslag werkt het ook */ }
    const D = EXAMENSTOF.delen.map((d) => { let n = 0; const b = d.blokken.map((x) => ({ naam: x.naam, punten: x.punten.map((p) => [`${d.slug}-${++n}`, p]) })); return { ...d, b, ids: [...b.flatMap((x) => x.punten.map(([id]) => id)), ...d.reken.map(([n]) => `${d.slug}-f-${n}`), ...d.woorden.map((w) => `${d.slug}-w-${w}`)] }; });
    const vink = (id, tekst) => `<li><label><input type="checkbox" data-id="${esc(id)}"${af[id] ? ' checked' : ''}><span>${tekst}</span></label></li>`;
    const klaar = (d) => d.ids.filter((id) => af[id]).length;
    const alle = D.reduce((s, d) => s + d.ids.length, 0);
    const bron = `<a href="${EXAMENSTOF.bron}" target="_blank" rel="noopener">syllabus economie vmbo ${EXAMENSTOF.jaar} ↗</a>`;
    app.innerHTML = `
      ${kruimel('Wat moet je kennen')}
      <section class="ll-kop examenkleur">
        ${hoedje}
        <span class="label sectie-label">Examentraining · GL en TL</span>
        <h1>Wat moet je kennen?</h1>
        <p>Dit is alle stof voor het centraal examen economie, in gewone taal. Klik een onderwerp open en vink af wat je al kunt. Zo zie je wat je nog moet leren.</p>
        <div class="es-totaal"><div class="ox-balk"><span id="es-balk"></span></div><p id="es-tel" aria-live="polite"></p></div>
        <div class="knoppen lt-spring">${deelKnop('examenstof')}</div>
      </section>
      <section class="es examenkleur">
        ${D.map((d) => `
        <details class="es-deel" id="es-${d.slug}"${d.slug === open ? ' open' : ''}>
          <summary><span class="es-titel"><b>${esc(d.naam)}</b><span>${esc(d.kort)}</span></span><span class="es-stand" data-deel="${d.slug}"></span></summary>
          <div class="es-in">
            <p class="es-ik">Ik kan …</p>
            ${d.b.map((x) => `<h3>${esc(x.naam)}</h3><ul>${x.punten.map(([id, p]) => `<li><label><input type="checkbox" data-id="${id}"${af[id] ? ' checked' : ''}><span>${esc(p)}</span></label></li>`).join('')}</ul>`).join('')}
            <p class="es-ik es-ken">Ik ken …</p>
            <div class="es-reken"><h3>Formules</h3><ul>${d.reken.map(([n, f]) => vink(`${d.slug}-f-${n}`, `<b>${esc(n)}</b><br>${esc(f)}`)).join('')}</ul></div>
            <h3>Begrippen</h3>
            <ul>${d.woorden.map((w) => vink(`${d.slug}-w-${w}`, `<b>${esc(w)}</b><br>${esc((BEGRIPPEN.find((b) => b.woord === w) || { uitleg: '' }).uitleg)}`)).join('')}</ul>
            <p class="es-oefen"><a href="#/flashcards/examen-${d.slug}">Leer deze woorden met flashcards →</a></p>
            <h3>Oefenen</h3>
            <p class="es-oefen">${d.oefen.map(([h, n]) => `<a href="${h}">${esc(n)} →</a>`).join('')}</p>
            <p class="lt-bron">In de syllabus: onderdeel ${esc(d.code)}</p>
          </div>
        </details>`).join('')}
      </section>
      <section class="es-bron">
        <p><b>Bron:</b> de ${bron} van het College voor Toetsen en Examens, op Examenblad.nl. Dat is de officiële lijst met examenstof. Wij hebben hem korter en makkelijker opgeschreven. Twijfel je? Dan geldt de officiële tekst.</p>
        <p>Deze pagina gaat over het centraal examen van ${EXAMENSTOF.jaar} voor GL en TL. Voor basis en kader is de stof anders: vraag je docent of kijk in de syllabus. Wat je voor je schoolexamen moet leren, staat in het PTA van je school.</p>
      </section>`;
    const tel = () => {
      const n = D.reduce((s, d) => s + klaar(d), 0);
      document.getElementById('es-balk').style.width = (n / alle) * 100 + '%';
      document.getElementById('es-tel').textContent = n === alle ? `Alle ${alle} afgevinkt. Je bent er klaar voor!` : `${n} van de ${alle} afgevinkt`;
      D.forEach((d) => { const k = app.querySelector(`[data-deel="${d.slug}"]`); k.textContent = `${klaar(d)} / ${d.ids.length}`; k.classList.toggle('vol', klaar(d) === d.ids.length); });
    };
    tel();
    app.querySelectorAll('.es input').forEach((c) => c.addEventListener('change', () => {
      if (c.checked) af[c.dataset.id] = 1; else delete af[c.dataset.id];
      try { localStorage.setItem(SLEUTEL, JSON.stringify(af)); } catch (e) { /* niet bewaard */ }
      tel();
    }));
    // Onthoud het open onderwerp in het adres, zodat de terugknop na een begrip weer goed uitkomt.
    app.querySelectorAll('.es-deel').forEach((d) => d.addEventListener('toggle', () => {
      if (d.open) history.replaceState(null, '', '#/examenstof/' + d.id.slice(3));
    }));
    deelPaneel();
    if (open) setTimeout(() => document.getElementById('es-' + open)?.scrollIntoView(), 60);
  }

  // Oefenexamen: eigen vragen in examenstijl, feedback per vraag en een score per onderwerp (oefenexamen.js).
  // deel = leeg (keuzepagina), de slug van een onderwerp of 'alles'.
  function oefenexamen(deel) {
    document.title = 'Oefenexamenvragen – Economie voor vmbo';
    const X = OEFENEXAMEN;
    const vanDeel = (d) => X.onderwerpen.flatMap((o, i) => d === 'alles' || d === o.stof ? (d === 'alles' ? o.casussen.slice(0, 2) : o.casussen).flatMap((c) => c.vragen.map((q) => ({ ...q, o, c, oi: i }))) : []);
    const sleutel = (d) => 'evv-oefenexamen-' + d;
    const pt = (n) => `${n} ${n === 1 ? 'punt' : 'punten'}`;
    // Alleen de behaalde punten worden bewaard, op het eigen apparaat. Antwoorden nergens.
    const bewaar = () => { try { localStorage.setItem(sleutel(deel), JSON.stringify(score)); } catch (e) { /* zonder opslag werkt het ook */ } };
    const haal = (d, vr) => {
      try {
        const s = JSON.parse(localStorage.getItem(sleutel(d)) || '[]');
        return Array.isArray(s) && s.length <= vr.length && s.every((p, i) => Number.isInteger(p) && p >= 0 && p <= vr[i].punten) ? s : [];
      } catch (e) { return []; }
    };
    const vragen = vanDeel(deel);
    if (!vragen.length) { keuze(); return; }
    const totaal = vragen.reduce((s, q) => s + q.punten, 0);
    let score = haal(deel, vragen);

    function keuze() {
      const knop = (d, naam, tekst) => {
        const v = vanDeel(d), s = haal(d, v), m = v.reduce((a, q) => a + q.punten, 0);
        const stand = !s.length ? 'Start →' : s.length < v.length ? `Verder bij vraag ${s.length + 1} →` : `Score: ${s.reduce((a, b) => a + b, 0)} van de ${m} →`;
        return `<a class="ox-keus${d === 'alles' ? ' alles' : ''}" href="#/oefenexamen/${d}"><b>${esc(naam)}</b><span>${tekst || `${v.length} vragen · ${m} punten · ongeveer ${Math.round(m * 0.35) * 5} minuten`}</span><span class="ox-stand">${stand}</span></a>`;
      };
      const al = vanDeel('alles');
      app.innerHTML = `
        ${kruimel('Oefenexamenvragen')}
        <section class="bg-kop examenkleur">
          ${hoedje}
          <span class="label">Examentraining · GL en TL</span>
          <h1>Oefenexamenvragen</h1>
          <p>Kies een examenonderwerp. Na elke vraag zie je het goede antwoord met uitleg, en aan het eind je score.</p>
          <div class="ox-keuzes">
            ${X.onderwerpen.map((o) => knop(o.stof, o.naam)).join('')}
            ${knop('alles', 'Een heel oefenexamen', `${al.length} vragen · ${al.reduce((a, q) => a + q.punten, 0)} punten · ongeveer 2 uur, net als het echte examen`)}
          </div>
          <ul class="ox-uitleg">
            <li>Leg pen, papier en een rekenmachine klaar.</li>
            <li>Bij een "leg uit"-vraag kijk je zelf je antwoord na met het antwoordmodel. Wees eerlijk, dan leer je het meest.</li>
            <li>Je kunt stoppen en later verdergaan op hetzelfde apparaat.</li>
          </ul>
          <div class="knoppen ox-start">${deelKnop('oefenexamen')}</div>
          <p class="lt-bron">Dit zijn geen officiële examenvragen. Ze zijn voor deze site gemaakt en de namen en cijfers zijn verzonnen. Oude echte examens vind je via <a href="#/leertips/examen">Examentips</a>.</p>
        </section>`;
      deelPaneel();
    }

    const toon = () => {
      window.scrollTo(0, 0);
      const nr = score.length;
      if (nr >= vragen.length) { eind(); return; }
      const q = vragen[nr]; let klaar = false;
      const voor = q.e === '€' ? '€' : '', na = q.e === '%' ? '%' : q.e === '$' ? 'dollar' : '';
      const invoer = q.soort === 'mc'
        ? `<div class="opties qz-opties ox-opties">${q.opties.map((o, i) => `<button type="button" class="optie" data-i="${i}"><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`
        : `<form id="ox-vorm" novalidate>${q.soort === 'getal'
          ? `<p class="qz-soort">Schrijf je berekening op papier en vul je antwoord in.</p><div class="rt-vorm"><label class="rt-veld">${voor ? `<span>${voor}</span>` : ''}<input id="ox-in" type="text" inputmode="decimal" autocomplete="off" aria-label="Jouw antwoord${q.e ? ' in ' + ({ '€': 'euro', '%': 'procenten', $: 'dollar' })[q.e] : ''}">${na ? `<span>${na}</span>` : ''}</label>`
          : `<textarea id="ox-in" rows="4" aria-label="Jouw antwoord" placeholder="Typ hier je antwoord"></textarea><div class="rt-vorm">`}
          <button type="submit" class="knop geel">Kijk na</button><button type="button" class="knop licht ox-weet" id="ox-weet">Ik weet het niet</button></div></form><div id="ox-melding" aria-live="polite"></div>`;
      app.innerHTML = `
        ${kruimel(['Oefenexamenvragen', '#/oefenexamen'], deel === 'alles' ? 'Alle onderwerpen' : q.o.naam)}
        <section class="qz ox examenkleur">
          <div class="qz-top"><span class="label">${esc(q.o.naam)}</span><span class="qz-teller">Vraag ${nr + 1} van ${vragen.length}</span></div>
          <div class="qz-balk"><span style="width:${(nr / vragen.length) * 100}%"></span></div>
          <div class="ox-bron"><h2>${esc(q.c.verhaal)}</h2>${q.c.bron}</div>
          <p class="qz-vraag">${esc(q.v)} <span class="ox-pt">(${pt(q.punten)})</span></p>
          ${invoer}
          <div class="qz-uitleg" id="ox-uitleg" hidden></div>
        </section>`;
      const uitleg = document.getElementById('ox-uitleg');
      // Laat de feedback zien; punten = vast aantal, of null als de leerling zelf punten aankruist.
      const feedback = (html, punten) => {
        klaar = true;
        uitleg.innerHTML = `${html}<p class="ox-punten" aria-live="polite"></p><button type="button" class="knop" id="ox-volgende">${nr + 1 < vragen.length ? 'Volgende vraag →' : 'Bekijk je score →'}</button><p class="lt-bron">In de syllabus: onderdeel ${esc(q.term)}</p>`;
        uitleg.hidden = false;
        const tel = () => punten ?? [...uitleg.querySelectorAll('.ox-model input:checked')].reduce((s, c) => s + +c.value, 0);
        const zet = () => { uitleg.querySelector('.ox-punten').innerHTML = `Je krijgt <b>${tel()} van de ${pt(q.punten)}</b>.`; };
        uitleg.querySelectorAll('.ox-model input').forEach((c) => c.addEventListener('change', zet)); zet();
        const vk = document.getElementById('ox-volgende');
        vk.addEventListener('click', () => { if (score.length !== nr) return; score.push(tel()); bewaar(); toon(); });
        uitleg.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      const model = (slotVast) => `<ul class="ox-model">${q.model.map(([m, p], i) => `<li><label><input type="checkbox" value="${p}"${slotVast && i === q.model.length - 1 ? ' disabled' : ''}><span>${esc(m)} <b>(${pt(p)})</b></span></label></li>`).join('')}</ul>`;
      const lijst = () => `<ul class="ox-stap">${q.model.map(([m, p]) => `<li>${esc(m)} <b>(${pt(p)})</b></li>`).join('')}</ul>`;

      if (q.soort === 'mc') {
        app.querySelectorAll('.ox-opties .optie').forEach((k) => k.addEventListener('click', () => {
          if (klaar) return;
          const i = +k.dataset.i, goed = i === q.goed;
          app.querySelectorAll('.ox-opties .optie').forEach((b, j) => { b.disabled = true; if (j === q.goed) b.classList.add('goed'); else if (j === i) b.classList.add('fout'); });
          feedback(goed ? `<p><b>Goed!</b> ${esc(q.uitleg[i])}</p>` : `<p><b>Helaas.</b> ${esc(q.uitleg[i])}</p><p>Het goede antwoord is <b>${'ABCD'[q.goed]}</b>. ${esc(q.uitleg[q.goed])}</p>`, goed ? q.punten : 0);
        }));
        return;
      }
      const veld = document.getElementById('ox-in'), melding = document.getElementById('ox-melding');
      const dicht = () => { veld.disabled = true; melding.innerHTML = ''; document.querySelectorAll('#ox-vorm button').forEach((b) => { b.hidden = true; }); };
      const antwoord = () => esc(REKENEN.toonAntwoord({ a: q.goed, e: q.e }));
      document.getElementById('ox-weet').addEventListener('click', () => {
        if (klaar) return; dicht();
        feedback(`<p><b>Geen probleem.</b> ${q.soort === 'getal' ? `Het antwoord is <b>${antwoord()}</b>. Zo reken je het uit:` : 'Dit had je kunnen opschrijven:'}</p>${lijst()}`, 0);
      });
      document.getElementById('ox-vorm').addEventListener('submit', (e) => {
        e.preventDefault(); if (klaar) return;
        if (q.soort === 'open') {
          if (veld.value.trim().length < 3) { melding.innerHTML = '<p class="rt-tip">Typ eerst je antwoord. Daarna zie je het antwoordmodel.</p>'; veld.focus(); return; }
          dicht();
          feedback(`<p><b>Kijk je antwoord na.</b> Kruis aan wat in jouw antwoord staat. Andere woorden zijn ook goed, als je hetzelfde bedoelt.</p>${model(false)}`, null);
          return;
        }
        const x = REKENEN.lees(veld.value);
        if (Number.isNaN(x)) { melding.innerHTML = '<p class="rt-tip">Typ een getal, bijvoorbeeld 12,50.</p>'; veld.focus(); return; }
        dicht();
        if (REKENEN.gelijk(x, q.goed)) { feedback(`<p><b>Goed!</b> Het antwoord is <b>${antwoord()}</b>.</p>${lijst()}<p class="ox-let">Op het echte examen krijg je de punten alleen als je berekening erbij staat.</p>`, q.punten); return; }
        const val = q.valkuil.find(([f]) => REKENEN.gelijk(x, f));
        const kop = `<p><b>Niet goed.</b> ${val ? esc(val[1]) + ' ' : ''}Het antwoord is <b>${antwoord()}</b>.</p>`;
        // Bekende fout of een vraag van 1 punt: de punten staan vast. Anders kruist de leerling de goede tussenstappen aan.
        if (val || q.punten === 1) feedback(kop + lijst(), val ? val[2] : 0);
        else feedback(`${kop}<p>Kijk naar je berekening. Welke stap had je wel goed?</p>${model(true)}`, null);
      });
      veld.focus({ preventScroll: true });
    };

    const eind = () => {
      const som = score.reduce((a, b) => a + b, 0), pct = Math.round((som / totaal) * 100);
      const per = X.onderwerpen.map((o, i) => [o, i]).filter(([o]) => deel === 'alles' || o.stof === deel).map(([o, i]) => {
        const v = vragen.map((q, k) => [q, score[k]]).filter(([q]) => q.oi === i);
        const s = v.reduce((a, [, p]) => a + p, 0), m = v.reduce((a, [q]) => a + q.punten, 0);
        return { o, s, m, p: Math.round((s / m) * 100) };
      });
      const zwak = [...per].sort((a, b) => (b.m - b.s) - (a.m - a.s) || a.p - b.p)[0];
      const oordeel = (p) => p >= 80 ? 'Dit gaat goed' : p >= 55 ? 'Bijna, nog even oefenen' : 'Hier kun je veel winnen';
      app.innerHTML = `
        ${kruimel(['Oefenexamenvragen', '#/oefenexamen'], 'Jouw score')}
        <section class="qz qz-eind ox-eind examenkleur">
          ${hoedje}
          <span class="label">${deel === 'alles' ? 'Alle onderwerpen' : esc(per[0].o.naam)} · jouw score</span>
          <h1>${som} van de ${totaal} punten</h1>
          <p>${pct === 100 ? 'Alles goed, heel knap!' : pct >= 80 ? 'Sterk gedaan!' : pct >= 55 ? 'Je bent op de goede weg.' : 'Nu weet je wat je nog kunt oefenen.'}${pct < 100 && deel === 'alles' ? ` Begin met <b>${esc(zwak.o.naam.toLowerCase())}</b>: daar liggen nog de meeste punten.` : ''}</p>
          <div class="ox-per">${per.map((x) => `
            <div class="ox-ond"><div class="ox-rij"><h2>${esc(x.o.naam)}</h2><b>${x.s} / ${x.m}</b></div>
              <div class="ox-balk"><span style="width:${x.p}%"></span></div>
              <p>${oordeel(x.p)}</p>
              ${x.p < 80 ? [['#/examenstof/' + x.o.stof, 'Wat moet je hiervoor kennen?'], ...x.o.advies].map(([h, n]) => `<a href="${h}">${esc(n)} →</a>`).join('') : ''}
            </div>`).join('')}</div>
          <p class="ox-klein">Dit is geen examencijfer. Bij het echte examen hangt je cijfer ook af van de N-term, en die staat pas na het examen vast.</p>
          <div class="knoppen"><a class="knop" href="#/oefenexamen">Kies een ander onderwerp</a><button type="button" class="knop licht" id="ox-opnieuw">Opnieuw maken</button></div>
        </section>`;
      document.getElementById('ox-opnieuw').addEventListener('click', () => { score = []; bewaar(); toon(); });
    };
    toon();
  }

  // Werkbladenmaker voor docenten: kies onderwerp, niveau en aantal sommen en print een werkblad met antwoordblad.
  // De sommen komen uit rekentrainer.js en hebben elke keer nieuwe getallen.
  const WB_NIVEAUS = [['makkelijk', 'Makkelijk', 1], ['gemengd', 'Gemengd', 0.5], ['lastig', 'Lastig', 0]];
  const wb = { ids: ['procenten'], niveau: 'gemengd', aantal: 10, ruimte: 'klein', stappen: true, titel: '' };
  function werkblad(id) {
    document.title = 'Rekenwerkbladen – Economie voor vmbo';
    if (REKENEN.ONDERWERPEN.some((o) => o.id === id)) wb.ids = [id];
    let sommen = [];
    const radio = (naam, lijst) => lijst.map(([w, t]) => `<label class="wb-keus"><input type="radio" name="${naam}" value="${w}"${String(wb[naam]) === String(w) ? ' checked' : ''}><span>${t}</span></label>`).join('');
    app.innerHTML = `
      ${kruimel(['Rekentrainer', '#/rekentrainer'], 'Rekenwerkbladen')}
      <section class="bg-kop rt-kop wb-kop">
        <span class="label">Voor docenten</span>
        <h1>Rekenwerkbladen</h1>
        <p>Kies welke sommen je klas moet oefenen en print een werkblad met antwoordblad. De getallen zijn elke keer anders. Zoek je een werkblad bij een les? Dat staat op de pagina van die les, bij Materiaal.</p>
        <form id="wb-vorm" class="wb-vorm">
          <fieldset><legend>Onderwerp <small>(meer dan één mag)</small></legend><div class="wb-rij">${REKENEN.ONDERWERPEN.map((o) => `<label class="wb-keus"><input type="checkbox" name="ond" value="${o.id}"${wb.ids.includes(o.id) ? ' checked' : ''}><span>${esc(o.naam)}</span></label>`).join('')}</div></fieldset>
          <fieldset><legend>Niveau</legend><div class="wb-rij">${radio('niveau', WB_NIVEAUS)}</div></fieldset>
          <fieldset><legend>Aantal sommen</legend><div class="wb-rij">${radio('aantal', [5, 8, 10, 15, 20].map((n) => [n, n]))}</div></fieldset>
          <fieldset><legend>Ruimte om te rekenen</legend><div class="wb-rij">${radio('ruimte', [['geen', 'Geen (in het schrift)'], ['klein', 'Klein'], ['groot', 'Groot']])}</div></fieldset>
          <fieldset><legend>Antwoordblad</legend><div class="wb-rij"><label class="wb-keus"><input type="checkbox" name="stappen"${wb.stappen ? ' checked' : ''}><span>Met berekeningen</span></label></div></fieldset>
          <label class="wb-titel">Titel <input type="text" name="titel" maxlength="60" value="${esc(wb.titel)}" placeholder="Vanzelf: het onderwerp"></label>
        </form>
        <div class="knoppen wb-knoppen">
          <button type="button" class="knop geel" id="wb-print">Print werkblad en antwoorden</button>
          <button type="button" class="knop licht" id="wb-print-los">Print alleen het werkblad</button>
          <button type="button" class="knop licht" id="wb-nieuw">Nieuwe getallen</button>
        </div>
        <p class="wb-let" id="wb-let" role="status"></p>
      </section>
      <div id="wb-bladen"></div>`;
    const vorm = document.getElementById('wb-vorm'), bladen = document.getElementById('wb-bladen'), let_ = document.getElementById('wb-let');
    const eenheid = (s) => s.e === '€' ? ['€', ''] : s.e === '%' ? ['', '%'] : s.e === '$' ? ['', 'dollar'] : ['', ''];
    const teken = () => {
      const namen = REKENEN.ONDERWERPEN.filter((o) => wb.ids.includes(o.id)).map((o) => o.naam);
      const titel = wb.titel.trim() || (namen.length > 2 ? 'Rekenen door elkaar' : namen.join(' + '));
      const voet = '<p class="wb-voet">economievoorvmbo.nl · werkbladenmaker</p>';
      bladen.innerHTML = `
        <section class="wb-blad" aria-label="Werkblad">
          <header><span class="label">Werkblad · economie</span><h2>${esc(titel)}</h2><p class="wb-naam">Naam: <i></i> Klas: <i class="kort"></i></p><p>Schrijf steeds je berekening op.${sommen.some((s) => s.a % 1) ? ' Rond geldbedragen af op twee cijfers achter de komma.' : ''}</p></header>
          <ol class="wb-sommen ${wb.ruimte}">${sommen.map((s) => { const [v, n] = eenheid(s); return `<li><p>${esc(s.v)}</p><p class="wb-ant">Antwoord: ${v} <i></i> ${n}</p></li>`; }).join('')}</ol>${voet}
        </section>
        <section class="wb-blad wb-antwoorden" aria-label="Antwoordblad">
          <header><span class="label">Antwoordblad · voor de docent</span><h2>${esc(titel)}</h2></header>
          <ol class="wb-lijst">${sommen.map((s) => `<li><b>${esc(REKENEN.toonAntwoord(s))}</b>${wb.stappen ? `<span>${s.stappen.map(esc).join('<br>')}</span>` : ''}</li>`).join('')}</ol>${voet}
        </section>`;
    };
    const maak = () => {
      let_.textContent = wb.ids.length ? '' : 'Kies minstens één onderwerp.';
      document.querySelectorAll('.wb-knoppen button').forEach((k) => { k.disabled = !wb.ids.length; });
      if (!wb.ids.length) { bladen.innerHTML = ''; return; }
      const deel = WB_NIVEAUS.find(([w]) => w === wb.niveau)[2];
      sommen = REKENEN.sommen(wb.ids, wb.aantal, Math.round(wb.aantal * deel));
      teken();
    };
    vorm.addEventListener('submit', (e) => e.preventDefault());
    vorm.addEventListener('input', (e) => {
      const f = new FormData(vorm), n = e.target.name;
      wb.ids = f.getAll('ond'); wb.niveau = f.get('niveau'); wb.aantal = +f.get('aantal'); wb.ruimte = f.get('ruimte'); wb.stappen = f.has('stappen'); wb.titel = f.get('titel');
      // Alleen nieuwe sommen als de keuze van de sommen verandert; opmaak en titel laten de sommen staan.
      if (['ond', 'niveau', 'aantal'].includes(n)) maak(); else if (sommen.length) teken();
    });
    document.getElementById('wb-nieuw').addEventListener('click', maak);
    const print = (los) => { document.body.classList.toggle('wb-los', los); tel('werkblad ' + wb.ids.join('+'), true); window.print(); document.body.classList.remove('wb-los'); };
    document.getElementById('wb-print').addEventListener('click', () => print(false));
    document.getElementById('wb-print-los').addEventListener('click', () => print(true));
    maak();
  }

  // Reactie van een collega bij een les: een mail met de les al ingevuld. Bewust geen formulier (AVG).
  const reactieBlok = (i) => `
      <section class="reactie">
        <h2>Heb je deze les gegeven?</h2>
        <p>Mail me hoe het ging. Jouw tip maakt de les beter.</p>
        <p class="re-link"><a id="re-mail" href="mailto:info@onderwijsontwikkelaar.nl?subject=${encodeURIComponent('Feedback: ' + i.titel)}&body=${encodeURIComponent('Ik heb deze les gebruikt: ' + i.titel + '\r\n\r\nHoe ging het?\r\n\r\nMijn tip:\r\n\r\n')}">Feedback ↗</a></p>
      </section>`;

  // Examenroute voor leerlingen (GL en TL): starttoets, uitslag per onderdeel en een route met de juiste oefenstof.
  // Alles staat alleen op het eigen apparaat. deel = leeg (route), 'start' (starttoets) of 'toets-<onderdeel>' (tussentoets).
  const ER_DATUM = '2027-05-18', ER_SLEUTEL = 'evv-examenroute-2027', ER_SOMMEN = ['procenten', 'verandering', 'winst', 'sparen-lenen', 'indexcijfers'];
  const ER_DELEN = EXAMENSTOF.delen.filter((d) => d.slug !== 'vaardigheden');
  const erNaam = (slug) => slug === 'rekenen' ? 'Rekenen' : ER_DELEN.find((d) => d.slug === slug).naam;
  const erOnderwerp = (id) => REKENEN.ONDERWERPEN.find((o) => o.id === id);
  const erHaal = () => { try { const s = JSON.parse(localStorage.getItem(ER_SLEUTEL)); if (s && s.delen && s.klaar && Array.isArray(s.fout)) return s; } catch (e) { /* geen opslag */ } return null; };
  let erStand = erHaal();
  const erBewaar = () => { try { localStorage.setItem(ER_SLEUTEL, JSON.stringify(erStand)); } catch (e) { /* zonder opslag werkt het ook */ } };
  // Kennisvragen bij een onderdeel: situatievragen en 'welk begrip hoort hierbij', elk begrip één keer.
  const erKennis = (d, n) => {
    const uit = [], had = new Set();
    const lijst = husselen(quizVoorraad().filter((v) => d.woorden.includes(v.woord) && (v.groep === 'situatie' || v.key.startsWith('u|'))));
    for (const groep of ['situatie', 'begrip', 'situatie']) for (const v of lijst) {
      if (uit.length >= (groep === 'situatie' && !uit.some((x) => x.groep === 'begrip') ? Math.ceil(n * 0.67) : n) || had.has(v.woord)) continue;
      had.add(v.woord); uit.push({ ...v, ...v.maak(), deel: d.slug });
    }
    return uit;
  };
  const erSom = (id) => ({ ...quizSom(id), deel: 'rekenen', ond: id });
  const erVragen = (soort) => {
    if (soort === 'start') return [...husselen(ER_DELEN.flatMap((d) => erKennis(d, 3))), ...ER_SOMMEN.map(erSom)];
    if (soort === 'rekenen') { const f = erStand.fout.length ? erStand.fout : ER_SOMMEN; return [0, 1, 2, 3, 4].map((k) => erSom(f[k % f.length])); }
    return erKennis(ER_DELEN.find((d) => d.slug === soort), 5);
  };
  const erOordeel = (slug) => { const [g, t] = erStand.delen[slug]; const p = g / t; return p >= 0.8 ? 'goed' : p >= 0.6 ? 'bijna' : 'oefen'; };
  const ER_TEKST = { goed: 'Zit goed', bijna: 'Bijna', oefen: 'Nog oefenen' };
  const erStappen = (slug) => {
    if (slug === 'rekenen') return [...(erStand.fout.length ? erStand.fout : ER_SOMMEN).map((id) => ['#/rekentrainer/' + id, `Oefen met ${erOnderwerp(id).naam.toLowerCase()}`])];
    const d = ER_DELEN.find((x) => x.slug === slug), rang = (h) => h.startsWith('#/begrippenquiz') ? 1 : h.startsWith('#/rekentrainer') ? 2 : 3;
    return [['#/examenstof/' + slug, 'Lees wat je moet kennen'], ...[...d.oefen].sort((a, b) => rang(a[0]) - rang(b[0])).map(([h, n]) => [h, h.startsWith('#/oefenexamen') ? 'Maak de oefenexamenvragen' : n])];
  };
  function examenroute(deel) {
    document.title = 'Examenroute – Economie voor vmbo';
    const toets = deel === 'start' ? 'start' : deel.startsWith('toets-') ? deel.slice(6) : '';
    if (toets === 'start' || (erStand && toets && erStand.delen[toets])) { erToets(toets); return; }
    const dagen = Math.ceil((new Date(ER_DATUM + 'T12:00:00') - new Date(vandaagISO() + 'T12:00:00')) / 864e5), weken = Math.floor(dagen / 7);
    const nog = dagen > 13 ? `Nog <b>${weken} weken</b> tot het examen op dinsdag 18 mei.` : dagen > 0 ? `Nog <b>${dagen} ${dagen === 1 ? 'dag' : 'dagen'}</b> tot het examen op dinsdag 18 mei.` : '';
    const kop = (h1, p) => `
      ${kruimel('Examenroute')}
      <section class="ll-kop examenkleur">
        ${hoedje}
        <span class="label sectie-label">Examentraining · GL en TL</span>
        <h1>${h1}</h1>
        <p>${p}</p>${nog ? `<p class="er-nog">${nog}</p>` : ''}`;
    if (!erStand) {
      app.innerHTML = `${kop('Jouw examenroute', 'Maak eerst een korte starttoets. Daarna zie je wat al goed gaat en wat je nog moet oefenen, met de juiste oefeningen erbij.')}
        <ul class="ox-uitleg er-uitleg"><li>20 vragen, ongeveer 10 minuten. Houd je rekenmachine klaar.</li><li>Weet je iets niet? Kies dan "Weet ik niet". Gokken maakt je route minder goed.</li><li>Je uitslag blijft op dit apparaat staan. Niemand anders kan hem zien.</li></ul>
        <div class="knoppen"><a class="knop" href="#/examenroute/start">Start de toets →</a>${deelKnop('examenroute')}</div>
      </section>`;
      deelPaneel();
      return;
    }
    const alle = Object.keys(erStand.delen), open = alle.filter((s) => erOordeel(s) !== 'goed').sort((a, b) => erStand.delen[a][0] / erStand.delen[a][1] - erStand.delen[b][0] / erStand.delen[b][1]), goed = alle.filter((s) => erOordeel(s) === 'goed');
    const key = (slug, h) => slug + '|' + h;
    const namen = (l) => l.map((s) => erNaam(s).toLowerCase()).join(l.length > 2 ? ', ' : ' en ');
    const samen = !open.length ? 'Alles zit goed. Houd het bij met oude examens.' : `${goed.length ? `Dit zit goed: <b>${namen(goed)}</b>.` : 'Je weet nu waar je kunt beginnen.'} Begin met <b>${erNaam(open[0]).toLowerCase()}</b>${open[0] === 'rekenen' && erStand.fout.length ? `, vooral ${erStand.fout.map((id) => erOnderwerp(id).naam.toLowerCase()).join(', ')}` : ''}.`;
    const eerst = open.flatMap((s) => erStappen(s).filter(([h]) => !erStand.klaar[key(s, h)]).map((x) => [s, ...x]))[0];
    const blok = (s, nr) => { const o = erOordeel(s), [g, t] = erStand.delen[s], st = erStappen(s); return `
        <section class="er-deel ${o}" id="er-${s}">
          <header><h2>${nr ? nr + '. ' : ''}${esc(erNaam(s))}</h2><span class="er-stand">${ER_TEKST[o]} · ${g} van de ${t}</span></header>
          ${o === 'goed' ? '' : `<ul>${st.map(([h, n]) => `<li><label><input type="checkbox" data-key="${esc(key(s, h))}"${erStand.klaar[key(s, h)] ? ' checked' : ''}><span class="vh">Klaar: ${esc(n)}</span></label><a href="${h}">${esc(n)} →</a></li>`).join('')}</ul>`}
          <a class="knop${o === 'goed' ? ' licht' : ''}" href="#/examenroute/toets-${s}">${o === 'goed' ? 'Test het nog een keer' : 'Klaar? Doe de tussentoets'} →</a>
        </section>`; };
    app.innerHTML = `${kop('Jouw examenroute', samen)}
        <div class="knoppen">${eerst ? `<a class="knop" href="${eerst[1]}">Nu doen: ${esc(eerst[2])} →</a>` : open.length ? `<a class="knop" href="#/examenroute/toets-${open[0]}">Nu doen: tussentoets ${esc(erNaam(open[0]).toLowerCase())} →</a>` : '<a class="knop" href="#/leertips/examen">Oefen met echte examens →</a>'}</div>
      </section>
      ${open.length ? `<div class="er-lijst">${open.map((s, k) => blok(s, k + 1)).join('')}</div>` : ''}
      ${goed.length ? `<h2 class="er-tussen">Dit zit al goed</h2><div class="er-lijst">${goed.map((s) => blok(s)).join('')}</div>` : ''}
      <p class="er-voet">Gemaakt op ${dagNL(erStand.datum)}. Een korte toets zegt niet alles: je docent weet het beste waar je staat. <button type="button" class="er-wis" id="er-wis">Opnieuw beginnen</button></p>`;
    app.querySelectorAll('.er-deel input').forEach((c) => c.addEventListener('change', () => { if (c.checked) erStand.klaar[c.dataset.key] = 1; else delete erStand.klaar[c.dataset.key]; erBewaar(); const y = scrollY, k = c.dataset.key; examenroute(''); window.scrollTo(0, y); app.querySelector(`[data-key="${k}"]`)?.focus({ preventScroll: true }); }));
    const wis = document.getElementById('er-wis');
    wis.addEventListener('click', () => {
      if (!wis.dataset.zeker) { wis.dataset.zeker = 1; wis.textContent = 'Zeker weten? Je route wordt gewist'; return; }
      erStand = null; try { localStorage.removeItem(ER_SLEUTEL); } catch (e) { /* niets bewaard */ }
      examenroute(''); window.scrollTo(0, 0);
    });
  }
  function erToets(soort) {
    const vragen = erVragen(soort), gegeven = [];
    const titel = soort === 'start' ? 'Starttoets' : 'Tussentoets · ' + erNaam(soort);
    const toon = () => {
      window.scrollTo(0, 0);
      const nr = gegeven.length, v = vragen[nr];
      if (!v) { eind(); return; }
      app.innerHTML = `
        ${kruimel(['Examenroute', '#/examenroute'], titel)}
        <section class="qz ox examenkleur">
          <div class="qz-top"><span class="label">${esc(titel)}</span><span class="qz-teller">Vraag ${nr + 1} van ${vragen.length}</span></div>
          <div class="qz-balk"><span style="width:${(nr / vragen.length) * 100}%"></span></div>
          <p class="qz-soort">${v.soort}</p>
          <p class="qz-vraag">${v.tekst}</p>
          <div class="opties qz-opties">${v.opties.map((o, i) => `<button type="button" class="optie" data-i="${i}"><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>
          <button type="button" class="knop licht er-weet" data-i="-1">Weet ik niet</button>
        </section>`;
      app.querySelectorAll('[data-i]').forEach((k) => k.addEventListener('click', () => { if (gegeven.length !== nr) return; gegeven.push(k.dataset.i === '-1' ? null : v.opties[+k.dataset.i]); toon(); }));
    };
    const eind = () => {
      const ok = vragen.map((v, i) => gegeven[i] === v.goed), som = ok.filter(Boolean).length;
      if (soort === 'start') erStand = { datum: vandaagISO(), delen: {}, fout: [], klaar: {} };
      (soort === 'start' ? [...ER_DELEN.map((d) => d.slug), 'rekenen'] : [soort]).forEach((s) => { const r = vragen.map((v, i) => [v, ok[i]]).filter(([v]) => v.deel === s); erStand.delen[s] = [r.filter(([, o]) => o).length, r.length]; });
      if (soort === 'start' || soort === 'rekenen') erStand.fout = [...new Set(vragen.filter((v, i) => v.ond && !ok[i]).map((v) => v.ond))];
      // Tussentoets nog niet goed: de stappen van dit onderdeel komen weer open te staan.
      if (soort !== 'start' && erOordeel(soort) !== 'goed') Object.keys(erStand.klaar).filter((k) => k.startsWith(soort + '|')).forEach((k) => delete erStand.klaar[k]);
      erBewaar();
      const fout = vragen.map((v, i) => [v, gegeven[i]]).filter((x, i) => !ok[i]);
      app.innerHTML = `
        ${kruimel(['Examenroute', '#/examenroute'], titel)}
        <section class="qz qz-eind ox-eind examenkleur">
          ${hoedje}
          <span class="label">${esc(titel)}</span>
          <h1>${som} van de ${vragen.length} goed</h1>
          <p>${soort === 'start' ? 'Je route is klaar.' : erOordeel(soort) === 'goed' ? 'Dit onderdeel zit nu goed!' : 'Nog niet helemaal. Oefen nog even en probeer het daarna weer.'}</p>
          <div class="knoppen"><a class="knop" href="#/examenroute">Bekijk je route →</a></div>
        </section>
        ${fout.length ? `<section class="er-fout"><h2>Deze vragen waren nog niet goed</h2>${fout.map(([v, g]) => `<details><summary>${v.tekst}</summary><p>${v.soort}</p><p>${g === null ? 'Jij koos: weet ik niet.' : `Jij koos: ${esc(g)}.`}</p><p>${v.uitleg}</p></details>`).join('')}</section>` : ''}`;
    };
    toon();
  }

  // Gedeeld door de nakijkhulp en de pagina met oude examens.
  const nkId = (x) => x.jaar + (x.tv === 2 ? '-2' : '');
  const nkTijdvak = (x) => x.tv === 2 ? 'Tweede tijdvak' : 'Eerste tijdvak';
  const nkUit = (href, tekst, kl) => `<a${kl ? ` class="${kl}"` : ''} href="${href}" target="_blank" rel="noopener">${tekst} ↗</a>`;
  const nkMap = (x) => `https://www.examenblad.nl/${x.jaar}/vmbo-tl/documenten/cse-${x.tv}/`;
  const nkStuk = (x, s) => `${nkMap(x)}gt-0233-a-${x.code}-${x.tv}-${s}`;
  const nkMax = (x) => x.vragen.reduce((a, [p]) => a + p, 0);

  // Oude examens: per examen de opgaven, de bijlage en het correctievoorschrift op Examenblad.nl.
  function oudeExamens() {
    document.title = 'Oude examens – Economie voor vmbo';
    app.innerHTML = `
      ${kruimel('Oude examens')}
      <section class="bg-kop examenkleur">
        ${hoedje}
        <span class="label">Examentraining · GL en TL</span>
        <h1>Oude examens maken</h1>
        <p>Maak een examen in twee uur, zonder hulp. Kijk het daarna na met het correctievoorschrift.</p>
        <div class="ox-keuzes">${NAKIJKHULP.map((x) => `<div class="ox-keus oe"><b>Examen ${x.jaar}</b><span>${nkTijdvak(x)} · ${x.vragen.length} vragen · ${nkMax(x)} punten</span>${[['o', 'Opgaven'], ['b', 'Bijlage'], ['c', 'Correctievoorschrift']].map(([s, n]) => nkUit(nkStuk(x, s), n)).join('')}<a href="#/nakijkhulp/${nkId(x)}">Punten invullen →</a></div>`).join('')}</div>
        <p class="lt-bron">De examens staan op Examenblad.nl, de officiële website van het College voor Toetsen en Examens.</p>
      </section>`;
  }

  // Nakijkhulp: de leerling vult per vraag van een echt examen de punten in en ziet het cijfer en de zwakke onderwerpen (nakijkhulp.js).
  // deel = leeg (kies je examen), een jaar (punten invullen) of jaar/uitslag. Tweede tijdvak: 2026-2. De punten blijven op het eigen apparaat.
  function nakijkhulp(deel) {
    document.title = 'Nakijkhulp – Economie voor vmbo';
    const [welk, stap] = deel.split('/');
    const ex = NAKIJKHULP.find((x) => nkId(x) === welk);
    const som = (l) => l.reduce((a, b) => a + b, 0);
    const sleutel = (x) => 'evv-nakijkhulp-' + nkId(x);
    const haal = (x) => {
      try {
        const p = JSON.parse(localStorage.getItem(sleutel(x)));
        if (Array.isArray(p) && p.length === x.vragen.length) return p.map((v, i) => Number.isInteger(v) && v >= 0 && v <= x.vragen[i][0] ? v : null);
      } catch (e) { /* zonder opslag werkt het ook */ }
      return nkStand[nkId(x)] || x.vragen.map(() => null);
    };
    const bewaar = (x, p) => { nkStand[nkId(x)] = p; try { localStorage.setItem(sleutel(x), JSON.stringify(p)); } catch (e) { /* niet bewaard */ } };
    const cijfer = (x, p) => { const c = nakijkCijfer(som(p), nkMax(x), x.n); return `${Math.floor(c / 10)},${c % 10}`; };

    if (!ex) {
      app.innerHTML = `
        ${kruimel('Nakijkhulp')}
        <section class="bg-kop examenkleur">
          ${hoedje}
          <span class="label">Examentraining · GL en TL</span>
          <h1>Nakijkhulp</h1>
          <p>Maak een oud examen en kijk het na. Vul hier je punten in. Je ziet dan je cijfer en wat je nog moet oefenen.</p>
          <div class="ox-keuzes">${NAKIJKHULP.map((x) => {
            const p = haal(x), n = p.filter((v) => v !== null).length;
            return `<a class="ox-keus" href="#/nakijkhulp/${nkId(x)}${n === p.length ? '/uitslag' : ''}"><b>Examen ${x.jaar}</b><span>${nkTijdvak(x)} · ${x.vragen.length} vragen · ${nkMax(x)} punten</span><span class="ox-stand">${n === p.length ? `Je cijfer: ${cijfer(x, p)}` : n ? 'Verder invullen' : 'Kies dit examen'} →</span></a>`;
          }).join('')}</div>
          <div class="knoppen ox-start">${deelKnop('nakijkhulp')}</div>
        </section>`;
      deelPaneel();
      return;
    }

    let p = haal(ex);
    if (stap === 'uitslag' && !p.includes(null)) {
      const per = EXAMENSTOF.delen.map((d) => {
        const v = ex.vragen.map(([m, slug, naam, reken], i) => ({ nr: i + 1, m, slug, naam, reken, s: p[i] })).filter((q) => q.slug === d.slug);
        const s = som(v.map((q) => q.s)), m = som(v.map((q) => q.m)), mis = v.filter((q) => q.s < q.m);
        const reken = [...new Set(mis.map((q) => q.reken).filter(Boolean))].map((id) => ['#/rekentrainer/' + id, 'Reken: ' + REKENEN.ONDERWERPEN.find((o) => o.id === id).naam.toLowerCase()]);
        return { naam: (LEERTIPS.stof.find(([, , code]) => code === d.code) || [d.naam])[0], s, m, mis, p: m ? Math.round((s / m) * 100) : 100, links: [['#/examenstof/' + d.slug, 'Wat moet je hiervoor kennen?'], ...reken, ...d.oefen.filter(([h]) => !h.startsWith('#/rekentrainer') || (d.slug === 'vaardigheden' && !reken.length))] };
      }).filter((x) => x.m).sort((a, b) => a.p - b.p || (b.m - b.s) - (a.m - a.s));
      const oordeel = (x) => x >= 80 ? 'Dit gaat goed' : x >= 55 ? 'Bijna, nog even oefenen' : 'Hier kun je veel winnen';
      app.innerHTML = `
        ${kruimel(['Nakijkhulp', '#/nakijkhulp'], 'Examen ' + ex.jaar)}
        <section class="qz qz-eind ox-eind examenkleur">
          ${hoedje}
          <span class="label">Examen ${ex.jaar} · ${nkTijdvak(ex).toLowerCase()}</span>
          <h1>Je cijfer: ${cijfer(ex, p)}</h1>
          <p>Je hebt ${som(p)} van de ${nkMax(ex)} punten.${per[0].p < 80 ? ` Begin met <b>${esc(per[0].naam.toLowerCase())}</b>.` : ''}</p>
          <div class="ox-per">${per.map((x) => `
            <div class="ox-ond"><div class="ox-rij"><h2>${esc(x.naam)}</h2><b>${x.s} / ${x.m}</b></div>
              <div class="ox-balk"><span style="width:${x.p}%"></span></div>
              <p>${oordeel(x.p)}</p>
              ${x.mis.length ? `<ul class="nk-mis">${x.mis.map((q) => `<li>Vraag ${q.nr} · ${esc(q.naam)}</li>`).join('')}</ul>` : ''}
              ${x.p < 80 ? x.links.map(([h, n]) => `<a href="${h}">${esc(n)} →</a>`).join('') : ''}
            </div>`).join('')}</div>
          <div class="knoppen"><a class="knop" href="#/nakijkhulp/${nkId(ex)}">Punten aanpassen</a><a class="knop licht" href="#/nakijkhulp">Ander examen</a></div>
          <p class="ox-klein nk-bron">Berekend met de ${nkUit(nkMap(ex) + 'economie-vmbo-gl-tl-omzettingstabel-normering', `officiële omzettingstabel van ${ex.jaar}, ${nkTijdvak(ex).toLowerCase()}`)}</p>
        </section>`;
      return;
    }

    app.innerHTML = `
      ${kruimel(['Nakijkhulp', '#/nakijkhulp'], 'Examen ' + ex.jaar)}
      <section class="ll-kop examenkleur">
        ${hoedje}
        <span class="label sectie-label">${nkTijdvak(ex)} · GL en TL</span>
        <h1>Examen ${ex.jaar}</h1>
        <div class="knoppen">${[['o', 'Opgaven'], ['b', 'Bijlage'], ['c', 'Correctievoorschrift']].map(([s, n]) => nkUit(nkStuk(ex, s), n, 'knop licht')).join('')}</div>
      </section>
      <form class="nk examenkleur" id="nk" novalidate>
        <h2>Hoeveel punten had je?</h2>
        <div class="nk-lijst">${ex.vragen.map(([m], i) => `
          <fieldset class="nk-vraag" data-i="${i}"><legend>Vraag ${i + 1}</legend><div>${Array.from({ length: m + 1 }, (_, k) => `<label><input type="radio" name="v${i}" value="${k}"${p[i] === k ? ' checked' : ''}><span>${k}</span></label>`).join('')}</div></fieldset>`).join('')}</div>
        <p class="nk-tel" id="nk-tel" aria-live="polite"></p>
        <div class="knoppen"><button type="submit" class="knop">Bekijk je cijfer →</button></div>
        <p class="er-voet"><button type="button" class="er-wis" id="nk-wis">Alles wissen</button></p>
      </form>`;
    const vorm = document.getElementById('nk'), telRegel = document.getElementById('nk-tel');
    const stand = () => { telRegel.textContent = `${p.filter((v) => v !== null).length} van de ${p.length} vragen ingevuld · ${som(p.map((v) => v || 0))} punten`; };
    stand();
    vorm.addEventListener('change', (e) => {
      const f = e.target.closest('.nk-vraag');
      p[+f.dataset.i] = +e.target.value; f.classList.remove('leeg'); bewaar(ex, p); stand();
    });
    vorm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!p.includes(null)) { location.hash = `#/nakijkhulp/${nkId(ex)}/uitslag`; return; }
      const leeg = p.map((v, i) => v === null ? i : -1).filter((i) => i >= 0);
      vorm.querySelectorAll('.nk-vraag').forEach((f) => f.classList.toggle('leeg', leeg.includes(+f.dataset.i)));
      telRegel.textContent = leeg.length === 1 ? `Vul vraag ${leeg[0] + 1} nog in.` : `Vul nog ${leeg.length} vragen in. Niets opgeschreven? Kies dan 0.`;
      const eerste = vorm.querySelector('.nk-vraag.leeg');
      eerste.scrollIntoView({ block: 'center' }); eerste.querySelector('input').focus({ preventScroll: true });
    });
    const wis = document.getElementById('nk-wis');
    wis.addEventListener('click', () => {
      if (!wis.dataset.zeker) { wis.dataset.zeker = 1; wis.textContent = 'Zeker weten? Al je punten worden gewist'; return; }
      delete nkStand[nkId(ex)]; try { localStorage.removeItem(sleutel(ex)); } catch (e) { /* niets bewaard */ }
      nakijkhulp(welk); window.scrollTo(0, 0);
    });
  }
  const nkStand = {}; // punten van dit bezoek, voor als de browser niets bewaart

  function over() {
    app.innerHTML = `
      ${kruimel('Over')}
      <section class="over">
        <img class="over-foto" src="img/fanja-hubers.jpg" width="400" height="400" alt="Portretfoto van Fanja Hubers">
        <span class="label">Over</span>
        <h1>Economie voor vmbo</h1>
        <p>Ik ben Fanja Hubers, docent economie op de mavo en ontwikkelaar van lesmateriaal. Op deze site deel ik mijn lesideeën voor economie op het vmbo.
        Bij veel ideeën maak ik een kant-en-klare LessonUp-les. Alle lessen vind je ook in mijn <a href="https://www.lessonup.com/nl/channel/economievoorvmbo" target="_blank" rel="noopener">LessonUp-kanaal</a>.</p>
        <p>Meer over mijn werk lees je op <a href="https://www.onderwijsontwikkelaar.nl">onderwijsontwikkelaar.nl</a>.</p>
      </section>
      ${bijdrage()}`;
  }

  // Wie vanuit de examenroute of de examenstof gaat oefenen, kan via het kruimelpad met één klik terug.
  // herkomst = stapel van pagina's waar je vandaan kwam; blijft in dit tabblad bewaard, ook na verversen.
  const TB_NAMEN = { 'oude-examens': 'Oude examens', nakijkhulp: 'Nakijkhulp', examenroute: 'Examenroute', examenstof: 'Wat moet je kennen' };
  let herkomst = [];
  try { herkomst = JSON.parse(sessionStorage.getItem('evv-herkomst')) || []; } catch (e) { /* geen opslag */ }
  const tbSoort = (hash) => hash.replace(/^#\/?/, '').split('/')[0];
  // Geeft de scrollplek terug als je terugkomt op een pagina uit de stapel.
  function volgHerkomst(van) {
    const nu = tbSoort(location.hash), oud = tbSoort(van);
    let y = null;
    const k = herkomst.findIndex((x) => tbSoort(x.hash) === nu);
    if (k >= 0) { y = herkomst[k].y; herkomst = herkomst.slice(0, k); }
    else if (!/^(begrippenquiz|flashcards|leg-uit|begrippen|rekentrainer|leertips|oefenexamen|examenstof|examenroute|nakijkhulp|oude-examens)$/.test(nu)) herkomst = [];
    else if (TB_NAMEN[oud] && oud !== nu) herkomst.push({ hash: oud === 'examenroute' ? '#/examenroute' : van, y: scrollY });
    try { sessionStorage.setItem('evv-herkomst', JSON.stringify(herkomst)); } catch (e) { /* niet bewaard */ }
    return y;
  }
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    document.title = TITEL;
    if (LEERLING) toonMenu(h);
    // Leerlingen: alleen de oefenpagina's, al het andere gaat naar hun startpagina.
    if (LEERLING && !/^(puzzels|puzzel|begrippenquiz|flashcards|leg-uit|begrippen|rekentrainer|leertips|oefenexamen|examenstof|examenroute|nakijkhulp|oude-examens)(\/|$)/.test(h)) leerlingHome();
    else if (h.startsWith('idee/')) detail(decodeURIComponent(h.slice(5)));
    else if (h === 'lesopening' || h.startsWith('lesopening/')) dagopening(h.slice(11));
    else if (h === 'dagopening' || h.startsWith('dagopening/')) dagopening(h.slice(11));
    else if (h === 'lessen') lessen();
    else if (h.startsWith('lessen/')) lessen(decodeURIComponent(h.slice(7)));
    else if (h === 'puzzels') puzzels();
    else if (h === 'puzzel' || h.startsWith('puzzel/')) puzzel(h.slice(7));
    else if (h === 'begrippenquiz' || h.startsWith('begrippenquiz/')) quiz(h.slice(14));
    else if (h === 'flashcards' || h.startsWith('flashcards/')) flashcards(h.slice(11));
    else if (h === 'leg-uit' || h.startsWith('leg-uit/')) legUit(h.slice(8));
    else if (h === 'begrippen' || h.startsWith('begrippen/')) { begrippen(h.slice(10)); if (h.length > 10) return; }
    else if (h === 'rekentrainer' || h.startsWith('rekentrainer/')) rekentrainer(h.slice(13));
    else if (h === 'leertips' || h.startsWith('leertips/')) leertips(h.slice(9));
    else if (h === 'oefenexamen' || h.startsWith('oefenexamen/')) oefenexamen(h.slice(12));
    else if (h === 'examenstof' || h.startsWith('examenstof/')) examenstof(h.slice(11));
    else if (h === 'eindtermen' || h.startsWith('eindtermen/')) eindtermen(h.slice(11));
    else if (h === 'werkblad' || h.startsWith('werkblad/')) werkblad(h.slice(9));
    else if (h === 'examenroute' || h.startsWith('examenroute/')) examenroute(h.slice(12));
    else if (h === 'nakijkhulp' || h.startsWith('nakijkhulp/')) nakijkhulp(h.slice(11));
    else if (h === 'oude-examens') oudeExamens();
    else if (h === 'over') over();
    else home();
    window.scrollTo(0, 0);
    if (LEERLING) naarDeel();
  }
  // Elke pagina apart tellen; de leerlingpagina's krijgen /leerling ervoor.
  const telPagina = () => tel((LEERLING ? '/leerling' : '') + '/' + location.hash.replace(/^#\/?/, ''));
  window.addEventListener('hashchange', (e) => {
    const y = volgHerkomst(new URL(e.oldURL).hash);
    route(); telPagina();
    if (y && tbSoort(location.hash) === 'examenroute') window.scrollTo(0, y);
  });
  if (!location.hash.replace(/^#\/?/, '')) herkomst = [];
  route();
  telPagina();
})();
