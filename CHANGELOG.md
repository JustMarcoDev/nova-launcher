# Historial de actualizaciones

Todo lo que cambia en cada versión de Nova Launcher y del menú de Nova (el mod), de la más nueva a la más antigua. La misma lista aparece dentro de la app, en **Ajustes → Acerca de**, y el flujo de publicación copia la entrada de cada versión a las notas de su release. Al sacar una versión nueva, añade su entrada `### x.y.z — Título` **al principio** de la lista.


### 0.2.20-beta.6 · Logros en el juego, perfil, perfiles por persona y ayuda

**Añadido**
- Logros en el juego: el menú de Nova (título y pausa) tiene el botón «Logros» con una cuadrícula, filtros por categoría y rareza, barra de progreso global y el platino arriba. Los secretos salen como «???» hasta conseguirlos. El launcher escribe nova/logros.json al abrir el juego y con cada logro nuevo; el mod solo lo lee si cambió y fuera del hilo de render.
- Pestaña «Perfil»: tu skin en 3D, nombre, horas totales, instancia y versión más jugadas, logros y platino. Eliges 3 logros favoritos (se guardan por cuenta) y el botón «Compartir» genera una imagen de 1080×1350 con el logo de Nova para copiar o guardar. Funciona sin conexión.
- Perfiles por persona en el mismo PC: cada perfil tiene su carpeta con cuentas, tema, ajustes, menú de Nova, logros, estadísticas e instancias favoritas. Las instancias y versiones descargadas se comparten (no ocupan disco dos veces) y cada perfil puede ocultar las de los demás. Selector al abrir el launcher, PIN opcional de 4 cifras, botón «Cambiar de perfil» en la barra superior y gestión en Ajustes. Lo que había se migra a un perfil «Principal» sin perder nada.
- Pestaña «Ayuda» con buscador y los problemas típicos (Java, gráfica integrada, antivirus/SmartScreen, sin conexión, falta de RAM, mod incompatible, el juego se cierra al abrir y menú de Nova en modo seguro), cada uno con causa y pasos. Se puede actualizar a distancia con un ayuda.json firmado. El análisis de cierres y el Diagnóstico enlazan con «Cómo arreglarlo» a la entrada de la causa detectada.

**Ten en cuenta**
- El PIN es una puerta del launcher, no cifra los archivos del disco.
- Las estadísticas siguen siendo del PC: las sesiones antiguas (sin cuenta guardada) cuentan para todas las cuentas en el Perfil.
- Al cambiar de perfil el launcher se reinicia con el otro perfil.

### 0.2.20-beta.5 · Animaciones más rápidas

**Mejorado**
- Animaciones mucho más rápidas en todo el launcher: el efecto al pasar el ratón por encima (tarjetas, filas, botones, chips, barra lateral) responde casi al instante, y los cambios de pestaña, las entradas escalonadas y los desplegables duran aproximadamente la mitad.
- Lanzar: al cambiar entre Nova, Fabric, Forge y NeoForge (y entre tipos de versión) una píldora se desliza hasta la opción elegida, el texto «Minecraft … con …» entra con una transición y el botón de jugar da un pequeño pulso.

### 0.2.20-beta.4 · Arranque más fiable y selector de versión

**Mejorado**
- Más fiabilidad al lanzar en Nova (vanilla): un doble clic en «Lanzar» ya no arranca dos preparaciones a la vez; los jars del menú de Nova y las librerías de Fabric se copian de forma atómica (nunca quedan a medias); y si falla la red o un archivo al preparar el juego, se reintenta una vez solo.
- Si el menú de Nova falla en los primeros 45 s, se guarda el informe y se abre Minecraft normal (modo seguro) en vez de quedarse en error.
- Limpieza automática antes de jugar: restos de descargas cortadas (.dl/.tmp), jars del menú de versiones antiguas y la carpeta temporal de preparación.
- Selector de versión del botón Lanzar rediseñado: cabecera con lo elegido, cargador y tipo de versión como controles segmentados (ya no se parten en dos líneas), lista de versiones más clara y botones de acción nuevos.

### 0.2.20-beta.3 · Lista de versiones del botón Jugar

**Arreglado**
- Arreglado: en el desplegable del botón de lanzar, el selector «Versión» solo mostraba la versión actual y no dejaba cambiarla. Ahora se actualiza en cuanto llega la lista y vuelve a mostrar el listado filtrado por cargador y tipo de versión.

### 0.2.20-beta.2 · Iconos y avisos del mod

**Mejorado**
- Todos los iconos del mod redibujados con un estilo único (contorno con relleno suave y el mismo grosor): usuario, amigos, papelera, carpeta, servidor, mods, escudo, reloj, brújula, interruptores y teclas.
- Iconos nuevos: descarga, actualización, trofeo, estrella, cámara y campana.
- Avisos del mod rediseñados: tarjeta con sombra, degradado y una placa con icono del color de cada tipo (descarga azul, actualización verde, copia de seguridad turquesa, logro dorado y platino celeste), con el texto más grande y una barra de tiempo fina.
- El aviso de captura usa el mismo fondo nuevo, y los logros llevan un destello al entrar (el platino sigue brillando).

### 0.2.20-beta.1 · Editor del HUD

**Mejorado**
- Editor del HUD rediseñado: en «Elementos», cada elemento es ahora una tarjeta con su icono, un nombre, una descripción breve y un interruptor (FPS, CPS, Coords, Teclas, Estado, Armadura, Pociones, Reloj, Brújula y Sesión). El panel es algo más ancho y arriba muestra cuántos elementos hay activos.
- En el HUD, el número de FPS cambia de color según tu objetivo de FPS (verde, amarillo o rojo) y la unidad («FPS», «CPS») se ve más apagada.

**Arreglado**
- En el editor del HUD ya no chocan los textos: el título y la pista salían dos veces y se pisaban con las pestañas. La pista ahora aparece solo en «Elementos».
- La X para quitar un elemento y la esquina para cambiar su tamaño salen fuera del elemento (ya no tapan sus números) y no se pisan entre sí; el recuadro de cada elemento es redondeado.

### 0.2.19 · Limpieza y rendimiento

**Mejorado**
- El launcher abre más rápido: las librerías de la cuenta de Microsoft y de Minecraft solo se cargan al iniciar sesión o jugar, y la pantalla de inicio ya no espera a la lista de versiones de Mojang (se carga a la vez que lo demás y aparece al terminar).
- Limpieza general del código del launcher: revisado todo y unificados los trozos repetidos (ruta de la app, dirección del servidor de estadísticas, errores de descarga, carpeta raíz de los zip, hash de mods, validación de skins, guardado de fondos).
- Estilos más ordenados: reglas repetidas de instancias, mods y ventanas fusionadas en una sola.

**Quitado**
- Código sin usar: un aviso interno que nadie escuchaba, funciones que solo se compartían sin necesidad entre módulos y un icono que no se usaba.

**Arreglado**
- Algunos textos usaban un color de tema sin definir y salían con el color heredado: ahora usan el color de texto del tema.
- En Estadísticas, las tarjetas de la fila de abajo entran escalonadas como estaba pensado (había reglas que se pisaban).

### 0.2.19-beta.4 · Logros de Minecraft y acceso directo del escritorio

**Añadido**
- Logros de Minecraft: 64 avances normales del juego (Historia, Nether, El End, Aventura y Granja, algunos «ocultos» que no enseñan el nombre hasta conseguirlos) en una sección nueva de Logros. Solo cuentan con el menú de Nova (Vanilla o Fabric, 1.20 o superior), en mundos de un jugador y desde esta beta. No cuentan para el platino. Al conseguir uno sale el aviso dentro del juego; Minecraft guarda el progreso al autoguardar o al salir del mundo, así que puede tardar un poco.

**Arreglado**
- El acceso directo del escritorio ya no se vuelve a crear en cada actualización: solo se crea la primera vez (si lo borras, no vuelve). El instalador tampoco lo recrea al actualizar y limpia copias repetidas del tipo «Nova Launcher (2)».
- Si el launcher está instalado «para todos los usuarios» (carpeta Archivos de programa), el aviso de actualización explica que por eso Windows pide administrador y cómo evitarlo (instalar con «Solo para mí»). Una instalación «solo para mí» no lo pide.

### 0.2.19-beta.3 · Logros ampliados (85 + platino), pantallas de carga y todo a cero

**Añadido**
- Logros ampliados a 85 más el platino: Jugar 25, Instancias 16, Mods y modpacks 12, Servidores 8, Capturas 8, Personalización 8 y Cuidado del launcher 8.
- Pantalla de carga (la misma de Skin y Estadísticas) en Logros, Instancias, Mundos, Mods y Versiones.

**Mejorado**
- Cada pestaña carga su contenido solo cuando entras en ella: Instancias y Versiones ya no se pintan en segundo plano.
- El botón «Pegar enlace de modpack» del desplegable de «Lanzar juego» ya cabe dentro del desplegable.
- Los logros y las estadísticas empiezan de cero en esta beta: solo cuenta lo que hagas a partir de ahora (las capturas anteriores tampoco cuentan).

**Quitado**
- Los logros «Obsesionado con los FPS» y «Curioso», y sus textos de traducción sin uso.

### 0.2.19-beta.2 · Logros del launcher, Optimizar FPS y animaciones más suaves

**Añadido**
- Nueva pestaña «Logros» con 63 logros en 8 categorías (jugar, instancias, mods, servidores, capturas, personalización, rendimiento y cuidado del launcher), 2 secretos y 1 platino que se consigue al tener todos los demás. Cada logro enseña su progreso.
- Al conseguir un logro sale una tarjeta en el launcher y, si estás jugando con el menú de Nova, también dentro del juego, arriba a la derecha y con estilo de logro de Minecraft (el platino con destello). El texto sale en el idioma del launcher.
- «Compartir modpack» ahora está en cada instancia de la lista, y el desplegable de «Lanzar juego» tiene «Pegar enlace de modpack»: crea la instancia con todos sus mods al terminar de descargarlos.
- Nuevo botón «Optimizar FPS» en las opciones de la instancia: instala los mods de rendimiento de su cargador que falten (Sodium, Lithium, FerriteCore, ImmediatelyFast, EntityCulling y ModernFix en Fabric; Embeddium o Sodium, FerriteCore, ModernFix y EntityCulling en Forge y NeoForge) y baja ajustes de vídeo pesados de options.txt. Solo baja, nunca sube, y guarda options.nova-antes.txt.

**Mejorado**
- Animaciones del menú de Nova más suaves: el brillo de los botones, el fundido del título y del fondo, los avisos y el aviso del Modo FPS usan curvas de entrada y salida en vez de movimientos lineales (se respeta «reducir movimiento»).

**Quitado**
- Código sin uso: una función del mod, una constante y una variable del launcher.

### 0.2.19-beta.1 — Comparte modpacks con un enlace

- **Compartir modpack** (`main/pack.js` `share:make`, `main/pack-core.js`, `js/compartir.js`): botón en las opciones de la instancia. El manifiesto lleva nombre, versión de Minecraft, cargador y su versión, RAM, icono (nombre y color del icono de la instancia) y, por archivo, tipo (mod, textura o shader), id de proyecto y de versión de Modrinth y sha1. Se comprime (deflate + base64url) y se ofrece como `nova://pack?d=…` y como `https://justmarcodev.github.io/nova-launcher-web/pack#…`. Nunca incluye mundos, cuentas ni `options.txt`. Lo que Modrinth no reconoce por su sha1 (jar propios o de CurseForge) se queda fuera y se avisa. El icono de una instancia es un icono de la lista, no una imagen, así que no hay imagen de ≤ 32 KB que incluir.
- **Abrir enlaces** (`main/pack.js`, `main/base.js`): `nova://` se registra con `app.setAsDefaultProtocolClient`; llega por `second-instance` (Windows/Linux), `open-url` (macOS) o por los argumentos del primer arranque. Validación estricta en `pack-core.js`: máx. 200 000 caracteres, 400 000 bytes descomprimidos (contra bombas de compresión), 800 archivos, ids de Modrinth de 8 caracteres, sha1 en hexadecimal, versión y cargador con formato fijo y solo campos conocidos. De un enlace solo se usan ids y huellas: las direcciones y los nombres de archivo salen de Modrinth (solo `cdn.modrinth.com`) y la huella debe coincidir.
- **Añadir modpack** (Instancias): pegar enlace o código, elegir `.mrpack` o `.zip` de Nova, o buscar modpacks en Modrinth. Vista previa con nombre, versión, cargador, número de mods, tamaño estimado y lo que falta; después se instala con la cola de descargas de siempre (reintentos, mirrors, sha1/sha512) y barra de progreso. Si ya existe una instancia con ese nombre: reemplazarla (antes se copian sus mundos y solo se borra si la nueva se instaló) o crear una copia.
- **Página del enlace** (`web/pack/index.html`): intenta abrir `nova://` y, si no hay launcher, ofrece descargarlo. Hay que publicarla en la web de Nova como `/pack/`; no se empaqueta en el instalador.
- **Pruebas** (`tests/pack.js`): ida y vuelta del manifiesto, enlaces manipulados, cortados, demasiado grandes o con esquemas no permitidos, y recuento exacto de la vista previa.

### 0.2.18 — Versión estable: ajustes más claros, modo streamer con overlay, historial por canal, fondo propio en el menú de Nova y limpieza del código

- **Revisión completa antes de la estable**: barrido de código sin uso (ESLint, búsqueda de funciones, IPC y claves de configuración sin referencias) y de código repetido (jscpd): solo había un par de bloques repetidos en `main/errores.js` (`installId`/`usageId`), ahora unificados en `randomId`. Se quitan 53 textos de traducción sin uso.
- **Privacidad**: revisado que el repositorio no contiene claves, rutas de usuario, IPs ni datos personales; los informes de error borran IPs, rutas, tokens y nombres; el overlay del streamer solo escucha en `127.0.0.1`; el Worker usa la IP solo en memoria para limitar peticiones.

### 0.2.18-beta.14 — Actualizar sin pantalla de instalación

- **Quitada la pantalla de carga del instalador** (`main/actualizaciones.js`): `upd:install` vuelve a `quitAndInstall(true, true)` (instalación silenciosa y reapertura) y el respaldo manual vuelve a pasar `/S`. Deshace el cambio de la beta.12.

### 0.2.18-beta.13 — Aviso antes de reiniciar y un hueco menos en Ajustes

- **Reinicio con confirmación** (`js/ajustes.js` `askRestart`/`restartApply`, IPC `app:restart`): canal de actualizaciones (en ambos sentidos), aceleración por hardware y modo bajo consumo muestran un aviso con «Aceptar»/«Rechazar». Rechazar deja el ajuste como estaba; aceptar lo guarda y relanza el launcher. Con una partida abierta el cambio se guarda pero no se reinicia. Se quita el reinicio automático de `cfg:set`.
- **Hueco en blanco**: `#bnx` (resultado de «Probar rendimiento») se oculta mientras está vacío.

