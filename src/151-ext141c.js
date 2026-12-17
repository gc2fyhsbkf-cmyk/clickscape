"use strict";
const G_TIER = ["Basic", "Intermediate", "Adept", "Advanced", "Superior", "Supreme", "Ultimate"],
  G_EL = [
    ["fire", "Fire", "🔥", "#e8603a", "coal", 1, 0.95],
    ["frost", "Frost", "❄️", "#9ad8f4", "vial_of_water", 1, 0.95],
    ["storm", "Storm", "⚡", "#b06ae8", "feather", 2, 0.9],
    ["earth", "Earth", "🪨", "#9a7a4a", "limestone_block", 1, 1],
    ["light", "Light", "☀️", "#f4d870", "silver_bar", 1, 0.9],
    ["shadow", "Shadow", "🌑", "#6a4a8a", "ashes", 1, 0.95],
  ],
  G_TN = {
    fire: ["Spark", "Ember", "Flame", "Blaze", "Inferno", "Firestorm", "Starfire"],
    frost: ["Chill", "Frost", "Ice Shard", "Hailstorm", "Glacier", "Blizzard", "Absolute Zero"],
    storm: ["Static", "Jolt", "Lightning", "Thunderclap", "Tempest", "Stormcall", "Skybreaker"],
    earth: ["Pebble", "Stone", "Boulder", "Quake", "Landslide", "Tremor", "Worldsplitter"],
    light: ["Glimmer", "Gleam", "Radiance", "Sunbeam", "Halo", "Dawnburst", "Judgement"],
    shadow: ["Murk", "Shade", "Dusk", "Umbra", "Eclipse", "Nightfall", "Oblivion"],
  },
  G_UNL = [1, 8, 15, 22, 40, 55],
  SP_EL = {},
  G_MAX = [2, 8, 12, 16, 20, 24, 32],
  G_LV = [1, 15, 30, 45, 60, 75, 90],
  G_RETIRED = new Set();
function gRetire(t) {
  const e = ACTIONS[t];
  if (e) {
    ((e.retired = !0), (e._s = 99), (e._lock = !0), (e.lvl = LOCK), G_RETIRED.add(t));
    for (const e of VARS[t] || []) gRetire(e);
  }
}
function gPrune(t) {
  STATION_ACTIONS[t] = (STATION_ACTIONS[t] || []).filter((t) => !G_RETIRED.has(t.id));
  for (const t of Object.keys(VARS))
    if (G_RETIRED.has(t)) {
      for (const e of VARS[t]) delete VAR_OF[e];
      delete VARS[t];
    }
}
const gAct = (t) => {
    A7(t);
    const e = ACTIONS[t.id];
    return ((e._E = t.lvl), (e._L = t.lvl), (e._s = t._s), e);
  },
  G_MAP = {},
  G_BOWWOOD = [
    ["", "Bow"],
    ["oak_", "Spruce Bow"],
    ["willow_", "Pine Bow"],
    ["maple_", "Birch Bow"],
    ["mapleleaf_", "Maple Bow"],
    ["magic_", "Arcane Bow"],
  ];
