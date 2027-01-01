"use strict";
const maxPP = () => 10 * LV.prayer + 100 * (S.trans?.perks?.devotion || 0);
function monStyle(e) {
  if (!e) return "melee";
  if (e.atype) return e.atype;
  const t = (e.id + " " + e.name).toLowerCase();
  return e.dragon || /mage|wizard|druid|shaman|sorc|zulrah|olm|verzik|kraken|thermy|warden|akkha|elemental|nightmare/.test(t)
    ? "magic"
    : /archer|ranger|kree|vespula|xarpus|scorpia|venenatis|zebak|rev_|spider|wyvern/.test(t)
      ? "ranged"
      : "melee";
}
(it7("prayer_potion", "Prayer potion", 900, "potion", "#3ad8c8", { cat: "herb", ppRestore: [70, 0.25] }),
  it7("super_restore", "Super restore", 2200, "potion", "#e83a8a", { cat: "herb", ppRestore: [80, 0.27] }),
  A7({
    id: "h_prayer_potion",
    st: "herb",
    name: "Prayer potion",
    lvl: 38,
    xp: 88,
    hp: 5,
    inp: { halowort: 1, vial_of_water: 1 },
    out: { prayer_potion: 1 },
    icon: "prayer_potion",
  }),
  A7({
    id: "h_super_restore",
    st: "herb",
    name: "Super restore",
    lvl: 63,
    xp: 143,
    hp: 6,
    inp: { briarrose: 1, vial_of_water: 1, crushed_nest: 1 },
    out: { super_restore: 1 },
    icon: "super_restore",
  }),
  SHOP.supplies.push({ id: "prayer_potion", price: 3600 }));
const PR = () => (S.combat.pray ||= { pp: maxPP(), off: !0, prot: "auto", pot: !0 });
prayerBoost = ((e) =>
  function () {
    const t = S?.combat?.pray;
    return t && (!t.off || t.pp <= 0) ? { n: t.pp <= 0 ? "Out of prayer" : "Off", a: 1, s: 1, d: 1, r: 1, m: 1 } : e();
  })(prayerBoost);
const protOn = () => {
    const e = S.combat.pray;
    return e && e.pp > 0 && "none" !== e.prot && LV.prayer >= 43;
  },
  protStyle = () => {
    const e = S.combat.pray;
    return "auto" === e.prot ? monStyle(curMon()) : e.prot;
  };
