"use strict";
((viewSkill = ((e) =>
  function () {
    let o = e();
    return "fishing" !== UI.skill
      ? o
      : o.replace(/(data-act="target" data-st="fish" data-id="(fs_[a-z]+)">)([\s\S]*?)(<span class="ar-info")/g, (e, o, a, r, t) => {
          const n = ACTIONS[a];
          if (!n?.spot) return e;
          return (
            o +
            r.replace(
              /<span class="ar-loot">Catches: [\s\S]*?<\/span><\/span>/,
              `<span class="ar-loot">Catches: ${n.spot.map(([e, o, a]) => `<span class="fish-cnt ${LV.fishing >= a ? "" : "locked-fish"}" title="${esc(ITEMS[e].name)} (level ${a})">${itemIcon(e)}<small data-count="${e}">${fmt(have(e))}</small></span>`).join("")}</span></span>`,
            ) +
            t
          );
        });
  })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)));
const TV = {
    man: [
      [2, 9],
      [
        ["bronze_dagger", 0.04, 1, 1],
        ["bronze_arrow", 1 / 8, 3, 10],
        ["cowhide", 1 / 12, 1, 1],
        ["feather", 1 / 6, 2, 8],
        ["potato_seed", 0.1, 1, 2],
      ],
    ],
    farmer: [
      [6, 16],
      [
        ["potato_seed", 0.5, 1, 3],
        ["flax_crop_seed", 1 / 3, 1, 3],
        ["cabbage_seed", 0.2, 1, 2],
        ["onion_seed", 1 / 6, 1, 2],
        ["tomato_seed", 1 / 8, 1, 2],
      ],
    ],
    master_farmer: [
      [10, 30],
      [
        ["seedtable", 1, 1, 1],
        ["halowort_seed", 1 / 60, 1, 1],
        ["briarrose_seed", 1 / 180, 1, 1],
        ["strawberry_seed", 1 / 8, 1, 3],
      ],
    ],
    guard_pp: [
      [18, 45],
      [
        ["iron_dagger", 0.05, 1, 1],
        ["iron_arrow", 1 / 6, 5, 15],
        ["iron_bar", 1 / 12, 1, 2],
        ["steel_bolts", 1 / 15, 3, 8],
        ["chaos_glyphstone", 0.1, 2, 6],
      ],
    ],
    knight: [
      [35, 80],
      [
        ["steel_dagger", 0.04, 1, 1],
        ["steel_bar", 0.1, 1, 3],
        ["steel_arrow", 1 / 6, 5, 15],
        ["law_glyphstone", 1 / 12, 1, 4],
        ["cut_sapphire", 1 / 30, 1, 1],
      ],
    ],
    paladin: [
      [60, 130],
      [
        ["fire_orb", 1 / 40, 1, 1],
        ["bluesteel_bar", 0.1, 1, 3],
        ["prayer_potion", 0.04, 1, 1],
        ["nature_glyphstone", 1 / 8, 2, 8],
        ["cut_emerald", 1 / 30, 1, 1],
        ["bluesteel_bolts", 1 / 12, 4, 12],
      ],
    ],
    hero: [
      [200, 320],
      [
        ["diamond", 0.02, 1, 1],
        ["bloodstone", 0.005, 1, 1],
        ["wine_of_mortis", 1 / 30, 1, 1],
        ["ancientmetal_bar", 0.1, 1, 2],
        ["death_glyphstone", 0.1, 2, 6],
        ["gold_bar", 1 / 8, 1, 3],
        ["super_attack", 1 / 40, 1, 1],
      ],
    ],
    elf: [
      [280, 360],
      [
        ["crystal_shard", 1 / 40, 1, 1],
        ["bloodstone", 0.01, 1, 1],
        ["cut_diamond", 1 / 30, 1, 1],
        ["magic_potion", 1 / 30, 1, 1],
        ["nature_glyphstone", 1 / 6, 5, 15],
        ["volcanic_arrow", 0.1, 5, 15],
      ],
    ],
    obsidianfolk: [
      [150, 600],
      [
        ["shadowgem", 5e-4, 1, 1],
        ["cut_ruby", 0.05, 1, 1],
        ["cut_diamond", 1 / 40, 1, 1],
        ["volcanic_bar", 0.04, 1, 1],
        ["blood_glyphstone", 1 / 12, 2, 8],
        ["coal", 1 / 4, 5, 20],
      ],
    ],
  },
  TV_EXTRA = {
    elf_lord: [
      ["volcanic_bar", 1 / 12, 1, 2],
      ["magic_logs", 1 / 8, 2, 5],
      ["death_glyphstone", 1 / 6, 4, 12],
      ["magic_potion", 0.04, 1, 1],
    ],
    rift_merchant: [
      ["primal_bar", 1 / 12, 1, 2],
      ["spirit_essence", 1 / 4, 5, 20],
      ["emagic_logs", 0.1, 1, 4],
      ["echo_shard", 1 / 300, 1, 1],
    ],
    star_sprite: [
      ["void_bar", 1 / 15, 1, 2],
      ["star_shard", 1 / 60, 1, 1],
      ["starwood_logs", 0.1, 1, 3],
    ],
  };
for (const e of METAL_TIERS.slice(2))
  TV_EXTRA[e + "_mark"] = [
    [e + "_ore", 1 / 6, 1, 3],
    [e + "_bar", 1 / 15, 1, 2],
    [e + "_logs", 1 / 8, 2, 5],
  ];
const UNIV = (e) => (e >= 80 ? [["cut_bloodstone", 1 / 400, 1, 1]] : e >= 40 ? [["ruby", 1 / 150, 1, 1]] : [["sapphire", 1 / 120, 1, 1]]);
!(function () {
  for (const e of STATION_ACTIONS.thieve || []) {
    const o = e.thieve;
    if (!o) continue;
    const a = e.id.replace(/^t_/, ""),
      r = TV[a];
    r
      ? ((o.coins || r[0]) && (o.coins = r[0]), (o.loot = r[1].filter(([e]) => "seedtable" === e || "gemtable" === e || ITEMS[e])))
      : o.coins && o.coins[0] === o.coins[1] && (o.coins = [Math.round(0.6 * o.coins[0]), Math.round(1.5 * o.coins[1])]);
    for (const e of TV_EXTRA[a] || []) ITEMS[e[0]] && !o.loot.some((o) => o[0] === e[0]) && o.loot.push(e);
    for (const a of UNIV(e.lvl)) ITEMS[a[0]] && !o.loot.some((e) => e[0] === a[0]) && o.loot.push(a);
  }
})();
for (const e of STATION_ACTIONS.thieve || []) e.thieve?.loot && "function" == typeof deRune && deRune(e.thieve.loot);
function boot76() {
  (boot75(), (UI.force = !0), render());
}
//# sourceURL=ext76.js
