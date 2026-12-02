// Perfiles por persona: migración sin perder nada, carpeta propia de cada perfil, PIN, instancias ocultas/favoritas y menu.json del mod (lógica pura).
const assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path');
const P = require('../main/perfiles-core');
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'nova-perfiles-'));
const J = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o)); };
const R = f => JSON.parse(fs.readFileSync(f, 'utf8'));

// ---- Migración: lo de antes pasa a «Principal» sin perder nada y los originales se quedan ----
{
  const root = tmp();
  J(path.join(root, 'config.json'), { username: 'Marco', accent: '#4fa8ff', accounts: [{ id: 'm1', type: 'microsoft', name: 'Marco' }], favX: 1 });
  J(path.join(root, 'stats.json'), { v: 1, rst: 3, sessions: [{ id: 'i1', ms: 5 }], before: [] });
  J(path.join(root, 'logros.json'), { unlocked: { j1: { t: 1 } }, counters: { a: 2 } });
  J(path.join(root, 'nova', 'menu.json'), { accent: 7, guideDone: true });
  J(path.join(root, 'instances.json'), [{ id: 'i1', name: 'Survival' }]);
  const b = P.boot(root, []);
  assert.strictEqual(b.id, 'principal'); assert.strictEqual(b.locked, false, 'con un solo perfil y sin PIN no hay selector');
  const d = P.dirOf(root, 'principal');
  assert.deepStrictEqual(R(path.join(d, 'config.json')), R(path.join(root, 'config.json')), 'config.json igual');
  assert.deepStrictEqual(R(path.join(d, 'stats.json')), R(path.join(root, 'stats.json')));
  assert.deepStrictEqual(R(path.join(d, 'logros.json')), R(path.join(root, 'logros.json')));
  assert.deepStrictEqual(R(path.join(d, 'menu.json')), { accent: 7, guideDone: true });
  assert.ok(fs.existsSync(path.join(root, 'config.json')) && fs.existsSync(path.join(root, 'instances.json')), 'los originales y las instancias se quedan donde estaban');
  assert.strictEqual(P.load(root).menuOwner, 'principal');
  // Repetir no estropea nada ni vuelve a copiar encima de lo que el perfil ya cambió
  J(path.join(d, 'config.json'), { username: 'Cambiado' });
  P.boot(root, []); P.migrate(root);
  assert.strictEqual(R(path.join(d, 'config.json')).username, 'Cambiado');
}

// ---- Instalación nueva: sin nada que migrar ----
{
  const root = tmp(), b = P.boot(root, []);
  assert.strictEqual(P.load(root).list.length, 1); assert.ok(fs.existsSync(b.dir)); assert.ok(!fs.existsSync(path.join(b.dir, 'config.json')));
}

// ---- Altas, nombres y ids ----
{
  const root = tmp(); P.boot(root, []);
  const base = { lang: 'en', theme: 'negro', accent: '#ff9f2e', accounts: [{ id: 'm1', type: 'microsoft', name: 'Secreta' }], ms: { token: 'x' } };
  const id = P.agregar(root, '  Lucía  ', '#f472b6', base);
  assert.strictEqual(id, 'lucia');
  const c = R(path.join(P.dirOf(root, id), 'config.json'));
  assert.deepStrictEqual([c.lang, c.theme, c.accent], ['en', 'negro', '#ff9f2e'], 'hereda idioma y tema');
  assert.ok(!c.ms && !JSON.stringify(c).includes('Secreta'), 'NO hereda cuentas ni sesiones');
  assert.strictEqual(c.accounts.length, 1); assert.strictEqual(c.accounts[0].type, 'offline'); assert.strictEqual(c.accounts[0].name, 'Luca', 'el nombre de jugador solo admite letras, números y _');
  assert.strictEqual(P.agregar(root, 'Ana', 'zz'), 'ana'); assert.strictEqual(P.load(root).list.find(p => p.id === 'ana').color, P.COLORS[2], 'color no válido: se elige uno');
  assert.throws(() => P.agregar(root, 'lucía'.toUpperCase()), /ya hay/i, 'nombre repetido sin importar mayúsculas');
  assert.throws(() => P.agregar(root, '   '), /nombre/i); assert.throws(() => P.agregar(root, 'x'.repeat(21)), /nombre/i);
  assert.strictEqual(P.idPara('Ana', ['ana', 'ana-2']), 'ana-3'); assert.strictEqual(P.idPara('¡¡¡', []), 'perfil');
  P.renombrar(root, 'ana', 'Anita', '#4fa8ff'); assert.strictEqual(P.load(root).list.find(p => p.id === 'ana').name, 'Anita');
  assert.throws(() => P.renombrar(root, 'ana', 'Lucía'), /ya hay/i);
  // Cada perfil tiene su carpeta aparte
  assert.notStrictEqual(P.dirOf(root, 'ana'), P.dirOf(root, 'lucia'));
  // Bajas: se borra su carpeta, siempre queda uno
  P.borrar(root, 'ana'); assert.ok(!fs.existsSync(P.dirOf(root, 'ana'))); assert.strictEqual(P.load(root).list.length, 2);
  P.borrar(root, 'lucia'); assert.throws(() => P.borrar(root, 'principal'), /al menos un perfil/);
}