function ppDrain() {
  let t = 0;
  return (
    PR().off && LV.prayer >= 1 && (t += 0.15 + LV.prayer / 300),
    protOn() && (t += 0.25),
    t * (1 - 0.1 * (S.trans?.perks?.devotion || 0))
  );
}
function prayerPanel() {
  const e = PR(),
    t = maxPP(),
    a = have("prayer_potion") + have("super_restore");
  return `<div class="panel"><h3>🙏 Prayer <small class="muted">· ${Math.floor(e.pp)}/${t} points · drains ${fmtD(ppDrain())}/s</small></h3>\n    <div class="hpbar pp"><i style="width:${Math.min(100, (e.pp / t) * 100)}%"></i><span>${Math.floor(e.pp)} / ${t}</span></div>\n    <div class="chips"><button class="chip ${e.off ? "on" : ""}" data-act="pr-off">${e.off ? "✨ " + prayerBoost().n : "✨ Offensive prayer off"}</button></div>\n    ${
    LV.prayer >= 43
      ? `<div class="chips">${[
          ["none", "🚫 No protection"],
          ["auto", "🤖 Auto"],
          ["melee", "⚔️ Melee"],
          ["ranged", "🏹 Missiles"],
          ["magic", "🔮 Magic"],
        ]
          .map(([t, a]) => `<button class="chip ${e.prot === t ? "on" : ""}" data-act="pr-prot" data-id="${t}">${a}</button>`)
          .join(
            "",
          )}</div>\n      <p class="muted small">${curMon().name} attacks with <b>${monStyle(curMon())}</b>. The right protection blocks ${curMon().boss ? 40 : 50}% of its damage.</p>`
      : '<p class="muted small">Protection prayers unlock at Prayer 43.</p>'
  }\n    <label class="toggle"><input type="checkbox" data-act="pr-pot" ${e.pot ? "checked" : ""}> Auto-drink prayer potions below 25% (have ${fmt(a)})</label>\n    <p class="muted tiny">Points refill slowly whenever you're not fighting.</p></div>`;
}
((reduction = ((e) =>
  function () {
    const t = LV.prayer,
      a = t >= 43 ? 0.25 + ((t - 43) / 56) * 0.15 : 0;
    let s = e() - a;
    return (
      S.combat.pray && protOn() && protStyle() === monStyle(curMon()) && (s += curMon()?.boss ? 0.4 : 0.5),
      Math.max(0, Math.min(0.8, s))
    );
  })(reduction)),
  (combatTick = ((e) =>
    function (t) {
      e(t);
      const a = PR(),
        s = S.combat,
        o = maxPP();
      if ((a.pp > o && (a.pp = o), s.fighting && s.mhp > 0)) {
        if (((a.pp = Math.max(0, a.pp - ppDrain() * t)), a.pot && a.pp < 0.25 * o)) {
          const e = ["super_restore", "prayer_potion"].find((e) => have(e));
          if (e) {
            remove(e, 1);
            const [t, s] = ITEMS[e].ppRestore;
            ((a.pp = Math.min(o, a.pp + t + o * s)), OFF || floaterOn("#php", "+🙏", "good"));
          }
        }
        a.pp <= 0 &&
          !a.warned &&
          ((a.warned = !0), OFF || toast("🙏 You have run out of prayer points. Bring prayer potions (Herblore 38) or rest.", "warn", 5e3));
      } else ((a.pp = Math.min(o, a.pp + (t * o) / 120)), a.pp > 0.5 * o && (a.warned = !1));
    })(combatTick)),
  (viewCombat = ((e) =>
    function () {
      const t = e();
      return "setup" !== (UI.ctab || "setup")
        ? t
        : t
            .replace(/<p class="small">🙏 Prayer: [\s\S]*?<\/p>/, "")
            .replace('<div class="panel"><h3>Combat style</h3>', prayerPanel() + '<div class="panel"><h3>Combat style</h3>');
    })(viewCombat)));
// v14.84: Void armour, Pest Control and Tombs of Amascut deleted (cut in v14.55).
const KC_MS = [50, 100, 250, 500, 1e3],
  kcTier = (e) => KC_MS.filter((t) => (S.kills[e.id] || 0) >= t).length;
