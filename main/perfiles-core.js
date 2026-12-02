// =====================================================================================
// Nova Launcher · main/perfiles-core.js
// Perfiles por persona en el mismo PC: lógica pura (sin Electron), probada con tests/perfiles.js.
//
// Carpeta de datos (.nova):
//   perfiles.json                  lista de perfiles {id, name, color, pin?}, el último usado y de quién es nova/menu.json
//   perfiles/<id>/                 TODO lo personal de cada perfil: config.json (cuentas, tema, ajustes, instancias favoritas y ocultas),
//                                  stats.json (estadísticas), logros.json (logros) y menu.json (menú de Nova)
//   instances/, versions/, java/…  compartido: las instancias y versiones descargadas no ocupan disco dos veces
// Migración: la primera vez, lo que había pasa a un perfil «Principal» (se COPIA y los originales se dejan, por si vuelves a una versión anterior).
// =====================================================================================
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PRINCIPAL = 'principal';
const COLORS = ['#2ee06f', '#4fa8ff', '#ff9f2e', '#a78bfa', '#f472b6', '#22d3ee', '#f5c542', '#ef4444'];
const PERSONAL = ['config.json', 'config.json.bak', 'stats.json', 'logros.json'];   // lo que se copia al migrar (menu.json va aparte, desde nova/)
const MAXP = 12;

const listFile = root => path.join(root, 'perfiles.json');
const dirOf = (root, id) => path.join(root, 'perfiles', String(id).replace(/[^a-z0-9-]/g, ''));
const novaMenu = root => path.join(root, 'nova', 'menu.json');

function rj(f, d) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } }
function wj(f, o) {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const t = f + '.tmp';
  fs.writeFileSync(t, JSON.stringify(o, null, 1));
  fs.renameSync(t, f);
}

/** Nombre válido: de 1 a 20 caracteres, sin caracteres de control. */
function nombreOk(n) { n = String(n == null ? '' : n).replace(/\s+/g, ' ').trim(); return n.length >= 1 && n.length <= 20 && !/[\u0000-\u001f<>]/.test(n) ? n : ''; }
/** Id para un nombre: letras y números en minúsculas, sin repetir los que ya hay. */
function idPara(name, usados) {
  let b = String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 20) || 'perfil';
  let id = b, i = 2; const u = new Set(usados);
  while (u.has(id)) id = b.slice(0, 17) + '-' + i++;
  return id;
}

/** Lee perfiles.json y lo deja coherente (al menos «Principal», ids únicos y válidos, color elegido). */
function clean(o) {
  o = o && typeof o === 'object' ? o : {};
  const seen = new Set(), list = [];
  for (const p of Array.isArray(o.list) ? o.list : []) {
    if (!p || typeof p !== 'object') continue;
    const id = String(p.id || '').replace(/[^a-z0-9-]/g, '');
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const e = { id, name: nombreOk(p.name) || (id === PRINCIPAL ? 'Principal' : id), color: COLORS.includes(p.color) ? p.color : COLORS[list.length % COLORS.length] };
    if (typeof p.pin === 'string' && p.pin) e.pin = p.pin;
    list.push(e);
  }
  if (!list.length) list.push({ id: PRINCIPAL, name: 'Principal', color: COLORS[0] });
  const last = list.some(p => p.id === o.last) ? o.last : list[0].id;
  const menuOwner = list.some(p => p.id === o.menuOwner) ? o.menuOwner : '';
  return { v: 1, list, last, menuOwner };
}

const load = root => clean(rj(listFile(root), null));
const save = (root, st) => wj(listFile(root), clean(st));

/** Crea perfiles.json con el perfil «Principal» si no existe y le pasa lo que había. Se puede llamar muchas veces. Devuelve el estado. */
function migrate(root) {
  fs.mkdirSync(root, { recursive: true });
  let st;
  if (!fs.existsSync(listFile(root))) {
    st = clean(null);
    const d = dirOf(root, PRINCIPAL);
    fs.mkdirSync(d, { recursive: true });
    for (const n of PERSONAL) {
      const src = path.join(root, n), dst = path.join(d, n);
      try { if (fs.existsSync(src) && !fs.existsSync(dst)) fs.copyFileSync(src, dst); } catch {}
    }
    try { if (fs.existsSync(novaMenu(root)) && !fs.existsSync(path.join(d, 'menu.json'))) fs.copyFileSync(novaMenu(root), path.join(d, 'menu.json')); } catch {}
    st.menuOwner = PRINCIPAL;   // nova/menu.json ya es el suyo
    save(root, st);
  } else st = load(root);
  for (const p of st.list) fs.mkdirSync(dirOf(root, p.id), { recursive: true });
  return st;
}

