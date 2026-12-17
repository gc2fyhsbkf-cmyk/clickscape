"use strict";
const PL_NEW = { h_swift: 1, h_baby_imp: 10, h_wagtail: 20, h_heron: 32, h_hare: 46, h_fox: 58, h_otter: 68, h_wolf: 80, h_bear: 90 },
  PL_CURVE = [
    [1, 3.2],
    [10, 4.35],
    [20, 6.5],
    [30, 9.3],
    [42, 13.4],
    [54, 18.9],
    [66, 27],
    [78, 31.8],
    [90, 42.9],
  ],
  plRate = (L) => {
    const T = PL_CURVE;
    if (L <= T[0][0]) return T[0][1];
    for (let i = 1; i < T.length; i++)
      if (L <= T[i][0]) {
        const [a, x] = T[i - 1],
          [b, y] = T[i];
        return x + ((y - x) * (L - a)) / (b - a);
      }
    return T[T.length - 1][1];
  },
  plFix = (a, k, v) => {
    const g = () => v;
    g._pl = 1;
    try {
      Object.defineProperty(a, k, { get: g, set() {}, configurable: !0, enumerable: !0 });
    } catch (e) {}
  };
function plApply() {
  for (const [id, L] of Object.entries(PL_NEW)) {
    const a = ACTIONS[id];
    if (!a) continue;
    if (Object.getOwnPropertyDescriptor(a, "lvl")?.get?._pl && a.lvl === L) continue;
    (plFix(a, "lvl", L), plFix(a, "_L", L), (a._E = L));
    const r = plRate(L),
      g = function () {
        return Math.round((this.hp || 10) * r * 10) / 10;
      };
    g._pl = 1;
    try {
      Object.defineProperty(a, "xp", { get: g, set() {}, configurable: !0, enumerable: !0 });
    } catch (e) {}
  }
  const set = (id, L, inp, nm) => {
    const a = ACTIONS[id];
    if (a && (L && (plFix(a, "lvl", L), plFix(a, "_L", L)), inp && (a.inp = inp), nm)) {
      const o = Object.keys(a.out || {})[0];
      ITEMS[o] && (ITEMS[o].name = nm);
    }
  };
  (set("cr_pt_iron_hide", 46),
    set("cr_pt_iron_cloth", 46),
    set("cr_pt_gold_hide", 79, { wolf_pelt: 1, leather: 1 }, "Wolfhide"),
    set("cr_pt_gold_cloth", 79, { wolf_pelt: 1, wool_bolt: 1 }, "Wolf-lined Cloth"),
    set("cr_pt_bluesteel_hide", null, { otter_pelt: 1, leather: 1 }, "Otterhide"),
    set("cr_pt_bluesteel_cloth", null, { otter_pelt: 1, wool_bolt: 1 }, "Otter-lined Cloth"));
}
plApply();
for (const t of [0, 300, 1300])
  setTimeout(() => {
    try {
      plApply();
    } catch (e) {}
  }, t);
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      plApply();
    } catch (e) {}
    return r;
  })(applyStars);
//# sourceURL=pelts.js
