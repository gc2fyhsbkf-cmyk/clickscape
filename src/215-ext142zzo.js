"use strict";
const SV = { weak: 1.3, resist: 0.5, immune: 0.15 },
  SV_DEF = { resist: 1.6, immune: 3 };
let SV_OFF = !1;
const svHash = (e) => {
    let t = 2166136261;
    for (let s = 0; s < e.length; s++) ((t ^= e.charCodeAt(s)), (t = Math.imul(t, 16777619)));
    return ((t >>> 0) % 1e4) / 1e4;
  },
  SV_STYLES = ["melee", "ranged", "magic"];
{
  const theme = (e) => {
      const t = (e.name0 || e.name || "") + " " + e.id;
      return /ghost|spectre|spectral|wraith|shade|spirit|phantom|revenant|banshee|dread|nightmare/i.test(t)
        ? "melee"
        : /golem|statue|colossus|gargoyle|armou?r|knight|construct|crab|tortoise|turtle|rock|stone|iron|steel|forge/i.test(t)
          ? "ranged"
          : /demon|imp|elemental|mage|shaman|wizard|warlock|sorcer|witch|hag|zealot|fanatic|druid|necro/i.test(t)
            ? "magic"
            : null;
    },
    e = {
      bone_lord: ["melee", "ranged", "immune"],
      goblin_warchief: ["magic", "melee", "resist"],
      swamp_hag: ["ranged", "magic", "immune"],
      rust_colossus: ["magic", "ranged", "immune"],
    };
  for (const t of MONSTERS) {
    if (t.resist) continue;
    if (e[t.id]) {
      [t.weak, t.resist, t.resistK] = e[t.id];
      continue;
    }
    if (t.raid || t.season) continue;
    const s = svHash(t.id);
    t.boss && !t.weak && (t.weak = SV_STYLES[Math.floor(3 * s)]);
    let n = theme(t);
    if ((n === t.weak && (n = null), !n && (t.boss || s > 0.7))) {
      const e = SV_STYLES.filter((e) => e !== t.weak && !(t.noMelee && "melee" === e));
      n = e[Math.floor(svHash(t.id + "r") * e.length)];
    }
    (n && t.noMelee && "melee" === n && (n = null),
      n && ((t.resist = n), (t.resistK = t.boss && svHash(t.id + "k") < 0.5 ? "immune" : "resist")));
  }
}
const svMult = (e, t) => {
  if (SV_OFF || !e) return 1;
  let s = 1;
  return (e.weak === t && (s *= SV.weak), e.resist === t && (s *= SV[e.resistK || "resist"]), s);
};
((maxHit = ((e) =>
  function (t, s = curMon()) {
    const n = e.apply(this, arguments);
    try {
      const e = svMult(s, wclass());
      return 1 !== e && n > 0 ? Math.max(1, Math.floor(n * e)) : n;
    } catch (e) {
      return n;
    }
  })(maxHit)),
  (hitChance = ((e) =>
    function (t, s) {
      if (SV_OFF || !t || t.resist !== wclass()) return e.apply(this, arguments);
      const n = t.def;
      t.def = n * (SV_DEF[t.resistK || "resist"] || 1);
      try {
        return e.apply(this, arguments);
      } finally {
        t.def = n;
      }
    })(hitChance)),
  (ltNeedAll = ((e) =>
    function () {
      SV_OFF = !0;
      try {
        return e.apply(this, arguments);
      } finally {
        SV_OFF = !1;
      }
    })(ltNeedAll)),
  (monReqs = ((e) =>
    function (t) {
      const s = e.apply(this, arguments);
      try {
        t?.resist && s.push("immune" === t.resistK ? `Nearly immune to ${t.resist}` : `Resists ${t.resist}`);
      } catch (e) {}
      return s;
    })(monReqs)));
const BU_LIST = [],
  BU_NOUN = {
    melee: ["Fang", "Cleaver", "Talon", "Maul", "Blade"],
    ranged: ["Longbow", "Stingbow", "Recurve"],
    magic: ["Sceptre", "Staff", "Wand"],
    shield: ["Aegis", "Carapace Shield", "Bulwark"],
    body: ["Hide Plate", "Carapace", "Mantle Plate"],
    pickaxe: ["Pick", "Rockbreaker"],
    hatchet: ["Axe", "Hewer"],
    harpoon: ["Harpoon", "Spear-line"],
  },
  BU_TOOL = { pickaxe: "mining", hatchet: "woodcutting", harpoon: "fishing" },
  buPick = (e, t, s) => {
    const n = "undefined" != typeof LT_POOL2 ? LT_POOL2 : LT_POOL;
    for (let o = Math.round(t); o >= 1; o--) {
      const t = (n[o]?.[e] || []).filter((e) => "weapon" === ITEMS[e]?.slot);
      if (t.length) return ITEMS[t[Math.floor(svHash(s || "") * t.length)]];
    }
    return null;
  },
  buRef = (e, t, s, n) =>
    "melee" === e
      ? ITEMS[`${t}_scimitar`]
      : "shield" === e
        ? ITEMS[`${t}_kiteshield`]
        : "body" === e
          ? ITEMS[`${t}_platebody`]
          : BU_TOOL[e]
            ? ITEMS[`${t}_${e}`] || ITEMS[`steel_${e}`]
            : buPick(e, s, n),
  BU_NUM = ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "mult"];
