Object.assign(PACE_SK, { smithing: 1.55, farming: 1.94, construction: 2.07, brewing: 1.01, prayer: 1.23 });
try {
  for (const st in STATION_ACTIONS)
    for (const a of STATION_ACTIONS[st] || []) {
      const sk = STATIONS[st]?.skill;
      a &&
        sk in PACE_SK &&
        a._xpr > 0 &&
        a.xp === a._finXp &&
        ((a._finXp = Math.round(a._xpr * a.hp * XPF(a.lvl) * PACE_SK[sk] * PACE_ALL * 10) / 10), (a.xp = a._finXp));
    }
} catch (e) {}
{
  const LP = { gb_pick_1: "bronze_lockpick", gb_pick_2: "ferrous_lockpick", gb_pick_3: "gold_lockpick" };
  itemIcon = ((o) =>
    function (id) {
      const a = "string" == typeof id && LP[id];
      return a
        ? `<svg viewBox="0 0 64 64" class="ico" aria-hidden="true"><image href="${artURL(`art/t/${a}.webp`)}" x="0" y="0" width="64" height="64" onerror="artRetry(this)"/></svg>`
        : o.apply(this, arguments);
    })(itemIcon);
  try {
    for (const k in _iconCache) delete _iconCache[k];
  } catch (e) {}
}
//# sourceURL=pace3.js
