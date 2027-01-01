"use strict";
{
  let e = 0;
  for (let a = 1; a < 600; a++)
    ((e += Math.floor(a + 300 * Math.pow(2, a / 7))), a + 1 >= XP_TABLE.length && (XP_TABLE[a + 1] = Math.floor(e / 4)));
}
const LEVEL_HARD_CAP = 599;
function capBonus() {
  const e = S?.asc?.count || 0,
    a = S?.trans?.count || 0,
    t = S?.trans?.perks?.caps || 0;
  return Math.min(479, 6 * e + 60 * a + 5 * t);
}
applyCaps();
const capText = () => `${99 + capBonus()} / ${120 + capBonus()}`,
  ATIERS = [
    {
      id: "ascended",
      name: "Ascended",
      tint: "#e8d8a0",
      trim: "#fff6c8",
      lvl: 140,
      tier: 11,
      f: 18,
      mult: 22,
      bv: 12e4,
      fxp: 220,
      extra: { rift_essence: 1 },
    },
    {
      id: "exalted",
      name: "Exalted",
      tint: "#3ae8c8",
      trim: "#c8fff4",
      lvl: 160,
      tier: 12,
      f: 23,
      mult: 30,
      bv: 35e4,
      fxp: 300,
      extra: { rift_essence: 2 },
    },
    {
      id: "divine",
      name: "Divine",
      tint: "#ffd84a",
      trim: "#ffffff",
      lvl: 185,
      tier: 13,
      f: 29,
      mult: 42,
      bv: 1e6,
      fxp: 420,
      extra: { celestial_core: 1 },
    },
    {
      id: "eternal",
      name: "Eternal",
      tint: "#c84aff",
      trim: "#f0c8ff",
      lvl: 215,
      tier: 14,
      f: 36,
      mult: 60,
      bv: 3e6,
      fxp: 600,
      extra: { echo_shard: 1 },
    },
    {
      id: "godforged",
      name: "Godforged",
      tint: "#ff6a2a",
      trim: "#ffe0a0",
      lvl: 250,
      tier: 15,
      f: 45,
      mult: 85,
      bv: 9e6,
      fxp: 850,
      extra: { leviathan_scale: 1 },
    },
  ];
