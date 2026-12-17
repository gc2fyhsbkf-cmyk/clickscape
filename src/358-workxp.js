{
  const WX = { rate: new Map() },
    isBW = (a) => /^(bind_|work_)/.test(a?.id || "");
  function refRate(a) {
    const st = a.st,
      s = a._s0 ?? a._s ?? 0,
      L = a.lvl < 9999 ? a.lvl : a._L || 99,
      key = `${st}|${s}|${L}`;
    if (WX.rate.has(key)) return WX.rate.get(key);
    const r = [];
    for (const b of Object.values(ACTIONS)) {
      if (!b || b.st !== st || isBW(b) || b.retired || !(b.hp > 0) || !(b.xp > 0)) continue;
      if ((b._s0 ?? b._s ?? 0) !== s) continue;
      const bl = b.lvl < 9999 ? b.lvl : b._L || 99;
      bl > L || bl < L - 12 || r.push(b.xp / b.hp);
    }
    if (!r.length)
      for (const b of Object.values(ACTIONS))
        b && b.st === st && !isBW(b) && !b.retired && b.hp > 0 && b.xp > 0 && (b._s0 ?? b._s ?? 0) === s && r.push(b.xp / b.hp);
    if (!r.length)
      for (const b of Object.values(ACTIONS))
        b && !isBW(b) && !b.retired && b.hp > 0 && b.xp > 0 && (b._s0 ?? b._s ?? 0) === s && r.push(b.xp / b.hp);
    r.sort((x, y) => x - y);
    const v = r.length ? r[r.length >> 1] : 1;
    return (WX.rate.set(key, v), v);
  }
  function wxApply() {
    WX.rate.clear();
    const base = {};
    for (const a of Object.values(ACTIONS)) a && /^bind_/.test(a.id) && (base[a.id] = a.hp);
    for (const a of Object.values(ACTIONS)) {
      if (!isBW(a)) continue;
      let m,
        H = a.hp;
      if ((m = a.id.match(/^work_set_(.+)_w(\d)$/))) {
        const b = base["bind_" + m[1]];
        b && (H = b * (+m[2] + 1));
      } else if ((m = a.id.match(/^work_(.+)_w(\d)$/))) {
        const w1 = ACTIONS[`work_${m[1]}_w1`],
          h1 = w1 && (w1._wxH || w1.hp);
        h1 && (H = h1 * +m[2]);
      }
      a._wxH = a._wxH || (m && 1 === +m[2] && !/^work_set_/.test(a.id) ? a.hp : 0);
      const X = Math.round(H * refRate(a));
      (Object.defineProperty(a, "hp", { get: () => H, set() {}, configurable: !0, enumerable: !0 }),
        Object.defineProperty(a, "xp", { get: () => X, set() {}, configurable: !0, enumerable: !0 }));
    }
  }
  (setTimeout(() => {
    try {
      wxApply();
    } catch (e) {
      console.warn("workxp", e);
    }
  }, 120),
    (globalThis.wxApply = wxApply));
}
//# sourceURL=workxp.js
