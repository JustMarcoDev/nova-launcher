// Prueba de la lógica pura de los logros (main/logros-core.js): lista, métricas derivadas, comprobación y platino
const assert = require('assert');
const C = require('../main/logros-core');

// Lista: más de 50 logros, ids únicos, métricas conocidas y un solo platino
assert.strictEqual(C.DEFS.length, 85, 'tiene que haber 85 logros más el platino, hay ' + C.DEFS.length);
const per = {}; for (const d of C.DEFS) per[d.cat] = (per[d.cat] || 0) + 1;
assert.deepStrictEqual(per, { jugar: 25, inst: 16, mods: 12, online: 8, media: 8, estilo: 8, cuidado: 8 }, 'logros por categoría: ' + JSON.stringify(per));
const ids = C.ALL.map(d => d.id); assert.strictEqual(new Set(ids).size, ids.length, 'ids repetidos');
assert.strictEqual(C.ALL.filter(d => d.tier === 'p').length, 1, 'tiene que haber un único platino');
assert.strictEqual(C.ALL[C.ALL.length - 1].id, C.PLAT.id);
const cats = new Set(C.CATS.map(c => c[0]));
const keys = new Set(Object.keys(C.derive({ sessions: [{ start: 1, ms: 1, mc: '1.21', ld: 'Fabric' }] })).concat(['modsInstalled', 'packsInstalled', 'packShares', 'packLinks', 'exports', 'imports', 'clips', 'skinsSaved', 'settings', 'langs', 'bgAdded', 'bench', 'benchApply', 'optimized', 'backups', 'updates', 'diags', 'cleans', 'streamerOn', 'unlockedCount']));
for (const d of C.DEFS) {
  assert(cats.has(d.cat), d.id + ': categoría desconocida ' + d.cat);
  assert(C.TIERS[d.tier] && d.tier !== 'p', d.id + ': tipo no válido');
  assert(keys.has(d.key), d.id + ': métrica desconocida ' + d.key);
  assert(d.goal > 0 && d.name && d.desc, d.id + ': incompleto');
}

// Métricas: horas, racha, noche, cargadores, servidores
const H = 36e5, day = n => new Date(2026, 0, n, 12).getTime();
const m = C.derive({
  sessions: [
    { start: day(1), ms: 2 * H, mc: '1.21.1', ld: 'Fabric' },
    { start: day(2), ms: 1 * H, mc: '1.8.9', ld: 'Vanilla', server: 'mc.ejemplo.net' },
    { start: day(3), ms: 3 * H, mc: '26.1', ld: 'Forge', server: 'MC.ejemplo.net' },
    { start: new Date(2026, 0, 9, 3, 30).getTime(), ms: H, mc: '1.21.1', ld: 'NeoForge' },
    { start: 'x', ms: 5 }, null,
  ], before: [{ ms: 4 * H }], insts: 3, shots: 7, counters: { clips: 2 },
});
assert.strictEqual(m.launches, 4); assert.strictEqual(m.hours, 11); assert.strictEqual(m.longest, 3);
assert.strictEqual(m.streak, 3); assert.strictEqual(m.days, 4); assert.strictEqual(m.night, 1);
assert.strictEqual(m.loaders, 4); assert.strictEqual(m.versions, 3); assert.strictEqual(m.oldMc, 1); assert.strictEqual(m.newMc, 1);
assert.strictEqual(m.serverSessions, 2); assert.strictEqual(m.serversDistinct, 1); assert.strictEqual(m.clips, 2); assert.strictEqual(m.shots, 7);
const z = C.derive({}); assert.strictEqual(z.launches, 0); assert.strictEqual(z.streak, 0); assert.strictEqual(z.hours, 0);

// Comprobación: no repite, no inventa y el platino llega el último y solo con todos
assert.deepStrictEqual(C.check({}, {}), []);
const got = C.check(m, {}); assert(got.includes('j1') && got.includes('h10') && !got.includes('h50') && !got.includes(C.PLAT.id));
assert.deepStrictEqual(C.check(m, Object.fromEntries(got.map(i => [i, 1]))), []);
const all = Object.fromEntries(C.DEFS.map(d => [d.id, { t: 1 }])); delete all.j1;
const big = Object.fromEntries(C.DEFS.map(d => [d.key, d.goal]));
assert.deepStrictEqual(C.check(big, all), ['j1', C.PLAT.id], 'el platino sale justo después del último logro');
assert.deepStrictEqual(C.check(big, { ...all, j1: 1, [C.PLAT.id]: 1 }), []);
const fresh = C.check(big, {}); assert.strictEqual(fresh[fresh.length - 1], C.PLAT.id); assert.strictEqual(fresh.length, C.ALL.length);

