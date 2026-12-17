"use strict";
function addSkill(e, a, t, n) {
  ((SKILLS[e] = { name: a, icon: t }),
    SKILL_ORDER.push(e),
    (MAX_LVL[e] = 120),
    gear(e + "_cape", a + " cape", "cape", [0, 0, 9], { [e]: 99 }, { kind: "cape", tint: n, perk: e, rare: !1, value: 99e3 }),
    SHOP.capes.splice(SHOP.capes.length - 1, 0, { id: e + "_cape", price: 99e3 }));
}
function addStation(e, a, t) {
  ((STATIONS[e] = a),
    STATION_ORDER.splice(STATION_ORDER.indexOf(t) + 1, 0, e),
    (SKILL_STATIONS[a.skill] ||= []).push(e),
    (STATION_ACTIONS[e] ||= []));
  const n = ["I", "II", "III", "IV", "V"];
  ([5, 15, 30, 50, 75].forEach((t, o) =>
    UPGRADES.push({
      id: `${e}_tap${o}`,
      name: `${a.upg} Insight ${n[o]}`,
      icon: SKILLS[a.skill].icon,
      desc: `Tap power at the ${a.name} ×2`,
      cost: Math.round(8 * a.wbase * Math.pow(12, o)),
      req: { skill: a.skill, lvl: t },
      eff: { type: "tap", st: e, mult: 2 },
    }),
  ),
    [1, 5, 15, 30, 50].forEach((t, o) =>
      UPGRADES.push({
        id: `${e}_crew${o}`,
        name: `${a.worker} Training ${n[o]}`,
        icon: a.wicon,
        desc: `${a.worker}s work twice as fast`,
        cost: Math.round(12 * a.wbase * Math.pow(14, o)),
        req: { workers: e, n: t },
        eff: { type: "crew", st: e, mult: 2 },
      }),
    ));
}
const A7 = (e) => (act3(e), STATION_ACTIONS[e.st].sort((e, a) => e.lvl - a.lvl), e),
  it7 = (e, a, t, n, o, i = {}) => item(e, a, t, { kind: n, tint: o, ...i });
Object.assign(SHAPES, {
  volcanic: (e) =>
    `<path d="M6 10 C 6 5, 26 5, 26 10 L26 22 C 26 27, 6 27, 6 22 Z" fill="#8a8478" ${K}/><path d="M16 9 L20 16 L16 23 L12 16 Z" fill="${e}" ${K}/><circle cx="16" cy="16" r="2" fill="${shade(e, 0.5)}"/>`,
  essence: (e) =>
    `<path d="M7 20 L11 9 L21 7 L26 15 L22 25 L12 26 Z" fill="${e}" ${K}/><path d="M11 9 L16 17 L26 15 M16 17 L12 26" stroke="${shade(e, -0.25)}" fill="none"/>`,
  plank: (e) =>
    `<path d="M3 13 L27 7 L29 12 L5 18 Z" fill="${e}" ${K}/><path d="M3 20 L27 14 L29 19 L5 25 Z" fill="${shade(e, -0.12)}" ${K}/><path d="M7 15 L24 11 M7 22 L24 18" stroke="${shade(e, -0.35)}" stroke-width=".8"/>`,
  furniture: (e) =>
    `<path d="M7 14 L25 14 L25 18 L7 18 Z" fill="${e}" ${K}/><path d="M9 18 L9 28 M23 18 L23 28" stroke="#000" stroke-width="3.4"/><path d="M9 18 L9 28 M23 18 L23 28" stroke="${shade(e, -0.2)}" stroke-width="2"/><path d="M9 14 L9 4 L23 4 L23 14" fill="none" stroke="#000" stroke-width="3.4"/><path d="M9 14 L9 4 L23 4 L23 14" fill="none" stroke="${e}" stroke-width="2"/>`,
  jar: (e) =>
    `<path d="M11 4 L21 4 L21 8 C 26 10, 27 15, 27 20 C 27 26, 22 29, 16 29 C 10 29, 5 26, 5 20 C 5 15, 6 10, 11 8 Z" fill="#cfe8f4" fill-opacity=".5" ${K}/><circle cx="16" cy="19" r="5" fill="${e}"/><path d="M12 17 L9 13 M20 17 L23 13" stroke="${e}" stroke-width="1.5"/><rect x="10" y="3" width="12" height="3" fill="#7a5a3a" ${K}/>`,
  chin: (e) =>
    `<ellipse cx="16" cy="19" rx="10" ry="8" fill="${e}" ${K}/><circle cx="10" cy="11" r="3.5" fill="${e}" ${K}/><circle cx="22" cy="11" r="3.5" fill="${e}" ${K}/><circle cx="13" cy="17" r="1.4" fill="#000"/><circle cx="19" cy="17" r="1.4" fill="#000"/><path d="M14 22 L18 22" stroke="#000"/>`,
  crate: (e) =>
    `<path d="M4 10 L16 5 L28 10 L28 24 L16 29 L4 24 Z" fill="${e}" ${K}/><path d="M4 10 L16 15 L28 10 M16 15 L16 29" stroke="${shade(e, -0.35)}" fill="none"/><path d="M7 13 L13 16 M7 18 L13 21" stroke="${shade(e, 0.3)}"/>`,
  ether: (e) =>
    `<path d="M16 3 C 22 10, 26 15, 26 20 C 26 26, 21 29, 16 29 C 11 29, 6 26, 6 20 C 6 15, 10 10, 16 3 Z" fill="${e}" ${K}/><path d="M11 18 C 11 15, 13 12, 15 10" stroke="${shade(e, 0.5)}" fill="none" stroke-width="1.5"/>`,
  emblem: (e) =>
    `<circle cx="16" cy="16" r="11" fill="${e}" ${K}/><circle cx="16" cy="16" r="7" fill="none" stroke="${shade(e, -0.35)}" stroke-width="1.5"/><path d="M16 9 L18 15 L24 16 L18 17 L16 23 L14 17 L8 16 L14 15 Z" fill="${shade(e, 0.45)}"/>`,
  scythe2: (e) =>
    `<path d="M10 30 L20 4" stroke="#000" stroke-width="3.6" stroke-linecap="round"/><path d="M10 30 L20 4" stroke="#5a1a1a" stroke-width="2" stroke-linecap="round"/><path d="M20 4 C 10 2, 3 7, 2 14 C 8 9, 13 8, 19 9 Z" fill="${e}" ${K}/>`,
});
for (const e in _iconCache) delete _iconCache[e];
(addSkill("spellcraft", "Runecrafting", "🌀", "#d8b878"),
  addStation(
    "runealtar",
    { skill: "spellcraft", name: "Runic altars", verb: "Craft", worker: "Essence runner", wicon: "🧙", wbase: 45, upg: "Runecrafter's" },
    "altar",
  ),
  it7("spirit_essence", "Pure essence", 4, "essence", "#e8e4f0", { cat: "ore" }),
  A7({ id: "m_essence", st: "mine", name: "Essence mine", lvl: 1, xp: 6, hp: 4, out: { spirit_essence: 1 }, icon: "spirit_essence" }));
