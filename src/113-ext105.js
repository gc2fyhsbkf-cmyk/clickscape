"use strict";
const DUSK = {
  id: "dusksteel",
  name: "Dusksteel",
  tint: "#6a4a9a",
  lvl: 90,
  tier: 6.5,
  eq: 60,
  ores: { dusk_ore: 1, coal: 8 },
  sxp: 62,
  bv: 3e3,
  fxp: 85,
};
(item("dusk_ore", "Dusk ore", 700, { cat: "ore", kind: "ore", tint: "#7a5ab0" }),
  item("dusksteel_bar", "Dusksteel bar", DUSK.bv, { cat: "bar", kind: "bar", tint: DUSK.tint }),
  A7({ id: "m_dusk_ore", st: "mine", name: "Dusk rock", lvl: 90, xp: 145, hp: 18, out: { dusk_ore: 1 }, icon: "dusk_ore" }),
  A7({
    id: "s_dusksteel",
    st: "furnace",
    name: "Dusksteel bar",
    lvl: 90,
    xp: 68,
    hp: 6,
    inp: { dusk_ore: 1, coal: 8 },
    out: { dusksteel_bar: 1 },
    icon: "dusksteel_bar",
  }),
  SMITH_ITEMS.forEach((e) => {
    const t = `dusksteel_${e.k}`,
      r = ACTIONS[`a_volcanic_${e.k}`],
      n = Math.max(1, Math.round(1.25 * (r?.inp?.volcanic_bar || e.bars)));
    (item(t, `Dusksteel ${e.name}`, Math.round(n * DUSK.bv * 1.1), {
      cat: e.tool ? "tool" : "gear",
      kind: e.k,
      tint: DUSK.tint,
      trim: "#c8b8ff",
      slot: e.slot,
      tier: 6.5,
      spd: "dagger" === e.k ? 0.85 : void 0,
      mult: e.tool ? 8.5 : void 0,
      atk: Math.round(7 * (e.atk || 0)),
      str: Math.round(7 * (e.str || 0)),
      def: Math.round(7 * (e.def || 0)),
      req: e.tool ? { [e.tool]: 60 } : gearReq(e, 60),
    }),
      A7({
        id: `a_${t}`,
        st: "anvil",
        metal: "dusksteel",
        name: `Dusksteel ${e.name}`,
        lvl: Math.min(99, 90 + Math.round(e.off / 2.6)),
        xp: Math.round(1.35 * (r?.xp || 400 * e.bars)),
        hp: Math.round(1.25 * (r?.hp || 60)),
        inp: { dusksteel_bar: n },
        out: { [t]: 1 },
        icon: t,
      }),
      (SOURCES[t] ||= []).push("Smithing (Dusksteel, level 90+)"));
  }),
  (SOURCES.dusk_ore ||= []).push("Mining 90 (Dusk rock)"),
  (SOURCES.dusksteel_bar ||= []).push("Smithing 90 at the furnace"));
{
  const e = METALS.findIndex((e) => e.lvl > DUSK.lvl);
  METALS.splice(e < 0 ? METALS.length : e, 0, DUSK);
}
try {
  MT_LV.dusksteel = 90;
} catch (e) {}
SMITH_ITEMS.forEach((e) => {
  const t = ITEMS["dragon_" + e.k];
  if (t && !e.tool && t.req) for (const e in t.req) 60 === t.req[e] && (t.req[e] = 65);
});
for (const e in _iconCache) delete _iconCache[e];
const DROP_LADDER = [
    "steel",
    "bluesteel",
    "ancientmetal",
    "volcanic",
    "dragon",
    "primal",
    "void",
    "ascended",
    "exalted",
    "divine",
    "eternal",
    "godforged",
    "starmetal",
    "voidsteel",
    "primordial",
  ],
  metalRank = (e) => {
    const t = "dragon" === e ? 92 : MT_LV[e];
    return null == t ? -1 : reqRank(t);
  };
function liftDrop(e, t) {
  if ("string" != typeof e || e.includes("__")) return e;
  const r = ITEMS[e],
    n = (e.match(/^([a-z]+)_/) || [])[1],
    a = e.slice((n || "").length + 1);
  if (!r?.slot || r.cosmetic || !n || !DROP_LADDER.includes(n) || !SMITH_ITEMS.some((e) => e.k === a)) return e;
  const s = DROP_LADDER[Math.min(DROP_LADDER.length - 1, reqRank(Math.max(1, Math.round(0.85 * t.lvl))) + 1)];
  return DROP_LADDER.indexOf(s) > DROP_LADDER.indexOf(n) && ITEMS[`${s}_${a}`] ? `${s}_${a}` : e;
}
for (const e of MONSTERS)
  !e.drops ||
    e.raid ||
    e.season ||
    (e.drops = e.drops.map((t) => {
      const r = liftDrop(t[0], e);
      return (r !== t[0] && (SOURCES[r] ||= []).push(`${e.name} (1/${Math.round(1 / t[1])})`), r === t[0] ? t : [r, ...t.slice(1)]);
    }));
{
  const e = METALS.find((e) => "primal" === e.id);
  e && ((e.lvl = 95), (e.eq = 80));
  try {
    MT_LV.primal = 95;
  } catch (e) {}
  for (const e in ACTIONS) {
    const t = ACTIONS[e];
    (("primal" !== t.metal && "m_primal_ore" !== e && "s_primal" !== e) ||
      (t.lvl = Math.min(99, 95 + Math.max(0, Math.round((t.lvl - 100) / 3)))),
      "dusksteel" === t.metal && t.lvl > 99 && (t.lvl = 99));
  }
  for (const e in ITEMS) {
    const t = ITEMS[e];
    if (e.startsWith("primal_") && t.req) for (const e in t.req) 70 === t.req[e] && (t.req[e] = 80);
  }
  SOURCES.primal_ore = (SOURCES.primal_ore || []).map((e) => e.replace(/Mining 100/, "Mining 95"));
}
//# sourceURL=ext105.js