for (const [t, e] of G_BOWWOOD) {
  const o = ITEMS[`${t}longbow`],
    r = `${t}shortbow`;
  if (!o) continue;
  ((o.name = e), (o.kind = "longbow"));
  const l = ACTIONS[`fl_${t}longbow`];
  (l &&
    ((l.name = e),
    ACTIONS[`fl_${r}`] &&
      ((l.lvl = Math.min(l.lvl, ACTIONS[`fl_${r}`].lvl)), (l._L = Math.min(l._L ?? l.lvl, ACTIONS[`fl_${r}`]._L ?? 99)))),
    ITEMS[r] && ((G_MAP[r] = `${t}longbow`), gRetire(`fl_${r}`)));
}
(ITEMS.eternal_shortbow &&
  ((ITEMS.eternal_shortbow.name = "Eternal Arcane Bow"),
  ACTIONS.fl_eternal_shortbow && (ACTIONS.fl_eternal_shortbow.name = "Eternal Arcane Bow")),
  gRetire("fl_volcanic_crossbow"),
  gPrune("fletch"));
{
  const t = SCROLLS.filter((t) => t[0] >= 150);
  for (const t of SCROLLS) t[0] < 150 && ((G_MAP[`scroll_${t[3]}`] = null), gRetire(`gl_${t[3]}`));
  ((SCROLLS.length = 0),
    (SPELLS.length = 0),
    G_EL.forEach(([t, e, o, r, l, a, n], s) => {
      const c = `gl_${t}_1`;
      for (let i = 1; i <= 7; i++) {
        const f = `${t}_${i}`,
          _ = `scroll_${f}`,
          S = G_TN[t][i - 1],
          d = Math.max(1, Math.round(G_MAX[i - 1] * n));
        ((SP_EL[S] = t),
          SCROLLS.push([G_LV[i - 1], S, d, f, { spirit_essence: i, [l]: a * i }, 10, r]),
          SPELLS.push([G_LV[i - 1], S, d]),
          item(_, `Scroll of ${S}`, Math.round(4 * Math.pow(2.3, i - 1)), {
            cat: "ammo",
            kind: "scroll",
            tint: r,
            scroll: S,
            spellLvl: G_LV[i - 1],
            el: t,
          }),
          gAct({
            id: `gl_${f}`,
            st: "runealtar",
            name: `${o} ${S} scrolls ×10`,
            lvl: G_UNL[s],
            xp: Math.round(8 * Math.pow(1.6, i - 1) * (1 + 0.1 * s) * 10) / 10,
            hp: 2 + i,
            inp: { spirit_essence: i, [l]: a * i },
            out: { [_]: 10 },
            icon: _,
            _s: i - 1,
          }),
          (SOURCES[_] = [`Glyphcraft: ${S} scrolls (${i > 1 ? "★" + (i - 1) : "from the start"})`]),
          i > 1 && ((VAR_OF[`gl_${f}`] = c), (VARS[c] ||= []).push(`gl_${f}`), (ACTIONS[`gl_${f}`].variantOf = c)));
      }
    }));
  for (const e of t) (SCROLLS.push(e), SPELLS.push([e[0], e[1], e[2]]));
  Object.assign(G_MAP, {
    scroll_gust: "scroll_storm_1",
    scroll_ember: "scroll_fire_2",
    scroll_firebolt: "scroll_fire_3",
    scroll_flameburst: "scroll_fire_4",
    scroll_infernowave: "scroll_fire_5",
    scroll_pyroclasm: "scroll_fire_6",
    scroll_starfall: "scroll_storm_7",
  });
  for (let i = 1; i <= 7; i++)
    Object.assign(G_MAP, {
      [`scroll_wind_${i}`]: `scroll_storm_${i}`,
      [`scroll_lightning_${i}`]: `scroll_storm_${i}`,
      [`scroll_water_${i}`]: `scroll_frost_${i}`,
    });
  for (const t of Object.keys(G_MAP)) null === G_MAP[t] && delete G_MAP[t];
  (ACTIONS.rc_riftguard && (ACTIONS.rc_riftguard.out = { scroll_fire_2: 3, scroll_storm_3: 1 }),
    (SHOP.supplies = (SHOP.supplies || []).filter(
      (t) => !/^scroll_/.test(t.id) || /^scroll_(fire|frost|storm|earth|light|shadow)_/.test(t.id),
    )),
    SHOP.supplies.push(
      { id: "scroll_fire_1", price: 20 },
      { id: "scroll_frost_1", price: 20 },
      { id: "scroll_storm_1", price: 20 },
      { id: "scroll_earth_1", price: 20 },
    ));
  try {
    KITS.forEach((t, e) => {
      for (const e of Object.keys(t.items)) G_MAP[e] && ((t.items[G_MAP[e]] = (t.items[G_MAP[e]] || 0) + t.items[e]), delete t.items[e]);
    });
  } catch (t) {}
}
const G_LOG = ["logs", "oak_logs", "willow_logs", "maple_logs", "mapleleaf_logs", "magic_logs", "elder_logs"],
  G_ST_M = [6, 10, 14, 18, 22, 26, 30],
  G_ST_D = [0, 2, 4, 6, 9, 12, 15];
