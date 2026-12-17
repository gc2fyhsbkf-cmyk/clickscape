"use strict";
const MT_LV = Object.fromEntries(METALS.map((t) => [t.id, t.lvl]));
MT_LV.dragon = 92;
const MT_ORDER = LADDER.filter((t) => null != MT_LV[t]).sort((t, e) => MT_LV[t] - MT_LV[e]),
  MT_PREFIX = MT_ORDER.slice().sort((t, e) => e.length - t.length),
  LADDERS = { log: {}, ore: {}, fish: {}, scroll: {}, seed: {} };
for (const t of Object.values(ACTIONS))
  if (t.out && null != t.lvl)
    for (const e in t.out) {
      const o =
        "forest" === t.st && /logs$/.test(e)
          ? "log"
          : "mine" === t.st && /_ore$/.test(e)
            ? "ore"
            : "fish" === t.st && /^raw_/.test(e) && !t.spot
              ? "fish"
              : "runealtar" === t.st && /^scroll_/.test(e)
                ? "scroll"
                : null;
      o && null == LADDERS[o][e] && (LADDERS[o][e] = t.lvl);
    }
try {
  for (const t of CROPS) !t.livestock && ITEMS[t.id + "_seed"] && null != t.lvl && (LADDERS.seed[t.id + "_seed"] = t.lvl);
} catch (t) {}
const LADDER_ORDER = Object.fromEntries(Object.entries(LADDERS).map(([t, e]) => [t, Object.keys(e).sort((t, o) => e[t] - e[o])])),
  LOG_LV = LADDERS.log,
  LOG_ORDER = LADDER_ORDER.log;
function famOf(t) {
  for (const e in LADDERS) if (null != LADDERS[e][t]) return { fam: e, lv: LADDERS[e][t] };
  for (const e of MT_PREFIX) if (t.startsWith(e + "_")) return { fam: "metal", metal: e, rest: t.slice(e.length + 1), lv: MT_LV[e] };
  return null;
}
function shiftId(t, e, o = 1 / 0) {
  if (!e) return t;
  const n = famOf(t);
  if (!n) return t;
  const r = Math.max(n.lv, Math.min(n.lv + e, o));
  if ("metal" !== n.fam) {
    const e = LADDERS[n.fam];
    let o = t;
    for (const t of LADDER_ORDER[n.fam]) e[t] <= r && e[t] >= n.lv && ITEMS[t] && (o = t);
    return o;
  }
  let a = t;
  for (const t of MT_ORDER) {
    if (MT_LV[t] < n.lv || MT_LV[t] > r) continue;
    if ("dragon" === t && "dragon" !== n.metal) continue;
    const e = t + "_" + n.rest;
    ITEMS[e] && (a = e);
  }
  return a;
}
const COMBAT_Q = [0, 0.45, 0.22, 0.06, 0.008];
let KILL_M = null;
function combatQ(t) {
  const e = !!KILL_M?.boss,
    o = Math.min(1.5, Math.sqrt(M.luck || 1)),
    n = COMBAT_Q.map((t, n) => (n ? Math.min(0.6, t * o * (e && n >= 2 ? 1.6 : 1)) : 0)),
    r = rollQ(n);
  if (!r) return t;
  const a = qItem(t, r),
    s = QUAL[r];
  return (
    !OFF &&
      r >= 2 &&
      setTimeout(() => {
        r >= 3 && "function" == typeof fanLegend
          ? fanLegend({
              kind: (r >= 4 ? "🔶 LEGENDARY" : "🟣 MASTERWORK") + " DROP",
              icon: itemIcon(a),
              name: ITEMS[a].name,
              sub: `Stats ×${s.k}`,
            })
          : "function" == typeof fanBanner && fanBanner(itemIcon(a), `${s.n} drop!`, `${ITEMS[a].name} · stats ×${s.k}`);
      }, 400),
    a
  );
}
((killMonster = ((t) =>
  function (e) {
    KILL_M = e;
    try {
      return t.apply(this, arguments);
    } finally {
      KILL_M = null;
    }
  })(killMonster)),
  (maybeQ = function (t, e) {
    return 1 === e && qCapable(t) && !String(t).includes("__q") ? combatQ(t) : t;
  }),
  (add = ((t) =>
    function (e, o = 1) {
      if (IN_DROP && !IN_RARE && 1 === o && qCapable(e) && !String(e).includes("__q")) {
        const o = combatQ(e);
        IN_RARE = !0;
        try {
          return t(o, 1);
        } finally {
          IN_RARE = !1;
        }
      }
      return t.apply(this, arguments);
    })(add)),
  item("fourth_age_crowbar", "4th age crowbar", 15e8, {
    cat: "tool",
    kind: "mattock",
    slot: "mattock",
    tint: "#e8e8f0",
    trim: "#e8c030",
    mult: 14,
    req: { archaeology: 70 },
    rare: !0,
    untradeable: !1,
    desc: "A crowbar from an age not yet begun. The best salvaging tool short of the high tiers.",
  }),
  CLUE_UNIQUES?.elite && !CLUE_UNIQUES.elite.includes("fourth_age_crowbar") && CLUE_UNIQUES.elite.push("fourth_age_crowbar"),
  (SOURCES.fourth_age_crowbar ||= []).push("Elite clue scrolls (very rare)"));
