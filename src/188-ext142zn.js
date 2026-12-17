"use strict";
const TG = [
    [0, 0],
    [6, 6],
    [6.5, 7],
    [7, 8],
    [8, 9],
    [10, 10],
  ],
  tierG = (t) => {
    if (!(t > 6)) return t;
    if (t >= 10) return t;
    for (let e = 1; e < TG.length; e++)
      if (t <= TG[e][0]) {
        const [o, n] = TG[e - 1],
          [r, a] = TG[e];
        return n + ((a - n) * (t - o)) / (r - o);
      }
    return t;
  };
{
  const t = [
    [196, 7],
    [516, 9.5],
  ];
  for (const t of MON_TIER) t[1] = tierG(t[1]);
  for (const e of t) {
    const t = MON_TIER.findIndex((t) => t[0] > e[0]);
    t > 0 && MON_TIER.splice(t, 0, e);
  }
}
const LADDER_FIX = { dragon: 1.175, primal: 1.3875 },
  STAT_K = ["atk", "str", "def", "ratk", "rstr", "matk"];
for (const t of Object.values(ITEMS)) {
  if (!t || t.id.includes("__") || "tool" === t.cat || !t.slot) continue;
  const e = Object.keys(LADDER_FIX).find((e) => t.id.startsWith(e + "_"));
  if (e) for (const o of STAT_K) "number" == typeof t[o] && t[o] > 0 && (t[o] = Math.round(t[o] * LADDER_FIX[e]));
}
for (const t of Object.values(ITEMS)) {
  if (!t?.quality || !t.base || !ITEMS[t.base]) continue;
  const e = ITEMS[t.base],
    o = QUAL[t.quality];
  for (const n of Q_STATS) "number" == typeof e[n] && e[n] > 0 && (t[n] = Math.round(e[n] * o.k * 10) / 10);
}
const powerOf = (t) => Math.round(10 * Math.pow(1.4, Math.max(0, t - 1))),
  fmtPow = (t) => fmt(powerOf(t));
((tierChip = function (t) {
  const e = tierDealt(t),
    o = tierTaken(t);
  return `<span class="cb-chip tier-chip ${e >= 1 && o <= 1 ? "cb-green" : e < 0.5 || o > 2 ? "cb-red" : "y"}" title="Power: your weapon ${fmtPow(weaponTier())}, your armour ${fmtPow(armourTier())}, the monster ${fmtPow(mTier(t))}. Each tier (×1.4 Power) above it: ×1.4 damage.">⚡ ${fmtPow(weaponTier())} ⚔️ · ${fmtPow(armourTier())} 🛡️ vs ${fmtPow(mTier(t))}: dmg ×${fmtD(e)} · taken ×${fmtD(o)}</span>`;
}),
  (VIEWS.combat = ((t) =>
    function () {
      return t().replace(
        /(data-act="mon" data-id="([a-z0-9_]+)">[\s\S]*?<span class="cb-[a-z]+">level-\d+<\/span>) · T[\d.]+/g,
        (t, e, o) => {
          const n = MONSTER_BY_ID?.[o];
          return n ? `${e} · ⚡${fmtPow(mTier(n))}` : t;
        },
      );
    })(VIEWS.combat)));
const x10 = (t) => t.replace(/(⚔️|💪|🎯|🏹|🔮|🛡️) ?([+-])([\d.]+)/g, (t, e, o, n) => `${e} ${o}${fmt(Math.round(10 * parseFloat(n)))}`);
((itemDesc = ((t) =>
  function (e) {
    let o = t.apply(this, arguments);
    try {
      ((o = x10(o)),
        !e?.slot ||
          "tool" === e.cat ||
          e.cosmetic ||
          (null == e.tier && !STAT_K.some((t) => e[t] > 0)) ||
          (o = `⚡ Power ${fmtPow(itemTier(e))} <small class="muted">(tier ${fmtD(itemTier(e))})</small><br>` + o));
    } catch (t) {}
    return o;
  })(itemDesc)),
  (gearLine = ((t) =>
    function () {
      let e = t.apply(this, arguments);
      try {
        e = x10(e) + ` · ⚡ ${fmtPow(weaponTier())} / ${fmtPow(armourTier())}`;
      } catch (t) {}
      return e;
    })(gearLine)),
  (openItemModal = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        const t = document.querySelector("#modal .cmp-line small");
        !t || t.dataset.x10 || /power/.test(t.textContent) || ((t.innerHTML = x10(t.innerHTML)), (t.dataset.x10 = 1));
      } catch (t) {}
      return e;
    })(openItemModal)));
