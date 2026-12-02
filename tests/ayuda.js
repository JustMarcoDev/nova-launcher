// Página de ayuda: assets/ayuda.json bien formado, traducido a todos los idiomas y enlazado desde las causas de cierre y el Diagnóstico.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const bad = [];
const j = JSON.parse(rd('assets/ayuda.json'));
if (!Array.isArray(j.items) || j.items.length < 8) bad.push('ayuda.json: faltan entradas');
const ids = new Set(), KS = ['diag', 'set', 'inst', 'con', 'mods'];
for (const it of j.items) {
  if (!/^[\w-]{1,30}$/.test(it.id)) bad.push('id no válido: ' + it.id);
  if (ids.has(it.id)) bad.push('id repetido: ' + it.id); ids.add(it.id);
  if (!it.t || !it.causa || !Array.isArray(it.pasos) || it.pasos.length < 2) bad.push(it.id + ': título, causa y al menos 2 pasos');
  for (const g of it.ir || []) if (!KS.includes(g.k) || !g.l) bad.push(it.id + ': acción no válida ' + JSON.stringify(g));
  if (!new RegExp('<symbol id="i-' + it.ic + '"').test(rd('index.html'))) bad.push(it.id + ': el icono i-' + it.ic + ' no existe en index.html');
}
// Las entradas obligatorias de la lista de problemas típicos
for (const id of ['java', 'gpu', 'antivirus', 'red', 'ram', 'mod', 'cierra', 'seguro']) if (!ids.has(id)) bad.push('falta la entrada «' + id + '»');
// Cada causa de diagnose() (juego.js) y cada aviso del Diagnóstico llevan a una entrada que existe
const err = rd('main/errores.js');
const map = /const AYUDA_CAUSA = (\{[^}]*\})/.exec(err);
if (!map) bad.push('no se encuentra AYUDA_CAUSA en main/errores.js');
else {
  const M = vm.runInNewContext('(' + map[1] + ')');
  const causes = [...rd('main/juego.js').matchAll(/\/i, '([a-z]+)', '/g)].map(m => m[1]).concat(['gpu', 'native', 'unknown']);
  for (const c of new Set(causes)) if (!M[c]) bad.push('la causa «' + c + '» no enlaza con ninguna entrada de ayuda');
  for (const v of Object.values(M)) if (!ids.has(v)) bad.push('AYUDA_CAUSA apunta a «' + v + '», que no existe');
}
const fn = /function ayudaCheck\(t\) \{[\s\S]*?\n\}/.exec(err);
if (!fn) bad.push('no se encuentra ayudaCheck');
else {
  const ayudaCheck = vm.runInNewContext('(' + fn[0].replace('function ayudaCheck', 'function') + ')');
  const casos = { 'RAM asignada muy alta': 'ram', 'Poca RAM para Minecraft': 'ram', 'No existe el Java indicado': 'java', 'Sin conexión': 'red', 'El juego puede usar la gráfica integrada': 'gpu', 'Falta Fabric API': 'mod', 'Mods en una instancia Vanilla': 'mod' };
  for (const [t, h] of Object.entries(casos)) if (ayudaCheck(t) !== h) bad.push('ayudaCheck(«' + t + '») = «' + ayudaCheck(t) + '», se esperaba «' + h + '»');
  for (const h of Object.values(casos)) if (!ids.has(h)) bad.push('ayudaCheck apunta a «' + h + '», que no existe');
}
// Traducciones: todo el texto de la ayuda está en cada idioma (el español no necesita)
const textos = [];
for (const it of j.items) { textos.push(it.t, it.causa, ...it.pasos, ...(it.ir || []).map(g => g.l)); }
textos.push('Ayuda', 'Causa', 'Qué hacer', 'Cómo arreglarlo', 'Cargando la ayuda…');
for (const f of fs.readdirSync(path.join(root, 'lang')).filter(x => x.endsWith('.js') && x !== 'es-419.js')) {
  const w = {}; vm.runInNewContext(rd('lang/' + f), { window: w });
  const L = Object.values(w.LANGS || {})[0], d = L && L.d || {};
  const falta = textos.filter(t => !d[t]);
  if (falta.length) bad.push('lang/' + f + ': faltan ' + falta.length + ' textos de la ayuda, p. ej. «' + falta[0].slice(0, 50) + '»');
}
// Mezcla: la lista remota gana por id y añade las nuevas
const mg = /function ayudaMerge\(local, remote\) \{[\s\S]*?\n\}/.exec(err);
if (mg) {
  const merge = vm.runInNewContext('(' + mg[0].replace('function ayudaMerge', 'function') + ')');
  const r = merge([{ id: 'a', t: 1 }, { id: 'b', t: 2 }], [{ id: 'b', t: 3 }, { id: 'c', t: 4 }]);
  if (JSON.stringify(r) !== JSON.stringify([{ id: 'a', t: 1 }, { id: 'b', t: 3 }, { id: 'c', t: 4 }])) bad.push('ayudaMerge no mezcla bien');
} else bad.push('no se encuentra ayudaMerge');
if (bad.length) { console.error('tests/ayuda.js:\n - ' + bad.join('\n - ')); process.exit(1); }
console.log('tests/ayuda.js: ' + j.items.length + ' entradas, causas y avisos enlazados, mezcla remota y traducciones correctos');
