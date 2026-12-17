"use strict";
const PW = { prod: 1.2, xp: 1.2, money: 1.2, cxp: 1.4, d0: 5 },
  PWT = { prod: 1.45, xp: 1.45, money: 1.45, cxp: 0.35 },
  PWT2 = { prod: 1.45, xp: 1.45, money: 1.45, cxp: 1.15 },
  tcount = () => S?.trans?.count || 0,
  pw = (t) =>
    Math.pow(PW[t], pdepth()) *
    Math.pow(PWT[t], Math.min(5, tcount())) *
    Math.pow(PWT2[t], Math.max(0, tcount() - 5)) *
    ("money" === t ? 1 : freshBoost()),
  SIGIL_K = 0.1,
  freshBoost = () => (tcount() ? 1 + Math.max(0, 5 - (S.asc?.count || 0)) / 5 : 1),
  depth = () => (S?.asc?.count || 0) + 10 * (S?.trans?.count || 0),
  pdepth = () => Math.max(0, depth() - PW.d0),
  NUM_U = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "UDc", "DDc", "TDc"];
((fmt = function (t) {
  if (((t = Math.floor(t || 0)), !isFinite(t))) return "∞";
  if (Math.abs(t) < 1e5) return t.toLocaleString("en-US");
  let e = 0,
    a = t;
  for (; Math.abs(a) >= 1e3 && e < NUM_U.length - 1;) ((a /= 1e3), e++);
  return Math.abs(a) >= 1e3
    ? t.toExponential(2).replace("e+", "e")
    : (a < 10 ? a.toFixed(2) : a < 100 ? a.toFixed(1) : Math.floor(a)) + NUM_U[e];
}),
  (levelOf = function (t, e = 99) {
    let a = 1,
      n = Math.min(e, XP_TABLE.length - 2);
    for (; a < n;) {
      const e = (a + n + 1) >> 1;
      t >= XP_TABLE[e] ? (a = e) : (n = e - 1);
    }
    return a;
  }),
  (ascReqCalc = function () {
    const t = SKILL_ORDER.length,
      e = depth(),
      a = SKILL_ORDER.reduce((t, e) => t + (MAX_LVL[e] || 99), 0) / t,
      n = S?.trans?.perks?.pantheon || 0;
    return Math.round(t * Math.min((e ? 60 + 30 * e : 30) * (1 - 0.1 * n), a - 12 - 4 * n));
  }),
  (ascendGain = ((t) =>
    function () {
      const e = t(),
        a = S.asc.count || 0,
        n = S.stats.xpRun || 0,
        o = Math.floor(Math.sqrt(n / 4e4) * (1 + 0.1 * a)),
        i = o > 0 ? e / o : 1,
        r = 40 * Math.log10(Math.max(1, n / 1e5)) * (1 + 0.1 * a);
      return Math.floor(r * i);
    })(ascendGain)));
const powP = () => pw("prod"),
  powM = () => pw("money");
recalc4 = ((t) =>
  function () {
    if ((t(), !S?.asc)) return;
    const e = pw("prod"),
      a = S.asc.points || 0,
      n = 1 + 0.5 * (S.trans?.perks?.runes || 0),
      o = 1 + 0.05 * a * n,
      i = 1 + 0.1 * n * Math.log(1 + a / 10),
      r = i / o;
    for (const t of STATION_ORDER) ((M.rate[t] *= r), (M.tap[t] *= r));
    ((M.asc = i),
      (M.sigil = i),
      (M.xp *= (1 + 0.1 * Math.log(1 + a / 10)) / (1 + 0.02 * a)),
      (M.sell *= (1 + 0.1 * Math.log(1 + a / 10)) / (1 + 0.02 * a)),
      (M.xp *= pw("xp") * (1 + 0.06 * (S.asc.count || 0))),
      (M.cxp *= pw("cxp")));
    for (const t of STATION_ORDER) ((M.rate[t] *= e), (M.tap[t] *= e));
    ((M.depthPow = e), (M.rate.harbour = 0), (M.tap.harbour = 0));
  })(recalc4);
const estEarn = (t) => Math.pow(10, t <= 5 ? 6.7 + t : 11.7 + 0.13 * (t - 5));
((tributeCoinsCalc = function () {
  return Math.round(0.15 * estEarn(depth()));
}),
  (transCostCalc = function () {
    return Math.round(estEarn(depth()));
  }),
  (mktDepthCoins = function () {
    return Math.max(3e9, 0.005 * estEarn(depth()));
  }));