for (let t = 1; t <= 7; t++) {
  const e = `gstaff_${t}`;
  (item(e, `${G_TIER[t - 1]} Staff`, Math.round(300 * Math.pow(2.6, t - 1)), {
    cat: "gear",
    slot: "weapon",
    atk: 0,
    str: 0,
    def: 0,
    kind: "staff",
    tint: ["#8a5a2b", "#a87a4a", "#3a8ac8", "#5ac86a", "#c84a4a", "#8a3ad8", "#e8c84a"][t - 1],
    wclass: "magic",
    cast: "spell",
    matk: G_ST_M[t - 1],
    mdmg: G_ST_D[t - 1],
    spd: 1.2,
    twoHanded: !0,
    req: { magic: G_LV[t - 1] },
  }),
    ITEMS[G_LOG[t - 1]] &&
      gAct({
        id: `gl_staff_${t}`,
        st: "runealtar",
        name: `${G_TIER[t - 1]} Staff`,
        lvl: 30,
        xp: Math.round(60 * Math.pow(1.7, t - 1)),
        hp: 6 + 2 * t,
        inp: { [G_LOG[t - 1]]: 2, spirit_essence: 10 * t },
        out: { [e]: 1 },
        icon: e,
        _s: t - 1,
      }),
    (SOURCES[e] = [`Glyphcraft: ${G_TIER[t - 1]} Staff (${t > 1 ? "★" + (t - 1) : "from the start"})`]));
}
{
  const t = "gl_staff_1";
  VARS[t] = [];
  for (let e = 2; e <= 7; e++) {
    const o = `gl_staff_${e}`;
    ACTIONS[o] && ((VAR_OF[o] = t), VARS[t].push(o), (ACTIONS[o].variantOf = t));
  }
  ACTIONS[t] && (ACTIONS[t].name = "Basic Staff");
}
(gRetire("cr_fire_battlestaff"), gRetire("cr_mystic_fire_staff"));
for (const t of [...(STATION_ACTIONS.craft || [])])
  if (/^cr_\w+_staff$/.test(t.id) && !G_RETIRED.has(t.id)) {
    ((t.st = "runealtar"), STATION_ACTIONS.runealtar.push(t), STATION_ACTIONS.craft.splice(STATION_ACTIONS.craft.indexOf(t), 1));
    for (const e of VARS[t.id] || []) {
      const t = ACTIONS[e];
      if (t) {
        t.st = "runealtar";
        const e = STATION_ACTIONS.craft.indexOf(t);
        (e >= 0 && STATION_ACTIONS.craft.splice(e, 1), STATION_ACTIONS.runealtar.push(t));
      }
    }
  }
