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
function boot66() {
  boot65();
}
((killMonster = ((t) =>
    function () {
      CHEST_NEW = !1;
      const n = t.apply(this, arguments);
      if (CHEST_NEW && !OFF) {
        lastLoot = '<span class="y">🎁 A loot chest! Tap the chest to see what\'s inside</span>';
        const t = document.querySelector('[data-live="killloot"]');
        t && (t.innerHTML = `<small class="muted">Last kill:</small> ${lastLoot}`);
      }
      return ((CHEST_NEW = !1), n);
    })(killMonster)));
//# sourceURL=ext66.js