const TIER_REMAP = { ascended: 150, exalted: 200, divine: 250, eternal: 300, godforged: 350 };
!(function () {
  for (const t of ATIERS) {
    const e = TIER_REMAP[t.id],
      a = e - t.lvl;
    if (!a) continue;
    const n = new Set(
      ["ore", "bar", "logs", "fish", "bow", "staff", "harpoon", "mattock", ...SMITH_ITEMS.map((t) => t.k)].map((e) => t.id + "_" + e),
    );
    n.add("raw_" + t.id + "_fish");
    const o = new Set([
      "m_" + t.id + "_ore",
      "s_" + t.id,
      "w_" + t.id + "_logs",
      "f_" + t.id + "_logs",
      "sw_" + t.id + "_plank",
      "fi_" + t.id,
      "c_" + t.id,
      "fl_" + t.id + "_bow",
      "cr_" + t.id + "_staff",
      ...[...n].map((t) => "a_" + t),
    ]);
    t.gi = n;
    const i = new Set();
    for (const e in STATION_ACTIONS)
      for (const n of STATION_ACTIONS[e]) (!o.has(n.id) && n.metal !== t.id) || i.has(n) || (i.add(n), (n.lvl += a));
    for (const t of n) {
      const e = ITEMS[t];
      if (e?.req) for (const t in e.req) e.req[t] += a;
    }
    for (const t of MONSTERS) "beyond" === t.area && t.lvl;
    const r = METALS.find((e) => e.id === t.id);
    (r && ((r.lvl = e), (r.eq = e - 20)), (t.lvl = e));
  }
  ATIERS.forEach((t) => {
    const e = Math.round(1e5 * Math.pow(10, (t.lvl - 150) / 50)),
      a = e / t.bv;
    for (const e of t.gi || []) ITEMS[e]?.value && (ITEMS[e].value = Math.round(ITEMS[e].value * a));
    t.bv = e;
  });
})();
const NEW_TIERS = [
  {
    id: "starmetal",
    name: "Starmetal",
    tint: "#7ad8ff",
    trim: "#e8faff",
    lvl: 400,
    tier: 16,
    f: 56,
    mult: 120,
    fxp: 1150,
    extra: { star_coral: 1 },
  },
  {
    id: "voidsteel",
    name: "Voidsteel",
    tint: "#5a2ab8",
    trim: "#c8a8ff",
    lvl: 450,
    tier: 17,
    f: 70,
    mult: 170,
    fxp: 1500,
    extra: { leviathan_scale: 2 },
  },
  {
    id: "primordial",
    name: "Primordial",
    tint: "#ffffff",
    trim: "#ffd84a",
    lvl: 500,
    tier: 18,
    f: 88,
    mult: 240,
    fxp: 2e3,
    extra: { leviathan_scale: 3, star_coral: 2 },
  },
];
(NEW_TIERS.forEach((t, e) => {
  const a = ATIERS.length;
  ((t.bv = Math.round(1e5 * Math.pow(10, (t.lvl - 150) / 50))),
    ATIERS.push(t),
    (TOOL_MULT[t.tier] = t.mult),
    item(t.id + "_ore", t.name + " ore", Math.round(t.bv / 6), { cat: "ore", kind: "ore", tint: t.tint }),
    item(t.id + "_bar", t.name + " bar", Math.round(t.bv / 2), { cat: "bar", kind: "bar", tint: t.tint }),
    A7({
      id: "m_" + t.id + "_ore",
      st: "mine",
      name: t.name + " rock",
      lvl: t.lvl,
      xp: 300 + 160 * a,
      hp: effort(300 + 160 * a, 12 + a),
      out: { [t.id + "_ore"]: 1 },
      icon: t.id + "_ore",
    }),
    A7({
      id: "s_" + t.id,
      st: "furnace",
      name: t.name + " bar",
      lvl: t.lvl,
      xp: 140 + 70 * a,
      hp: 8 + a,
      inp: { [t.id + "_ore"]: 1, ...t.extra },
      out: { [t.id + "_bar"]: 1 },
      icon: t.id + "_bar",
    }),
    SMITH_ITEMS.forEach((e) => {
      const n = t.id + "_" + e.k;
      (item(n, t.name + " " + e.name, Math.round(e.bars * t.bv * 1.5), {
        cat: e.tool ? "tool" : "gear",
        kind: e.k,
        tint: t.tint,
        trim: t.trim,
        slot: e.slot,
        tier: t.tier,
        rare: !0,
        spd: "dagger" === e.k ? 0.85 : void 0,
        mult: e.tool ? t.mult : void 0,
        atk: Math.round((e.atk || 0) * t.f),
        str: Math.round((e.str || 0) * t.f),
        def: Math.round((e.def || 0) * t.f),
        req: e.tool ? { [e.tool]: t.lvl - 15 } : gearReq(e, t.lvl - 20),
      }),
        A7({
          id: "a_" + n,
          st: "anvil",
          metal: t.id,
          name: t.name + " " + e.name,
          lvl: t.lvl + e.off,
          xp: e.bars * t.fxp,
          hp: 3 * e.bars + 12 + 2 * a,
          inp: { [t.id + "_bar"]: e.bars },
          out: { [n]: 1 },
          icon: n,
        }));
    }),
    [
      ["harpoon", "rod", "fishing"],
      ["mattock", "mattock", "archaeology"],
    ].forEach(([e, n, o]) => {
      const i = t.id + "_" + e;
      (item(i, t.name + " " + e, Math.round(3 * t.bv), {
        cat: "tool",
        kind: e,
        tint: t.tint,
        trim: t.trim,
        slot: n,
        tier: t.tier,
        mult: t.mult,
        req: { [o]: t.lvl - 15 },
        rare: !0,
      }),
        A7({
          id: "a_" + i,
          st: "anvil",
          metal: t.id,
          name: t.name + " " + e,
          lvl: t.lvl + 8,
          xp: 2 * t.fxp,
          hp: 14 + 2 * a,
          inp: { [t.id + "_bar"]: 2 },
          out: { [i]: 1 },
          icon: i,
        }));
    }),
    item(t.id + "_logs", t.name + " logs", Math.round(t.bv / 8), { cat: "log", kind: "log", tint: t.tint }),
    A7({
      id: "w_" + t.id + "_logs",
      st: "forest",
      name: t.name + " tree",
      lvl: t.lvl,
      xp: 600 + 300 * a,
      hp: effort(600 + 300 * a, 11 + a),
      out: { [t.id + "_logs"]: 1 },
      icon: t.id + "_logs",
    }),
    A7({
      id: "f_" + t.id + "_logs",
      st: "fire",
      name: "Burn " + t.name.toLowerCase() + " logs",
      lvl: t.lvl,
      xp: 800 + 400 * a,
      hp: 8 + a,
      inp: { [t.id + "_logs"]: 1 },
      out: { ashes: 4 },
      icon: t.id + "_logs",
    }),
    STATIONS.sawmill &&
      A7({
        id: "sw_" + t.id + "_plank",
        st: "sawmill",
        name: t.name + " plank",
        lvl: t.lvl,
        xp: 40 + 20 * a,
        hp: 6 + a,
        inp: { [t.id + "_logs"]: 1 },
        out: { elder_plank: 2 },
        icon: "elder_plank",
      }),
    item("raw_" + t.id + "_fish", "Raw " + t.name.toLowerCase() + " eel", Math.round(t.bv / 10), {
      cat: "fish",
      kind: "fish",
      tint: t.tint,
    }),
    item(t.id + "_fish", t.name + " eel", Math.round(t.bv / 6), { cat: "food", kind: "cookedfish", tint: t.tint, heal: 60 + 25 * a }),
    A7({
      id: "fi_" + t.id,
      st: "fish",
      name: t.name + " eel spot",
      lvl: t.lvl,
      xp: 520 + 260 * a,
      hp: effort(520 + 260 * a, 11 + a),
      out: { ["raw_" + t.id + "_fish"]: 1 },
      icon: "raw_" + t.id + "_fish",
    }),
    A7({
      id: "c_" + t.id,
      st: "range",
      name: "Cook " + t.name.toLowerCase() + " eel",
      lvl: t.lvl,
      xp: 600 + 300 * a,
      hp: 8 + a,
      inp: { ["raw_" + t.id + "_fish"]: 1 },
      out: { [t.id + "_fish"]: 1 },
      icon: t.id + "_fish",
    }),
    FOODS.push(t.id + "_fish"));
  const n = t.lvl - 20,
    o = 1 + 0.35 * a;
  (gear(
    t.id + "_bow",
    t.name + " bow",
    "weapon",
    [0, 0, 0],
    { ranged: n },
    {
      kind: "longbow",
      tint: t.tint,
      trim: t.trim,
      wclass: "ranged",
      ratk: Math.round(130 * o),
      rstr: Math.round(110 * o),
      spd: 1,
      twoHanded: !0,
      rare: !0,
      value: 8 * t.bv,
    },
  ),
    gear(
      t.id + "_staff",
      t.name + " staff",
      "weapon",
      [0, 0, 0],
      { magic: n },
      {
        kind: "staff",
        tint: t.tint,
        trim: t.trim,
        wclass: "magic",
        cast: "celestial",
        matk: Math.round(32 * o),
        mdmg: Math.round(18 * o),
        spd: 1,
        twoHanded: !0,
        rare: !0,
        value: 8 * t.bv,
      },
    ),
    A7({
      id: "fl_" + t.id + "_bow",
      st: "fletch",
      name: t.name + " bow",
      lvl: t.lvl,
      xp: 500 + 300 * a,
      hp: 12 + 2 * a,
      inp: { [t.id + "_logs"]: 4, bowstring: 2, [t.id + "_bar"]: 1 },
      out: { [t.id + "_bow"]: 1 },
      icon: t.id + "_bow",
    }),
    A7({
      id: "cr_" + t.id + "_staff",
      st: "craft",
      name: t.name + " staff",
      lvl: t.lvl,
      xp: 500 + 300 * a,
      hp: 12 + 2 * a,
      inp: { [t.id + "_logs"]: 3, [t.id + "_bar"]: 2 },
      out: { [t.id + "_staff"]: 1 },
      icon: t.id + "_staff",
    }),
    METALS.push({ id: t.id, name: t.name, tint: t.tint, lvl: t.lvl, tier: t.tier, eq: t.lvl - 20, bv: t.bv, fxp: t.fxp }),
    (SOURCES[t.id + "_ore"] ||= []).push(`Mining ${t.lvl} (needs raised level caps)`),
    (SOURCES[t.id + "_bar"] ||= []).push(
      `Furnace: ${t.name} ore + ${Object.entries(t.extra)
        .map(([t, e]) => `${e} ${ITEMS[t]?.name}`)
        .join(" + ")}`,
    ),
    ["_ore", "_bar"].forEach((e) => {
      NOBUY.add(t.id + e);
    }));
}),
  FOODS.sort((t, e) => ITEMS[e].heal - ITEMS[t].heal));