((killMonster = ((e) =>
  function (t) {
    const a = t.boss ? kcTier(t) : 0,
      s = M.luck;
    a && (M.luck *= 1 + 0.05 * a);
    try {
      e(t);
    } finally {
      M.luck = s;
    }
    if (t.boss && kcTier(t) > a && !t.raid) {
      const e = KC_MS[kcTier(t) - 1],
        a = kcTier(t);
      (add("mystery_box", a), add("xp_lamp", 1));
      const s = `👑 ${fmt(e)} ${t.name} kills! Boss mastery ${kcTier(t)}: +${5 * kcTier(t)}% drop rate & +${3 * kcTier(t)}% damage against it. Bonus: ${a} mystery box${a > 1 ? "es" : ""} and a lamp.`;
      OFF ? OFFLOG.push(s) : (toast(s, "pet", 7e3), SFX.play("ach"));
    }
  })(killMonster)),
  (weaponVs = ((e) =>
    function (t) {
      return e(t) * (t?.boss ? 1 + 0.03 * kcTier(t) : 1);
    })(weaponVs)),
  (openMonsterInfo = ((e) =>
    function (t) {
      e(t);
      const a = MONSTER_BY_ID[t];
      if (a?.boss && !a.raid) {
        const e = kcTier(a),
          s = KC_MS[e];
        $("#modal .mon-info h3")?.insertAdjacentHTML(
          "beforebegin",
          `<p class="small">👑 Boss mastery <b class="y">${e}/5</b>${e ? ` (+${5 * e}% drops, +${3 * e}% damage)` : ""}${s ? ` · next at ${fmt(s)} kills (${fmt(S.kills[t] || 0)} now)` : " · maxed!"}</p>`,
        );
      }
    })(openMonsterInfo)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S.asc)) return;
      const t = S.trans?.perks || {};
      M.xp *= (1 / (1 + 0.06 * (S.asc.count || 0))) * Math.pow(1.25, t.wisdom || 0);
      const a = Object.keys(S.pets).length;
      ((M.xp *= 1 + 0.01 * a),
        (M.luck *= 1 + 0.01 * a),
        S.pets.phoenix && (M.rate.fire *= 1.05),
        S.pets.tiny_tempor && (M.rate.fish *= 1.05),
        S.pets.lavaling && (M.rate.mine *= 1.05));
      for (const e of STATION_ORDER) {
        const a = Math.pow(1.5, t.haste || 0);
        ((M.rate[e] *= a), (M.tap[e] *= a));
      }
      if (
        ((M.luck *= Math.pow(1.4, t.fortune || 0)), (M.dmg *= Math.pow(1.4, t.war || 0)), (M.sell *= Math.pow(1.3, t.midas || 0)), t.runes)
      ) {
        const e = 1 + 0.25 * t.runes;
        for (const t of STATION_ORDER) ((M.rate[t] *= e), (M.tap[t] *= e));
      }
    })(recalc4)));
const ascReqMult = () => 1 - 0.1 * (S?.trans?.perks?.pantheon || 0);
((capBonus = ((e) =>
  function () {
    return e() + 5 * (S?.trans?.perks?.caps || 0);
  })(capBonus)),
  (canFight = ((e) =>
    function (t) {
      const a = 2 * (S.trans?.perks?.rift || 0);
      if (!t.ascReq || !a) return e(t);
      const s = t.ascReq;
      t.ascReq = Math.max(0, s - a);
      try {
        return e(t);
      } finally {
        t.ascReq = s;
      }
    })(canFight)),
  (offlineHours = ((e) =>
    function () {
      return e() + 12 * (S.trans?.perks?.timeless || 0);
    })(offlineHours)),
  (ascend = ((e) =>
    function () {
      const t = S,
        a = S.asc.count;
      (e(),
        S !== t &&
          S.asc.count !== a &&
          ((S.trans = t.trans),
          (S.pc = t.pc),
          (S.autosell = t.autosell),
          t.combat?.pray && (S.combat.pray = { ...t.combat.pray, pp: maxPP() }),
          t.raids?.toaLvl && ((S.raids ||= {}).toaLvl = t.raids.toaLvl),
          applyCaps(),
          refreshLevels(),
          recalc(),
          save()));
    })(ascend)));
