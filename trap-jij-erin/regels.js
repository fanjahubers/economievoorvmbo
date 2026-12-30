/* Trap jij erin?: regels van het spel. Berichten en sommen in berichten.js. */
const REGELS = { ronden: ['In de winkel', 'Op je telefoon', 'Alles door elkaar'], per: 5, extra: 3 };
const SOORT = { e: 'Eerlijk', t: 'Trucje', o: 'Oplichting' };
/* Per ronde: hoeveel berichten van elke soort. Samen vijf van elk. */
const MIX = [{ plek: 'winkel', e: 2, t: 2, o: 1 }, { plek: 'telefoon', e: 1, t: 2, o: 2 }, { e: 2, t: 1, o: 2 }];
function schud(l, kans = Math.random) { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(kans() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* gezien = nummers uit vorige spellen, oud naar nieuw. Wat je nog niet zag, komt eerst. */
function nieuwSpel(gezien = [], kans = Math.random) {
  const rij = schud(BERICHTEN, kans).sort((a, b) => gezien.indexOf(a.nr) - gezien.indexOf(b.nr)), op = new Set();
  const pak = (soort, n, plek) => { const l = rij.filter((x) => x.soort === soort && !op.has(x.nr) && (!plek || x.plek === plek)).slice(0, n); l.forEach((x) => op.add(x.nr)); return l; };
  const ronden = MIX.map((m) => schud(['e', 't', 'o'].flatMap((k) => pak(k, m[k], m.plek)), kans));
  return { kas: START, ronde: 0, i: 0, ronden, extra: schud(['e', 't', 'o'].flatMap((k) => pak(k, 1)), kans), sommen: schud(SOMMEN, kans).slice(0, 3), punten: 0, goed: 0, somGoed: 0, gemist: [], log: [], inhaal: 0 };
}
const bericht = (s) => (s.inhaal ? s.extra : s.ronden[s.ronde])[s.i];
/* Een punt voor het goede antwoord. Alleen wie een trucje of oplichting voor eerlijk houdt, is geld kwijt. */
function kies(s, soort) {
  const x = bericht(s), goed = soort === x.soort, kwijt = !goed && soort === 'e' && !s.inhaal ? Math.min(s.kas, x.kost) : 0;
  s.kas -= kwijt; s.log.push(x.nr);
  if (goed && s.inhaal) s.kas += s.inhaal;
  if (goed && !s.inhaal) { s.punten++; s.goed++; }
  if (!goed) s.gemist.push(x);
  return { goed, kwijt, erbij: goed ? s.inhaal : 0 };
}
/* Nog een punt als je ook ziet waaraan je het merkt. */
function wijsAan(s, tekst) { const goed = tekst === bericht(s).zie; if (goed && !s.inhaal) s.punten++; return goed; }
function somKlaar(s, goed) { if (goed) { s.kas += BONUS; s.somGoed++; } }
const mist = (s) => Math.max(0, KAARTJE - s.kas);
/* Extra kans: met twee van de drie goed haal je het altijd. */
function startInhaal(s) { s.inhaal = Math.max(5, Math.ceil(mist(s) / 2)); s.i = 0; }
const gelukt = (s) => s.kas >= KAARTJE;
const MAX = REGELS.ronden.length * REGELS.per * 2;

/* Rekenmachine en getallen, zoals in Mijn kraam. */
function rekenUit(rij) {
  const r = rij.map((x) => typeof x === 'string' && /^\d/.test(x) ? Number(x.replace(',', '.')) : x);
  if (typeof r[r.length - 1] === 'string') r.pop();
  const doe = { '×': (a, b) => a * b, ':': (a, b) => a / b, '+': (a, b) => a + b, '−': (a, b) => a - b };
  for (const groep of ['×:', '+−']) for (let i = 1; i < r.length;) { if (groep.includes(r[i])) r.splice(i - 1, 3, doe[r[i]](r[i - 1], r[i + 1])); else i += 2; }
  return r[0];
}
const getal = (n) => typeof n === 'string' ? n : Number.isFinite(n) ? String(Number(n.toFixed(6))).replace('.', ',').replace('-', '−') : 'Kan niet';
/* '€ 1.032', '1032', '48,96' en '48.96' zijn allemaal goed. */
function leesGetal(tekst) {
  let t = String(tekst).replace(/[€%\s]|weken|week/g, '').replace(/,-$/, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
}
/* Hele bedragen zonder komma, andere met twee cijfers achter de komma. */
const cijfers = (n) => { const a = Math.abs(n); return (Number.isInteger(Math.round(a * 100) / 100) ? String(Math.round(a)) : a.toFixed(2).replace('.', ',')).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
const euro = (n) => `${n < 0 ? '−\u00a0' : ''}€\u00a0${cijfers(n)}`;
