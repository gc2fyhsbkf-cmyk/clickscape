"use strict";
function ptFix() {
  S?.equip && (ITEMS[S.equip.symbol] || (S.equip.symbol = "gt_symbol_0"), S.sheds && null == S.sheds.prayer && (S.sheds.prayer = 0));
}
((() => {
  const made = [];
  for (let l = 0; l < 18; l++) {
    const h = ITEMS[`gt_hammer_${l}`];
    if (!h) continue;
    const id = `gt_symbol_${l}`;
    ((ITEMS[id] = {
      ...h,
      id: id,
      name: h.name.replace("Smith's Hammer", "Moonflame Brooch"),
      kind: "symbol",
      slot: "symbol",
      req: { prayer: 1 },
      _req: { prayer: 1 },
      gtSkill: "prayer",
      desc: `Prayer tool, grade ${l + 1}. A brooch of a crescent moon wreathed in flame.`,
    }),
      (ITEM_ART[id] = { v: 1 }),
      GT_ITEMS.push(ITEMS[id]),
      made.push(ITEMS[id]));
    const pair = GTM_ACTS.find(([a]) => a.out?.[`gt_hammer_${l}`]);
    if (pair) {
      const [a, pk] = pair,
        c = { ...a, id: a.id.replace("hammergt", "symbolgt"), out: { [id]: 1 }, icon: id, name: ITEMS[id].name };
      (act3(c), GTM_ACTS.push([c, pk]), (SOURCES[id] ||= []).push(`Anvil: ${ITEMS[id].name}`));
    }
  }
  ((STATIONS.altar.tool = "symbol"),
    NEW_TOOL.add("symbol"),
    (TOOL_LADDER.symbol = made.sort((a, b) => a.mult - b.mult)),
    (TOOL_SLOT_OF.prayer = "symbol"),
    AC_SHEDS.push(["prayer", "symbol", "sanct", "Brooch Case"]),
    (AC_SLOT.prayer = "symbol"),
    (AC_TIERS.prayer = TOOL_LADDER.symbol.filter((t, i) => 0 === i || acMakeable(t.id))));
  const T = AC_TIERS.prayer;
  for (let n = 1; n < T.length; n++)
    act3({
      id: `hx_s_prayer_${n}`,
      st: "workbench",
      name: `🧰 Brooch Case: ${T[n].name.replace(/Brooch$/, "Brooches")}`,
      lvl: 1,
      xp: 1,
      hp: 1,
      inp: {},
      out: {},
      icon: T[n].id,
      hx: "acc",
      acK: "shed",
      acSk: "prayer",
      acN: n,
      hxH: "sanct",
      _s: 0,
      _s0: 0,
      _L: 1,
      _E: 1,
    });
})(),
  (load = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        (ptFix(), recalc());
      } catch (e) {}
      return r;
    })(load)));
try {
  ptFix();
} catch (e) {}
try {
  (Object.assign(FIELD.field, {
    nodeW: 8.5,
    actor: {
      frames: ["art/f/farm/farmer1.webp", "art/f/farm/farmer2.webp"],
      size: [
        [528, 560],
        [528, 560],
      ],
      h: 0.24,
    },
    hit: [0.87, 0.07],
  }),
    Object.assign(FIELD.pasture, {
      nodeW: 8.5,
      actor: {
        frames: ["art/f/farm/farmer1.webp", "art/f/farm/farmer2.webp"],
        size: [
          [528, 560],
          [528, 560],
        ],
        h: 0.24,
      },
      hit: [0.87, 0.07],
    }),
    Object.assign(FIELD.hunt, {
      nodeW: 8.5,
      actor: {
        frames: ["art/f/hunt/hunter1.webp", "art/f/hunt/hunter2.webp"],
        size: [
          [914, 560],
          [914, 560],
        ],
        h: 0.2,
      },
      hit: [1.45, 0.12],
    }),
    Object.assign(FIELD.thieve, {
      nodeW: 8.5,
      actor: {
        frames: ["art/f/thieve/thief1.webp", "art/f/thieve/thief1.webp"],
        size: [
          [619, 560],
          [619, 560],
        ],
        h: 0.24,
      },
      hit: [0.9, 0.3],
    }));
} catch (e) {}
//# sourceURL=prayertool.js
