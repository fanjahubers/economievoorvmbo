// Puzzelmotor voor de Puzzel van de week: woordzoeker, kruiswoord en codepuzzel.
// De roosters worden hier gemaakt met een vaste "toevalsgenerator" per puzzel,
// zodat iedereen (en elke print) precies hetzelfde rooster krijgt.
window.PUZZEL = (function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Vaste toevalsgenerator op basis van een tekst.
  function rng(tekst) {
    let h = 1779033703 ^ tekst.length;
    for (let i = 0; i < tekst.length; i++) { h = Math.imul(h ^ tekst.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const kies = (r, arr) => arr[Math.floor(r() * arr.length)];
  const schud = (r, arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const schoon = (w) => String(w).toUpperCase().replace(/[^A-Z]/g, '');

  // ---------- Woordzoeker ----------
  // Richtingen: rechts, omlaag, schuin omlaag en schuin omhoog (geen achterstevoren: goed te doen op het vmbo).
  const RICHTINGEN = [[0, 1], [1, 0], [1, 1], [-1, 1]];
  const VUL = 'AAABCDEEEEEFGHIIJKLLMNNNOOOPRRSSTTTUVWZ';

  function maakWoordzoeker(p) {
    const woorden = p.woorden.map(schoon).sort((a, b) => b.length - a.length);
    const n = p.grootte || Math.max(12, woorden[0].length + 1);
    for (let poging = 0; poging < 200; poging++) {
      const r = rng(p.week + p.titel + poging);
      const g = Array.from({ length: n }, () => Array(n).fill(''));
      const plek = {};
      let gelukt = true;
      for (const w of woorden) {
        const opties = [];
        for (const [dr, dc] of RICHTINGEN) for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++) {
          const er = rr + dr * (w.length - 1), ec = cc + dc * (w.length - 1);
          if (er < 0 || er >= n || ec < 0 || ec >= n) continue;
          let ok = true, kruis = 0;
          for (let k = 0; k < w.length; k++) { const v = g[rr + dr * k][cc + dc * k]; if (v && v !== w[k]) { ok = false; break; } if (v) kruis++; }
          if (ok && kruis < 2) opties.push([rr, cc, dr, dc]);
        }
        if (!opties.length) { gelukt = false; break; }
        const [rr, cc, dr, dc] = kies(r, opties);
        for (let k = 0; k < w.length; k++) g[rr + dr * k][cc + dc * k] = w[k];
        plek[w] = { r: rr, c: cc, dr, dc };
      }
      if (!gelukt) continue;
      // Alle vier de richtingen moeten minstens één keer voorkomen, anders is het te makkelijk.
      const gebruikt = new Set(Object.values(plek).map((x) => x.dr + ',' + x.dc));
      if (gebruikt.size < Math.min(4, woorden.length)) continue;
      for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++) if (!g[rr][cc]) g[rr][cc] = kies(r, VUL);
      return { n, g, plek, woorden: p.woorden.map(schoon) };
    }
    throw new Error('Woordzoeker past niet: maak het rooster groter (grootte) of gebruik minder woorden.');
  }

  function toonWoordzoeker(doel, p) {
    const wz = maakWoordzoeker(p);
    const gevonden = new Set();
    doel.innerHTML = `
      <div class="pz-wz">
        <div class="pz-rooster wz-rooster" style="--n:${wz.n}">
          ${wz.g.map((rij, r) => rij.map((l, c) => `<span class="wz-cel" data-r="${r}" data-c="${c}">${l}</span>`).join('')).join('')}
        </div>
        <div class="pz-zijkant">
          <h2>Zoek deze woorden</h2>
          <ul class="wz-lijst">${wz.woorden.map((w) => `<li data-w="${w}">${w}</li>`).join('')}</ul>
          <p class="pz-tip pz-scherm">Klik op de eerste en de laatste letter van een woord, of sleep eroverheen.</p>
          <p class="pz-klaar" hidden>Alles gevonden! 🎉</p>
        </div>
      </div>`;
    const rooster = doel.querySelector('.wz-rooster');
    const cel = (r, c) => rooster.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    let start = null, sleept = false;
    const lijn = (a, b) => {
      const dr = Math.sign(b.r - a.r), dc = Math.sign(b.c - a.c);
      const lr = Math.abs(b.r - a.r), lc = Math.abs(b.c - a.c);
      if (!(lr === 0 || lc === 0 || lr === lc)) return null;
      const len = Math.max(lr, lc) + 1;
      return Array.from({ length: len }, (_, k) => ({ r: a.r + dr * k, c: a.c + dc * k }));
    };
    const wis = () => rooster.querySelectorAll('.kies').forEach((x) => x.classList.remove('kies'));
    const toon = (cellen) => { wis(); (cellen || []).forEach(({ r, c }) => cel(r, c).classList.add('kies')); };
    const pos = (e) => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.classList.contains('wz-cel') ? { r: +t.dataset.r, c: +t.dataset.c } : null; };
    function controleer(a, b) {
      const cellen = lijn(a, b); wis();
      if (!cellen || cellen.length < 2) return;
      const tekst = cellen.map(({ r, c }) => wz.g[r][c]).join('');
      const w = [tekst, [...tekst].reverse().join('')].find((t) => wz.woorden.includes(t) && !gevonden.has(t));
      if (!w) { cellen.forEach(({ r, c }) => { const x = cel(r, c); x.classList.add('fout'); setTimeout(() => x.classList.remove('fout'), 400); }); return; }
      gevonden.add(w);
      const kleur = `hsl(${(gevonden.size * 47) % 360} 80% 82%)`;
      cellen.forEach(({ r, c }) => { const x = cel(r, c); x.classList.add('gevonden'); x.style.setProperty('--wz-kleur', kleur); });
      doel.querySelector(`[data-w="${w}"]`).classList.add('weg');
      if (gevonden.size === wz.woorden.length) doel.querySelector('.pz-klaar').hidden = false;
    }
    rooster.addEventListener('pointerdown', (e) => {
      const p0 = pos(e); if (!p0) return;
      e.preventDefault();
      if (start && !sleept) { const a = start; start = null; controleer(a, p0); return; }
      start = p0; sleept = false; toon([p0]);
      rooster.setPointerCapture(e.pointerId);
    });
    rooster.addEventListener('pointermove', (e) => {
      if (!start || !rooster.hasPointerCapture(e.pointerId)) return;
      const p1 = pos(e); if (!p1) return;
      if (p1.r !== start.r || p1.c !== start.c) sleept = true;
      toon(lijn(start, p1) || [start]);
    });
    rooster.addEventListener('pointerup', (e) => {
      if (!start) return;
      const p1 = pos(e);
      if (sleept && p1) { const a = start; start = null; sleept = false; controleer(a, p1); }
      // Geen slepen: wacht op de tweede klik.
    });
    // Oplossing alvast tekenen als strepen over de woorden; zichtbaar pas met .toon-opl (knop of antwoordblad).
    rooster.insertAdjacentHTML('beforeend', `<svg class="wz-opl" viewBox="0 0 ${wz.n} ${wz.n}" aria-hidden="true">${Object.entries(wz.plek).map(([w, { r, c, dr, dc }]) =>
      `<line x1="${c + .5}" y1="${r + .5}" x2="${c + dc * (w.length - 1) + .5}" y2="${r + dr * (w.length - 1) + .5}"/>`).join('')}</svg>`);
  }

  // ---------- Kruiswoord ----------
  function maakKruiswoord(p) {
    const lijst = p.woorden.map((x) => ({ ...x, woord: schoon(x.woord) }));
    let beste = null;
    for (let poging = 0; poging < 300; poging++) {
      const r = rng(p.week + p.titel + poging);
      const volgorde = [lijst.slice().sort((a, b) => b.woord.length - a.woord.length)[0], ...schud(r, lijst.slice().sort((a, b) => b.woord.length - a.woord.length).slice(1))];
      const g = new Map(); // "r,c" → { l, h, v }
      const get = (rr, cc) => g.get(rr + ',' + cc);
      const geplaatst = [];
      const past = (w, rr, cc, hor) => {
        const dr = hor ? 0 : 1, dc = hor ? 1 : 0;
        if (get(rr - dr, cc - dc) || get(rr + dr * w.length, cc + dc * w.length)) return -1;
        let kruis = 0;
        for (let k = 0; k < w.length; k++) {
          const r2 = rr + dr * k, c2 = cc + dc * k, x = get(r2, c2);
          if (x) { if (x.l !== w[k] || (hor ? x.h : x.v)) return -1; kruis++; }
          else if (hor ? (get(r2 - 1, c2) || get(r2 + 1, c2)) : (get(r2, c2 - 1) || get(r2, c2 + 1))) return -1;
        }
        return kruis;
      };
      const zet = (item, rr, cc, hor) => {
        const w = item.woord;
        for (let k = 0; k < w.length; k++) {
          const key = (rr + (hor ? 0 : k)) + ',' + (cc + (hor ? k : 0));
          const x = g.get(key) || { l: w[k] };
          if (hor) x.h = true; else x.v = true;
          g.set(key, x);
        }
        geplaatst.push({ ...item, r: rr, c: cc, hor });
      };
      zet(volgorde[0], 0, 0, true);
      let mis = 0;
      for (const item of volgorde.slice(1)) {
        const w = item.woord, opties = [];
        for (const [key, x] of g) {
          const [r0, c0] = key.split(',').map(Number);
          for (let k = 0; k < w.length; k++) {
            if (w[k] !== x.l) continue;
            if (!x.h) { const s = past(w, r0, c0 - k, true); if (s > 0) opties.push([s, r0, c0 - k, true]); }
            if (!x.v) { const s = past(w, r0 - k, c0, false); if (s > 0) opties.push([s, r0 - k, c0, false]); }
          }
        }
        if (!opties.length) { mis++; continue; }
        const max = Math.max(...opties.map((o) => o[0]));
        const [, rr, cc, hor] = kies(r, opties.filter((o) => o[0] === max));
        zet(item, rr, cc, hor);
      }
      if (mis) continue;
      const rs = [...g.keys()].map((k) => +k.split(',')[0]), cs = [...g.keys()].map((k) => +k.split(',')[1]);
      const minR = Math.min(...rs), minC = Math.min(...cs);
      const h = Math.max(...rs) - minR + 1, b = Math.max(...cs) - minC + 1;
      // Liefst compact en niet te breed voor een A4 of digibord.
      const score = h * b + Math.max(0, b - 16) * 50 + Math.max(0, h - 16) * 50;
      if (!beste || score < beste.score) beste = { score, h, b, g, minR, minC, geplaatst };
    }
    if (!beste) throw new Error('Kruiswoord past niet: kies woorden met meer gemeenschappelijke letters.');
    const { h, b, g, minR, minC } = beste;
    const woorden = beste.geplaatst.map((x) => ({ ...x, r: x.r - minR, c: x.c - minC }));
    // Nummers in leesvolgorde.
    const starts = [...new Set(woorden.map((x) => x.r * 1000 + x.c))].sort((a, b2) => a - b2);
    woorden.forEach((x) => { x.nr = starts.indexOf(x.r * 1000 + x.c) + 1; });
    const rooster = Array.from({ length: h }, (_, r) => Array.from({ length: b }, (_, c) => { const x = g.get((r + minR) + ',' + (c + minC)); return x ? x.l : ''; }));
    return { h, b, rooster, woorden };
  }

  function toonKruiswoord(doel, p) {
    const kw = maakKruiswoord(p);
    const nrOp = {}; kw.woorden.forEach((x) => { nrOp[x.r + ',' + x.c] = x.nr; });
    const lijst = (hor) => kw.woorden.filter((x) => x.hor === hor).sort((a, b) => a.nr - b.nr)
      .map((x) => `<li><b>${x.nr}</b><span>${esc(x.omschrijving)} <span class="kw-len">(${x.woord.length})</span></span></li>`).join('');
    doel.innerHTML = `
      <div class="pz-kw">
        <div class="pz-rooster kw-rooster" style="--h:${kw.h};--b:${kw.b}">
          ${kw.rooster.map((rij, r) => rij.map((l, c) => l
            ? `<label class="kw-cel">${nrOp[r + ',' + c] ? `<span class="kw-nr">${nrOp[r + ',' + c]}</span>` : ''}<input maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" data-r="${r}" data-c="${c}" aria-label="Rij ${r + 1}, kolom ${c + 1}"><span class="kw-opl">${l}</span></label>`
            : '<span class="kw-leeg"></span>').join('')).join('')}
        </div>
        <div class="pz-acties pz-scherm"><button type="button" class="knop" id="kw-check">Controleer</button><button type="button" class="knop wit" id="kw-letter">Geef een letter</button><span class="pz-uitslag" id="kw-uitslag"></span></div>
        <div class="kw-omschrijvingen">
          <div class="pz-zijkant"><h2>Horizontaal →</h2><ol>${lijst(true)}</ol></div>
          <div class="pz-zijkant"><h2>Verticaal ↓</h2><ol>${lijst(false)}</ol></div>
        </div>
      </div>`;
    // Vakjes zo groot als past (max. 52 px), zodat de puzzel op het digibord goed leesbaar is.
    const rooster = doel.querySelector('.kw-rooster');
    const pas = () => { const w = doel.querySelector('.pz-kw').clientWidth; if (w) rooster.style.setProperty('--cel', Math.min(52, Math.floor(w / kw.b)) + 'px'); };
    pas(); if (window.ResizeObserver) new ResizeObserver(pas).observe(doel);
    const veld = (r, c) => doel.querySelector(`input[data-r="${r}"][data-c="${c}"]`);
    let richting = true; // true = horizontaal
    let laatste = null; // het vakje waar de leerling het laatst was
    const juist = (inp) => kw.rooster[inp.dataset.r][inp.dataset.c];
    doel.querySelectorAll('.kw-cel input').forEach((inp) => {
      const r = +inp.dataset.r, c = +inp.dataset.c;
      inp.addEventListener('focus', () => {
        laatste = inp;
        // Kies de richting waarin dit vakje bij een woord hoort.
        const h = veld(r, c - 1) || veld(r, c + 1), v = veld(r - 1, c) || veld(r + 1, c);
        if (richting && !h && v) richting = false; else if (!richting && !v && h) richting = true;
        inp.select();
      });
      inp.addEventListener('click', () => {
        const h = veld(r, c - 1) || veld(r, c + 1), v = veld(r - 1, c) || veld(r + 1, c);
        if (h && v && document.activeElement === inp && inp.dataset.klik) richting = !richting;
        inp.dataset.klik = '1';
      });
      inp.addEventListener('blur', () => { delete inp.dataset.klik; });
      inp.addEventListener('input', () => {
        inp.value = schoon(inp.value).slice(-1);
        inp.parentElement.classList.remove('fout', 'goed');
        if (inp.value) { const nx = richting ? veld(r, c + 1) : veld(r + 1, c); if (nx) nx.focus(); }
      });
      inp.addEventListener('keydown', (e) => {
        const stap = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
        if (stap) { const nx = veld(r + stap[0], c + stap[1]); if (nx) { richting = stap[0] === 0; nx.focus(); } e.preventDefault(); }
        if (e.key === 'Backspace' && !inp.value) { const vw = richting ? veld(r, c - 1) : veld(r - 1, c); if (vw) { vw.value = ''; vw.focus(); } e.preventDefault(); }
      });
    });
    // Geef een letter: in het gekozen vakje, anders in het eerste vakje van dat woord dat nog niet klopt.
    const letterKnop = doel.querySelector('#kw-letter');
    letterKnop.addEventListener('mousedown', (e) => e.preventDefault()); // het vakje blijft gekozen
    letterKnop.addEventListener('click', () => {
      const alle = [...doel.querySelectorAll('.kw-cel input')], open = (l) => l.find((inp) => inp.value !== juist(inp));
      let vak = null;
      if (laatste) {
        let r = +laatste.dataset.r, c = +laatste.dataset.c;
        const [dr, dc] = richting ? [0, 1] : [1, 0], woord = [];
        while (veld(r - dr, c - dc)) { r -= dr; c -= dc; }
        for (; veld(r, c); r += dr, c += dc) woord.push(veld(r, c));
        vak = open([laatste]) || open(woord);
      } else vak = open(alle);
      if (!vak) return;
      vak.focus();
      vak.value = juist(vak);
      vak.dispatchEvent(new Event('input'));
    });
    doel.querySelector('#kw-check').addEventListener('click', () => {
      let leeg = 0, fout = 0;
      doel.querySelectorAll('.kw-cel input').forEach((inp) => {
        const juist = kw.rooster[inp.dataset.r][inp.dataset.c];
        inp.parentElement.classList.remove('fout', 'goed');
        if (!inp.value) leeg++;
        else if (inp.value !== juist) { fout++; inp.parentElement.classList.add('fout'); }
        else inp.parentElement.classList.add('goed');
      });
      doel.querySelector('#kw-uitslag').textContent = !leeg && !fout ? 'Alles goed! 🎉' : `${fout} fout${fout === 1 ? '' : 'en'}${leeg ? `, nog ${leeg} leeg` : ''}.`;
    });
  }

  // ---------- Codepuzzel ----------
  function maakCodepuzzel(p) {
    const code = schoon(p.code);
    if (code.length !== p.vragen.length) throw new Error('Codepuzzel: het codewoord moet evenveel letters hebben als er vragen zijn.');
    const r = rng(p.week + p.titel);
    const goed = p.vragen.map((v, k) => [v.antwoord, code[k]]);
    const bezet = new Set(code);
    const vrij = schud(r, [...'ABCDEFGHKLMNOTUVWZ'].filter((l) => !bezet.has(l)));
    const fout = (p.afleiders || []).filter((a) => !p.vragen.some((v) => v.antwoord === a)).map((a, k) => [a, vrij[k % vrij.length]]);
    const tabel = [...goed, ...fout].sort((a, b) => a[0] - b[0]);
    return { code, tabel };
  }
  const getal = (s) => { const t = String(s).replace(/[€\s]/g, '').replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'); return t === '' ? NaN : Number(t); };
  const nl = (x) => String(x).replace('.', ',');

  function toonCodepuzzel(doel, p) {
    const cp = maakCodepuzzel(p);
    doel.innerHTML = `
      <div class="pz-cp">
        <ol class="cp-vragen">
          ${p.vragen.map((v, k) => `<li><span class="cp-nr">${k + 1}</span><p>${esc(v.vraag)}</p>
            <label class="cp-in pz-scherm">Antwoord <input inputmode="decimal" data-k="${k}" autocomplete="off"></label>
            <span class="cp-print">Antwoord: ________</span>
            <span class="cp-opl">Antwoord: ${nl(v.antwoord)} → ${cp.code[k]}</span></li>`).join('')}
        </ol>
        <div class="pz-zijkant">
          <h2>Codetabel</h2>
          <div class="cp-tabel">${cp.tabel.map(([a, l]) => `<span class="cp-tegel"><span>${nl(a)}</span><b>${l}</b></span>`).join('')}</div>
          <h2>Het codewoord</h2>
          <div class="cp-code">${[...cp.code].map((l, k) => `<span class="cp-vak" data-k="${k}"><small>${k + 1}</small><b></b><i class="cp-opl-l">${l}</i></span>`).join('')}</div>
          <p class="pz-klaar" hidden>Gekraakt! 🎉</p>
        </div>
      </div>`;
    const goed = new Set();
    doel.querySelectorAll('.cp-in input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const k = +inp.dataset.k, v = getal(inp.value), vak = doel.querySelector(`.cp-vak[data-k="${k}"] b`);
        const rij = cp.tabel.find(([a]) => Math.abs(a - v) < 1e-9);
        vak.textContent = rij ? rij[1] : '';
        const ok = Math.abs(v - p.vragen[k].antwoord) < 1e-9;
        inp.parentElement.classList.toggle('goed', ok);
        inp.parentElement.classList.toggle('fout', !!inp.value && !ok && !Number.isNaN(v) && !!rij);
        if (ok) goed.add(k); else goed.delete(k);
        doel.querySelector('.pz-klaar').hidden = goed.size !== p.vragen.length;
      });
    });
  }

  const SOORT = {
    woordzoeker: { naam: 'Woordzoeker', toon: toonWoordzoeker },
    kruiswoord: { naam: 'Kruiswoord', toon: toonKruiswoord },
    codepuzzel: { naam: 'Codepuzzel', toon: toonCodepuzzel },
  };
  return {
    soortNaam: (p) => (SOORT[p.soort] || {}).naam || 'Puzzel',
    toon(doel, p) {
      const s = SOORT[p.soort];
      if (!s) { doel.textContent = 'Onbekende puzzelsoort.'; return; }
      try { s.toon(doel, p); } catch (e) { doel.innerHTML = `<p class="leeg">${esc(e.message)}</p>`; }
    },
  };
})();