### 0.2.18-beta.12 — Actualizar con pantalla de progreso y arranque más ágil

- **Instalación con progreso** (`main/actualizaciones.js`): `upd:install` usa `quitAndInstall(false, true)` en vez de la instalación silenciosa, así el instalador NSIS muestra su pantalla «Instalando…» y relanza el launcher. El respaldo manual ya no pasa `/S`. Sin probar en un Windows real desde el entorno de desarrollo.
- **Reinicio al pasar a Beta** (`main/ventana.js` `cfg:set`): al cambiar de Estable a Beta el launcher se relanza; si hay una partida en marcha no se reinicia.
- **Arranque del juego**: `javaFor` usa primero `java-cache.json` y el Java ya instalado, sin pedir el manifiesto de versiones a la red en cada partida.

### 0.2.18-beta.11 — Historial según el canal, fondo propio en el menú de Nova y menos ajustes

- **Historial por canal** (`js/ajustes.js` `clhVista`, `scripts/release-notes.js`): con el canal **Beta** se ve el historial completo (betas y oficiales). Con el canal **Estable** solo salen las versiones oficiales y cada una trae dentro lo de todas sus betas (mezcladas por categoría en la app, sin repetir líneas; en las notas de la release, bajo «Y todo lo que llegó durante las betas»). Las betas de una versión que aún no tiene estable no aparecen. Cambiar de canal actualiza la lista al momento y «Novedades» enseña la primera entrada de tu vista. Las notas de una beta siguen llevando solo su entrada. `tests/historial.js`.
- **Línea bajo «Arreglado»**: la categoría usaba la clase `.f`, que ya existe como fila de formulario (con `border-bottom`, relleno y `display:flex`); ahora es `.ct.fx`.
- **Ajustes → Menú de Nova → Fondo del menú**: botón «+ Añadir fondo…» (`nmenu:addbg` → `novaPickBg`, el mismo selector que usa el mod): copia la imagen o el vídeo a `nova/fondos`, lo elige como fondo y actualiza la lista; el mod lo convierte solo.
- **Quitado el editor del HUD del launcher** (último ajuste de Menú de Nova): lienzo, exportar/importar y copiar/pegar código, junto con sus IPC (`nmenu:shot`, `nmenu:export`, `nmenu:import`), su CSS y el código asociado. Se mantienen los perfiles del HUD por servidor y todo lo demás; el HUD se sigue editando dentro del juego.

### 0.2.18-beta.10 — Posición y tamaño del panel del streamer, y diagnóstico de cierres arreglado

- **Streamer → Posición del panel** (`stPos`: arriba/abajo × izquierda/centro/derecha) **y Tamaño del panel** (`stScale`, 50–200 %): se incluyen en el enlace de OBS (`?pos=br&scale=1.5`; los valores por defecto se omiten). El overlay entiende `pos=tl|tc|tr|bl|bc|br` (`main/streamer.js`, `posOf`); un valor raro cae en arriba a la izquierda. Comprobado en un navegador con las 6 posiciones y con zoom.
- **Diagnóstico de cierres** (`main/juego.js`, `diagnose`): la causa «Problema gráfico» se activaba con la palabra `OpenGL` suelta, que sale en el registro normal de cualquier arranque (`Using graphics backend OpenGL, using drivers…`), así que casi cualquier cierre se achacaba a la gráfica y se pedía actualizar drivers. También afectaba a «Revisión» de la última partida. Ahora solo cuenta un error gráfico real (GLFW, formato de píxel, `opengl32.dll`, módulos de driver nvoglv/atio/ig…icd).
- **Fallos nativos**: si Java escribe «Problematic frame: C [módulo.dll…]» se reparte entre gráfica (módulos de driver) y «Fallo nativo de Java» (otro módulo). Si no hay error en el registro, el aviso dice «Cierre brusco» o «Causa desconocida» con el código de salida (en hexadecimal, p. ej. `0xC0000005`).
- **Pruebas**: `tests/diagnostico.js` (con el registro real de un usuario con RTX 5060, que antes daba «gpu»).

### 0.2.18-beta.9 — Streamer más limpio y overlay comprobado

- **Ajustes → Streamer** (`js/ajustes.js`, `css/style.css`): quitado el panel «Diseños del overlay» (y su CSS y el botón de copiar enlace por diseño). El enlace de OBS lleva el diseño de tarjeta; `?estilo=barra|esquina` sigue funcionando en el servidor si se escribe a mano.
- **Dirección para OBS**: el icono de la fila ahora es el logo de Nova.
- **Cabeza del overlay** (`main/streamer.js`): se manda el recorte de 8×8 sin redimensionar (Electron solo admite calidad good/better/best y `pixelated` no existía, así que salía borrosa); el CSS la agranda con `image-rendering:pixelated`.
- **Comprobación del overlay** con el servidor real y un navegador: oculto sin juego, aparece al empezar, cambia el servidor, enseña u oculta IP y sesión según los ajustes, contador de sesión, se apaga al cerrar, demo y los tres diseños. No probado con Minecraft ni OBS reales.

### 0.2.18-beta.8 — Overlay de streamer funcional y sus ajustes

- **Ajustes → Streamer**: cabeza de la skin equipada en el launcher, nombre del servidor, IP del servidor (apagada por defecto, `stIp`), sesión y versión con lanzador (`stVer`, ahora encendido por defecto). Se quita el ajuste de FPS.
- **El overlay ya no depende del mod** (`main/streamer.js`): antes solo se llenaba si el jugador activaba el modo streamer del mod (F7) y el mod escribía `estado.json`. Ahora el launcher apunta la partida al lanzarla (`R.streamerGame`: jugador, versión, lanzador, hora de inicio, servidor) y lee cada línea del registro: «Connecting to host, puerto» cambia el servidor (el nombre sale de `servers.dat` de la instancia, de Mis servidores o, si no hay, la dirección) y «Starting integrated minecraft server» pone «Un jugador». Si el mod escribió `estado.json` durante esta partida (`ts` ≥ inicio) completa el nombre del servidor y los FPS; un `estado.json` de otra partida se ignora.
- **Lanzador**: Vanilla con el menú → «Nova», Fabric con el menú → «Fabric + Nova», y Forge, NeoForge o Quilt tal cual (sin menú de Nova: Vanilla/Fabric).
- **En vivo**: los ajustes los lee el overlay desde el launcher, así que no hay que volver a copiar el enlace al cambiarlos; la sesión es un contador local (h:mm:ss); la IP solo viaja en `/estado` si el ajuste está encendido. `?demo=1` enseña datos de ejemplo (el botón «Abrir en el navegador» lo usa cuando no hay juego). `head=0`, `server=0`, `time=0`, `ver=0` siguen sirviendo para esconder cosas en una escena, y `fps=1` muestra los FPS si el mod los da.
- **Límite**: sin el mod, al salir de un servidor al menú el launcher no se entera (no hay línea en el registro) y sigue mostrando el último hasta que entres a otro o a un mundo; con el mod activo y su `estado.json` al día sí se apaga. Probado con tests y navegador, no con Minecraft real.

### 0.2.18-beta.7 — Modo streamer más simple

- **Streamer** (`js/ajustes.js`): quitados los ajustes **Puerto**, **Diseño por defecto**, **Tamaño del overlay** y **Opacidad**. El puerto sigue siendo 7777 (quien ya lo había cambiado conserva el suyo, `streamerPort` se sigue respetando), cada diseño tiene su propio botón de copiar enlace, y el tamaño y la opacidad se ajustan en OBS (también siguen funcionando `scale=` y `op=` en la dirección si se escriben a mano).
- Se mantienen: activar el overlay, la dirección y los diseños, qué mostrar (cabeza, FPS, servidor, tiempo, versión) y el color.

### 0.2.18-beta.6 — Cargas en Servidores y Estadísticas, y copiar capturas

- **Servidores** (`js/servidores.js`): pantalla de carga («Comprobando servidores…», la misma de Skins) hasta que llega el estado online/offline y los jugadores; mientras tanto cada servidor muestra un brillo y un punto que late, y el dato aparece con un fundido.
- **Estadísticas** (`js/estadisticas.js`): mini pantalla de carga (mínimo 0,55 s para que no parpadee) y, al terminar, las tarjetas, las barras del gráfico y las cifras grandes (que cuentan desde 0) se animan con suavidad. Al cambiar de periodo o al hacer una captura se actualiza sin pantalla de carga. Respeta «reducir movimiento».
- **Capturas → Copiar**: `shots:copy` reintenta hasta 4 veces si el portapapeles está ocupado y, si aun así falla, el panel pide los bytes (`shots:bytes`), los decodifica y los copia como PNG (`shotCopyAlt`).
- **Límite**: el error de copiar no se pudo reproducir aquí (no hay Windows/Electron real); el arreglo cubre las causas probables (portapapeles ocupado o imagen que Electron no lee).

### 0.2.18-beta.5 — Fondo del launcher sincronizado con el menú de Nova

- **Ajustes → Interfaz y fondo**: nuevo interruptor «Usar el fondo del menú de Nova» (`bgSync`). Si está activo, el launcher muestra el fondo elegido en el mod (imagen o vídeo de `nova/fondos`, o el agujero negro).
- **Cómo funciona**: `main/fondo-menu.js` (`fondoInfo`) traduce `nova/menu.json` a `hole`/`image`/`video`; IPC `nmenu:bg`; el renderer lo aplica en `js/agujero-negro.js` (`fondoSync`) al activarlo, al volver a la ventana y al cambiarlo en «Menú de Nova». Con «reducir movimiento» el vídeo se pausa.
- **Límites**: Nebulosa y Earth (`.nvb`) solo las reproduce el mod, y mkv/avi no se pueden mostrar: en el launcher salen como agujero negro. Probado con tests (`tests/fondo.js`) y una imagen en el navegador; no con vídeos reales.

### 0.2.18-beta.4 — TikTok con su enlace y limpieza del código sin uso

- **Redes** (`js/social.js`): el enlace de TikTok ya apunta a https://www.tiktok.com/@justmarcodev.
- **Código muerto eliminado** (sin cambios de comportamiento): el IPC `gpu:info` y su `gpuInfo` del preload (nadie los llamaba), `scrubReport` de `R`, variables y constantes sin uso en `main/benchmark.js`, `instancias.js`, `mod-nova.js`, `mundos.js` y `streamer.js`, los ajustes por defecto `greet` y `reopen`, el vídeo `bgv` (apuntaba a un archivo que no existe) y cuatro iconos SVG sin usar (`b-discord`, `b-x`, `b-youtube`, `i-music`).
- **Traducciones**: borradas 83 entradas de `lang/*.js` de ajustes que ya no existen (nube, ZGC, volver a una versión anterior, fondos del menú, desinstalación antigua, etc.).
- **Barrido**: funciones sin llamadas, clases e ids de CSS sin usar, canales IPC, archivos sin referencias y dependencias de `package.json`: no hay nada más sin uso.

### 0.2.18-beta.3 — Mundos con total, 15 servidores más, TikTok en Redes y un launcher más claro

- **Redes** (`js/social.js`): TikTok sustituye a YouTube (el enlace queda vacío, «Próximamente», hasta tenerlo).
- **Mundos** (`js/mundos.js`, `index.html`): total de mundos y de instancias arriba a la derecha (`#mut`) y más separación entre filas (`#mul`).
- **Servidores** (`js/servidores.js`): 15 más (Minehut, Manacube, Mineland, Shotbow, Origin Realms, BlocksMC, JartexNetwork, Rinaorc, EarthMC, DonutSMP, MineMalia, Cytooxien, GommeHD, DemocracyCraft y BedWars Practice); descripción de hasta 3 líneas. Las direcciones están puestas de memoria y no se han comprobado una a una.
- **Mods y modpacks** (`js/mods.js`): icono de relleno con la inicial, descripción de 3 líneas, botón «Instalar» más claro y más aire en las tarjetas.
- **General**: subtítulo explicativo en Versiones, Mods y modpacks, Ajustes y Redes.

### 0.2.18-beta.2 — Menos ajustes, más claros: lo que antes era opcional ahora funciona solo

- **Interfaz y Fondo, juntos** (`js/ajustes.js`): un solo apartado «Interfaz y fondo».
- **Rendimiento**: quitados Recolector de memoria (se elimina también la recomendación de ZGC de la prueba de rendimiento y su código en `main/juego.js`), Animación de entrada (siempre activa salvo «Reducir animaciones»), Buscar actualizaciones al abrir, Descargar actualizaciones automáticamente y Ventana de aviso de actualización (siempre automáticos), y Ahorrar recursos mientras juegas (hacía lo mismo que el Modo juego; ahora siempre activo).
- **Accesibilidad**: quitados Otra tipografía, Tamaño de texto e interfaz (siempre 100 %; el mod recibe 100) y Resaltar el foco del teclado (siempre desactivado; se elimina su CSS).
- **Interfaz**: quitado Mostrar tu skin arriba (siempre se ve).
- **Juego**: quitado Fondos del menú de Nova y sus IPC `nvbg:list/get/del`; la descarga desde el juego sigue igual.
- **Cuenta**: quitados Ajustes en la nube y su estado, junto con todo el cliente (`main/nube.js`, la verificación de cuenta de `main/cuentas.js`, el preload y `tests/nube-cliente.js`). El Worker de `servidor/` conserva `/cloud`, que ya no se usa.

### 0.2.18-beta.1 — Ajustes más claros: desinstalar y restablecer, Acerca de más limpio y un Streamer con más opciones

- **Restablecer el launcher** (`main/restablecer.js`, `app:reset`, Ajustes → Desinstalación): borra cuentas, instancias, mundos, mods y ajustes y reinicia como la primera vez, con el asistente de bienvenida. Se niega si hay un juego abierto.
- **Desinstalar en tres modos** (`app:uninstall`): todo; conservar solo las cuentas premium (Microsoft) con su configuración (cuenta activa y skins elegidas); o solo el programa. El menú es un panel con tres opciones y un paso de confirmación, y el símbolo es una papelera (`i-trash`). `tests/restablecer.js` comprueba el borrado.
- **Acerca de**: se quitan el asistente de bienvenida (sigue saliendo la primera vez y tras restablecer), la web de descarga y «Volver a una versión anterior» (`app:releases` y `app:rollback` eliminados). El aviso legal es un panel pequeño con un único botón «Aceptar»; las licencias de terceros se leen dentro del panel en vez de abrir un .txt.
- **Historial de actualizaciones**: colores fijos — Añadido verde, Mejorado azul, Quitado rojo, Arreglado amarillo.
- **Streamer** (`main/streamer.js`, `js/ajustes.js`): el overlay admite `head=0`, `ver=1`, `scale` (0,5–2) y `op` (0,2–1). En Ajustes se elige qué se ve (cabeza, FPS, servidor, tiempo, versión), el diseño por defecto, el color, el tamaño y la opacidad; el enlace se actualiza solo y hay un botón «Abrir en el navegador».

