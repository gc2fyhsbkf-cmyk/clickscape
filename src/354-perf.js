((ltApply = ((o) =>
  function (t) {
    const from = t?._mtDrops,
      before = t?.drops,
      r = o.apply(this, arguments);
    try {
      t && t.drops !== before && from && (t._ltFrom = from);
    } catch (e) {}
    return r;
  })(ltApply)),
  (mtRemap = function (force) {
    const top = mtUnlocked(),
      cap = MTX_METALS[Math.min(DT_N - 1, dtIdx(top) + 1)];
    for (const t of MONSTERS) {
      if (!t?.d0 || (S?.combat?.fighting && t === curMon())) continue;
      const own = metalAt(mTierD(t));
      let D,
        m = own;
      if (
        (dtIdx(m) > dtIdx(cap) && (m = cap),
        force || t._mtKey !== m + own || !(t.drops === t._mtDrops || (t._ltFrom && t._ltFrom === t._mtDrops)))
      ) {
        if (t._dp) D = [...dtKept(t), ...dtBuild(t, m, own)];
        else
          try {
            D = t.tierV > 0 ? tierDrops(t, t.tierV) : t.d0.map((x) => [...x]);
          } catch (e) {
            D = t.d0.map((x) => [...x]);
          }
        ((t.drops = D), (t._mtKey = m + own), (t._mtDrops = D), (t._ltFrom = null));
      }
    }
  }),
  (pzLoop = function (t) {
    PZ_RAF = 0;
    const e = document.querySelectorAll("canvas.pz-c");
    if (e.length) {
      if (!document.hidden && t - PZ_LAST > ("function" == typeof UI_IDLE && UI_IDLE() ? 200 : 40)) {
        PZ_LAST = t;
        for (const a of e)
          try {
            pzDraw(a, t);
          } catch (x) {}
      }
      PZ_RAF = requestAnimationFrame(pzLoop);
    }
  }));
var UI_IDLE_N = 0,
  UI_LAST_IN = Date.now();
const UI_IDLE = () => Date.now() - UI_LAST_IN > 3e4;
for (const ev of ["pointerdown", "keydown", "wheel", "touchstart", "scroll"])
  window.addEventListener(
    ev,
    () => {
      const was = UI_IDLE();
      if (((UI_LAST_IN = Date.now()), was))
        try {
          ((UI.force = !0), render(), liveUpdate());
        } catch (e) {}
    },
    { passive: !0, capture: !0 },
  );
ltRows = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      return Array.isArray(r) ? r.filter((d) => !/_w\d$/.test(String(d?.[0]))) : r;
    } catch (e) {
      return r;
    }
  })(ltRows);
try {
  for (const t of MONSTERS) t._glk = null;
  ltAll();
} catch (e) {}
//# sourceURL=perf.js
