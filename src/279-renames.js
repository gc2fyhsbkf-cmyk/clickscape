try {
  for (let i = SWEEP.length - 1; i >= 0; i--) String(SWEEP[i][0]).includes("Wolfsbane") && SWEEP.splice(i, 1);
} catch (e) {}
const RN_ID = {
    ferocious_gloves: "Savage Grips",
    skyhunter_vambraces: "Skyhunter Vambraces",
    primordial_boots: "Emberstride Boots",
    warrior_ring: "Ring of Valour",
    earmuffs: "Wailward Muffs",
    nose_peg: "Fume Mask",
    rock_hammer: "Stonebreaker Hammer",
    seraphic_sigil: "Seraphic Sigil",
    staff_of_the_dead: "Deathwarden Staff",
    bobs_shirt: "Merchant's Red Shirt",
    ranger_boots: "Tracker's Boots",
    robin_hood_hat: "Outlaw's Cap",
    venom_dartpipe: "Venom Dartpipe",
    serpentine_helm: "Serpenta's Helm",
    serpentine_visage: "Serpenta's Visage",
    burrower_slippers: "Burrower Slippers",
    earthshaker_maul: "Earthshaker Maul",
    wyrmking_heads: "Black Wyrm King's Heads",
    climbing_boots_g: "Mountaineer Boots (g)",
    spiked_manacles: "Spiked Shackles",
    lava_dragon_mask: "Magma Wyrm Mask",
    fuzzling: "Ash Fuzzling",
    red_fuzzling: "Ember Fuzzling",
    black_fuzzling: "Coal Fuzzling",
    hare_fur: "Hare Fur",
    tyrannical_ring: "Tyrant's Ring",
    treasonous_ring: "Traitor's Ring",
    ring_of_the_gods: "Ring of the Pantheon",
    voidwaker: "Voidcleaver",
    prayer_potion: "Devotion Tonic",
    super_restore: "Restoring Elixir",
    elite_warden_top: "Elite Warden Top",
    elite_warden_robe: "Elite Warden Robe",
    crystal_helm: "Prism Helm",
    crystal_body: "Prism Body",
    crystal_legs: "Prism Legs",
    nightmare_staff: "Dreamwoven Staff",
    eldritch_nightmare_staff: "Eldritch Dreamwoven Staff",
    gladiator_torso: "Gladiator Torso",
    fighter_hat: "Gladiator Helm",
    corrupted_warped_bow: "Blighted Warped Bow",
    mt_pickaxe_9: "Voidrift Pick",
    mt_hatchet_9: "Voidrift Axe",
    orum_godsword: "Orum's Warblade",
    seraphae_godsword: "Seraphae's Warblade",
    kaelth_godsword: "Kaelth's Warblade",
    mortis_godsword: "Mortis's Warblade",
    ancient_godsword: "Nyx-Vela's Warblade",
    crawling_hand: "Grasping Hand",
    dust_devil: "Dust Wraith",
    threefang: "Threefang",
  },
  RN_PHRASE = [
    [/\b3rd Age\b/g, "Firstborn"],
    [/\bThird Age\b/gi, "Firstborn"],
    [/Gunk a Goblin/g, "Orum"],
    [/Reeda the Skygod/g, "Seraphae"],
    [/the Divine God/g, "Kaelth"],
    [/Divine God\b/g, "Kaelth"],
    [/Xix the Antigod/g, "Mortis"],
    [/Jensa Mega God/g, "Nyx-Vela"],
    [/\bGrey Chinchompas\b/g, "Ash Fuzzlings"],
    [/\bRed Chinchompas\b/g, "Ember Fuzzlings"],
    [/\bBlack Chinchompas\b/g, "Coal Fuzzlings"],
    [/\bChinchompas\b/g, "Fuzzlings"],
    [/\bChinchompa\b/g, "Fuzzling"],
    [/\bSpotted Kebbits\b/g, "Spotted Hares"],
    [/\bKebbits?\b/g, "Hare"],
    [/\bZenyte\b/g, "Sunstone"],
    [/\bCerberus\b/g, "Threefang"],
    [/\bCrawling Hands?\b/g, "Grasping Hand"],
    [/\bDust Devils?\b/g, "Dust Wraith"],
    [/\bWilderness\b/g, "Badlands"],
    [/\brevenants\b/g, "Sleepless"],
    [/\bRevenants\b/g, "Sleepless"],
    [/\bDragonslayer\b/g, "Wyrmslayer"],
    [/\bSlayer task\b/g, "Bounty task"],
    [/\bAbyssal\b/g, "Void"],
    [/\bBerserker\b/g, "Rage"],
    [/\bNoon\b/g, "Pebble"],
    [/\bPrayer [Pp]otions?\b/g, "Devotion Tonic"],
    [/\bSuper [Rr]estores?\b/g, "Restoring Elixir"],
  ],
  rnSweep = (s) => ("string" == typeof s ? RN_PHRASE.reduce((x, [r, v]) => x.replace(r, v), s) : s);
function rnApply() {
  for (const [id, n] of Object.entries(RN_ID)) (ITEMS[id] && (ITEMS[id].name = n), MONSTER_BY_ID?.[id] && (MONSTER_BY_ID[id].name = n));
  for (const i of Object.values(ITEMS))
    i && ((i.name = rnSweep(i.name)), i.desc && (i.desc = rnSweep(i.desc)), i.blurb && (i.blurb = rnSweep(i.blurb)));
  for (const m of MONSTERS)
    m &&
      (RN_ID[m.id] && ((m.name = RN_ID[m.id]), m.name0 && (m.name0 = RN_ID[m.id])),
      (m.name = rnSweep(m.name)),
      m.name0 && (m.name0 = rnSweep(m.name0)));
  for (const a of Object.values(ACTIONS)) a?.name && (a.name = rnSweep(a.name));
  try {
    for (const p of Object.values(PETS)) p?.name && (p.name = rnSweep(p.name));
  } catch (e) {}
  try {
    for (const a of ACHIEVEMENTS) ((a.name = rnSweep(a.name)), "string" == typeof a.desc && (a.desc = rnSweep(a.desc)));
  } catch (e) {}
  try {
    for (const u of UPGRADES) ((u.name = rnSweep(u.name)), "string" == typeof u.desc && (u.desc = rnSweep(u.desc)));
  } catch (e) {}
  try {
    for (const k in SOURCES) Array.isArray(SOURCES[k]) && (SOURCES[k] = SOURCES[k].map(rnSweep));
  } catch (e) {}
}
(rnApply(),
  setTimeout(rnApply, 0),
  (rebrand = ((o) =>
    function () {
      return rnSweep(o.apply(this, arguments));
    })(rebrand)),
  (toast = ((o) =>
    function (m, ...a) {
      return o.call(this, rnSweep(m), ...a);
    })(toast)),
  (render = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        const v = document.querySelector("#view, main");
        if (v && (/sunstone/.test(v.textContent) || RN_PHRASE.some(([re]) => ((re.lastIndex = 0), re.test(v.textContent))))) {
          const w = document.createTreeWalker(v, NodeFilter.SHOW_TEXT);
          for (let n = w.nextNode(); n; n = w.nextNode()) {
            const t = rnSweep(n.nodeValue).replace(/\bzenyte\b/g, "sunstone");
            t !== n.nodeValue && (n.nodeValue = t);
          }
        }
      } catch (e) {}
      return r;
    })(render)),
  (openModal = ((o) =>
    function (h, ...a) {
      return o.call(this, rnSweep(h), ...a);
    })(openModal)));
//# sourceURL=renames.js
