/* Wisselende vragen: bij elk nieuw spel andere getallen, en theorievragen op verschillende manieren gesteld.
   Sleutel = nummer van de situatie of som, bij twee niveaus met bk of gt erachter. De vaste vraag staat bij de situatie zelf.
   q = rekenvraag (getallen wisselen), t = theorievraag (komt naast de vaste vraag). */
const WISSEL = (() => {
  const k = (...l) => l[Math.floor(Math.random() * l.length)], rond = (n, d) => Math.round(n * 10 ** d + 1e-7) / 10 ** d;
  const c = (n, d = 2) => { const [h, r] = String(rond(n, d)).split('.'); return h.replace(/\B(?=(\d{3})+$)/g, '.') + (r ? ',' + r : ''); };
  const e = (n) => { const x = c(n); return '€ ' + (/,\d$/.test(x) ? x + '0' : x); };
  const q = (v, r, eenheid, u, n) => ({ v, a: rond(r, n ?? 2), e: eenheid, u, n, r }), t = (v, a, o, u) => ({ v, a, o, u });
  return {
    1: () => { const x = k(65, 85, 95, 110, 135); return q(`Het budget is € 250. Er is ${e(x)} uitgegeven. Hoeveel is er over?`, 250 - x, '€', `€ 250 − ${e(x)} = ${e(250 - x)}`); },
    2: () => { const n = k(20, 24, 25, 30), p = k(8, 9, 10, 12), b = n * p; return q(`Het budget is ${e(b)} voor ${n - 1} leerlingen en 1 docent. Hoeveel is dat per persoon?`, p, '€', `Samen ${n} personen. ${e(b)} : ${n} = ${e(p)}`); },
    3: () => { const b = k(12, 16, 20, 24), p = k(25, 50), x = b * p / 100; return q(`Slingers van ${e(b)} zijn nu ${p}% goedkoper. Hoeveel betaal je?`, b - x, '€', `${p}% van ${e(b)} = ${e(x)}. Je betaalt ${e(b)} − ${e(x)} = ${e(b - x)}`); },
    4: () => { const g = k(1, 2, 3), p = k(1.5, 2, 2.5), n = 2 * g; return q(`Een zak chips kost ${e(p)}. Bij 3 halen, 2 betalen neem je er ${3 * g}. Hoeveel betaal je?`, n * p, '€', `Je betaalt er ${n}. ${n} × ${e(p)} = ${e(n * p)}`); },
    5: () => { const [p, n] = k([10, 24], [8, 26], [6, 25], [12, 28], [10, 32]), x = n / p, h = Math.ceil(x); return q(`In een pak zitten ${p} bekers. Je hebt er ${n} nodig. Hoeveel pakken koop je?`, h, 'pakken', `${n} : ${p} = ${Number.isInteger(x * 100) ? c(x) : 'ongeveer ' + c(x, 1)}. Met ${h - 1} pakken heb je te weinig, dus je koopt ${h} pakken`); },
    6: () => { const p = k(9, 11, 12, 14), u = k(2, 3, 4); return q(`Een muziekbox kost ${e(p)} per uur. Je huurt hem ${u} uur. Hoeveel betaal je?`, u * p, '€', `${u} × ${e(p)} = ${e(u * p)}`); },
    7: () => { const t1 = k(16, 18, 21), b = k(4, 5), w = k(1, 2, 3), s = t1 + b; return q(`Taart kost ${e(t1)} en bezorgen kost ${e(b)}. Bij de bakker haal je dezelfde taart voor ${e(s - w)}. Hoeveel goedkoper is de bakker?`, w, '€', `Bezorgd: ${e(t1)} + ${e(b)} = ${e(s)}. De bakker is ${e(s)} − ${e(s - w)} = ${e(w)} goedkoper`); },
    8: () => { const n = k(6, 8, 10), p = k(0.4, 0.5, 0.6); return q(`Een pak met ${n} broodjes kost ${e(n * p)}. Hoeveel kost één broodje?`, p, '€', `${e(n * p)} : ${n} = ${e(p)}`); },
    9: () => { const n = k(12, 16, 20, 24, 30); return q(`Op een flesje zit € 0,15 statiegeld. Je levert ${n} flesjes in. Hoeveel krijg je terug?`, n * 0.15, '€', `${n} × € 0,15 = ${e(n * 0.15)}`); },
    10: () => { const b = k(35, 40, 50, 60), x = k(4, 6, 7, 9); return q(`Je wilde ${e(b)} uitgeven aan eten. Het werd ${e(b + x)}. Hoeveel euro is dat te veel?`, x, '€', `${e(b + x)} − ${e(b)} = ${e(x)}`); },
    11: () => { const p = k(8, 10, 12, 14); return q(`Spelletjes kosten ${e(p)} per stuk. Het tweede is voor de halve prijs. Hoeveel kosten er twee?`, p * 1.5, '€', `${e(p)} + ${e(p / 2)} = ${e(p * 1.5)}`); },
    12: () => { const b = k(200, 250, 300), p = k(10, 20, 30, 40), d = k('eten', 'muziek', 'versiering'); return q(`Van het budget van ${e(b)} gaat ${p}% naar ${d}. Hoeveel euro is dat?`, b * p / 100, '€', `${p}% van ${e(b)} = ${e(b * p / 100)}`); },
  };
})();
/* Kiest de vraag. Een theorievraag is nooit twee keer achter elkaar op dezelfde manier gesteld. */
function wissel(vast, sleutel) {
  const w = WISSEL[sleutel];
  if (!w) return vast;
  if (typeof w === 'function') return w();
  const lijst = [vast, ...w], naam = 'mijn-klassenfeest-vorige', oud = JSON.parse(haal(naam) || '{}');
  const kan = lijst.map((_, i) => i).filter((i) => i !== oud[sleutel]), i = kan[Math.floor(Math.random() * kan.length)];
  zet(naam, JSON.stringify({ ...oud, [sleutel]: i }));
  return typeof lijst[i] === 'function' ? lijst[i]() : lijst[i];
}
