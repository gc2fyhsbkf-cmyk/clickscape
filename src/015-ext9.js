"use strict";
function geXModal(e, t, a) {
  const o = "sell" !== t,
    n = o ? geBuyPrice(e) : geSellPrice(e),
    s = o ? Math.floor(S.coins / n) : have(e),
    r = Math.max(1, Math.min(a || (o ? 100 : s), s || 1));
  openModal(
    `<div class="item-modal"><h2>${itemIcon(e)} ${o ? "Buy" : "Sell"} ${ITEMS[e].name}</h2>\n    <p class="small">🪙${fmt(n)} each · you have ${fmt(have(e))} · ${o ? `you can afford ${fmt(s)}` : ""}</p>\n    <input id="gex-q" type="number" min="1" inputmode="numeric" value="${r}" class="qty-in">\n    <div class="chips">${[10, 100, 500, 1e3, 5e3].map((e) => `<button class="chip" data-act="gex-set" data-n="${e}">${fmt(e)}</button>`).join("")}<button class="chip" data-act="gex-set" data-n="${s}">Max (${fmt(s)})</button></div>\n    <p>Total: <b class="y" id="gex-tot">🪙${fmt(n * r)}</b>${o ? ' <small class="muted">(big orders push the price up a little)</small>' : ""}</p>\n    <button class="btn big" data-act="gex-go" data-id="${e}" data-mode="${t}">${o ? "Buy" : "Sell"}</button></div>`,
  );
  const i = $("#gex-q");
  i?.addEventListener("input", () => {
    $("#gex-tot").textContent = "🪙" + fmt(n * Math.max(0, Math.floor(+i.value || 0)));
  });
}
((viewSig = ((e) =>
  function () {
    if ("academy" === UI.view) {
      const e = S.academy || {};
      return JSON.stringify({ t: e.t, g: e.grounds, on: e.on }) + ACAD_SKILLS.map((e) => LV[e]).join();
    }
    return e();
  })(viewSig)),
  (geRow = ((e) =>
    function (t, a) {
      return e(t, a).replace(
        /(<button class="btn small" data-act="ge-(?:buy|sell)" data-id="[^"]+" data-q="(?:10|\d+)"[^>]*>(?:10|All)<\/button>)/,
        `$1<button class="btn small" data-act="ge-x" data-id="${t}" data-mode="${a}">X</button>`,
      );
    })(geRow)),
  (geBuy = ((e) =>
    function (t, a) {
      const o = S.coins;
      if ((e(t, a), S.coins < o && a >= 50)) {
        const e = S.ge.f[t] ?? 1;
        S.ge.f[t] = Math.min(2.2, Math.round(e * (1 + Math.min(0.15, a / 4e3)) * 1e3) / 1e3);
      }
    })(geBuy)),
  (function () {
    const e = new Set();
    for (const t of MONSTERS) for (const [a, o] of t.drops) (o <= 0.02 || t.boss) && e.add(a);
    const t = new Set(Object.values(ACTIONS).flatMap((e) => Object.keys(e.out || {}))),
      a = new Set([
        "earmuffs",
        "nose_peg",
        "facemask",
        "rock_hammer",
        "mirror_shield",
        "leaf_bladed_sword",
        "crypt_gloves",
        "warrior_ring",
        "rage_ring",
        "spirit_shield",
        "helm_of_neitiznot",
        "dragon_boots",
        "crystal_harpoon",
        "volcanic_crossbow",
      ]),
      o = /^(adamant|rune|primal|void|dragon|infernal|crystal|third_age)_/;
    for (const n of Object.keys(SHOP))
      "capes" !== n && (SHOP[n] = SHOP[n].filter(({ id: s }) => !(a.has(s) || ("tools" === n && o.test(s)) || (e.has(s) && !t.has(s)))));
  })());