// ---- Selector, perfil elegido y paso entre perfiles ----
{
  const root = tmp(); P.boot(root, []);
  P.agregar(root, 'Ana'); P.ponerPin(root, 'ana', '1234', null);
  assert.strictEqual(P.boot(root, []).locked, true, 'con más de un perfil sale el selector');
  assert.strictEqual(P.boot(root, ['x', '--perfil=ana']).id, 'ana'); assert.strictEqual(P.load(root).last, 'ana', 'recuerda el último');
  assert.strictEqual(P.boot(root, ['--perfil=no-existe']).id, 'ana', 'un id que no existe se ignora');
  // Venir de un cambio ya confirmado (con PIN) entra directo, una sola vez
  P.pasoEscribir(root, 'ana'); const b = P.boot(root, ['--perfil=ana']); assert.strictEqual(b.locked, false);
  assert.strictEqual(P.boot(root, ['--perfil=ana']).locked, true, 'el permiso era de un solo uso');
  P.pasoEscribir(root, 'ana', 1000); assert.strictEqual(P.pasoLeer(root, 'ana', 1000 + 31000), false, 'el permiso caduca a los 30 s');
  P.pasoEscribir(root, 'ana'); assert.strictEqual(P.pasoLeer(root, 'principal'), false, 'y solo vale para ese perfil');
  // Un solo perfil con PIN también se bloquea
  const r2 = tmp(); P.boot(r2, []); P.ponerPin(r2, 'principal', '0000', null); assert.strictEqual(P.boot(r2, []).locked, true);
}

// ---- PIN: 4 cifras, con el cifrado del sistema o con hash con sal ----
{
  assert.ok(P.pinOk('0123') && !P.pinOk('12345') && !P.pinOk('12a4') && !P.pinOk('') && !P.pinOk(null));
  const enc = s => Buffer.from('X' + s), dec = b => String(b).slice(1);
  const a = P.pinHacer('4321', enc); assert.ok(a.startsWith('e:'));
  assert.ok(P.pinComprobar(a, '4321', dec)); assert.ok(!P.pinComprobar(a, '4320', dec)); assert.ok(!P.pinComprobar(a, '', dec)); assert.ok(!P.pinComprobar(a, '4321', null), 'sin poder descifrar no entra');
  const h = P.pinHacer('4321', null); assert.ok(h.startsWith('h:') && !h.includes('4321'));
  assert.ok(P.pinComprobar(h, '4321') && !P.pinComprobar(h, '1234'));
  assert.notStrictEqual(P.pinHacer('4321', null), h, 'la sal cambia el resultado');
  assert.ok(P.pinComprobar('', 'cualquiera') && P.pinComprobar(undefined, ''), 'sin PIN guardado se entra siempre');
  assert.throws(() => P.pinHacer('12', null), /4 cifras/);
  assert.ok(!P.pinComprobar('e:%%%', '1234', dec) && !P.pinComprobar('h:zz:zz', '1234') && !P.pinComprobar('raro', '1234'), 'un PIN guardado estropeado nunca deja entrar');
  const root = tmp(); P.boot(root, []); P.ponerPin(root, 'principal', '9999', null); assert.ok(P.load(root).list[0].pin.startsWith('h:'));
  P.ponerPin(root, 'principal', '', null); assert.strictEqual(P.load(root).list[0].pin, undefined, 'se puede quitar el PIN');
}

