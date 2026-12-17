((starTick = function () {
  (S && S.star && ((S.star = null), "m_star" === S.target?.mine && (S.target.mine = S.prevMine || "m_copper_ore")),
    S && (S.nextStar = 1 / 0));
}),
  (starPanel = () => ""));
try {
  ((ACTIONS.m_star.retired = !0), (ACTIONS.m_star.lvl = 9999));
} catch (e) {}
try {
  const i = ACHIEVEMENTS.findIndex((a) => "star1" === (a.id || a[0]));
  i >= 0 && ACHIEVEMENTS.splice(i, 1);
} catch (e) {}
try {
  const i = STAR_SHOP.length;
  STAR_SHOP.splice(0, i);
} catch (e) {}
((STATIONS.stonecut = {
  skill: "construction",
  name: "Stone table",
  verb: "Cut",
  worker: "Mason",
  wicon: "🪨",
  wbase: 40,
  upg: "Mason's",
  tool: "saw",
}),
  (STATION_ACTIONS.stonecut ||= []));
for (const a of [...(STATION_ACTIONS.sawmill || [])])
  a &&
    /^sw_q_/.test(a.id) &&
    ((a.st = "stonecut"), STATION_ACTIONS.sawmill.splice(STATION_ACTIONS.sawmill.indexOf(a), 1), STATION_ACTIONS.stonecut.push(a));
globalThis.__ladDirty = !0;
try {
  STATION_ORDER.includes("stonecut") || STATION_ORDER.splice(STATION_ORDER.indexOf("sawmill") + 1, 0, "stonecut");
} catch (e) {}
try {
  SKILL_STATIONS.construction.includes("stonecut") || SKILL_STATIONS.construction.push("stonecut");
} catch (e) {}
try {
  HX_ST.stonecut = "lodge";
  const H = HX_HOUSES.find((h) => "lodge" === h[0]);
  H && !H[3].includes("stonecut") && H[3].push("stonecut");
} catch (e) {}
function stoneFix() {
  if (!S?.target) return;
  const open = (st) => (STATION_ACTIONS[st] || []).find((a) => a && !a.retired && !a._lock && a.lvl <= (LV.construction || 1));
  if (
    (/^sw_q_/.test(S.target.sawmill || "") &&
      ((S.target.stonecut ||= S.target.sawmill), (S.target.sawmill = open("sawmill")?.id || S.target.sawmill)),
    !S.target.stonecut || "stonecut" !== ACTIONS[S.target.stonecut]?.st)
  ) {
    const f = open("stonecut") || STATION_ACTIONS.stonecut[0];
    f && (S.target.stonecut = f.id);
  }
}
((ROOMS.construction.spots = [
  ["sawmill", 29, 72, "🪚 Saw bench"],
  ["stonecut", 64, 70, "🪨 Stone table"],
]),
  (ROOMS.construction.layers = () => [
    { f: ["art/f/carp/saw1.webp", "art/f/carp/saw2.webp"], box: [1.52, 20.29, 32.41, 61.22] },
    { f: ["art/f/carp/mason1.webp", "art/f/carp/mason2.webp"], box: [68.77, 12.29, 31.23, 72.15], dl: -600 },
  ]),
  (ROOM_OF.stonecut = "construction"),
  (FIELD.stonecut = { ...FIELD.sawmill, icon: "🪨", verb: "Cut", noun: "slab" }));
try {
  stoneFix();
} catch (e) {}
setTimeout(() => {
  try {
    (stoneFix(), starTick(), recalc(), (UI.force = !0));
  } catch (e) {}
}, 0);
//# sourceURL=stone.js