const ok = (e) => !!ITEMS[e],
  DROP_BANDS = [
    {
      max: 25,
      add: [
        ["feather", 1 / 4, 5, 15],
        ["cowhide", 0.1, 1, 2],
        ["air_glyphstone", 1 / 6, 5, 20],
        ["mind_glyphstone", 1 / 8, 3, 12],
        ["copper_ore", 1 / 12, 1, 3],
        ["potato_seed", 1 / 12, 1, 4],
        ["bronze_pickaxe", 1 / 300, 1, 1],
      ],
    },
    {
      max: 70,
      add: [
        ["feather", 1 / 6, 10, 30],
        ["cowhide", 1 / 8, 2, 4],
        ["iron_bar", 0.1, 1, 3],
        ["nature_glyphstone", 1 / 12, 3, 8],
        ["chaos_glyphstone", 0.1, 4, 12],
        ["sapphire", 0.04, 1, 1],
        ["emerald", 1 / 40, 1, 1],
        ["ghostsage_seed", 0.05, 1, 3],
        ["halowort_seed", 1 / 120, 1, 1],
        ["vial_of_water", 1 / 12, 2, 5],
        ["steel_pickaxe", 1 / 400, 1, 1],
        ["steel_hatchet", 1 / 400, 1, 1],
        ["steel_harpoon", 1 / 400, 1, 1],
        ["bluesteel_pickaxe", 1 / 900, 1, 1],
      ],
    },
    {
      max: 150,
      add: [
        ["steel_bar", 1 / 9, 2, 5],
        ["bluesteel_bar", 1 / 14, 1, 4],
        ["death_glyphstone", 0.1, 5, 15],
        ["law_glyphstone", 1 / 12, 3, 10],
        ["ruby", 0.04, 1, 1],
        ["diamond", 0.02, 1, 1],
        ["mapleleaf_logs", 0.1, 3, 8],
        ["green_dragonhide", 1 / 30, 1, 2],
        ["halowort_seed", 0.02, 1, 2],
        ["briarrose_seed", 1 / 120, 1, 1],
        ["leather", 1 / 8, 3, 8],
        ["bluesteel_harpoon", 1 / 400, 1, 1],
        ["ancientmetal_pickaxe", 0.002, 1, 1],
        ["ancientmetal_hatchet", 0.002, 1, 1],
        ["ancientmetal_harpoon", 0.002, 1, 1],
        ["ancientmetal_mattock", 1 / 700, 1, 1],
      ],
    },
    {
      max: 400,
      add: [
        ["ancientmetal_bar", 1 / 9, 2, 5],
        ["volcanic_bar", 0.04, 1, 3],
        ["blood_glyphstone", 0.1, 5, 20],
        ["soul_glyphstone", 0.05, 5, 15],
        ["magic_logs", 1 / 12, 2, 6],
        ["bloodstone", 1 / 150, 1, 1],
        ["kingsroot_seed", 1 / 80, 1, 1],
        ["black_dragonhide", 1 / 30, 1, 2],
        ["spirit_essence", 1 / 6, 20, 60],
        ["volcanic_pickaxe", 1 / 400, 1, 1],
        ["volcanic_hatchet", 1 / 400, 1, 1],
        ["volcanic_harpoon", 1 / 400, 1, 1],
        ["volcanic_mattock", 1 / 600, 1, 1],
        ["dragon_pickaxe", 1 / 3e3, 1, 1],
        ["dragon_hatchet", 1 / 3e3, 1, 1],
        ["dragon_harpoon", 1 / 3e3, 1, 1],
      ],
    },
    {
      max: 1e9,
      add: [
        ["volcanic_bar", 1 / 8, 2, 6],
        ["wrath_glyphstone", 0.1, 5, 20],
        ["soul_glyphstone", 0.1, 10, 30],
        ["shadowgem", 4e-4, 1, 1],
        ["cut_bloodstone", 1 / 60, 1, 1],
        ["dragon_pickaxe", 1 / 1500, 1, 1],
        ["dragon_hatchet", 1 / 1500, 1, 1],
        ["dragon_harpoon", 1 / 1500, 1, 1],
        ["dragon_mattock", 1 / 4e3, 1, 1],
      ],
    },
  ],
  RDT = [
    ["nature_glyphstone", 67, 67, 20],
    ["law_glyphstone", 45, 45, 15],
    ["death_glyphstone", 45, 45, 15],
    ["volcanic_bar", 3, 5, 10],
    ["bloodstone", 1, 1, 8],
    ["volcanic_kiteshield", 1, 1, 6],
    ["volcanic_platelegs", 1, 1, 6],
    ["cut_diamond", 2, 4, 10],
    ["coins", 3e3, 15e3, 10],
  ];
