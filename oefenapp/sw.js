// Zorgt dat de leerlingpagina ook zonder internet werkt. Met internet wordt altijd eerst de nieuwste versie opgehaald.
// Nieuw bestand op de leerlingpagina? Zet het in BESTANDEN en verhoog het nummer in NAAM.
const NAAM = 'evv-leerling-10';
const BESTANDEN = ['./', 'style.css', 'fonts/lettertypen.css', 'fonts/inter-latin.woff2', 'fonts/space-grotesk-latin.woff2', 'logo.svg', 'img/maatje.svg', 'leerling.webmanifest', 'img/app-192.png',
  'teller.js', 'ideeen.js', 'dagopeningen.js', 'begrippen.js', 'begrippen-klas2.js', 'quizvragen.js', 'qrcode.js', 'puzzels.js', 'puzzel.js', 'formules.js', 'rekentrainer.js', 'leertips.js', 'oefenexamen.js', 'examenstof.js', 'eindtermen.js', 'app.js'];
const basis = new URL('./', self.location).href;
const adressen = BESTANDEN.map((b) => new URL(b, basis).href);
self.addEventListener('install', (e) => { e.waitUntil(caches.open(NAAM).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('evv-leerling-') && n !== NAAM).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), lettertype = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  const sleutel = lettertype ? u.href : u.origin + u.pathname;
  if (!lettertype && !adressen.includes(sleutel)) return; // al het andere gaat gewoon via internet
  e.respondWith((async () => {
    const bewaard = await caches.open(NAAM), oud = await bewaard.match(sleutel);
    if (lettertype && oud) return oud;
    const net = fetch(e.request).then((r) => { if (r.ok || (lettertype && r.type === 'opaque')) bewaard.put(sleutel, r.clone()); return r; });
    if (!oud) return net;
    // Heel traag of geen internet: na 4 seconden de bewaarde versie.
    return Promise.race([net.catch(() => oud), new Promise((k) => setTimeout(() => k(oud), 4000))]);
  })());
});
