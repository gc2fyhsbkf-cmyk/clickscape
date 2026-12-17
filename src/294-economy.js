const CB_COIN_K = 0.35,
  CB_DROP_K = 0.4,
  CB_RARE = 0.005;
((killMonster = ((o) =>
  function (t) {
    if (!t || !t.drops) return o.apply(this, arguments);
    const d0 = t.drops,
      c0 = t.coins;
    try {
      return (
        (t.drops = d0.map((d) => (d[1] >= 1 || d[1] <= 0.005 ? d : [d[0], 0.4 * d[1], d[2], d[3]]))),
        c0 && (t.coins = [Math.max(1, Math.round(0.35 * c0[0])), Math.max(1, Math.round(0.35 * c0[1]))]),
        o.apply(this, arguments)
      );
    } finally {
      ((t.drops = d0), (t.coins = c0));
    }
  })(killMonster)),
  (viewHouse = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        return h.replace(/<div class="panel"><h3>⛲ Wishing well[\s\S]*?(?=<div class="panel|$)/, "");
      } catch (e) {
        return h;
      }
    })(viewHouse)));
//# sourceURL=economy.js
