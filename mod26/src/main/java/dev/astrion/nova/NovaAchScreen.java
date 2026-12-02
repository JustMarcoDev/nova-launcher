package dev.astrion.nova;

import static dev.astrion.nova.NovaLang.tr;

import java.util.ArrayList;
import java.util.List;
import com.mojang.blaze3d.platform.InputConstants;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.components.events.GuiEventListener;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

/**
 * «Logros» de Nova Launcher dentro del juego: barra de progreso global, el platino destacado arriba, filtros por categoría y rareza y una cuadrícula
 * de tarjetas (los secretos salen como «???» hasta conseguirlos). Los datos vienen de nova/logros.json que escribe el launcher (NovaAchCore los lee
 * fuera del hilo de render solo si el archivo cambió). Se abre desde el menú de pausa y desde el panel de Nova del menú principal.
 */
public class NovaAchScreen extends NovaScreen {
    private final Screen parent;
    private static String fCat = "", fTier = "";
    private NovaAchCore.Doc built;
    private List<NovaAchCore.Item> shown = new ArrayList<>();
    private int scroll, cols = 1, cw = 150, rowsVis = 1;
    private int gx, gy, gw, gh, platY;
    private boolean showPlat;
    private static final int M = 8, GAP = 5, CH = 38, PH = 34, BH = 14;

    public NovaAchScreen(Screen parent) {
        super(Component.literal(tr("Logros")));
        this.parent = parent;
    }

    @Override
    protected void init() {
        NovaTitleScreen.ensure(minecraft);
        NovaSettings.load();
        if (NovaSelfTest.ON) NovaAchCore.demo();
        NovaAchCore.tick(System.currentTimeMillis());
        NovaAchCore.Doc d = NovaAchCore.doc();
        built = d;
        int sw = width, sh = height, y = 36;
        gx = M; gw = sw - 2 * M;
        if (d != null) {
            if (!fCat.isEmpty() && d.cats.stream().noneMatch(x -> x[0].equals(fCat))) fCat = "";
            List<String[]> cats = new ArrayList<>();
            cats.add(new String[] { "", tr("Todos") });
            cats.addAll(d.cats);
            y = flow(y, cats, fCat, true);
            List<String[]> tiers = new ArrayList<>();
            tiers.add(new String[] { "", tr("Todas") });
            String[] ids = { "b", "s", "g", "p" };
            for (int i = 0; i < 4; i++) tiers.add(new String[] { ids[i], d.tierNames[i] });
            y = flow(y, tiers, fTier, false);
        }
        showPlat = d != null && d.plat != null && sh >= 200;
        platY = y + 1;
        gy = y + 1 + (showPlat ? PH + GAP : 0);
        int bottom = sh - M - 16 - 6;
        gh = Math.max(CH, bottom - gy);
        cols = Math.max(1, Math.min(4, (gw + GAP) / (150 + GAP)));
        cw = (gw - (cols - 1) * GAP) / cols;
        rowsVis = Math.max(1, (gh + GAP) / (CH + GAP));
        shown = NovaAchCore.filter(d, fCat, fTier);
        int rows = (shown.size() + cols - 1) / cols;
        scroll = Math.max(0, Math.min(scroll, Math.max(0, rows - rowsVis)));
        addRenderableWidget(new NovaButton(width / 2 - 50, sh - M - 16, 100, 16, Component.literal(tr("Hecho")), NovaGfx.I_CHECK, NovaButton.PRIMARY, b -> onClose()));
    }

    private int flow(int y, List<String[]> opts, String cur, boolean cat) {
        int x = M, max = width - M;
        for (String[] o : opts) {
            int w = Math.min(max - M, font.width(o[1]) + 18);
            if (x + w > max && x > M) { x = M; y += BH + 3; }
            final String id = o[0];
            addRenderableWidget(new NovaButton(x, y, w, BH, Component.literal(o[1]), -1, id.equals(cur) ? NovaButton.SELECTED : NovaButton.NORMAL, b -> {
                if (cat) fCat = id; else fTier = id;
                scroll = 0;
                rebuildWidgets();
            }));
            x += w + 3;
        }
        return y + BH + 3;
    }

    @Override
    public void onClose() { NovaGui.setScreen(minecraft, parent); }

