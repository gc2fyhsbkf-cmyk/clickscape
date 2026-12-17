"use strict";
((FLAT_STAR.b = 8), (FLAT_STAR.g = 1.35));
const STAR_TRIM = {
    mining: [1, 1.213, 1.357, 1.427, 1.483, 1.483, 1.483],
    rooftop: [1, 0.86, 0.963, 0.824, 0.745, 0.745, 0.745],
    smithing: [1, 1.28, 1.432, 1.505, 1.564, 1.564, 1.564],
    brewing: [1, 0.914, 0.587, 0.617, 0.642, 0.642, 0.642],
    fishing: [1, 0.987, 1.024, 1.076, 1.118, 1.118, 1.118],
    thieving: [1, 1.067, 0.83, 0.652, 0.442, 0.222, 0.188],
    cooking: [1, 0.995, 1.114, 1.171, 1.217, 1.217, 1.217],
    prayer: [1, 0.384, 0.107, 0.074, 0.068, 0.06, 0.056],
    crafting: [1, 1.056, 0.977, 0.939, 0.976, 0.976, 0.976],
    darkmagic: [1, 1.28, 1.079, 1.134, 1.025, 1.025, 1.025],
    fletching: [1, 0.687, 0.513, 0.445, 0.462, 0.462, 0.462],
    woodcutting: [1, 1.138, 1.273, 1.338, 1.39, 1.39, 1.39],
    spellcraft: [1, 0.941, 0.745, 0.783, 0.814, 0.814, 0.814],
    farming: [1, 1.005, 1.081, 1.069, 1.076, 1.076, 1.076],
    construction: [1, 1.28, 0.686, 0.634, 0.659, 0.659, 0.659],
    hunter: [1, 0.923, 1.033, 1.085, 1.128, 1.128, 1.128],
  },
  STAR_TRIM_ON = !1;
gainXP = ((t) =>
  function (n, e) {
    return t.call(this, n, e);
  })(gainXP);
try {
  paceApply();
} catch (t) {}
const CB_XPS = new Set(["attack", "strength", "defence", "ranged", "magic", "health", "bosshunter"]);
gainXP = ((t) =>
  function (n, e) {
    try {
      if (!CBX_HIT && CB_XPS.has(n) && S?.combat?.fighting) {
        const t = curMon(),
          n = t?.lvl || 1;
        e *= 1 + Math.min(1, 0.95 * Math.log10(1 + n / 60));
      }
    } catch (t) {}
    return t.call(this, n, e);
  })(gainXP);
const PACE_TWEAK = { mining: 1 },
  PACE_TWEAK_DEF = 1.2,
  PACE_TWEAK_CB = 1.5;
function hdrMeasure(t) {
  if (!t || t.dataset.cpd) return;
  const n = t.style.transition,
    e = t.style.getPropertyValue("--cp");
  ((t.style.transition = "none"), t.style.setProperty("--cp", "0"));
  const c = t.offsetHeight;
  t.style.setProperty("--cp", "1");
  const i = t.offsetHeight;
  (t.style.setProperty("--cp", e || "0"),
    t.offsetHeight,
    (t.style.transition = n),
    (t.dataset.cpd = Math.max(0, c - i)),
    t.style.setProperty("--cpd", Math.max(0, c - i) + "px"));
}
((gainXP = ((t) =>
  function (n, e) {
    try {
      !S?.xp || !(n in S.xp) || (CBX_HIT && CB_XPS.has(n)) || (e *= CB_XPS.has(n) ? 1.5 : (PACE_TWEAK[n] ?? 1.2));
    } catch (t) {}
    return t.call(this, n, e);
  })(gainXP)),
  (hdrState = function (t, n, e) {
    const c = HDR[t],
      i = performance.now();
    return (i - c.t > 350 && (!c.on && n > 90 ? ((c.on = !0), (c.t = i)) : c.on && e <= 2 && ((c.on = !1), (c.t = i))), c.on);
  }),
  (cbhApply = ((t) =>
    function () {
      try {
        hdrMeasure(document.querySelector(".cb-sticky"));
      } catch (t) {}
      return t.apply(this, arguments);
    })(cbhApply)),
  (skhApply = ((t) =>
    function () {
      try {
        hdrMeasure(document.querySelector(".sk-sticky2"));
      } catch (t) {}
      return t.apply(this, arguments);
    })(skhApply)));
{
  const t = document.createElement("style");
  ((t.textContent = ".cb-sticky,.sk-sticky2{margin-bottom:calc(var(--cp,0) * var(--cpd,0px))}"), document.head.appendChild(t));
}
try {
  recalc();
} catch (t) {}
//# sourceURL=ext142i.js
