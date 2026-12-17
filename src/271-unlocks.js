const UL = {
  w_logs: 1,
  w_oak_logs: 15,
  w_ash_logs: 30,
  w_elm_logs: 45,
  w_cedar_logs: 60,
  w_ironwood_logs: 75,
  w_redwood_logs: 90,
  f_logs: 1,
  f_oak_logs: 15,
  f_ash_logs: 30,
  f_elm_logs: 45,
  f_cedar_logs: 60,
  f_ironwood_logs: 75,
  f_redwood_logs: 90,
  sw_plank: 1,
  sw_oak_plank: 15,
  sw_ash_plank: 30,
  sw_elm_plank: 45,
  sw_cedar_plank: 60,
  sw_ironwood_plank: 75,
  sw_redwood_plank: 90,
  fl_shafts_logs: 1,
  fl_shafts_oak_logs: 15,
  fl_shafts_ash_logs: 30,
  fl_shafts_elm_logs: 45,
  fl_shafts_cedar_logs: 60,
  fl_shafts_ironwood_logs: 75,
  fl_shafts_redwood_logs: 90,
  fl_iron_arrow: 15,
  fs_pond: 1,
  fs_river: 15,
  fs_marsh: 30,
  fs_stream: 45,
  fs_cliffs: 60,
  fs_bay: 75,
  fs_reef: 90,
  h_swift: 1,
  h_baby_imp: 10,
  h_wagtail: 20,
  h_heron: 32,
  h_hare: 46,
  h_fox: 58,
  h_otter: 68,
  h_wolf: 80,
  h_bear: 90,
  gl_fire_1: 1,
  gl_frost_1: 8,
  gl_storm_1: 15,
  gl_earth_1: 22,
  gl_light_1: 32,
  gl_shadow_1: 48,
  gl_ring_of_protection: 40,
  gl_bundle: 52,
  gl_necklace_of_warding: 66,
  gl_runed_staff: 82,
  h_pot_guard_1: 1,
  m_iron_ore: 10,
  m_silver_ore: 20,
  m_coal: 30,
  m_gold_ore: 40,
  m_gem_rock: 60,
  m_ruby_vein: 85,
  m_diamond_vein: 95,
};
function ulApply() {
  let ch = !1;
  for (const [id, L] of Object.entries(UL)) {
    const a = ACTIONS[id];
    if (!a || a.retired) continue;
    const sk = STATIONS[a.st]?.skill;
    let rk = 0;
    try {
      rk = rankOf(sk);
    } catch (e) {}
    0 !== rk || 0 !== (a._s0 ?? a._s ?? 0) || (a.lvl === L && a._L === L) || ((a.lvl = L), (a._L = L), (a._E = L), (ch = !0));
  }
  if (ch)
    try {
      (profSnapLine(), profBoostXP("x"));
    } catch (e) {}
  return ch;
}
((recalc = ((o) =>
  function () {
    try {
      ulApply();
    } catch (e) {}
    return o.apply(this, arguments);
  })(recalc)),
  (applyStars = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        ulApply();
      } catch (e) {}
      return r;
    })(applyStars)));
try {
  (ulApply(), profBoostXP());
} catch (e) {}
setTimeout(() => {
  try {
    (ulApply(), profBoostXP(), recalc(), (UI.force = !0));
  } catch (e) {}
}, 0);
//# sourceURL=unlocks.js