// ---- Instancias: compartidas, pero cada perfil puede ocultar las suyas y las de los demás; favoritas por perfil ----
{
  const ins = [{ id: 'a', owner: 'ana' }, { id: 'b', owner: 'principal' }, { id: 'c' }, { id: 'd', owner: 'ana', hidden: true }];
  const ids = cfg => ins.filter(i => P.visible(i, 'ana', cfg)).map(i => i.id).join('');
  assert.strictEqual(ids({}), 'abc', 'por defecto se ven todas (menos las ocultas del sistema)');
  assert.strictEqual(ids({ hideOthers: true }), 'ac', 'ocultar las de otros: quedan las mías y las que no son de nadie');
  assert.strictEqual(ids({ hiddenInst: ['a', 'c'] }), 'b', 'ocultar a mano');
  assert.strictEqual(ids({ hideOthers: true, hiddenInst: ['c'] }), 'a');
  let c = P.ponerFav({}, 'a', true); c = P.ponerFav(c, 'b', true); c = P.ponerFav(c, 'a', true); c = P.ponerFav(c, 'b', false);
  assert.deepStrictEqual(P.favoritas(c), ['a']); assert.deepStrictEqual(P.favoritas(null), []); assert.deepStrictEqual(P.favoritas({ favInst: [1, 'x'] }), ['x']);
}

// ---- nova/menu.json del mod: cada perfil el suyo ----
{
  const root = tmp(), M = path.join(root, 'nova', 'menu.json');
  J(M, { accent: 1 }); P.boot(root, []); P.agregar(root, 'Ana');
  assert.strictEqual(P.menuSincronizar(root, 'principal'), false, 'ya es suyo: no se toca');
  J(M, { accent: 2 });   // el mod lo cambió jugando como Principal
  assert.strictEqual(P.menuSincronizar(root, 'ana'), true);
  assert.deepStrictEqual(R(path.join(P.dirOf(root, 'principal'), 'menu.json')), { accent: 2 }, 'lo de Principal se guarda en su carpeta');
  assert.ok(!fs.existsSync(M), 'Ana aún no tiene menú: el mod empieza de cero');
  J(M, { accent: 9 });
  assert.strictEqual(P.menuSincronizar(root, 'principal'), true);
  assert.deepStrictEqual(R(M), { accent: 2 }, 'vuelve el de Principal'); assert.deepStrictEqual(R(path.join(P.dirOf(root, 'ana'), 'menu.json')), { accent: 9 });
}

// ---- perfiles.json estropeado o raro ----
{
  const root = tmp(); fs.mkdirSync(root, { recursive: true });
  fs.writeFileSync(path.join(root, 'perfiles.json'), '{no es json');
  const b = P.boot(root, []); assert.strictEqual(b.id, 'principal');
  const c = P.clean({ list: [{ id: 'A b!' }, { id: 'ok', name: '<x>', color: 'rojo' }, { id: 'ok' }, null], last: 'zz' });
  assert.deepStrictEqual(c.list.map(p => p.id), ['b', 'ok']); assert.strictEqual(c.last, 'b'); assert.ok(P.COLORS.includes(c.list[1].color)); assert.strictEqual(c.list[1].name, 'ok');
}
console.log('tests/perfiles.js: migración a «Principal» sin perder nada, carpetas propias, PIN, selector, instancias ocultas y favoritas y menu.json por perfil correctos');