const TRANS_REQ = 10,
  TRANS_PERKS = [
    { id: "haste", icon: "⚡", name: "Godly Haste", max: 5, cost: (e) => 1 + e, desc: (e) => `All production ×${fmtD(Math.pow(1.5, e))}` },
    { id: "wisdom", icon: "📜", name: "Divine Wisdom", max: 5, cost: (e) => 1 + e, desc: (e) => `All XP ×${fmtD(Math.pow(1.25, e))}` },
    { id: "runes", icon: "🌀", name: "Eternal Engines", max: 3, cost: (e) => 2 + e, desc: (e) => `All production +${25 * e}%` },
    { id: "war", icon: "⚔️", name: "Avatar of War", max: 5, cost: (e) => 1 + e, desc: (e) => `Damage ×${fmtD(Math.pow(1.4, e))}` },
    {
      id: "fortune",
      icon: "🍀",
      name: "Treasure of the Gods",
      max: 5,
      cost: (e) => 1 + e,
      desc: (e) => `Rare drops ×${fmtD(Math.pow(1.4, e))}`,
    },
    {
      id: "midas",
      icon: "🪙",
      name: "Midas Touch",
      max: 3,
      cost: (e) => 1 + e,
      desc: (e) => `Sell prices ×${fmtD(Math.pow(1.3, e))} · start with 🪙${fmt([0, 1e6, 2e7, 5e8][e])}`,
    },
    {
      id: "pantheon",
      icon: "🏛️",
      name: "Head of the Pantheon",
      max: 3,
      cost: (e) => 2 + e,
      desc: (e) => `Ascension requirement −${10 * e}%`,
    },
    {
      id: "caps",
      icon: "📈",
      name: "Cap Breaker",
      max: 4,
      cost: (e) => 2 + 2 * e,
      desc: (e) => `Level caps +${5 * e} (beyond ascension caps)`,
    },
    {
      id: "memory",
      icon: "🧠",
      name: "Ascendant Memory",
      max: 3,
      cost: (e) => 2 + e,
      desc: (e) => `Keep ${[0, 25, 50, 100][e]}% of your essence perks when you transcend`,
    },
    {
      id: "estate",
      icon: "🏠",
      name: "Eternal Estate",
      max: 1,
      cost: () => 3,
      desc: (e) => (e ? "House, guild shares & training grounds are kept" : "Keep house, guild & training grounds when transcending"),
    },
    {
      id: "rift",
      icon: "🌌",
      name: "Rift Walker",
      max: 3,
      cost: (e) => 1 + e,
      desc: (e) => `Rift monsters need ${2 * e} fewer ascensions`,
    },
    {
      id: "devotion",
      icon: "🙏",
      name: "Devotion",
      max: 3,
      cost: (e) => 1 + e,
      desc: (e) => `+${100 * e} prayer points, −${10 * e}% prayer drain`,
    },
    { id: "timeless", icon: "⏳", name: "Timeless", max: 2, cost: (e) => 2 + e, desc: (e) => `+${12 * e}h offline progress` },
  ],
  tperk = (e) => S.trans?.perks?.[e] || 0,
  transGain = () => 1 + Math.max(0, (S.asc?.count || 0) - 10);
