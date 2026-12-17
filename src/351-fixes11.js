{
  ((gbAttack = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        gbRun() && ((UI.force = !0), render());
      } catch (e) {}
      return r;
    })(gbAttack)),
    (gbChoose = ((o) =>
      function () {
        try {
          GB_DICE_KEEP = null;
        } catch (e) {}
        return o.apply(this, arguments);
      })(gbChoose)));
  const LV_SET = {},
    lv = (id, L) => {
      for (const k of [id, "a_" + id, "cr_" + id, "f_" + id]) if (ACTIONS[k]) return void (LV_SET[k] = L);
    },
    LV_BEFORE = {
      m_copper_ore: 1,
      m_tin_ore: 1,
      m_iron_ore: 35,
      m_silver_ore: 20,
      m_coal: 30,
      m_gold_ore: 40,
      s_bronze: 1,
      s_iron: 40,
      s_silver: 40,
      s_gold: 63,
      a_bronze_dagger: 1,
      a_bronze_hatchet: 11,
      a_bronze_scimitar: 8,
      a_bronze_pickaxe: 4,
      a_bronze_full_helm: 19,
      a_bronze_kiteshield: 20,
      a_bronze_platelegs: 19,
      a_bronze_platebody: 19,
      a_iron_dagger: 40,
      a_iron_hatchet: 42,
      a_iron_scimitar: 51,
      a_iron_pickaxe: 54,
      a_iron_full_helm: 33,
      a_iron_kiteshield: 59,
      a_iron_platelegs: 33,
      a_iron_platebody: 33,
      w_logs: 1,
      w_oak_logs: 15,
      f_logs: 1,
      f_oak_logs: 15,
      fi_shrimp: 1,
      fi_sardine: 8,
      c_chicken: 1,
      c_beef: 1,
      c_shrimp: 1,
      c_sardine: 1,
      c_trout: 11,
      c_salmon: 21,
      p_bones: 1,
      p_wolf_bones: 1,
      cr_bowstring: 20,
      cr_leather: 1,
      fl_bronze_arrow: 1,
      a_bronze_arrowtips: 8,
      fl_iron_arrow: 15,
      a_iron_arrowtips: 51,
      fl_shafts_logs: 1,
      fl_shafts_oak_logs: 15,
      t_man: 1,
      t_cake_stall: 7,
      a_bronze_harpoon: 12,
      a_iron_harpoon: 57,
      m_essence: 1,
      sw_plank: 1,
      sw_oak_plank: 15,
      h_swift: 1,
      h_baby_imp: 10,
      h_wagtail: 20,
      h_hare: 30,
      a_dfw_bronze: 28,
      a_dfw_iron: 55,
      fa_flax_crop: 1,
      pa_chicken_coop: 1,
      pa_cow_pen: 8,
      a_gold_dagger: 67,
      a_gold_scimitar: 75,
      a_gold_full_helm: 68,
      a_gold_kiteshield: 79,
      a_gold_platelegs: 68,
      a_gold_platebody: 68,
      c_trout_v3: 68,
      fa_veg: 1,
      fa_mherb_1: 9,
      c_veg_stew: 6,
      t_seed_stall_1: 14,
      h_pot_mend_1: 12,
      h_pot_spirit_1: 27,
      gl_fire_1: 1,
      gl_fire_2: 51,
      gl_fire_3: 75,
      gl_frost_1: 8,
      gl_frost_2: 51,
      gl_frost_3: 75,
      gl_storm_1: 15,
      gl_storm_2: 51,
      gl_storm_3: 75,
      gl_earth_1: 22,
      gl_earth_2: 51,
      gl_earth_3: 75,
      gl_light_1: 32,
      gl_light_2: 51,
      gl_light_3: 75,
      gl_shadow_1: 48,
      gl_shadow_2: 51,
      gl_shadow_3: 75,
      h_cauldron: 37,
      cr_silver_ring: 36,
      cr_silver_necklace: 46,
      cr_gold_ring: 63,
      cr_gold_necklace: 72,
      w_ash_logs: 30,
      fl_shafts_ash_logs: 30,
      sw_ash_plank: 30,
      f_ash_logs: 30,
      w_elm_logs: 45,
      fl_shafts_elm_logs: 45,
      sw_elm_plank: 45,
      f_elm_logs: 45,
      w_cedar_logs: 60,
      fl_shafts_cedar_logs: 60,
      sw_cedar_plank: 60,
      f_cedar_logs: 60,
      w_ironwood_logs: 75,
      fl_shafts_ironwood_logs: 75,
      sw_ironwood_plank: 75,
      f_ironwood_logs: 75,
      w_redwood_logs: 90,
      fl_shafts_redwood_logs: 90,
      sw_redwood_plank: 90,
      f_redwood_logs: 90,
      c_pike: 31,
      c_eel: 37,
      c_carp: 47,
      c_perch: 52,
      c_mackerel: 62,
      c_bass: 73,
      c_halibut: 78,
      c_grouper: 83,
      c_marlin: 93,
      fs_herring: 1,
      fs_sardine: 8,
      fs_trout: 16,
      fs_salmon: 23,
      fs_pike: 31,
      fs_eel: 38,
      fs_carp: 46,
      fs_perch: 53,
      fs_mackerel: 61,
      fs_bass: 68,
      fs_halibut: 76,
      fs_grouper: 83,
      fs_marlin: 91,
      p_feathers: 11,
      p_seeds: 16,
      p_incense: 26,
      p_sapphire: 37,
      p_emerald: 52,
      p_idol: 57,
      p_ruby: 68,
      p_herbseeds: 73,
      p_diamond: 83,
      p_grand: 93,
      t0_warrior: 20,
      t0_silver_stall: 27,
      t0_rogue: 33,
      t0_gem_stall: 40,
      t0_guard: 53,
      t0_squire: 59,
      t0_gold_stall: 72,
      t0_templar: 79,
      t0_champion: 92,
      h_heron: 42,
      h_otter: 54,
      h_fox: 66,
      h_wolf: 78,
      h_bear: 90,
      h_grind_sapphire: 29,
      h_grind_emerald: 47,
      h_grind_ruby: 60,
      h_grind_diamond: 68,
      h_ink: 20,
      h_salve: 83,
      gl_ring_of_protection: 40,
      gl_necklace_of_warding: 66,
      gl_runed_staff: 82,
      fa_wheat: 20,
      fa_berries: 35,
      fa_squash: 50,
      fa_apples: 65,
      fa_mushrooms: 80,
      fa_golden_wheat: 92,
      pa_sheep_fold: 25,
      pa_goat_pen: 45,
      pa_bee_hives: 60,
      pa_pig_sty: 75,
      c_bread: 16,
      c_berry_pie: 31,
      c_cheese: 42,
      c_squash_soup: 47,
      c_honey_cake: 57,
      c_apple_pie: 62,
      c_mushroom_stew: 78,
      c_golden_loaf: 93,
      cr_spin_wool: 40,
      m_gem_rock: 60,
      a_bronze_gauntlets: 19,
      a_bronze_sabatons: 19,
      a_iron_gauntlets: 33,
      a_iron_sabatons: 33,
      a_gold_gauntlets: 68,
      a_gold_sabatons: 68,
      p_holy_bronze: 16,
      p_holy_iron: 30,
      a_bronze_hammergt: 4,
      a_bronze_pangt: 4,
      a_bronze_hoegt: 4,
      a_bronze_pestlegt: 4,
      a_bronze_lockpickgt: 4,
      a_bronze_needlegt: 4,
      a_bronze_knifegt: 4,
      a_bronze_binocularsgt: 4,
      a_bronze_chiselgt: 4,
      a_bronze_sawgt: 4,
      a_bronze_cruciblegt: 4,
      a_iron_hammergt: 54,
      a_iron_pangt: 54,
      a_iron_hoegt: 54,
      a_iron_pestlegt: 54,
      a_iron_lockpickgt: 54,
      a_iron_needlegt: 54,
      a_iron_knifegt: 54,
      a_iron_binocularsgt: 54,
      a_iron_chiselgt: 54,
      a_iron_sawgt: 54,
      a_iron_cruciblegt: 54,
      cr_rm_bronze_r_coif: 19,
      cr_rm_bronze_r_body: 19,
      cr_rm_bronze_r_chaps: 19,
      cr_rm_bronze_r_vambs: 19,
      cr_rm_bronze_r_boots: 19,
      cr_rm_bronze_m_hat: 19,
      cr_rm_bronze_m_robe: 19,
      cr_rm_bronze_m_skirt: 19,
      cr_rm_bronze_m_gloves: 19,
      cr_rm_bronze_m_boots: 19,
      a_rm_bronze_limbs: 8,
      a_rm_bronze_staffhead: 8,
      fl_rm_bronze_stave: 8,
      fl_rm_bronze_shaft: 8,
      fl_rm_bronze_rbow: 8,
      fl_rm_bronze_mstaff: 8,
      a_rm_bronze_armguard: 20,
      a_rm_bronze_armguard_d: 28,
      p_rm_bronze_armguard_h: 28,
      cr_rm_bronze_tome: 20,
      cr_rm_bronze_tome_d: 28,
      p_rm_bronze_tome_h: 28,
      cr_rm_iron_r_coif: 33,
      cr_rm_iron_r_body: 33,
      cr_rm_iron_r_chaps: 33,
      cr_rm_iron_r_vambs: 33,
      cr_rm_iron_r_boots: 33,
      cr_rm_iron_m_hat: 33,
      cr_rm_iron_m_robe: 33,
      cr_rm_iron_m_skirt: 33,
      cr_rm_iron_m_gloves: 33,
      cr_rm_iron_m_boots: 33,
      a_rm_iron_limbs: 51,
      a_rm_iron_staffhead: 51,
      fl_rm_iron_stave: 51,
      fl_rm_iron_shaft: 51,
      fl_rm_iron_rbow: 51,
      fl_rm_iron_mstaff: 51,
      a_rm_iron_armguard: 59,
      a_rm_iron_armguard_d: 55,
      p_rm_iron_armguard_h: 55,
      cr_rm_iron_tome: 59,
      cr_rm_iron_tome_d: 55,
      p_rm_iron_tome_h: 55,
      cr_rm_steel_r_coif: 48,
      cr_rm_steel_r_body: 48,
      cr_rm_steel_r_chaps: 48,
      cr_rm_steel_r_vambs: 48,
      cr_rm_steel_r_boots: 48,
      cr_rm_steel_m_hat: 48,
      cr_rm_steel_m_robe: 48,
      cr_rm_steel_m_skirt: 48,
      cr_rm_steel_m_gloves: 48,
      cr_rm_steel_m_boots: 48,
      cr_linen: 19,
      cr_wool_bolt: 33,
      m_q_limestone: 1,
      sw_q_limestone: 1,
      m_q_sandstone: 45,
      sw_q_sandstone: 45,
      m_q_granite: 75,
      sw_q_granite: 75,
      hx_b_forge_1: 1,
      hx_b_lodge_1: 1,
      hx_b_dock_1: 1,
      hx_b_farm_1: 1,
      hx_b_works_1: 1,
      hx_b_den_1: 1,
      hx_b_sanct_1: 1,
      hx_b_lab_1: 1,
      hx_s_mining_1: 51,
      hx_s_smithing_1: 51,
      hx_s_woodcutting_1: 51,
      hx_s_construction_1: 51,
      hx_s_fishing_1: 51,
      hx_s_cooking_1: 51,
      hx_s_farming_1: 51,
      hx_s_brewing_1: 51,
      hx_s_crafting_1: 51,
      hx_s_fletching_1: 51,
      hx_s_hunter_1: 51,
      hx_s_thieving_1: 51,
      hx_s_spellcraft_1: 51,
      hx_s_darkmagic_1: 51,
      hx_ws_forge_1: 60,
      hx_ws_lodge_1: 60,
      hx_ws_dock_1: 60,
      hx_ws_farm_1: 60,
      hx_ws_works_1: 60,
      hx_ws_den_1: 60,
      hx_ws_sanct_1: 60,
      hx_ws_lab_1: 60,
      hx_bed_forge_1: 15,
      hx_kit_forge_1: 45,
      hx_bed_lodge_1: 15,
      hx_kit_lodge_1: 45,
      hx_bed_dock_1: 15,
      hx_kit_dock_1: 45,
      hx_bed_farm_1: 15,
      hx_kit_farm_1: 45,
      hx_bed_works_1: 15,
      hx_kit_works_1: 45,
      hx_bed_den_1: 15,
      hx_kit_den_1: 45,
      hx_bed_sanct_1: 15,
      hx_kit_sanct_1: 45,
      hx_bed_lab_1: 15,
      hx_kit_lab_1: 45,
      a_bronze_symbolgt: 4,
      a_iron_symbolgt: 54,
      hx_s_prayer_1: 51,
      th_metal: 1,
      th_pelt: 1,
      th_produce: 1,
      th_magic: 1,
      th_farm: 1,
      th_lumber: 1,
      th_potion: 1,
      cr_rm_gold_r_coif: 68,
      cr_rm_gold_r_body: 68,
      cr_rm_gold_r_chaps: 68,
      cr_rm_gold_r_vambs: 68,
      cr_rm_gold_r_boots: 68,
      cr_rm_gold_m_hat: 68,
      cr_rm_gold_m_robe: 68,
      cr_rm_gold_m_skirt: 68,
      cr_rm_gold_m_gloves: 68,
      cr_rm_gold_m_boots: 68,
      a_rm_gold_limbs: 75,
      a_rm_gold_staffhead: 75,
      fl_rm_gold_stave: 75,
      fl_rm_gold_shaft: 75,
      fl_rm_gold_rbow: 75,
      fl_rm_gold_mstaff: 75,
      a_rm_gold_armguard: 79,
      a_rm_gold_armguard_d: 79,
      p_rm_gold_armguard_h: 79,
      cr_rm_gold_tome: 79,
      cr_rm_gold_tome_d: 79,
      p_rm_gold_tome_h: 79,
      m_ruby_vein: 85,
      m_diamond_vein: 95,
      h_oil_beast_1: 1,
      h_lac_beast_1: 2,
      h_oil_beast_2: 31,
      h_lac_beast_2: 33,
      h_oil_beast_3: 66,
      h_lac_beast_3: 70,
      h_oil_undead_1: 4,
      h_lac_undead_1: 6,
      h_oil_undead_2: 35,
      h_lac_undead_2: 39,
      h_oil_undead_3: 72,
      h_lac_undead_3: 74,
      h_oil_demon_1: 8,
      h_lac_demon_1: 10,
      h_oil_demon_2: 41,
      h_lac_demon_2: 43,
      h_oil_demon_3: 75,
      h_lac_demon_3: 77,
      h_oil_dragon_1: 12,
      h_lac_dragon_1: 14,
      h_oil_dragon_2: 45,
      h_lac_dragon_2: 49,
      h_oil_dragon_3: 79,
      h_lac_dragon_3: 81,
      h_oil_humanoid_1: 16,
      h_lac_humanoid_1: 18,
      h_oil_humanoid_2: 50,
      h_lac_humanoid_2: 52,
      h_oil_humanoid_3: 85,
      h_lac_humanoid_3: 87,
      h_oil_construct_1: 20,
      h_lac_construct_1: 22,
      h_oil_construct_2: 54,
      h_lac_construct_2: 56,
      h_oil_construct_3: 89,
      h_lac_construct_3: 91,
      h_oil_elemental_1: 24,
      h_lac_elemental_1: 25,
      h_oil_elemental_2: 58,
      h_lac_elemental_2: 62,
      h_oil_elemental_3: 93,
      h_lac_elemental_3: 97,
      hx_tut_repair: 1,
      p0_ashes: 8,
      p0_big_bones: 22,
      p0_demonic_bones: 38,
      p0_dragon_bones: 55,
      p0_wyvern_bones: 64,
      p0_hydra_bones: 72,
      p0_deepkin_bones: 82,
      p0_ourg_bones: 90,
      p_holy_water: 11,
      a_gb_pick_1: 4,
      a_gb_pick_2: 45,
      a_gb_pick_3: 71,
      cr_gb_rope: 23,
      cr_gb_torch: 14,
      a_gold_pickaxe: 66,
      a_gt_hammer_gold: 66,
      a_gold_hatchet: 66,
      a_gt_saw_gold: 66,
      a_gold_harpoon: 66,
      a_gt_pan_gold: 66,
      a_gt_hoe_gold: 66,
      a_gt_pestle_gold: 66,
      a_gt_needle_gold: 66,
      a_gt_knife_gold: 66,
      a_gt_binoculars_gold: 66,
      a_gt_lockpick_gold: 66,
      a_gt_chisel_gold: 66,
      a_gt_crucible_gold: 66,
      a_gt_symbol_gold: 66,
      cr_pt_iron_hide: 35,
      cr_pt_iron_cloth: 35,
      cr_pt_gold_hide: 58,
      cr_pt_gold_cloth: 58,
      cr_pt_steel_hide: 70,
      cr_pt_steel_cloth: 70,
      cr_pt_bluesteel_hide: 80,
      cr_pt_bluesteel_cloth: 80,
      cr_pt_ancientmetal_hide: 90,
      cr_pt_ancientmetal_cloth: 90,
      cr_gb_bedroll: 32,
      cr_gb_brooch_1: 18,
      cr_gb_brooch_2: 48,
      bind_melee_bronze: 19,
      work_set_melee_bronze_w1: 19,
      work_set_melee_bronze_w2: 19,
      work_set_melee_bronze_w3: 19,
      work_set_melee_bronze_w4: 19,
      work_set_melee_bronze_w5: 19,
      bind_melee_iron: 33,
      work_set_melee_iron_w1: 33,
      work_set_melee_iron_w2: 33,
      work_set_melee_iron_w3: 33,
      work_set_melee_iron_w4: 33,
      work_set_melee_iron_w5: 33,
      bind_melee_gold: 68,
      work_set_melee_gold_w1: 68,
      work_set_melee_gold_w2: 68,
      work_set_melee_gold_w3: 68,
      work_set_melee_gold_w4: 68,
      work_set_melee_gold_w5: 68,
      bind_ranged_bronze: 19,
      work_set_ranged_bronze_w1: 19,
      work_set_ranged_bronze_w2: 19,
      work_set_ranged_bronze_w3: 19,
      work_set_ranged_bronze_w4: 19,
      work_set_ranged_bronze_w5: 19,
      bind_ranged_iron: 33,
      work_set_ranged_iron_w1: 33,
      work_set_ranged_iron_w2: 33,
      work_set_ranged_iron_w3: 33,
      work_set_ranged_iron_w4: 33,
      work_set_ranged_iron_w5: 33,
      bind_ranged_gold: 68,
      work_set_ranged_gold_w1: 68,
      work_set_ranged_gold_w2: 68,
      work_set_ranged_gold_w3: 68,
      work_set_ranged_gold_w4: 68,
      work_set_ranged_gold_w5: 68,
      bind_magic_bronze: 19,
      work_set_magic_bronze_w1: 19,
      work_set_magic_bronze_w2: 19,
      work_set_magic_bronze_w3: 19,
      work_set_magic_bronze_w4: 19,
      work_set_magic_bronze_w5: 19,
      bind_magic_iron: 33,
      work_set_magic_iron_w1: 33,
      work_set_magic_iron_w2: 33,
      work_set_magic_iron_w3: 33,
      work_set_magic_iron_w4: 33,
      work_set_magic_iron_w5: 33,
      bind_magic_gold: 68,
      work_set_magic_gold_w1: 68,
      work_set_magic_gold_w2: 68,
      work_set_magic_gold_w3: 68,
      work_set_magic_gold_w4: 68,
      work_set_magic_gold_w5: 68,
      work_bronze_scimitar_w1: 6,
      work_bronze_scimitar_w2: 6,
      work_bronze_scimitar_w3: 6,
      work_bronze_scimitar_w4: 6,
      work_bronze_scimitar_w5: 6,
      work_iron_scimitar_w1: 20,
      work_iron_scimitar_w2: 20,
      work_iron_scimitar_w3: 20,
      work_iron_scimitar_w4: 20,
      work_iron_scimitar_w5: 20,
      work_gold_scimitar_w1: 55,
      work_gold_scimitar_w2: 55,
      work_gold_scimitar_w3: 55,
      work_gold_scimitar_w4: 55,
      work_gold_scimitar_w5: 55,
      work_bronze_kiteshield_w1: 13,
      work_bronze_kiteshield_w2: 13,
      work_bronze_kiteshield_w3: 13,
      work_bronze_kiteshield_w4: 13,
      work_bronze_kiteshield_w5: 13,
      work_iron_kiteshield_w1: 27,
      work_iron_kiteshield_w2: 27,
      work_iron_kiteshield_w3: 27,
      work_iron_kiteshield_w4: 27,
      work_iron_kiteshield_w5: 27,
      work_gold_kiteshield_w1: 62,
      work_gold_kiteshield_w2: 62,
      work_gold_kiteshield_w3: 62,
      work_gold_kiteshield_w4: 62,
      work_gold_kiteshield_w5: 62,
      work_rm_bronze_rbow_w1: 6,
      work_rm_bronze_rbow_w2: 6,
      work_rm_bronze_rbow_w3: 6,
      work_rm_bronze_rbow_w4: 6,
      work_rm_bronze_rbow_w5: 6,
      work_rm_iron_rbow_w1: 20,
      work_rm_iron_rbow_w2: 20,
      work_rm_iron_rbow_w3: 20,
      work_rm_iron_rbow_w4: 20,
      work_rm_iron_rbow_w5: 20,
      work_rm_gold_rbow_w1: 55,
      work_rm_gold_rbow_w2: 55,
      work_rm_gold_rbow_w3: 55,
      work_rm_gold_rbow_w4: 55,
      work_rm_gold_rbow_w5: 55,
      work_rm_bronze_armguard_w1: 13,
      work_rm_bronze_armguard_w2: 13,
      work_rm_bronze_armguard_w3: 13,
      work_rm_bronze_armguard_w4: 13,
      work_rm_bronze_armguard_w5: 13,
      work_rm_iron_armguard_w1: 27,
      work_rm_iron_armguard_w2: 27,
      work_rm_iron_armguard_w3: 27,
      work_rm_iron_armguard_w4: 27,
      work_rm_iron_armguard_w5: 27,
      work_rm_gold_armguard_w1: 62,
      work_rm_gold_armguard_w2: 62,
      work_rm_gold_armguard_w3: 62,
      work_rm_gold_armguard_w4: 62,
      work_rm_gold_armguard_w5: 62,
      work_rm_bronze_mstaff_w1: 6,
      work_rm_bronze_mstaff_w2: 6,
      work_rm_bronze_mstaff_w3: 6,
      work_rm_bronze_mstaff_w4: 6,
      work_rm_bronze_mstaff_w5: 6,
      work_rm_iron_mstaff_w1: 20,
      work_rm_iron_mstaff_w2: 20,
      work_rm_iron_mstaff_w3: 20,
      work_rm_iron_mstaff_w4: 20,
      work_rm_iron_mstaff_w5: 20,
      work_rm_gold_mstaff_w1: 55,
      work_rm_gold_mstaff_w2: 55,
      work_rm_gold_mstaff_w3: 55,
      work_rm_gold_mstaff_w4: 55,
      work_rm_gold_mstaff_w5: 55,
      work_rm_bronze_tome_w1: 13,
      work_rm_bronze_tome_w2: 13,
      work_rm_bronze_tome_w3: 13,
      work_rm_bronze_tome_w4: 13,
      work_rm_bronze_tome_w5: 13,
      work_rm_iron_tome_w1: 27,
      work_rm_iron_tome_w2: 27,
      work_rm_iron_tome_w3: 27,
      work_rm_iron_tome_w4: 27,
      work_rm_iron_tome_w5: 27,
      work_rm_gold_tome_w1: 62,
      work_rm_gold_tome_w2: 62,
      work_rm_gold_tome_w3: 62,
      work_rm_gold_tome_w4: 62,
      work_rm_gold_tome_w5: 62,
      lt_leather_coif: 1,
      lt_leather_gloves: 1,
      lt_leather_boots: 2,
      lt_leather_chaps: 3,
      lt_leather_body: 4,
      bind_leather: 1,
      work_set_leather_w1: 8,
      work_set_leather_w2: 12,
    },
    PIECES = {
      melee: ["gauntlets", "sabatons", "full_helm", "platelegs", "platebody"],
      ranged: ["r_vambs", "r_boots", "r_coif", "r_chaps", "r_body"],
      magic: ["m_gloves", "m_boots", "m_hat", "m_skirt", "m_robe"],
    },
    pieceAct = (st, m, p) =>
      Object.values(ACTIONS).find(
        (a) =>
          a && !a.retired && a.out?.["melee" === st ? `${m}_${p}` : `rm_${m}_${p}`] && !/_v\d$/.test(a.id) && 0 === (a._s0 ?? a._s ?? 0),
      ),
    T = {
      bronze: { bar: 1, dag: 1, tool: 4, part: 8, sw: 8, sh: 15, pc: 18, bind: 28, set: 30, swk: 10, shk: 17, mat: 16 },
      iron: { bar: 35, dag: 35, tool: 43, part: 39, sw: 41, sh: 47, pc: 47, bind: 57, set: 59, swk: 43, shk: 49, mat: 35 },
      gold: { bar: 63, dag: 64, tool: 66, part: 68, sw: 70, sh: 74, pc: 74, bind: 84, set: 86, swk: 72, shk: 76, mat: 64 },
    };
  for (const [m, t] of Object.entries(T)) {
    (lv(`s_${m}`, t.bar), lv(`${m}_dagger`, t.dag));
    for (const a of Object.values(ACTIONS)) {
      if (!a || "anvil" !== a.st || a.retired || 0 !== (a._s0 ?? a._s ?? 0)) continue;
      const o = Object.keys(a.out || {})[0] || "",
        it = ITEMS[o];
      it &&
        (o.startsWith(m + "_") || (o.startsWith("gt_") && o.endsWith("_" + m)) || o === `gb_pick_${{ bronze: 1, iron: 2, gold: 3 }[m]}`) &&
        (it.tool || /pickaxe|hatchet|harpoon|gt$/.test(o) || /^gt_/.test(o)) &&
        (LV_SET[a.id] = t.tool);
    }
    lv(`gb_pick_${{ bronze: 1, iron: 2, gold: 3 }[m]}`, t.tool);
    for (const x of ["arrowtips"]) (lv(`a_${m}_${x}`, t.part), lv(`${m}_${x}`, t.part));
    for (const a of Object.values(ACTIONS)) {
      if (!a || a.retired) continue;
      const o = Object.keys(a.out || {})[0] || "";
      ((o !== `${m}_arrowtips` && o !== `rm_${m}_limbs` && o !== `rm_${m}_staffhead`) || (LV_SET[a.id] = t.part),
        o === `${m}_scimitar` && "anvil" === a.st && (LV_SET[a.id] = t.sw),
        (o !== `${m}_kiteshield` && o !== `rm_${m}_armguard` && o !== `rm_${m}_armguard_d`) || "anvil" !== a.st || (LV_SET[a.id] = t.sh),
        (o !== `rm_${m}_tome` && o !== `rm_${m}_tome_d`) || "craft" !== a.st || (LV_SET[a.id] = t.sh),
        "craft" !== a.st || (o !== `pt_${m}_hide` && o !== `pt_${m}_cloth`) || (LV_SET[a.id] = t.mat));
    }
    for (const st of ["melee", "ranged", "magic"]) {
      (PIECES[st].forEach((p, i) => {
        const a = pieceAct(st, m, p);
        a && (LV_SET[a.id] = t.pc + 2 * i);
      }),
        lv(`bind_${st}_${m}`, t.bind));
      for (let k = 1; k <= 5; k++) lv(`work_set_${st}_${m}_w${k}`, t.set + 2 * (k - 1));
    }
    for (let k = 1; k <= 5; k++) {
      lv(`work_${m}_scimitar_w${k}`, t.swk + 2 * (k - 1));
      for (const b of [`${m}_kiteshield`, `rm_${m}_armguard`, `rm_${m}_tome`, `rm_${m}_rbow`, `rm_${m}_mstaff`])
        lv(`work_${b}_w${k}`, (/rbow|mstaff/.test(b) ? t.swk : t.shk) + 2 * (k - 1));
    }
  }
  (lv("linen", 14),
    lv("spin_wool", 32),
    lv("bind_leather", 3),
    lv("lt_leather_chaps", 2),
    lv("lt_leather_body", 3),
    lv("gb_pick_1", 4),
    lv("gb_pick_2", 43),
    lv("gb_pick_3", 66),
    lv("dfw_bronze", 15),
    lv("dfw_iron", 47),
    lv("s_silver", 40));
  for (const [id, L] of Object.entries(LV_BEFORE)) {
    const a = ACTIONS[id];
    if (!a || null != LV_SET[id]) continue;
    const sk = STATIONS[a.st]?.skill;
    ("smithing" !== sk && "crafting" !== sk) || (LV_SET[id] = L);
  }
  for (const [id, L] of Object.entries(LV_SET)) {
    const a = ACTIONS[id];
    for (const k of ["lvl", "_L"]) Object.defineProperty(a, k, { get: () => L, set() {}, configurable: !0 });
  }
  for (const a of Object.values(ACTIONS))
    if (a && /^(bind_|work_)/.test(a.id) && "number" == typeof a.hp) {
      let h = a.hp;
      Object.defineProperty(a, "hp", {
        get: () => 15 * h,
        set(v) {
          h = v;
        },
        configurable: !0,
        enumerable: !0,
      });
    }
  for (const st of Object.keys(STATION_ACTIONS)) {
    const L = STATION_ACTIONS[st];
    if (Array.isArray(L)) for (let i = L.length - 1; i >= 0; i--) L[i] && /^(bind_|work_)/.test(L[i].id) && L.splice(i, 1);
  }
  for (const st of Object.keys(STATION_ACTIONS)) STATION_ACTIONS[st]?.sort?.((a, b) => (a?.lvl ?? 0) - (b?.lvl ?? 0));
  try {
    for (const k in CH_MAKER || {}) delete CH_MAKER[k];
    CH_MAKER = null;
  } catch (e) {}
  const nextSetId = (style) => {
    try {
      for (let i = stBestIdx(style) + 1; i < ST_LADDER.length; i++) {
        const m = ST_LADDER[i],
          b = ACTIONS[`bind_${style}_${m}`];
        if (b && !b._lock) return `set_${style}_${m}`;
      }
    } catch (e) {}
    return null;
  };
  chPool = ((o) =>
    function () {
      const P = o.apply(this, arguments),
        style = ("function" == typeof kitActive && kitActive()) || "melee",
        nx = nextSetId(style);
      return P.filter(
        (c) => "make" !== c.k || !(WORKS[c.id] || /_w\d$/.test(c.id) || (/^set_/.test(c.id) && c.id !== nx) || /^work_|^bind_/.test(c.id)),
      );
    })(chPool);
  {
    const X = CHX();
    X.list = (X.list || []).filter((c) => !("make" === c.k && (WORKS[c.id] || /_w\d$/.test(c.id))));
  }
  ((rmImpPage = ((o) =>
    function (st, base, tab) {
      let h = o.apply(this, arguments);
      const W = UI.impWork;
      if (W && W.st === st && S.target[st] === W.a) {
        const A = ACTIONS[W.a],
          pct = Math.min(100, ((S.prog?.[st] || 0) / (A?.hp || 1)) * 100),
          re = new RegExp(`<button class="btn big imp-do"[^>]*data-a="${W.a}"[^>]*>[\\s\\S]*?</button>`);
        h = h.replace(
          re,
          `<div class="imp-work"><div class="bar big"><i data-impprog="${st}" style="width:${pct.toFixed(1)}%"></i></div>\n      <button class="btn big imp-do imp-tap" data-imptap="${st}">${itemIcon(W.out)}${/^bind/.test(W.a) ? "Bind" : "Work"}: tap tap tap!</button>\n      <small class="muted">Your crew at the ${STATIONS[st].name} helps too.</small></div>`,
        );
      }
      return h;
    })(rmImpPage)),
    document.addEventListener(
      "pointerdown",
      (e) => {
        const b = e.target.closest?.("[data-imptap]");
        if (b) {
          (e.preventDefault(), e.stopPropagation());
          try {
            tapStation(b.dataset.imptap, e.clientX, e.clientY);
          } catch (x) {}
        }
      },
      { capture: !0, passive: !1 },
    ),
    setInterval(() => {
      const W = UI.impWork;
      if (!W) return;
      const bar = document.querySelector("#modal [data-impprog]");
      if (!bar) return void (document.querySelector("#modal .imp-page") || (UI.impWork = null));
      const A = ACTIONS[S.target[W.st]];
      if (have(W.out) > W.n0 || (Object.values(S.equip || {}).includes(W.out) && !W.worn0)) {
        ((UI.impWork = null), toast(`${itemIcon(W.out)}<span><b>${ITEMS[W.out]?.name}</b> done!</span>`));
        try {
          const tb = /^bind/.test(W.a) ? "bind" : "w" + ((/_w(\d)$/.exec(W.a) || [])[1] || 1);
          openModal(rmImpPage(W.st, W.base, tb));
        } catch (x) {}
      } else A && (bar.style.width = Math.min(100, ((S.prog?.[W.st] || 0) / A.hp) * 100).toFixed(1) + "%");
    }, 150),
    (() => {
      const s = document.createElement("style");
      ((s.textContent =
        ".imp-work{display:flex;flex-direction:column;gap:8px;align-items:stretch}.imp-work .bar{height:16px}.imp-tap{touch-action:manipulation;user-select:none}"),
        document.head.appendChild(s));
    })(),
    "set" !== S?.track?.k || S.track.user || (S.track = null));
  try {
    (Object.assign(RATION.gb_ration, { pts: 100, por: 2, heal: 2 }),
      Object.assign(RATION.gb_ration2, { pts: 200, por: 2, heal: 3 }),
      (ITEMS.gb_portion.heal = 8),
      (ITEMS.gb_portion2.heal = 12));
  } catch (e) {}
  ((rpTip = function (id, n) {
    const h = have(id);
    (n = Math.min(h, n || h)) && (remove(id, n), (S.rpot = rpot() + n * ITEMS[id].heal));
  }),
    (rpModal = function () {
      const fs = rpFoods().sort((a, b) => ITEMS[a].heal - ITEMS[b].heal),
        R = RATION.gb_ration;
      Math.max(0, R.pts - (rpot() % R.pts || (rpot() >= R.pts ? R.pts : 0)));
      openModal(
        `<div class="item-modal rp-modal"><h2>🍲 Tip food into the pot</h2><p class="muted small">Every cooked food adds its heal value to the pot. ${R.pts} points makes one Adventurer's Ration (one sack slot, ${R.por} portions of +${R.heal} Stamina). Rations are the only food you can take on an adventure. Pot now: <b>${fmt(rpot())}</b> pts.</p>\n    <div class="rp-list">${
          fs
            .map((id) => {
              const hv = ITEMS[id].heal,
                en = Math.max(1, Math.ceil((R.pts - (rpot() % R.pts)) / hv)),
                h = have(id);
              return `<div class="rp-row">${itemIcon(id)}<span>${ITEMS[id].name}<small>${fmt(h)} in bank · ${hv} pts each · ${fmt(en)} more makes a ration</small></span><span class="rp-btns">\n        ${[
                1, 10, 100,
              ]
                .filter((n) => h >= n)
                .map((n) => `<button class="btn small ghost" data-act="rp-one" data-id="${id}" data-n="${n}">+${n}</button>`)
                .join("")}<button class="btn small" data-act="rp-one" data-id="${id}" data-n="${h}">All ${fmt(h)}</button></span></div>`;
            })
            .join("") || '<small class="muted">No cooked food in the bank.</small>'
        }</div></div>`,
      );
    }),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="rp-one"][data-n]');
        b && (e.stopImmediatePropagation(), rpTip(b.dataset.id, +b.dataset.n), closeModal(), rpModal(), (UI.force = !0), render());
      },
      !0,
    ),
    (() => {
      const s = document.createElement("style");
      ((s.textContent = ".rp-btns{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}"), document.head.appendChild(s));
    })(),
    (gwGive = ((o) =>
      function (x, Q) {
        if ("gen" === x?.[0]) {
          const pool = Object.keys(ITEMS)
            .filter((id) => {
              const it = ITEMS[id];
              return (
                !(!it || it.slot || /^gb_|^set_|^rm_/.test(id)) &&
                (("food" === it.cat && it.heal > 0) ||
                  /_seed$|^seed_|seed$/.test(id) ||
                  "produce" === it.cat ||
                  "crop" === it.cat ||
                  "veg" === it.cat)
              );
            })
            .filter((id) => {
              try {
                return sellPrice(id) > 0;
              } catch (e) {
                return !0;
              }
            });
          if (pool.length) {
            const R = Q?.r || chReward(chLvl()),
              got = [];
            for (let i = 0; i < 3; i++) {
              const id = pool[Math.floor(rnd() * pool.length)],
                n = Math.max(3, Math.round((0.7 * R) / Math.max(1, sellPrice(id))));
              (add(id, n), got.push(`${fmt(n)} × ${ITEMS[id].name}`));
            }
            return got.join(", ");
          }
        }
        return o.apply(this, arguments);
      })(gwGive)));
  for (const [id, it] of Object.entries(ITEMS))
    /^rm_[a-z]+_armguard/.test(id) && it?.name && (it.name = it.name.replace(/Arm ?[Gg]uard/, "Quiver"));
  for (const a of Object.values(ACTIONS)) a?.name && /Arm ?[Gg]uard/.test(a.name) && (a.name = a.name.replace(/Arm ?[Gg]uard/, "Quiver"));
}
gbStart = ((o) =>
  function () {
    try {
      for (const id of Object.keys(GB_UI.packSel || {})) isFood(id) && !/^gb_ration/.test(id) && delete GB_UI.packSel[id];
    } catch (e) {}
    return o.apply(this, arguments);
  })(gbStart);
{
  const spread = (ids, from, step, per) =>
      ids.forEach((id, i) => {
        const a = ACTIONS[id];
        if (!a) return;
        const L = from + step * Math.floor(i / per);
        for (const k of ["lvl", "_L"]) Object.defineProperty(a, k, { get: () => L, set() {}, configurable: !0 });
      }),
    tools = (m) =>
      Object.values(ACTIONS)
        .filter(
          (a) =>
            a &&
            "anvil" === a.st &&
            !a.retired &&
            0 === (a._s0 ?? a._s ?? 0) &&
            (new RegExp(`^a_${m}_(\\w+gt|pickaxe|hatchet|harpoon)$`).test(a.id) ||
              new RegExp(`^a_gt_\\w+_${m}$`).test(a.id) ||
              a.id === `a_${m}_pickaxe` ||
              a.id === `a_${m}_hatchet` ||
              a.id === `a_${m}_harpoon`),
        )
        .map((a) => a.id),
    order = (L) =>
      L.sort(
        (a, b) =>
          (/pickaxe|hatchet/.test(a) ? 0 : /harpoon|hammer/.test(a) ? 1 : 2) -
            (/pickaxe|hatchet/.test(b) ? 0 : /harpoon|hammer/.test(b) ? 1 : 2) || a.localeCompare(b),
      );
  (spread(order(tools("bronze")), 3, 2, 3), spread(order(tools("iron")), 36, 2, 3), spread(order(tools("gold")), 64, 2, 3));
}
//# sourceURL=fixes11.js