    @Override
    public void extractRenderState(GuiGraphicsExtractor c, int mx, int my, float delta) {
        super.extractRenderState(c, mx, my, delta);   // fondo y botones
        NovaAchCore.tick(System.currentTimeMillis());
        NovaAchCore.Doc d = NovaAchCore.doc();
        if (d != built) { rebuildWidgets(); return; }   // el launcher escribió datos nuevos (o es la primera lectura): se recoloca todo
        NovaShots.txt(c, minecraft, tr("Logros"), M, 8, 9.5f, 0xFFFFFFFF, true, 1f);
        if (d == null) {
            String s = tr("Abre el juego desde Nova Launcher para ver tus logros");
            c.centeredText(font, s, width / 2, height / 2 - 4, 0xFFA6A6CC);
            return;
        }
        String cnt = d.got + "/" + d.total;
        NovaShots.txt(c, minecraft, cnt, width - M - Math.max(16, cnt.length() * 5), 9, 7.6f, 0xFFFFFFFF, true, 1f);
        int acc = NovaSettings.accent & 0xFFFFFF;
        NovaButton.panel(c, M, 24, gw, 6, 3, 0x30FFFFFF, 0x00000000);
        int fw = d.total <= 0 ? 0 : Math.max(0, Math.min(gw, Math.round(gw * (d.got / (float) d.total))));
        if (fw >= 6) NovaButton.panel(c, M, 24, fw, 6, 3, 0xFF000000 | acc, 0x00000000);
        NovaAchCore.Item hover = null;
        if (showPlat) {
            drawCard(c, d.plat, M, platY, gw, PH, true);
            if (in(mx, my, M, platY, gw, PH)) hover = d.plat;
        }
        if (shown.isEmpty()) {
            c.centeredText(font, tr("Ningún logro con estos filtros"), width / 2, gy + 14, 0xFFA6A6CC);
        }
        int first = scroll * cols;
        for (int i = first; i < shown.size() && i < first + rowsVis * cols; i++) {
            int rr = (i - first) / cols, cc = (i - first) % cols;
            int x = gx + cc * (cw + GAP), y = gy + rr * (CH + GAP);
            drawCard(c, shown.get(i), x, y, cw, CH, false);
            if (in(mx, my, x, y, cw, CH)) hover = shown.get(i);
        }
        int rows = (shown.size() + cols - 1) / cols;
        if (rows > rowsVis) {   // barra de desplazamiento fina a la derecha
            int th = Math.max(10, gh * rowsVis / rows), ty = gy + (gh - th) * scroll / Math.max(1, rows - rowsVis);
            NovaButton.panel(c, width - 5, gy, 2, gh, 1, 0x28FFFFFF, 0x00000000);
            NovaButton.panel(c, width - 5, ty, 2, th, 1, 0xCC000000 | acc, 0x00000000);
        }
        if (hover != null && NovaGfx.ok) {
            try {
                NovaGfx.Tex t = NovaGfx.tooltip(minecraft, hover.n, hover.got ? tr("Conseguido el {0}", NovaAchCore.date(hover.t)) : hover.d);
                int bw = t.w() - 10, bh = t.h() - 10;
                int tx = Math.max(2, Math.min(width - bw - 2, mx + 8)), ty = my + 12;
                if (ty + bh > height - 2) ty = my - bh - 8;
                t.draw(c, tx - 5, ty - 5, 1f);
            } catch (Throwable e) { NovaGfx.ok = false; }
        }
    }

    private void drawCard(GuiGraphicsExtractor c, NovaAchCore.Item it, int x, int y, int w, int h, boolean big) {
        int tint = NovaAchCore.tint(it.tier);
        int icon = NovaAchCore.icon(it.icon);
        int pct = (it.goal > 1 || it.got) ? it.pct : -1;
        boolean ok = NovaGfx.ok;
        if (ok) {
            try { NovaGfx.ach(minecraft, w, h, tint, icon, it.got, pct).draw(c, x, y, 1f); }
            catch (Throwable e) { NovaGfx.ok = false; ok = false; }
        }
        if (!ok) {
            c.fill(x, y, x + w, y + h, it.got ? 0xCC000000 | tint : 0xCC101020);
        }
        int tx = x + 6 + 26 + 7, avail = w - (tx - x) - 8;
        float npx = big ? 7.6f : 6.6f, dpx = 5.4f;
        String name = NovaAchCore.cut(it.n, Math.max(4, (int) (avail / (npx * 0.58f))));
        String sub = it.got && it.t > 0 ? tr("Conseguido el {0}", NovaAchCore.date(it.t)) : it.d;
        sub = NovaAchCore.cut(sub, Math.max(4, (int) (avail / (dpx * 0.52f))));
        int nameCol = it.got ? 0xFFFFFFFF : 0xFFC4C4DC;
        NovaShots.txt(c, minecraft, name, tx, y + (big ? 6 : 5), npx, nameCol, true, 1f);
        NovaShots.txt(c, minecraft, sub, tx, y + (big ? 18 : 17), dpx, it.got ? 0xFFE0D8F5 : 0xFF8C8CB0, false, 1f);
        String pg = it.got ? "" : NovaAchCore.prog(it);
        if (!pg.isEmpty()) NovaShots.txt(c, minecraft, pg, x + w - 8 - pg.length() * 3, y + h - 15, 5.2f, 0xFFA6A6CC, false, 1f);
    }

    private static boolean in(int mx, int my, int x, int y, int w, int h) { return mx >= x && mx < x + w && my >= y && my < y + h; }

    private boolean wheel(double amount) {
        int rows = (shown.size() + cols - 1) / cols;
        int max = Math.max(0, rows - rowsVis);
        scroll = Math.max(0, Math.min(max, scroll + (amount < 0 ? 1 : amount > 0 ? -1 : 0)));
        return true;
    }

    public boolean mouseScrolled(double mx, double my, double amount) { return wheel(amount); }
    public boolean mouseScrolled(double mx, double my, double h, double v) { return wheel(v); }

    @Override
    protected boolean nClick(double mx, double my, int button) {
        for (GuiEventListener ch : children()) if (ch.isMouseOver(mx, my) && childClick(ch, mx, my, button)) return true;
        return false;
    }

    @Override
    protected boolean nKey(int key, int scan, int mods) {
        if (key == InputConstants.KEY_ESCAPE) { onClose(); return true; }
        if (key == InputConstants.KEY_DOWN || key == InputConstants.KEY_PAGEDOWN) return wheel(-1);
        if (key == InputConstants.KEY_UP || key == InputConstants.KEY_PAGEUP) return wheel(1);
        return superKey(key, scan, mods);
    }

    @Override
    protected boolean nChar(char chr, int mods) { return false; }

    @Override
    public boolean isPauseScreen() { return true; }
}
