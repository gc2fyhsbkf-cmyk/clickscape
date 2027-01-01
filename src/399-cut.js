// v14.55 · THE CUT (see BIBLE.md §2). Removed: Crypt chests, Portal Siege, Fight Caves, Inferno, Crystal/Corrupted Trial,
// Horde Assault, Sunken Citadel, Crimson Theatre, Tombs of the Sun, Echo raids (all of Combat → Activities), the Divine War
// bosses, the Delve, the fleet, Supply Runs, guild investments, and the riddle boxes' borrowed unique loot.
// Owned items from them are sold once at their value; any that would still drop turn into coins; their achievements,
// collection log pages and titles go. Gaps this leaves are for the bossing pass.
const CUT_MON = new Set(['grukk', 'kreearra', 'lyra', 'krazh', 'nyxara']);
const CUT_PAGES = new Set(['crypt', 'chambers', 'bloodhall', 'sunvault', 'pc', 'gauntlet', 'ba', 'echoraid', 'delve',
  'm_grukk', 'm_kreearra', 'm_lyra', 'm_krazh', 'm_nyxara', 'clue_easy', 'clue_medium', 'clue_hard', 'clue_elite', 'clue_master']);
const CUT_VIEWS = ['delve', 'expeditions'];
const CUT_ACH = new Set(['boss_grukk', 'boss_kreearra', 'boss_lyra', 'boss_krazh', 'boss_nyxara', 'barrows1', 'crypt_set', 'cox1', 'purple', 'tbow',
  'bloodhall_1', 'sunvault_1', 'sunvault_300', 'void_set', 'inferno_run', 'cg_1', 'eraid_1', 'guild25', 'fleet', 'exp_10']);
