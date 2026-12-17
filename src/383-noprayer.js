"use strict";
((prayerBoost = function () {
  return { n: "", a: 1, s: 1, d: 1, r: 1, m: 1 };
}),
  (prayerPanel = function () {
    return "";
  }));
const npInert = () => {
  try {
    if (S?.combat) {
      const p = (S.combat.pray ||= {});
      ((p.off = !1), (p.prot = "none"), (p.pot = !1), (p.warned = !0), (p.pp = 1e9));
    }
  } catch (e) {}
};
function gearHpBonus() {
  let n = 0;
  try {
    for (const id of Object.values(S.equip || {})) n += ITEMS[id]?.hpb || 0;
  } catch (e) {}
  return n;
}
((combatTick = ((o) =>
  function () {
    return (npInert(), o.apply(this, arguments));
  })(combatTick)),
  (reduction = ((o) =>
    function () {
      const t = LV.prayer || 1,
        a = t >= 43 ? 0.25 + ((t - 43) / 56) * 0.15 : 0;
      return Math.max(0, Math.min(0.8, o.apply(this, arguments) + a));
    })(reduction)),
  (() => {
    for (const id of ["h_prayer_potion"]) {
      const a = ACTIONS[id];
      if (a)
        try {
          Object.defineProperty(a, "retired", { get: () => !0, set() {}, configurable: !0 });
        } catch (e) {}
    }
    try {
      for (const k of Object.keys(SHOP)) Array.isArray(SHOP[k]) && (SHOP[k] = SHOP[k].filter((x) => "prayer_potion" !== (x?.id || x)));
    } catch (e) {}
    ITEMS.prayer_potion && (ITEMS.prayer_potion.desc = "No use any more: prayer is gone from combat. Sell it.");
  })(),
  npInert());
//# sourceURL=noprayer.js