function transcend() {
  if ((S.asc?.count || 0) < 10) return toast("You need 10 ascensions to transcend.", "warn");
  const e = S,
    t = e.trans || { count: 0, shards: 0, perks: {} };
  (t.count++, (t.shards += transGain()));
  const a = {},
    s = [0, 0.25, 0.5, 1][t.perks.memory || 0];
  for (const t in e.asc.perks || {}) a[t] = Math.floor(e.asc.perks[t] * s);
  const o = {
    museum: e.museum,
    pets: e.pets,
    asc: { points: 0, count: 0, essence: 0, perks: a },
    lifetime: e.lifetime,
    settings: e.settings,
    clog: e.clog,
    ach: e.ach,
    ge: e.ge,
    loadouts: e.loadouts,
    cosmetic: e.cosmetic,
    locked: e.locked,
  };
  ((S = newState(o)), (S.trans = t), (S.autosell = e.autosell), (S.sboost = e.sboost || {}), (S.quests = {}), (S.diary = {}));
  for (const t in e.bank) SEASON_KEEP.has(t) && add(t, e.bank[t]);
  (t.perks.estate
    ? ((S.house = e.house || {}), (S.guild = e.guild || 0), (S.academy = { t: {}, grounds: e.academy?.grounds || 0, on: !0 }))
    : ((S.house = {}), (S.guild = 0), (S.academy = { t: {}, grounds: 0, on: !0 })),
    (S.coins = [25, 1e6, 2e7, 5e8][t.perks.midas || 0]),
    (S.unlocks = {}),
    (S.raids = {}),
    (S.well = {}),
    (S.clues = { active: null, done: e.clues?.done || {} }),
    ensureTargets(),
    applyCaps(),
    refreshLevels(),
    recalc(),
    save(),
    closeModal(),
    go("transcend"),
    burst(),
    SFX.play("pet"),
    openModal(
      `<div class="item-modal"><h2>✴️ Transcendence ${t.count}!</h2><p>Everything returns to dust… except you. You gain divine shards. You now have <b class="y">${t.shards}</b> to spend in the Pantheon.</p><p class="small">Ascend 10 times again to transcend once more. Each ascension past 10 adds an extra shard.</p><button class="btn big" data-act="close">Begin again</button></div>`,
    ));
}
function buyTPerk(e) {
  const t = TRANS_PERKS.find((t) => t.id === e),
    a = (S.trans ||= { count: 0, shards: 0, perks: {} }),
    s = a.perks[e] || 0;
  if (s >= t.max) return;
  const o = t.cost(s);
  if (a.shards < o) return toast(`You need ${o} divine shards.`, "warn");
  ((a.shards -= o),
    (a.perks[e] = s + 1),
    applyCaps(),
    refreshLevels(),
    recalc(),
    toast(`${t.icon} ${t.name} → ${s + 1}: ${t.desc(s + 1)}`, "pet"),
    SFX.play("ach"));
}
function viewTranscend() {
  const e = S.trans || { count: 0, shards: 0, perks: {} },
    t = S.asc.count,
    a = t >= 10;
  return (
    subHead("✴️ Transcendence") +
    `<div class="panel glow"><p>Transcending resets <b>everything</b>: levels, items, coins, ascensions, runes, essence, house, quests and diaries. You keep pets, the collection log, achievements, museum, cosmetics, seasonal items and your Transcendence perks.</p>\n      <div class="stats"><div>Transcendences</div><b>${e.count}</b><div>Divine shards</div><b class="y">${e.shards}</b><div>Ascensions this cycle</div><b>${t}/10</b></div>\n      <button class="btn big ${a ? "danger" : "disabled"}" data-act="trans">${a ? `Transcend for ${transGain()} shard${transGain() > 1 ? "s" : ""}…` : `Requires 10 ascensions (${t}/10)`}</button></div>\n    <div class="panel"><h3>✴️ The Pantheon <small class="muted">· permanent forever</small></h3>\n      ${TRANS_PERKS.map(
      (t) => {
        const a = e.perks[t.id] || 0,
          s = a >= t.max;
        return `<div class="upg ${a ? "got" : ""}"><div class="upg-icon">${t.icon}</div><div class="upg-main"><b>${t.name} ${a}/${t.max}</b><small>${a ? t.desc(a) : "Not learned"}${s ? "" : ` → ${t.desc(a + 1)}`}</small></div>\n        ${s ? '<span class="y">MAX</span>' : `<button class="btn ${e.shards < t.cost(a) ? "poor" : ""}" data-act="tperk" data-id="${t.id}">${t.cost(a)} ✴️</button>`}</div>`;
      },
    ).join("")}</div>`
  );
}
((viewAscension = ((e) =>
  function () {
    const t = S.trans || {};
    return (
      e() +
      `<div class="panel row-between"><div><b>✴️ Transcendence</b><br><small class="muted">${S.asc.count >= 10 ? "Ready! A deeper reset for divine shards." : `After 10 ascensions (${S.asc.count}/10) · ${t.shards || 0} shards`}</small></div><button class="btn" data-act="hub" data-id="transcend">Open</button></div>`
    );
  })(viewAscension)),
  (viewPets = ((e) =>
    function () {
      const t = Object.keys(S.pets).length;
      return e().replace(
        '<div class="panel"><div class="pet-grid">',
        `<div class="panel small">🐾 Pet collection bonus: <b class="y">+${t}% rare-drop luck</b> (1% per pet). Combat pets add +3% max hit each, and skilling pets speed up their skill.</div><div class="panel"><div class="pet-grid">`,
      );
    })(viewPets)));
