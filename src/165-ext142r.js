"use strict";
{
  const o = [
      ["ash", "Ash", 30, "#c8b088", 12, 20, 5],
      ["elm", "Elm", 45, "#8a6a4a", 14, 21, 6],
      ["cedar", "Cedar", 60, "#b0603a", 16, 22, 7],
      ["ironwood", "Ironwood", 75, "#5a5a62", 18, 23, 8],
      ["redwood", "Redwood", 90, "#a8322a", 20, 24, 10],
    ],
    t = ITEMS.oak_logs,
    s = ITEMS.oak_longbow,
    a = ITEMS.oak_plank,
    mkA = (o) => {
      if (ACTIONS[o.id]) return ACTIONS[o.id];
      const t = A7({ xp: 10, icon: Object.keys(o.out)[0], ...o, lvl: o._L, _E: o._L, _s: o._s || 0 });
      return ((t._L = o._L), (t._s = o._s || 0), (t._E = o._L), t);
    },
    varOf = (o, t) => {
      ((t.variantOf = o),
        (VAR_OF[t.id] = o),
        (VARS[o] ||= []).includes(t.id) || VARS[o].push(t.id),
        VARS[o].sort((o, t) => ACTIONS[o]._s - ACTIONS[t]._s || ACTIONS[o]._L - ACTIONS[t]._L));
    };
  o.forEach(([o, _, e, n, r, l, i], d) => {
    const h = `${o}_logs`,
      S = `${o}_bow`,
      c = `${o}_plank`;
    (ITEMS[h] || item(h, `${_} Logs`, Math.round(t.value * (1.6 + 0.7 * d)), { cat: "log", kind: t.kind, tint: n }),
      ITEMS[S] ||
        item(S, `${_} Bow`, Math.round(s.value * (1.4 + 0.4 * d)), {
          ...s,
          id: S,
          name: `${_} Bow`,
          tint: n,
          ratk: l,
          req: { ranged: i },
          _req: void 0,
          _star: void 0,
          ammoCap: 3 + Math.floor(d / 2),
        }),
      delete ITEMS[S]._req,
      delete ITEMS[S]._star,
      a && !ITEMS[c] && item(c, `${_} Plank`, Math.round(a.value * (1.5 + 0.6 * d)), { cat: a.cat, kind: a.kind, tint: n }),
      mkA({ id: `w_${h}`, st: "forest", name: `${_} Tree`, _L: e, hp: r, out: { [h]: 1 } }),
      mkA({
        id: `fl_shafts_${h}`,
        st: "fletch",
        name: `Arrow Shafts (${_} Logs)`,
        _L: e,
        hp: r,
        inp: { [h]: 1 },
        out: { arrow_shaft: 30 + 10 * (d + 1) },
      }),
      mkA({ id: `fl_${S}`, st: "fletch", name: `${_} Bow`, _L: e + 3, hp: r, inp: { [h]: 1, bowstring: 1 }, out: { [S]: 1 } }),
      STATIONS.sawmill && mkA({ id: `sw_${c}`, st: "sawmill", name: `${_} Plank`, _L: e, hp: r, inp: { [h]: 1 }, out: { [c]: 1 } }),
      STATIONS.fire &&
        ACTIONS.f_oak_logs &&
        mkA({ id: `f_${h}`, st: "fire", name: `Stoke ${_} Logs`, _L: e, hp: r, inp: { [h]: 1 }, out: { ashes: 1 } }));
    try {
      ((SOURCES[h] ||= []).push(`Woodcutting ${e} (${_} Tree)`), (SOURCES[S] ||= []).push(`Fletching ${e + 3}`));
    } catch (o) {}
  });
  const _ = ACTIONS.fl_steel_arrow;
  _ &&
    ((_._s = 0),
    (_._L = 35),
    (_._E = 35),
    (_.lvl = 35),
    delete _._lock,
    [
      [75, 5],
      [90, 8],
    ].forEach(([o, t], s) =>
      varOf(
        "fl_steel_arrow",
        mkA({
          ..._,
          id: `fl_steel_arrow_b${s + 1}`,
          name: `Steel Arrows ×${t}`,
          _L: o,
          _s: 0,
          inp: scaleQ(_.inp, t),
          out: scaleQ(_.out, t),
          hp: _.hp * t,
        }),
      ),
    ));
  const e = ACTIONS.w_oak_logs;
  e && varOf("w_oak_logs", mkA({ id: "w_old_spruce", st: "forest", name: "Old Spruce", _L: 20, _s: 1, hp: e.hp, out: { oak_logs: 2 } }));
  const n = ACTIONS.w_ash_logs;
  n &&
    ITEMS.bird_nest &&
    varOf(
      "w_ash_logs",
      mkA({
        id: "w_ancient_ash",
        st: "forest",
        name: "Ancient Ash",
        _L: 35,
        _s: 2,
        hp: n.hp,
        out: { ash_logs: 2 },
        bonus: [["bird_nest", 0.05, 1]],
      }),
    );
}
try {
  (applyStars(), recalc());
} catch (o) {}
//# sourceURL=ext142r.js
