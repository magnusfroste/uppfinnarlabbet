/* app.js – Uppfinnarlabbet. Teknikutvecklingens faser: behov, undersökning,
   förslag, konstruktion och utprövning. Teknik åk 4–6 (Lgr22 TK.4-6.3.1).
   Allt ritas i kod, ingen bildfil och ingen talsyntes – bara förinspelade
   mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.UF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, steg: 0, fel: 0, stjarnor: [0, 0, 0], ljud: true, klar: false, last: [] };

/* faserna i den ordning de kommer: 0 behov, 1 undersökning, 2 förslag, 3 bygg, 4 prova */
const FASER = [
  { namn: 'Behov', rit: 'oga' },
  { namn: 'Undersök', rit: 'lupp' },
  { namn: 'Förslag', rit: 'penna' },
  { namn: 'Bygg', rit: 'hammare' },
  { namn: 'Prova', rit: 'bock' }
];
const VILKA = [[0, 3, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]];

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- symboler för faserna ---------- */
function symbol(rit, farg) {
  const s = '#8A6A4A', lin = `stroke="${farg}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  if (rit === 'oga') return `<ellipse cx="0" cy="0" rx="22" ry="13" ${lin}/><circle cx="0" cy="0" r="6" fill="${farg}"/>`;
  if (rit === 'lupp') return `<circle cx="-3" cy="-3" r="13" ${lin}/><path d="M7 7 L17 17" ${lin}/>`;
  if (rit === 'penna') return `<path d="M-14 12 L-9 -2 L10 -16 L16 -9 L-3 10 Z" fill="${farg}"/><path d="M-14 12 L-11 4" ${lin}/>`;
  if (rit === 'hammare') return `<path d="M-14 -6 L-2 -6 L-2 4 L-14 4 Z" fill="${farg}"/><path d="M-8 -2 L10 16" ${lin}/>`;
  return `<circle cx="0" cy="0" r="16" ${lin}/><path d="M-8 1 L-2 8 L9 -7" ${lin}/>`;
}

function ritaFas() {
  const val = VILKA[S.niva], n = val.length;
  const bredd = 500, steg = bredd / n;
  let ut = '';
  val.forEach((fi, k) => {
    const x = steg * (k + 0.5), y = 46;
    const klar = k < S.steg, nu = k === S.steg && !S.klar;
    const farg = klar ? '#2F8A57' : nu ? '#A6532F' : '#C9BFAE';
    const ring = nu ? `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#E8B94A" stroke-width="4" opacity=".85"/>` : '';
    ut += `<g transform="translate(${x} ${y})">${ring}${symbol(FASER[fi].rit, farg)}</g>`;
    ut += `<text x="${x}" y="100" text-anchor="middle" font-size="17" font-weight="${nu ? 700 : 500}"
      fill="${klar ? '#2F8A57' : nu ? '#A6532F' : '#9C9382'}" font-family="system-ui,sans-serif">${FASER[fi].namn}</text>`;
    if (k < n - 1) ut += `<path d="M${x + 34} 46 L${x + steg - 34} 46" stroke="#E3D9C7" stroke-width="3" stroke-dasharray="6 6"/>`;
  });
  $('#fas').innerHTML = ut;
}

