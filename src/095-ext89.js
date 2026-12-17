"use strict";
const MASTER_BASE = [
  ["coins", 1e5, 4e5],
  ["bloodstone", 2, 4],
  ["cut_bloodstone", 1, 2],
  ["overload", 1, 2],
  ["xp_lamp", 1, 1],
  ["mystery_box", 1, 1],
  ["dragon_arrow", 50, 150],
  ["kingsroot_seed", 2, 4],
];
function bestUnder(t, e) {
  let r = null;
  for (const n of LADDER_ORDER[t] || []) LADDERS[t][n] <= e && ITEMS[n] && (r = n);
  return r;
}
function masterTable() {
  const t = MASTER_BASE.slice(),
    push = (e, r, n) => {
      e && ITEMS[e] && t.push([e, r, n]);
    };
  let e = null;
  for (const t of MT_ORDER) "dragon" !== t && MT_LV[t] <= (MAX_LVL.smithing || 120) && ITEMS[t + "_bar"] && (e = t);
  (push(e && e + "_bar", 6, 18),
    push(bestUnder("log", MAX_LVL.woodcutting || 120), 15, 40),
    push(bestUnder("herb", MAX_LVL.farming || 120), 5, 12),
    push(bestUnder("seed", MAX_LVL.farming || 120), 2, 5),
    push(bestUnder("scroll", MAX_LVL.magic || 99), 25, 70),
    push(bestUnder("ore", MAX_LVL.mining || 120), 15, 40));
  return (
    push(
      FOODS.filter(
        (t) =>
          ((t) => {
            const e = Object.values(ACTIONS).find((e) => "range" === e.st && e.out?.[t]);
            return e ? e.lvl : 999;
          })(t) <= (MAX_LVL.cooking || 120),
      ).sort((t, e) => ITEMS[e].heal - ITEMS[t].heal)[0],
      15,
      35,
    ),
    t
  );
}
rollCasket = ((t) =>
  function (e) {
    "master" === e && (CLUE_COMMON.master = masterTable());
    const r = t.apply(this, arguments);
    if ("master" === e) {
      const t = Math.min(2, Math.sqrt(M.luck || 1)),
        give = (t) => {
          ITEMS[t] && ("function" == typeof rareGet ? rareGet(t, 1, "drop") : add(t, 1), logItem(t, 1));
        };
      (Math.random() < (1 / 15) * t && give("sunstone_shard"), Math.random() < 0.2 * t && give("shadowgem"));
    }
    return r;
  })(rollCasket);
//# sourceURL=ext89.js
