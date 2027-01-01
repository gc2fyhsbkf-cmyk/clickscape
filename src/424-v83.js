// v14.83 (Daniel 21 Dec): the rest of the riddle box jackpot table. Rolled once per box opened, after the normal loot.
//              Easy    Medium  Hard    Elite
// Coin pot     1/200   1/150   1/100   1/60    10k / 30k / 100k / 300k coins
// Notes crate  1/250   1/200   1/150   1/80    1 / 2 / 3 / 5 Research Notes
// Golden box   -       1/2000  1/800   1/300   Golden Riddle Box: opens into 5 Elite rewards (each can roll the jackpot again)
// Mysterious tool (423-v82.js): Hard 1/4000, Elite 1/1000
const RJ = {
  pot: { easy: [1 / 200, 1e4], medium: [1 / 150, 3e4], hard: [1 / 100, 1e5], elite: [1 / 60, 3e5] },
  notes: { easy: [1 / 250, 1], medium: [1 / 200, 2], hard: [1 / 150, 3], elite: [1 / 80, 5] },
  gold: { medium: 1 / 2000, hard: 1 / 800, elite: 1 / 300 },
};
try {
  item("golden_riddle_box", "Golden Riddle Box", 1e6, {
    cat: "misc",
    open: !0,
    desc: "A riddle box made of gold, from the bottom of another riddle box. Opens into five Elite rewards.",
  });
  ITEMS.golden_riddle_box.blurb = ITEMS.golden_riddle_box.desc;
  ITEM_ART.golden_riddle_box = { v: 1 }; // own art (Higgsfield, 31 Dec)
} catch (e) {}
rollCasket = ((o) =>
  function (t) {
    const r = o.apply(this, arguments);
    try {
      const p = RJ.pot[t],
        n = RJ.notes[t],
        g = RJ.gold[t];
      if (p && Math.random() < p[0]) (gainCoins(p[1]), toast(`💰 JACKPOT! A pot of <b>${fmt(p[1])}</b> coins.`, "rare", 5e3));
      if (n && ITEMS.research_notes && Math.random() < n[0])
        (add("research_notes", n[1]), logItem("research_notes", n[1]), toast(`📓 JACKPOT! A crate of <b>${n[1]}</b> Research Notes.`, "rare", 5e3));
      if (g && Math.random() < g)
        (add("golden_riddle_box", 1), logItem("golden_riddle_box", 1), toast(`✨ JACKPOT! A <b>Golden Riddle Box</b>.`, "rare", 6e3));
    } catch (e) {}
    return r;
  })(rollCasket);
openItem = ((o) =>
  function (id, n = 1) {
    if ("golden_riddle_box" !== id) return o.apply(this, arguments);
    n = Math.min(n, have(id));
    if (n <= 0) return;
    remove(id, n);
    for (let i = 0; i < 5 * n; i++)
      try {
        rollCasket("elite");
      } catch (e) {}
    toast(`✨ ${n > 1 ? n + " Golden Riddle Boxes" : "The Golden Riddle Box"} opened: ${5 * n} Elite rewards are in your bank.`, "rare", 5e3);
    UI.force = !0;
  })(openItem);
//# sourceURL=v83.js

// Gem dust in Brewing (Daniel 22 Dec): tier 2 slayer oils and lacquers take 1 Emerald Dust, tier 3 take 1 Ruby Dust.
// Grinding emeralds moved from Brewing 45 to 30 (XP scaled to match), under the first tier 2 oil (31). Mining feeds Brewing.
try {
  for (const a of STATION_ACTIONS.herb || []) {
    const m = a && /^h_(oil|lac)_[a-z]+_([23])$/.exec(a.id);
    if (!m) continue;
    const dust = "2" === m[2] ? "emerald_dust" : "ruby_dust",
      base = { ...a.inp };
    Object.defineProperty(a, "inp", { get: () => ({ ...base, [dust]: 1 }), set() {}, configurable: !0, enumerable: !0 });
  }
} catch (e) {
  console.warn("gem dust", e);
}
// Sleepless Demon drops are rare valuables to sell: the table keeps their designed prices (Ancient Emblem 500k, Totem 1M,
// Statuette 3M, Relic 16M; Ether 30 a kill). Fox / Otter / Bear Camp Beds: 379-birdhouses.js.
try {
  for (const [id, as] of [["camp_bed_4", "camp_bed_2"], ["camp_bed_5", "camp_bed_2"], ["camp_bed_6", "camp_bed_3"]])
    ITEMS[id] && (ITEM_ART[id] = { v: 1, as: as }); // no art of their own yet
} catch (e) {}
// the new beds' work and XP are fixed (later passes re-derive both from a reference recipe)
try {
  for (const [id, hp, xp] of [["fl_camp_bed_4", 120, 2631], ["fl_camp_bed_5", 128, 3694], ["fl_camp_bed_6", 150, 6431]]) {
    const a = ACTIONS[id];
    if (!a) continue;
    const gx = () => xp,
      gh = () => hp;
    ((gx._xf = 1), (gx._xpr = 1));
    Object.defineProperty(a, "xp", { get: gx, set() {}, configurable: !0, enumerable: !0 });
    Object.defineProperty(a, "hp", { get: gh, set() {}, configurable: !0, enumerable: !0 });
  }
} catch (e) {}
// commissions: never offer (or keep) an item the clean-up deleted
try {
  COMM_POOL.splice(0, COMM_POOL.length, ...COMM_POOL.filter((id) => ITEMS[id]));
} catch (e) {}
commissions = ((o) =>
  function () {
    const t = (S.comm ||= []);
    for (let i = 0; i < t.length; i++) t[i] && !ITEMS[t[i].id] && (t[i] = null);
    return o.apply(this, arguments);
  })(commissions);
// v14.91: Sapphire Dust is cut (no recipe used it; one dust per tier: Emerald tier 2, Ruby tier 3, Diamond the Runed Staff).
// Its grinding recipe is retired here, so the fixed-number pass deletes it at load.
try {
  ACTIONS.h_grind_sapphire && (ACTIONS.h_grind_sapphire.retired = !0);
  delete ITEMS.sapphire_dust;
} catch (e) {}