const RUNES = [
  ["air", 1, 5, "#e8f0f8", 4],
  ["mind", 2, 5.5, "#e8a030", 4],
  ["water", 5, 6, "#3a7ad8", 5],
  ["earth", 9, 6.5, "#7a5a2a", 5],
  ["fire", 14, 7, "#e83a1a", 6],
  ["body", 20, 7.5, "#3a3ad8", 8],
  ["cosmic", 27, 8, "#e8d83a", 30],
  ["chaos", 35, 8.5, "#e8a01a", 60],
  ["astral", 40, 8.7, "#c8c8e8", 90],
  ["nature", 44, 9, "#3aa83a", 120],
  ["law", 54, 9.5, "#3a3ae8", 150],
  ["death", 65, 10, "#e8e8e8", 200],
  ["blood", 77, 23.8, "#c81a1a", 300],
  ["soul", 90, 29.7, "#8a3ad8", 300],
  ["wrath", 95, 8, "#8a1a3a", 400],
  ["rift", 120, 60, "#7a3ad8", 4e3],
];
(RUNES.forEach(([e, a, t, n, o]) => {
  (it7(e + "_glyphstone", cap1(e) + " glyphstone", o, "volcanic", n, { cat: "craft", volcanic: e }),
    A7({
      id: "rc_" + e,
      st: "runealtar",
      name: cap1(e) + " altar",
      lvl: a,
      xp: t,
      hp: 2 + Math.floor(a / 20),
      inp: "rift" === e ? { spirit_essence: 1, rift_essence: 1 } : { spirit_essence: 1 },
      out: { [e + "_glyphstone"]: 1 },
      icon: e + "_glyphstone",
      rcMulti: "rift" !== e,
    }));
}),
  SHOP.supplies.push(
    { id: "spirit_essence", price: 12 },
    { id: "air_glyphstone", price: 16 },
    { id: "mind_glyphstone", price: 16 },
    { id: "fire_glyphstone", price: 24 },
  ),
  (PETS.rift_guardian = { name: "Rift guardian", icon: "🌀", st: "runealtar", chance: 1 / 4e3, desc: "+10% Runecrafting speed" }));
const SPELL_RUNES = {
  "Wind Strike": ["air", "mind"],
  "Fire Strike": ["fire", "mind"],
  "Fire Bolt": ["fire", "chaos"],
  "Fire Blast": ["fire", "death"],
  "Fire Wave": ["fire", "blood"],
  "Fire Surge": ["fire", "wrath"],
};
function spellRunes() {
  const e = ITEMS[S.equip.weapon];
  return "magic" !== wclass() || (e?.cast && "spell" !== e.cast) ? null : SPELL_RUNES[spellFor()[1]] || null;
}
const runesReady = () => {
  const e = spellRunes();
  return !!e && e.every((e) => have(e + "_glyphstone"));
};
maxHit = ((e) =>
  function (a, t) {
    const n = e(a, t);
    return runesReady() ? Math.floor(1.3 * n) : n;
  })(maxHit);
let runeWarned = !1;
((playerAttack = ((e) =>
  function (a, t, n, o) {
    const i = spellRunes();
    return (
      i &&
        (i.every((e) => have(e + "_glyphstone"))
          ? (i.forEach((e) => remove(e + "_glyphstone", 1)), (runeWarned = !1))
          : runeWarned ||
            OFF ||
            ((runeWarned = !0),
            toast(`🌀 Out of ${i.map((e) => e).join(" / ")} runes: spells hit 30% softer. Craft runes with Runecrafting.`, "warn", 5e3))),
      e(a, t, n, o)
    );
  })(playerAttack)),
  addSkill("construction", "Construction", "🔨", "#a87a4a"),
  addStation(
    "sawmill",
    { skill: "construction", name: "Sawmill", verb: "Saw", worker: "Sawyer", wicon: "🪚", wbase: 40, upg: "Sawyer's" },
    "runealtar",
  ),
  addStation(
    "workbench",
    { skill: "construction", name: "Workbench", verb: "Build", worker: "Carpenter", wicon: "👷", wbase: 70, upg: "Carpenter's" },
    "sawmill",
  ));
const PLANKS = [
  ["plank", "Plank", "logs", 1, 3, "#b08050", 30],
  ["oak_plank", "Oak plank", "oak_logs", 15, 6, "#c8924a", 80],
  ["birch_plank", "Teak plank", "maple_logs", 35, 9, "#9a6230", 180],
  ["redmaple_plank", "Mahogany plank", "mapleleaf_logs", 50, 13, "#7a3a22", 400],
  ["magic_plank", "Enchanted plank", "magic_logs", 75, 18, "#3a8a7a", 900],
  ["elder_plank", "Elder plank", "elder_logs", 95, 25, "#c8a83a", 2500],
];
(PLANKS.forEach(([e, a, t, n, o, i, r]) => {
  (it7(e, a, r, "plank", i, { cat: "craft" }),
    ITEMS[t] &&
      A7({ id: "sw_" + e, st: "sawmill", name: a, lvl: n, xp: o, hp: 2 + Math.floor(n / 25), inp: { [t]: 1 }, out: { [e]: 1 }, icon: e }));
}),
  [
    ["crude_chair", "Crude chair", 1, { plank: 2 }, 66, "#b08050"],
    ["wooden_bookcase", "Wooden bookcase", 4, { plank: 4 }, 115, "#a07040"],
    ["oak_chair", "Oak chair", 19, { oak_plank: 2 }, 120, "#c8924a"],
    ["oak_dining_table", "Oak dining table", 22, { oak_plank: 4 }, 240, "#c8924a"],
    ["carved_oak_bench", "Carved oak bench", 31, { oak_plank: 6 }, 360, "#b8823a"],
    ["birch_table", "Teak table", 38, { birch_plank: 4 }, 360, "#9a6230"],
    ["birch_garden_bench", "Teak garden bench", 44, { birch_plank: 6 }, 540, "#8a5226"],
    ["redmaple_wardrobe", "Mahogany wardrobe", 60, { redmaple_plank: 3 }, 420, "#7a3a22"],
    ["gilded_throne", "Gilded throne", 72, { redmaple_plank: 4, gold_bar: 2 }, 900, "#d8a83a"],
    ["enchanted_portal_frame", "Enchanted portal frame", 85, { magic_plank: 4, law_glyphstone: 20 }, 1200, "#3a8a7a"],
    ["elder_ornate_throne", "Elder ornate throne", 105, { elder_plank: 5, gold_bar: 5 }, 2600, "#c8a83a"],
  ].forEach(([e, a, t, n, o, i]) => {
    const r = Object.entries(n).reduce((e, [a, t]) => e + (ITEMS[a]?.value || 0) * t, 0);
    (it7(e, a, Math.round(1.5 * r + o), "furniture", i, { cat: "craft" }),
      A7({ id: "b_" + e, st: "workbench", name: a, lvl: t, xp: o, hp: 4 + Math.floor(t / 12), inp: n, out: { [e]: 1 }, icon: e }));
  }),
  (PETS.beaver2 = { name: "Woody", icon: "🦫", st: "workbench", chance: 1 / 3e3, desc: "+10% Construction speed" }));