(it7("leviathan_scale", "Leviathan scale", 2e6, "shard", "#2a8ad8", { cat: "drop", rare: !0 }),
  ATIERS.forEach((e, a) => {
    ((TOOL_MULT[e.tier] = e.mult),
      item(e.id + "_ore", e.name + " ore", Math.round(e.bv / 6), { cat: "ore", kind: "ore", tint: e.tint }),
      item(e.id + "_bar", e.name + " bar", Math.round(e.bv / 2), { cat: "bar", kind: "bar", tint: e.tint }),
      A7({
        id: "m_" + e.id + "_ore",
        st: "mine",
        name: e.name + " rock",
        lvl: e.lvl,
        xp: 300 + 160 * a,
        hp: effort(300 + 160 * a, 12 + a),
        out: { [e.id + "_ore"]: 1 },
        icon: e.id + "_ore",
      }),
      A7({
        id: "s_" + e.id,
        st: "furnace",
        name: e.name + " bar",
        lvl: e.lvl,
        xp: 140 + 70 * a,
        hp: 8 + a,
        inp: { [e.id + "_ore"]: 1, ...Object.fromEntries(Object.entries(e.extra).filter(([e]) => ITEMS[e])) },
        out: { [e.id + "_bar"]: 1 },
        icon: e.id + "_bar",
      }));
    const t = e.lvl - 20;
    (SMITH_ITEMS.forEach((r) => {
      const i = e.id + "_" + r.k;
      (item(i, e.name + " " + r.name, Math.round(r.bars * e.bv * 1.5), {
        cat: r.tool ? "tool" : "gear",
        kind: r.k,
        tint: e.tint,
        trim: e.trim,
        slot: r.slot,
        tier: e.tier,
        rare: !0,
        spd: "dagger" === r.k ? 0.85 : void 0,
        mult: r.tool ? e.mult : void 0,
        atk: Math.round((r.atk || 0) * e.f),
        str: Math.round((r.str || 0) * e.f),
        def: Math.round((r.def || 0) * e.f),
        req: r.tool ? { [r.tool]: e.lvl - 15 } : gearReq(r, t),
      }),
        A7({
          id: "a_" + i,
          st: "anvil",
          metal: e.id,
          name: e.name + " " + r.name,
          lvl: e.lvl + r.off,
          xp: r.bars * e.fxp,
          hp: 3 * r.bars + 12 + 2 * a,
          inp: { [e.id + "_bar"]: r.bars },
          out: { [i]: 1 },
          icon: i,
        }));
    }),
      [
        ["harpoon", "rod", "fishing"],
        ["mattock", "mattock", "archaeology"],
      ].forEach(([t, r, i]) => {
        const n = e.id + "_" + t;
        (item(n, e.name + " " + t, Math.round(2 * e.bv * 1.5), {
          cat: "tool",
          kind: t,
          tint: e.tint,
          trim: e.trim,
          slot: r,
          tier: e.tier,
          mult: e.mult,
          req: { [i]: e.lvl - 15 },
          rare: !0,
        }),
          A7({
            id: "a_" + n,
            st: "anvil",
            metal: e.id,
            name: e.name + " " + t,
            lvl: e.lvl + 8,
            xp: 2 * e.fxp,
            hp: 14 + 2 * a,
            inp: { [e.id + "_bar"]: 2 },
            out: { [n]: 1 },
            icon: n,
          }));
      }),
      item(e.id + "_logs", e.name + " logs", Math.round(e.bv / 8), { cat: "log", kind: "log", tint: e.tint }),
      A7({
        id: "w_" + e.id + "_logs",
        st: "forest",
        name: e.name + " tree",
        lvl: e.lvl,
        xp: 600 + 300 * a,
        hp: effort(600 + 300 * a, 11 + a),
        out: { [e.id + "_logs"]: 1 },
        icon: e.id + "_logs",
      }),
      A7({
        id: "f_" + e.id + "_logs",
        st: "fire",
        name: "Burn " + e.name.toLowerCase() + " logs",
        lvl: e.lvl,
        xp: 800 + 400 * a,
        hp: 8 + a,
        inp: { [e.id + "_logs"]: 1 },
        out: { ashes: 4 },
        icon: e.id + "_logs",
      }),
      A7({
        id: "sw_" + e.id + "_plank",
        st: "sawmill",
        name: e.name + " plank",
        lvl: e.lvl,
        xp: 40 + 20 * a,
        hp: 6 + a,
        inp: { [e.id + "_logs"]: 1 },
        out: { elder_plank: 2 },
        icon: "elder_plank",
      }),
      item("raw_" + e.id + "_fish", "Raw " + e.name.toLowerCase() + " eel", Math.round(e.bv / 10), {
        cat: "fish",
        kind: "fish",
        tint: e.tint,
      }),
      item(e.id + "_fish", e.name + " eel", Math.round(e.bv / 6), { cat: "food", kind: "cookedfish", tint: e.tint, heal: 60 + 25 * a }),
      A7({
        id: "fi_" + e.id,
        st: "fish",
        name: e.name + " eel spot",
        lvl: e.lvl,
        xp: 520 + 260 * a,
        hp: effort(520 + 260 * a, 11 + a),
        out: { ["raw_" + e.id + "_fish"]: 1 },
        icon: "raw_" + e.id + "_fish",
      }),
      A7({
        id: "c_" + e.id,
        st: "range",
        name: "Cook " + e.name.toLowerCase() + " eel",
        lvl: e.lvl,
        xp: 600 + 300 * a,
        hp: 8 + a,
        inp: { ["raw_" + e.id + "_fish"]: 1 },
        out: { [e.id + "_fish"]: 1 },
        icon: e.id + "_fish",
      }),
      FOODS.push(e.id + "_fish"));
  }),
  FOODS.sort((e, a) => ITEMS[a].heal - ITEMS[e].heal),
  METALS.push(
    ...ATIERS.map((e) => ({ id: e.id, name: e.name, tint: e.tint, lvl: e.lvl, tier: e.tier, eq: e.lvl - 20, bv: e.bv, fxp: e.fxp })),
  ));
// v14.84: Sailing (Harbour, voyages, the ship) deleted (the fleet, cut in v14.55).
((VIEWS.skill = viewSkill),
  MON({
    id: "rift_depths",
    name: "Depth guardian",
    icon: "🕳️",
    hue: 260,
    lvl: 100,
    hp: 200,
    atk: 100,
    def: 100,
    mh: 15,
    spd: 3,
    area: "rift",
    ascReq: 1,
    depth: !0,
    drops: [],
  }));
