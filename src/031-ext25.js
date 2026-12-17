"use strict";
const rr = (e) => Math.floor(e) + (rnd() < e % 1 ? 1 : 0);
function farmhandTick() {
  fhN() &&
    S.plots.forEach((e, t) => {
      if (!plotReady(e)) return;
      const n = e.c;
      if ((harvest(t), !have(n + "_seed"))) {
        const e = SHOP.seeds.find((e) => e.id === n + "_seed");
        if (e && S.coins >= 10 * e.price) {
          const t = 5;
          ((S.coins -= e.price * t), add(n + "_seed", t));
        }
      }
      plant(t, n, !0);
    });
}
let fhT = 0;
((tickCore = ((e) =>
  function (t) {
    (e(t), (fhT += t), fhT >= 5 && ((fhT = 0), farmhandTick()));
  })(tickCore)),
  (harvest = ((e) =>
    function (t) {
      const n = S.plots[t];
      if (!plotReady(n)) return 0;
      const o = CROP_BY_ID[n.c],
        a = S.xp.farming,
        s = e(t);
      if (!s) return s;
      const i = fhN();
      if (!i) return s;
      const r = rr(0.1 * s * i);
      r && add(o.cropItem || o.id, r);
      const c = S.xp.farming - a;
      return (c > 0 && (S.xp.farming = Math.min(1e300, S.xp.farming + (0.1 * c * i) / (1 + 0.1 * i))), s + r);
    })(harvest)),
  (viewFarming = ((e) =>
    function () {
      return e().replace(
        /\+(\d+)% crops & Farming XP · crops grow/,
        (e, t) => `+${20 * fhN()}% crops & Farming XP · they harvest & replant for you · crops grow`,
      );
    })(viewFarming)));