const ROOM_PLANK = (e) => PLANKS[Math.min(PLANKS.length - 1, Math.floor(e / 2))],
  roomNeeds = (e) => ({ con: 1 + 9 * e, plank: ROOM_PLANK(e)[0], n: 10 * (e + 1) });
((buyRoom = ((e) =>
  function (a) {
    const t = room(a);
    if (t >= HOUSE.find((e) => e.id === a).max) return;
    const o = roomNeeds(t);
    if (LV.construction < o.con) return toast(`🔨 You need Construction level ${o.con} to build that.`, "warn");
    if (have(o.plank) < o.n) return toast(`🔨 You need ${o.n} × ${ITEMS[o.plank].name} (have ${fmt(have(o.plank))}).`, "warn");
    const i = S.coins;
    (e(a),
      room(a) > t ? (remove(o.plank, o.n), gainXP("construction", o.n * PLANKS.find((e) => e[0] === o.plank)[4] * 10)) : (S.coins = i));
  })(buyRoom)),
  (viewHouse = ((e) =>
    function () {
      return e()
        .replace(/data-act="house" data-id="(\w+)"([^>]*)>🪙([^<]*)</g, (e, a, t, n) => {
          const o = roomNeeds(room(a));
          return `data-act="house" data-id="${a}"${t}>🪙${n}<small class="${LV.construction >= o.con && have(o.plank) >= o.n ? "" : "cb-red"}">${o.n} ${ITEMS[o.plank].name.toLowerCase()}s · Con ${o.con}</small><`;
        })
        .replace(
          "Build and upgrade rooms with coins.",
          "Build and upgrade rooms with coins, planks (Construction → Sawmill) and Construction levels. Building gives Construction XP.",
        );
    })(viewHouse)),
  addSkill("hunter", "Hunter", "🦊", "#6a5a2a"),
  addStation(
    "hunt",
    { skill: "hunter", name: "Hunting grounds", verb: "Hunt", worker: "Tracker", wicon: "🧑‍🌾", wbase: 35, upg: "Tracker's" },
    "rooftop_course",
  ),
  STATION_ORDER.splice(STATION_ORDER.indexOf("hunt"), 1),
  STATION_ORDER.splice(STATION_ORDER.indexOf("dig"), 0, "hunt"));
const IMPS = [
  ["baby", 17, 60, "#d8c8a8"],
  ["eclectic", 50, 160, "#c83ad8"],
  ["ninja", 74, 260, "#3a3a3a"],
  ["dragon", 83, 320, "#c81a1a"],
  ["crystal", 95, 420, "#8ae8e8"],
];
(IMPS.forEach(([e, , , a]) => it7(e + "_nestling_jar", cap1(e) + " impling jar", 50, "jar", a, { cat: "misc", open: !0 })),
  [
    ["fuzzling", "Chinchompa", "#9a9a9a", 600],
    ["red_fuzzling", "Red chinchompa", "#c84a2a", 1200],
    ["black_fuzzling", "Black chinchompa", "#2a2a2a", 2600],
  ].forEach(([e, a, t, n]) => it7(e, a, n, "chin", t, { cat: "drop" })),
  it7("hare_fur", "Kebbit fur", 90, "hide", "#c8a070", { cat: "craft" }),
  it7("moonlight_moth", "Moonlight moth", 6e3, "jar", "#e8e8a8", { cat: "drop" }),
  [
    ["h_swift", "Crimson swifts", 1, 34, 6, { feather: 3 }, "feather"],
    ["h_baby_imp", "Baby implings", 17, 60, 8, { baby_nestling_jar: 1 }, "baby_nestling_jar"],
    ["h_wagtail", "Tropical wagtails", 19, 95, 9, { feather: 6 }, "feather"],
    ["h_hare", "Spotted kebbits", 33, 104, 10, { hare_fur: 1 }, "hare_fur"],
    ["h_eclectic_imp", "Eclectic implings", 50, 160, 14, { eclectic_nestling_jar: 1 }, "eclectic_nestling_jar"],
    ["h_grey_chin", "Grey chinchompas", 53, 198, 15, { fuzzling: 1 }, "fuzzling"],
    ["h_red_chin", "Red chinchompas", 63, 265, 18, { red_fuzzling: 1 }, "red_fuzzling"],
    ["h_black_chin", "Black chinchompas", 73, 315, 22, { black_fuzzling: 1 }, "black_fuzzling"],
    ["h_ninja_imp", "Ninja implings", 74, 260, 20, { ninja_nestling_jar: 1 }, "ninja_nestling_jar"],
    ["h_dragon_imp", "Dragon implings", 83, 320, 26, { dragon_nestling_jar: 1 }, "dragon_nestling_jar"],
    ["h_crystal_imp", "Crystal implings", 95, 420, 30, { crystal_nestling_jar: 1 }, "crystal_nestling_jar"],
    ["h_moth", "Moonlight moths", 110, 620, 40, { moonlight_moth: 1 }, "moonlight_moth"],
  ].forEach(([e, a, t, n, o, i, r]) => A7({ id: e, st: "hunt", name: a, lvl: t, xp: n, hp: o, out: i, icon: r })),
  (PETS.baby_chin = { name: "Baby chinchompa", icon: "🐹", st: "hunt", chance: 1 / 4e3, desc: "+10% Hunter speed" }));
const IMP_LOOT = {
    baby: [
      ["coins", 50, 300],
      ["leather", 1, 3],
      ["feather", 10, 30],
      ["cooked_chicken", 1, 3],
      ["clue_easy", 1, 1, 0.05],
    ],
    eclectic: [
      ["coins", 300, 1500],
      ["cut_sapphire", 1, 2],
      ["cut_emerald", 1, 2],
      ["chaos_glyphstone", 10, 30],
      ["bluesteel_bar", 2, 5],
      ["clue_medium", 1, 1, 0.08],
    ],
    ninja: [
      ["coins", 1e3, 5e3],
      ["cut_ruby", 1, 3],
      ["cut_diamond", 1, 2],
      ["death_glyphstone", 10, 30],
      ["volcanic_arrow", 20, 60],
      ["clue_hard", 1, 1, 0.08],
    ],
    dragon: [
      ["coins", 4e3, 15e3],
      ["dragon_bones", 3, 8],
      ["dragon_arrowtips", 20, 60],
      ["dragon_bolts", 10, 30],
      ["bloodstone", 1, 1, 0.1],
      ["clue_elite", 1, 1, 0.04],
    ],
    crystal: [
      ["coins", 1e4, 4e4],
      ["shadowgem", 1, 1, 0.02],
      ["cut_bloodstone", 1, 2],
      ["blood_glyphstone", 20, 60],
      ["kingsroot_seed", 1, 3],
      ["clue_elite", 1, 1, 0.08],
    ],
  },
  OUTFITS = {
    prospector: ["mining", "#c8a83a", "Prospector"],
    lumberjack: ["woodcutting", "#6a8a3a", "Lumberjack"],
    angler: ["fishing", "#3a7aa8", "Angler"],
    pyromancer: ["darkmagic", "#d84a1a", "Pyromancer"],
    carpenter: ["construction", "#a87a4a", "Carpenter"],
  },
  OUTFIT_PIECES = [
    ["helm", "head", "hat"],
    ["top", "body", "robe"],
    ["legs", "legs", "robeskirt"],
    ["boots", "feet", "boots"],
  ];