// ---- Paso de un perfil a otro: el launcher se reinicia con --perfil=<id>; un archivo de un solo uso evita pedir el PIN otra vez ----
const pasoFile = root => path.join(root, 'perfiles', '.paso');
function pasoEscribir(root, id, now = Date.now()) { wj(pasoFile(root), { id: String(id), t: now }); }
function pasoLeer(root, id, now = Date.now()) {
  const f = pasoFile(root), o = rj(f, null);
  try { fs.rmSync(f, { force: true }); } catch {}
  return !!o && o.id === id && now - (+o.t || 0) >= 0 && now - (+o.t || 0) < 30000;
}

/**
 * Elige el perfil de este arranque: el de --perfil=<id> si existe; si no, el último usado.
 * `locked`: hay que pasar por el selector (más de un perfil o el perfil tiene PIN) salvo que se venga de un cambio de perfil ya confirmado.
 */
function boot(root, argv = [], now = Date.now()) {
  const st = migrate(root);
  const a = (argv || []).find(x => /^--perfil=/.test(String(x)));
  const want = a ? String(a).slice(9) : '';
  const id = st.list.some(p => p.id === want) ? want : st.last;
  const viaPaso = pasoLeer(root, id, now);
  const p = st.list.find(x => x.id === id);
  const locked = !viaPaso && (st.list.length > 1 || !!p.pin);
  if (st.last !== id) { st.last = id; save(root, st); }
  return { id, dir: dirOf(root, id), locked, state: st };
}

// ---- PIN de 4 cifras. enc/dec = cifrado del sistema (safeStorage): 'e:' + base64. Sin él, un hash con sal (scrypt): 'h:' + sal + ':' + hash ----
const pinOk = p => /^\d{4}$/.test(String(p == null ? '' : p));
function pinHacer(pin, enc) {
  if (!pinOk(pin)) throw new Error('El PIN debe tener 4 cifras');
  if (enc) { try { const b = enc(String(pin)); if (b) return 'e:' + Buffer.from(b).toString('base64'); } catch {} }
  const s = crypto.randomBytes(16);
  return 'h:' + s.toString('hex') + ':' + crypto.scryptSync(String(pin), s, 32).toString('hex');
}
function pinComprobar(guardado, pin, dec) {
  if (!guardado) return true;
  if (!pinOk(pin)) return false;
  try {
    if (guardado.startsWith('e:')) { const t = dec ? dec(Buffer.from(guardado.slice(2), 'base64')) : null; return typeof t === 'string' && t.length === 4 && crypto.timingSafeEqual(Buffer.from(t), Buffer.from(String(pin))); }
    if (guardado.startsWith('h:')) { const [, s, h] = guardado.split(':'); return crypto.timingSafeEqual(crypto.scryptSync(String(pin), Buffer.from(s, 'hex'), 32), Buffer.from(h, 'hex')); }
  } catch {}
  return false;
}

