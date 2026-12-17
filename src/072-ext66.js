"use strict";
let CHEST_DEFER = 0,
  CHEST_FX = [],
  CHEST_NEW = !1;
((fanLegend = ((t) =>
  function (n) {
    if (!CHEST_DEFER) return t.apply(this, arguments);
    CHEST_FX.push(["L", n]);
  })(fanLegend)),
  (fanBanner = ((t) =>
    function () {
      if (!CHEST_DEFER) return t.apply(this, arguments);
      CHEST_FX.push(["B", [...arguments]]);
    })(fanBanner)));
const playFx = (t) =>
  t.forEach(([t, n], s) =>
    setTimeout(
      () => {
        "L" === t ? fanLegend(n) : fanBanner(...n);
      },
      900 + 300 * s,
    ),
  );
function grantChest(t) {
  if (t?.pending) {
    ((t.pending = !1), t.coins && gainCoins(t.coins));
    for (const [n, s] of t.items || []) ITEMS[n] && add(n, s);
  }
}
const holdWrap = (t) =>
  function (n) {
    if (OFF) return t.apply(this, arguments);
    const s = (S.runChests ||= []);
    for (; s.length >= 30;) grantChest(s.shift());
    const e = s.length;
    let o;
    (CHEST_DEFER++, (CHEST_FX = []));
    try {
      o = t.apply(this, arguments);
    } finally {
      CHEST_DEFER--;
    }
    const l = CHEST_FX;
    if (((CHEST_FX = []), (S.runChests || []).length > e)) {
      const t = S.runChests[S.runChests.length - 1];
      t.coins && (S.coins = Math.max(0, S.coins - t.coins));
      for (const [n, s] of t.items || []) {
        const t = Math.min(s, have(n));
        t > 0 && remove(n, t);
      }
      ((t.pending = !0), (t.fx = l), (CHEST_NEW = !0));
    } else playFx(l);
    return o;
  };
function boot66() {
  boot65();
}
((raidKill = holdWrap(raidKill)),
  (barrowsKill = holdWrap(barrowsKill)),
  (killMonster = ((t) =>
    function () {
      CHEST_NEW = !1;
      const n = t.apply(this, arguments);
      if (CHEST_NEW && !OFF) {
        lastLoot = '<span class="y">🎁 A loot chest! Tap the chest to see what\'s inside</span>';
        const t = document.querySelector('[data-live="killloot"]');
        t && (t.innerHTML = `<small class="muted">Last kill:</small> ${lastLoot}`);
      }
      return ((CHEST_NEW = !1), n);
    })(killMonster)),
  (chestModal = ((t) =>
    function (n) {
      const s = S.runChests || [];
      if (!s.length) return t.apply(this, arguments);
      const e = n ? s.slice() : [s[0]],
        o = [];
      for (const t of e) (grantChest(t), t.fx?.length && (o.push(...t.fx), (t.fx = [])));
      const l = t.apply(this, arguments),
        a = $("#modal .chest-modal .tiny.muted");
      return (a && (a.textContent = "Added to your bank."), o.length && playFx(o), l);
    })(chestModal)));
//# sourceURL=ext66.js