for (const [e, [a, t, n]] of Object.entries(OUTFITS))
  OUTFIT_PIECES.forEach(([a, o, i]) =>
    gear(`${e}_${a}`, `${n} ${a}`, o, [0, 0, 0], null, { kind: i, tint: t, outfit: e, untradeable: !0, value: 5e4, rare: !0 }),
  );
function outfitCount(e) {
  return OUTFIT_PIECES.filter(
    ([a]) => have(`${e}_${a}`) || Object.values(S.equip).includes(`${e}_${a}`) || Object.values(S.cosmetic || {}).includes(`${e}_${a}`),
  ).length;
}
((skillXpMult = ((e) =>
  function (a) {
    let t = e(a);
    for (const [e, [n]] of Object.entries(OUTFITS))
      if (n === a) {
        const a = outfitCount(e);
        t *= 1 + 0.025 * a + (4 === a ? 0.025 : 0);
      }
    return t * masteryXp(a);
  })(skillXpMult)),
  it7("supply_crate", "Supply crate", 1, "crate", "#8a5a2a", { cat: "misc", open: !0 }),
  it7("reward_pool", "Tempoross reward pool", 1, "crate", "#3a6a8a", { cat: "misc", open: !0 }),
  it7("magmatitan_cache", "Zalcano cache", 1, "crate", "#6a6a7a", { cat: "misc", open: !0 }),
  it7("tool_crate", "Carpenter crate", 1, "crate", "#a87a4a", { cat: "misc", open: !0 }),
  A7({
    id: "f_frostbrazier",
    st: "fire",
    name: "❄️ Subdue the Wintertodt",
    lvl: 50,
    xp: 95,
    hp: 12,
    out: { ashes: 1 },
    icon: "supply_crate",
    crate: ["supply_crate", 1 / 12],
  }),
  A7({
    id: "fi_stormsurge",
    st: "fish",
    name: "🌊 Fight Tempoross",
    lvl: 35,
    xp: 70,
    hp: 11,
    out: { raw_salmon: 1 },
    icon: "reward_pool",
    crate: ["reward_pool", 1 / 12],
  }),
  A7({
    id: "m_magmatitan",
    st: "mine",
    name: "🔥 Smash Zalcano",
    lvl: 70,
    xp: 120,
    hp: 18,
    out: { coal: 1 },
    icon: "magmatitan_cache",
    crate: ["magmatitan_cache", 1 / 12],
  }),
  A7({
    id: "b_redmaple_homes",
    st: "workbench",
    name: "🏡 Mahogany Homes contract",
    lvl: 20,
    xp: 110,
    hp: 14,
    inp: { plank: 2 },
    out: { crude_chair: 1 },
    icon: "tool_crate",
    crate: ["tool_crate", 0.1],
  }),
  Object.assign(PETS, {
    phoenix: { name: "Phoenix", icon: "🐦‍🔥", st: null, chance: 0, desc: "+5% Firemaking XP (Wintertodt pet)" },
    tiny_tempor: { name: "Tiny Tempor", icon: "🐟", st: null, chance: 0, desc: "+5% Fishing XP (Tempoross pet)" },
    lavaling: { name: "Smolcano", icon: "🌋", st: null, chance: 0, desc: "+5% Mining XP (Zalcano pet)" },
  }));
const CRATES = {
  supply_crate: {
    outfit: "pyromancer",
    also: "lumberjack",
    pet: "phoenix",
    loot: [
      ["coins", 200, 2e3],
      ["mapleleaf_logs", 5, 20],
      ["magic_logs", 2, 8],
      ["halowort_seed", 1, 2],
      ["cut_ruby", 1, 2],
      ["raw_shark", 3, 8],
      ["dragon_axe_piece", 0, 0],
    ],
  },
  reward_pool: {
    outfit: "angler",
    pet: "tiny_tempor",
    loot: [
      ["coins", 200, 2e3],
      ["raw_shark", 5, 15],
      ["raw_swordfish", 5, 15],
      ["feather", 50, 200],
      ["clue_medium", 1, 1],
      ["raw_manta_ray", 2, 6],
    ],
  },
  magmatitan_cache: {
    outfit: "prospector",
    pet: "lavaling",
    loot: [
      ["coins", 400, 3e3],
      ["volcanic_ore", 2, 6],
      ["ancientmetal_ore", 5, 15],
      ["coal", 20, 60],
      ["gold_bar", 3, 8],
      ["cut_diamond", 1, 2],
      ["shadowgem", 0, 0],
    ],
  },
  tool_crate: {
    outfit: "carpenter",
    loot: [
      ["coins", 300, 2500],
      ["oak_plank", 5, 15],
      ["birch_plank", 3, 10],
      ["redmaple_plank", 2, 6],
      ["steel_bar", 3, 8],
      ["clue_easy", 1, 1],
    ],
  },
};
((doYield = ((e) =>
  function (a, t, n, o) {
    const i = e(a, t, n, o);
    if (i > 0 && t.crate) {
      const e = rollCount(i, t.crate[1] * M.luck);
      e && (add(t.crate[0], e), !OFF && e && toast(`📦 You earn ${e > 1 ? e + " × " : "a "}${ITEMS[t.crate[0]].name}!`, "rare"));
    }
    if (i > 0 && t.rcMulti) {
      const e = Math.floor((i * Math.max(0, LV.spellcraft - t.lvl)) / 22);
      e && add(Object.keys(t.out)[0], e);
    }
    return i;
  })(doYield)),
  AREAS.push(["badlands", "☠️ Wilderness"]),
  it7("revenant_ether", "Revenant ether", 180, "ether", "#3ae8a0", { cat: "drop" }),
  [
    ["ancient_emblem", "Ancient emblem", 5e5, "#c8a83a"],
    ["ancient_totem", "Ancient totem", 1e6, "#a8c83a"],
    ["ancient_statuette", "Ancient statuette", 3e6, "#e8c83a"],
    ["ancient_relic", "Ancient relic", 16e6, "#ffd84a"],
  ].forEach(([e, a, t, n]) => it7(e, a, t, "emblem", n, { cat: "drop", rare: !0 })),
  gear(
    "craws_bow",
    "Craw's bow",
    "weapon",
    [0, 0, 0],
    { ranged: 60 },
    { kind: "longbow", tint: "#3ae8a0", wclass: "ranged", ratk: 75, rstr: 60, spd: 1, badlands: 1.5, value: 12e6 },
  ),
  gear(
    "viggoras_chainmace",
    "Viggora's chainmace",
    "weapon",
    [82, 92, 0],
    { attack: 60 },
    { kind: "maul", tint: "#3ae8a0", spd: 1, badlands: 1.5, value: 12e6 },
  ),
  gear(
    "thammarons_sceptre",
    "Thammaron's sceptre",
    "weapon",
    [0, 0, 0],
    { magic: 60 },
    { kind: "wand", tint: "#3ae8a0", wclass: "magic", cast: "trident", matk: 25, mdmg: 15, spd: 1, badlands: 1.5, value: 12e6 },
  ),
  gear("tyrannical_ring", "Tyrannical ring", "ring", [8, 6, 0], null, { kind: "ring", tint: "#c83a3a", value: 2e6 }),
  gear("treasonous_ring", "Treasonous ring", "ring", [16, 4, 0], null, { kind: "ring", tint: "#3ac83a", value: 2e6 }),
  gear("ring_of_the_gods", "Ring of the gods", "ring", [0, 0, 8], null, { kind: "ring", tint: "#e8c83a", reduce: 0.04, value: 4e6 }),
  gear("voidwaker", "Voidwaker", "weapon", [115, 110, 0], { attack: 80 }, { kind: "sword", tint: "#9a3ae8", spd: 1, value: 5e7 }),
  Object.assign(PETS, {
    ursa_cub: { name: "Callisto cub", icon: "🐻", st: "combat", chance: 0, desc: "+3% combat max hit" },
    venomira_spiderling: { name: "Venenatis spiderling", icon: "🕷️", st: "combat", chance: 0, desc: "+3% combat max hit" },
    vethor_jr: { name: "Vet'ion Jr.", icon: "💀", st: "combat", chance: 0, desc: "+3% combat max hit" },
    scorpias_offspring: { name: "Scorpia's offspring", icon: "🦂", st: "combat", chance: 0, desc: "+3% combat max hit" },
  }));