const DEPTH_NAMES = [
  "Void wraith",
  "Abyssal horror",
  "Star devourer",
  "Rift titan",
  "Null knight",
  "Echo warden",
  "Chaos serpent",
  "Entropy lord",
];
function depthFloor() {
  return S.depth?.floor || 1;
}
function setDepthStats() {
  const e = depthFloor(),
    a = MONSTER_BY_ID.rift_depths,
    t = Math.pow(1.06, e - 1);
  Object.assign(a, {
    name: `${DEPTH_NAMES[(e - 1) % DEPTH_NAMES.length]} (floor ${e})`,
    lvl: Math.round(100 + 12 * e),
    hp: Math.round(200 * t),
    atk: Math.round(110 * Math.pow(1.045, e - 1)),
    def: Math.round(90 * Math.pow(1.045, e - 1)),
    mh: Math.round(15 * Math.pow(1.035, e - 1)),
    boss: e % 10 == 0,
    hue: (37 * e) % 360,
  });
}
((killMonster = ((e) =>
  function (a) {
    if ((e(a), !a.depth)) return;
    const t = (S.depth ||= { floor: 1 }),
      r = t.floor;
    (add("rift_essence", 1 + Math.floor(r / 5)), r % 10 == 0 && (add("echo_shard", Math.floor(r / 10)), add("mystery_box", 1)), t.floor++);
    const i = S.lifetime;
    ((i.depthBest = Math.max(i.depthBest || 0, r)),
      OFF ||
        r % 10 != 0 ||
        toast(
          `🕳️ Rift depth ${r} cleared! Best: ${i.depthBest}. Permanent bonus: +${Math.floor(i.depthBest / 10)}% damage & XP.`,
          "pet",
          5e3,
        ),
      setDepthStats(),
      recalc());
  })(killMonster)),
  (die = ((e) =>
    function () {
      const a = curMon();
      (e(),
        a?.depth &&
          S.depth &&
          ((S.depth.floor = Math.max(1, S.depth.floor - ((S.depth.floor - 1) % 10))),
          setDepthStats(),
          OFF || toast(`🕳️ You were pushed back to floor ${S.depth.floor} (checkpoint).`, "warn")));
    })(die)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S.asc)) return;
      const a = 0.01 * Math.floor((S.lifetime.depthBest || 0) / 10);
      ((M.dmg *= 1 + a), (M.xp *= 1 + a));
    })(recalc4)));
const OMENS = [
    { id: "seas", icon: "🌊", name: "Bountiful Seas", desc: "Fishing & Sailing ×3, Mining ×0.5", st: { fish: 3, harbour: 3, mine: 0.5 } },
    {
      id: "forge",
      icon: "🔥",
      name: "Forge Fever",
      desc: "Furnace & Anvil ×3, Woodcutting ×0.5",
      st: { furnace: 3, anvil: 3, forest: 0.5 },
    },
    {
      id: "harvest",
      icon: "🌾",
      name: "Harvest Moon",
      desc: "Crops grow 2× faster, Herblore ×2, Thieving ×0.5",
      grow: 0.5,
      st: { herb: 2, thieve: 0.5 },
    },
    { id: "blood", icon: "🩸", name: "Blood Moon", desc: "Monsters hit 30% harder, rare drops ×2", luck: 2, hurt: 1.3 },
    { id: "gold", icon: "🪙", name: "Gold Rush", desc: "All coins ×2, all XP ×0.8", coins: 2, xp: 0.8 },
    { id: "wisdom", icon: "📚", name: "Age of Wisdom", desc: "All XP ×1.5, sell prices ×0.7", xp: 1.5, sell: 0.7 },
    { id: "war", icon: "⚔️", name: "Time of War", desc: "Damage & combat XP ×1.5, workers ×0.75", dmg: 1.5, cxp: 1.5, crew: 0.75 },
    {
      id: "arcane",
      icon: "🌀",
      name: "Arcane Surge",
      desc: "Runecrafting & Magic damage ×2, Smithing ×0.6",
      st: { runealtar: 2, furnace: 0.6, anvil: 0.6 },
      mdmg: 2,
    },
    { id: "calm", icon: "🍃", name: "Peaceful Times", desc: "Every worker +40%, no other effects", crew: 1.4 },
  ],
  omen = () => OMENS.find((e) => e.id === S.omen) || null;