(!(function () {
  for (const e of MONSTERS) {
    if (e.raid || e.crypt || e.season || (0 === e.drops.length && "minigames" === e.area)) continue;
    const t = DROP_BANDS.find((t) => e.lvl < t.max),
      a = new Set(e.drops.map((e) => e[0])),
      o = e.boss ? 2 : 1;
    for (const [n, s, r, i] of t.add) ok(n) && !a.has(n) && e.drops.push([n, Math.min(1, s * o), r * o, i * o]);
    e.lvl >= 60 && (e.rdt = !0);
  }
})(),
  (killMonster = ((e) =>
    function (t) {
      if ((e(t), t.rdt && rnd() < (1 / 128) * M.luck)) {
        const [e, t, a] = pickWeighted(RDT.map((e) => [e, e[3]]));
        if ("coins" === e) gainCoins(randInt(t, a));
        else if (ok(e)) {
          const o = randInt(t, a);
          (add(e, o), logItem(e, o), OFF || toast(`🎲 Rare drop table: <b>${o > 1 ? o + " × " : ""}${ITEMS[e].name}</b>`, "rare"));
        }
      }
      autoSellNow();
    })(killMonster)),
  (openMonsterInfo = ((e) =>
    function (t) {
      e(t);
      const a = MONSTER_BY_ID[t];
      a?.rdt &&
        $("#modal .drops")?.insertAdjacentHTML(
          "beforeend",
          `<div class="drop rare"><span class="ar-icon"><span class="emo">🎲</span></span><span class="ar-main"><b>Rare drop table</b><small>Nature/law/death runes, rune bars, dragonstone, rune armour, diamonds</small></span><span class="rate rare">1/${Math.round(128 / M.luck)}</span></div>`,
        );
    })(openMonsterInfo)));
const TOOL_LADDER = {};
for (const e of Object.values(ITEMS))
  "tool" === e.cat &&
    e.mult &&
    ["pickaxe", "hatchet", "rod", "mattock"].includes(e.slot) &&
    !e.untradeable &&
    !/third_age|infernal|crystal|void|primal/.test(e.id) &&
    (TOOL_LADDER[e.slot] ||= []).push(e);
for (const e in TOOL_LADDER) TOOL_LADDER[e].sort((e, t) => e.mult - t.mult || e.value - t.value);
function autoSellNow() {
  const e = S.autosell;
  if (!e) return;
  let t = 0;
  for (const a in e) {
    if (!e[a] || S.locked[a]) continue;
    const o = have(a);
    o > 0 && ((t += saleTake(a, o, sellPrice(a))), remove(a, o));
  }
  t && gainCoins(t);
}
((doYield = ((e) =>
  function (t, a, o, n) {
    const s = e(t, a, o, n),
      r = STATIONS[t]?.tool;
    if (s > 0 && r && TOOL_LADDER[r]) {
      const e = ITEMS[S.equip[r]],
        o =
          (STATIONS[t].skill,
          TOOL_LADDER[r].find(
            (t) => t.mult > (e?.mult || 0) && !have(t.id) && (!t.req || Object.entries(t.req).every(([e, t]) => (LV[e] || 0) >= t - 10)),
          ));
      if (o && !o.id.startsWith("dragon")) {
        const e = ("number" == typeof TOOL_FIND_RATE ? TOOL_FIND_RATE : 1 / 3e3) * M.luck;
        now() - (S.lifetime.toolFindT || 0) > ("number" == typeof TOOL_FIND_CD ? TOOL_FIND_CD : 0) &&
          rollCount(s, e) > 0 &&
          ("function" == typeof toolFound ? toolFound(t, o) : (add(o.id, 1), logItem(o.id, 1)));
      }
    }
    return s;
  })(doYield)),
  (openItemModal = ((e) =>
    function (t, a) {
      e(t, a);
      const o = $("#modal .item-modal") || $("#modal");
      if (!o || a) return;
      const n = !!S.autosell?.[t],
        s = GE_SET.has(t);
      o.insertAdjacentHTML(
        "beforeend",
        `<div class="row-btns">${s ? `<button class="btn" data-act="ge-x" data-id="${t}" data-mode="buy">🛒 Buy on GE</button>` : ""}\n    ${ITEMS[t].untradeable || (void 0 === ITEMS[t].slot && "misc" === ITEMS[t].cat) ? "" : `<button class="btn ${n ? "danger" : ""}" data-act="autosell" data-id="${t}">${n ? "🗑️ Auto-sell: ON" : "🗑️ Auto-sell drops"}</button>`}</div>\n    ${n ? '<p class="muted small">This item is sold automatically whenever a monster drops it.</p>' : ""}`,
      );
    })(openItemModal)));
