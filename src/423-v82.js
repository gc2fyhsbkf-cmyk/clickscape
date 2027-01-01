const ART_OWN = new Set(["mysterious_pickaxe"]);
// v14.82 (Daniel 21 Dec)
// 1) Mysterious Pickaxe / Rod / Hatchet: the riddle box jackpot. The best ★0 tool (between Gold and the ★1 Steel), no level
//    needed, never from a tool shed. Worth 3B. Art pending (checkerboard metal; the rod's handle) - gold art until then.
const MYST_TOOLS = [
  ["mysterious_pickaxe", "Mysterious Pickaxe", "pickaxe", "gold_pickaxe", "mining"],
  ["mysterious_rod", "Mysterious Rod", "rod", "gold_harpoon", "fishing"],
  ["mysterious_hatchet", "Mysterious Hatchet", "hatchet", "gold_hatchet", "woodcutting"],
];
try {
  for (const [id, name, slot, g, sk] of MYST_TOOLS) {
    const G = ITEMS[g];
    if (!G) continue;
    item(id, name, 3e9, {
      cat: "tool",
      kind: G.kind,
      slot: slot,
      tier: 3.25,
      mult: 2.5,
      atk: 0,
      str: 0,
      def: 0,
      req: { [sk]: 1 },
      _star: 0,
      desc: `A ${slot === "rod" ? "rod" : slot} from the bottom of a Riddle Box. Better than Gold, and it needs no level. No shed makes one.`,
    });
    ITEMS[id].blurb = ITEMS[id].desc;
    ITEMS[id]._req = { [sk]: 1 };
    TOOL_RANK[id] = 2.5; // Gold is 2, Steel (★1) is 3
    ITEM_ART[id] = ART_OWN.has(id) ? { v: 1 } : { v: 1, as: g }; // own art where it exists (Higgsfield)
  }
} catch (e) {
  console.warn("mysterious tools", e);
}
const MYST_ODDS = { elite: 1 / 1000, hard: 1 / 4000 };
rollCasket = ((o) =>
  function (t) {
    const r = o.apply(this, arguments);
    try {
      if (Math.random() < (MYST_ODDS[t] || 0)) {
        const T = MYST_TOOLS.filter((x) => ITEMS[x[0]]),
          id = T[Math.floor(Math.random() * T.length)][0];
        add(id, 1);
        logItem(id, 1);
        toast(`JACKPOT! ${ITEMS[id].name} (worth ${fmt(ITEMS[id].value)})`);
      }
    } catch (e) {}
    return r;
  })(rollCasket);

// 2) Totems: carved in Woodworking from 2 planks of their wood (were 1 log), used in house builds and still Dark Magic fodder.
const TOTEM_PLANK = {};
try {
  const plankOf = {};
  for (const a of STATION_ACTIONS.sawmill || []) {
    const i = a && !a.retired && Object.keys(a.inp || {}),
      o = a && Object.keys(a.out || {})[0];
    i && 1 === i.length && o && ITEMS[o] && (plankOf[i[0]] ||= o);
  }
  for (const id of "undefined" != typeof DM_TOTEMS ? DM_TOTEMS : []) {
    const log = id.replace(/^totem_/, ""),
      pl = plankOf[log],
      A = ACTIONS[`fl_totem_${log}`];
    if (!pl || !A) continue;
    // locked, and a fresh object each read: a later pass rewrote the count in place back to 1
    Object.defineProperty(A, "inp", { get: () => ({ [pl]: 2 }), set() {}, configurable: !0, enumerable: !0 });
    TOTEM_PLANK[pl] = id;
    ITEMS[id].desc = ITEMS[id].blurb = `Carved from two ${ITEMS[pl].name.toLowerCase()}s. House builds need them; Dark Magic melts them for animus.`;
  }
  const T = SM_TABS.fletch?.find((t) => "totems" === t[0]);
  T && (T[4] = "Carve a totem from 2 planks. House builds use them, and Dark Magic melts them for animus.");
} catch (e) {
  console.warn("plank totems", e);
}
hxNeeds = ((o) =>
  function (L) {
    const n = o.apply(this, arguments);
    try {
      const pl = Object.keys(n.inp).find((k) => TOTEM_PLANK[k]);
      pl && (n.inp[TOTEM_PLANK[pl]] = Math.ceil(n.inp[pl] / 10)); // each house step: 1 totem per 10 planks, same wood
    } catch (e) {}
    return n;
  })(hxNeeds);
//# sourceURL=v82.js