function rollOmen() {
  S.omen = OMENS[randInt(0, OMENS.length - 1)].id;
}
((recalc4 = ((e) =>
  function () {
    e();
    const a = omen();
    if (S.asc && a) {
      for (const e in a.st || {}) void 0 !== M.rate[e] && ((M.rate[e] *= a.st[e]), (M.tap[e] *= a.st[e]));
      if (a.crew) for (const e of STATION_ORDER) M.rate[e] *= a.crew;
      (a.grow && (M.grow *= a.grow),
        a.luck && (M.luck *= a.luck),
        a.xp && (M.xp *= a.xp),
        a.sell && (M.sell *= a.sell),
        a.dmg && (M.dmg *= a.dmg),
        a.cxp && (M.cxp *= a.cxp),
        a.mdmg && "magic" === wclass() && (M.dmg *= a.mdmg));
    }
  })(recalc4)),
  (gainCoins = ((e) =>
    function (a) {
      return e(omen()?.coins ? a * omen().coins : a);
    })(gainCoins)),
  (reduction = ((e) =>
    function () {
      const a = e();
      return omen()?.hurt ? 1 - (1 - a) * omen().hurt : a;
    })(reduction)));
const prest = (e) => S.lifetime.prest?.[e] || 0;
function prestige(e) {
  return LV[e] < MAX_LVL[e]
    ? toast(`Reach the level cap (${MAX_LVL[e]}) in ${SKILLS[e].name} first.`, "warn")
    : prest(e) >= 5
      ? toast("That skill already has 5 prestige stars.", "warn")
      : (((S.lifetime.prest ||= {})[e] = prest(e) + 1),
        (S.xp[e] = "health" === e ? xpT("health")[10] : 0),
        refreshLevels(),
        recalc(),
        toast(`⭐ ${SKILLS[e].name} prestiged! ${"⭐".repeat(prest(e))} · +${5 * prest(e)}% speed forever.`, "pet", 6e3),
        SFX.play("pet"),
        void burst());
}
((skillXpMult = ((e) =>
  function (a) {
    return e(a) * (1 + 0.05 * prest(a));
  })(skillXpMult)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), S.asc))
        for (const e of STATION_ORDER) {
          const a = 1 + 0.05 * prest(STATIONS[e].skill);
          ((M.rate[e] *= a), (M.tap[e] *= a));
        }
    })(recalc4)),
  (skillHead = ((e) =>
    function (a) {
      const t = e(a),
        r = prest(a),
        i = LV[a] >= MAX_LVL[a];
      return (
        t +
        `<div class="prestige-row">${r ? `<span class="y">${"⭐".repeat(r)}</span> <small>+${5 * r}% speed</small>` : '<small class="muted">Prestige at the level cap for a permanent star</small>'}${i && r < 5 ? ` <button class="btn small" data-act="prestige" data-id="${a}">⭐ Prestige</button>` : ""}</div>`
      );
    })(skillHead)));
