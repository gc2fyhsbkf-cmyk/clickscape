"use strict";
{
  const a = [
      ["pike", "Pike", "#7a8a5a", 35, 8],
      ["eel", "Eel", "#5a5a3a", 42, 9],
      ["carp", "Carp", "#c8903a", 50, 10],
      ["perch", "Perch", "#8aa04a", 58, 10],
      ["mackerel", "Mackerel", "#4a7aa8", 65, 11],
      ["bass", "Bass", "#5a6a7a", 72, 11],
      ["halibut", "Halibut", "#b8a888", 80, 12],
      ["grouper", "Grouper", "#8a5a4a", 88, 12],
      ["marlin", "Marlin", "#2a4a8a", 92, 13],
    ],
    r = [
      ["fs_marsh", "🌾 Reedy Marsh", 35, 14, ["pike", "eel"]],
      ["fs_stream", "❄️ Cold Stream", 50, 16, ["carp", "perch"]],
      ["fs_cliffs", "🪨 Sea Cliffs", 65, 18, ["mackerel", "bass"]],
      ["fs_bay", "🌊 Deep Bay", 80, 20, ["halibut", "grouper"]],
      ["fs_reef", "⛈️ Stormy Reef", 92, 22, ["marlin"]],
    ],
    mkA = (a) => {
      if (ACTIONS[a.id]) return ACTIONS[a.id];
      const r = A7({ xp: 10, ...a, lvl: a._L, _E: a._L, _s: a._s || 0 });
      return ((r._L = a._L), (r._s = a._s || 0), (r._E = a._L), r);
    };
  a.forEach(([a, r, s, e, t], _) => {
    (ITEMS["raw_" + a] || item("raw_" + a, `Raw ${r}`, Math.round(22 + 14 * _), { cat: "fish", kind: "fish", tint: s }),
      ITEMS[a] || item(a, r, Math.round(40 + 24 * _), { cat: "food", kind: "cookedfish", tint: s, heal: t }),
      mkA({ id: `c_${a}`, st: "range", name: `Cook ${r}`, _L: e, hp: 12, inp: { ["raw_" + a]: 1 }, out: { [a]: 1 }, icon: a }));
    try {
      ((SOURCES["raw_" + a] ||= []).push(`Fishing ${e}`), (SOURCES[a] ||= []).push(`Cooking ${e}`));
    } catch (a) {}
  });
  const s = Object.fromEntries(a.map((a) => [a[0], a[3]]));
  for (const [a, e, t, _, i] of r)
    mkA({
      id: a,
      st: "fish",
      name: e,
      _L: t,
      hp: _,
      out: {},
      icon: "raw_" + i[0],
      spot: i.map((a, r) => ["raw_" + a, i.length > 1 ? (r ? 40 : 60) : 100, s[a]]),
    });
  const e = ACTIONS.fs_river;
  e &&
    ((e._s = 0),
    (e._L = 15),
    (e._E = 15),
    (e.lvl = 15),
    delete e._lock,
    (e.spot = e.spot.map(([a, r, s]) => [a, r, "raw_trout" === a ? 15 : 25])));
  const t = ACTIONS.c_salmon;
  if ((t && ((t._s = 0), (t._L = 25), (t._E = 25), (t.lvl = 25), delete t._lock), e)) {
    const a = mkA({ ...e, id: "fs_river_teeming", name: "🐟 Salmon Run", _L: 20, _s: 1, spot: e.spot.map(([a, r, s]) => [a, r, s, 2]) });
    ((a.spot = e.spot.map(([a, r, s]) => [a, r, s])),
      (a.bonus = [["raw_salmon", 0.25, 1]]),
      (a.variantOf = "fs_river"),
      (VAR_OF[a.id] = "fs_river"),
      (VARS.fs_river ||= []).push(a.id),
      VARS.fs_river.sort((a, r) => ACTIONS[a]._s - ACTIONS[r]._s || ACTIONS[a]._L - ACTIONS[r]._L));
  }
}
try {
  (applyStars(), recalc());
} catch (a) {}
//# sourceURL=ext142s.js
