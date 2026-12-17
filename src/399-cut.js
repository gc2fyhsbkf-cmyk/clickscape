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
// 4 · nothing from the cut content can come in any more: it arrives as its coin value instead
add = ((o) => function (id, n) {
  if (CUT_ITEMS.has(id) && n > 0) { try { S.coins += Math.round(Math.min(ITEMS[id].value || 0, 1e6) * n); } catch (e) {} return; }
  return o.apply(this, arguments);
})(add);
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
// 7 · saves: sell what's owned once (bank, worn gear, saved loadouts); leave the fight if it was a cut boss
function cutMigrate() {
  if (!S || S.cut55) return;
  let coins = 0, n = 0;
  const sell = (id, q) => { coins += Math.round(Math.min(ITEMS[id]?.value || 0, 1e6) * q); n += q; };   // capped: some of these were valued in the hundreds of millions
  for (const id of Object.keys(S.bank || {})) if (CUT_ITEMS.has(id) && S.bank[id] > 0) { sell(id, S.bank[id]); delete S.bank[id]; }
  for (const sl in S.equip || {}) if (CUT_ITEMS.has(S.equip[sl])) { sell(S.equip[sl], 1); S.equip[sl] = null; }
  for (const st in S.kit || {}) for (const sl in S.kit[st] || {}) if (CUT_ITEMS.has(S.kit[st][sl])) { sell(S.kit[st][sl], 1); S.kit[st][sl] = null; }
  try { if (CUT_MON.has(S.combat?.mon) || MONSTER_BY_ID[S.combat?.mon]?.raid || MONSTER_BY_ID[S.combat?.mon]?.crypt) { S.combat.fighting = false; S.combat.mon = 'chicken'; } } catch (e) {}
  S.cut55 = 1;
  if (coins) { S.coins += coins; setTimeout(() => { try { toast(`🧹 ${fmt(n)} items from removed activities were sold for 🪙${fmt(coins)}.`, 'info', 6000); } catch (e) {} }, 2500); }
}
try { cutMigrate(); } catch (e) {}
load = ((o) => function () { const r = o.apply(this, arguments); try { cutMigrate(); } catch (e) {} return r; })(load);
// riddle boxes are riddle boxes everywhere (the collection log called them "maps")
SKN_RULES.push([/(\d+) (easy|medium|hard|elite|master) maps(?!\w)/g, '$1 $2 riddle boxes'], [/(\d+) (easy|medium|hard|elite|master) map(?!\w)/g, '$1 $2 riddle box']);