const relicLvl = (e) => Math.min(3, 1 + Math.floor((S.lifetime.relicUse?.[e] || 0) / 3));
((recalc4 = ((e) =>
  function () {
    if ((e(), S.asc && S.relic))
      for (const e of Object.values(S.relic.picks || {})) {
        const a = 1 + 0.25 * (relicLvl(e) - 1);
        if (1 === a) continue;
        const t =
          "harvest" === e
            ? GATHER
            : "prodigy" === e
              ? PROCESS
              : "trickster" === e
                ? ["thieve", "rooftop_course"]
                : ["overgrowth", "workforce", "gloves"].includes(e)
                  ? STATION_ORDER
                  : [];
        for (const e of t) void 0 !== M.rate[e] && ((M.rate[e] *= a), (M.tap[e] *= a));
        ("lucky" === e && (M.luck *= a),
          "scholar" === e && (M.xp *= a),
          "banker" === e && (M.sell *= a),
          "weapon" === e && (M.dmg *= a),
          "avatar" === e && (M.cxp *= a),
          "grit" === e && (M.sxp *= a));
      }
  })(recalc4)),
  (ascend = ((e) =>
    function () {
      const a = S,
        t = S.asc.count,
        r = Object.values(S.relic?.picks || {});
      if ((e(), S === a || S.asc.count === t)) return;
      const i = (S.lifetime.relicUse ||= {});
      (r.forEach((e) => (i[e] = (i[e] || 0) + 1)), (S.ship = a.ship), (S.depth = a.depth), rollOmen(), setDepthStats(), recalc(), save());
    })(ascend)),
  (relicPanel = ((e) =>
    function () {
      return e().replace(/<b>([^<]+)<\/b><small>([^<]+)<\/small><\/button>/g, (e, a, t) => {
        const r = RELICS.flat().find((e) => e.name === a),
          i = r ? relicLvl(r.id) : 1;
        return `<b>${a}${i > 1 ? " " + ["", "", "II", "III"][i] : ""}</b><small>${t}${i > 1 ? ` (+${25 * (i - 1)}%)` : ""}</small></button>`;
      });
    })(relicPanel)),
  gear(
    "corrupted_warped_bow",
    "Corrupted twisted bow",
    "weapon",
    [0, 0, 0],
    { ranged: 99 },
    {
      kind: "longbow",
      tint: "#c84aff",
      trim: "#ffd84a",
      wclass: "ranged",
      ratk: 90,
      rstr: 30,
      tbow: !0,
      ammo: "arrow",
      ammoCap: 7,
      spd: 1,
      twoHanded: !0,
      untradeable: !0,
      value: 1,
    },
  ),
  ["full_helm", "platebody", "platelegs"].forEach((e) => {
    const a = ITEMS["titan_" + e];
    a &&
      gear(
        "sanguine_titan_" + e,
        "Sanguine torva " + e.replace("_", " "),
        a.slot,
        [a.atk || 0, Math.round(1.3 * (a.str || 0)) + 4, Math.round(1.25 * (a.def || 0))],
        { defence: 90 },
        { kind: e, tint: "#8a1a2a", trim: "#ffd84a", untradeable: !0, value: 1 },
      );
  }),
  gear("amulet_of_torture_or", "Amulet of torture (or)", "neck", [17, 12, 0], null, {
    kind: "amulet",
    tint: "#c8302a",
    trim: "#ffd84a",
    untradeable: !0,
    value: 1,
  }),
  RECIPES.push(
    { out: "corrupted_warped_bow", inp: { warped_bow: 1, echo_shard: 200 } },
    ...["full_helm", "platebody", "platelegs"]
      .filter((e) => ITEMS["sanguine_titan_" + e])
      .map((e) => ({ out: "sanguine_titan_" + e, inp: { ["titan_" + e]: 1, echo_shard: 60 } })),
    { out: "amulet_of_torture_or", inp: { amulet_of_torture: 1, pirate_doubloon: 500 } },
    { out: "hellsgate_totality_cape", inp: { totality_cape: 1, hellsgate_cape: 1 } },
  ),
  ITEMS.warped_bow && (ITEMS.corrupted_warped_bow.req = ITEMS.warped_bow.req));
const UPKEEP = (e) => {
    const a = ITEMS[e];
    return a &&
      ((a.set && ["ysolde", "ronbark", "blightpain", "brakka", "hvarak", "trindf"].includes(a.set)) ||
        a.crystal ||
        [
          "bow_of_faerdhinen",
          "blade_of_saeldor",
          "venom_dartpipe",
          "tidecaller_trident",
          "bogcaller_trident",
          "crimsonstaff_staff",
          "scythe_of_pain",
          "tumekens_shadow",
        ].includes(e))
      ? 1
      : 0;
  },
  MAX_CHG = 5e3,
  charges = (e) => S.charges?.[e] ?? 5e3,
  degradedGear = () => GEAR_SLOTS.filter((e) => S.equip[e] && UPKEEP(S.equip[e]) && charges(S.equip[e]) <= 0),
  repairCost = (e) => Math.max(1e3, Math.round((0.02 * (ITEMS[e]?.value || 1e6) * (5e3 - Math.max(0, charges(e)))) / 5e3));
