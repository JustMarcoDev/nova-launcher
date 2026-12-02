package dev.astrion.nova;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Logros del launcher dentro del juego (parte común, sin Minecraft). El launcher escribe <nova.dir>/logros.json al abrir el juego y cada vez
 * que se desbloquea uno (ya traducido y con los secretos tapados: «???»). Cada 2 s se mira su lastModified fuera del hilo de render y solo
 * se lee y analiza si cambió. La pantalla (NovaAchScreen de cada proyecto) solo pide {@link #doc()} y dibuja.
 */
final class NovaAchCore {
    private NovaAchCore() { }

    static final class Item {
        String id = "", cat = "", tier = "b", n = "", d = "", icon = "trophy";
        boolean got, sec;
        long t;
        int have, goal, pct;
    }

    static final class Doc {
        long t;
        int got, total;
        final List<String[]> cats = new ArrayList<>();   // {id, nombre}
        String[] tierNames = { "Bronce", "Plata", "Oro", "Platino" };
        Item plat;
        final List<Item> list = new ArrayList<>();
    }

    private static volatile Doc doc;
    private static final AtomicBoolean busy = new AtomicBoolean();
    private static long lastCheck, stamp = -1;

    /** Último documento leído (null si el launcher aún no lo ha escrito). */
    static Doc doc() { return doc; }

    /** Se llama en cada fotograma: cada 2 s lanza la comprobación en otro hilo. */
    static void tick(long now) {
        if (now - lastCheck < 2000 || !busy.compareAndSet(false, true)) return;
        lastCheck = now;
        CompletableFuture.runAsync(() -> { try { check(); } catch (Throwable ignored) { } finally { busy.set(false); } });
    }

    static void check() throws Exception {
        File d = NovaSettings.dir();
        if (d == null) return;
        File f = new File(d, "logros.json");
        if (!f.isFile()) return;
        long m = f.lastModified();
        if (m == stamp) return;
        String txt = new String(java.nio.file.Files.readAllBytes(f.toPath()), java.nio.charset.StandardCharsets.UTF_8);
        Doc x = parse(txt);
        if (x != null) { doc = x; stamp = m; }
    }

    static Doc parse(String txt) {
        try {
            JsonElement e = JsonParser.parseString(txt);
            if (!e.isJsonObject()) return null;
            JsonObject o = e.getAsJsonObject();
            Doc r = new Doc();
            r.t = lng(o, "t");
            r.got = (int) lng(o, "got");
            r.total = (int) lng(o, "total");
            if (o.has("cats") && o.get("cats").isJsonArray()) {
                for (JsonElement c : o.getAsJsonArray("cats")) {
                    JsonObject co = c.getAsJsonObject();
                    r.cats.add(new String[] { str(co, "id"), str(co, "n") });
                }
            }
            if (o.has("tiers") && o.get("tiers").isJsonObject()) {
                JsonObject t = o.getAsJsonObject("tiers");
                r.tierNames = new String[] { str(t, "b"), str(t, "s"), str(t, "g"), str(t, "p") };
            }
            if (o.has("plat") && o.get("plat").isJsonObject()) r.plat = item(o.getAsJsonObject("plat"));
            if (o.has("list") && o.get("list").isJsonArray()) {
                JsonArray a = o.getAsJsonArray("list");
                for (JsonElement x : a) {
                    try { r.list.add(item(x.getAsJsonObject())); } catch (Throwable ignored) { }
                }
            }
            if (r.total <= 0) r.total = r.list.size();
            return r;
        } catch (Throwable t) {
            return null;
        }
    }

    private static Item item(JsonObject o) {
        Item i = new Item();
        i.id = str(o, "id"); i.cat = str(o, "cat"); i.tier = str(o, "tier").isEmpty() ? "b" : str(o, "tier");
        i.n = str(o, "n"); i.d = str(o, "d"); i.icon = str(o, "i").isEmpty() ? "trophy" : str(o, "i");
        i.got = o.has("got") && o.get("got").getAsBoolean();
        i.sec = o.has("sec") && o.get("sec").getAsBoolean();
        i.t = lng(o, "t"); i.have = (int) lng(o, "have"); i.goal = (int) lng(o, "goal"); i.pct = (int) lng(o, "pct");
        return i;
    }

    private static String str(JsonObject o, String k) { try { return o.has(k) && !o.get(k).isJsonNull() ? o.get(k).getAsString() : ""; } catch (Throwable t) { return ""; } }
    private static long lng(JsonObject o, String k) { try { return o.has(k) && !o.get(k).isJsonNull() ? o.get(k).getAsLong() : 0; } catch (Throwable t) { return 0; } }

    /** Datos de ejemplo para el robot de pruebas (se usan solo con -Dnova.selftest=true y si el launcher no escribió nada). */
    static void demo() {
        if (doc != null) return;
        StringBuilder b = new StringBuilder("{\"v\":1,\"got\":3,\"total\":9,\"cats\":[{\"id\":\"jugar\",\"n\":\"Jugar\"},{\"id\":\"mods\",\"n\":\"Mods\"},{\"id\":\"online\",\"n\":\"Online\"}],");
        b.append("\"tiers\":{\"b\":\"Bronce\",\"s\":\"Plata\",\"g\":\"Oro\",\"p\":\"Platino\"},");
        b.append("\"plat\":{\"id\":\"plat\",\"cat\":\"plat\",\"tier\":\"p\",\"n\":\"Leyenda de Nova\",\"d\":\"Consigue todos los logros\",\"i\":\"trophy\",\"got\":false,\"t\":0,\"have\":3,\"goal\":9,\"pct\":33,\"sec\":false},\"list\":[");
        String[][] r = { { "jugar", "b", "Primer paso", "Abre el juego por primera vez", "play", "1", "1", "1" }, { "jugar", "s", "Maratón", "Juega 10 horas", "play", "1", "10", "10" },
                { "mods", "b", "Modder", "Instala un mod", "mods", "1", "1", "1" }, { "mods", "g", "Coleccionista", "Instala 25 mods", "mods", "0", "25", "56" },
                { "online", "s", "Visitante", "Entra a un servidor", "server", "0", "1", "0" }, { "online", "g", "???", "Sigue jugando para descubrirlo", "lock", "0", "0", "0" },
                { "jugar", "g", "Sin descanso", "Juega 100 horas", "play", "0", "100", "17" }, { "mods", "s", "Optimizado", "Instala un mod de rendimiento", "folder", "0", "1", "0" },
                { "online", "b", "Compañero", "Juega con un amigo", "camera", "0", "1", "0" } };
        for (int i = 0; i < r.length; i++) {
            boolean got = "1".equals(r[i][5]);
            b.append(i > 0 ? "," : "").append("{\"id\":\"d").append(i).append("\",\"cat\":\"").append(r[i][0]).append("\",\"tier\":\"").append(r[i][1]).append("\",\"n\":\"").append(r[i][2]).append("\",\"d\":\"").append(r[i][3]).append("\",\"i\":\"").append(r[i][4])
                    .append("\",\"got\":").append(got).append(",\"t\":").append(got ? System.currentTimeMillis() : 0).append(",\"have\":").append(r[i][7]).append(",\"goal\":").append(r[i][6]).append(",\"pct\":").append(r[i][7]).append(",\"sec\":").append("lock".equals(r[i][4])).append("}");
        }
        b.append("]}");
        Doc x = parse(b.toString());
        if (x != null) doc = x;
    }

    /** Índice de icono de NovaGfxCore para el nombre que escribe el launcher. */
    static int icon(String n) {
        switch (n) {
            case "play": return NovaGfxCore.I_PLAY;
            case "folder": return NovaGfxCore.I_FOLDER;
            case "mods": return NovaGfxCore.I_MODS;
            case "server": return NovaGfxCore.I_SERVER;
            case "camera": return NovaGfxCore.I_CAMERA;
            case "edit": return NovaGfxCore.I_EDIT;
            case "shield": return NovaGfxCore.I_SHIELD;
            case "lock": return NovaGfxCore.I_LOCK;
            default: return NovaGfxCore.I_TROPHY;
        }
    }

    /** Color (RGB) de cada rareza: bronce, plata, oro y platino. */
    static int tint(String tier) {
        switch (tier) {
            case "s": return 0xC3CCDA;
            case "g": return 0xF5C542;
            case "p": return 0x6FE3F2;
            default: return 0xD58A4A;
        }
    }

    static int tierIndex(String tier) { return "s".equals(tier) ? 1 : "g".equals(tier) ? 2 : "p".equals(tier) ? 3 : 0; }

    /** Logros que pasan los filtros (cat y tier vacíos = todos). */
    static List<Item> filter(Doc d, String cat, String tier) {
        List<Item> r = new ArrayList<>();
        if (d == null) return r;
        for (Item i : d.list) {
            if (!cat.isEmpty() && !cat.equals(i.cat)) continue;
            if (!tier.isEmpty() && !tier.equals(i.tier)) continue;
            r.add(i);
        }
        return r;
    }

    static String date(long t) {
        if (t <= 0) return "";
        return java.text.DateFormat.getDateInstance(java.text.DateFormat.MEDIUM).format(new java.util.Date(t));
    }

    /** Texto corto con el progreso: «17/25». */
    static String prog(Item i) { return i.goal > 1 ? Math.min(i.have, i.goal) + "/" + i.goal : ""; }

    /** Cortar un texto para que quepa en maxChars, con «…» al final. */
    static String cut(String s, int maxChars) {
        if (s == null) return "";
        if (maxChars < 2) return "";
        return s.length() <= maxChars ? s : s.substring(0, maxChars - 1).trim() + "…";
    }
}