function buMake(e, t, s, n, o, a, r) {
  const i = buRef(n, o, a, t);
  if (!i) return null;
  const l = { ...i };
  for (const e of ["_star", "_req", "twOf", "mtOf", "rare", "cosmetic", "gildOf"]) delete l[e];
  for (const e of BU_NUM) "number" == typeof i[e] && i[e] > 0 && (l[e] = Math.round(1.15 * i[e] * 10) / 10);
  const c = BU_TOOL[n] || ("magic" === n ? "magic" : "ranged" === n ? "ranged" : "melee" === n ? "attack" : "defence");
  (Object.assign(l, {
    id: t,
    name: s,
    eqMetal: o,
    eqTier: a,
    eqSet: t,
    bossUnique: e.id,
    buKind: n,
    req: { [c]: 1 },
    tint: i.tint,
    value: Math.round(3 * (i.value || 100)),
  }),
    (ITEMS[t] = l));
  for (const s of [e.drops, e.d0]) s && !s.some((e) => e[0] === t) && s.push([t, r, 1, 1]);
  return l;
}
{
  const e = [
    ["bone_lord", "bone_staff", "Bone Staff", "magic", "steel", 3.5],
    ["goblin_warchief", "warchief_cleaver", "Warchief's Cleaver", "melee", "gold", 3.2],
    ["swamp_hag", "hex_lantern", "Hag's Hex Lantern", "shield", "gold", 3.2],
    ["rust_colossus", "colossus_aegis", "Colossus Aegis", "shield", "bluesteel", 4.2],
  ];
  for (const [t, s, n, o, a, r] of e) {
    const e = MONSTER_BY_ID[t];
    if (!e) continue;
    const i = buMake(e, s, n, o, a, r, 1 / 60);
    i &&
      "hex_lantern" === s &&
      ((i.matk = Math.max(i.matk || 0, 8)),
      (i.mdmg = Math.max(i.mdmg || 0, 3)),
      (i.def = Math.round(0.6 * (i.def || 0))),
      (i.req = { magic: 1 }));
  }
  const t = {};
  for (const e of MONSTERS) for (const s of [...(e.drops || []), ...(e.d0 || [])]) (t[s[0]] ||= new Set()).add(e.id);
  const special = (e) => {
      const t = ITEMS[e];
      return !(
        !t ||
        /^(coins|bones|big_bones|pet:)/.test(e) ||
        "tool" === t.cat ||
        t.mtOf ||
        t.gtSkill ||
        t.gildOf ||
        ltStd(t) ||
        /_ore$|_bar$|_bones$|_logs?$|seed/.test(e)
      );
    },
    metalOf = (e) => T2METAL[Math.max(1, Math.min(9, Math.round(e)))] || "volcanic";
  for (const e of MONSTERS) {
    if (!isArenaBoss(e) || e.id.startsWith("echo_")) continue;
    const s = Math.max(1, LT_BASE_T(e)),
      n = (e.name0 || e.name)
        .replace(/^The /, "")
        .split(",")[0]
        .replace(/ the .*$/, "")
        .trim(),
      noun = (t, s) => BU_NOUN[t][Math.floor(svHash(e.id + s) * BU_NOUN[t].length)];
    if (e.lvl >= 900) {
      for (const t of ["melee", "ranged", "magic"]) {
        const o = buMake(e, `bu_${e.id}_${t}`, `${n}'s ${noun(t, t)}`, t, metalOf(s), Math.round(s) + 0.5, 1 / 800);
        o && BU_LIST.push([e, o, t]);
      }
      continue;
    }
    if ([...(e.drops || []), ...(e.d0 || [])].some((e) => 1 === t[e[0]]?.size && special(e[0]))) continue;
    const a = ["melee", "ranged", "magic", "shield", "body", "pickaxe", "hatchet", "harpoon"],
      r = a[Math.floor(svHash(e.id + "u") * a.length)],
      i = buMake(e, `bu_${e.id}`, `${n}'s ${noun(r, "n")}`, r, metalOf(s), Math.round(s) + 0.5, 1 / 120);
    i && BU_LIST.push([e, i, r]);
  }
}
ltNeedAll = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      for (const [e, t, s] of BU_LIST) {
        const n = LT_RUNGS?.[LT_RUNG[e.id]];
        if (!n) continue;
        const o = n.m,
          a = buRef(s, o, n.tier, t.id);
        if (a) {
          for (const e of BU_NUM) t[e] = "number" == typeof a[e] && a[e] > 0 ? Math.round(1.15 * a[e] * 10) / 10 : t[e] && 0;
          ((t.eqMetal = o), (t.eqTier = Math.round(10 * (n.tier + 0.5)) / 10), delete t._star);
        }
      }
    } catch (e) {
      console.warn("bu", e);
    }
    return t;
  })(ltNeedAll);
//# sourceURL=ext142zzo.js