const MILESTONES = [25, 50, 75, 99, 120],
  msCount = (e) => MILESTONES.filter((t) => LV[e] >= t).length;
((recalc4 = ((e) =>
  function () {
    if ((e(), S.asc))
      for (const e of STATION_ORDER) {
        const t = 1 + 0.04 * msCount(STATIONS[e].skill);
        ((M.rate[e] *= t), (M.tap[e] *= t));
      }
  })(recalc4)),
  (skillHead = ((e) =>
    function (t) {
      const a = e(t);
      if (COMBAT_SKILLS.includes(t) || "prayer" === t) return a;
      const o = msCount(t),
        n = MILESTONES.find((e) => LV[t] < e);
      return (
        a +
        `<div class="milestones">${MILESTONES.map((e) => `<span class="${LV[t] >= e ? "on" : ""}">${e}</span>`).join("")}<small>${o ? `+${4 * o}% speed` : "Milestones"}${n ? ` · next at ${n}` : " · all done!"}</small></div>`
      );
    })(skillHead)),
  (viewSkill = ((e) =>
    function () {
      const t = e(),
        a = UI.curStation,
        o = a && ACTIONS[S.target[a]];
      if (!o?.inp) return t;
      const n = Object.entries(o.inp).filter(([e, t]) => have(e) < 20 * t && GE_SET.has(e));
      if (!n.length) return t;
      const s = `<div class="panel buybar"><small>Running low:</small> ${n.map(([e]) => `<button class="chip" data-act="ge-x" data-id="${e}" data-mode="buy">${itemIcon(e)} ${ITEMS[e].name} (${fmt(have(e))}) · 🛒</button>`).join("")}</div>`,
        r = t.indexOf('<div class="list">');
      return r > 0 ? t.slice(0, r) + s + t.slice(r) : t + s;
    })(viewSkill)),
  (VIEWS.skill = viewSkill));
for (const e of Object.values(ACTIONS))
  for (const t of ["out", "inp"])
    if (e[t]) for (const a in e[t]) ITEMS[a] || (console.warn("missing item in action", e.id, a), delete e[t][a]);
(!(function () {
  const e = [
      "attack",
      "health",
      "mining",
      "strength",
      "rooftop",
      "smithing",
      "defence",
      "brewing",
      "fishing",
      "ranged",
      "thieving",
      "cooking",
      "prayer",
      "crafting",
      "darkmagic",
      "magic",
      "fletching",
      "woodcutting",
      "spellcraft",
      "bosshunter",
      "farming",
      "construction",
      "hunter",
      "archaeology",
    ],
    t = SKILL_ORDER.filter((t) => !e.includes(t));
  SKILL_ORDER.splice(0, SKILL_ORDER.length, ...e.filter((e) => SKILLS[e]), ...t);
})(),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const a = t.dataset;
      let o = !0,
        n = !0;
      switch (a.act) {
        case "ge-x":
          (geXModal(a.id, a.mode), (n = !1));
          break;
        case "gex-set": {
          const e = $("#gex-q");
          (e && ((e.value = Math.max(1, +a.n)), e.dispatchEvent(new Event("input"))), (n = !1));
          break;
        }
        case "gex-go": {
          const e = Math.floor(+$("#gex-q")?.value || 0);
          (e > 0 && ("sell" === a.mode ? geSell(a.id, e) : geBuy(a.id, e)), closeModal());
          break;
        }
        case "autosell":
          (((S.autosell ||= {})[a.id] = !S.autosell[a.id]), S.autosell[a.id] || delete S.autosell[a.id], openItemModal(a.id), (n = !1));
          break;
        default:
          o = !1;
      }
      o && (e.stopImmediatePropagation(), n && ((UI.force = !0), render(), liveUpdate()));
    },
    !0,
  ));