/* ---------- runda ---------- */
function blanda(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function ritaPrickar() {
  $('#prickar').innerHTML = D.nivaer[S.niva].uppgifter
    .map((_, k) => `<i class="${k < S.i ? 'gjord' : k === S.i ? 'nu' : ''}"></i>`).join('');
}

function startaRunda() {
  const n = D.nivaer[S.niva], u = n.uppgifter[S.i];
  S.steg = 0; S.fel = 0; S.klar = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  $('#nivaKnapp').textContent = n.namn;
  $('#stjarnText').textContent = S.stjarnor[S.niva];

  $('#spar').innerHTML = u.steg.map((_, k) => `<li id="plats${k}"><b>${k + 1}</b><span></span></li>`).join('');
  S.last = blanda(u.steg.map((_, k) => k));
  $('#bricka').innerHTML = S.last.map((k) =>
    `<button class="steg" type="button" data-steg="${k}">${u.steg[k]}</button>`).join('');
  $('#bricka').querySelectorAll('.steg').forEach((b) => b.addEventListener('click', () => tryck(b)));

  ritaFas(); ritaPrickar();
  $('#kotte').innerHTML = kotten('tanker');
  tala(u.q);
  skicka('round_start', { level: S.niva + 1 });
}

function tryck(b) {
  if (S.klar) return;
  const k = Number(b.dataset.steg);
  const u = D.nivaer[S.niva].uppgifter[S.i];
  if (k === S.steg) {
    b.classList.add('vald');
    const plats = $('#plats' + k);
    plats.classList.add('fylld');
    plats.querySelector('span').textContent = u.steg[k];
    S.steg++;
    ritaFas();
    $('#kotte').innerHTML = kotten(S.steg === u.steg.length ? 'firar' : 'hejar');
    $('#kotte').classList.remove('hopp');
    void $('#kotte').offsetWidth;
    $('#kotte').classList.add('hopp');
    $('#svarText').textContent = u.steg[k];
    $('#svarText').className = 'ratt';
    tala(u.steg[k]);
    if (S.steg === u.steg.length) klartRunda();
  } else {
    S.fel++;
    b.classList.remove('felval'); void b.offsetWidth; b.classList.add('felval');
    const n = D.nivaer[S.niva];
    if (S.fel === 1) {
      $('#svarText').textContent = 'Inte det första. ' + n.hint;
      $('#svarText').className = '';
      tala('Inte det första. ' + n.hint);
    } else {
      $('#svarText').textContent = 'Nästa steg pulserar.';
      $('#svarText').className = '';
      const ratt = $('#bricka').querySelector(`.steg[data-steg="${S.steg}"]`);
      if (ratt) ratt.classList.add('pulse');
      tala(D.FRASER.tva);
    }
  }
}

function klartRunda() {
  S.klar = true;
  const u = D.nivaer[S.niva].uppgifter[S.i];
  if (S.fel === 0) S.stjarnor[S.niva]++;
  $('#stjarnText').textContent = S.stjarnor[S.niva];
  $('#svarText').textContent = D.FRASER.klart + ' ' + u.steg[u.steg.length - 1] + '.';
  $('#svarText').className = 'ratt';
  tala(D.FRASER.klart);
  skicka('round_done', { percent: S.fel === 0 ? 100 : 60, level: S.niva + 1 });
  $('#nasta').hidden = false;
  $('#nasta').textContent = S.i === D.nivaer[S.niva].uppgifter.length - 1 ? 'Nivån är klar ▶' : 'Nästa uppfinning ▶';
  ritaPrickar();
}

function nasta() {
  const n = D.nivaer[S.niva];
  if (S.i < n.uppgifter.length - 1) {
    S.i++;
    startaRunda();
    return;
  }
  visaRuta(S.niva === D.nivaer.length - 1);
}

function visaRuta(alla) {
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(alla ? 'firar' : 'glad');
  $('#rutaText').textContent = alla ? D.FRASER.allaKlar : D.FRASER.nivaKlar;
  $('#rutaSiffra').textContent = '★ ' + S.stjarnor[S.niva] + ' av ' + D.nivaer[S.niva].uppgifter.length +
    (alla ? '   ·   ★ ' + S.stjarnor.reduce((a, b) => a + b, 0) + ' av 15' : '');
  $('#rutaKnapp').textContent = alla ? '↺' : 'Nästa nivå ▶';
  $('#rutaKnapp').setAttribute('aria-label', alla ? 'Spela igen' : 'Nästa nivå');
  tala(alla ? D.FRASER.allaKlar : D.FRASER.nivaKlar);
  $('#rutaKnapp').onclick = () => {
    $('#ruta').hidden = true;
    if (alla) {
      S.stjarnor = [0, 0, 0]; S.niva = 0;
    } else {
      S.niva++;
    }
    S.i = 0;
    startaRunda();
  };
}

/* ---------- start ---------- */
function starta(niva) {
  S.niva = niva; S.i = 0; S.stjarnor = [0, 0, 0];
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  skicka('level', niva + 1);
  startaRunda();
}

function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', () => {
    tala(D.nivaer[0].intro);
    starta(0);
  });
  $('#nasta').addEventListener('click', nasta);
  $('#nivaKnapp').addEventListener('click', () => {
    S.niva = (S.niva + 1) % D.nivaer.length; S.i = 0;
    S.stjarnor[S.niva] = 0;
    skicka('level', S.niva + 1);
    startaRunda();
  });
  $('#ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    $('#ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { skicka('sound_off'); if (window.__rostStopp) window.__rostStopp(); }
  });
  window.__uf = { S, starta, startaRunda, tryck, nasta, klartRunda, D };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
