/* verify.cjs – kontrollerar Uppfinnarlabbets data, fasordning och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.UF;
const fel = [];

const ANTAL = [3, 4, 5];
const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (!nv.namn || !nv.intro || !nv.hint) fel.push(`nivå ${ni + 1}: namn/intro/hint saknas`);
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const id = `${ni + 1}.${ui + 1}`;
    if (u.steg.length !== ANTAL[ni]) fel.push(`${id}: ${u.steg.length} steg, väntat ${ANTAL[ni]}`);
    if (new Set(u.steg).size !== u.steg.length) fel.push(`${id}: dubbelt steg`);
    if (!u.q || u.q.length < 20 || !/\.$/.test(u.q)) fel.push(`${id}: behovsraden är inte en hel mening`);
    u.steg.forEach((s, k) => {
      if (s.length < 20) fel.push(`${id} steg ${k + 1}: för kort`);
      if (!/^[A-ZÅÄÖ]/.test(s)) fel.push(`${id} steg ${k + 1}: börjar inte med versal`);
      if (!/^(Kotten|Fåglarna|Det)\b/.test(s)) fel.push(`${id} steg ${k + 1}: subjektet saknas`);
    });
    if (!/märker|letar|ligger|vissnar|trasslar|orkar|blandar|blir blöt/.test(u.steg[0]))
      fel.push(`${id}: första steget är inte ett behov`);
    if (!/ser att|står still|håller|stannar|torr|lever|rätt|fred|kvar|stadigt|utan trassel|pallen|blunda|går sönder|ramlar/.test(u.steg[u.steg.length - 1]))
      fel.push(`${id}: sista steget är inte ett utprövande`);
    if (ANTAL[ni] >= 4 && !/tittar på|tar reda på|undersöker|jämför|mäter/.test(u.steg[1]))
      fel.push(`${id}: andra steget är ingen undersökning`);
    if (ANTAL[ni] === 5 && !/ritar tre förslag/.test(u.steg[2]))
      fel.push(`${id}: tredje steget är inget förslag`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);
if (new Set(alla.map((u) => u.q)).size !== 15) fel.push('samma behovsrad används två gånger');
if (new Set(D.nivaer.map((n) => n.intro)).size !== 3) fel.push('nivåerna delar intro');

/* rösttäckning: varje mening appen säger, även de ihopsatta, ska ha en mp3 */
const ROST = JSON.parse(fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8')
  .replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.hint);
  sag.add('Inte det första. ' + nv.hint);
  nv.uppgifter.forEach((u) => {
    sag.add(u.q);
    u.steg.forEach((s) => sag.add(s));
    sag.add(D.FRASER.klart + ' ' + u.steg[u.steg.length - 1] + '.');
  });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js', 'public/ljud/rosten.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant + koden + kodsnutten */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Teknikutvecklingsarbetets olika faser: identifiering av behov, undersökning, förslag till lösningar, konstruktion och utprövning.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('TK.4-6.3.1')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');
if (!/skolappar:version/.test(html) || !/skolappar:updated/.test(html)) fel.push('versionsmeta saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n')
  : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