### 0.2.17 — Versión estable: overlay del streamer en tres estilos, correcciones y limpieza

- **Overlay del streamer** (`main/streamer.js`, `js/ajustes.js`): tres estilos (barra, tarjeta y esquina) con vista previa y botón para copiar el enlace.
- **Modo FPS** (`NovaFpsCore.hideEntity`, `FarEntityMixin`): las entidades de 3 bloques de ancho o más (dragón, wither, ghast…) ya no se ocultan a lo lejos.
- **Clips** (`main/clips.js`, `main/clips.html`): ventana con partición propia (`nova-clips`) y permisos solo de captura, para no afectar al portapapeles de la ventana principal; se quita una CSP que no valía bajo `file://`.
- **Hardware** (`main/hardware.js`): con GPU desconocida solo se considera gama baja si hay 4 GB de RAM o menos; las GPU de Apple no cuentan como integradas.
- **Código sin uso**: eliminados los IPC `streamer:info` y `streamer:sync` y un import; el resto del barrido no encontró más código muerto.
- **Diseño**: transiciones en filas de ajustes, foco visible por teclado, selección de texto con el color de acento.
- Pendiente conocido: el punto 2.12 (más lógica compartida en `mod-common`) sigue sin hacerse; necesita una capa de tipos intermedia.

### 0.2.17-beta.3 — Clips de 30 s, cuadrícula en el modo foto, palabras clave del chat, favoritas en capturas y estadísticas por mes

- **Clips de los últimos 30 s** (`main/clips.js`, `main/clips-core.js`, `main/clips.html`, `main/clips-page.js`, `main/clips-preload.js`, `tests/clips.js`; `NovaClipCore` y `NovaClip` en el mod): apagado de fábrica (Ajustes → Rendimiento) y solo con más de 8 GB de RAM; con poca RAM se desactiva y se avisa. Una ventana oculta graba la ventana de Minecraft (`desktopCapturer` + `MediaRecorder`, vp9, 30 fps, 720p). Un vídeo ya codificado no se puede cortar, así que hay dos grabadoras escalonadas que se reinician cada 60 s con 30 s de diferencia: el clip es siempre el de la que lleva más grabado, entre 30 y 60 s (los últimos 30 s como mínimo). F8 en el juego escribe `[NOVA:<código>:CLIP]`; el launcher guarda `nova-clip-AAAAMMDD-HHMMSS.webm` en `screenshots/` y el mod avisa al ver aparecer el archivo. La tecla F8 es fija en esta beta. No se ha probado con una captura real de ventana en un PC con el juego abierto: la lógica tiene test, el resto se comprueba jugando.
- **Modo foto: cuadrícula y mano** (`NovaPhotoCore`, `NovaPhoto`, `HandMixin`): G alterna una cuadrícula de tercios y H oculta la mano (`renderHand` en Yarn, `renderItemInHand` en 26.x). La cuadrícula se dibuja en el HUD y F2 guarda el último fotograma, así que al guardarse la captura se borra del PNG interpolando los píxeles de cada línea (`NovaPhotoCore.eraseGrid`, con prueba en el robot).
- **Palabras clave del chat** (`NovaChatCore.mentionsAny`, `NovaSettings.chatWords`, «Editar HUD» → Juego): hasta 10 palabras de hasta 24 letras, sin distinguir mayúsculas y como palabra entera, que se resaltan y suenan igual que tu nombre. Se escriben separadas por comas.
- **Último paso de la guía** (`NovaGuide`, `NovaGuideView`): «Abre el launcher para más opciones» con el botón «Abrir el launcher», que envía `[NOVA:<código>:SETTINGS]`.
- **Historial del rendimiento** (`js/ajustes.js`): gráfica del FPS medio y del 1 % más bajo por instancia y, en cada entrada, los chunks, el GC y si estaba optimizado.
- **Favoritas y etiquetas en capturas** (`main/sistema.js` `shots:tag`, `js/cuentas.js`): `screenshots/nova-tags.json` por instancia, con estrella, etiquetas libres (hasta 8) y filtros.
- **Estadísticas por mes o año y «Compartir»** (`js/estadisticas.js`): selector de periodo, gráfica por días o por meses y una imagen de 1080×1350 con las horas, la instancia más jugada, el servidor más visitado y el logo, que se copia al portapapeles.
- **Duplicar con o sin mundos** (`main/instancias.js` `inst:dup`): pregunta «¿Copiar también los mundos?»; sin mundos copia todo menos `saves/`, de forma asíncrona.
- **Robot en matriz** (`.github/workflows/release.yml`): una tarea por versión con `max-parallel: 8`, el instalador solo se compila si pasan todas y las capturas de las 24 se juntan en el artifact `robot-capturas`.
- **mod-common (2.12)**: auditadas las 23 clases que se llaman igual en `mod/` y `mod26/`. La lógica sin Minecraft ya está en `mod-common` (todas las `*Core`); lo que queda en cada rama es dibujo, entrada y acceso a opciones, ligado a tipos de Minecraft (`DrawContext`/`GuiGraphicsExtractor`, `Text`/`Component`). Bajar `NovaTitleScreen` (1004 líneas), `NovaHud`, `NovaHudPanel` y compañía a unas 80 líneas exige una capa de tipos intermedia y no se ha hecho en esta beta.

### 0.2.17-beta.2 — Ajustes de vídeo según tu PC, RAM recomendada, FPS en menús, modo batería y partículas y entidades lejanas

- **Ajustes de vídeo según el PC** (`main/hardware.js`, `main/juego.js`, `tests/hardware.js`): la primera vez que se lanza una instancia sin `options.txt` se escribe distancia de renderizado y de simulación, calidad gráfica, oclusión ambiental y mezcla de biomas según la RAM, la gráfica (dedicada o integrada) o la media de la última prueba de rendimiento. Solo ese primer arranque; aviso «Ajustes de vídeo adaptados a tu PC».
- **RAM recomendada** (`main/instancias.js`, `js/instancias.js`): menos de 30 mods → 3 GB, 30–100 → 4–6 GB, más de 100 → 6–8 GB, nunca más de la mitad de la RAM del PC. Se enseña junto al deslizador, avisa si lo asignado está muy por encima o por debajo y trae el botón «Usar la recomendada».
- **Modo batería** (`main/sistema.js`, `main/juego.js`, `js/ajustes.js`; `NovaFpsCore` y `NovaFps`): Ajustes → Rendimiento → Automático (de fábrica), Siempre o Nunca. Con batería el launcher pasa `-Dnova.battery=true`; el mod limita a 30 FPS, activa el Modo FPS (y lo desactiva al volver a la corriente si lo activó él) y enseña una etiqueta arriba en el centro.
- **Gráfica integrada** (`main/sistema.js`, `js/descargas.js`): `app.getGPUInfo('complete')` detecta dos gráficas y si está activa la integrada (solo Windows); el Diagnóstico avisa y el botón «Usar gráfica dedicada» activa la opción de gráfica de la instancia.
- **FPS en menús** (`FpsLimitMixin` en las capas `opt-a` y `opt-b` de `mod/` y en `mod26/`, `NovaFpsCore.limit`): con cualquier pantalla abierta el límite es el menor entre el del jugador y 60 FPS. Opción «FPS en menús» en «Editar HUD» → Juego, encendida de fábrica.
- **Partículas y entidades lejanas** (`FarMixin` y `FarEntityMixin`, `NovaFpsCore.dropParticle` y `hideEntity`): con el Modo FPS, las partículas que nacen a más de 16 bloques no se crean y las entidades que no son jugadores a más de 48 bloques de la cámara no se dibujan. Ambas distancias se cambian en «Editar HUD» (No, 8/32, 16/48, 32/64…) y nunca se esconde nada a menos de 8 bloques ni a ningún jugador. En 26.x la firma de `shouldRender` cambia en 26.3, por eso `FarEntityMixin` vive en las capas `glfw` (26.1 y 26.2) y `sdl` (26.3).
- **Caché de Modrinth** (`main/mods.js`): resultados de búsqueda en memoria y en disco (`modrinth-cache.json`) 10 minutos; «Recargar» se la salta.
- **Imágenes diferidas y fondo en pausa** (`js/base.js` `lazyImgs`, `js/mundos.js`, `js/cuentas.js`, `js/agujero-negro.js`): las miniaturas se cargan con `IntersectionObserver` y se sueltan a más de 3 pantallas; el fondo se queda a 0 FPS mientras un campo de texto tiene el foco o se arrastra algo y vuelve 500 ms después.
- **`estado.json` solo cuando cambia** (`NovaStreamCore.write`, `main/streamer.js`): el mod lo escribe únicamente con el modo streamer activo y si algún dato cambió (como mucho una vez por segundo), más una última vez al apagarlo. Como el archivo ya no se «refresca», el launcher da el overlay por vivo mientras el juego está abierto.

### 0.2.17-beta.1 — Modo foto, sesión y descanso, ajustes en la nube, todos tus mundos, modo streamer y prioridad del juego

- **Modo foto** (`NovaPhotoCore` en `mod-common`, `NovaPhoto` y `MouseMixin` en `mod/` y `mod26/`): una tecla (F6 por defecto, se cambia en «Editar HUD» → Juego) esconde el HUD, baja la sensibilidad al 25 % y la rueda del ratón cambia el campo de visión de 30 a 110. Al salir (o al volver al título) se restauran HUD, sensibilidad y campo de visión. La captura de F2 sale a resolución normal y el mod lo avisa: el doble de resolución no se pudo hacer de forma fiable en las 24 versiones.
- **Tiempo de sesión y descanso** (`NovaSessionCore`): elemento «Sesión» del HUD (apagado de fábrica, también en el editor del launcher), cuenta desde que se entra en un mundo o servidor y se pone a cero al volver al título. «Aviso de descanso» (Nunca, 30 min, 1 h, 2 h) muestra «Llevas 2 h jugando, ¿un descanso?» con el aviso de Nova.
- **Todos tus mundos** (`main/nbt.js`, `main/mundos.js`, `js/mundos.js`, `tests/mundos.js`): pestaña Mundos con los mundos de todas las instancias. Se escanean en paralelo y sin bloquear la interfaz, leyendo `level.dat` (NBT con gzip) para el nombre, el modo de juego, la versión y la última partida; hay caché (`worlds-cache.json`). Búsqueda, orden por última partida o nombre y filtro por instancia. Por mundo: Jugar (entra directo con quickPlay), Copiar a otra instancia, Copia de seguridad (zip), Abrir carpeta y Borrar (a la papelera con `shell.trashItem`).
- **Modo streamer** (`NovaStreamCore`, `NovaStream`, `main/streamer.js`, `tests/streamer.js`): tecla propia (F7) y opción en «Editar HUD». Oculta coordenadas y brújula del HUD y las IP de la lista de servidores del menú de Nova, y Discord deja de enseñar en qué servidor juegas. El mod escribe `nova/estado.json` cada segundo (FPS, nombre del servidor sin IP, versión y tiempo de sesión) y el launcher sirve solo en `127.0.0.1` (puerto 7777, configurable) `/overlay` para la fuente de navegador de OBS (fondo transparente, cabeza de la skin, actualizaciones en vivo).
- **Ajustes en la nube** (`servidor/worker.js`, `main/cuentas.js`, `main/nube.js`, `tests/nube.js`, `tests/nube-cliente.js`): apagado de fábrica en Ajustes → Cuenta. El launcher demuestra que la cuenta de Microsoft es tuya (join en Mojang con el `serverId` del Worker) y recibe un token de 24 h que solo vive en memoria. `GET`, `PUT` y `DELETE /cloud` (Durable Object `Cloud` con SQLite, 1 MB por jugador) guardan `menu.json`, el aspecto del launcher y hasta 10 skins PNG de 64 KB; nunca tokens ni contraseñas (el Worker rechaza cualquier JSON que los lleve). Subida automática 30 s después de cada cambio. En un PC nuevo pregunta «¿Recuperar tus ajustes de la nube?» y antes guarda una copia local en `backups/nube`. Se apaga a distancia con `"cloud"` en `nova-config.json`. **Hace falta volver a desplegar el Worker** (`npx wrangler deploy`, migración v2).
- **Prioridad de procesos** (`main/juego.js`): Ajustes → Rendimiento → «Prioridad del juego» (Normal de fábrica o Por encima de lo normal). El juego sube a prioridad por encima de lo normal y el launcher baja a por debajo de lo normal mientras juegas; al cerrar el juego el launcher vuelve a normal. Nunca alta ni de tiempo real; los fallos se ignoran.

### 0.2.16 — Versión estable: guía de primera vez, recuento anónimo y mod más ligero

Reúne todo lo de las betas 0.2.16-beta.1 a beta.14 (interruptores a distancia, archivos firmados, avisos en el juego, prueba de rendimiento por instancia, guía de primera vez, recuento anónimo opcional, `mod-common`) más:

- **Menos trabajo por fotograma en el mod** (`NovaGfx` en `mod/` y `mod26/`, `NovaAcc.sig()`): los textos y botones que se dibujan cada fotograma se buscan en una memoria pequeña de los últimos usados, sin montar la clave de texto ni comparar cadenas del acento en cada llamada. La memoria se invalida sola al cambiar la escala, el contraste, el tamaño del texto, el color o la skin.
- **Limpieza**: sin más código sin uso en el mod ni en el launcher (revisión de métodos, imports, canales IPC, funciones del preload y clases de CSS).
- **CI**: el robot ya no usa la caché de Gradle (llegaba incompleta en algunas versiones).

### 0.2.16-beta.14 — Guía de primera vez, recuento anónimo opcional y mod-common casi terminado

