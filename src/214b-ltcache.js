// v14.58 · the loot-tier table from the baked start-up cache, read at the innermost level so the passes wrapped around it
// still run, and with every part the full build makes (needs, rungs, rung wear), not just the needs.
ltNeedAll = ((o) =>
  function () {
    if (!LT_NEED_ON && !("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on))
      try {
        const c = JSON.parse(localStorage.getItem("clickscape_calc_cache") || "null");
        if (c && c.h === BUILD_HASH && c.lt && c.rung && c.rw && (c.ltT || 0) === (S?.trans?.count || 0)) {
          LT_RUNGS = ltRungs();
          if (LT_RUNGS.length === c.rw.length) {
            for (const k in LT_NEED) delete LT_NEED[k];
            for (const k in LT_RUNG) delete LT_RUNG[k];
            Object.assign(LT_NEED, c.lt);
            Object.assign(LT_RUNG, c.rung);
            LT_RUNGS.forEach((r, i) => (r.wear = c.rw[i]));
            LT_NEED_ON = !0;
            return;
          }
        }
      } catch (e) {}
    return o.apply(this, arguments);
  })(ltNeedAll);
