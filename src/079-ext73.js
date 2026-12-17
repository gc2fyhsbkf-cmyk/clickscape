"use strict";
var PROD_VALUE_H = 0,
  WAGE_INC_SCALE = 0,
  INCOME_H = 0;
let INC_LAST = null;
function prodValueH() {
  let e = 0;
  for (const t of STATION_ORDER) {
    const r = ACTIONS[S.target?.[t]];
    if (!(r && M.rate?.[t] > 0)) continue;
    const o = (M.rate[t] / Math.max(1, r.hp)) * 3600;
    let n = 0;
    for (const e in r.out || {}) n += (ITEMS[e] ? sellPrice(e) : 0) * r.out[e];
    e += n * o;
  }
  return e;
}
let pvT = 0;
tickCore = ((e) =>
  function (t) {
    if ((e(t), (pvT += t), pvT < 10)) return;
    ((pvT = 0), (PROD_VALUE_H = prodValueH()));
    const r = S.lifetime.earned || 0;
    if (null !== INC_LAST && r >= INC_LAST) {
      const e = ((r - INC_LAST) / 10) * 3600;
      INCOME_H = INCOME_H ? 0.9972 * INCOME_H + 0.0028 * e : e;
    }
    INC_LAST = r;
    const o = STATION_ORDER.reduce((e, t) => {
      const r = Math.max(0, Math.min(S.workers?.[t] || 0, workerCap()));
      return e + r * r * (STATIONS[t]?.wbase || 20);
    }, 0);
    WAGE_INC_SCALE = o > 0 && lifeAsc() >= 3 ? (0.05 * INCOME_H) / o : 0;
  })(tickCore);
const MERGE = [
  [
    "golden_gloves",
    "diamond_gloves",
    {
      id: "master_gloves",
      name: "Master's Gloves",
      icon: "🧤",
      desc: "All tap power ×6",
      cost: 6e6,
      req: { total: 300 },
      eff: { type: "tapall", mult: 6 },
    },
  ],
  [
    "guild_contract",
    "union_charter",
    {
      id: "workers_charter",
      name: "Workers' Charter",
      icon: "🏛️",
      desc: "All workers ×3 speed",
      cost: 12e6,
      req: { workersTotal: 120 },
      eff: { type: "crewall", mult: 3 },
    },
  ],
  [
    "merchant1",
    "merchant2",
    {
      id: "merchant_seat",
      name: "Merchant Seat",
      icon: "⚖️",
      desc: "+56% coins from selling",
      cost: 15e5,
      req: { earned: 15e5 },
      eff: { type: "sell", mult: 1.56 },
    },
  ],
  [
    "wise1",
    "wise2",
    {
      id: "grand_tome",
      name: "Grand Tome",
      icon: "📕",
      desc: "+32% XP in all skills",
      cost: 4e6,
      req: { total: 350 },
      eff: { type: "xp", mult: 1.32 },
    },
  ],
  [
    "lucky_charm",
    "ring_wealth",
    {
      id: "fortune_charm",
      name: "Charm of Fortune",
      icon: "🍀",
      desc: "Rare drops, artifacts & pets 87% more likely",
      cost: 8e6,
      req: { kills: 1500 },
      eff: { type: "luck", mult: 1.875 },
    },
  ],
];
for (const [e, t, r] of []) {
  for (const r of [e, t]) {
    const e = UPGRADES.findIndex((e) => e.id === r);
    (e >= 0 && UPGRADES.splice(e, 1), UPGRADE_BY_ID[r] && (UPGRADE_BY_ID[r] = { ...UPGRADE_BY_ID[r], eff: { type: "none", mult: 1 } }));
  }
  (UPGRADES.push(r), (UPGRADE_BY_ID[r.id] = r));
}
for (const e of UPGRADES) /^guild_mastery[0-4]$/.test(e.id) && (e.cost *= 2);
function convertMerged() {
  if (S?.upgrades)
    for (const [e, t, r] of []) (S.upgrades[e] || S.upgrades[t]) && (delete S.upgrades[e], delete S.upgrades[t], (S.upgrades[r.id] = !0));
}
const gmxOwned = () => Object.keys(S.upgrades || {}).filter((e) => /^guild_mastery(\d+)$/.test(e) && +e.slice(13) >= 5).length,
  ROMAN2 = (e) => {
    const t = [
      [1e3, "M"],
      [900, "CM"],
      [500, "D"],
      [400, "CD"],
      [100, "C"],
      [90, "XC"],
      [50, "L"],
      [40, "XL"],
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"],
    ];
    let r = "";
    for (const [o, n] of t) for (; e >= o;) ((r += n), (e -= o));
    return r;
  };
let GMX = null;
function syncGMX() {
  if (!S?.upgrades) return;
  const e = gmxOwned(),
    t = 5 + e,
    r = `guild_mastery${t}`,
    o = Math.round(Math.max(12e8 * Math.pow(4, e), 0.75 * INCOME_H * Math.pow(1.6, e)));
  if (GMX && GMX.id === r) GMX.cost = o;
  else {
    if (GMX) {
      const e = UPGRADES.indexOf(GMX);
      e >= 0 && UPGRADES.splice(e, 1);
    }
    ((GMX = {
      id: r,
      name: `Guild Mastery ${ROMAN2(t + 1)}`,
      icon: "🏅",
      desc: "+25% tap power and worker speed everywhere (endless; price follows your income)",
      cost: o,
      req: { total: 1e3 + 150 * e },
      eff: { type: "tapall", mult: 1.25, gmx: !0 },
    }),
      UPGRADES.push(GMX),
      (UPGRADE_BY_ID[r] = GMX));
  }
  for (let e = 5; e < t; e++)
    UPGRADE_BY_ID[`guild_mastery${e}`] ||= {
      id: `guild_mastery${e}`,
      name: `Guild Mastery ${ROMAN2(e + 1)}`,
      icon: "🏅",
      desc: "",
      cost: 0,
      req: {},
      eff: { type: "tapall", mult: 1.25, gmx: !0 },
    };
}
((recalc4 = ((e) =>
  function () {
    if ((e(), !S?.upgrades)) return;
    const t = gmxOwned();
    if (t) {
      const e = Math.pow(1.25, t);
      for (const t of STATION_ORDER) void 0 !== M.rate[t] && (M.rate[t] *= e);
    }
  })(recalc4)),
  (buyUpgrade = ((e) =>
    function (t) {
      const r = e.apply(this, arguments);
      return (/^guild_mastery\d+$/.test(t) && (syncGMX(), (UI.force = !0)), r);
    })(buyUpgrade)));
let gmT = 0;
function boot73() {
  (boot72(), convertMerged(), (PROD_VALUE_H = prodValueH()), syncGMX(), recalc(), (UI.force = !0), render());
}
((tickCore = ((e) =>
  function (t) {
    (e(t), (gmT += t), gmT >= 10 && ((gmT = 0), syncGMX()));
  })(tickCore)),
  (ascend = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      return (syncGMX(), t);
    })(ascend)));
//# sourceURL=ext73.js