// ---- Altas, cambios y bajas ----
/** Configuración inicial de un perfil nuevo: idioma y tema del que lo crea, y una cuenta sin conexión con su nombre (si vale). */
function configNueva(name, base) {
  base = base && typeof base === 'object' ? base : {};
  const c = { setupDone: true };
  for (const k of ['lang', 'theme', 'accent', 'seenVersion', 'channel']) if (base[k] !== undefined) c[k] = base[k];
  const nick = String(name).replace(/[^A-Za-z0-9_]/g, '');
  const user = nick.length >= 3 ? nick.slice(0, 16) : 'Jugador';
  c.accounts = [{ id: 'off1', type: 'offline', name: user }];
  c.activeAccount = 'off1'; c.username = user;
  return c;
}
function agregar(root, name, color, baseCfg) {
  const n = nombreOk(name); if (!n) throw new Error('Escribe un nombre de 1 a 20 caracteres');
  const st = load(root);
  if (st.list.length >= MAXP) throw new Error('Hay demasiados perfiles (máximo 12)');
  if (st.list.some(p => p.name.toLowerCase() === n.toLowerCase())) throw new Error('Ya hay un perfil con ese nombre');
  const id = idPara(n, st.list.map(p => p.id));
  st.list.push({ id, name: n, color: COLORS.includes(color) ? color : COLORS[st.list.length % COLORS.length] });
  fs.mkdirSync(dirOf(root, id), { recursive: true });
  wj(path.join(dirOf(root, id), 'config.json'), configNueva(n, baseCfg));
  save(root, st);
  return id;
}
function renombrar(root, id, name, color) {
  const st = load(root), p = st.list.find(x => x.id === id); if (!p) throw new Error('Perfil no encontrado');
  if (name !== undefined) {
    const n = nombreOk(name); if (!n) throw new Error('Escribe un nombre de 1 a 20 caracteres');
    if (st.list.some(x => x.id !== id && x.name.toLowerCase() === n.toLowerCase())) throw new Error('Ya hay un perfil con ese nombre');
    p.name = n;
  }
  if (color && COLORS.includes(color)) p.color = color;
  save(root, st);
}
function ponerPin(root, id, pin, enc) {
  const st = load(root), p = st.list.find(x => x.id === id); if (!p) throw new Error('Perfil no encontrado');
  if (pin == null || pin === '') delete p.pin; else p.pin = pinHacer(pin, enc);
  save(root, st);
}
function borrar(root, id) {
  const st = load(root);
  if (st.list.length <= 1) throw new Error('Debe quedar al menos un perfil');
  if (!st.list.some(p => p.id === id)) throw new Error('Perfil no encontrado');
  st.list = st.list.filter(p => p.id !== id);
  if (st.last === id) st.last = st.list[0].id;
  if (st.menuOwner === id) st.menuOwner = '';
  save(root, st);
  try { fs.rmSync(dirOf(root, id), { recursive: true, force: true }); } catch {}
}

// ---- Qué instancias ve cada perfil ----
/** ¿Se enseña esta instancia al perfil `pid` con su config `cfg`? (las instancias son de todos, pero cada perfil puede ocultarlas) */
function visible(ins, pid, cfg) {
  if (!ins || ins.hidden) return false;
  cfg = cfg || {};
  if (Array.isArray(cfg.hiddenInst) && cfg.hiddenInst.includes(ins.id)) return false;
  if (cfg.hideOthers === true && ins.owner && ins.owner !== pid) return false;
  return true;
}
const favoritas = cfg => (cfg && Array.isArray(cfg.favInst) ? cfg.favInst.filter(x => typeof x === 'string') : []);
function ponerFav(cfg, id, on) {
  const f = new Set(favoritas(cfg)); if (on) f.add(id); else f.delete(id);
  return { ...cfg, favInst: [...f] };
}

// ---- nova/menu.json (el del mod) es de un perfil a la vez: se guarda en su carpeta al cambiar y se pone el del perfil activo ----
function menuGuardar(root, id) {
  try { if (id && fs.existsSync(novaMenu(root))) { fs.mkdirSync(dirOf(root, id), { recursive: true }); fs.copyFileSync(novaMenu(root), path.join(dirOf(root, id), 'menu.json')); } } catch {}
}
function menuPoner(root, id) {
  try {
    const src = path.join(dirOf(root, id), 'menu.json');
    if (fs.existsSync(src)) { fs.mkdirSync(path.dirname(novaMenu(root)), { recursive: true }); fs.copyFileSync(src, novaMenu(root)); }
    else fs.rmSync(novaMenu(root), { force: true });
  } catch {}
}
/** Deja nova/menu.json con el menú del perfil activo (guardando antes el del anterior dueño). */
function menuSincronizar(root, id) {
  const st = load(root);
  if (st.menuOwner === id) return false;
  if (st.menuOwner) menuGuardar(root, st.menuOwner);
  menuPoner(root, id);
  st.menuOwner = id; save(root, st);
  return true;
}

module.exports = { PRINCIPAL, COLORS, dirOf, idPara, clean, load, save, migrate, boot, pasoEscribir, pasoLeer, pinOk, pinHacer, pinComprobar, agregar, renombrar, ponerPin, borrar, visible, favoritas, ponerFav, menuGuardar, menuSincronizar };