const MLAD = { t: -1, gear: {}, tool: {}, lvl: {}, pos: {} },
  LADK = { gamma: 1.57, top: 10.3, lvl: 0.9 };
function metalLadder() {
  const t = tcount();
  if (MLAD.t === t) return MLAD;
  const e = "function" == typeof tdCap ? tdCap() : 99,
    bar = (t) => ACTIONS["s_" + t],
    o = QT_ORDER.filter(
      (t) => "voidforged" !== t && "gold" !== t && ("dragon" === t || (bar(t) && (bar(t)._L ?? bar(t)._E ?? bar(t).lvl) <= e)),
    ),
    n = o.length,
    r = {},
    a = {},
    i = {};
  if (
    (o.forEach((t, o) => {
      const l = LADK.top * Math.pow(o / Math.max(1, n - 1), LADK.gamma);
      ((i[t] = l),
        (r[t] = Math.min(10, Math.floor(l))),
        (a[t] = Math.max(1, Math.min(e, Math.round((l - Math.floor(l)) * LADK.lvl * 99)))));
    }),
    QT_ORDER.filter((t) => "gold" !== t && "voidforged" !== t).forEach((t, e) => {
      null == r[t] && ((r[t] = 11 + e - n), (a[t] = 1));
    }),
    (r.voidforged = r.void),
    (a.voidforged = a.void),
    null != i.steel && null != i.bluesteel)
  ) {
    const t = (i.steel + i.bluesteel) / 2;
    ((i.gold = t), (r.gold = Math.floor(t)), (a.gold = Math.max(1, Math.round((t - Math.floor(t)) * LADK.lvl * 99))));
  }
  return (Object.assign(MLAD, { t: t, gear: r, tool: r, lvl: a, pos: i }), MLAD);
}
const TD_METAL_L = {
  void: 104,
  ascended: 134,
  exalted: 164,
  divine: 194,
  eternal: 224,
  godforged: 254,
  starmetal: 284,
  voidsteel: 314,
  primordial: 344,
};
let TD_RESPACED = !1;
function tdRespace() {
  if (TD_RESPACED) return;
  TD_RESPACED = !0;
  const base = (t) => ACTIONS[t.variantOf] || ACTIONS["undefined" != typeof VAR_OF && VAR_OF[t.id]] || t;
  for (const [t, e] of Object.entries(TD_METAL_L)) {
    const o = ACTIONS["s_" + t];
    if (!o) continue;
    const n = o._L ?? o._E ?? o.lvl,
      r = e - n;
    if (!(r && n < 2e3)) continue;
    const mine = (e) => {
      const o = base(e);
      return o.id === "s_" + t || o.id.startsWith("a_" + t + "_") || o.id === "m_" + t + "_ore" || o.metal === t;
    };
    for (const t of Object.values(ACTIONS))
      t &&
        mine(t) &&
        ("number" == typeof t._L && (t._L += r),
        "number" == typeof t._E && (t._E += r),
        "number" == typeof t.lvl && t.lvl < 2e3 && (t.lvl += r));
    const a = (METALS || []).find((e) => e.id === t);
    a && ("number" == typeof a._E && (a._E += r), "number" == typeof a.lvl && a.lvl < 2e3 && (a.lvl += r));
  }
  MLAD.t = -1;
}
tdLayout = ((t) =>
  function () {
    try {
      tdRespace();
    } catch (t) {}
    return t.apply(this, arguments);
  })(tdLayout);