const CLOUD_KEY = "clickscape_cloud",
  cloudCfg = () => {
    try {
      return JSON.parse(localStorage.getItem(CLOUD_KEY)) || {};
    } catch (e) {
      return {};
    }
  },
  cloudSet = (e) => localStorage.setItem(CLOUD_KEY, JSON.stringify(e));
async function cloudUpload(e) {
  const t = cloudCfg();
  if (!t.token) return e || toast("Add a GitHub token first.", "warn");
  save();
  const a = { description: "Clickscape save", public: !1, files: { "clickscape-save.json": { content: localStorage.getItem(SAVE_KEY) } } };
  try {
    const s = await fetch(t.gist ? `https://api.github.com/gists/${t.gist}` : "https://api.github.com/gists", {
      method: t.gist ? "PATCH" : "POST",
      headers: { Authorization: `Bearer ${t.token}`, Accept: "application/vnd.github+json" },
      body: JSON.stringify(a),
    });
    if (!s.ok) throw new Error(s.status);
    const o = await s.json();
    ((t.gist = o.id), (t.last = Date.now()), cloudSet(t), e || toast("☁️ Save uploaded to the cloud.", "rare"));
  } catch (t) {
    e || toast(`☁️ Upload failed (${t.message}). Check your token has the "gist" permission.`, "warn", 6e3);
  }
}
async function cloudDownload() {
  const e = cloudCfg();
  if (!e.token || !e.gist) return toast("No cloud save found yet. Upload from your other device first, or paste its gist ID.", "warn", 6e3);
  try {
    const t = await fetch(`https://api.github.com/gists/${e.gist}`, {
      headers: { Authorization: `Bearer ${e.token}`, Accept: "application/vnd.github+json" },
    });
    if (!t.ok) throw new Error(t.status);
    const s = (await t.json()).files["clickscape-save.json"];
    let o = s.content;
    s.truncated && (o = await (await fetch(s.raw_url)).text());
    if (!JSON.parse(o).xp) throw new Error("bad save");
    ((SAVE_LOCK = !0),
      localStorage.setItem(SAVE_KEY, o),
      toast("☁️ Cloud save loaded, reloading…"),
      setTimeout(() => location.reload(), 400));
  } catch (e) {
    toast(`☁️ Download failed (${e.message}).`, "warn", 6e3);
  }
}
(setInterval(() => {
  const e = cloudCfg();
  e.token && e.auto && !document.hidden && cloudUpload(!0);
}, 6e5),
  (viewSettings = ((e) =>
    function () {
      const t = cloudCfg();
      return e().replace(
        '<div class="panel"><h3>📁 Save file</h3>',
        `<div class="panel"><h3>☁️ Cloud save</h3>\n      <p class="muted small">Sync your save between devices with a free private GitHub Gist. Create a token at github.com → Settings → Developer settings → Personal access tokens (classic) with only the <b>gist</b> box ticked, then paste it on each device. The token is stored only on this device.</p>\n      <input id="cloud-token" type="password" class="qty-in" placeholder="GitHub token (ghp_…)" value="${esc(t.token || "")}" autocomplete="off">\n      <input id="cloud-gist" type="text" class="qty-in" placeholder="Gist ID (filled in after first upload)" value="${esc(t.gist || "")}" autocomplete="off">\n      <div class="row-btns"><button class="btn" data-act="cloud-save">💾 Save settings</button><button class="btn" data-act="cloud-up">⬆️ Upload</button><button class="btn" data-act="cloud-down">⬇️ Download</button></div>\n      <label class="toggle"><input type="checkbox" data-act="cloud-auto" ${t.auto ? "checked" : ""}> Auto-upload every 10 minutes</label>\n      ${t.last ? `<p class="muted tiny">Last upload: ${new Date(t.last).toLocaleString()}</p>` : ""}</div>\n    <div class="panel"><h3>📁 Save file</h3>`,
      );
    })(viewSettings)),
  ["prayer_potion", "super_restore"].forEach((e) => (SOURCES[e] ||= []).push("Herblore")),
  ach("trans_1", "Beyond the Veil", "Transcend for the first time", "✴️", (e) => (e.S.trans?.count || 0) >= 1, 50));