((killMonster = ((e) =>
  function (a) {
    e(a);
    const t = (S.charges ||= {});
    for (const e of GEAR_SLOTS) {
      const a = S.equip[e];
      if (a && UPKEEP(a)) {
        const e = charges(a);
        ((t[a] = Math.max(0, e - 1)),
          e > 0 &&
            0 === t[a] &&
            (recalc(), OFF || toast(`🔧 Your ${ITEMS[a].name} has degraded! Repair it from its item window (Bank).`, "warn", 6e3)));
      }
    }
  })(killMonster)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S.asc)) return;
      const a = degradedGear().length;
      a && ((M.dmg *= Math.pow(0.85, a)), (M.capeAcc *= Math.pow(0.9, a)));
    })(recalc4)),
  (openItemModal = ((e) =>
    function (a, t) {
      if ((e(a, t), !UPKEEP(a))) return;
      const r = charges(a),
        i = $("#modal .item-modal") || $("#modal");
      i?.insertAdjacentHTML(
        "beforeend",
        `<div class="panel small">🔧 Charges: <b class="${r > 0 ? "y" : "cb-red"}">${fmt(Math.max(0, r))}/${fmt(5e3)}</b> kills${r <= 0 ? ' · <b class="cb-red">DEGRADED (−15% damage)</b>' : ""}\n    ${r < 5e3 ? `<button class="btn small" data-act="repair" data-id="${a}">Repair · 🪙${fmt(repairCost(a))}</button>` : ""}</div>`,
      );
    })(openItemModal)),
  (function () {
    (CLOG.push({
        id: "upgrades",
        name: "Item upgrades",
        icon: "✨",
        cat: "Other",
        items: ["corrupted_warped_bow", "sanguine_titan_platebody", "amulet_of_torture_or", "hellsgate_totality_cape"].filter(
          (e) => ITEMS[e],
        ),
      }),
      CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)));
    const addS = (e, a) => (SOURCES[e] ||= []).push(a);
    (addS("leviathan_scale", "Sailing: Hunt the Leviathan (170) · rare cargo"),
      addS("pirate_doubloon", "Sailing: Hunt pirates"),
      ATIERS.forEach((e) => {
        (addS(e.id + "_ore", `Mining ${e.lvl} (needs raised level caps)`),
          addS(
            e.id + "_bar",
            `Furnace: ${e.name} ore + ${Object.keys(e.extra)
              .map((e) => ITEMS[e]?.name)
              .join(" + ")}`,
          ));
      }),
      ach("depth_50", "Into the Abyss", "Reach Rift depth 50", "🕳️", (e) => (e.S.lifetime.depthBest || 0) >= 50, 30),
      ach("prestige_1", "Again!", "Prestige a skill", "⭐", (e) => Object.keys(e.S.lifetime.prest || {}).length >= 1, 20),
      ach(
        "ascended_tier",
        "Beyond Mortal Metal",
        "Smith an Ascended item",
        "✨",
        (e) => ATIERS.some((a) => have(a.id + "_platebody") || Object.values(e.S.equip).some((e) => e && e.startsWith(a.id + "_"))),
        25,
      ));
  })());
for (const e of MONSTERS) MONSTER_BY_ID[e.id] = e;
Object.keys(ITEMS).forEach((e) => {
  e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
});
for (const e of Object.keys(ITEMS)) {
  const a = ITEMS[e];
  a.hidden || a.untradeable || a.open || !(a.value >= 1) || GE_SET.has(e) || (GE_ITEMS.push(e), GE_SET.add(e));
}
(Object.assign(UPGRADE_BY_ID, Object.fromEntries(UPGRADES.map((e) => [e.id, e]))),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const a = e.target.closest("[data-act]");
      if (!a) return;
      const t = a.dataset;
      let r = !0;
      switch (t.act) {
        case "prestige":
          return (
            openModal(
              `<h2>⭐ Prestige ${SKILLS[t.id].name}?</h2><p>${SKILLS[t.id].name} goes back to level 1, and you gain a permanent star: +5% speed in it, forever (even through Transcendence).</p><button class="btn big danger" data-act="prestige-yes" data-id="${t.id}">Prestige</button><button class="btn" data-act="close">Not yet</button>`,
            ),
            void e.stopImmediatePropagation()
          );
        case "prestige-yes":
          (closeModal(), prestige(t.id));
          break;
        case "repair": {
          const e = repairCost(t.id);
          if (S.coins < e) {
            toast(`You need 🪙${fmt(e)}.`, "warn");
            break;
          }
          ((S.coins -= e),
            ((S.charges ||= {})[t.id] = 5e3),
            recalc(),
            toast(`🔧 ${ITEMS[t.id].name} repaired.`, "rare"),
            closeModal(),
            openItemModal(t.id));
          break;
        }
        default:
          r = !1;
      }
      r && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ));
//# sourceURL=ext14.js