// Vista: los secretos no enseñan nada hasta conseguirlos; el progreso no pasa del objetivo
const sec = C.DEFS.find(d => d.secret); assert(sec);
const v0 = C.view(sec, m, null), v1 = C.view(sec, m, { t: 5, seen: false });
assert(!v0.got && !/Noct|Nostal/.test(v0.name + v0.desc), 'un secreto sin conseguir no enseña su nombre'); assert(v1.got && v1.name === sec.name);
const vp = C.view(C.DEFS.find(d => d.id === 'h10'), { hours: 99 }, null); assert.strictEqual(vp.pct, 100); assert(vp.have <= vp.goal);
// Logros de Minecraft: aparte del platino y del total, un avance por logro, con ids únicos y sin repetir avances
assert(C.MCDEFS.length >= 50, 'logros de Minecraft: ' + C.MCDEFS.length);
assert.strictEqual(new Set(C.MCDEFS.map(d => d.id)).size, C.MCDEFS.length); assert.strictEqual(C.MC_ADV.size, C.MCDEFS.length);
for (const d of C.MCDEFS) { assert(/^minecraft:(story|nether|end|adventure|husbandry)\/[a-z_]+$/.test(d.adv), d.id); assert(d.bonus && C.MC_CATS[d.adv.split('/')[0].slice(10)] === d.desc, d.id); assert(!C.ALL.includes(d)); }
assert(C.MCDEFS.some(d => d.secret) && C.BY_ID.get('mc:story/mine_stone').bonus);
assert.deepStrictEqual(C.checkMc(new Set(['minecraft:story/mine_stone', 'minecraft:nada']), {}), ['mc:story/mine_stone']);
assert.deepStrictEqual(C.checkMc(new Set(['minecraft:story/mine_stone']), { 'mc:story/mine_stone': { t: 1 } }), []);
assert.deepStrictEqual(C.check({ ...big, mcDone: new Set() }, { ...all, j1: 1, 'mc:story/mine_stone': { t: 1 } }), [C.PLAT.id], 'los de Minecraft no cuentan ni estorban para el platino');
const noMc = C.check(big, Object.fromEntries(C.DEFS.map(d => [d.id, 1]))); assert.deepStrictEqual(noMc, [C.PLAT.id], 'el platino sale sin ningún logro de Minecraft');
const t0 = Date.UTC(2026, 10, 12, 12, 0, 0);
assert.strictEqual(C.advTime('2026-11-12 13:00:00 +0100'), t0); assert.strictEqual(C.advTime('basura'), 0);
const adv = { 'minecraft:story/mine_stone': { done: true, criteria: { get_stone: '2026-11-12 14:00:00 +0100' } }, 'minecraft:story/upgrade_tools': { done: true, criteria: { a: '2020-01-01 10:00:00 +0100' } },
  'minecraft:story/smelt_iron': { done: false, criteria: { a: '2026-11-12 14:00:00 +0100' } }, 'minecraft:recipes/x': { done: true, criteria: {} }, DataVersion: 4000 };