const REV = [
    ["ancient_emblem", 1 / 60, 1, 1],
    ["ancient_totem", 1 / 150, 1, 1],
    ["ancient_statuette", 1 / 400, 1, 1],
    ["ancient_relic", 4e-4, 1, 1],
  ],
  REVW = (e) => [
    ["craws_bow", 1 / ((12e3 / e) * 10), 1, 1],
    ["viggoras_chainmace", 1 / ((12e3 / e) * 10), 1, 1],
    ["thammarons_sceptre", 1 / ((12e3 / e) * 10), 1, 1],
  ];
(MON({
  id: "rev_goblin",
  name: "Revenant goblin",
  icon: "👻",
  hue: 120,
  lvl: 28,
  hp: 40,
  atk: 25,
  def: 22,
  mh: 5,
  spd: 2.4,
  coins: [20, 200],
  area: "badlands",
  drops: [["revenant_ether", 1, 2, 6], ["bones", 1, 1, 1], ...REV.map(([e, a, t, n]) => [e, a / 2, t, n])],
}),
  MON({
    id: "rev_hobgoblin",
    name: "Revenant hobgoblin",
    icon: "👻",
    hue: 60,
    lvl: 60,
    hp: 72,
    atk: 55,
    def: 45,
    mh: 9,
    spd: 2.4,
    coins: [40, 400],
    area: "badlands",
    drops: [["revenant_ether", 1, 4, 10], ["big_bones", 1, 1, 1], ...REV, ...REVW(60)],
  }),
  MON({
    id: "rev_knight",
    name: "Revenant knight",
    icon: "👻",
    hue: 200,
    lvl: 126,
    hp: 143,
    atk: 110,
    def: 95,
    mh: 15,
    spd: 2.4,
    coins: [100, 1200],
    area: "badlands",
    drops: [["revenant_ether", 1, 8, 20], ["big_bones", 1, 1, 1], ...REV.map(([e, a, t, n]) => [e, 1.5 * a, t, n]), ...REVW(126)],
  }),
  MON({
    id: "rev_dragon",
    name: "Revenant dragon",
    icon: "🐉",
    hue: 120,
    lvl: 135,
    hp: 140,
    atk: 120,
    def: 110,
    mh: 17,
    spd: 3,
    coins: [200, 2e3],
    area: "badlands",
    dragon: !0,
    drops: [["revenant_ether", 1, 10, 25], ["dragon_bones", 1, 1, 1], ...REV.map(([e, a, t, n]) => [e, 1.6 * a, t, n]), ...REVW(135)],
  }),
  MON({
    id: "chaos_fanatic",
    name: "Chaos Fanatic",
    icon: "🧙‍♂️",
    hue: 300,
    boss: !0,
    lvl: 202,
    hp: 225,
    atk: 160,
    def: 120,
    mh: 22,
    spd: 3,
    coins: [1e3, 8e3],
    area: "badlands",
    weak: "ranged",
    noMelee: !1,
    drops: [
      ["big_bones", 1, 1, 1],
      ["ancient_emblem", 1 / 30, 1, 1],
      ["tyrannical_ring", 1 / 128, 1, 1],
      ["treasonous_ring", 1 / 128, 1, 1],
      ["clue_elite", 0.02, 1, 1],
      ["pet:scorpias_offspring", 1 / 3e3, 1, 1],
    ],
  }),
  MON({
    id: "scorpix",
    name: "Scorpia",
    icon: "🦂",
    hue: 0,
    boss: !0,
    lvl: 225,
    hp: 200,
    atk: 210,
    def: 140,
    mh: 24,
    spd: 2.4,
    coins: [1e3, 8e3],
    area: "badlands",
    weak: "melee",
    drops: [
      ["big_bones", 1, 1, 1],
      ["ancient_totem", 1 / 40, 1, 1],
      ["ring_of_the_gods", 1 / 256, 1, 1],
      ["pet:scorpias_offspring", 5e-4, 1, 1],
    ],
  }),
  MON({
    id: "venomira",
    name: "Venenatis",
    icon: "🕷️",
    hue: 100,
    boss: !0,
    lvl: 464,
    hp: 420,
    atk: 320,
    def: 260,
    mh: 38,
    spd: 3,
    coins: [5e3, 25e3],
    area: "badlands",
    weak: "melee",
    minCombat: 95,
    drops: [
      ["dragon_bones", 1, 2, 2],
      ["treasonous_ring", 1 / 128, 1, 1],
      ["ancient_statuette", 1 / 60, 1, 1],
      ["voidwaker", 1 / 900, 1, 1],
      ["clue_elite", 1 / 40, 1, 1],
      ["pet:venomira_spiderling", 1 / 1500, 1, 1],
    ],
  }),
  MON({
    id: "ursa",
    name: "Callisto",
    icon: "🐻",
    hue: 20,
    boss: !0,
    lvl: 470,
    hp: 450,
    atk: 340,
    def: 240,
    mh: 42,
    spd: 3,
    coins: [5e3, 25e3],
    area: "badlands",
    weak: "ranged",
    minCombat: 95,
    drops: [
      ["dragon_bones", 1, 2, 2],
      ["tyrannical_ring", 1 / 128, 1, 1],
      ["ancient_statuette", 1 / 60, 1, 1],
      ["voidwaker", 1 / 900, 1, 1],
      ["clue_elite", 1 / 40, 1, 1],
      ["pet:ursa_cub", 1 / 1500, 1, 1],
    ],
  }),
  MON({
    id: "vethor",
    name: "Vet'ion",
    icon: "💀",
    hue: 260,
    boss: !0,
    lvl: 454,
    hp: 440,
    atk: 330,
    def: 280,
    mh: 40,
    spd: 3,
    coins: [5e3, 25e3],
    area: "badlands",
    weak: "melee",
    minCombat: 95,
    drops: [
      ["dragon_bones", 1, 2, 2],
      ["ring_of_the_gods", 1 / 128, 1, 1],
      ["ancient_relic", 1 / 600, 1, 1],
      ["voidwaker", 1 / 900, 1, 1],
      ["clue_elite", 1 / 40, 1, 1],
      ["pet:vethor_jr", 1 / 1500, 1, 1],
    ],
  }),
  (weaponVs = ((e) =>
    function (a) {
      const t = ITEMS[S.equip.weapon];
      return e(a) * (t?.badlands && "badlands" === a?.area ? t.badlands : 1);
    })(weaponVs)),
  (die = ((e) =>
    function () {
      const a = curMon(),
        t = "badlands" === a?.area;
      if ((e(), t)) {
        const e = Math.floor(Math.min(0.1 * S.coins, 5e7));
        S.coins -= e;
        const a = `☠️ A player-killer loots your corpse: you lose 🪙${fmt(e)} (10% of your coins).`;
        OFF ? OFFLOG.push(a) : toast(a, "warn", 6e3);
      }
    })(die)),
  gear(
    "scythe_of_pain",
    "Scythe of vitur",
    "weapon",
    [125, 145, 0],
    { attack: 80, strength: 90 },
    { kind: "scythe2", tint: "#c8c8d8", twoHanded: !0, spd: 1, multiHit: !0, value: 15e7 },
  ),
  gear("crimson_rapier", "Ghrazi rapier", "weapon", [94, 89, 0], { attack: 80 }, { kind: "sword", tint: "#c81a2a", spd: 0.9, value: 3e7 }),
  gear(
    "crimsonstaff_staff",
    "Sanguinesti staff",
    "weapon",
    [0, 0, 0],
    { magic: 82 },
    { kind: "staff", tint: "#c81a2a", wclass: "magic", cast: "swamp", matk: 25, mdmg: 15, sang: !0, spd: 1, value: 6e7 },
  ),
  gear(
    "arbiter_faceguard",
    "Justiciar faceguard",
    "head",
    [0, 0, 60],
    { defence: 75 },
    { kind: "full_helm", tint: "#e8d8a0", reduce: 0.02, value: 2e7 },
  ),
  gear(
    "arbiter_chestguard",
    "Justiciar chestguard",
    "body",
    [0, 0, 132],
    { defence: 75 },
    { kind: "platebody", tint: "#e8d8a0", reduce: 0.03, value: 2e7 },
  ),
  gear(
    "arbiter_legguards",
    "Justiciar legguards",
    "legs",
    [0, 0, 95],
    { defence: 75 },
    { kind: "platelegs", tint: "#e8d8a0", reduce: 0.02, value: 2e7 },
  ),
  (PETS.lil_zik = { name: "Lil' Zik", icon: "🕷️", st: "combat", chance: 0, desc: "+3% combat max hit (ToB pet)" }));