- **Guía de primera vez** (`NovaGuide` en `mod-common`, `NovaGuideView` y `NovaTitleScreen` en `mod/` y `mod26/`): la primera vez que se abre el menú de Nova se oscurece la pantalla y se resalta, paso a paso, Jugar, el menú de Nova (donde está «Editar HUD»), Skins, Servidores y Modo FPS, con una tarjeta de texto y los botones «Siguiente» y «Saltar» (Intro, espacio o → avanzan; Esc salta). Se guarda `guideDone` en `menu.json`; «Ver guía» en el menú de Nova la repite. Respeta `NovaAcc` (sin fundidos con reducir movimiento, texto escalado), los textos están en `NovaLang` (6 idiomas) y no sale con `-Dnova.selftest=true`.
- **Recuento anónimo de versiones** (`main/errores.js`, `servidor/worker.js`, `scripts/uso.js`, `tests/uso.js`): casilla «Enviar estadísticas anónimas de uso» (apagada de fábrica; también se apaga con `off: ["usage"]` en `nova-config.json`). Al arrancar el juego envía `POST /usage` con un id de instalación aleatorio, versión del launcher, de Minecraft y cargador; nunca nombres, cuentas ni IP. Un Durable Object suma por día y `/usage-summary` exige secreto; `node scripts/uso.js` imprime la tabla.
- **mod-common casi terminado**: pasan a `mod-common/` `NovaPresenceCore`, `NovaChatCore`, `NovaServers`, `NovaFpsCore`, `NovaMove`, `NovaCapeCore`, `NovaXCore`, `NovaLocalSkinCore`, `NovaBgCore` (formato NVB1, hilo de decodificación, reloj), `NovaShotsCore`, `NovaGfxCore` (iconos y gráficos Java2D) y `NovaHudCore` (elementos, perfiles, guardado, CPS, zoom; `NovaHud` hereda de ella). Lo que toca Minecraft se queda en una capa fina por proyecto (`NovaMc`, texturas, dibujo, pantallas y mixins). Un commit por archivo y robot de pruebas en las 24 versiones. Quedan duplicados, por ser solo pantallas y widgets de Minecraft sin lógica propia: `NovaButton`, `NovaToast`, `NovaPauseScreen`, `NovaHudPanel`, `NovaHudScreen`, `NovaTitleScreen`, `NovaChatAccess` y `NovaMc` (la capa de acceso).
- **Zoom de 1.20–1.21.11 y «reducir movimiento»**: al unificar el código el zoom de la rama Yarn también entra y sale sin animación (antes solo lo hacía la de 26.x).
- **Limpieza de código sin uso**: imports, `NovaToasts.dismiss`, `NovaMc.runOnRender`, el campo `tested` y `R.mirrorLast`.
- **Historial** (`CHANGELOG.md`, `README.md`, `docs/GUIA.md`): el historial sale del README; `scripts/release-notes.js` y `tests/check.js` leen `CHANGELOG.md`.

### 0.2.16-beta.13 — Interruptores a distancia, archivos firmados, avisos en el juego y prueba por instancia

- **Firmar lo que se descarga** (`scripts/firmar.js`, `main/firma.js`, `main/red.js`, `tests/firma.js`): `nova-menu.json`, `fondos.json` y `nova-config.json` se firman con ed25519 en `release.yml` y cada `.sig` se sube junto a su archivo. El launcher los comprueba con `crypto.verify`; si la firma falla ignora el archivo y usa la copia incluida o la anterior. **Cambiar la clave:** `node scripts/firmar.js generar clave.pem` crea un par (privada en ese archivo, pública en pantalla); guarda la privada en el secreto `NOVA_SIGN_KEY` de GitHub (Settings → Secrets → Actions) y pega la pública en `PUBLIC_KEY` de `main/firma.js`. Los instaladores ya repartidos solo aceptarán archivos firmados con la clave que llevaban, así que cámbiala solo al sacar una versión nueva.
- **Interruptores a distancia** (`nova-config.json` en la release «recursos», `main/mod-nova.js`): `off` (presence, cape, bench, modUpdate, reports…), `minMod`, `minLauncher` y `aviso {id, texto, nivel, hasta}`. Se lee al abrir con caché de 1 h; sin conexión usa la última copia y, si no hay, todo encendido. Las funciones apagadas llegan al mod con `-Dnova.off=a,b`. El aviso sale en Inicio una vez por id. Solo vale con firma válida.
- **Avisos del launcher en el juego** (`nova/avisos.json`, `NovaToasts`/`NovaToast`): descarga terminada, actualización lista y copia hecha; el mod mira el archivo cada 2 s por `lastModified` fuera del hilo de render y los muestra de uno en uno 5 s. Opción «Avisos del launcher en el juego» (encendida de fábrica); no repite ids ya vistos.
- **Skins sin tirones** (`NovaLocalSkin`): guarda `lastModified` de `skin-local.json` y del png, solo lee si cambió, y lee/decodifica en otro hilo; el hilo de render solo registra la textura.
- **Prueba de rendimiento en cualquier versión** (`main/benchmark.js`, `mod/…/NovaBench`): ahora el mod de 1.20–1.21.11 también tiene NovaBench. Se elige una instancia; el launcher usa una instancia oculta con su misma versión y cargador (Vanilla o Fabric), copia sus mods y nunca toca sus mundos. Historial por instancia con comparación antes/después y botón «Aplicar recomendaciones» (RAM, recolector, Modo FPS). Mundos de prueba: `assets/bench/NovaBench` (1.20–1.21.11) y `NovaBench26` (26.x).
- **Código común del mod** (`mod-common/`): carpeta compartida por `mod/` y `mod26/` (srcDir). Ya contiene NovaSettings, NovaLang, NovaMark, NovaSkin(s), NovaAcc, NovaBgs, NovaToasts, NovaOff, NovaBenchCore y NovaSelfTest; lo que toca Minecraft pasa por `NovaMc` y `NovaBenchCore.Host`, implementados en cada proyecto. La migración del resto (NovaPresence, NovaChat, HUD…) queda para siguientes betas.

### 0.2.16-beta.12 — Perfiles de HUD, accesibilidad, prueba de rendimiento, copias programadas y robot de pruebas

- **Robot de pruebas del mod** (`.github/workflows/release.yml`, `scripts/selftest.sh`, `NovaSelfTest`): antes de compilar el instalador, un trabajo en Linux abre el cliente de **cada una de las 24 versiones** con `xvfb-run` y `-Dnova.selftest=true`: espera a la pantalla de título y comprueba que es `NovaTitleScreen`, prueba el zoom, abre el menú de pausa de Nova, hace capturas (se suben como artifacts `robot-<versión>`) y termina con código 0 (PASS) o 1 (FAIL). Si alguna versión falla, no se publica la release. Se usa el mismo modo `selftest` en todas las versiones (la API de pruebas de cliente de Fabric no existe en las versiones antiguas). Las capturas las hace el CI sobre la pantalla virtual cuando el mod escribe `SHOT`.
- **Informes de error anónimos** (`main/errores.js`, `servidor/worker.js`): casilla en Ajustes → Juego, apagada de fábrica. Al analizar un cierre se envía `POST /report` con versiones, causa y últimas 30 líneas, tras borrar usuarios, rutas `C:\Users\<nombre>`, IPs y tokens. Id aleatorio por instalación. El Worker admite 10 informes al día por id (Durable Object) y `GET /reports` con el secreto `REPORTS_SECRET` (`wrangler secret put REPORTS_SECRET`).
- **Prueba de rendimiento** (`main/benchmark.js`, `mod26/NovaBench`): instancia oculta «Nova Benchmark» (la última 26.x), mundo de semilla fija (`assets/bench`) y recorrido de cámara fijo de 30 s; mide FPS medio, 1 % más bajo y RAM, escribe `[NOVA:<código>:BENCH:<json>]` y cierra. Ajustes → Rendimiento muestra el resultado, recomendaciones e historial.
- **HUD por servidor**: `hudProfiles` y `hudRules` en `menu.json`; crear, duplicar, renombrar y borrar perfiles; «Usar en este servidor». Al entrar en un servidor se aplica su perfil y al salir el predeterminado. El editor del launcher muestra los mismos perfiles.
- **Elementos nuevos del HUD**: Armadura, Pociones, Reloj y Brújula en las 24 versiones y en el editor del launcher.
- **Accesibilidad** (`NovaAcc`, `NovaGfx`): escala de texto 80–150 %, alto contraste y reducir movimiento; «Usar la accesibilidad del launcher».
- **Panel de HUD estilo Lunar** (`NovaHudPanel`) y **Modo FPS adaptativo** con objetivo.
- **Copias de mundos programadas** por instancia, con máximo de copias automáticas.
- **Jugar** abre la instancia que coincide con versión y cargador.

### 0.2.16-beta.11 — Arreglos de 26.x y de las capturas

