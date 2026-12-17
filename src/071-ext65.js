"use strict";
const carryN = () => (S.carriedN ||= {}),
  equippedN = (e) => Object.values(S.equip).filter((r) => r === e).length,
  carriedInBank = (e) => Math.max(0, (carryN()[e] || 0) - equippedN(e)),
  freeToSell = (e) => Math.max(0, have(e) - carriedInBank(e));
function carryAdd(e) {
  const r = carryN();
  ((r[e] = (r[e] || 0) + 1), syncCarried());
}
function syncCarried() {
  const e = carryN();
  for (const r in e) {
    const a = have(r) + equippedN(r);
    ((e[r] = Math.min(e[r], a)), e[r] <= 0 && delete e[r]);
  }
  S.carried = Object.keys(e).filter((e) => (0 === have(e) ? equippedN(e) > 0 : 0 === freeToSell(e)));
}
const capSell = (e) => {
  return (
    (r = e),
    function (e, a) {
      syncCarried();
      const c = freeToSell(e);
      if (!carryN()[e]) return r.apply(this, arguments);
      if (c <= 0)
        return toast(
          `${ITEMS[e].name}: the ${fmt(have(e))} you have ${1 === have(e) ? "was" : "were"} carried over from an earlier run, so ${1 === have(e) ? "it" : "they"} can't be sold.`,
          "warn",
        );
      const t = S.carried;
      S.carried = t.filter((r) => r !== e);
      try {
        return r.call(this, e, Math.min(a, c));
      } finally {
        syncCarried();
      }
    }
  );
  var r;
};
((sell = capSell(sell)),
  (geSell = capSell(geSell)),
  (openItemModal = ((e) =>
    function (r, a) {
      (syncCarried(), e.apply(this, arguments));
      const c = carriedInBank(r);
      a ||
        !c ||
        c >= have(r) ||
        ($("#modal .item-modal") || $("#modal"))?.insertAdjacentHTML(
          "beforeend",
          `<p class="small muted">🔁 ${fmt(c)} of these ${fmt(have(r))} ${1 === c ? "was" : "were"} carried over from an earlier run and can't be sold; the other ${fmt(have(r) - c)} sell normally.</p>`,
        );
    })(openItemModal)),
  (ascend = ((e) =>
    function () {
      const r = S,
        a = S.asc.count,
        c = e.apply(this, arguments);
      if (S === r || S.asc.count === a) return c;
      S.carriedN = {};
      for (const e of S.carried || []) ((S.carriedN[e] = equippedN(e) || 1), delete S.locked[e]);
      return (syncCarried(), c);
    })(ascend)));
let carT = 0;
function boot65() {
  if ((boot64(), !S.carriedN)) {
    S.carriedN = {};
    for (const e of S.carried || []) S.carriedN[e] = Math.max(1, equippedN(e));
  }
  if (!S.lifetime.carryFix) {
    S.lifetime.carryFix = !0;
    for (const e in S.carriedN) delete S.locked[e];
  }
  (syncCarried(), (UI.force = !0), render());
}
tickCore = ((e) =>
  function (r) {
    (e(r), (carT += r), carT >= 2 && ((carT = 0), syncCarried()));
  })(tickCore);
//# sourceURL=ext65.js