const RAID_TOB = [
  "bloodhall_matron",
  "bloodhall_rotbelly",
  "bloodhall_nylspider",
  "bloodhall_soulweaver",
  "bloodhall_blightwing",
  "bloodhall_vexra",
];
[
  ["bloodhall_matron", "The Maiden of Sugadinti", "🩸", 540, 500, 350, 200, 34, 3, "magic"],
  ["bloodhall_rotbelly", "Pestilent Bloat", "🧟", 420, 400, 300, 100, 30, 2.4, "melee"],
  ["bloodhall_nylspider", "Nylocas Vasilias", "🕷️", 800, 500, 340, 220, 32, 2.4, "ranged"],
  ["bloodhall_soulweaver", "Sotetseg", "🦂", 995, 600, 380, 250, 38, 3, "melee"],
  ["bloodhall_blightwing", "Xarpus", "🦗", 960, 550, 360, 250, 36, 3, "ranged"],
  ["bloodhall_vexra", "Verzik Vitur", "🕸️", 1520, 1400, 450, 250, 46, 3, "magic"],
].forEach(([e, a, t, n, o, i, r, s, c, l], d) =>
  MON({
    id: e,
    name: a,
    icon: t,
    lvl: n,
    hp: o,
    atk: i,
    def: r,
    mh: s,
    spd: c,
    weak: l,
    area: "raids",
    raid: "bloodhall",
    order: d,
    boss: "bloodhall_vexra" === e,
    minCombat: 110,
    drops: [],
  }),
);
const TOB_UNIQUES = [
    ["avernic_defender", 8],
    ["crimson_rapier", 2],
    ["crimsonstaff_staff", 2],
    ["arbiter_faceguard", 2],
    ["arbiter_chestguard", 2],
    ["arbiter_legguards", 2],
    ["scythe_of_pain", 1],
  ],
  TOB_COMMON = [
    ["coins", 3e4, 1e5],
    ["blood_glyphstone", 100, 400],
    ["death_glyphstone", 200, 600],
    ["volcanic_bar", 8, 20],
    ["dragon_bones", 8, 20],
    ["cut_bloodstone", 2, 5],
  ];
