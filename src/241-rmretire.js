"use strict";
const RMR_OLD =
    /^(shortbow|longbow|(oak|willow|maple|mapleleaf|magic)_(short|long)bow|(ash|elm|cedar|ironwood|redwood)_bow|leather_(body|chaps|vambraces|coif|boots|gloves)|studded_(body|chaps)|(green|blue|red|black)_dhide_(body|chaps|vambraces)|mystic_(robe_top|robe_bottom|hat|gloves|boots)|wizard_(hat|robe|skirt)|gstaff_[1-7]|fire_battlestaff|mystic_fire_staff|staff_of_fire)$/,
  RMR_IDS = [];
for (const a of Object.values(ACTIONS)) {
  if (!a || a.rmg || a.retired || !["craft", "fletch", "runealtar"].includes(a.st)) continue;
  const root = ACTIONS[VAR_OF?.[a.id]] || ACTIONS[a.variantOf] || a;
  RMR_OLD.test(Object.keys(root.out || {})[0] || "") && RMR_IDS.push(a.id);
}
for (const id of RMR_IDS) gRetire(id);
(gPrune("craft"), gPrune("fletch"), gPrune("runealtar"));
{
  const price = (id) => Math.max(10, Math.round(1.5 * (ITEMS[id]?.value || 10))),
    put = (shop, ids) => {
      if (SHOP[shop])
        for (const id of ids)
          ITEMS[id] && !SHOP[shop].some((e) => e.id === id) && SHOP[shop].push({ id: id, price: price(id), base: price(id) });
    };
  for (const k in SHOP) Array.isArray(SHOP[k]) && (SHOP[k] = SHOP[k].filter((e) => !RMR_OLD.test(e.id)));
  const R = (m) => ["rbow", "r_coif", "r_body", "r_chaps", "r_vambs", "r_boots", "armguard"].map((k) => `rm_${m}_${k}`),
    G = (m) => ["mstaff", "m_hat", "m_robe", "m_skirt", "m_gloves", "m_boots", "tome"].map((k) => `rm_${m}_${k}`);
  (put("ranged", [...R("bronze"), ...R("iron")]),
    put("magic", [...G("bronze"), ...G("iron")]),
    put("supplies", ["rm_bronze_rbow", "rm_bronze_mstaff"]));
  for (const id in SOURCES)
    RMR_OLD.test(id) && (SOURCES[id] = (SOURCES[id] || []).filter((s) => !/^(Shop|Craft|Fletch|Glyphcraft|Crafting|Fletching)/.test(s)));
}
for (const st of ["craft", "fletch", "runealtar"]) {
  const t = S?.target?.[st];
  !t ||
    (ACTIONS[t] && !ACTIONS[t].retired) ||
    ((S.target[st] = (STATION_ACTIONS[st].find((a) => !a.retired && !a._lock && a.lvl <= (LV[STATIONS[st].skill] || 1)) || {}).id || null),
    S.prog && (S.prog[st] = 0));
}
globalThis.__ladDirty = !0;
try {
  ((USES = null), applyStars(), recalc());
} catch (e) {}
//# sourceURL=rmretire.js