const LIVESTOCK = [
  {
    id: "chicken_coop",
    seedName: "Chicks",
    out: "feather",
    name: "Chicken coop",
    emoji: "🐔",
    lvl: 1,
    time: 300,
    pxp: 8,
    hxp: 0.6,
    y: [40, 80],
    seed: 40,
    extra: [["raw_chicken", 2, 5]],
  },
  {
    id: "cow_pen",
    seedName: "Calf",
    out: "cowhide",
    name: "Cow pen",
    emoji: "🐄",
    lvl: 8,
    time: 900,
    pxp: 14,
    hxp: 9,
    y: [4, 8],
    seed: 150,
    extra: [
      ["raw_beef", 2, 4],
      ["bones", 1, 2],
    ],
  },
  {
    id: "newt_pond",
    seedName: "Newt spawn",
    out: "eye_of_newt",
    name: "Newt pond",
    emoji: "🦎",
    lvl: 14,
    time: 900,
    pxp: 16,
    hxp: 6,
    y: [6, 12],
    seed: 120,
  },
  {
    id: "silkworm_farm",
    seedName: "Silkworms",
    out: "silk",
    name: "Silkworm farm",
    emoji: "🐛",
    lvl: 22,
    time: 1200,
    pxp: 24,
    hxp: 15,
    y: [3, 7],
    seed: 400,
  },
  {
    id: "vineyard",
    seedName: "Zamorak grape vine",
    out: "wine_of_mortis",
    name: "Zamorak vineyard",
    emoji: "🍇",
    lvl: 36,
    time: 1800,
    pxp: 40,
    hxp: 30,
    y: [2, 5],
    seed: 1500,
  },
  {
    id: "nest_boxes",
    seedName: "Nest boxes",
    out: "bird_nest",
    name: "Bird nest boxes",
    emoji: "🪺",
    lvl: 42,
    time: 2400,
    pxp: 50,
    hxp: 40,
    y: [2, 4],
    seed: 2500,
    extra: [["crushed_nest", 1, 3]],
  },
  {
    id: "green_roost",
    seedName: "Green dragon egg",
    out: "green_dragonhide",
    name: "Green dragon roost",
    emoji: "🐲",
    lvl: 58,
    time: 3600,
    pxp: 90,
    hxp: 70,
    y: [2, 4],
    seed: 6e3,
    extra: [
      ["dragon_bones", 1, 2],
      ["dragon_scale_dust", 1, 2],
    ],
  },
  {
    id: "blue_roost",
    seedName: "Blue dragon egg",
    out: "blue_dragonhide",
    name: "Blue dragon roost",
    emoji: "🐉",
    lvl: 68,
    time: 4200,
    pxp: 120,
    hxp: 95,
    y: [2, 4],
    seed: 1e4,
    extra: [["dragon_bones", 1, 2]],
  },
  {
    id: "red_roost",
    seedName: "Red dragon egg",
    out: "red_dragonhide",
    name: "Red dragon roost",
    emoji: "🐉",
    lvl: 78,
    time: 4800,
    pxp: 160,
    hxp: 125,
    y: [2, 4],
    seed: 16e3,
    extra: [["dragon_bones", 1, 3]],
  },
  {
    id: "black_roost",
    seedName: "Black dragon egg",
    out: "black_dragonhide",
    name: "Black dragon roost",
    emoji: "🐉",
    lvl: 88,
    time: 5400,
    pxp: 210,
    hxp: 165,
    y: [2, 4],
    seed: 25e3,
    extra: [["dragon_bones", 2, 3]],
  },
];
(LIVESTOCK.forEach((e) => {
  if (!ITEMS[e.out]) return;
  item(e.id + "_seed", e.seedName, Math.max(1, Math.round(e.seed / 3)), { cat: "farm", emoji: e.emoji });
  const t = { ...e, cropItem: e.out, livestock: !0 };
  (CROPS.push(t),
    (CROP_BY_ID[e.id] = t),
    SHOP.seeds.push({ id: e.id + "_seed", price: e.seed }),
    (ITEM_ORDER[e.id + "_seed"] = Object.keys(ITEM_ORDER).length),
    (SOURCES[e.out] ||= []).push(`Farming: ${e.name} (lvl ${e.lvl})`));
}),
  SHOP.seeds.sort((e, t) => e.price - t.price),
  (harvest = ((e) =>
    function (t) {
      const a = S.plots[t],
        o = a && CROP_BY_ID[a.c],
        n = e(t);
      if (n && o?.extra) for (const [e, t, a] of o.extra) ITEMS[e] && add(e, Math.max(1, Math.round(randInt(t, a) * M.yield)));
      return n;
    })(harvest)));
//# sourceURL=ext9.js