((raidKill = ((e) =>
  function (a) {
    if ("bloodhall" !== a.raid) return e(a);
    const t = (S.raids ||= {});
    if ("bloodhall_vexra" !== a.id) return ((S.combat.mon = RAID_TOB[a.order + 1]), void (UI.force = !0));
    ((t.bloodhall = (t.bloodhall || 0) + 1), track("raid", "bloodhall", 1));
    const n = [];
    if (rnd() < (1 / 9) * M.luck) {
      const e = pickWeighted(TOB_UNIQUES);
      (rareGet(e, 1, "drop"),
        logItem(e, 1),
        n.push("💜 " + ITEMS[e].name),
        (t.tobPurples = (t.tobPurples || 0) + 1),
        rnd() < 1 / 65 && givePet("lil_zik"));
    } else
      for (let e = 0; e < 2; e++) {
        const [e, a, t] = TOB_COMMON[randInt(0, TOB_COMMON.length - 1)];
        if ("coins" === e) {
          const e = randInt(a, t);
          (gainCoins(e), n.push("🪙" + fmt(e)));
        } else {
          const o = randInt(a, t);
          (add(e, o), n.push(`${o} × ${ITEMS[e].name}`));
        }
      }
    rnd() < 0.1 && (add("clue_elite", 1), n.push("Clue scroll (elite)"));
    const o = `🩸 Theatre of Blood complete (${t.bloodhall}): ${n.join(", ")}`;
    (OFF ? OFFLOG.push(o) : (toast(o, n[0]?.startsWith("💜") ? "pet" : "rare", 7e3), SFX.play(n[0]?.startsWith("💜") ? "pet" : "clue")),
      (S.combat.mon = RAID_TOB[0]),
      (UI.force = !0));
  })(raidKill)),
  (raidPanel = ((e) =>
    function () {
      const a = S.raids || {},
        t = curMon(),
        n = "bloodhall" === t.raid ? t.order : -1;
      return (
        e() +
        `<div class="panel"><h3>🩸 Theatre of Blood <small class="muted">· ${fmt(a.bloodhall || 0)} completions · ${fmt(a.tobPurples || 0)} purples</small></h3>\n    <div class="chips">${RAID_TOB.map((e, a) => `<span class="chip ${a < n ? "on" : ""}">${MONSTER_BY_ID[e].icon} ${MONSTER_BY_ID[e].name.replace(/^The /, "").split(" ")[0]}${a < n ? " ✔" : ""}</span>`).join("")}</div>\n    <p class="muted small">Six rooms ending with Verzik Vitur. 1/9 purple chance: Avernic defender hilt, Ghrazi rapier, Sanguinesti staff (heals you), Justiciar armour or the Scythe of vitur (hits up to 3 times). Requires combat level 110.</p>\n    <button class="btn big" data-act="bloodhall-start">${S.combat.fighting && "bloodhall" === t.raid ? "Raid in progress…" : "Enter the Theatre"}</button></div>`
      );
    })(raidPanel)),
  (playerAttack = ((e) =>
    function (a, t, n, o) {
      const i = S.combat,
        s = (i.mhp, ITEMS[S.equip.weapon]),
        c = e(a, t, n, o);
      if (
        (s?.sang && c > 0 && rnd() < 1 / 6 && (i.hp = Math.min(maxHp(), i.hp + Math.ceil(c / 2))),
        s?.multiHit && !o && i.mhp > 0 && i.fighting && curMon().hp >= 60)
      ) {
        let o = e(a, 0.5 * (t || 1), n, !0);
        return (i.mhp > 0 && curMon().hp >= 120 && (o += e(a, 0.25 * (t || 1), n, !0)), c + o);
      }
      return c;
    })(playerAttack)),
  gear(
    "voidborn_bludgeon",
    "Abyssal bludgeon",
    "weapon",
    [102, 141, 0],
    { attack: 70, strength: 70 },
    { kind: "maul", tint: "#5a3a5a", twoHanded: !0, spd: 1, value: 2e7 },
  ),
  gear(
    "smoke_battlestaff",
    "Smoke battlestaff",
    "weapon",
    [0, 0, 0],
    { magic: 75 },
    { kind: "staff", tint: "#9a9a9a", wclass: "magic", cast: "spell", matk: 20, mdmg: 10, spd: 1, value: 1e7 },
  ),
  gear("granite_ring", "Granite ring", "ring", [6, 6, 6], null, { kind: "ring", tint: "#8a8a8a", value: 15e5 }),
  gear(
    "granite_hammer",
    "Granite hammer",
    "weapon",
    [69, 74, 0],
    { attack: 50, strength: 50 },
    { kind: "maul", tint: "#8a8a8a", spd: 1, value: 6e6 },
  ),
  Object.assign(PETS, {
    voidborn_orphan: { name: "Abyssal orphan", icon: "👶", st: "combat", chance: 0, desc: "+3% combat max hit" },
    pet_smoke_devil: { name: "Pet smoke devil", icon: "💨", st: "combat", chance: 0, desc: "+3% combat max hit" },
    noon: { name: "Noon", icon: "🗿", st: "combat", chance: 0, desc: "+3% combat max hit" },
  }),
  MON({
    id: "grotesque_guardians",
    name: "Grotesque Guardians",
    icon: "🗿",
    hue: 0,
    boss: !0,
    sl: 75,
    lvl: 328,
    hp: 450,
    atk: 220,
    def: 180,
    mh: 30,
    spd: 3,
    coins: [3e3, 15e3],
    area: "bosshunter",
    weak: "ranged",
    drops: [
      ["granite_hammer", 1 / 300, 1, 1],
      ["granite_ring", 0.004, 1, 1],
      ["heavy_stone_hammer", 0.004, 1, 1],
      ["clue_elite", 1 / 60, 1, 1],
      ["pet:noon", 1 / 3e3, 1, 1],
    ],
  }),
  MON({
    id: "voidborn_sire",
    name: "Abyssal Sire",
    icon: "👁️",
    hue: 280,
    boss: !0,
    sl: 85,
    lvl: 350,
    hp: 400,
    atk: 200,
    def: 250,
    mh: 32,
    spd: 3,
    coins: [3e3, 15e3],
    area: "bosshunter",
    weak: "melee",
    drops: [
      ["voidborn_bludgeon", 0.005, 1, 1],
      ["voidborn_dagger", 0.005, 1, 1],
      ["voidborn_whip", 0.01, 1, 1],
      ["clue_elite", 1 / 60, 1, 1],
      ["pet:voidborn_orphan", 4e-4, 1, 1],
    ],
  }),
  MON({
    id: "thermy",
    name: "Thermonuclear smoke devil",
    icon: "💨",
    hue: 0,
    boss: !0,
    sl: 93,
    lvl: 301,
    hp: 240,
    atk: 180,
    def: 200,
    mh: 28,
    spd: 2.4,
    coins: [3e3, 15e3],
    area: "bosshunter",
    weak: "ranged",
    needs: "facemask",
    drops: [
      ["occult_necklace", 1 / 350, 1, 1],
      ["smoke_battlestaff", 0.002, 1, 1],
      ["dragon_chainbody", 5e-4, 1, 1],
      ["clue_elite", 1 / 60, 1, 1],
      ["pet:pet_smoke_devil", 1 / 3e3, 1, 1],
    ],
  }),
  SLAYER_SHOP.push(
    {
      id: "blocklist",
      name: "Block list",
      icon: "🚫",
      pts: 200,
      unlock: !0,
      desc: "Lets you block up to 6 monsters so masters never assign them (100 points per block).",
    },
    {
      id: "extend",
      name: "Longer tasks",
      icon: "⏳",
      pts: 250,
      unlock: !0,
      desc: "Tasks are 50% longer: more kills, more Slayer XP, same points.",
    },
  ),
  (taskPool = ((e) =>
    function (a) {
      const t = S.bosshunter.blocked || [],
        n = e(a),
        o = n.filter((e) => !t.includes(e.id));
      return o.length ? o : n;
    })(taskPool)),
  (assignTask = ((e) =>
    function (a, t) {
      S.bosshunter.total;
      const o = e(a, t),
        i = S.bosshunter;
      return (
        i.unlocks.extend &&
          i.left > 0 &&
          i.left === i.total &&
          !MONSTER_BY_ID[i.mon]?.boss &&
          (i.left = i.total = Math.round(1.5 * i.total)),
        o
      );
    })(assignTask)),
  (openSlayerShop = ((e) =>
    function () {
      e();
      const a = S.bosshunter;
      if (!a.unlocks.blocklist) return;
      const t = (a.blocked ||= []);
      $("#modal").insertAdjacentHTML(
        "beforeend",
        `<div class="panel"><h3>🚫 Block list ${t.length}/6</h3>${t.map((e) => `<span class="chip">${MONSTER_BY_ID[e]?.icon || ""} ${MONSTER_BY_ID[e]?.name || e} <button class="btn small" data-act="slunblock" data-id="${e}">✕</button></span>`).join(" ") || '<p class="muted small">Nothing blocked.</p>'}\n    ${a.left > 0 && t.length < 6 ? `<button class="btn" data-act="slblock">Block current task (${MONSTER_BY_ID[a.mon].name}) · 100 pts</button>` : ""}</div>`,
      );
    })(openSlayerShop)),
  (openItem = ((e) =>
    function (a, t = 1) {
      const n = IMPS.find(([e]) => a === e + "_nestling_jar"),
        o = CRATES[a];
      if (!n && !o) return e(a, t);
      if ((t = Math.min(t, have(a))) <= 0) return;
      remove(a, t);
      const i = n ? IMP_LOOT[n[0]] : o.loot;
      for (let e = 0; e < t; e++) {
        for (let e = 0; e < (n ? 1 : 2); e++) {
          const [e, a, t, n] = i[randInt(0, i.length - 1)];
          (n && rnd() >= n) || ("coins" === e ? gainCoins(randInt(a, t)) : ITEMS[e] && t > 0 && add(e, randInt(a, t)));
        }
        if (o) {
          if (rnd() < ("number" == typeof OUTFIT_RATE ? OUTFIT_RATE : 1 / 40) * M.luck) {
            const e = o.also && rnd() < 0.4 ? o.also : o.outfit;
            if ("function" == typeof rollOutfitPiece) rollOutfitPiece(e);
            else {
              const a = `${e}_${OUTFIT_PIECES[randInt(0, 3)][0]}`;
              (add(a, 1), logItem(a, 1));
            }
          }
          (o.pet && rnd() < (1 / 1500) * M.luck && givePet(o.pet), "magmatitan_cache" === a && rnd() < 1 / 400 && add("shadowgem", 1));
        }
      }
    })(openItem)),
  (function () {
    const addS = (e, a) => {
        (SOURCES[e] ||= []).push(a);
      },
      page = (e, a, t, n, o) => CLOG.push({ id: e, name: a, icon: t, cat: n, items: o });
    (page("bloodhall", "Theatre of Blood", "🩸", "Raids", [...TOB_UNIQUES.map((e) => e[0]), "pet:lil_zik"]),
      page("badlands", "Wilderness", "☠️", "Wilderness", [
        "craws_bow",
        "viggoras_chainmace",
        "thammarons_sceptre",
        "ancient_emblem",
        "ancient_totem",
        "ancient_statuette",
        "ancient_relic",
        "tyrannical_ring",
        "treasonous_ring",
        "ring_of_the_gods",
        "voidwaker",
        "pet:ursa_cub",
        "pet:venomira_spiderling",
        "pet:vethor_jr",
        "pet:scorpias_offspring",
      ]),
      page("skillboss", "Skilling bosses", "❄️", "Skilling", [
        ...Object.keys(OUTFITS).flatMap((e) => OUTFIT_PIECES.map(([a]) => `${e}_${a}`)),
        "pet:phoenix",
        "pet:tiny_tempor",
        "pet:smolcano",
      ]),
      page("slayerboss", "Slayer bosses", "👁️", "Slayer", [
        "voidborn_bludgeon",
        "smoke_battlestaff",
        "granite_hammer",
        "granite_ring",
        "pet:voidborn_orphan",
        "pet:pet_smoke_devil",
        "pet:noon",
      ]),
      page("hunter", "Hunter", "🦊", "Skilling", ["moonlight_moth", "black_fuzzling", "pet:baby_chin", "pet:rift_guardian", "pet:beaver2"]),
      CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)),
      Object.keys(OUTFITS).forEach((e) =>
        OUTFIT_PIECES.forEach(([a]) =>
          addS(
            `${e}_${a}`,
            {
              prospector: "Zalcano caches",
              lumberjack: "Wintertodt supply crates",
              angler: "Tempoross reward pools",
              pyromancer: "Wintertodt supply crates",
              carpenter: "Mahogany Homes crates",
            }[e] + " · +2.5% XP each (just own it)",
          ),
        ),
      ),
      TOB_UNIQUES.forEach(([e]) => addS(e, "Theatre of Blood (raid purple)")),
      addS("spirit_essence", "Mining → Essence mine, General store"),
      addS("revenant_ether", "Revenants (Wilderness)"),
      IMPS.forEach(([e]) => addS(e + "_nestling_jar", "Hunter: catch implings · open for loot")),
      PLANKS.forEach(([e, a, t]) => addS(e, `Construction → Sawmill (from ${ITEMS[t]?.name.toLowerCase() || t})`)),
      ach("rc_50", "Rune Mysteries", "Reach Runecrafting 50", "🌀", (e) => e.LV.spellcraft >= 50, 10),
      ach("con_50", "Handyman", "Reach Construction 50", "🔨", (e) => e.LV.construction >= 50, 10),
      ach("hunt_50", "Big Game", "Reach Hunter 50", "🦊", (e) => e.LV.hunter >= 50, 10),
      ach("bloodhall_1", "Bloodied", "Complete the Theatre of Blood", "🩸", (e) => (e.S.raids?.bloodhall || 0) >= 1, 25),
      ach(
        "wild_boss",
        "Wilderness Warlord",
        "Kill Callisto, Venenatis and Vet'ion",
        "☠️",
        (e) => ["ursa", "venomira", "vethor"].every((a) => e.S.kills[a]),
        25,
      ),
      ach(
        "outfit_full",
        "Dressed for Work",
        "Own a full skilling outfit",
        "👷",
        () => Object.keys(OUTFITS).some((e) => 4 === outfitCount(e)),
        15,
      ));
  })());