for (const e of MONSTERS) MONSTER_BY_ID[e.id] = e;
Object.keys(ITEMS).forEach((e) => {
  e in ITEM_ORDER || (ITEM_ORDER[e] = Object.keys(ITEM_ORDER).length);
});
for (const e of [
  "pharaoh_fang",
  "lanternring",
  "elidinis_ward",
  "sunscale_mask",
  "sunscale_body",
  "sunscale_chaps",
  "tumekens_shadow",
  "prayer_potion",
  "super_restore",
])
  GE_SET.has(e) || (GE_ITEMS.push(e), GE_SET.add(e));
(Object.assign(VIEWS, { transcend: viewTranscend, ascension: viewAscension, pets: viewPets, settings: viewSettings, combat: viewCombat }),
  HUB_VIEWS.push("transcend"),
  (viewSig = ((e) =>
    function () {
      if ("transcend" === UI.view) return JSON.stringify(S.trans || {}) + S.asc.count;
      if ("combat" === UI.view) {
        const t = S.combat.pray || {};
        return (
          e() +
          (t.off ? 1 : 0) +
          t.prot +
          (t.pot ? 1 : 0) +
          ""
        );
      }
      return "ascension" === UI.view ? e() + JSON.stringify(S.trans || {}) : e();
    })(viewSig)),
  setInterval(() => {
    const e = $(".hpbar.pp");
    if (!e || !S.combat.pray) return;
    const t = S.combat.pray,
      a = maxPP();
    ((e.querySelector("i").style.width = Math.min(100, (t.pp / a) * 100) + "%"),
      (e.querySelector("span").textContent = `${Math.floor(t.pp)} / ${a}`));
  }, 500),
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("[data-nav]")) return;
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const a = t.dataset;
      let s = !0;
      switch (a.act) {
        case "pr-off":
          ((PR().off = !PR().off), recalc());
          break;
        case "pr-prot":
          PR().prot = a.id;
          break;
        case "pr-pot":
          PR().pot = t.checked;
          break;
        case "trans":
          return (
            openModal(
              `<h2>✴️ Transcend?</h2><p>This resets <b>everything</b>, including all ascensions, runes, essence, house and quests, for <b class="y">${transGain()}</b> divine shard${transGain() > 1 ? "s" : ""}.</p><button class="btn big danger" data-act="trans-yes">Transcend</button><button class="btn" data-act="close">Not yet</button>`,
            ),
            void e.stopImmediatePropagation()
          );
        case "trans-yes":
          return (transcend(), void e.stopImmediatePropagation());
        case "tperk":
          buyTPerk(a.id);
          break;
        case "cloud-save": {
          const e = cloudCfg();
          ((e.token = $("#cloud-token").value.trim()),
            (e.gist = $("#cloud-gist").value.trim() || void 0),
            cloudSet(e),
            toast("☁️ Cloud settings saved."));
          break;
        }
        case "cloud-up": {
          const e = cloudCfg(),
            t = $("#cloud-token")?.value.trim();
          (t && ((e.token = t), (e.gist = $("#cloud-gist").value.trim() || e.gist), cloudSet(e)), cloudUpload());
          break;
        }
        case "cloud-down": {
          const e = cloudCfg(),
            t = $("#cloud-token")?.value.trim();
          (t && ((e.token = t), (e.gist = $("#cloud-gist").value.trim() || e.gist), cloudSet(e)), cloudDownload());
          break;
        }
        case "cloud-auto": {
          const e = cloudCfg();
          ((e.auto = t.checked), cloudSet(e));
          break;
        }
        default:
          s = !1;
      }
      s && (e.stopImmediatePropagation(), (UI.force = !0), render(), liveUpdate());
    },
    !0,
  ));
//# sourceURL=ext10.js