const METAL_TIER = {
    bronze: 1,
    iron: 2,
    steel: 3,
    bluesteel: 4,
    ancientmetal: 5,
    volcanic: 6,
    dusksteel: 6.5,
    dragon: 7,
    primal: 8,
    void: 10,
    ascended: 11,
    exalted: 12,
    divine: 13,
    eternal: 14,
    godforged: 15,
    starmetal: 16,
    voidsteel: 17,
    primordial: 18,
  },
  MOI = { n: -1, L: [], memo: new Map() },
  metalOfId = (t) => {
    MOI.n !== QT_ORDER.length &&
      ((MOI.n = QT_ORDER.length),
      (MOI.L = QT_ORDER.filter((t) => "voidforged" !== t).sort((t, e) => e.length - t.length)),
      MOI.memo.clear());
    const e = String(t);
    let o = MOI.memo.get(e);
    return (void 0 === o && ((o = MOI.L.find((t) => e.startsWith(t + "_")) || null), MOI.memo.set(e, o)), o || void 0);
  },
  GEAR_SLOTS2 = new Set(["weapon", "head", "body", "legs", "shield", "hands", "feet"]),
  metalFam = (t) =>
    !(
      !t ||
      (!GEAR_SLOTS2.has(t.slot) && "tool" !== t.cat) ||
      t.cosmetic ||
      !metalOfId(t.id) ||
      /^void_(knight|melee|ranger|mage)/.test(t.id)
    );
((tdApply = ((t) =>
  function () {
    return ((MLAD.t = -1), t.apply(this, arguments));
  })(tdApply)),
  (applyStars = ((t) =>
    function () {
      MLAD.t = -1;
      try {
        const t = metalLadder();
        for (const e of Object.values(ITEMS)) {
          if (!e || e.id.includes("__")) continue;
          const o = e.mtOf ? ITEMS[e.mtOf] : e,
            n = metalFam(o) ? metalOfId(o.id) : "function" == typeof eqMetalNow ? eqMetalNow(e) : e.eqMetal;
          if (!n || null == t.lvl[n]) continue;
          let r = e._req || e.req;
          if (((r && "object" == typeof r) || (r = {}), !Object.keys(r).some((t) => SKILLS[t] && "number" == typeof r[t]))) {
            const t =
              e.gtSkill ||
              ("tool" === e.cat
                ? { pickaxe: "mining", hatchet: "woodcutting", rod: "fishing", mattock: "archaeology" }[e.slot]
                : "weapon" === e.slot
                  ? { ranged: "ranged", magic: "magic" }[ocStyle(e)] || "attack"
                  : "defence");
            t && SKILLS[t] && (r = { ...r, [t]: 1 });
          }
          const a = {};
          for (const e in r) a[e] = "number" == typeof r[e] && SKILLS[e] ? t.lvl[n] : r[e];
          ((e._req = a), e.req || (e.req = { ...a }));
        }
      } catch (t) {}
      return t.apply(this, arguments);
    })(applyStars)));
const powW = (t) => {
  const e = ITEMS[t];
  return Math.pow(1.4, itemTier(e)) * (1 + 0.1 * (e.quality || 0));
};
gearBoot = ((t) =>
  function () {
    const e = JSON.stringify(S.equip || {}),
      o = t.apply(this, arguments);
    try {
      JSON.stringify(S.equip) !== e &&
        setTimeout(() => {
          try {
            if ((equipBest(), !S.equip.weapon)) {
              const t = Object.keys(S.bank)
                .filter((t) => "weapon" === ITEMS[t]?.slot && have(t) && !ITEMS[t].cosmetic && reqOk(ITEMS[t].req))
                .sort((t, e) => powW(e) - powW(t))[0];
              t && (equip(t), recalc(), toast(`⚡ Wielding ${ITEMS[t].name} (your best weapon at your star).`, "rare", 4e3));
            }
          } catch (t) {}
        }, 1600);
    } catch (t) {}
    return o;
  })(gearBoot);
//# sourceURL=ext142zn.js
