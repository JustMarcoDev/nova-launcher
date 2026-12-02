// =====================================================================================
// Nova Launcher · main/perfiles.js
// Perfiles por persona en el mismo PC (la lógica pura está en perfiles-core.js y se prueba con tests/perfiles.js).
// Cada perfil tiene su carpeta en .nova/perfiles/<id>/ (cuentas, tema, ajustes, menú de Nova, logros, estadísticas, instancias favoritas y ocultas).
// Las instancias y las versiones descargadas son de todos: no ocupan disco dos veces. El perfil de cada arranque lo decide base.js (--perfil=<id> o el último).
// Cambiar de perfil reinicia el launcher con el otro perfil: así todo lo personal (rutas, ajustes, cuentas) se carga limpio.
// El PIN (4 cifras, opcional) se guarda cifrado con safeStorage y se pide al elegir el perfil. Es una puerta del launcher, no cifra los archivos del disco.
// (Parte del proceso principal; main.js carga todos los módulos. Mira «Estructura del proyecto» en el README.)
// =====================================================================================
const { app, ipcMain, safeStorage } = require('electron');
const { R } = require('./compartido');
const PF = require('./perfiles-core');
// De módulos anteriores (ya cargados):
const { root, load, wr, cfgFile, li, running } = R; // base

const BOOT = R.perfilBoot, me = BOOT.id;
let locked = BOOT.locked;
const enc = s => { try { return safeStorage.isEncryptionAvailable() ? safeStorage.encryptString(s) : null; } catch { return null; } };
const dec = b => safeStorage.decryptString(b);

// El menú de Nova (nova/menu.json) es del perfil activo: al arrancar se pone el suyo y al salir se guarda en su carpeta
try { PF.menuSincronizar(root, me); } catch {}
app.on('before-quit', () => { try { PF.menuGuardar(root, me); } catch {} });

// Con el perfil bloqueado (selector abierto) no se puede lanzar el juego
const handle = ipcMain.handle.bind(ipcMain);
ipcMain.handle = (ch, fn) => handle(ch, (e, ...a) => { if (locked && ch === 'play') throw new Error('Elige un perfil para empezar'); return fn(e, ...a); });

// Las favoritas que ya había (instances.json) pasan al perfil Principal; a partir de ahora cada perfil tiene las suyas
try { const c = load(); if (c.favInst === undefined && me === PF.PRINCIPAL) wr(cfgFile, { ...c, favInst: li().filter(i => i.fav).map(i => i.id) }); } catch {}

const favGet = id => PF.favoritas(load()).includes(String(id));
const favSet = (id, on) => wr(cfgFile, PF.ponerFav(load(), String(id), !!on));
const visible = i => PF.visible(i, me, load());

// Intentos de PIN: tras 3 fallos seguidos hay que esperar un poco (por perfil, en memoria)
const fallos = new Map();
function pinVale(p, pin) {
  if (!p.pin) return true;
  const f = fallos.get(p.id) || { n: 0, hasta: 0 };
  if (Date.now() < f.hasta) throw new Error('Demasiados intentos: espera ' + Math.ceil((f.hasta - Date.now()) / 1000) + ' s');
  if (PF.pinComprobar(p.pin, pin, dec)) { fallos.delete(p.id); return true; }
  f.n++; if (f.n >= 3) f.hasta = Date.now() + 5000 * (f.n - 2) ** 2;
  fallos.set(p.id, f);
  throw new Error('PIN incorrecto');
}
const find = id => { const p = PF.load(root).list.find(x => x.id === String(id)); if (!p) throw new Error('Perfil no encontrado'); return p; };
const out = () => {
  const st = PF.load(root), c = load();
  return {
    me, locked, hideOthers: c.hideOthers === true, hiddenInst: Array.isArray(c.hiddenInst) ? c.hiddenInst : [],
    list: st.list.map(p => ({ id: p.id, name: p.name, color: p.color, pin: !!p.pin })),
    insts: li().filter(i => !i.hidden).map(i => ({ id: i.id, name: i.name, owner: i.owner || '' })),
  };
};

ipcMain.handle('perfiles:list', () => out());
ipcMain.handle('perfiles:select', (e, o = {}) => {
  const p = find(o.id); pinVale(p, o.pin);
  if (p.id === me) { locked = false; return { ok: true, same: true }; }
  if (running.size) throw new Error('Cierra Minecraft antes de cambiar de perfil');
  PF.pasoEscribir(root, p.id); PF.menuGuardar(root, me);
  const args = process.argv.slice(1).filter(a => !/^--perfil=/.test(a)); args.push('--perfil=' + p.id);
  app.relaunch({ args });
  setTimeout(() => app.exit(0), 200);
  return { ok: true, relaunch: true };
});
ipcMain.handle('perfiles:add', (e, o = {}) => { PF.agregar(root, o.name, o.color, load()); return out(); });
ipcMain.handle('perfiles:edit', (e, o = {}) => { find(o.id); PF.renombrar(root, o.id, o.name, o.color); return out(); });
ipcMain.handle('perfiles:pin', (e, o = {}) => {
  const p = find(o.id); pinVale(p, o.old);   // para cambiar o quitar un PIN hace falta el actual
  PF.ponerPin(root, p.id, o.pin, enc);
  return out();
});
ipcMain.handle('perfiles:del', (e, o = {}) => {
  const p = find(o.id);
  if (p.id === me) throw new Error('Cambia a otro perfil para poder borrar este');
  pinVale(p, o.pin);
  PF.borrar(root, p.id);
  return out();
});
ipcMain.handle('perfiles:hide', (e, o = {}) => {
  const c = load(), ids = new Set(li().map(i => i.id));
  wr(cfgFile, { ...c, hideOthers: !!o.hideOthers, hiddenInst: [...new Set((Array.isArray(o.hiddenInst) ? o.hiddenInst : []).map(String).filter(x => ids.has(x)))] });
  return out();
});

// Lo que usan otros módulos
Object.assign(R, { perfilId: me, perfilFav: favGet, perfilFavSet: favSet, perfilVisible: visible });
