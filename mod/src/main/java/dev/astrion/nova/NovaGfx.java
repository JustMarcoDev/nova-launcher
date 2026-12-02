package dev.astrion.nova;

import java.awt.*;
import java.awt.image.BufferedImage;
import java.util.HashMap;
import java.util.Map;
import net.minecraft.client.MinecraftClient;
import net.minecraft.client.gui.DrawContext;
import net.minecraft.client.texture.NativeImage;
import net.minecraft.client.texture.NativeImageBackedTexture;
import net.minecraft.util.Identifier;

/** Gráficos suaves (Java2D, con antialiasing) subidos como texturas: nada de píxeles estilo Minecraft. */
public final class NovaGfx {
    public static boolean ok = true;
    static final Map<String, Tex> CACHE = new HashMap<>();
    static int lastScale = -1, seq;
    static int lastAcc = -1;
    /** Sube cada vez que se vacía la caché: las memorias de abajo dejan de valer. */
    static int epoch;


    // Memorias de las últimas texturas pedidas: dibujar el mismo texto o botón en cada fotograma no crea ni busca textos (antes se montaba la clave en cada llamada).
    private static final class TM { String s; float px; int argb; boolean b; int ep; Tex t; }
    private static final TM[] TMEMO = new TM[24];
    private static int tmNext;
    private static final class BM { int w, h, icon, style, acc, sk, ep; String label; boolean hot, en; Tex t; }
    private static final BM[] BMEMO = new BM[48];
    private static int bmNext;

    /** Cambia el color de acento: las texturas se recrean con el nuevo color. */
    public static void setAccent(int argb) { if (argb != NovaGfxCore.accent) { NovaGfxCore.accent = argb; lastScale = -1; } }
    public static final class Tex {
        final Identifier id; final int pw, ph, gw, gh;
        Tex(Identifier id, int pw, int ph, int sc) { this.id = id; this.pw = pw; this.ph = ph; this.gw = pw / sc; this.gh = ph / sc; }
        public int w() { return gw; }
        public int h() { return gh; }
        public void draw(DrawContext c, int x, int y, float alpha) {
            if (alpha <= 0.003f) return;
            NovaCompat.blit(c, id, x, y, gw, gh, 0, 0, pw, ph, pw, ph, Math.min(1f, alpha));
        }
        /** Dibuja la textura a otro tamaño (en píxeles de interfaz). */
        public void drawSized(DrawContext c, int x, int y, int w, int h, float alpha) {
            NovaCompat.blit(c, id, x, y, w, h, 0, 0, pw, ph, pw, ph, Math.min(1f, alpha));
        }
    }

    static int sc(MinecraftClient mc) { return Math.max(1, (int) Math.round(mc.getWindow().getScaleFactor())); }

    /** Si cambia la escala de la interfaz se descartan las texturas para recrearlas nítidas. */
    static int begin(MinecraftClient mc) {
        int s = sc(mc);
        if (s != lastScale || lastAcc != NovaAcc.sig()) {
            lastAcc = NovaAcc.sig();
            for (Tex t : CACHE.values()) { try { mc.getTextureManager().destroyTexture(t.id); } catch (Throwable ignored) { } }
            CACHE.clear();
            epoch++;
            lastScale = s;
        }
        return s;
    }

    static Tex upload(MinecraftClient mc, String key, BufferedImage im, int sc) { return upload(mc, key, im, sc, true); }