const barMult = (t) => (t <= 85 ? Math.pow(8, t / 85) : 8 * Math.pow(10, (t - 85) / 75)),
  SMITH_KINDS = new Set([...SMITH_ITEMS.map((t) => t.k), "harpoon", "mattock"]);
(!(function () {
  const t = Object.fromEntries(METALS.map((t) => [t.id, t.lvl]));
  for (const e of Object.values(ACTIONS)) {
    if ("anvil" !== e.st || !e.inp || !e.out) continue;
    const a = e.metal || Object.keys(t).find((t) => e.id.startsWith("a_" + t + "_")),
      n = Object.keys(e.out)[0],
      o = ITEMS[n];
    if (!a || !o || !SMITH_KINDS.has(o.kind) || null == t[a]) continue;
    const i = Object.keys(e.inp).find((t) => t.endsWith("_bar"));
    if (!i) continue;
    const r = barMult(t[a]);
    if (r <= 1.01) continue;
    const s = Math.max(1, Math.round(e.inp[i] * r)),
      l = s / e.inp[i];
    ((e.inp[i] = s),
      (e.xp *= l),
      (e.hp = Math.round(e.hp * l)),
      (o.value = Math.round(o.value * l)),
      t[a] >= 150 && (e.imbue = Math.round(2 * o.value)));
  }
})(),
  (canMakeOne = ((t) =>
    function (e) {
      return t(e) && (!e.imbue || S.coins >= e.imbue);
    })(canMakeOne)),
  (doYield = ((t) =>
    function (e, a, n, o) {
      if ((a.imbue && (n = Math.min(n, Math.floor(S.coins / a.imbue))), n <= 0)) return 0;
      const i = t(e, a, n, o);
      return (a.imbue && i > 0 && (S.coins -= i * a.imbue), i);
    })(doYield)),
  (inputsText = ((t) =>
    function (e) {
      const a = t(e);
      return e.imbue ? `${a} + 🪙${fmt(e.imbue)} imbuing` : a;
    })(inputsText)),
  ["ancientmetal", "volcanic"].forEach((t) =>
    ["dagger", "scimitar", "full_helm", "kiteshield", "platelegs", "platebody"].forEach((e) => {
      const a = t + "_" + e;
      ITEMS[a] && !SHOP.gear.some((t) => t.id === a) && SHOP.gear.push({ id: a, price: 0 });
    }),
  ),
  SHOP.gear.forEach((t) => {
    /^(bronze|iron|steel|mithril|adamant|rune)_/.test(t.id) && (t.price = Math.round(15 * ITEMS[t.id].value));
  }),
  SHOP.gear.sort((t, e) => t.price - e.price));