assert.deepStrictEqual(C.advDone(adv, t0), ['minecraft:story/mine_stone'], 'solo avances hechos, de nuestra lista y posteriores al reinicio');
assert.deepStrictEqual(C.advDone(null, 0), []); assert.deepStrictEqual(C.advDone({ 'minecraft:story/mine_stone': { done: true, criteria: {} } }, 5), []);
// ---- archivo para el juego (nova/logros.json) ----
{
  const m = { ...C.derive({ sessions: [{ mc: '1.21.1', ld: 'Vanilla', start: Date.UTC(2026, 10, 1, 3), ms: 36e5 }], insts: 1 }), unlockedCount: 2 };
  const doc = C.gameDoc(m, { j1: { t: 5 }, nt: { t: 9 } }, s => (s === 'Primer paso' ? 'First step' : s), 'en', 123);
  assert.strictEqual(doc.v, 1); assert.strictEqual(doc.total, C.DEFS.length); assert.strictEqual(doc.got, 2); assert.strictEqual(doc.t, 123);
  assert.strictEqual(doc.list.length, C.DEFS.length); assert.strictEqual(doc.plat.id, 'plat'); assert(!doc.list.some(x => x.id === 'plat'));
  const j1 = doc.list.find(x => x.id === 'j1'); assert.strictEqual(j1.n, 'First step'); assert(j1.got && j1.t === 5 && j1.pct === 100 && j1.i === 'play');
  const old = doc.list.find(x => x.id === 'old'); assert(old.sec && old.n === '???' && old.i === 'lock' && !old.got, 'un secreto sin conseguir va tapado');
  const nt = doc.list.find(x => x.id === 'nt'); assert(nt.got && !nt.sec && nt.n !== '???', 'un secreto conseguido se enseña');
  const h10 = doc.list.find(x => x.id === 'h10'); assert(h10.have === 1 && h10.goal === 10 && h10.pct === 10, 'progreso 1/10');
  assert.deepStrictEqual(Object.keys(doc.tiers), ['b', 's', 'g', 'p']); assert.strictEqual(doc.cats.length, C.CATS.length);
  assert(JSON.stringify(doc).length < 60000, 'el archivo es pequeño');
  JSON.parse(JSON.stringify(doc));
}
console.log('tests/logros.js: ' + C.DEFS.length + ' logros + platino, métricas, comprobación y secretos correctos');

// ---- Perfil de jugador (perfilDoc) ----
{
  const assert = require('assert');
  const C = require('../main/logros-core');
  const H = 3600e3;
  const list = [
    { id: 'a', tier: 'b', cat: 'jugar', name: 'A', desc: 'da', got: true, t: 5 }, { id: 'b', tier: 's', cat: 'mods', name: 'B', desc: 'db', got: true, t: 6 },
    { id: 'c', tier: 'g', cat: 'mods', name: 'C', desc: 'dc', got: false, t: 0 }, { id: 'd', tier: 'b', cat: 'inst', name: 'D', desc: 'dd', got: true, t: 7 },
    { id: 'e', tier: 'b', cat: 'inst', name: 'E', desc: 'de', got: true, t: 8 }, { id: 'mc1', tier: 'b', bonus: true, got: true, t: 9, name: 'Avance' },
    { id: 'plat', tier: 'p', cat: 'plat', name: 'Leyenda', desc: 'x', got: false, t: 0 },
  ];
  const sessions = [
    { id: 'i1', name: 'Survival', mc: '1.21.4', ms: 2 * H, acc: 'm1' }, { id: 'i2', name: 'Skyblock', mc: '1.20.1', ms: 3 * H, acc: 'm1' },
    { id: 'i1', name: 'Survival', mc: '1.21.4', ms: 2 * H, acc: 'm1' }, { id: 'i1', name: 'Survival', mc: '1.21.4', ms: 10 * H, acc: 'o1' },
    { id: 'i3', name: 'Antigua', mc: '1.8.9', ms: 1 * H },   // sin cuenta (anterior): cuenta para todas
  ];
  const p = C.perfilDoc({ acc: { id: 'm1', name: 'Marco', type: 'microsoft' }, sessions, list, favs: ['b', 'c', 'zzz', 'a', 'b', 'd', 'e'] });
  assert.strictEqual(p.ms, 8 * H, 'horas solo de la cuenta (y las sin cuenta)');
  assert.strictEqual(p.sessions, 4);
  assert.deepStrictEqual([p.inst.name, p.ver.name], ['Survival', '1.21.4']);
  assert.strictEqual(p.got, 4); assert.strictEqual(p.total, 5); assert.strictEqual(p.plat.got, false);
  assert.deepStrictEqual(p.favs.map(x => x.id), ['b', 'a', 'd'], 'solo conseguidos, sin repetir, máximo 3, en el orden elegido');
  const q = C.perfilDoc({ acc: { id: 'zz', name: 'Nadie' }, sessions: [], list: list.map(x => x.tier === 'p' ? { ...x, got: true, t: 99 } : x), favs: null });
  assert.strictEqual(q.ms, 0); assert.strictEqual(q.inst, null); assert.strictEqual(q.plat.got, true); assert.strictEqual(q.type, 'offline'); assert.deepStrictEqual(q.favs, []);
  console.log('tests/logros.js: perfil de jugador (horas por cuenta, más jugados, favoritos de 3 y platino) correcto');
}
