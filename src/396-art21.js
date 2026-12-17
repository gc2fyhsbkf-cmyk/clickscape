for (const id of "dusksteel_bar primal_bar void_bar ascended_bar exalted_bar divine_bar eternal_bar godforged_bar starmetal_bar voidsteel_bar primordial_bar celestial_core echo_shard leviathan_scale star_coral rift_essence raw_starlight_ray raw_ascended_fish raw_exalted_fish raw_divine_fish raw_eternal_fish raw_godforged_fish raw_starmetal_fish raw_voidsteel_fish ascended_pelt exalted_pelt divine_pelt eternal_pelt godforged_pelt starmetal_pelt voidsteel_pelt primordial_pelt silk silk_bolt blessed_silk sacred_silk hellfire_silk pt_iron_cloth pt_gold_cloth pt_steel_cloth pt_bluesteel_cloth pt_ancientmetal_cloth birch_plank redmaple_plank gb_torch gb_bedroll sunstone_shard cut_sunstone crushed_nest dragon_scale_dust dragon_arrowtips gt_symbol_gold".split(
  " ",
))
  ITEMS[id] && (ITEM_ART[id] = { v: 1 });
((itemIcon = ((o) =>
  function (id) {
    let h = o.apply(this, arguments);
    const m = /_arrow_(poison|hot|heavy)$/.exec(id || "");
    return (
      "gt_symbol_gold" === id && (h = h.replace(/ style="filter:[^"]*"/, "")),
      m && /<\/svg>$/.test(h)
        ? h.replace(/<\/svg>$/, `<image href="${artURL(`art/i/badge_${m[1]}.webp`)}" x="33" y="33" width="30" height="30"/></svg>`)
        : h
    );
  })(itemIcon)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent = `.gi-sk-fletching{background-image:url(${artURL("art/ui/s_woodworking.webp")})!important}`),
      document.head.appendChild(s));
  })());
try {
  UI.force = !0;
} catch (e) {}
//# sourceURL=art21.js
