/* Tekeningen in de vaste tekenstijl: vlak, geen omlijning, stipogen, dikke wenkbrauwen, één grondlijn. */
const HUID = ['#F2C9A1', '#8D5A3B', '#D99E73', '#5F3B28', '#F6D7B8'], HAAR = ['#4A2C1A', '#7A3E1D', '#E0A02E', '#2B2B2F', '#B5532A'], TRUI = ['#FF6F4E', '#13A899', '#6C8CFF', '#8E86D6', '#1E1A4A'];

function gezicht(x, y, blij = true) {
  return `<circle cx="${x - 5}" cy="${y}" r="1.9" fill="#1E1A4A"/><circle cx="${x + 5}" cy="${y}" r="1.9" fill="#1E1A4A"/>
    <path d="M${x - 8} ${y - 5.5}h5.5M${x + 2.5} ${y - 5.5}h5.5" stroke="#1E1A4A" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${blij ? `M${x - 4} ${y + 5}q4 4 8 0` : `M${x - 3.5} ${y + 7}q3.5 -3 7 0`}" fill="none" stroke="#1E1A4A" stroke-width="2" stroke-linecap="round"/>`;
}
function ballon(x, y, tekst, wacht) {
  const b = tekst.length * 6.6 + 18;
  return `<g class="ballon" style="animation-delay:${wacht}s"><rect x="${x - b / 2}" y="${y - 24}" width="${b}" height="24" rx="12" fill="#fff"/><path d="M${x - 5} ${y - 2}h10l-5 8z" fill="#fff"/><text x="${x}" y="${y - 8}" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="11.5" fill="#1E1A4A">${tekst}</text></g>`;
}
/* Achter de kraam staat het eigen figuurtje uit de app met games, anders het vaste maatje. */
function verkoper(blij) {
  let eigen = null;
  try { eigen = JSON.parse(localStorage.getItem('mijn-figuurtje')); } catch {}
  if (eigen?.blij) return `<g transform="translate(279 58) scale(.68)">${blij ? eigen.blij : eigen.sip}</g>`;
  return `<circle cx="279" cy="112" r="15" fill="#D99E73"/><path d="M264 111a15 15 0 0 1 30 0q-6 -8 -15 -8t-15 8z" fill="#2B2B2F"/>${gezicht(279, 113, blij)}<rect x="264" y="128" width="30" height="30" rx="12" fill="#13A899"/>`;
}
/* Wat er op de kraam staat en wat klanten meenemen. */
const WAAR = {
  limonade: { bord: 'LIMONADE', klein: ['VERSE', 'limonade'],
    hand: '<path d="M15 145h11l-1.5 14h-8z" fill="#FFD23F"/><path d="M21 145l3 -9" stroke="#FF6F4E" stroke-width="2" stroke-linecap="round"/>',
    toonbank: '<rect x="304" y="122" width="18" height="21" rx="4" fill="#FFF6C9"/><rect x="304" y="128" width="18" height="15" rx="4" fill="#FFD23F"/><path d="M236 132h9l-1.5 11h-6zM249 132h9l-1.5 11h-6z" fill="#FFD23F"/>' },
  choco: { bord: 'WARME CHOCO', klein: ['WARME', 'choco'],
    hand: '<path d="M25 149h3a3 3 0 0 1 0 6h-3" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="14" y="146" width="12" height="13" rx="3" fill="#fff"/><rect x="14" y="146" width="12" height="4" rx="2" fill="#7A3E1D"/>',
    toonbank: '<path d="M320 129h4a4 4 0 0 1 0 9h-4" fill="none" stroke="#FF6F4E" stroke-width="3"/><rect x="303" y="123" width="18" height="20" rx="4" fill="#FF6F4E"/><rect x="301" y="120" width="22" height="5" rx="2.5" fill="#1E1A4A"/><rect x="236" y="132" width="10" height="11" rx="2.5" fill="#fff"/><rect x="236" y="132" width="10" height="3.5" rx="1.7" fill="#7A3E1D"/><rect x="250" y="132" width="10" height="11" rx="2.5" fill="#fff"/><rect x="250" y="132" width="10" height="3.5" rx="1.7" fill="#7A3E1D"/>' },
  tosti: { bord: "TOSTI'S", klein: ['WARME', "tosti's"],
    hand: '<rect x="13" y="145" width="16" height="5" rx="2" fill="#E0A02E"/><rect x="12" y="149" width="18" height="3.5" rx="1.7" fill="#FFD23F"/><rect x="13" y="152" width="16" height="5" rx="2" fill="#E0A02E"/>',
    toonbank: '<path d="M301 131l24 -9" stroke="#1E1A4A" stroke-width="6" stroke-linecap="round"/><rect x="300" y="135" width="26" height="8" rx="3" fill="#1E1A4A"/><rect x="303" y="131" width="20" height="4.5" rx="2" fill="#E0A02E"/><rect x="237" y="134" width="20" height="4" rx="2" fill="#E0A02E"/><rect x="236" y="137" width="22" height="3" rx="1.5" fill="#FF6F4E"/><rect x="237" y="139" width="20" height="4" rx="2" fill="#E0A02E"/>' },
};
/* soort: koopt, op (uitverkocht) of door (loopt door). */
function loper(nr, soort, tekst, wacht, duur, product) {
  const h = HUID[nr % 5], k = HAAR[(nr * 3 + 1) % 5], t = TRUI[(nr * 2) % 5], halte = duur * 0.44;
  return `<g class="loper" style="animation-delay:${wacht}s;--duur:${duur}s"><g stroke="#2B3A6B" stroke-width="7" stroke-linecap="round"><path class="been" d="M-4 164v24"/><path class="been" d="M4 164v24"/></g>
    <rect x="-12" y="131" width="24" height="38" rx="11" fill="${t}"/><path d="M9 142l10 12" stroke="${h}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="116" r="14" fill="${h}"/><path d="M-14 114a14 14 0 0 1 28 -1q-8 -7 -15 -6t-13 7z" fill="${k}"/>${gezicht(2, 117, soort === 'koopt')}
    ${soort === 'koopt' ? `<g class="beker" style="animation-delay:${wacht + halte}s">${WAAR[product].hand}</g>` : ''}
    ${tekst ? ballon(0, 92, tekst, wacht + duur * 0.38) : ''}</g>`;
}
function wereld(weer, extras, lopers = '', leeg = false, hulp = false, product = 'limonade', ziek = false) {
  const waar = WAAR[product];
  const helper = hulp ? '<rect x="236" y="128" width="26" height="30" rx="11" fill="#6C8CFF"/><circle cx="249" cy="113" r="13" fill="#8D5A3B"/><path d="M236 112a13 13 0 0 1 26 0q-6 -7 -13 -7t-13 7z" fill="#E0A02E"/>' + gezicht(249, 114) : '';
  const lucht = { zon: '#9ED8F5', wolk: '#C9D6E6', regen: '#8FA3BF' }[weer];
  const wolk = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="14"/><circle cx="18" cy="-6" r="18"/><circle cx="38" cy="0" r="14"/><rect x="0" y="-2" width="38" height="16"/></g>`;
  let boven = '';
  if (weer === 'zon') boven = '<circle cx="62" cy="44" r="22" fill="#FFD23F"/>' + gezicht(62, 43);
  if (weer === 'wolk') boven = wolk(36, 46, 1, '#fff') + wolk(150, 32, .7, '#fff');
  if (weer === 'regen') boven = wolk(30, 40, 1, '#5E7191') + wolk(120, 30, .9, '#6C80A1') + `<path d="${[...Array(16)].map((_, i) => `M${12 + i * 25} ${66 + (i * 37) % 60}l-4 12`).join('')}" stroke="#DCE8F5" stroke-width="2.5" stroke-linecap="round"/>`;
  const parasol = extras.includes('parasol') ? '<path d="M178 190V80" stroke="#1E1A4A" stroke-width="4" stroke-linecap="round"/><path d="M130 84a48 34 0 0 1 96 0z" fill="#13A899"/><path d="M162 84a16 34 0 0 1 32 0z" fill="#fff"/>' : '';
  const bord = extras.includes('bord') ? `<path d="M352 190l7 -44M388 190l-7 -44" stroke="#7A3E1D" stroke-width="4" stroke-linecap="round"/><rect x="346" y="126" width="48" height="42" rx="6" fill="#1E1A4A"/><text x="370" y="144" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="10" fill="#FFD23F">${waar.klein[0]}</text><text x="370" y="157" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="8.5" fill="#fff">${waar.klein[1]}</text>` : '';
  const strepen = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${222 + i * 19} 66h19v22a9.5 9.5 0 0 1 -19 0z" fill="${i % 2 ? '#fff' : '#FF6F4E'}"/>`).join('');
  return `<svg class="beeld wereld" viewBox="0 0 400 210" role="img" aria-label="Je kraam met ${PRODUCTEN[product].zin}. ${REGELS.weer[weer].naam}."><rect width="400" height="210" fill="${lucht}"/>${boven}
    <rect y="190" width="400" height="20" fill="#E9DFC9"/><path d="M0 190h400" stroke="#1E1A4A" stroke-width="2"/>${parasol}
    <path d="M228 80v110M330 80v110" stroke="#7A3E1D" stroke-width="6"/>${ziek ? `<g transform="translate(30 0)">${helper}</g>` : verkoper(!leeg) + helper}${strepen}<rect x="220" y="60" width="118" height="9" rx="4.5" fill="#1E1A4A"/>
    <rect x="218" y="148" width="122" height="42" rx="6" fill="#F0B429"/><rect x="214" y="143" width="130" height="9" rx="4.5" fill="#7A3E1D"/><text x="279" y="174" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="14" fill="#1E1A4A">${waar.bord}</text>
    ${leeg ? '' : waar.toonbank}${bord}${lopers}</svg>`;
}
