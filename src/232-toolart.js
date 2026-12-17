"use strict";
const TA_TIERS = ["bronze", "ferrous", "steel", "gold", "bluesteel", "ancient", "volcanic"],
  TA_METAL = { bronze: "bronze", iron: "ferrous", steel: "steel", bluesteel: "bluesteel", ancientmetal: "ancient", volcanic: "volcanic" },
  TA_ART = {},
  taTier = (g) => TA_TIERS[Math.min(6, Math.floor((7 * g) / 18))];
for (const id in ITEMS) {
  let m = id.match(/^(?:gt|mt)_(pickaxe|hatchet|rod|hammer|pan|hoe|pestle|lockpick|needle|knife|binoculars|saw|crucible|chisel)_(\d+)$/);
  m
    ? (TA_ART[id] = `${taTier(+m[2])}_${m[1]}`)
    : ((m = id.match(/^(bronze|iron|steel|mithril|adamant|rune)_(pickaxe|hatchet|harpoon)$/)),
      m && (TA_ART[id] = `${TA_METAL[m[1]]}_${"harpoon" === m[2] ? "rod" : m[2]}`));
}
itemIcon = ((orig) =>
  function (id) {
    const b = "string" == typeof id ? id.replace(/__q\d+$/, "") : id,
      a = "string" == typeof b && TA_ART[b];
    return a
      ? `<svg viewBox="0 0 64 64" class="ico" aria-hidden="true"><image href="${artURL(`art/t/${a}.webp`)}" x="0" y="0" width="64" height="64" onerror="artRetry(this)"/></svg>`
      : orig.apply(this, arguments);
  })(itemIcon);
//# sourceURL=toolart.js