(gPrune("craft"), gPrune("runealtar"));
const scrollEl = (t) => SP_EL[t] || (G_EL.find(([, e]) => t.endsWith(" " + e)) || [])[0] || null;
((spellFor = function () {
  const t = S.magicEl || "best",
    e = SPELLS.filter((t) => LV.magic >= t[0]),
    o = e.filter((t) => have(scrollId(t[1]))),
    r = "best" === t ? o : o.filter((e) => scrollEl(e[1]) === t);
  return (r.length ? r : o).sort((t, e) => e[2] - t[2])[0] || e[e.length - 1] || SPELLS[0];
}),
  (monsterAttack = ((t) =>
    function () {
      if (!((S.combat?.fxBlind || 0) > 0 && Math.random() < 0.2)) return t.apply(this, arguments);
      OFF || splat("p", 0);
    })(monsterAttack)),
  (playerAttack = ((t) =>
    function (e, o, r, l) {
      const n = standardMagic() && !l ? scrollEl(spellFor()[1]) : null,
        s = t.apply(this, arguments),
        c = S.combat;
      return (
        n &&
          s > 0 &&
          c.mhp > 0 &&
          ("frost" === n
            ? (c.fxSlow = 3)
            : "shadow" === n
              ? (c.fxBlind = 3)
              : "fire" === n
                ? ((c.burn = { n: 3, dmg: Math.max(1, Math.round(0.05 * s)) }), (c.burnT = 0))
                : ("storm" === n || "earth" === n || "light" === n) && spEffect(n, s, c)),
        s
      );
    })(playerAttack)),
  (combatTick = ((t) =>
    function (e) {
      const o = S.combat;
      if (o?.fighting && o.mhp > 0) {
        if (((o.fxSlow || 0) > 0 && ((o.mT += 0.25 * e), (o.fxSlow -= e)), (o.fxBlind || 0) > 0 && (o.fxBlind -= e), o.burn?.n > 0))
          for (o.burnT = (o.burnT || 0) + e; o.burnT >= 1 && o.burn.n > 0 && o.mhp > 0;) {
            ((o.burnT -= 1), o.burn.n--);
            const t = Math.min(o.mhp, o.burn.dmg);
            if (((o.mhp -= t), OFF || splat("m", t), o.mhp <= 0)) {
              killMonster(curMon());
              break;
            }
          }
      } else o && ((o.fxSlow = 0), (o.fxBlind = 0), (o.burn = null));
      return t.apply(this, arguments);
    })(combatTick)),
  (VIEWS.combat = ((t) =>
    function () {
      const e = t();
      if (!standardMagic() || "setup" !== (UI.ctab || "setup")) return e;
      const o = S.magicEl || "best",
        r = {
          fire: "burns",
          frost: "slows it",
          storm: "may strike twice",
          earth: "cracks its armour",
          light: "heals you",
          shadow: "it misses more",
        },
        l = [["best", "Auto", "✨"], ...G_EL.map(([t, e, o]) => [t, e, o])]
          .map(
            ([t, e, l]) =>
              `<button class="chip ${o === t ? "on" : ""}" data-act="mag-el" data-el="${t}">${l} ${e}${r[t] ? ` <small>${r[t]}</small>` : ""}</button>`,
          )
          .join("");
      return e.replace(/(<h3>Spell scrolls)/, `<h3>Element</h3><div class="chips">${l}</div>$1`);
    })(VIEWS.combat)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="mag-el"]');
      e && (t.stopImmediatePropagation(), (S.magicEl = e.dataset.el), (UI.force = !0), render());
    },
    !0,
  ),
  (viewSig = ((t) =>
    function () {
      return "combat" === UI.view ? t() + "|el" + (S.magicEl || "") : t();
    })(viewSig)));