    static Tex upload(MinecraftClient mc, String key, BufferedImage im, int sc, boolean smooth) {
        int w = im.getWidth(), h = im.getHeight();
        NativeImage ni = new NativeImage(NativeImage.Format.RGBA, w, h, false);
        for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
            int p = im.getRGB(x, y);   // ARGB no premultiplicado
            NovaCompat.setPixel(ni, x, y, p);
        }
        NativeImageBackedTexture t = NovaCompat.newTex(ni);
        if (smooth) { try { NovaCompat.smooth(t); } catch (Throwable ignored) { } }
        Identifier id = Identifier.tryParse("nova:gfx/g" + (seq++));
        mc.getTextureManager().registerTexture(id, t);
        Tex r = new Tex(id, w, h, sc);
        CACHE.put(key, r);
        return r;
    }

    public static final int I_USER = 0, I_GEAR = 1, I_CLOSE = 2, I_EARTH = 6, I_NOVA = 8, I_REALMS = 10, I_USERS = 11, I_CHECK = 12, I_PLUS = 13, I_HEAD = 14, I_EDIT = 15, I_SWAP = 16, I_TRASH = 17, I_FOLDER = 18, I_RESIZE = 19, I_SERVER = 20, I_PLAY = 21, I_BOLT = 22, I_MODS = 23,
            I_GAUGE = 24, I_CURSOR = 25, I_PIN = 26, I_KEYS = 27, I_SWITCH = 28, I_SHIELD = 29, I_FLASK = 30, I_CLOCK = 31, I_COMPASS = 32, I_HOURGLASS = 33,
            I_DOWNLOAD = 34, I_UPDATE = 35, I_TROPHY = 36, I_STAR = 37, I_CAMERA = 38, I_BELL = 39, I_LOCK = 40;

    public static Tex button(MinecraftClient mc, int w, int h, String label, int icon, int style, boolean hot, boolean enabled) {
        int s = begin(mc);
        int sk = icon == I_HEAD && NovaSkin.head != null ? NovaSkin.ver : -1, acc = NovaGfxCore.accent;
        for (BM m : BMEMO) if (m != null && m.ep == epoch && m.w == w && m.h == h && m.icon == icon && m.style == style && m.hot == hot && m.en == enabled && m.acc == acc && m.sk == sk && m.label.equals(label)) return m.t;
        String key = "b|" + w + "x" + h + "|" + label + "|" + icon + "|" + style + "|" + hot + "|" + enabled + "|" + NovaGfxCore.accent + (icon == I_HEAD && NovaSkin.head != null ? "|skin" + NovaSkin.ver : "");
        Tex c = CACHE.get(key);
        if (c == null) c = upload(mc, key, NovaGfxCore.button(w, h, label, icon, style, hot, enabled, s), s);
        BM m = new BM(); m.w = w; m.h = h; m.icon = icon; m.style = style; m.hot = hot; m.en = enabled; m.acc = acc; m.sk = sk; m.ep = epoch; m.label = label; m.t = c;
        BMEMO[bmNext] = m; bmNext = (bmNext + 1) % BMEMO.length;
        return c;
    }

    /** Tarjeta de un elemento del HUD (icono, nombre, descripción corta e interruptor). */
    public static Tex card(MinecraftClient mc, int w, int h, String name, String desc, int icon, boolean on, boolean hot) {
        int s = begin(mc);
        String key = "c|" + w + "x" + h + "|" + name + "|" + desc + "|" + icon + "|" + on + "|" + hot + "|" + NovaGfxCore.accent;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.card(w, h, name, desc, icon, on, hot, s), s);
    }

    public static Tex swatch(MinecraftClient mc, int d, int rgb, boolean selected, boolean hot) {
        int s = begin(mc);
        String key = "s|" + d + "|" + rgb + "|" + selected + "|" + hot;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.swatch(d, rgb, selected, hot, s), s);
    }

    public static Tex panel(MinecraftClient mc, int w, int h) {
        int s = begin(mc);
        String key = "p|" + w + "x" + h + "|" + NovaGfxCore.accent;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.panel(w, h, s), s);
    }

    /** Fondo de un aviso del juego (tarjeta con placa de icono del color del tipo de aviso). */
    public static Tex toast(MinecraftClient mc, int w, int h, int tint, int icon) {
        int s = begin(mc);
        String key = "k|" + w + "x" + h + "|" + tint + "|" + icon;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.toast(w, h, tint, icon, s), s);
    }

    /** Tarjeta de un logro (fondo, placa del icono y barra de progreso). */
    public static Tex ach(MinecraftClient mc, int w, int h, int tint, int icon, boolean got, int pct) {
        int s = begin(mc);
        String key = "a|" + w + "x" + h + "|" + tint + "|" + icon + "|" + got + "|" + pct;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.achCard(w, h, tint, icon, got, pct, s), s);
    }

    public static Tex pill(MinecraftClient mc, String label, int rgb, int icon) {
        int s = begin(mc);
        String key = "q|" + label + "|" + rgb + "|" + icon;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.pill(label, rgb, icon, s), s);
    }

    public static Tex logo(MinecraftClient mc, int d) {
        int s = begin(mc);
        String key = "logo|" + d;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.logo(d, s), s);
    }

    public static Tex tooltip(MinecraftClient mc, String title, String desc) {
        int s = begin(mc);
        String key = "tt|" + title + "|" + desc + "|" + NovaGfxCore.accent;
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, NovaGfxCore.tooltip(title, desc, s), s);
    }

    public static Tex text(MinecraftClient mc, String str, float px, int argb, boolean b) {
        int s = begin(mc);
        px *= NovaAcc.text();
        argb = NovaAcc.fg(argb);
        for (TM m : TMEMO) if (m != null && m.ep == epoch && m.px == px && m.argb == argb && m.b == b && m.s.equals(str)) return m.t;
        String key = "t|" + str + "|" + px + "|" + argb + "|" + b;
        Tex c = CACHE.get(key);
        if (c == null) c = upload(mc, key, NovaGfxCore.text(str, px, argb, b, s), s);
        TM m = new TM(); m.s = str; m.px = px; m.argb = argb; m.b = b; m.ep = epoch; m.t = c;
        TMEMO[tmNext] = m; tmNext = (tmNext + 1) % TMEMO.length;
        return c;
    }

    /** Figura de la skin (de frente), con píxeles nítidos. */
    public static Tex skin(MinecraftClient mc, BufferedImage src, String key) {
        begin(mc);
        Tex c = CACHE.get(key);
        if (c != null) return c;
        return upload(mc, key, src, 1, false);
    }
}