const CUT_ITEMS = new Set();
try {
  for (const c of CLOG) if (CUT_PAGES.has(c.id)) for (const i of c.items) if (!/^pet:/.test(i) && ITEMS[i]) CUT_ITEMS.add(i);
  for (const t in CLUE_UNIQUES) for (const i of CLUE_UNIQUES[t] || []) if (ITEMS[i]) CUT_ITEMS.add(i);
} catch (e) {}
// 1 · activities and their section
try { ACTS.length = 0; } catch (e) {}
// 2 · riddle boxes keep their common rolls; the borrowed uniques never roll (a new super-rare table is planned)
try { for (const t in CLUE_TIERS) CLUE_TIERS[t].rare = 0; } catch (e) {}
// 3 · Divine War bosses: off every list and not fightable
regionOf = ((o) => function (m) { return m && CUT_MON.has(m.id) ? null : o.apply(this, arguments); })(regionOf);
try { for (const k in REG_CACHE) delete REG_CACHE[k]; } catch (e) {}
canFight = ((o) => function (m) { return m && CUT_MON.has(m.id) ? 'This foe is gone for now.' : o.apply(this, arguments); })(canFight);
// 4 · v14.84: the cut content is deleted, not hidden: its monsters (the 5 Divine War bosses and every raid, crypt, cave,
// siege and trial foe), their unique items and the riddle boxes' borrowed uniques. No coins for owned copies (beta rule).
const CUT_IDS = /^(orum|seraphae|kaelth|mortis)_key_piece$|^(pc_points|gladiator_torso|penance_gloves|fighter_hat|hellsgate_totality_cape)$|^(warden_|elite_warden_|sanguine_|arbiter_|echo_(bow|blade|staff)_skin$|bu_(nyxara|grukk|kreearra|lyra|krazh)_)|^(avernic_defender|crimson_rapier|crimsonstaff_staff|scythe_of_pain|ahrims_staff|arcane_prayer_scroll|dexterous_prayer_scroll|arcanist_wand|bastion_bulwark|dragon_hunter_crossbow|earthshaker_maul|warped_bow|warped_buckler)$|^elderrobe_/;
try {
  for (const id of Object.keys(ITEMS)) CUT_IDS.test(id) && CUT_ITEMS.add(id);
  const gone = new Set(MONSTERS.filter((m) => m && (CUT_MON.has(m.id) || m.raid || m.crypt)).map((m) => m.id));
  for (let i = MONSTERS.length - 1; i >= 0; i--) MONSTERS[i] && gone.has(MONSTERS[i].id) && MONSTERS.splice(i, 1);
  for (const id of gone) delete MONSTER_BY_ID[id];
  for (const id of CUT_ITEMS) {
    delete ITEMS[id];
    try { delete SOURCES[id]; } catch (e) {}
    S?.bank && delete S.bank[id];
  }
  for (const t in CLUE_UNIQUES) CLUE_UNIQUES[t] = [];
  try { WARD_IDS.splice(0, WARD_IDS.length, ...WARD_IDS.filter((id) => ITEMS[id])); } catch (e) {}
  try {
    for (const s of WARD_SETS) Array.isArray(s[1]) && s[1].splice(0, s[1].length, ...s[1].filter((id) => ITEMS[id]));
    WARD_SETS.splice(0, WARD_SETS.length, ...WARD_SETS.filter((s) => s[1].length));
  } catch (e) {}
  const used = new Set(MONSTERS.map((m) => m.area));
  for (let i = AREAS.length - 1; i >= 0; i--) ["gwd", "minigames", "raids", "echo"].includes(AREAS[i][0]) && !used.has(AREAS[i][0]) && AREAS.splice(i, 1);
} catch (e) { console.warn("cut purge", e); }
// 5 · achievements, collection log pages and titles
try { for (let i = ACHIEVEMENTS.length - 1; i >= 0; i--) if (CUT_ACH.has(ACHIEVEMENTS[i].id)) ACHIEVEMENTS.splice(i, 1); } catch (e) {}
try {
  for (let i = CLOG.length - 1; i >= 0; i--) if (CUT_PAGES.has(CLOG[i].id)) CLOG.splice(i, 1);
  CLOG_ITEMS.clear(); CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e));
} catch (e) {}
try { for (let i = TITLES.length - 1; i >= 0; i--) { const id = TITLES[i][0]; if (id === 'raider' || id === 't_delver' || [...CUT_MON].some((m) => id === 'clt_' + m)) TITLES.splice(i, 1); } } catch (e) {}
// 6 · views and buttons
try {
  for (const v of CUT_VIEWS) { const i = HUB_VIEWS.indexOf(v); if (i >= 0) HUB_VIEWS.splice(i, 1); VIEWS[v] = () => VIEWS.home(); }
  for (const g of MORE_GROUPS) for (const v of CUT_VIEWS) { const i = g[1].indexOf(v); if (i >= 0) g[1].splice(i, 1); }
} catch (e) {}
const CUT_SEL = ['[data-act="cb-sec"][data-id="acts"]', '[data-act="guild"]', '.voy',
  ...CUT_VIEWS.flatMap((v) => [`[data-id="${v}"]`, `[data-nav="${v}"]`]), '[data-id="p_exp"]'].join(',');
const cutTidy = (root) => {
  if (!root) return;
  for (const el of root.querySelectorAll(CUT_SEL)) (el.closest('.panel.voy, .hub-tile, .cb-tb, .mp-tab') || el).remove();
  // a wishing-well panel that also held the guild button keeps the rest of its content
};
render = ((o) => function () {
  try { if (CUT_VIEWS.includes(UI.view)) UI.view = 'home'; if (UI.cbSec === 'acts') UI.cbSec = 'regions'; } catch (e) {}
  const r = o.apply(this, arguments); try { cutTidy(document.getElementById('view')); } catch (e) {} return r;
})(render);
openModal = ((o) => function () { const r = o.apply(this, arguments); try { cutTidy(document.getElementById('modal')); } catch (e) {} return r; })(openModal);
// riddle boxes are riddle boxes everywhere (the collection log called them "maps")
SKN_RULES.push([/(\d+) (easy|medium|hard|elite|master) maps(?!\w)/g, '$1 $2 riddle boxes'], [/(\d+) (easy|medium|hard|elite|master) map(?!\w)/g, '$1 $2 riddle box']);
