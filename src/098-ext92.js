"use strict";
const GS_PIECES = {
    gauntlets: {
      label: "gauntlets",
      slot: "hands",
      kind: "gauntlets",
      st: (t) => ({ atk: Math.round(0.22 * t), str: Math.round(0.1 * t), def: Math.max(1, Math.round(0.3 * t)) }),
      val: 0.6,
    },
    sabatons: {
      label: "sabatons",
      slot: "feet",
      kind: "sabatons",
      st: (t) => ({ atk: 0, str: Math.round(0.06 * t), def: Math.max(1, Math.round(0.45 * t)) }),
      val: 0.7,
    },
  },
  GS_IDS = [];
for (const t of MT_ORDER) {
  const e = ITEMS[t + "_full_helm"];
  if (!e) continue;
  const s = e.name.replace(/ full helm$/i, "");
  for (const [a, n] of Object.entries(GS_PIECES)) {
    const o = `${t}_${a}`;
    ITEMS[o] ||
      (item(o, `${s} ${n.label}`, Math.max(5, Math.round((e.value || 10) * n.val)), {
        cat: "gear",
        slot: n.slot,
        kind: n.kind,
        tint: e.tint,
        ...n.st(e.def || 1),
        req: e.req ? { ...e.req } : null,
        rare: !0,
        gsTier: t,
        desc: `${s} armour for the ${n.slot}. Only found on monsters: it can't be smithed.`,
      }),
      "undefined" != typeof ITEM_ORDER && (ITEM_ORDER[o] = (ITEM_ORDER[t + "_full_helm"] || 0) + ("gauntlets" === a ? 0.01 : 0.02)),
      GS_IDS.push(o));
  }
}
((SHAPES.gauntlets = (t) =>
  `<path d="M8 25 L6.5 12 C6 9 9 8.5 10 11 L11 13 L11 6 C11 3.5 14.5 3.5 14.5 6 L15 12 L15.5 4.5 C15.5 2 19 2 19 4.5 L19.2 12 L20 6.5 C20 4.5 23.5 4.5 23.5 6.5 L24 25 Z" fill="${t}" ${K}/>\n  <path d="M8 16.5 L23.8 16.5 M8.3 20.5 L23.9 20.5" stroke="${shade(t, -0.38)}" stroke-width="1.3"/><path d="M12.6 6 L12.8 12.5 M17.1 5 L17.3 12.5 M21.6 7 L21.7 12.5" stroke="${shade(t, 0.5)}" stroke-width="1"/>\n  <path d="M5.5 24 L26.5 24 L25.5 29.5 L6.5 29.5 Z" fill="${shade(t, -0.15)}" ${K}/><path d="M7.5 25.6 L24.5 25.6" stroke="${shade(t, 0.45)}" stroke-width=".9"/>`),
  (SHAPES.sabatons = (t) =>
    `<path d="M7 3.5 L16.5 3.5 L16.5 16.5 L25 19 C29.5 20.2 29.8 27 27 27.5 L7 27.5 Z" fill="${t}" ${K}/>\n  <path d="M7 8.5 L16.5 8.5 M7 12.8 L16.5 12.8" stroke="${shade(t, -0.35)}" stroke-width="1.3"/>\n  <path d="M16.5 16.5 Q18.6 21.5 16.6 27.5 M20.6 17.7 Q22.6 22.3 20.9 27.5 M24.6 18.9 Q26.6 23 25 27.5" stroke="${shade(t, -0.38)}" stroke-width="1.2" fill="none"/>\n  <path d="M9.2 5 L9.2 15.5" stroke="${shade(t, 0.5)}" stroke-width="1.1"/><path d="M6.5 28 L28 28" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>`));
const GS_PLACE = [
    ["bronze", 1, 12, 1 / 64, 3],
    ["iron", 11, 28, 1 / 80, 3],
    ["steel", 27, 48, 1 / 96, 3],
    ["bluesteel", 50, 80, 1 / 128, 3],
    ["ancientmetal", 76, 100, 1 / 150, 3],
    ["volcanic", 100, 140, 1 / 180, 3],
    ["dragon", 0, 0, 0.005, 2],
    ["primal", 140, 320, 1 / 240, 3],
    ["void", 320, 99999, 1 / 300, 4],
  ],
  GS_DRAGONISH = (t) => /dragon|wyvern|wyrm|drake/.test(t.id),
  gsGiven = new Set();
!(function () {
  const t = MONSTERS.filter((t) => !NO_TOUCH(t) && !t.echoTier && t.d0 && t.drops).sort((t, e) => t.lvl - e.lvl);
  for (const [e, s, a, n, o] of GS_PLACE) {
    const l = "dragon" === e ? t.filter((t) => GS_DRAGONISH(t) && t.lvl >= 110 && t.lvl <= 400) : t.filter((t) => t.lvl >= s && t.lvl <= a);
    for (const t of Object.keys(GS_PIECES)) {
      const s = `${e}_${t}`;
      if (!ITEMS[s]) continue;
      const a = l.filter((t) => !gsGiven.has(t.id)),
        r = a.length >= o ? a : l,
        d = [],
        h = new Set();
      for (let t = 0; t < o && r.length; t++) {
        const e = r[Math.min(r.length - 1, Math.floor(((t + 0.5) * r.length) / o))],
          s = r.filter((t) => !d.includes(t) && !h.has(t.area)).sort((t, s) => Math.abs(t.lvl - e.lvl) - Math.abs(s.lvl - e.lvl))[0],
          a = s && Math.abs(s.lvl - e.lvl) <= Math.max(8, 0.25 * e.lvl) ? s : d.includes(e) ? r.find((t) => !d.includes(t)) : e;
        if (!a) break;
        (d.push(a), h.add(a.area));
      }
      for (const t of d) {
        const e = n * (t.boss ? 2 : 1);
        (t.d0.push([s, e, 1, 1]), (t.tierV = -1), gsGiven.add(t.id), (SOURCES[s] ||= []).push(`Drop: ${t.name} (1/${Math.round(1 / e)})`));
      }
    }
  }
  for (const t of GS_IDS) {
    const e = famOf(t);
    !e ||
      e.lv <= BASE_CAP ||
      SOURCES[t]?.length ||
      (SOURCES[t] ||= []).push(`Monsters that drop lower-tier ${GS_PIECES[e.rest].label}, at higher monster tiers (after Transcending)`);
  }
  try {
    const t = GS_IDS.filter((t) => famOf(t).lv <= BASE_CAP);
    CLOG.some((t) => "gs_armour" === t.id) ||
      (CLOG.push({ id: "gs_armour", name: "Gauntlets & sabatons", icon: "🧤", cat: "Other", items: t }),
      t.forEach((t) => CLOG_ITEMS.add(t)));
  } catch (t) {}
})();
//# sourceURL=ext92.js
