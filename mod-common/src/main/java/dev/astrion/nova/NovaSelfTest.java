package dev.astrion.nova;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.Executor;
import java.util.concurrent.TimeUnit;
import java.util.function.Supplier;

/**
 * Robot de pruebas (-Dnova.selftest=true). Lo usa el CI en Linux con xvfb para cada versión de Minecraft:
 * 1) espera a la pantalla de título y comprueba que es NovaTitleScreen;
 * 2) prueba el zoom (el campo de visión se encoge al mantenerlo y vuelve a 1 al soltarlo);
 * 3) abre el menú de pausa de Nova y deja que se dibuje;
 *    y después el editor del HUD (pestañas «Elementos» y «Juego»);
 * 4) en cada paso escribe «[NOVA-SELFTEST] SHOT <nombre>» (el CI hace la captura de la pantalla en ese momento) y
 *    termina con «[NOVA-SELFTEST] PASS» y código 0, o con «FAIL <motivo>» y código 1.
 * No usa ninguna API de Minecraft: la pantalla de título le pasa lo que necesita.
 */
final class NovaSelfTest {
    private NovaSelfTest() { }

    static final boolean ON = "true".equals(System.getProperty("nova.selftest"));
    private static boolean started;

    private static void log(String s) { System.out.println("[NOVA-SELFTEST] " + s); System.out.flush(); }

    private static void fail(String why) {
        log("FAIL " + why);
        Runtime.getRuntime().halt(1);
    }

    /** Prueba pura: una imagen con degradado y la cuadrícula de tercios dibujada en blanco; al borrarla vuelve a lo que había. */
    private static boolean gridCheck() {
        try {
            java.awt.image.BufferedImage im = new java.awt.image.BufferedImage(30, 30, java.awt.image.BufferedImage.TYPE_INT_RGB);
            for (int y = 0; y < 30; y++) for (int x = 0; x < 30; x++) im.setRGB(x, y, 0x010101 * (x * 6));
            for (int i = 0; i < 30; i++) { im.setRGB(10, i, 0xFFFFFF); im.setRGB(20, i, 0xFFFFFF); im.setRGB(i, 10, 0xFFFFFF); im.setRGB(i, 20, 0xFFFFFF); }
            long now = System.currentTimeMillis();
            NovaPhotoCore.gridDrawn(30, 30, 30, 30, now);
            if (!NovaPhotoCore.eraseGrid(im, now)) return false;
            int v = im.getRGB(10, 5) & 255;   // esperado 10*6 = 60
            return Math.abs(v - 60) <= 2 && Math.abs((im.getRGB(5, 20) & 255) - 30) <= 2;
        } catch (Throwable t) { return false; }
    }

    private static <T> T onMain(Executor main, Supplier<T> s) throws Exception {
        CompletableFuture<T> f = new CompletableFuture<>();
        main.execute(() -> { try { f.complete(s.get()); } catch (Throwable t) { f.completeExceptionally(t); } });
        return f.get(20, TimeUnit.SECONDS);
    }

    /** La pantalla de título la llama una vez en init(): main = ejecutor del hilo del juego; cur = nombre de la pantalla abierta; pause = abre el menú de pausa de Nova; hud = abre el editor del HUD; ach = abre la pantalla de logros. */
    static void start(Executor main, Supplier<String> cur, Runnable pause, Runnable hud, Runnable ach) {
        if (!ON || started) return;
        started = true;
        Thread t = new Thread(() -> {
            if (!gridCheck()) fail("la cuadricula del modo foto no se borra de la captura");
            try {
                Thread.sleep(3000);
                String s = onMain(main, cur);
                if (s == null || !s.endsWith("NovaTitleScreen")) { fail("la pantalla de título no es NovaTitleScreen sino " + s); return; }
                log("TITLE OK");
                log("SHOT title"); Thread.sleep(2500);

                // zoom
                float min = 9f;
                NovaHud.zoomForce = true;
                for (int i = 0; i < 40; i++) { Thread.sleep(50); min = Math.min(min, (float) (double) onMain(main, NovaHud::zoomMul)); }
                NovaHud.zoomForce = false;
                double end = 9;
                for (int i = 0; i < 40; i++) { Thread.sleep(50); end = onMain(main, NovaHud::zoomMul); }
                log("ZOOM min=" + min + " fin=" + end);
                if (!(min < 0.5f)) { fail("el zoom no acerca (mínimo " + min + ")"); return; }
                if (!(end > 0.98)) { fail("el zoom no vuelve a 1 al soltarlo (" + end + ")"); return; }
                log("ZOOM OK");

                // menú de pausa
                onMain(main, () -> { pause.run(); return 1; });
                Thread.sleep(1800);
                s = onMain(main, cur);
                if (s == null || !s.endsWith("NovaPauseScreen")) { fail("no se abrió NovaPauseScreen sino " + s); return; }
                Thread.sleep(1200);
                log("PAUSE OK");
                log("SHOT pause"); Thread.sleep(2500);

                // editor del HUD: pestaña de elementos (tarjetas) y pestaña de juego
                for (int tab = 0; tab < 2; tab++) {
                    final int tb = tab == 0 ? NovaHudPanel.T_EL : NovaHudPanel.T_GAME;
                    onMain(main, () -> { NovaHudPanel.tab = tb; hud.run(); return 1; });
                    Thread.sleep(1800);
                    s = onMain(main, cur);
                    if (s == null || !s.endsWith("NovaHudScreen")) { fail("no se abrió NovaHudScreen sino " + s); return; }
                    Thread.sleep(800);
                    log(tab == 0 ? "HUD OK" : "HUD JUEGO OK");
                    log(tab == 0 ? "SHOT hud" : "SHOT hudjuego"); Thread.sleep(2500);
                }
                onMain(main, () -> { NovaHudPanel.tab = NovaHudPanel.T_EL; return 1; });

                // pantalla de logros (con datos de ejemplo: se comprueba que el lector entiende el formato)
                NovaAchCore.demo();
                NovaAchCore.Doc ad = NovaAchCore.doc();
                if (ad == null || ad.list.size() != 9 || ad.plat == null || NovaAchCore.filter(ad, "mods", "").size() != 3 || NovaAchCore.filter(ad, "", "g").size() != 3) { fail("el lector de logros.json no entiende el formato"); return; }
                onMain(main, () -> { ach.run(); return 1; });
                Thread.sleep(1800);
                s = onMain(main, cur);
                if (s == null || !s.endsWith("NovaAchScreen")) { fail("no se abrió NovaAchScreen sino " + s); return; }
                Thread.sleep(800);
                log("ACH OK");
                log("SHOT ach"); Thread.sleep(2500);
                log("PASS");
                Runtime.getRuntime().halt(0);
            } catch (Throwable e) {
                e.printStackTrace();
                fail("excepción: " + e);
            }
        }, "nova-selftest");
        t.setDaemon(true);
        t.start();
    }
}