for (const e of MONSTERS) MONSTER_BY_ID[e.id] = e;
(Object.assign(UPGRADE_BY_ID, Object.fromEntries(UPGRADES.map((e) => [e.id, e]))),
  Object.keys(ITEMS).forEach((e) => {
    e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
  }));
for (const e of Object.keys(ITEMS))
  ITEMS[e].hidden || ITEMS[e].untradeable || GE_SET.has(e) || !(ITEMS[e].value >= 1) || ITEMS[e].open || (GE_ITEMS.push(e), GE_SET.add(e));
document.addEventListener(
  "click",
  (e) => {
    if (e.target.closest("[data-nav]")) return;
    const a = e.target.closest("[data-act]");
    if (!a) return;
    const t = a.dataset,
      n = S.bosshunter;
    let o = !0;
    switch (t.act) {
      case "bloodhall-start": {
        const e = curMon();
        if (S.combat.fighting && "bloodhall" === e.raid) break;
        (S.combat.fighting && retreat(), (S.combat.mon = RAID_TOB[0]), startFight());
        break;
      }
      case "slblock":
        if (n.points < 100) {
          toast("You need 100 Slayer points.", "warn");
          break;
        }
        ((n.blocked ||= []).push(n.mon),
          (n.points -= 100),
          (n.left = 0),
          (n.mon = null),
          closeModal(),
          toast("🚫 Task blocked. Masters will never assign it again.", "rare"));
        break;
      case "slunblock":
        ((n.blocked = (n.blocked || []).filter((e) => e !== t.id)), closeModal(), openSlayerShop());
        break;
      default:
        o = !1;
    }
    o && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
  },
  !0,
);
//# sourceURL=ext7.js
