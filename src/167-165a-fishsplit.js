const FW_WATERS = [
    ["pond", "🦆 Village Pond"],
    ["river", "🏞️ River"],
    ["lake", "❄️ Cold Lake"],
    ["cliffs", "🪨 Sea Cliffs"],
    ["ocean", "🌊 Open Ocean"],
  ],
  FW_FISH = [
    ["raw_shrimp", 1, 4, "pond"],
    ["raw_sardine", 5, 4, "pond"],
    ["raw_trout", 15, 13, "river"],
    ["raw_salmon", 25, 13, "river"],
    ["raw_pike", 35, 14, "river"],
    ["raw_eel", 42, 14, "river"],
    ["raw_carp", 50, 16, "lake"],
    ["raw_perch", 58, 16, "lake"],
    ["raw_mackerel", 65, 18, "cliffs"],
    ["raw_bass", 72, 18, "cliffs"],
    ["raw_halibut", 80, 20, "ocean"],
    ["raw_grouper", 88, 20, "ocean"],
    ["raw_marlin", 92, 22, "ocean"],
  ],
  FW_OLD = ["fs_pond", "fs_river", "fs_marsh", "fs_stream", "fs_cliffs", "fs_bay", "fs_reef"],
  FW_ID = (raw) => "fs_" + ("raw_shrimp" === raw ? "herring" : raw.replace(/^raw_/, ""));
for (const id of FW_OLD) ACTIONS[id] && ((ACTIONS[id].retired = !0), (ACTIONS[id]._fwOld = 1));
for (const v of Object.values(ACTIONS)) v && FW_OLD.includes(v.variantOf) && (v.retired = !0);
for (const [raw, L, hp, w] of FW_FISH) {
  if (!ITEMS[raw]) continue;
  const id = FW_ID(raw),
    nm = ITEMS[raw].name.replace(/^Raw\s+/i, "");
  ACTIONS[id] || A7({ id: id, st: "fish", name: nm, lvl: L, hp: hp, xp: 2 * hp, out: {}, spot: [[raw, 100, L]], icon: raw });
  const a = ACTIONS[id];
  ((a._L = L), (a._E = L), (a._s = 0), (a._water = w));
}
//# sourceURL=165a-fishsplit.js