const TIER_NAMES = {
  ascended: ["Dawnstag", "Dawn noble", "Sunrise steps"],
  exalted: ["Skywyrm", "Sky baron", "Cloud spires"],
  divine: ["Halo lynx", "Temple high priest", "Seraph bridges"],
  eternal: ["Everfox", "Eternal archon", "Timeless stair"],
  godforged: ["Emberhound", "Forge lord", "Molten causeway"],
  starmetal: ["Starmoth", "Astral regent", "Comet trail"],
  voidsteel: ["Voidstalker", "Void sovereign", "Rift walk"],
  primordial: ["Firstbeast", "Primordial king", "Path of creation"],
};
(ATIERS.forEach((e, t) => {
  const n = TIER_NAMES[e.id];
  if (!n) return;
  const o = Math.pow(1.35, t),
    a = e.lvl;
  (item(e.id + "_pelt", n[0] + " pelt", Math.round(e.bv / 5), { cat: "drop", kind: "hide", tint: e.tint }),
    A7({
      id: "h_" + e.id + "_beast",
      st: "hunt",
      name: n[0],
      lvl: a,
      xp: Math.round(700 * o),
      hp: effort(700 * o, 12 + t),
      out: { [e.id + "_pelt"]: 1 },
      icon: e.id + "_pelt",
    }));
  const s = {
    id: e.id + "_mark",
    name: "Pickpocket " + n[1].toLowerCase(),
    lvl: a,
    xp: Math.round(1600 * o),
    hp: 18 + t,
    coins: [Math.round(e.bv / 4), Math.round(e.bv / 2)],
    icon: "🎩",
    loot: [
      [e.id + "_herb_seed", 0.05, 1, 1],
      [e.id + "_pelt", 0.1, 1, 2],
    ].filter(([e]) => ITEMS[e]),
  };
  ("undefined" != typeof THIEVING && THIEVING.push(s),
    A7({ id: "t_" + s.id, st: "thieve", name: s.name, lvl: a, xp: s.xp, hp: s.hp, out: {}, thieve: s, icon: "__" + s.id }));
  const i = { id: e.id + "_course", name: n[2], lvl: a, xp: Math.round(4500 * o), hp: 50 + 2 * t, mark: 0.5 };
  if (
    ("undefined" != typeof COURSES && COURSES.push(i),
    A7({ id: "ag_" + i.id, st: "rooftop_course", name: i.name, lvl: a, xp: i.xp, hp: i.hp, out: {}, rooftop_course: i, icon: "__ag" }),
    STATIONS.workbench &&
      (item(e.id + "_statue", e.name + " statue", Math.round(3 * e.bv), { cat: "craft", kind: "statue", tint: e.tint }),
      A7({
        id: "b_" + e.id + "_statue",
        st: "workbench",
        name: e.name + " statue",
        lvl: a,
        xp: Math.round(2800 * o),
        hp: 12 + t,
        inp: { elder_plank: 10 * (t + 1), [e.id + "_bar"]: 2 },
        out: { [e.id + "_statue"]: 1 },
        icon: e.id + "_statue",
      })),
    a >= 200 && "object" == typeof VOY)
  ) {
    const n = "sl_" + e.id;
    (A7({
      id: n,
      st: "harbour",
      name: `Voyage to the ${e.name.toLowerCase()} isles`,
      lvl: a,
      xp: Math.round(2e3 * o),
      hp: 60,
      out: { [e.id + "_ore"]: 1 },
      icon: e.id + "_ore",
    }),
      (VOY[n] = [
        120 + 15 * t,
        Object.fromEntries(
          [
            ["elder_plank", 20 + 5 * t],
            [e.id + "_fish", 20],
          ].filter(([e]) => ITEMS[e]),
        ),
        25,
      ]));
  }
  [e.id + "_pelt", e.id + "_statue"].forEach((e) => {
    ITEMS[e] && (SOURCES[e] ||= []).push(e.endsWith("pelt") ? `Hunter ${a}: ${n[0]}` : `Construction ${a}: workbench`);
  });
}),
  [
    [280, "Rift Lance", 100, "riftlance", { spirit_essence: 12, divine_logs: 1 }, 5, "#8ad8ff"],
    [350, "Starcall", 135, "starcall", { spirit_essence: 14, godforged_logs: 1 }, 5, "#ffe08a"],
    [420, "Void Storm", 180, "voidstorm", { spirit_essence: 16, starmetal_logs: 1 }, 5, "#7a4aff"],
    [500, "Genesis", 240, "genesis", { spirit_essence: 18, primordial_logs: 1 }, 5, "#ffffff"],
  ].forEach(([e, t, n, o, a, s, i]) => {
    if (SCROLLS.some((e) => e[3] === o)) return;
    (SCROLLS.push([e, t, n, o, a, s, i]), SPELLS.push([e, t, n]));
    const r = "scroll_" + o;
    (item(r, `Scroll of ${t}`, Math.round((e * e) / 20), { cat: "ammo", kind: "scroll", tint: i, scroll: t, spellLvl: e }),
      Object.keys(a).every((e) => ITEMS[e]) &&
        A7({
          id: "gl_" + o,
          st: "runealtar",
          name: `Scroll of ${t} ×${s}`,
          lvl: e,
          xp: 6 + 1.6 * e,
          hp: 2 + Math.floor(e / 25),
          inp: a,
          out: { [r]: s },
          icon: r,
        }),
      (SOURCES[r] ||= []).push(`Glyphcraft ${e}`));
  }));