- **Fondo del menú en 26.x**: desde la 26.x el fondo de una pantalla se dibuja en `extractBackground` (antes `renderBackground`); con el nombre viejo el juego nunca llamaba al fondo de Nova y el título salía negro.
- **Zoom en 26.x**: `Camera.update()` guarda `calculateFov()` en un campo y arma con él la proyección; `getFov()` solo lo devuelve, tarde. `FovMixin` ahora cambia `calculateFov`.
- **Ratón en 26.3 (SDL3)**: los botones se numeran 1 izquierdo, 2 central, 3 derecho (GLFW: 0, 2, 1). Nuevo `NovaVer.btn/raw` por capa. Además, desde la 26.x el juego solo apunta «botón pulsado» si ninguna pantalla se queda el clic, así que `MouseMixin` anota cada pulsación y `NovaInput.mouse` la usa. El editor del HUD ahora trabaja con los eventos de ratón (clic, soltar) y no mirando el estado.
- **Capturas**: el launcher busca la captura por su nombre dentro de la carpeta `screenshots` de la instancia (la ruta que escribe el juego podía no coincidir por mayúsculas, `\.\` o acentos mal codificados); copia con respaldo `createFromBuffer`, y si no hay programa para abrirla la muestra en su carpeta.

### 0.2.16-beta.10 — Freelook, menú de Nova en Ajustes, controles copiados y más

- **Freelook, sprint fijo y agacharse fijo** (24 versiones del mod): tres opciones separadas en «Editar HUD», apagadas de fábrica. Freelook gira la cámara sin girar al jugador mientras mantienes la tecla (Alt de fábrica, se cambia en «Editar HUD») y vuelve suave al soltarla. Sprint y agacharse fijos usan las opciones «alternar» de Minecraft y restauran las originales (guardadas como `orig` en `menu.json`). Elemento de HUD «Estado» opcional. Mixins nuevos `LookMixin` y `CameraRotMixin`.
- **Ajustes → Menú de Nova** (`js/menu-nova.js`, `main/mod-nova.js`): lee y escribe `nova/menu.json`. Editor del HUD en un lienzo 16:9 con una captura tuya de fondo; Exportar/Importar (`.novahud` o código `NOVAHUD1:…`). El mod relee `menu.json` al volver al menú si cambió su `lastModified`.
- **Copiar controles** al crear una instancia (`main/instancias.js`): casilla «Usar mis controles».
- **Alternativas de conexión** (`main/red.js`, `assets/mirrors.json`): Node → Chromium → mirrors (BMCLAPI) → copia en disco, con sha1/sha512 y aviso «Usando un servidor alternativo».
- **Instalador más ligero** (`assets/incluidas.json`): solo Fabric y el jar de 26.3, 1.21.11 y 1.21.1; el resto se descarga la primera vez.
- **Servidor de presencia** con Durable Object (`servidor/`), sin KV en `/heartbeat` ni `/query`.
- **Java moderno**: `-XX:+UseCompactObjectHeaders` en Java 25+ y ajuste «Recolector de memoria» (G1 o Generational ZGC), con vuelta a G1 si el juego falla en los primeros 30 s.

### 0.2.16-beta.9 — Menú de Nova en Minecraft 26.1 a 26.3

- **5 versiones nuevas** con menú de Nova (título, pausa, HUD y chat mejorado), para Nova y para Fabric: **26.1, 26.1.1, 26.1.2, 26.2 y 26.3**. Ya son **24 versiones** (1.20 a 1.21.11 y 26.1 a 26.3). La lista está en `mod/versions.txt` (1.20–1.21.11), `mod26/versions.txt` (26.x) y `NOVA_MC` de `main/mod-nova.js`; `tests/check.js` comprueba que coinciden.
- **Proyecto nuevo `mod26/`**: desde la 26.1 Minecraft ya no va ofuscado, así que no hay Yarn ni remapeo (Loom `net.fabricmc.fabric-loom`, nombres de Mojang, Java 25). Código único con **capas** en `mod26/src/compat/<capa>`, elegidas por versión en `mod26/versions.txt`: `sdl` (26.3: ventana SDL3 y teclas propias del juego) · `glfw` (26.1 y 26.2) · `gui1` (26.1.x: pantallas en `Minecraft`, chat en `Gui`) · `gui2` (26.2 y 26.3: `Gui` gestiona pantallas y `Hud` dibuja el HUD).
- **Teclas sin números sueltos** (26.x): en la 26.3 las teclas ya no son códigos GLFW (Esc es 41, no 256); el menú de Nova usa `InputConstants.KEY_*` en vez de 256/257/259.
- **Fabric incluido** en `assets/fabric` para las 26.x (loader 0.19.5). Java 25 se descarga solo (lo pide la propia versión de Minecraft).
- El workflow «Crear version» instala Java 25 + Gradle 9.8 y compila también `mod26/` (24 jars en total).

### 0.2.16-beta.8 — Marcadores seguros, chat mejorado y aviso del Modo FPS

- **Marcadores seguros**: el launcher inventa un código aleatorio por partida (`crypto.randomBytes(16).toString('hex')`) y lo pasa con `-Dnova.key=<código>`. El mod lo escribe en cada marcador: `[NOVA:<código>:SWITCH:id]`, `[NOVA:<código>:SETTINGS]`… (incluidas las capturas: `SHOTNEW`, `SHOTCOPY`, `SHOTVIEW`, `SHOTOPEN`). El launcher ignora cualquier línea con `[CHAT]` y cualquier marcador sin el código correcto, así que un mensaje de chat con `[NOVA:SETTINGS]`, `[NOVA:OPENMODS]` o `[NOVA:GETBG:earth]` ya no hace nada. La lectura vive en `main/marcas.js` (módulo puro, con prueba en `tests/marcas.js`) y el mod los escribe con `NovaMark`. Fuera del launcher (sin `nova.key`) el mod no escribe marcadores.
- **Skins que coinciden**: el avatar de la barra de arriba usa la misma cabeza que la lista de cuentas (la skin elegida de esa cuenta; sin skin, Steve), y se actualiza al elegir o quitar una skin.
- **Chat mejorado (mod)**: cuatro opciones que se activan por separado en «Editar HUD» (apagadas de fábrica): **Hora** (`[HH:mm]` delante de cada mensaje), **Copiar** (clic derecho sobre un mensaje del chat abierto lo copia sin la hora), **Buscar** (buscador sobre el chat abierto que filtra el historial; al cerrar el chat vuelve todo) y **Menciones** (resalta en amarillo y suena suave cuando alguien nombra al jugador; los mensajes propios no cuentan). Mixins `ChatHudMixin` (público `addMessage` y `refresh`, iguales en las 19 versiones) y `ChatScreenMixin` (`init`), sin depender de nada privado del chat, así que no necesita capas nuevas. Se guardan en `menu.json` (`chat`).
- **Sugerir el Modo FPS (mod)**: durante la partida (sin menús abiertos), si la media de FPS de los últimos 10 s baja de 40 durante 2 minutos seguidos, sale una vez por sesión un aviso con el estilo del de capturas: «Va lento, ¿activar Modo FPS?», con **Activar** (aplica el Modo FPS) y **No volver a preguntar** (se guarda en `menu.json`). No sale si el Modo FPS ya está activo.

### 0.2.16-beta.7 — Skin propia de cada usuario y launcher más fluido

- **Skin por usuario**: antes la skin descargada se guardaba siempre en `nova/skin.png`, así que si un usuario no tenía skin (por ejemplo una cuenta sin conexión) se le quedaba puesta la del anterior. Ahora cada nombre tiene su archivo (`nova/skin-<nombre>.png`). Una cuenta **sin conexión** sin skin elegida lleva la de **Steve**: el launcher lo marca con `steve: true` en `skin-local.json` y el mod la lee del propio jar de Minecraft (no se incluye ninguna copia). Las cuentas de Microsoft sin skin elegida usan la suya de Mojang.
- **Caras de los usuarios**: el launcher deja en `accounts.json` la ruta de la skin de cada cuenta; la lista «Cambiar de usuario» del mod dibuja la cara de cada una (antes todas llevaban la del usuario actual). En el launcher, la lista de cuentas y la animación de cambio usan la skin elegida (cabeza y capa); sin skin, Steve (o la de Microsoft por su nombre).
- **Más fluido**: el fondo animado va a 30 fps fuera de Inicio (se ve pequeño y tenue), las listas largas (mods, instancias, skins) usan `content-visibility: auto` para pintar solo lo visible, el buscador de instancias espera 120 ms y las imágenes de las listas se decodifican en segundo plano.

### 0.2.16-beta.6 — Cambiar de usuario desde el juego

- **Mod**: el panel del botón de perfil (arriba a la izquierda) tiene «Cambiar de usuario» cuando el launcher tiene más de una cuenta. Solo salen las cuentas del launcher: el launcher escribe `nova/accounts.json` (id, nombre y tipo; nunca los tokens) al abrir el juego y cada vez que cambian las cuentas. Al elegir una, el mod escribe `[NOVA:SWITCH:<id>]`.
- **Launcher**: al recibir el marcador activa esa cuenta, cierra el juego (estás en el menú de título, no hay mundo abierto) y vuelve a abrir la misma instancia con el usuario nuevo (sin volver a entrar solo a un servidor o mundo). `play` ahora es la función `playGame`.
- **Animación al cambiar de cuenta (launcher)**: pantalla de carga corta con el avatar, una barra y pasos («Cargando perfil…», «Preparando la skin…», «Cargando instancias…»); al acabar se desvanece y se ve Inicio con la cuenta nueva. También sale cuando el cambio viene del mod.

### 0.2.16-beta.5 — Web de descarga, pantalla de carga en Skins y animación en Estadísticas

- **Web de descarga**: la tarjeta «Web» de Redes (antes «Próximamente») y un botón en Ajustes → Acerca de abren https://justmarcodev.github.io/nova-launcher-web/.
- **Skins**: al abrir la pestaña sale una pantalla de carga («Cargando skins…») mientras se prepara la vista 3D y la lista; se quita sola al terminar.
- **Estadísticas**: al entrar, las tarjetas suben una tras otra, las barras del gráfico crecen desde abajo y las barras de los tops se llenan. Se desactiva con «reducir movimiento» del sistema.

### 0.2.16-beta.4 — X en todos los menús, HUD plegable y mods con iconos

- **Launcher**: todos los menús (modales) llevan una X arriba a la derecha (menos el perfil obligatorio); Esc dentro de un buscador solo lo vacía y ya no cierra el menú de la instancia. «Crear instancia con esto» ocupa todo el ancho del desplegable y «Tus instancias» muestra icono, cargador, tiempo jugado y versión con una sola fila marcada. Se quitó CSS sin uso (`.ih`, `.inh`).
- **Editar HUD (mod)**: los ajustes (elementos, zoom, Nova y capa) están en un panel que se pliega con «Ocultar panel» / «Mostrar panel»; plegado, solo quedan esa barra y «Listo» y los elementos activos se mueven sin estorbos. La pantalla pausa el mundo en un jugador, como Esc.
- **Paneles del menú de Nova (mod)**: Servidores, Skins, Mods y Menú de Nova tienen una X de cierre (en lugar del texto «Pulsa Esc para cerrar»; Esc sigue funcionando).
- **Panel de Mods (mod)**: cada mod con su icono (el de `fabric.mod.json`; si no tiene, su inicial), nombre, versión, autor y descripción, al estilo de Mod Menu.
- **Código**: texto sin uso quitado de `NovaLang`.

### 0.2.16-beta.3 — Crear instancias, aviso de capturas y panel de mods mejorados, y limpieza

- **Crear instancia**: botón «Crear instancia con esto» en el desplegable de Lanzar (usa la versión y el cargador elegidos) y botón «Crear instancia» en Instancias. Abre un diálogo con nombre, cargador, tipo y versión; no abre el juego. Estas instancias llevan `manual: true`, así que «Lanzar» no las reutiliza por su cuenta: se juegan desde la lista de instancias.
- **Aviso de capturas (mod)**: más grande y con marco; muestra el tamaño de la imagen y su peso, una barra con el tiempo que queda, una X para cerrarlo y tres botones: **Copiar** (pasa a «¡Copiada!»), **Abrir** (la imagen) y **Carpeta**. Si el cursor está bloqueado avisa de que hay que abrir el chat para pulsarlos. Marcadores nuevos para el launcher: `[NOVA:SHOTVIEW:ruta]`.
- **Panel de mods (mod)**: buscador (se escribe directamente; el primer Esc borra la búsqueda), barra de desplazamiento, al pasar el ratón sale la descripción del mod y, si tiene página web (`https://`), al pulsar se abre. Botón «Carpeta de mods» (`[NOVA:OPENMODS]`: el launcher abre la carpeta `mods` de esa instancia).
- **Limpieza de código**: se quitó el canal `prep:state` (sin uso) del launcher y, del mod, constantes, textos de `NovaLang`, un icono y variables que nadie usaba. El resto de funciones y archivos del launcher se revisaron con un script: no hay más código sin uso.
- **Optimización**: la lista de capturas y su recuento leen todas las carpetas y archivos a la vez en lugar de uno a uno; `NovaCape` ya no relee los ajustes por jugador y fotograma.

### 0.2.16-beta.2 — Botón Mods en el menú, botones alineados y arreglos de Nova

- **Launcher**: el botón «Continuar» tiene una X para quitarlo; vuelve a salir cuando juegas otro mundo (o ese mismo otra vez).
- **Menú de Nova**: la fila de iconos ahora mide justo lo mismo que los botones de Un jugador / Multijugador / Modo FPS (antes quedaba más estrecha y los bordes no coincidían). Nuevo botón **Mods** junto al de skins: lista los mods instalados (nombre y versión; sin los módulos internos de otros mods) con rueda del ratón.
- **Logo y capa de Nova**: con «Mostrar que uso Nova» y «Capa de Nova» activados, uno siempre se ve a sí mismo (antes dependían del servidor de presencia y no salía nada). Para ver a **otros** jugadores sigue haciendo falta desplegar el servidor de presencia (`servidor/README.md`) y rellenar `novaPresence` en `package.json`; mientras no esté, «Editar HUD» lo avisa. La capa ya no relee los ajustes por cada jugador y fotograma.
- **Skin elegida**: ya no se pierde por lecturas a medias del archivo (se reintenta y se sigue viendo la anterior), el nombre de la cuenta se compara sin distinguir mayúsculas y la textura anterior se destruye con 3 s de margen para que no salga la de «no encontrada» al cambiar de skin.

### 0.2.16-beta.1 — Modo FPS, capturas con aviso, Estadísticas y novedades del mod

- **Modo FPS** (menú de título y de pausa): el botón «Modo FPS» guarda tus opciones de vídeo en `menu.json` (`NovaSettings`) y aplica partículas mínimas, nubes y sombras de entidades desactivadas, distancia de renderizado 8, distancia de simulación 6 y animaciones de bloques reducidas (se actualizan una de cada dos veces). «Restaurar» devuelve los valores guardados. Las distancias nunca suben: si tenías menos de 8 o 6, se quedan como estaban. Funciona en las 19 versiones con dos capas nuevas de `mod/src/compat`: `opt-a`/`opt-b` (el paquete de `ParticlesMode` cambia en 1.21.2) y `shot-a`/`shot-b` (la firma de `ScreenshotRecorder.saveScreenshot` cambia en 1.21.6).
- **Capturas con aviso**: al guardar una captura con F2 el mod enseña 5 s un aviso de Nova arriba a la derecha con miniatura y los botones «Copiar» y «Abrir carpeta» (solo se pueden pulsar con el cursor libre: chat, pausa, inventario). El mod escribe `[Nova] captura: <ruta>`; el launcher lo detecta y la galería de capturas se refresca sola (`main/mundos.js`, `js/cuentas.js`). Solo se aceptan rutas dentro de la carpeta `screenshots` de la instancia.
- **Pestaña Estadísticas** (`js/estadisticas.js`, se carga al abrirla): cada partida se guarda en `stats.json` (instancia, versión, cargador, servidor, inicio y duración). Muestra las horas por semana de las últimas 8 semanas, el top 5 de instancias, versiones y servidores, y el total de capturas. El tiempo jugado de antes se importa como «previo»: cuenta en los totales y tops, pero no sale en el gráfico porque no tiene fecha. Usa el color de acento y no necesita conexión.
- **Novedades del mod**: `nova-menu.json` lleva un campo `notas` con la entrada de esta versión de este Historial. Cuando el launcher instala un jar más nuevo, escribe las notas en `nova/news.txt` y arranca el juego con `-Dnova.news=<archivo>`; la pantalla de título enseña una tarjeta «Novedades de Nova» con una X, y al cerrarla guarda la versión vista en `NovaSettings` para no repetirla.

### 0.2.15 — Versión estable: repaso del código y más ligera

- **Repaso de archivos**: se quitó `assets/nova-pack` (un paquete de recursos de la 0.2.14-beta.10 que ningún código usaba) y `docs/` y `novapack/` ya no se meten en el instalador (siguen en el repositorio como documentación). Se quitó una función sin uso y se limpiaron los espacios sobrantes. Los `.bat` vuelven a guardarse con fin de línea de Windows (CRLF) y un `.gitattributes` evita que se cambie solo.
- **Fondo animado más barato**: el disco del agujero negro ya no redibuja un lienzo fijo de 1400×480 cada fotograma, sino solo la zona que se ve; el resplandor tampoco rellena toda la pantalla. Con la calidad «Media» y «Baja» el disco se dibuja a menor resolución (85 % y 70 %); con «Alta» se ve igual que antes. Al cambiar el tamaño de la ventana el fondo se rehace una vez por fotograma, no en cada evento.
- **Arranque**: Discord, el acceso directo del escritorio y la corrección de iconos anclados se hacen unos segundos después de abrir la ventana (leer los accesos directos de Windows uno a uno bloqueaba el arranque).
- Medido en un navegador sin tarjeta gráfica: el coste de cada fotograma baja de unos 48 ms a 37 ms en «Alta», y de 29 ms a 22 ms en «Media» y a 16 ms en «Baja».

### 0.2.15-beta.22 — Panel «Añadir a esta instancia»

- La sección Mods vuelve a ser un catálogo normal: ya no pone «ya está en la instancia».
- En el detalle de una instancia, el botón **«Añadir mods, shaders y texturas»** abre un panel con el catálogo de Modrinth filtrado por la versión (y el cargador) de esa instancia. Tiene botones **Mods · Shaders · Texturas** y buscador; lo que la instancia ya tiene sale como **«Instalado ✓»** (por la huella del archivo y, si no, por el nombre). Los mods se instalan con sus dependencias obligatorias. «‹ Volver a la instancia» regresa al detalle.

### 0.2.15-beta.21 — El catálogo de mods marca los que ya tiene la instancia

- Al buscar mods desde una instancia (o con una instancia seleccionada), los que ya están en ella —por ejemplo Sodium dentro de un modpack— salen con la marca **«✓ Ya está en «nombre»»**. Al elegir dónde instalar, las instancias que ya lo tienen lo indican. Se reconoce por la huella del archivo en Modrinth (así también los que trae un modpack con otro nombre de archivo) y, si no, por el nombre del archivo. Con CurseForge solo funciona la segunda forma.

### 0.2.15-beta.20 — Servidores en el menú de Nova y capa de Nova

- **Botón «Servidores» en la pantalla de título** (el icono de la torre de servidores, entre Skins y Realms). Abre un panel con la tarjeta **«Último servidor»** (el último en el que entraste, con su ping y un botón **Entrar**) y tus **favoritos de la pestaña Servidores del launcher**, cada uno con su ping, jugadores y botón Entrar. Se entra directo, sin pasar por la lista de Multijugador. El launcher escribe los favoritos en `nova/servers.json`; el mod apunta el último servidor en `nova/last-server.json`. Funciona en las 19 versiones (capas `conn-a/b/c/d` en `mod/src/compat/`).
- **Capa de Nova entre jugadores de Nova**: con la misma información de presencia que ya dibuja el logo en el tabulador, el mod pone una capa de Nova (y alas de elytra) a los jugadores que usan Nova. Se puede quitar en el menú de Nova → HUD → «Capa de Nova». Solo con cuenta premium y con el servidor de presencia desplegado (`novaPresence` en `package.json`); mientras no lo esté no aparece entre jugadores reales.

### 0.2.15-beta.19 — Instalador «solo para mí», icono del .exe y main.js en módulos

- **Instalador**: «Solo para mí» sale marcado por defecto (aunque ya hubiera una instalación para todos, salvo que se pase `/allusers` o sea una actualización silenciosa), y la opción «todos los usuarios» avisa de que cada actualización pedirá permisos de administrador (UAC). Así la mayoría tiene actualizaciones silenciosas. Está en `build/installer.nsh`.
- **`.exe` con icono y datos propios también en local**: `signAndEditExecutable` pasa a `true` en `package.json` (con o sin certificado), así que un instalador hecho con `Crear-Instalador.bat` lleva el logo de Nova, el nombre y la empresa (Astrion Studio) en el Administrador de tareas y en Propiedades. Si en tu Windows falla por permisos de enlaces simbólicos (activa el «Modo desarrollador»), el `.bat` reintenta solo sin editar el `.exe`.
- **`main.js` partido en 18 módulos** (`main/*.js`, unas 100–260 líneas cada uno). El comportamiento no cambia; cada cambio toca menos código. Mira «Estructura del proceso principal» más arriba.

### 0.2.15-beta.18 — Fabric aunque falle la conexión

- Si no hay conexión con `meta.fabricmc.net` / `maven.fabricmc.net` (en España, algunos días de partido el bloqueo de LaLiga a Cloudflare los deja inaccesibles), el desplegable de versión de Fabric ya no se queda en una sola opción: sale la lista incluida en el launcher (`assets/fabric-loaders.json`) con un aviso. Se prueba también un mirror (BMCLAPI) para la lista y el perfil.

### 0.2.15-beta.17 — La lista de Fabric vuelve a descargarse

- Si Node no conseguía conectar (proxy del sistema, antivirus, DNS), el launcher solo mostraba la versión de Fabric incluida sin avisar. Ahora reintenta con la red de Chromium (que usa la configuración del sistema) y, si sigue sin haber conexión, avisa con «Reintentar».

### 0.2.15-beta.16 — Versión de Fabric en las instancias

- **Instancias → Opciones → versión de Fabric/Quilt/Forge/NeoForge**: el desplegable solo mostraba «Automática (recomendada)» cuando la lista no se podía descargar y no decía nada. Ahora se reintenta, se prueba una segunda fuente (maven de Fabric), se guarda una copia en disco para usarla sin red, se muestra el error con un botón «Reintentar» y la versión elegida se usa al jugar.
- Test de interfaz nuevo para el desplegable (con lista y con fallo).

### 0.2.15-beta.15 — Instancias con detalle, menú de skins en el juego y arreglos

- **Ya no se descarga nada sin pulsar Jugar**: la «preparación en segundo plano» (descargaba Minecraft al elegir una versión) queda desactivada por defecto; se puede activar en Ajustes → Rendimiento («Preparar la versión en segundo plano»).
- **Icono en la barra de tareas**: se fuerza el logo de Nova en la ventana (`setIcon` + `setAppDetails`) y se corrigen los accesos directos anclados a la barra y al menú Inicio. El `.exe` sigue llevando el icono genérico de Electron (`signAndEditExecutable: false`), por eso hace falta esto.
- **Instancias**: al hacer clic en una instancia (o en «Detalles y mods») se abre su ventana con nombre y descripción editables, Jugar/Opciones/Abrir carpeta y la lista de mods (activar, desactivar, borrar, actualizar, añadir un .jar y «Buscar e instalar mods», que abre la pestaña Mods con esa instancia elegida).
- **Mod · menú de skins** en el botón que antes era el candado (pantalla de título): lista de las skins del launcher con vista previa, usar, quitar, eliminar (con confirmación), modelo fina/clásica, «Guardar la actual» y «Abrir carpeta» (los `.png` que se dejen en la carpeta aparecen solos). El launcher adopta lo que se elija en el juego (`by: mod` en `skin-local.json`). Con Microsoft la skin solo se ve en tu juego; para que la vean todos hay que aplicarla desde el launcher.
- **Mod · editor del HUD**: los botones X y de tamaño usan los botones redondeados del menú principal.

### 0.2.15-beta.14 — Zoom más suave y HUD ajustable

- **Zoom más satisfactorio**: entra y sale con una curva suave (ya no es rígido) y la cámara se mueve en proporción al zoom, así no se escapa al girar. Se quita la «cámara cinematográfica» que usaba antes. La sensibilidad se restaura al soltar la tecla o abrir un menú.
- **Botón X** en cada elemento del HUD (en «Editar HUD») para desactivarlo; se vuelve a activar con los botones de arriba.
- **Coordenadas más legibles**: X, Y y Z con colores propios, números grandes, dirección y ejes debajo y fondo más oscuro.
- **Se pueden agrandar y achicar**: arrastra la esquina de abajo a la derecha de cada elemento (50 %–300 %); se guarda el tamaño.
- La versión del mod ahora es siempre la del launcher.

### 0.2.15-beta.13 — Instalador para todos o solo para ti, y skins mejoradas

- **Instalador**: vuelve la pregunta «para todos los usuarios / solo para mí». Si se instala para todos, actualizar pide permisos de administrador (UAC); si es solo para tu usuario, no pide nada. Se quita `build/installer.nsh`, que forzaba la instalación por usuario.
- **Skins guardadas en una carpeta del launcher**: al subir un `.png` se guarda solo (ya no hace falta «Guardar en mi lista») y hay un botón «Abrir carpeta de skins».
- **Barra de la skin seleccionada**: «Editar nombre», «Cambiar PNG» y un botón rojo «Eliminar skin»; además cada tarjeta lleva una × roja siempre visible.
- **Arreglo: la skin no salía en singleplayer ni con cuenta Microsoft**. Ahora el launcher escribe `skin-local.png/json` y el mod los lee cada segundo, así que la skin cambia al instante, sin reiniciar y con cualquier tipo de cuenta. Con Microsoft además se sube a Mojang para que la vean los demás. Requiere el mod de Nova (Nova/Fabric 1.20–1.21.11).

### 0.2.15-beta.12 — Fondos fuera del instalador, HUD, logo en TAB y skins

- **Fondos fuera del instalador**: Earth y Nebulosa ya no van dentro del instalador; se descargan de la release fija «recursos» (con `fondos.json`: URL + sha256) la primera vez que los eliges, con barra de progreso y comprobación sha256. Sin internet se queda el agujero negro. El instalador solo lleva `nova-bg.nvb`.
- **Repositorio más ligero**: `assets/*.nvb` y `assets/mods/*.jar` ya no están en git (`.gitignore`); la CI los descarga de «recursos» y de la última release. `scripts/recursos.js` baja/sube recursos. Ver «Fondos y recursos pesados».
- **HUD tipo Lunar** en el menú de Nova: FPS, CPS, coordenadas, teclas y zoom, cada uno activable y arrastrable desde **Editar HUD**. Las 19 versiones.
- **Logo de Nova en la lista de jugadores** (solo premium, con servidor de presencia en `servidor/`; opción «Mostrar que uso Nova»).
- **Pestaña Skin** en el launcher: vista 3D, subir `.png`, clásica/fina, lista guardada; en Microsoft cambia skin y capa; en offline la aplica el mod al jugador local.
- Nota: el servidor de presencia hay que desplegarlo una vez en tu cuenta de Cloudflare (no puede hacerlo el launcher).

### 0.2.15-beta.11 — Botón de actualizar e icono

- **Botón «Reiniciar e instalar»** (aviso de arriba, ventanita de la actualización y icono junto al agujero negro): no hacía nada en la app instalada porque sus acciones estaban en `js/vista-previa.js`, que no se incluye en el instalador. Ahora se enlazan en `js/actualizaciones.js` y `tests/ui.js` lo comprueba.
- **Icono de Nova Launcher** en la barra de tareas: la ventana usa `assets/nova.ico` (multi-tamaño) y los accesos directos del escritorio y del menú Inicio se actualizan con ese icono.
- Traducido el texto «La versión X ya está descargada…» del aviso de actualización.
- Windows SmartScreen («Windows protegió su PC»): se debe a que el instalador no está firmado. Se quita firmando el instalador con un certificado de firma de código (ver «Firma del instalador»).

### 0.2.15-beta.10 — Desinstalar desde Ajustes y botón de actualizar

- **Ajustes → Desinstalación**: botón para desinstalar Nova Launcher. Abre el desinstalador del propio programa y pregunta si quieres borrar también tus instancias, mundos y ajustes (por defecto se conservan).
- **Botón de actualizar** (arriba, junto al agujero negro, y el de Ajustes): ahora muestra «Instalando…» y un aviso al pulsarlo. Si `quitAndInstall` no cierra el launcher en 8 s, se lanza a mano el instalador ya descargado y se cierra la app; si sigue sin pasar nada, avisa de cómo terminar a mano.
- Nota: quien venga de una instalación «para todos los usuarios» (Program Files, hasta la beta.5/6) debe desinstalarla una vez a mano e instalar la nueva; desde ahí las actualizaciones son silenciosas.

### 0.2.15-beta.9 — Menú de Nova en Minecraft 1.20 a 1.21.11

- **19 versiones** con menú de Nova (título + pausa), para Nova y para Fabric: 1.20, 1.20.1–1.20.6, 1.21, 1.21.1–1.21.11 (solo versiones estables). La lista está en `mod/versions.txt` y en `NOVA_MC` de `main/mod-nova.js` (`tests/check.js` comprueba que coinciden).
- **Capas de compatibilidad** (`mod/src/compat/<capa>`): `mod/versions.txt` indica por versión qué capas se compilan (`-Players=…`): API de dibujo (`legacy` 1.20–1.21.1 · `rl` 1.21.2–1.21.4 · `rl5` 1.21.5 · `gui` 1.21.6–1.21.10 · `gui11` 1.21.11), entrada de ratón y teclado (`in-old` hasta 1.21.8 · `in-new` desde 1.21.9) y base del botón (`btn-old` · `btn-new` en 1.21.11). Para añadir una versión nueva: línea en `versions.txt`, `node scripts/add-fabric.js <versión> [loader]` y la versión en `NOVA_MC`.
- **Fabric incluido** en `assets/fabric` para las 19 versiones (loader 0.16.14 hasta 1.21.5 y 0.19.5 desde 1.21.6).
- El workflow «Crear version» compila las 19 y publica sus jars en `nova-menu.json` (tardará más que antes).

### 0.2.15-beta.8 — Filtro de versiones, Fabric API y redes

- **Filtro por versión de Minecraft** en la lista de versiones del asistente de instalación (por defecto, la versión elegida en el launcher si el mod la tiene) y en la lista de versiones de los modpacks.
- **Shaders y texturas** usan el mismo asistente que los mods: versión + filtro de Minecraft y, después, una instancia compatible o una nueva. Los shaders siguen pasando por la comprobación de Iris. Los modpacks crean su propia instancia, así que solo llevan el filtro.
- **Fabric API automática**: al crear o lanzar una instancia Fabric por primera vez se descarga la Fabric API de su versión de Minecraft (Modrinth, con comprobación de huella) si no la tiene. Se hace una sola vez por instancia: si la borras, no se vuelve a poner. No se aplica a modpacks importados.
- **Redes**: enlaces a GitHub (`JustMarcoDev`), Twitch (`justmarcodrt`) e Instagram (`justmarcodev`).

### 0.2.15-beta.7 — Instalar mods con asistente

- **Asistente de instalación de mods**: al pulsar Instalar se abre un panel para elegir el cargador (Fabric, Forge, NeoForge) y la versión del mod (con su versión de Minecraft); con «Siguiente» se elige una instancia compatible o se crea una nueva (nombre y versión de Minecraft). Se instala exactamente el archivo elegido (con comprobación de huella en Modrinth) y sus dependencias obligatorias para esa instancia. Solo para mods; shaders y texturas siguen como antes.
- **Borrar instancia** desde la lista de instancias (con confirmación).
- **Sin permisos de administrador al actualizar**: el instalador ignora una instalación antigua «para todos los usuarios» (clave de HKLM) y siempre instala en modo usuario (`build/installer.nsh`, macro `customInit`). Si el launcher sigue instalado en Archivos de programa, la actualización crea la copia nueva en tu carpeta de usuario; la antigua se puede desinstalar desde Windows.
- **Arreglo**: el botón «Continuar» ya no se dibuja encima del menú de Lanzar juego.

### 0.2.15-beta.6 — Menú de pausa de Nova y fondos más ligeros

- **Menú de pausa de Nova**: sustituye al de Minecraft en 1.20.1, 1.21.1 y 1.21.4 (un jugador y multijugador, sin «Abrir a LAN»). Botones: Volver al juego, Ajustes, Logros, Estadísticas, Abrir launcher y Guardar y salir / Desconectar. El fondo es el juego oscurecido (en 1.20.1 solo oscurecido, sin desenfoque).
- **Fondos de vídeo más ligeros**: el launcher genera 1080p y 720p; el mod usa 720p si la pantalla mide menos de 1080 px o con `-Dnova.lowpower=true` (lo envía el modo de bajos recursos). Los fondos se pausan y liberan texturas fuera del menú de título y decodifican bajo demanda.
- **Más versiones del mod**: Minecraft 1.21.4 (capa de compatibilidad `mod/src/compat`). `mod/versions.txt` admite una tercera columna (`legacy`/`rl`) y `release.yml` compila cada versión.

### 0.2.15-beta.5 — Instalación sin administrador y menú de Nova actualizable

- El instalador ya no pide permisos de administrador (siempre en `%LOCALAPPDATA%\Programs\Nova Launcher`) y las actualizaciones no muestran UAC. Quien lo instaló «para todos» debe desinstalar y reinstalar una vez; los datos de `.nova` se conservan.
- El menú de Nova (el mod) se puede actualizar sin sacar una versión nueva del launcher: cada release sube los `.jar` y un `nova-menu.json` con sha256; el launcher lo comprueba, descarga el jar más nuevo, verifica la huella y, si algo falla, usa el incluido.

### 0.2.15-beta.4 — Limpieza del código

- Revisión completa del código con un analizador: quitadas funciones, variables y accesos internos que nadie usaba (`serversDat`, `rc`, `acc:list`, `srv:sync` y algunas variables sueltas). Sin errores de variables sin definir en `main.js` ni en la interfaz. El CSS y los iconos del mod no tenían nada sin uso.

### 0.2.15-beta.3 — El canal Beta también recibe las estables

- Arreglado: con el canal Beta solo llegaban las betas. Ahora el launcher mira todas las versiones publicadas y se actualiza a la de número más alto (beta o estable), así que cuando sale la estable también se actualiza a ella.

### 0.2.15-beta.2 — Modo bajo consumo

- Nuevo ajuste «Modo bajo consumo» (Ajustes → Rendimiento) para PCs con poca RAM; objetivo: menos de 1 GB. Se activa solo en PCs con 8 GB o menos y aplica el perfil económico una vez.
- El launcher libera memoria al minimizarlo o al pasar un rato sin foco; límite de memoria para la interfaz; menos procesos de Chromium.
- Quitado el fondo «Espacio oscuro» del menú de Nova (si lo tenías elegido, pasa al agujero negro).

### 0.2.15-beta.1 — Fondo Earth

- Mod: nuevo fondo animado integrado «Earth» (vídeo en bucle, 1080p, 15 fps).

### 0.2.15-beta.1 — Fondo Earth

- Mod: nuevo fondo animado integrado «Earth» (la Tierra desde el espacio, en bucle, a velocidad 0,5, 1080p, 15 fps).

### 0.2.14 — Menú de Nova en el juego, fondos propios y perfil

- Menú de Nova dentro de Minecraft (1.21.1 y 1.20.1): perfil, fondos animados (Agujero negro, Nebulosa y Espacio oscuro), color de los botones y botón «Confirmar cambios». Los textos siguen el idioma del juego.
- Fondos propios: arrastra fotos o vídeos a la carpeta y aparecen solos, con nombre editable y botones para cambiarlos o eliminarlos.
- Botón «Añadir cuenta» (sin conexión o Microsoft); al entrar por primera vez hay que crear un perfil.
- Idiomas nuevos, portugués de Brasil y de Portugal, e informes de errores de descarga.
- Mejoras: arranque más rápido, guardado seguro, Modo juego, descargas que continúan y CSS reorganizado.
- Instalador preparado para firma de código (si Windows avisa: Más información → Ejecutar de todos modos).

### 0.2.14-beta.22 — Fondo Nebulosa

- Mod: nuevo fondo animado integrado «Nebulosa» (vídeo en bucle, 1080p, 15 fps, igual que el agujero negro).

### 0.2.14-beta.21 — Perfil obligatorio

- Launcher: al entrar por primera vez hay que crear un perfil (offline o Microsoft).
- Mod: nuevo icono de idiomas (estilo traductor) e iconos siempre blancos.

### 0.2.14-beta.20 — Menú de Nova con confirmación e idiomas

- **Añadido:** botón «Confirmar cambios» en el menú de Nova (los cambios de fondo y color solo se guardan al confirmar); los textos del mod siguen el idioma del juego (es, en, fr, de, it, pt).
- **Mejorado:** icono de la Tierra con continentes y nuevo agujero negro, en blanco con toque del color de acento; CSS reorganizado y comentado.
- **Arreglado:** un clic en el menú de Nova ya no activa el botón que hay debajo.

### 0.2.14-beta.19 — Fondos propios y cuentas más fáciles

- **Añadido:** botón «Añadir cuenta» sobre Ajustes; carpeta de fondos (arrastra fotos/vídeos y aparecen en el menú de Nova); nombre editable, cambiar y eliminar por fondo.
- **Mejorado:** menú de Nova centrado y por encima de los títulos; botón de usuario más pequeño; icono del mundo en blanco; nuevo icono de Nova.
- **Arreglado:** error `EPERM: operation not permitted, rename` (reintentos y copia de respaldo cuando el antivirus bloquea el archivo).

### 0.2.14-beta.18 — Menú de Nova renovado dentro del juego

- Añadido: panel de perfil con tu skin, tu nombre y si la cuenta es Premium o no; panel de Nova para cambiar el fondo, el color de los botones y añadir tu propia foto o vídeo (el launcher lo convierte); ayuda con título y descripción corta en cada botón.
- Iconos nuevos: persona (Un jugador), dos personas (Multijugador), planeta Tierra (Idioma) y cubo (Realms).
- Mejorado: botones del inicio más pequeños y centrados con la tipografía Poppins; botón de cerrar más pequeño; el aviso de abajo indica que Nova no está afiliado, respaldado ni distribuido por Mojang o Microsoft.
- Arreglado: con el juego abierto las animaciones del launcher ya no se cortan.

### 0.2.14-beta.17 — Interfaz visible al jugar y instalador preparado para firma

- Arreglado: al abrir Minecraft el launcher se quedaba solo con el fondo (interfaz invisible). El Modo juego pausaba las animaciones de entrada y los paneles se quedaban transparentes; ahora las animaciones terminan al instante.
- El instalador sale con los datos del programa (nombre, versión, empresa) y, si hay un certificado de código configurado, firmado. Si Windows muestra «Windows protegió su PC»: **Más información → Ejecutar de todas formas**.

### 0.2.14-beta.16 — Vídeo en 1080p y ajustes más simples

- Vídeo de fondo del menú del juego en 1920×1080 (15 fps, unos 30 MB), con el logo y los botones un poco más abajo.
- Arreglado: el launcher se congelaba al abrir el juego con la consola abierta (se repintaban miles de líneas); ahora solo se añaden las nuevas.
- Ajustes más cortos: quitados «ID de aplicación de Discord» (se usa uno fijo), «Argumentos JVM», «Volver a mostrar el launcher al cerrar el juego» (siempre reaparece), «Icono junto al reloj de Windows» (al minimizar se minimiza, no se cierra) y «Mostrar el saludo» (siempre se muestra).

### 0.2.14-beta.15 — Vídeo de fondo, modo seguro y mod más ligero

- El menú de Nova usa un vídeo de agujero negro en bucle como fondo (quitados el agujero negro y las estrellas anteriores).
- Botones más pequeños y cuidados; textos de abajo más pequeños; el menú usa el logo del propio Minecraft.
- Modo seguro: «Jugar sin el menú de Nova» por instancia, o Mayús al pulsar Jugar.
- Licencias de terceros: `THIRD-PARTY-NOTICES.txt` y enlace en Ajustes → Acerca de.
- El mod pesa unos 80 KB (fuentes recortadas, sin imágenes grandes) y «Crear version» lo compila desde `mod/` (versiones en `mod/versions.txt`).

### 0.2.14-beta.14 — Logo oficial, menú minimalista y más rendimiento

- Menú del juego con el logo de Minecraft Java Edition y botones minimalistas, centrados, cuadrados con esquinas redondeadas.
- Al salir de Singleplayer vuelve el menú de Nova (antes salía el normal).
- Ajuste «Optimizar el juego»: argumentos de Java (G1 afinado) para menos tirones.
- El launcher reduce su consumo mientras el juego está en segundo plano.

### 0.2.14-beta.13 — Menú de Nova rediseñado y consola al jugar

- Menú dentro del juego rediseñado: textos, iconos y botones más pequeños y redondos, con tipografía suave (sin estilo pixelado).
- Agujero negro nuevo, más detallado y más grande.
- Ajuste «Abrir la consola al jugar»: se abre la pestaña Consola al lanzar el juego.
- Quitado el mini panel de consola que aparecía abajo a la derecha.

### 0.2.14-beta.12 — Fabric incluido y diagnóstico del menú

**Mejorado**
- Fabric va incluido en el instalador (Minecraft 1.21.1 y 1.20.1): el menú de Nova arranca sin descargar nada de Fabric, también con bloqueos de red
- Los fallos de conexión indican con qué servidor no se pudo conectar, en lugar de «fetch failed»
- La consola del juego explica si el menú de Nova está activo o por qué no (versión no compatible, Forge/NeoForge…)

### 0.2.14-beta.11 — Menú de Nova rediseñado y versión Nova

**Añadido**
- Pantalla de título de Nova rediseñada: logo de Minecraft Java Edition, agujero negro de fondo, botones Singleplayer y Multiplayer redondos con toque espacial, perfil de Nova Launcher arriba a la izquierda, X roja para cerrar el juego, versión abajo a la izquierda y logo de Nova Launcher abajo a la derecha
- Fila de cinco botones: A (ajustes de Minecraft), L (idioma), N (candado, reservado), C (Minecraft Realms) y M (abre los ajustes del launcher desde el juego)
- «Vanilla» pasa a llamarse «Nova»: la misma versión de Minecraft con el menú y las mejoras de Nova (internamente sigue usando Fabric)

### 0.2.14-beta.10 — Menú de Nova dentro del juego

**Añadido**
- Menú de Nova dentro del juego: un mod de Fabric incluido de fábrica que sustituye la pantalla de título de Minecraft por la de Nova (fondo espacial con agujero negro, logo, botones propios, tarjetas y barra de iconos). Es obligatorio y no se puede quitar. Las instancias Vanilla se lanzan con Fabric por debajo para poder cargarlo; si Fabric no se puede preparar, se juega en vanilla normal. De momento solo en Minecraft 1.21.1 y 1.20.1; Forge y NeoForge no lo llevan

### 0.2.14-beta.9 — Idioma en el asistente, color y versiones

**Añadido**
- Paso de idioma en el asistente de bienvenida cuando se repite desde Ajustes (el selector del primer arranque ya existía)

**Mejorado**
- El color del launcher y el color personalizado ya coinciden: Ajustes se actualiza al cambiar el color desde el asistente, y el color personalizado se aplica mientras lo eliges
- La lista de versiones empieza filtrada por Release
- Arreglado el error «Cannot find latest.yml» al buscar actualizaciones: cada versión (también las beta) publica ahora latest.yml y el flujo lo comprueba antes de publicar

**Quitado**
- X, Discord y TikTok de la zona de redes del creador

### 0.2.14-beta.8 — Guardado seguro, caché de imágenes limitada y instalador más ligero

**Añadido**
- Caché de imágenes como apartado de la Limpieza de espacio (Ajustes → Juego), con su tamaño

**Mejorado**
- Los archivos de ajustes, instancias y ventana se guardan de forma segura: se escriben en un archivo temporal y se conserva una copia .bak; si uno se estropea, el launcher recupera la copia al abrir
- La caché de imágenes se limpia sola al arrancar, en segundo plano: borra lo que lleva más de 30 días sin usarse y, si pasa de 100 MB, lo más antiguo hasta bajar de 80 MB
- El instalador pesa menos: el código se minifica al compilar, la compresión es máxima y se quita un logo que la app no usa
- El icono de la bandeja de Windows se ve nítido con cualquier escalado de pantalla (tray.ico con 5 tamaños)
- El código de la vista previa del navegador va aparte (js/vista-previa.js) y no entra en el launcher instalado

### 0.2.14-beta.7 — Modo juego, mods revisados y descargas que continúan

**Añadido**
- Modo juego (Ajustes → Rendimiento, activado por defecto): al lanzar Minecraft el launcher para por completo las animaciones y se esconde en la bandeja (o se minimiza si la bandeja está desactivada); al cerrar el juego vuelve a aparecer
- Revisión de mods antes de jugar (Ajustes → Juego, activada por defecto): avisa de mods de otro cargador o de otra versión de Minecraft, de mods incompatibles entre sí y de dependencias obligatorias que faltan. Puedes jugar igualmente, desactivar los problemáticos, instalar lo que falta o cancelar

**Mejorado**
- Las descargas que se cortan continúan desde donde se quedaron en vez de empezar de cero (archivo .part), con hasta 3 reintentos (1, 3 y 8 s) y comprobación de la huella al final
- La Limpieza de espacio también borra las descargas a medias de más de 2 días
- El launcher arranca más rápido: Mods, Instancias, Ajustes, Servidores, Redes y Consola se cargan la primera vez que se abren
- Con varias instancias abiertas, el launcher solo reaparece al cerrar la última

### 0.2.14-beta.6 — Seguridad y fiabilidad

**Añadido**
- Botón «Reportar un error» en la ventana de error de descarga y en el Diagnóstico: abre una incidencia nueva en GitHub con el informe pegado
- Tiempo restante en las descargas (por ejemplo «faltan 1 min 20 s»)
- Una prueba en tests/ avisa de los textos sin traducir en cada idioma antes de publicar

**Mejorado**
- Las sesiones de Microsoft se guardan cifradas (safeStorage); las antiguas se cifran solas al arrancar
- El launcher recuerda el tamaño y la posición de la ventana, también si estaba maximizada
- Las imágenes de Modrinth se guardan en el PC: cargan al instante y sin conexión

### 0.2.14-beta.5 — Publicación más fiable

**Mejorado**
- Incluye todo lo de la 0.2.14-beta.4 (idioma bajo demanda, disco sin bloqueos y Electron 44)
- La publicación de versiones ya no se atasca si queda una release a medias de un intento anterior

### 0.2.14-beta.4 — Optimización: arranque más rápido y sin congelaciones

**Mejorado**
- Solo se carga el idioma elegido en vez de los ocho: el launcher abre antes y gasta menos memoria
- La limpieza de espacio, las copias de seguridad, el borrado de instancias y la instalación o exportación de modpacks ya no congelan la ventana con muchas carpetas o mundos grandes
- El asistente de bienvenida, la limpieza de espacio y el buscador (Ctrl + K) se cargan la primera vez que se usan
- Electron actualizado de la versión 33 a la 44 (parches de seguridad y un Chromium más reciente)

### 0.2.14-beta.3 — Portugués de Brasil y de Portugal, e informes de errores de descarga

**Añadido**
- Português (Brasil) con su bandera; Português (Portugal) pasa a tener la bandera de Portugal
- Cuando falla la descarga de un mod o modpack se guarda un informe con la causa (Ajustes → Juego → Informes de errores) y la ventana de error ya dice el motivo

**Mejorado**
- Instalar modpacks: el error indica en qué paso falla, la descompresión tiene alternativa con PowerShell y se informa de los archivos que no se descargan

### 0.2.14-beta.2 — Banderas en la selección de idioma

**Añadido**
- Cada idioma lleva su bandera (dibujada en el propio launcher, porque Windows no muestra los emojis de bandera) en el selector del primer arranque y en Ajustes → Interfaz

### 0.2.14-beta.1 — Idiomas, preparación en segundo plano, limpieza de espacio e instancias en lista

**Añadido**
- Seis idiomas: español (España), español (Latinoamérica), English (US), français, Deutsch, italiano y português; la primera vez que se abre el launcher aparece un selector (viene marcado el idioma del sistema) y después se cambia en Ajustes → Interfaz
- Preparar antes de jugar: al elegir una versión en la portada se descarga en segundo plano lo que falte (Java, librerías y cargador); al pulsar Lanzar el juego se abre casi al instante (se puede desactivar en Ajustes → Rendimiento)
- Limpieza de espacio (Ajustes → Juego): detecta versiones y librerías que ninguna instancia usa, copias de seguridad antiguas y registros viejos, y los borra con un clic indicando cuánto espacio se libera
- Instancias: favoritas fijadas arriba (★), etiquetas («Survival», «Pruebas»), nota por instancia y orden por nombre, último uso o tiempo jugado

**Mejorado**
- Las instancias se muestran en lista en vez de en recuadros, con búsqueda y filtro por etiqueta
- La limpieza es prudente: no toca nada de lo que usa alguna instancia, nada con menos de 2 días y se niega a borrar mientras Minecraft está abierto

### 0.2.13 — Sin conexión, descargas, diagnóstico, arrastrar y soltar e inglés

**Añadido**
- Botón «Continuar» en la portada: abre Minecraft y entra directo al último mundo jugado (desde la 1.20)
- Arrastrar y soltar sobre la ventana un .jar, .mrpack o .zip (mundo, shader o texturas): el launcher pregunta qué es y en qué instancia instalarlo
- «Tarjeta gráfica» por instancia, para obligar a usar la potente en portátiles con dos (Windows), y ajustes de Java ya preparados: Rendimiento y Pocos tirones
- Botón Diagnóstico (Ajustes → Juego): revisa conexión, RAM, Java, disco, cuenta, mods y la última partida, y copia un informe
- Descargas con pausa, cancelar y límite de velocidad (cuadro abajo a la izquierda y ajuste en Rendimiento)
- Inglés, con selector en Ajustes → Interfaz; los idiomas son archivos en la carpeta lang
- Revisión automática antes de publicar: comprueba el código y que la app arranca; si falla, no se sube nada

**Mejorado**
- Jugar sin internet: el launcher recuerda qué Java necesita cada versión y, sin conexión, usa el ya instalado; una sesión de Microsoft que no se puede renovar ya no bloquea (se juega como offline)
- El código de la interfaz está partido en archivos (estilos y una pestaña por archivo)

### 0.2.13-beta.1 — Arreglos de la 0.2.12 y limpieza

**Mejorado**
- La mini consola de la esquina se cierra sola cuando se cierra Minecraft; ahora tiene un aspecto de cristal y sin barra horizontal
- Barras de desplazamiento nuevas en todo el launcher: finas, redondeadas y del color elegido
- Los colores del launcher en Ajustes → Apariencia están al final de la fila, como el resto de ajustes
- El agujero negro sigue moviéndose aunque la ventana no tenga el foco (más despacio, a 15 FPS) y mientras juegas (hasta 30 FPS)
- El menú de versión de la portada se ve nítido, sin el texto difuminado

**Quitado**
- Nova Network y Nova Pack (tarjeta de Servidores, instalación del pack y sus archivos)
- El cuadro «Ventajas exclusivas de Nova»

### 0.2.12 — Cuentas, consola, mundos y más comodidad

**Añadido**
- Varias cuentas (Microsoft y offline) con cambio rápido desde tu nombre en la barra superior
- Tiempo jugado y última vez abierta de cada instancia
- Galería de capturas de pantalla: abrir, copiar y borrar
- Pestaña Consola con colores para errores y avisos, buscador y botones para copiar o guardar
- Icono junto al reloj de Windows y avisos cuando termina una descarga, hay una actualización lista o Minecraft se cierra por un error
- Ventana «Novedades de esta versión», que sale la primera vez que abres una versión nueva
- Canal Beta (Ajustes → Rendimiento) y botón para volver a una versión anterior (Ajustes → Acerca de)
- Mundos de cada instancia: ver, copiar a otra instancia e importar mapas .zip
- Tus propios servidores en la pestaña Servidores, con ping y jugadores; también se guardan en la lista del juego
- Shaders que funcionan siempre: si falta Iris, el launcher lo instala junto a Sodium o crea una instancia Fabric preparada
- Asistente de bienvenida de 4 pasos (cuenta, RAM, tema y primera versión)
- Buscador global con Ctrl + K (versiones, mods, instancias y ajustes)
- Importar desde el launcher oficial, CurseForge y Prism
- Guardar y cargar la personalización en un archivo
- Notas automáticas en GitHub: el flujo «Crear version» copia la entrada del historial a la página de la versión

**Mejorado**
- Los servidores populares también muestran el ping
- Los atajos Alt + 1…8 incluyen la Consola

**Quitado**
- El campo «Nombre de usuario» suelto de Ajustes: ahora los nombres offline se gestionan en Cuentas

### 0.2.11 — Más estabilidad, gestor de mods y copias de seguridad

**Añadido**
- Aviso cuando Minecraft se cierra por un error, con las últimas líneas del registro y la causa probable (falta de RAM, Java equivocado, mod incompatible…); el registro de cada partida se guarda en un archivo
- Gestor de mods de cada instancia: ver, activar o desactivar, borrar, añadir un .jar y actualizar (uno a uno o todos)
- Opciones por instancia: renombrar, duplicar, icono y color, abrir su carpeta, RAM y Java propios y elegir la versión de Fabric, Forge o NeoForge
- Exportar e importar instancias en .mrpack (Modrinth) o .zip
- Copias de seguridad de los mundos: automáticas antes de actualizar mods o el Nova Pack, con botón de restaurar
- Al instalar un modpack puedes elegir su versión; la compatible con tu Minecraft sale primero y recomendada

**Mejorado**
- Los archivos descargados se comprueban con su huella y se reintentan si llegan mal
- Los modpacks y el Nova Pack se descargan 6–8 archivos a la vez
- Un modpack instalado ya no se confunde con la instancia normal de la misma versión
- Corregido el repositorio de actualizaciones en `package.json` (ahora `JustMarcoDev`)

### 0.2.10 — Servidores, Nova Pack y vuelta al tamaño de la 0.2.8

**Añadido**
- Pestaña Servidores con los más populares, jugadores en línea y botón «Unirse» que abre Minecraft y entra automáticamente
- Nova Network: tarjeta con el modpack propio del launcher (Nova Pack), actualizable desde GitHub sin sacar versión nueva
- Preparación de ventajas exclusivas (cosméticos): `docs/VENTAJAS.md` y `novapack/cosmetics.json`
- Guía para montar el servidor: `docs/NOVA-SERVER.md`
- Atajo Alt + 4 para Servidores

**Mejorado**
- En pantalla completa (1920×1080) el launcher se ve como en la 0.2.8, sin estirarse
- Al unirse a un servidor se crea o reutiliza una instancia Vanilla de la versión correcta

**Quitado**
- Escalado automático de la 0.2.9
- Sistema de amigos (de momento, por el coste del servidor) y `docs/AMIGOS.md`

### 0.2.9 — Más espacio en la portada, pantalla completa, mods y Astrion Studio

**Añadido**
- Pantalla de carga con «Un proyecto dirigido por Astrion Studio», el copyright y el aviso de que Nova Launcher no tiene relación con Mojang ni con Microsoft (también en Ajustes → Acerca de)
- Escalado automático según la resolución: en pantallas grandes (hasta 1920x1080 o más) el launcher se agranda proporcionalmente para que nada se vea pequeño ni estirado

**Mejorado**
- Portada con más espacio: el agujero negro es más grande y está más separado del botón de lanzar
- Pantalla completa: texto más nítido y proporcionado, y el launcher se recalcula al maximizar, restaurar o cambiar a pantalla completa
- Nuevo icono de Mods: una pieza de puzle
- Página de Mods: las tarjetas ya no se solapan, todas tienen la misma altura, las etiquetas de cargador (Fabric, Forge…) pasan a una línea propia y se muestra la versión estable más reciente en vez de un snapshot

**Quitado**
- Nada en esta versión

### 0.2.8 — Arreglos de la portada, actualización automática y más accesibilidad

**Añadido**
- Actualización 100% automática: al terminar la descarga el launcher avisa con una cuenta atrás de 10 segundos y se reinicia solo (con botones «Instalar ya» y «Cancelar»); si estás jugando, espera a que cierres Minecraft
- Ajustes de actualización: instalar automáticamente y mostrar o no la ventana de aviso
- Accesibilidad: filtros para daltonismo (protanopia, deuteranopia, tritanopia) y escala de grises, modo dislexia, etiquetas de texto en la barra lateral, botones y casillas más grandes, paneles sólidos, espaciado entre palabras y atajos de teclado
- Lectores de pantalla: nombres accesibles en la barra lateral y estado del launcher anunciado en voz alta
- Rendimiento: perfiles de un clic (Máxima calidad, Equilibrado y Ahorro), aceleración por hardware opcional, número de versiones mostradas, botón para limpiar la caché y cálculo del espacio usado
- Aviso en las novedades de la próxima gran actualización (0.3.0)

**Mejorado**
- Portada con más espacio: el agujero negro y el botón de lanzar respiran más
- El menú del botón de lanzar queda siempre por encima, se ve entero y se abre hacia arriba si abajo no cabe; se cierra solo con un clic fuera o con Esc

**Quitado**
- Nada en esta versión

### 0.2.7 — Discord para todos, mods y modpacks, aviso de actualización

**Añadido**
- Discord: al tener Discord y el launcher abiertos a la vez, tu perfil muestra «Nova Launcher» con el logo, la versión del launcher y, al jugar, la versión de Minecraft con el tiempo de partida; se conecta solo aunque abras Discord después
- Botón «Descargar Nova Launcher» en la actividad de Discord para que tus amigos lo instalen
- Mods y Modpacks: pestañas para Mods, Modpacks, Shaders y Texturas, orden por descargas, seguidos, nuevos o actualizados, 20 categorías, botón «Cargar más» y contador de resultados
- Los mods instalan solos sus dependencias obligatorias (por ejemplo Fabric API)
- Los modpacks de Modrinth ya no se limitan a la versión elegida en la portada: se muestran todos y se crea una instancia propia
- Shaders y texturas se guardan en la carpeta correcta de la instancia
- Aviso «1 actualización pendiente» en la pantalla principal, ventana emergente al abrir, punto rojo en el menú y botón «Actualizar ahora» que descarga e instala de una vez
- Acceso directo del escritorio: se crea al actualizar si no existía y hay un botón en Ajustes → Acerca de para crearlo cuando quieras
- Icono propio (el logo de la app) para el .exe, el instalador y el acceso directo

**Mejorado**
- El launcher busca actualizaciones nada más abrir y cada vez que vuelves a la ventana
- Búsqueda de mods con tarjetas más completas: autor, descargas, seguidores, categorías y versiones

**Quitado**
- Nada en esta versión

### 0.2.6 — Discord, logos oficiales y botón de lanzar nuevo

**Añadido**
- Integración con Discord: tu perfil muestra «Jugando a Minecraft 1.21.1» (con la versión, el cargador y el tiempo) y «En el launcher» cuando estás en el launcher
- Ajustes de Discord: activar o desactivar, ID de aplicación y estado de la conexión en directo
- El instalador crea el acceso directo en el escritorio (también al actualizar desde el launcher)

**Mejorado**
- Botón de lanzar rediseñado: cristal oscuro con borde del color de acento, icono de play con brillo y flecha de versiones mejor integrada
- Redes: logos oficiales (YouTube, Twitch, TikTok, Instagram, X, Discord y GitHub) con animación de entrada, flotado suave y efecto al pasar el ratón; siguen en «Próximamente»
- Ajustes de apariencia: las opciones con muchas casillas (como el tema de fondo) pasan a una segunda línea y ya no se comprimen

**Quitado**
- Nada en esta versión

### 0.2.5 — Actualizar desde el propio launcher, portada nueva y redes

**Añadido**
- Actualización desde el launcher: aviso en la portada y en la barra superior, botón «Descargar», barra de progreso y botón «Reiniciar e instalar»
- Tus mundos, mods, instancias y ajustes se conservan al actualizar (viven fuera de la carpeta de instalación)
- Ajuste «Descargar actualizaciones automáticamente» (si lo apagas, tú decides cuándo descargar)
- Sección «Redes» con las redes sociales del creador (por ahora vacías, listas para añadir los enlaces)

**Mejorado**
- Botón de lanzar rediseñado: icono de play, texto más claro y flecha de versiones como segmento propio con animación
- Portada compacta: las novedades se ven sin tener que bajar
- Acerca de: muestra el estado de la actualización en directo
- Texto de los ajustes de actualización más claro

**Quitado**
- Nada en esta versión

### 0.2.4 — Ajustes, versiones y agujero negro (incluye todas las correcciones)

**Añadido**
- Ajustes por apartados: Cuenta, Juego, Apariencia, Fondo, Interfaz, Accesibilidad, Rendimiento y Acerca de
- Detección de la RAM del PC: el deslizador tiene como tope tu memoria total y recomienda el 50%
- Colores del launcher (9) y color personalizado libre; 8 temas de fondo
- Personalización del agujero negro: color, tamaño, velocidad, inclinación, cantidad de estrellas, lente gravitacional, resplandor y mostrarlo o no en otras pestañas
- Interfaz a tu gusto: redondeo de esquinas, transparencia y desenfoque de los paneles, densidad, ancho de la barra lateral, y mostrar u ocultar saludo, skin, novedades, instancias y estado
- 26 tipografías, más una casilla para escribir cualquier fuente instalada; tamaño de texto, negrita, espaciado de letras e interlineado
- Accesibilidad: alto contraste, resaltar el foco del teclado y reducir animaciones
- Rendimiento: calidad del fondo, límite de FPS, ahorro mientras juegas y pausa cuando la ventana no tiene el foco
- Porcentaje de carga (0% a 100%) en la animación de entrada
- Todas las versiones oficiales de Minecraft (release, snapshot, beta y alpha) con filtro «Todas», contador, búsqueda y botón «Recargar lista»
- Copia local de la lista de versiones para que aparezcan también sin conexión
- Compatibilidad de Fabric, Forge y NeoForge leída de sus listas oficiales (incluida la numeración nueva de NeoForge)
- Botón «Buscar actualizaciones», interruptor de actualización automática y versión real instalada en la tarjeta Estado
- Opciones de juego: volver a mostrar el launcher al cerrar Minecraft y mostrar u ocultar el registro del juego
- Botón para restablecer la personalización y este historial dentro de la app

**Mejorado**
- Agujero negro: disco con anillos y gas, arco de luz sobre la sombra, anillo de fotones y estrellas deformadas por la gravedad
- Animación de entrada: ondas de luz, letras que aparecen una a una y barra de carga
- Icono de ajustes: ahora es un engranaje
- Optimización: fondo dibujado con imágenes precalculadas, 30 o 60 FPS a elegir, pausa si el launcher está minimizado, sin foco o con Minecraft abierto
- Optimización: listas largas de versiones con renderizado diferido, búsqueda con retardo y selector de la portada que no se reconstruye sin necesidad
- Optimización: ventana sin parpadeo blanco al abrir y una sola instancia del launcher a la vez
- Iconos de los ajustes rediseñados

**Quitado**
- Nada en esta versión

### 0.2.3 — Agujero negro e intro

**Añadido**
- Agujero negro animado como fondo de todo el launcher
- Animación de entrada con logo
- Animaciones de entrada y de aparición de paneles
- Logo del launcher (opción A: Horizonte)

**Mejorado**
- Botón de lanzar con brillo y efecto al pasar el ratón
- Barra de progreso más suave
- Paneles con efecto cristal

**Quitado**
- Astronauta y cohete de la portada

### 0.2.2 — Rediseño de la portada

**Añadido**
- Portada inspirada en Lunar Client con botón grande de lanzar
- Instancias automáticas: se crean solas al jugar una versión
- Iconos propios en lugar de emojis
- Color de acento a elegir
- Novedades oficiales de Mojang en la portada
- Indicador de instancias en ejecución y skin en la barra superior

**Mejorado**
- Diseño general mucho más pulido

**Quitado**
- Crear instancias a mano como paso obligatorio

### 0.2.0 — Instalador y cuentas

**Añadido**
- Instalador de Windows con carpeta de instalación a elegir
- Inicio de sesión con Microsoft además del modo offline
- Descarga automática del Java correcto para cada versión
- Instancias separadas con sus propios mundos y mods
- Mods de Modrinth y CurseForge, y modpacks de Modrinth
- Actualizaciones automáticas desde GitHub Releases

**Mejorado**
- Nada en esta versión

**Quitado**
- Nada en esta versión

### 0.1.0 — Primera versión

**Añadido**
- Lanzamiento de Minecraft Vanilla, Fabric, Forge y NeoForge
- Lista de versiones de Mojang
- Búsqueda e instalación de mods de Modrinth
- Ajustes básicos: usuario, RAM, Java, resolución y argumentos JVM

**Mejorado**
- Nada en esta versión

**Quitado**
- Nada en esta versión
