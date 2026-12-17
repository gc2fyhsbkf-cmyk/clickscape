"use strict";
STARS_READY = !0;
try {
  ranksMigrate();
} catch (t) {
  console.warn(t);
}
try {
  const t = { bluesteel: "Bluesteel", ancientmetal: "Ancient", ancientmetal: "Ancient", volcanic: "Volcanic", volcanic: "Volcanic" };
  for (const n in ACTIONS) {
    const a = ACTIONS[n],
      e = Object.keys(a.out || {})[0],
      i = e && e.match(/^(mithril|adamantite|adamant|runite|rune)_/);
    i &&
      !/_glyphstone$/.test(e) &&
      "string" == typeof a.name &&
      (a.name = a.name.replace(/\b(Mithril|Adamantite|Adamant|Runite|Rune)\b/, t[i[1]]));
  }
  for (const n of METALS) t[n.id] && (n.name = t[n.id]);
} catch (t) {}
//# sourceURL=ext107.js