const SET_SLOTS = ["head", "body", "legs", "shield"];
function wornSet() {
  const e = SET_SLOTS.map((e) => S.equip[e]);
  if (e.some((e) => !e)) return null;
  return METALS.find((t) => e.every((e) => e.startsWith(t.id + "_"))) || null;
}
((recalc4 = ((e) =>
  function () {
    if ((e(), !S?.asc)) return;
    const t = wornSet();
    if (((M.setBonus = null), !t)) return;
    const n = 1 + 0.04 * (t.tier || 1);
    ((M.dmg *= n), (M.capeDef = (M.capeDef || 1) * n), (M.cxp *= 1 + 0.02 * (t.tier || 1)), (M.setBonus = { name: t.name, k: n }));
  })(recalc4)),
  (viewCombat = ((e) =>
    function () {
      const t = e(),
        n = M.setBonus;
      if ("setup" !== (UI.ctab || "setup")) return t;
      const o = n
        ? `<div class="panel small set-note">🛡️ <b>${n.name} set</b>: +${Math.round(100 * (n.k - 1))}% damage & defence, +${Math.round(50 * (n.k - 1))}% combat XP</div>`
        : '<div class="panel small muted set-note">🛡️ Wear a full metal set (helm, body, legs, shield) for a set bonus</div>';
      return t.replace("<h3>Combat style</h3>", "<h3>Combat style</h3>" + o);
    })(viewCombat)),
  (VIEWS.combat = ((e) =>
    function () {
      return rebrand(e());
    })(viewCombat)),
  (viewStats2 = ((e) =>
    function () {
      const t = [
        ["🔆 Sigils", `×${fmt(sigilPow("prod"))} production · ×${fmt(sigilPow("xp"))} XP`],
        ["✴️ Transcendence", `×${fmt(Math.pow(TPOW.prod, tcount()))} production (${tcount()} × ${TPOW.prod})`],
        ["☀️ Apotheosis", `×${fmt(Math.pow(APOW.prod, apoCount()) * Math.pow(2, apoPerk("omni")))}`],
        ["👷 Worker efficiency", `${Math.round(100 * workerEff())}% · cap ${workerCap()} per station`],
        ["⛩️ Shrines", `${SHRINES.filter((e) => shrineLvl(e.id)).length}/${SHRINES.length} built`],
        ["🧑‍🌾 Farmhands", `${fhN()} (+${20 * fhN()}% crops)`],
        ["🛡️ Set bonus", M.setBonus ? `${M.setBonus.name} +${Math.round(100 * (M.setBonus.k - 1))}%` : "none"],
        ["📈 Level caps", `${MAX_LVL.attack} combat / ${MAX_LVL.mining} skilling`],
      ];
      return (
        e() +
        `<div class="panel small"><h3>⚡ Where your power comes from</h3><div class="stats">${t.map(([e, t]) => `<div>${e}</div><b>${t}</b>`).join("")}</div></div>`
      );
    })(viewStats2)),
  (VIEWS.stats = ((e) =>
    function () {
      return rebrand(e());
    })(viewStats2)));
const AUTO_MIN = [0, 1.5, 2, 3];
function boot25() {
  (boot24(), recalc(), (UI.force = !0), render());
}
((automationTick = ((e) =>
  function () {
    const t = (S.auto ||= {}),
      n = AUTO_MIN[t.minIdx || 0],
      o = S.engine?.lastGain || 0;
    if (n && o && !1 !== t.asc && sigilGain() < o * n) {
      t.asc = !1;
      try {
        e();
      } finally {
        delete t.asc;
      }
    } else e();
  })(automationTick)),
  (viewAscension = ((e) =>
    function () {
      const t = e();
      if (!S.trans?.perks?.autoasc) return t;
      const n = S.auto?.minIdx || 0;
      return t.replace(
        '<div class="ctabs asc-tabs">',
        `<div class="panel small row-between"><small>🔁 Auto-ascend waits for: <b>${n ? `×${AUTO_MIN[n]} the last run's sigils` : "any gain"}</b></small><button class="btn" data-act="auto-min">Change</button></div><div class="ctabs asc-tabs">`,
      );
    })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)),
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest('[data-act="auto-min"]')) return;
      e.stopImmediatePropagation();
      const n = (S.auto ||= {});
      ((n.minIdx = ((n.minIdx || 0) + 1) % AUTO_MIN.length), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ),
  (function () {
    for (const e of Object.values(ITEMS)) e.name = rebrand(e.name);
    Object.keys(ITEMS).forEach((e) => {
      e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
    });
    for (const e of Object.keys(ITEMS)) {
      const t = ITEMS[e];
      !t.hidden && !t.untradeable && t.value >= 1 && !GE_SET.has(e) && (GE_ITEMS.push(e), GE_SET.add(e));
    }
    ach("set_1", "Matching outfit", "Wear a full metal set", "🛡️", () => !!M.setBonus, 10);
  })());
//# sourceURL=ext25.js
