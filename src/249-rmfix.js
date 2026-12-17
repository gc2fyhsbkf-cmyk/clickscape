"use strict";
const RMF_METALS = ["bronze", "iron", "steel", "bluesteel", "ancientmetal", "volcanic"],
  RMF_SLOT = {
    ranged: { head: "r_coif", body: "r_body", legs: "r_chaps", hands: "r_vambs", feet: "r_boots", weapon: "rbow" },
    magic: { head: "m_hat", body: "m_robe", legs: "m_skirt", hands: "m_gloves", feet: "m_boots", weapon: "mstaff" },
  },
  RMF_MAP = {},
  RMF_BY_NAME = [
    [/^(shortbow|longbow|leather_|wizard_|staff_of_fire|gstaff_1$)/, "bronze"],
    [/^(oak_|studded_|ash_bow|elm_bow|gstaff_2$)/, "iron"],
    [/^(willow_|cedar_bow|ironwood_bow|fire_battlestaff|gstaff_3$)/, "steel"],
    [/^(maple_|green_dhide|mystic_|redwood_bow|gstaff_4$)/, "bluesteel"],
    [/^(mapleleaf_|blue_dhide|gstaff_5$)/, "ancientmetal"],
    [/^(magic_|red_dhide|black_dhide|gstaff_[67]$)/, "volcanic"],
  ],
  rmfMetal = (id) => (RMF_BY_NAME.find(([re]) => re.test(id)) || [])[1] ?? null;
function rmfSwap(v, d = 0) {
  if (v && "object" == typeof v && !(d > 6))
    if (Array.isArray(v)) {
      for (let i = 0; i < v.length; i++) "string" == typeof v[i] && RMF_MAP[v[i]] ? (v[i] = RMF_MAP[v[i]]) : rmfSwap(v[i], d + 1);
      if (v.length && v.every((x) => "string" == typeof x)) {
        const u = [...new Set(v)];
        u.length !== v.length && v.splice(0, v.length, ...u);
      }
    } else
      for (const k in v) {
        const x = v[k];
        "string" == typeof x && RMF_MAP[x] ? (v[k] = RMF_MAP[x]) : x && "object" == typeof x && rmfSwap(x, d + 1);
      }
}
(() => {
  const tierOf = (it) => {
    try {
      return itemTier(it);
    } catch (e) {
      return 1;
    }
  };
  for (const id of Object.keys(ITEMS)) {
    if (!RMR_OLD.test(id)) continue;
    const it = ITEMS[id];
    let style = "ranged";
    try {
      style = ocStyle(it);
    } catch (e) {}
    "magic" !== style && (style = "ranged");
    const key = RMF_SLOT[style][it.slot];
    if (!key) continue;
    const metal =
        rmfMetal(id) ??
        (() => {
          const t = tierOf(it);
          let m = "bronze";
          for (const x of RMF_METALS) {
            const c = ITEMS[`rm_${x}_${key}`];
            c && tierOf(c) <= t + 0.01 && (m = x);
          }
          return m;
        })(),
      pick = ITEMS[`rm_${metal}_${key}`] ? `rm_${metal}_${key}` : null;
    pick && (RMF_MAP[id] = pick);
  }
})();
try {
  (rmfSwap(MONSTERS), rmfSwap(LT_POOL), rmfSwap(LT_POOL2));
} catch (e) {
  console.warn("rmfix tables", e);
}
function rmfFixSave() {
  if (!S?.bank) return;
  let n = 0;
  for (const id of Object.keys(S.bank)) {
    const to = RMF_MAP[id];
    to && S.bank[id] > 0 && ((S.bank[to] = (S.bank[to] || 0) + S.bank[id]), delete S.bank[id], n++);
  }
  const fixSet = (o) => {
    for (const k in o || {}) "string" == typeof o[k] && RMF_MAP[o[k]] && ((o[k] = RMF_MAP[o[k]]), n++);
  };
  fixSet(S.equip);
  for (const k in S.kit || {}) fixSet(S.kit[k]);
  for (const lo of S.loadouts || []) lo?.equip && fixSet(lo.equip);
  if ((fixSet(S.cosmetic), n))
    try {
      recalc();
    } catch (e) {}
  return n;
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      rmfFixSave();
    } catch (e) {}
    return r;
  })(load);
try {
  rmfFixSave();
} catch (e) {}
(setTimeout(() => {
  try {
    rmfFixSave() && ((UI.force = !0), render());
  } catch (e) {}
}, 0),
  (itemStar = ((o) =>
    function (it) {
      const m = "string" == typeof it?.id && it.id.match(/^rm_([a-z]+)_/);
      return m && ITEMS[m[1] + "_platebody"] ? o.call(this, ITEMS[m[1] + "_platebody"]) : o.apply(this, arguments);
    })(itemStar)),
  (equip = ((o) =>
    function (id) {
      const it = ITEMS[id],
        req = it?.req || {},
        locked = Object.entries(req).find(([sk, lv]) => "number" == typeof lv && lv >= 9999 && SKILLS[sk]);
      if (locked && have(id)) {
        let st = 0;
        try {
          st = itemStar(it);
        } catch (e) {}
        return toast(
          `${itemIcon(id)}<span>${it.name} needs <b>★${st} ${SKILLS[locked[0]].name}</b>. Ascend ${SKILLS[locked[0]].name} to wear it.</span>`,
          "warn",
        );
      }
      return o.apply(this, arguments);
    })(equip)),
  (reqText = ((o) =>
    function (req) {
      const t = o.apply(this, arguments);
      return "string" == typeof t ? t.replace(/([A-Z][\w ]*?) 9999/g, (m, sk) => `${sk} (higher ★)`) : t;
    })(reqText)));
//# sourceURL=rmfix.js