try {
  const t = CLOG.find((t) => t.items?.includes("third_age_pickaxe"));
  (t && !t.items.includes("fourth_age_crowbar") && t.items.push("fourth_age_crowbar"),
    "undefined" != typeof CLOG_ITEMS && CLOG_ITEMS.add?.("fourth_age_crowbar"));
} catch (t) {}
const NO_TOUCH = (t) => t.raid || t.season || t.crypt || ["echo", "minigames", "raids", "event"].includes(t.area),
  champSet = new Set();
try {
  for (const t of REGIONS) {
    const e = champion(t.id);
    e && champSet.add(e.id);
  }
} catch (t) {}
const isGather = (t) => "tool" === t?.cat && ["pickaxe", "hatchet", "rod"].includes(t.slot),
  specialTool = (t, e) => e.untradeable || e.bonus || /third_age|fourth_age|crystal|infernal|_or$|trimmed/.test(t),
  isTierGear = (t, e) => e?.slot && !e.cosmetic && "tool" !== e.cat && "metal" === famOf(t)?.fam,
  removed = [];
!(function () {
  for (const t of MONSTERS)
    t.drops &&
      (t.drops = t.drops.filter((e) => {
        const o = "mattock" === ITEMS[e[0]]?.slot;
        return (o && removed.push([e[0], t]), !o);
      }));
  const near = (t, e, o) =>
    MONSTERS.filter((t) => !NO_TOUCH(t) && !!t.boss === e && t.drops && !(t.minCombat > 126) && !t.ascReq)
      .sort((e, o) => Math.abs(e.lvl - t) - Math.abs(o.lvl - t))
      .slice(0, o);
  for (const [t, e, o, n, r] of [
    ["ancientmetal_mattock", 90, !1, 2, 0.004],
    ["volcanic_mattock", 125, !1, 2, 1 / 300],
    ["dragon_mattock", 320, !0, 1, 0.002],
  ])
    if (ITEMS[t])
      for (const a of near(e, o, n))
        (a.drops.push([t, r, 1, 1]), (SOURCES[t] ||= []).push(`${a.name} (1/${Math.round(1 / r)})`), (a._sigCrow = 1));
  const t = {};
  for (const e of MONSTERS)
    if (!NO_TOUCH(e))
      for (const o of e.drops || []) {
        const n = ITEMS[o[0]];
        n && ((isGather(n) && !specialTool(o[0], n)) || isTierGear(o[0], n)) && (t[o[0]] ||= []).push([e, o]);
      }
  for (const [e, o] of Object.entries(t)) {
    const t = ITEMS[e],
      n = isGather(t),
      r = famOf(e).lv,
      a = n ? (e.startsWith("dragon_") ? 140 : 1.25 * r + 10) : null,
      prio = ([t, e]) => (t.boss ? 4 : 0) + (champSet.has(t.id) ? 2 : 0),
      s = n ? 2 : 3,
      i = o
        .slice()
        .sort((t, e) =>
          n
            ? Math.abs(t[0].lvl - a) + (t[0].boss ? 40 : 0) - (Math.abs(e[0].lvl - a) + (e[0].boss ? 40 : 0))
            : prio(e) - prio(t) || e[1][1] - t[1][1],
        ),
      c = [],
      l = new Set();
    for (const t of i) {
      if (c.length >= s) break;
      (l.has(t[0].area) && i.length > 2 * s) || (c.push(t), l.add(t[0].area));
    }
    for (const t of i) c.length < s && !c.includes(t) && c.push(t);
    for (const [t, r] of o)
      c.some((t) => t[1] === r)
        ? n && (r[1] = (e.startsWith("dragon_") ? 1 / 600 : 0.005) * (t.boss ? 2 : 1))
        : (t.drops.splice(t.drops.indexOf(r), 1), removed.push([e, t]));
  }
  for (const t of MONSTERS) {
    if (NO_TOUCH(t) || !t.drops) continue;
    const e = t.drops
      .filter((t) => {
        const e = ITEMS[t[0]];
        return t[1] < 1 && e && (isGather(e) || isTierGear(t[0], e));
      })
      .sort((t, e) => famOf(t[0]).lv - famOf(e[0]).lv);
    for (let t = 0; t < e.length; t++) {
      const o = famOf(e[t][0]).lv,
        n = e.filter((t) => famOf(t[0]).lv < o);
      n.length && (e[t][1] = Math.min(e[t][1], Math.min(...n.map((t) => t[1])) / 2));
    }
  }
  for (const t of MONSTERS) {
    if (!t.drops) continue;
    const e = {};
    t.drops = t.drops.filter((t) => {
      const o = e[t[0]];
      return o
        ? ((o[1] = Math.min(1, o[1] + t[1])), (o[2] = Math.min(o[2], t[2])), (o[3] = Math.max(o[3], t[3])), !1)
        : ((e[t[0]] = t), !0);
    });
  }
  for (const [t, e] of removed) SOURCES[t] && (SOURCES[t] = SOURCES[t].filter((t) => !t.includes(e.name)));
})();
for (const t of MONSTERS) t.d0 = (t.drops || []).map((t) => [...t]);
const BAL = {
  behemoth: 0.834,
  pyraxis: 0.892,
  voidborn_leviathan: 0.828,
  the_unmaker: 0.759,
  eternal_wyrm: 0.531,
  avatar_of_ascension: 0.53,
  aurelion: 0.643,
  jade_colossus: 0.924,
  sunborn_seraph: 0.796,
  halo_drake: 0.719,
  maelstrom: 0.788,
  nightveil_wraith: 0.677,
  entropy_hound: 0.602,
  ember_titan: 0.534,
  worldforge_golem: 0.476,
  solarch: 0.758,
  umbra: 0.658,
  primeval: 0.61,
};
for (const [t, e] of Object.entries(BAL)) {
  const o = MONSTER_BY_ID[t];
  o &&
    ((o.b0 ||= { hp: o.hp, atk: o.atk, def: o.def, mh: o.mh, coins: o.coins ? [...o.coins] : null }),
    (o.b0.hp = Math.round(o.b0.hp * e * e)),
    (o.b0.atk = Math.round(o.b0.atk * e)),
    (o.b0.def = Math.round(o.b0.def * e)),
    (o.b0.mh = Math.max(1, Math.round(o.b0.mh * e))));
}
const monTier = (t) => Math.max(0, Math.min(tcount(), S?.monTier?.[t.id] ?? tcount())),
  tierAdd = (t) => capTrans(t);