const FARM_K = 0.35,
  farmMult = () => {
    const t = ["mine", "forest", "fish"].map((t) => M.rate[t] || 0);
    return Math.max(1, (0.35 * t.reduce((t, e) => t + e, 0)) / 3);
  };
((harvest = ((t) =>
  function (e) {
    const a = S.plots[e];
    if (!plotReady(a)) return 0;
    const n = CROP_BY_ID[a.c],
      o = farmMult(),
      i = S.xp.farming,
      s = (have(n.cropItem || n.id), t(e));
    if (!s) return s;
    const l = Math.floor(s * (o - 1));
    l > 0 && add(n.cropItem || n.id, l);
    const d = S.xp.farming - i;
    return (d > 0 && o > 1 && (S.xp.farming = Math.min(1e300, S.xp.farming + d * (o - 1))), s + Math.max(0, l));
  })(harvest)),
  (plant = ((t) =>
    function (e, a, n) {
      const o = S.xp.farming,
        i = t(e, a, n);
      if (i) {
        const t = S.xp.farming - o,
          e = farmMult();
        t > 0 && e > 1 && (S.xp.farming += t * (e - 1));
      }
      return i;
    })(plant)));
const TIER_HERBS = [];
ATIERS.forEach((t, e) => {
  const a = t.id + "_herb",
    n =
      {
        ascended: "Dawnleaf",
        exalted: "Skyroot",
        divine: "Halo moss",
        eternal: "Everbloom",
        godforged: "Emberthorn",
        starmetal: "Starpetal",
        voidsteel: "Voidcap",
        primordial: "First seed",
      }[t.id] || t.name + " herb";
  (item(a + "_seed", n + " seed", Math.round(t.bv / 5), { cat: "farm", kind: "seed", tint: t.tint }),
    item(a, n, Math.round(t.bv / 4), { cat: "farm", kind: "herb", tint: t.tint }));
  const o = {
    id: a,
    name: n,
    emoji: "🌿",
    herb: t.tint,
    lvl: t.lvl,
    time: 7200 + 600 * e,
    pxp: Math.round(450 * Math.pow(1.5, e + 1)),
    hxp: Math.round(500 * Math.pow(1.5, e + 1)),
    y: [2, 5],
    seed: Math.round(t.bv),
    v: Math.round(t.bv / 4),
    cropItem: a,
  };
  (CROPS.push(o), (CROP_BY_ID[a] = o), SHOP.seeds.push({ id: a + "_seed", price: o.seed }));
  const i = e ? ATIERS[e - 1].id + "_elixir" : "overload";
  (item(t.id + "_elixir", t.name + " elixir", Math.round(1.2 * t.bv), { cat: "potion", kind: "potion", tint: t.tint }),
    A7({
      id: "h_" + t.id + "_elixir",
      st: "herb",
      name: t.name + " elixir",
      lvl: t.lvl,
      xp: Math.round(800 * Math.pow(1.4, e)),
      hp: 10 + e,
      inp: { vial_of_water: 1, [a]: 1, [i]: 1 },
      out: { [t.id + "_elixir"]: 1 },
      icon: t.id + "_elixir",
    }),
    (SOURCES[a] ||= []).push(`Farming ${t.lvl} (seed from the shop)`),
    TIER_HERBS.push(a));
});
for (const t of Object.values(ACTIONS)) "altar" === t.st && /^p_/.test(t.id) && (t.xp *= 4);
{
  const t = TRANS_PERKS.find((t) => "pantheon" === t.id);
  t && (t.desc = (t) => `Ascension needs ${4 * t} fewer levels per skill`);
}
((ACAD_NAMES.prayer = "Collection plate"),
  ACAD_SKILLS.includes("bosshunter") || (ACAD_SKILLS.push("bosshunter"), (ACAD_NAMES.bosshunter = "Slayer mentor")));
