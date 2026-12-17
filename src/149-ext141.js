"use strict";
Object.assign(IMP_LOOT, {
  baby: [
    ["coins", 50, 300],
    ["feather", 10, 30],
    ["bronze_arrowtips", 5, 15],
    ["copper_ore", 2, 5],
    ["silver_ore", 1, 2],
    ["clue_easy", 1, 1, 0.05],
  ],
  eclectic: [
    ["coins", 300, 1500],
    ["sapphire", 1, 2],
    ["emerald", 1, 2],
    ["silver_bar", 2, 5],
    ["gold_bar", 1, 3],
    ["iron_arrowtips", 10, 30],
    ["clue_medium", 1, 1, 0.08],
  ],
  ninja: [
    ["coins", 600, 3e3],
    ["ruby", 1, 3],
    ["diamond", 1, 2],
    ["shadowgem", 1, 1, 0.01],
    ["volcanic_arrowtips", 20, 60],
    ["gold_bar", 2, 5],
    ["clue_hard", 1, 1, 0.08],
  ],
  dragon: [
    ["coins", 2e3, 7e3],
    ["cut_ruby", 2, 4],
    ["dragon_arrowtips", 20, 60],
    ["gold_bar", 5, 10],
    ["bloodstone", 1, 1, 0.1],
    ["clue_elite", 1, 1, 0.04],
  ],
  crystal: [
    ["coins", 4e3, 15e3],
    ["crystal_shard", 2, 6],
    ["cut_diamond", 2, 4],
    ["cut_bloodstone", 1, 2],
    ["shadowgem", 1, 1, 0.02],
    ["clue_elite", 1, 1, 0.08],
  ],
});
for (const e in IMP_LOOT) IMP_LOOT[e] = IMP_LOOT[e].filter((e) => "coins" === e[0] || ITEMS[e[0]]);
((toolSVG = ((e) =>
  function (r, o) {
    return "logshovel" === r
      ? e("shovel", o) +
          `<g transform="translate(0 -37) rotate(-90)"><rect x="-3" y="-6" width="6" height="12" rx="2" fill="#8a5a32" stroke="${RO_}" stroke-width="1"/><ellipse cx="0" cy="-6" rx="3" ry="1.4" fill="#d8a86a" stroke="${RO_}" stroke-width=".7"/></g>`
      : e(r, o);
  })(toolSVG)),
  (POSE2.fire = { tool: "logshovel", two: 1, hand: [80, 90], tr: 76, a: "shovel" }),
  (DRAW2.fire = ((e) =>
    function (r, o, t, i) {
      let a = e(r, o, t, i);
      const c = (o * LAYOUT.fire.k) % 1,
        l = heatNow() / 100;
      if (c > 0.78) {
        const e = (c - 0.78) / 0.22;
        a +=
          Array.from({ length: 7 }, (r, o) => {
            const t = -Math.PI / 2 + 0.32 * (o - 3),
              a = 3 + e * (10 + (o % 3) * 3);
            return `<circle cx="${(22 + Math.cos(t) * a).toFixed(1)}" cy="${(i - 16 + Math.sin(t) * a).toFixed(1)}" r="${(1.3 - 0.8 * e).toFixed(2)}" fill="${o % 2 ? "#ffd040" : "#ff8a2a"}" opacity="${(1 - e).toFixed(2)}"/>`;
          }).join("") +
          `<rect x="12" y="${i - 20}" width="20" height="12" rx="1" fill="#fff0a0" opacity="${(0.5 * (1 - e) * (0.4 + l)).toFixed(2)}"/>`;
      }
      return a;
    })(DRAW2.fire)),
  (RES_DRAW.fire = DRAW2.fire));
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext141.js