var TIER_K = 0.25;
const tierFactor = (t, e) => 1 + (TIER_K * (e === tcount() ? capBonus() : tierAdd(e))) / 30,
  gearCeil = (t, e) => 120 + e - (t.boss || champSet.has(t.id) || t.lvl >= 150 ? 0 : t.lvl >= 50 ? 50 : 100);
function tierDrops(t, e) {
  const o = tierAdd(e),
    n = gearCeil(t, o),
    r = Math.max(0, ...t.d0.filter((t) => ITEMS[t[0]]?.slot && famOf(t[0])).map((t) => famOf(t[0]).lv)),
    a = Math.max(0, Math.min(o, n - r)),
    s = [],
    i = {};
  for (const [e, n, r, c] of t.d0) {
    const l = e.startsWith("pet:") || NO_TOUCH(t) ? e : shiftId(e, ITEMS[e]?.slot ? a : o);
    if (i[l]) {
      i[l][1] = Math.min(1, i[l][1] + n);
      continue;
    }
    const f = [l, n, r, c];
    ((i[l] = f), s.push(f));
  }
  return s;
}
applyBossScale = function () {
  for (const t of MONSTERS) {
    if (S?.combat?.fighting && t === curMon()) continue;
    const e = monTier(t),
      o = tierFactor(0, e);
    ((t.b0 ||= { hp: t.hp, atk: t.atk, def: t.def, mh: t.mh, coins: t.coins ? [...t.coins] : null }),
      (t.hp = Math.round(t.b0.hp * o * o)),
      (t.atk = Math.round(t.b0.atk * o)),
      (t.def = Math.round(t.b0.def * o)),
      (t.mh = Math.round(t.b0.mh * o)),
      t.b0.coins && (t.coins = t.b0.coins.map((t) => Math.round(t * o * o))),
      (t.scale = o),
      t.tierV !== e && ((t.tierV = e), (t.drops = e ? tierDrops(t, e) : t.d0.map((t) => [...t]))));
  }
};
const tierBadge = (t) => (t.tierV ? ` <span class="mtier">✴️${t.tierV}</span>` : "");
((openMonsterInfo = ((t) =>
  function (e) {
    t(e);
    const o = MONSTER_BY_ID[e],
      n = $("#modal .mon-info");
    if (!o || !n || !tcount()) return;
    const r = monTier(o),
      a = Array.from(
        { length: tcount() + 1 },
        (t, o) =>
          `<button class="chip ${o === r ? "on" : ""}" data-act="mon-tier" data-id="${e}" data-v="${o}">${o ? `✴️ Tier ${o}` : "Base"}</button>`,
      ).join("");
    (n.querySelector("h2")?.insertAdjacentHTML("beforeend", tierBadge(o)),
      n
        .querySelector(".mi-head")
        ?.insertAdjacentHTML(
          "afterend",
          `<div class="mon-tiers"><small class="muted">Monster tier: each Transcendence lifts monsters a tier (tougher, better metal, ore, log, fish, scroll, seed & coin drops). Pick a lower tier to fight an easier version.</small><div class="chips">${a}</div></div>`,
        ));
  })(openMonsterInfo)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="mon-tier"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const o = e.dataset.id,
        n = +e.dataset.v;
      if (((S.monTier ||= {}), S.combat.fighting && S.combat.mon === o))
        try {
          retreat();
        } catch (t) {}
      (n === tcount() ? delete S.monTier[o] : (S.monTier[o] = n),
        applyBossScale(),
        recalc(),
        closeModal(),
        openMonsterInfo(o),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (viewCombat = ((t) =>
    function () {
      let e = t();
      return tcount()
        ? e.replace(/(data-act="mon" data-id="([a-z0-9_]+)">[\s\S]*?level-\d+)/g, (t, e, o) => {
            const n = MONSTER_BY_ID[o];
            return n?.tierV ? `${e}${tierBadge(n)}` : t;
          })
        : e;
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  (ascend = ((t) =>
    function () {
      const e = S.monTier,
        o = t.apply(this, arguments);
      return (e && !S.monTier && (S.monTier = e), applyBossScale(), o);
    })(ascend)),
  (transcend2 = ((t) =>
    function (e) {
      (t(e), (S.monTier = {}), applyBossScale());
    })(transcend2)));
const css82 = document.createElement("style");
function boot82() {
  (boot81(), applyBossScale(), recalc(), (UI.force = !0), render());
}
((css82.textContent = ".mtier{color:#c8a0ff;font-size:.8em;font-weight:700}.mon-tiers{margin:6px 0}.mon-tiers .chips{margin-top:4px}"),
  document.head.appendChild(css82));
//# sourceURL=ext82.js