const ACAD_PRAY_XP = 0.35,
  ACAD_PRAY_WAGE = 3;
function boot22() {
  (boot21(), applyCaps(), refreshLevels(), recalc(), (UI.force = !0), render());
}
((academyTick = function (t) {
  const e = S.academy;
  if (!e || !1 === e.on) return;
  const a = acadTotals();
  if (!a.wage) return;
  const n = a.wage * t;
  if (S.coins < n)
    return void (acadPoor || ((acadPoor = !0), OFF || toast("🎓 Your combat trainers stop: you can’t pay their wages.", "warn", 5e3)));
  if (((acadPoor = !1), (e.owed = (e.owed || 0) + n), e.owed >= 1)) {
    const t = Math.floor(e.owed);
    ((S.coins -= t), (e.owed -= t), (S.stats.wages = (S.stats.wages || 0) + t));
  }
  let o = 0;
  for (const e of ACAD_SKILLS) {
    const a = acadN(e);
    if (!a) continue;
    const n = a * acadBase(e) * acadMult() * (1 + (S.trans?.perks?.charter || 0)) * t * ("prayer" === e ? 0.35 : 1);
    (gainXP(e, n), "prayer" !== e && "bosshunter" !== e && (o += n));
  }
  o && gainXP("health", o / 3);
}),
  (acadTotals = function () {
    let t = 0,
      e = 0;
    const a = powM();
    for (const n of ACAD_SKILLS) {
      const o = acadN(n);
      o &&
        ((t += o * acadBase(n) * acadMult() * (1 + (S.trans?.perks?.charter || 0)) * ("prayer" === n ? 0.35 : 1)),
        (e += o * acadWage(n) * a * ("prayer" === n ? 3 : 1)));
    }
    return { xp: t, wage: e };
  }),
  (viewAcademy = ((t) =>
    function () {
      let e = t();
      const a = powM();
      for (const t of ACAD_SKILLS) {
        const n = acadN(t);
        if (!n) continue;
        const o = n * acadBase(t) * acadMult() * (1 + (S.trans?.perks?.charter || 0)) * 3600 * ("prayer" === t ? 0.35 : 1),
          i = n * acadWage(t) * 3600 * a * ("prayer" === t ? 3 : 1);
        e = e.replace(
          new RegExp(`(<b>${SKILLS[t].name} \\d+ · [^<]*</b><small>)\\+[^<]*?XP/h · 🪙[^<]*?/h wages`),
          `$1+${fmt(o)} XP/h · 🪙${fmt(i)}/h wages`,
        );
      }
      return e.replace(
        "</p>",
        ' <br><span class="small">🙏 Prayer can be “trained” with cash offerings to the Collection plate: it’s pricey and slow, because the gods much prefer bones at the altar (4× XP).</span></p>',
      );
    })(viewAcademy)),
  (VIEWS.academy = ((t) =>
    function () {
      return rebrand(t());
    })(viewAcademy)),
  (viewAscension = ((t) =>
    function () {
      const e = depth();
      pdepth();
      return t()
        .replace(/\(\+5% production each\)/g, "(diminishing bonus to production & XP)")
        .replace(
          '<div class="ctabs asc-tabs">',
          `<div class="panel small depth-note">🌌 Depth <b>${e}</b> · production ×${fmt(pw("prod"))} · XP ×${fmt(pw("xp"))} <span class="muted">(grows with every ascension and Transcendence)</span></div><div class="ctabs asc-tabs">`,
        );
    })(viewAscension)),
  (VIEWS.ascension = ((t) =>
    function () {
      return rebrand(t());
    })(viewAscension)),
  (function () {
    for (const t of Object.values(ITEMS)) t.name = rebrand(t.name);
    Object.keys(ITEMS).forEach((t) => {
      t in ITEM_ORDER || (ITEM_ORDER[t] = Object.keys(ITEM_ORDER).length);
    });
    for (const t of Object.keys(ITEMS)) {
      const e = ITEMS[t];
      !e.hidden && !e.untradeable && e.value >= 1 && !GE_SET.has(t) && (GE_ITEMS.push(t), GE_SET.add(t));
    }
    (ach("depth_20", "Deep diver", "Reach depth 20", "🌌", () => depth() >= 20, 25),
      ach("lvl_300", "Beyond mortal", "Reach level 300 in any skill", "🔱", (t) => SKILL_ORDER.some((e) => t.LV[e] >= 300), 40));
  })());
//# sourceURL=ext22.js
