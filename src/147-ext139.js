"use strict";
const HEAT_ST = ["furnace", "anvil", "range"],
  HEAT_DECAY = 100 / 240;
((SKILLS.darkmagic.name = "Stoking"),
  Object.assign(STATIONS.fire, { name: "Forge firebox", verb: "Stoke", worker: "Stoker", upg: "Stoker's" }));
{
  const e = (STATION_ACTIONS.fire || []).filter((e) => e.inp && !VAR_OF?.[e.id]);
  for (const e of Object.values(ACTIONS)) "fire" === e.st && "string" == typeof e.name && (e.name = e.name.replace(/\bBurn\b/, "Stoke"));
  for (const t of Object.values(ACTIONS))
    if ("fire" === t.st) {
      const r = ACTIONS[VAR_OF?.[t.id] || t.id],
        i = Math.max(0, e.indexOf(r));
      t.heat = 6 * (1 + 0.18 * i) * (t.inp ? 1 : 1.6);
    }
}
rebrand = ((e) =>
  function (t) {
    return "string" == typeof (t = e(t))
      ? t
          .replace(/\bFiremaking\b/g, "Stoking")
          .replace(/\bFire pit\b/g, "Forge firebox")
          .replace(/\bFire Tenders?\b/g, (e) => (e.endsWith("s") ? "Stokers" : "Stoker"))
      : t;
  })(rebrand);
const heatNow = () => 0;
((STATIONS.furnace.worker = "Smelter"),
  (LAYOUT.fire = { hero: [0, 58], res: [24, 0, 70, 44], k: 5 }),
  (POSE2.fire = { tool: "shovel", two: 1, hand: [80, 90], tr: 76, a: "shovel" }));
const MAGPIE = {
  baby: ["Jackdaws", "Jackdaw nest"],
  eclectic: ["Magpies", "Magpie nest"],
  ninja: ["Shadow magpies", "Shadow magpie nest"],
  dragon: ["Ember magpies", "Ember magpie nest"],
  crystal: ["Crystal magpies", "Crystal magpie nest"],
};
for (const [e, [t, r]] of Object.entries(MAGPIE)) {
  const i = ITEMS[e + "_nestling_jar"];
  i && ((i.name = r), (i.kind = "nest"), (i.desc = `Shiny things a ${t.toLowerCase().replace(/s$/, "")} has hoarded. Open it for loot.`));
  for (const r of Object.values(ACTIONS))
    "hunt" === r.st &&
      r.out?.[e + "_nestling_jar"] &&
      (r.name = r.name
        .replace(/(\b[A-Z][a-z]+ )?(Implings|Smidges)$/i, (e) =>
          e.replace(/\b(Baby|Eclectic|Ninja|Dragon|Crystal|Demonic) (Implings|Smidges)$/i, t),
        )
        .replace(new RegExp(`\\b${e} implings\\b`, "i"), t));
  SOURCES?.[e + "_nestling_jar"] && (SOURCES[e + "_nestling_jar"] = ["Hunter: catch " + t.toLowerCase() + " · open the nest for loot"]);
}
rebrand = ((e) =>
  function (t) {
    return "string" == typeof (t = e(t))
      ? t
          .replace(/\b(Smidge|Impling) [Jj]ars?\b/g, "Nest")
          .replace(/\bimpling jars?\b/g, "nests")
          .replace(/\bImplings\b/g, "Magpies")
          .replace(/\bimplings\b/g, "magpies")
          .replace(/\bImpling\b/g, "Magpie")
          .replace(/\bimpling\b/g, "magpie")
      : t;
  })(rebrand);
const NEST_ICON = (e) =>
  `<svg viewBox="0 0 32 32" class="ico" aria-hidden="true"><path d="M4 17 Q16 31 28 17 Q16 21 4 17 Z" fill="#8a6234" stroke="#120d08" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 19 Q16 26 26 19 M8 22 Q16 27 24 22" stroke="#5a3a1e" stroke-width="1" fill="none"/><circle cx="12" cy="16" r="3.4" fill="#e8c040" stroke="#120d08" stroke-width="1"/><path d="M17 11 L21 15 L17 19 L13 15 Z" fill="${e}" stroke="#120d08" stroke-width="1"/><circle cx="22" cy="17" r="2.6" fill="#d8d8e0" stroke="#120d08" stroke-width="1"/><path d="M15 12 l1 -1" stroke="#fff" stroke-width="1"/></svg>`;
((itemIcon = ((e) =>
  function (t) {
    const r = /^([a-z]+)_nestling_jar/.exec(t || "");
    return r && MAGPIE[r[1]] ? NEST_ICON(ITEMS[t]?.tint || "#c83ad8") : e.apply(this, arguments);
  })(itemIcon)),
  (DRAW2.hunt = ((e) =>
    function (t, r, i, a) {
      const n = outId(t);
      if (!/nestling/.test(n || "")) return e(t, r, i, a);
      const s = LAYOUT.hunt.k,
        o = stepq(r, s),
        l = performance.now() / 1e3,
        c = r > (s - 1) / s ? (r - (s - 1) / s) * s : -1,
        p = ITEMS[n]?.tint || "#c83ad8",
        d = 44 + 10 * Math.sin(1.3 * l) * (1 - o),
        g = a - 5 - 3 * Math.abs(Math.sin(5 * l)),
        h = Math.cos(1.3 * l) >= 0 ? 1 : -1,
        m = `<g transform="translate(${d.toFixed(1)} ${g.toFixed(1)}) scale(${h} 1)"><path d="M-6 -1 L-15 -4 L-14 -1 L-6 1 Z" fill="#1a1a22" ${RK_(0.8)}/><ellipse rx="6" ry="4" fill="#1a1a22" ${RK_(1)}/><path d="M-3 0 Q1 4 5 0 Q1 2 -3 0 Z" fill="#f4f4f4"/><path d="M-4 -2 Q0 -4 3 -2" stroke="${p}" stroke-width="1.6" fill="none"/><circle cx="5" cy="-3" r="2.8" fill="#1a1a22" ${RK_(0.9)}/><circle cx="6" cy="-3.6" r=".7" fill="#fff"/><path d="M7.6 -3 l2.4 .7 l-2.4 .6 Z" fill="#2a2a2a"/><path d="M-1 4 L-1 6 M2 4 L2 6" stroke="#2a2018" stroke-width="1"/>${c < 0 && o > 0.3 ? '<circle cx="8" cy="-1" r="1.4" fill="#e8c040"/>' : ""}</g>`;
      return (
        `<path d="M0 ${a} q20 -4 40 0 t56 0" fill="none" stroke="#3a6a2a" stroke-width="2"/>${c < 0 ? m : ""}` +
        (c >= 0 ? RIC(n, d - 30 * c, g - 18 * Math.sin(c * Math.PI), 11, c > 0.85 ? 6 * (1 - c) : 1) : "")
      );
    })(DRAW2.hunt)),
  (RES_DRAW.hunt = DRAW2.hunt));
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext139.js