for (let t = 1; t <= 7; t++) {
  const e = ACTIONS[`h_pot_focus_${t}`];
  if (e) {
    for (const t of Object.keys(e.inp)) /^scroll_/.test(t) && delete e.inp[t];
    e.inp[`scroll_frost_${t}`] = 2;
  }
}
const gLoot = (t) => (Array.isArray(t) ? t.map((t) => (Array.isArray(t) && G_MAP[t[0]] ? [G_MAP[t[0]], ...t.slice(1)] : t)) : t);
try {
  for (const t of MONSTERS) (t.drops && (t.drops = gLoot(t.drops)), t.loot && (t.loot = gLoot(t.loot)));
} catch (t) {}
try {
  for (const t of Object.values(ACTIONS)) {
    t.thieve?.loot && (t.thieve.loot = gLoot(t.thieve.loot));
    for (const e of ["out", "inp"])
      if (t[e])
        for (const o of Object.keys(t[e])) G_MAP[o] && !t.retired && ((t[e][G_MAP[o]] = (t[e][G_MAP[o]] || 0) + t[e][o]), delete t[e][o]);
  }
} catch (t) {}
try {
  for (const t in IMP_LOOT) IMP_LOOT[t] = gLoot(IMP_LOOT[t]);
  for (const t in CRATES) CRATES[t].loot && (CRATES[t].loot = gLoot(CRATES[t].loot));
} catch (t) {}
try {
  for (const t of [DROP_BANDS, TOA_COMMON, TOB_COMMON])
    Array.isArray(t) &&
      t.forEach((e, o) => {
        Array.isArray(e) && (t[o] = gLoot([e])[0]);
      });
} catch (t) {}
const LTABS = {
  fletch: [
    ["Shafts", (t) => /shafts/.test(t.id)],
    ["Arrows", (t) => /_arrow$/.test(t.id)],
    ["Bows", (t) => /bow/.test(t.id)],
  ],
  craft: [
    ["Leather & hides", (t) => /leather|dhide|coif|bowstring|boots/.test(t.id)],
    ["Gems & jewellery", (t) => /cut_|amulet|ring|necklace|bracelet|zenyte/.test(t.id)],
    ["Cloth & robes", (t) => /mystic|robe|silk|hat/.test(t.id)],
  ],
  runealtar: [
    ["Scrolls", (t) => /^gl_(wind|water|fire|lightning)|^gl_|^rc_/.test(t.id) && !/staff/.test(t.id)],
    ["Staffs", (t) => /staff/.test(t.id)],
  ],
};
((VIEWS.skill = ((t) =>
  function () {
    const e = t(),
      o = UI.curStation,
      r = LTABS[o];
    if (!r || e.indexOf("act-row") < 0) return e;
    const l = (UI.ltab ||= {})[o] ?? "All",
      a = document.createElement("template");
    a.innerHTML = e;
    const n = [...a.content.querySelectorAll(".act-row")];
    if (!n.length) return e;
    const s = r.find(([t]) => t === l),
      c = n[0].parentElement;
    if (s)
      for (const t of n) {
        const e = ACTIONS[t.dataset.id];
        e && !s[1](ACTIONS[VAR_OF[e.id] || e.id] || e) && t.remove();
      }
    const i = `<div class="chips ltabs">${["All", ...r.map(([t]) => t)].map((t) => `<button class="chip ${t === l ? "on" : ""}" data-act="ltab" data-st="${o}" data-tab="${t}">${t}</button>`).join("")}</div>`;
    return (c?.insertAdjacentHTML("beforebegin", i), a.innerHTML);
  })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="ltab"]');
      e && (t.stopImmediatePropagation(), ((UI.ltab ||= {})[e.dataset.st] = e.dataset.tab), (UI.force = !0), render());
    },
    !0,
  ),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view ? t() + "|lt" + (UI.ltab?.[UI.curStation] || "") : t();
    })(viewSig)));
{
  const t = document.createElement("style");
  ((t.textContent = ".ltabs{margin:6px 0 8px}"), document.head.appendChild(t));
}
function gMigrate() {
  if (!S?.bank || S.lifetime.gear3) return;
  S.lifetime.gear3 = 1;
  const t = {};
  for (const [e, o] of Object.entries(G_MAP)) {
    const r = S.bank[e] || 0;
    r > 0 && (delete S.bank[e], add(o, r), (t[o] = (t[o] || 0) + r), S.locked?.[e] && ((S.locked[o] = S.locked[e]), delete S.locked[e]));
  }
  for (const [t, e] of Object.entries(S.equip || {})) {
    const o = e && e.replace(/__.*$/, "");
    o && G_MAP[o] && (S.equip[t] = e.replace(o, G_MAP[o]));
  }
  for (const t of ["fletch", "craft", "runealtar"]) {
    const e = S.target?.[t];
    e &&
      G_RETIRED.has(e) &&
      ((S.target[t] = "fletch" === t ? "fl_longbow" : "runealtar" === t ? "gl_fire_1" : "cr_leather"), (S.prog[t] = 0));
  }
  const e = Object.keys(t).length;
  e &&
    setTimeout(
      () =>
        toast(
          `🏹 Bows and spells were simplified: you now have ${Object.entries(t)
            .slice(0, 5)
            .map(([t, e]) => `${fmt(e)}× ${ITEMS[t].name}`)
            .join(", ")}${e > 5 ? ` and ${e - 5} more` : ""}.`,
          "pet",
          1e4,
        ),
      3500,
    );
}
try {
  gMigrate();
} catch (t) {
  console.warn("gear3", t);
}
load = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      gMigrate();
    } catch (t) {}
    return e;
  })(load);
try {
  (applyStars(), recalc());
} catch (t) {}
//# sourceURL=ext141c.js
