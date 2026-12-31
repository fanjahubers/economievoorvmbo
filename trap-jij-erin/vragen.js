/* Wisselende vragen: bij elk nieuw spel andere getallen, en theorievragen op verschillende manieren gesteld.
   Sleutel = nummer van de situatie of som, bij twee niveaus met bk of gt erachter. De vaste vraag staat bij de situatie zelf.
   q = rekenvraag (getallen wisselen), t = theorievraag (komt naast de vaste vraag). */
const WISSEL = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n, r }), t = (v, a, o, u) => ({ v, a, o, u });
  return {
    1: () => { const b = k(20, 30, 40, 50), p = k(10, 20); return q(`Een spel kost ${e(b)}. Je krijgt ${p}% korting. Hoeveel euro korting is dat?`, b * p / 100, '€', `${p}% van ${e(b)} = ${e(b * p / 100)}`); },
    2: () => { const b = k(40, 60, 80), p = k(10, 25), x = b * p / 100; return q(`Schoenen van ${e(b)} zijn nu ${p}% goedkoper. Hoeveel betaal je?`, b - x, '€', `${p}% van ${e(b)} = ${e(x)}. Je betaalt ${e(b)} − ${e(x)} = ${e(b - x)}`); },
    3: () => { const b = k(16, 18, 24, 26, 30), w = k('Een shirt', 'Een pet', 'Een tas'); return q(`${w} van ${e(b)} is nu 50% goedkoper. Hoeveel betaal je?`, b / 2, '€', `50% is de helft. De helft van ${e(b)} = ${e(b / 2)}`); },
    4: () => { const [n, w] = k([4, 'Vier'], [6, 'Zes'], [8, 'Acht']), p = k(0.75, 1.25, 1.5); return q(`${w} flesjes kosten samen ${e(n * p)}. Hoeveel kost één flesje?`, p, '€', `${e(n * p)} : ${n} = ${e(p)}`); },
    5: () => { const p = k(1, 1.5, 2), w = k(0.5, 1, 1.5); return q(`Vijf schriften kosten ${e(5 * p - w)} samen. Los kost een schrift ${e(p)}. Hoeveel bespaar je met de vijf samen?`, w, '€', `5 × ${e(p)} = ${e(5 * p)}. Je bespaart ${e(5 * p)} − ${e(5 * p - w)} = ${e(w)}`); },
    6: () => { const p = k(6, 8, 9, 11), w = k('Een muziekapp', 'Een filmapp', 'Een game-abonnement'); return q(`${w} kost ${e(p)} per maand. Hoeveel is dat per jaar?`, 12 * p, '€', `12 × ${e(p)} = ${e(12 * p)}`); },
    7: () => { const g = k(1, 2, 3), p = k(4, 5, 6, 8), m = 12 - g; return q(`Een app is ${g === 1 ? 'één maand' : g === 2 ? 'twee maanden' : 'drie maanden'} gratis en kost daarna ${e(p)} per maand. Hoeveel betaal je in het eerste jaar?`, m * p, '€', `Je betaalt ${m} maanden. ${m} × ${e(p)} = ${e(m * p)}`); },
    8: () => { const n = k(5, 10), p = k(7, 9, 12), x = k(4, 6, 8, 10), s = n * p; return q(`Je betaalt een koptelefoon in ${n} keer ${e(p)}. In één keer kost hij ${e(s - x)}. Hoeveel betaal je extra?`, x, '€', `${n} × ${e(p)} = ${e(s)}. Dat is ${e(s)} − ${e(s - x)} = ${e(x)} extra`); },
    9: () => { const a = k(12, 18, 24, 30), w = k(4, 6, 7), n = k(4, 5, 6, 8), d = a + w * n; return q(`Sam heeft ${e(a)} en spaart ${e(w)} per week. Na hoeveel weken heeft Sam ${e(d)}?`, n, 'weken', `Nog nodig: ${e(d)} − ${e(a)} = ${e(d - a)}. ${e(d - a)} : ${e(w)} = ${n} weken`); },
    10: () => { const a = k(35, 40, 45, 50), b = k(17, 23, 28, 31); return q(`Sam krijgt ${e(a)} en geeft ${e(b)} uit. Hoeveel houdt Sam over?`, a - b, '€', `${e(a)} − ${e(b)} = ${e(a - b)}`); },
    11: () => { const n = k(200, 300, 400, 600, 700); return q(`In een game kosten 500 munten € 5. Een outfit kost ${n} munten. Hoeveel euro is dat?`, n / 100, '€', `100 munten kosten € 1. ${n} munten kosten dus ${e(n / 100)}`); },
    12: () => { const p = k(27, 32, 35, 39), b = k(4, 5, 6), w = k(1, 2, 3), s = p + b; return q(`Een trui kost ${e(p)}, bezorgen ${e(b)}. In de winkel kost dezelfde trui ${e(s - w)}. Hoeveel goedkoper is de winkel?`, w, '€', `Online: ${e(p)} + ${e(b)} = ${e(s)}. De winkel is ${e(s)} − ${e(s - w)} = ${e(w)} goedkoper`); },
  };
})();
/* Kiest de vraag. Een theorievraag is nooit twee keer achter elkaar op dezelfde manier gesteld. */
function wissel(vast, sleutel) {
  const w = WISSEL[sleutel];
  if (!w) return vast;
  if (typeof w === 'function') return w();
  const lijst = [vast, ...w], naam = 'trap-jij-erin-vorige', oud = JSON.parse(haal(naam) || '{}');
  const kan = lijst.map((_, i) => i).filter((i) => i !== oud[sleutel]), i = kan[Math.floor(Math.random() * kan.length)];
  zet(naam, JSON.stringify({ ...oud, [sleutel]: i }));
  return typeof lijst[i] === 'function' ? lijst[i]() : lijst[i];
}
