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
const VOID_SET = [
  ["warden_knight_top", "Void knight top", "body", "platebody", 100],
  ["warden_knight_robe", "Void knight robe", "legs", "robeskirt", 100],
  ["warden_knight_gloves", "Void knight gloves", "hands", "gloves", 60],
  ["warden_melee_helm", "Void melee helm", "head", "full_helm", 80],
  ["warden_ranger_helm", "Void ranger helm", "head", "coif", 80],
  ["warden_mage_helm", "Void mage helm", "head", "hat", 80],
  ["elite_warden_top", "Elite void top", "body", "platebody", 250],
  ["elite_warden_robe", "Elite void robe", "legs", "robeskirt", 250],
];
function voidStyle() {
  const e = S.equip,
    t = ["warden_knight_top", "elite_warden_top"].includes(e.body),
    a = ["warden_knight_robe", "elite_warden_robe"].includes(e.legs);
  if (!t || !a || "warden_knight_gloves" !== e.hands) return null;
  const s = { warden_melee_helm: "melee", warden_ranger_helm: "ranged", warden_mage_helm: "magic" }[e.head];
  return s ? { s: s, elite: "elite_warden_top" === e.body && "elite_warden_robe" === e.legs } : null;
}
(VOID_SET.forEach(([e, t, a, s]) =>
  gear(
    e,
    t,
    a,
    [0, 0, "body" === a ? 45 : "legs" === a ? 30 : 8],
    { defence: 42 },
    { kind: s, tint: e.startsWith("elite") ? "#e8e0c8" : "#3a3a3a", trim: "#c8a83a", untradeable: !0, value: 1, void: !0 },
  ),
),
  it7("pc_points", "Pest Control points", 0, "emblem", "#8a3ad8", { hidden: !0 }));
const PC_RUN = ["pc_portal_purple", "pc_portal_blue", "pc_portal_yellow", "pc_portal_red"];
([
  ["purple", "Purple"],
  ["blue", "Blue"],
  ["yellow", "Yellow"],
  ["red", "Red"],
].forEach(([e, t], a) =>
  MON({
    id: "pc_portal_" + e,
    name: t + " portal",
    icon: "🌀",
    hue: [270, 210, 50, 0][a],
    lvl: 90,
    hp: 160,
    atk: 70,
    def: 60 + 10 * a,
    mh: 10,
    spd: 2.6,
    area: "minigames",
    raid: "pc",
    order: a,
    minCombat: 40,
    drops: [],
  }),
),
  (raidKill = ((e) =>
    function (t) {
      if ("pc" !== t.raid) return e(t);
      if (t.order < PC_RUN.length - 1) return ((S.combat.mon = PC_RUN[t.order + 1]), void (UI.force = !0));
      ((S.pc = S.pc || { pts: 0, games: 0 }),
        (S.pc.pts += 12),
        S.pc.games++,
        gainCoins(500 + 20 * combatLevel()),
        OFF
          ? OFFLOG.push("🛡️ Won a game of Pest Control (+12 points).")
          : toast(`🛡️ The Void Knight is safe! +12 Pest Control points (${S.pc.pts}).`, "rare"),
        (S.combat.mon = PC_RUN[0]),
        (UI.force = !0));
    })(raidKill)),
  gear(
    "pharaoh_fang",
    "Osmumten's fang",
    "weapon",
    [105, 103, 0],
    { attack: 82 },
    { kind: "sword", tint: "#e8d8a0", spd: 0.85, value: 4e7 },
  ),
  gear("lanternring", "Lightbearer", "ring", [0, 0, 0], null, { kind: "ring", tint: "#ffd84a", value: 8e6 }),
  gear(
    "elidinis_ward",
    "Elidinis' ward",
    "shield",
    [0, 0, 53],
    { defence: 80, prayer: 80 },
    { kind: "kiteshield", tint: "#3ac8c8", matk: 25, mdmg: 5, value: 2e7 },
  ),
  gear(
    "sunscale_mask",
    "Masori mask",
    "head",
    [0, 0, 8],
    { defence: 30, ranged: 80 },
    { kind: "coif", tint: "#c8a83a", ratk: 12, rstr: 2, value: 15e6 },
  ),
  gear(
    "sunscale_body",
    "Masori body",
    "body",
    [0, 0, 59],
    { defence: 30, ranged: 80 },
    { kind: "dhidebody", tint: "#c8a83a", ratk: 43, rstr: 4, value: 3e7 },
  ),
  gear(
    "sunscale_chaps",
    "Masori chaps",
    "legs",
    [0, 0, 35],
    { defence: 30, ranged: 80 },
    { kind: "chaps", tint: "#c8a83a", ratk: 27, rstr: 2, value: 25e6 },
  ),
  gear(
    "tumekens_shadow",
    "Tumeken's shadow",
    "weapon",
    [0, 0, 0],
    { magic: 85 },
    { kind: "staff", tint: "#5a2a8a", wclass: "magic", cast: "celestial", matk: 35, mdmg: 30, twoHanded: !0, spd: 1, value: 9e8 },
  ),
  (PETS.tumekens_guardian = { name: "Tumeken's guardian", icon: "🐈‍⬛", st: "combat", chance: 0, desc: "+3% combat max hit (ToA pet)" }));
const RAID_TOA = ["sunvault_sobekar", "sunvault_scarabis", "sunvault_baboonar", "sunvault_akhenon", "sunvault_wardens"],
  TOA_BASE = {};
[
  ["sunvault_sobekar", "Zebak", "🐊", 380, 450, 300, 180, 32, 3, "magic", "ranged"],
  ["sunvault_scarabis", "Kephri", "🪲", 300, 400, 260, 220, 28, 2.4, "ranged", "magic"],
  ["sunvault_baboonar", "Ba-Ba", "🐒", 380, 480, 320, 160, 34, 3, "melee", "melee"],
  ["sunvault_akhenon", "Akkha", "⚱️", 400, 500, 330, 200, 34, 3, "magic", "magic"],
  ["sunvault_wardens", "Elidinis & Tumeken", "🗿", 900, 1200, 420, 240, 44, 3, "melee", "magic"],
].forEach(([e, t, a, s, o, n, r, i, c, d, l], p) => {
  (MON({
    id: e,
    name: t,
    icon: a,
    lvl: s,
    hp: o,
    atk: n,
    def: r,
    mh: i,
    spd: c,
    weak: d,
    atype: l,
    area: "raids",
    raid: "sunvault",
    order: p,
    boss: "sunvault_wardens" === e,
    minCombat: 100,
    drops: [],
  }),
    (TOA_BASE[e] = { hp: o, atk: n, def: r, mh: i }));
});
const TOA_UNIQUES = [
    ["lanternring", 7],
    ["pharaoh_fang", 7],
    ["elidinis_ward", 3],
    ["sunscale_mask", 2],
    ["sunscale_body", 2],
    ["sunscale_chaps", 2],
    ["tumekens_shadow", 1],
  ],
  TOA_COMMON = [
    ["coins", 3e4, 12e4],
    ["blood_glyphstone", 100, 400],
    ["cut_diamond", 3, 8],
    ["volcanic_bar", 8, 20],
    ["magic_logs", 20, 60],
    ["dragon_bones", 5, 15],
  ];
function toaScale() {
  const e = S.raids?.toaLvl || 0,
    t = 1 + e / 250;
  for (const a of RAID_TOA) {
    const s = MONSTER_BY_ID[a],
      o = TOA_BASE[a];
    ((s.hp = Math.round(o.hp * t)),
      (s.atk = Math.round(o.atk * t)),
      (s.def = Math.round(o.def * (1 + e / 500))),
      (s.mh = Math.round(o.mh * (1 + e / 400))));
  }
}
((raidKill = ((e) =>
  function (t) {
    if ("sunvault" !== t.raid) return e(t);
    const a = (S.raids ||= {});
    if ("sunvault_wardens" !== t.id) return ((S.combat.mon = RAID_TOA[t.order + 1]), void (UI.force = !0));
    ((a.sunvault = (a.sunvault || 0) + 1), track("raid", "sunvault", 1));
    const s = a.toaLvl || 0,
      o = [];
    if (rnd() < 0.1 * (1 + s / 150) * M.luck) {
      const e = pickWeighted(TOA_UNIQUES);
      (rareGet(e, 1, "drop"),
        logItem(e, 1),
        o.push("💜 " + ITEMS[e].name),
        (a.toaPurples = (a.toaPurples || 0) + 1),
        rnd() < (1 / 60) * (1 + s / 300) && givePet("tumekens_guardian"));
    } else
      for (let e = 0; e < 2; e++) {
        const [e, t, a] = TOA_COMMON[randInt(0, TOA_COMMON.length - 1)],
          n = 1 + s / 300;
        if ("coins" === e) {
          const e = Math.round(randInt(t, a) * n);
          (gainCoins(e), o.push("🪙" + fmt(e)));
        } else {
          const s = Math.round(randInt(t, a) * n);
          (add(e, s), o.push(`${s} × ${ITEMS[e].name}`));
        }
      }
    const n = `⚱️ Tombs of Amascut (level ${s}) complete (${a.sunvault}): ${o.join(", ")}`;
    (OFF ? OFFLOG.push(n) : (toast(n, o[0]?.startsWith("💜") ? "pet" : "rare", 7e3), SFX.play(o[0]?.startsWith("💜") ? "pet" : "clue")),
      (S.combat.mon = RAID_TOA[0]),
      (UI.force = !0));
  })(raidKill)),
  (raidPanel = ((e) =>
    function () {
      const t = S.raids || {},
        a = curMon(),
        s = "sunvault" === a.raid ? a.order : -1,
        o = t.toaLvl || 0;
      return (
        e() +
        `<div class="panel"><h3>⚱️ Tombs of Amascut <small class="muted">· ${fmt(t.sunvault || 0)} completions · ${fmt(t.toaPurples || 0)} purples</small></h3>\n    <div class="chips">${RAID_TOA.map((e, t) => `<span class="chip ${t < s ? "on" : ""}">${MONSTER_BY_ID[e].icon} ${MONSTER_BY_ID[e].name.split(" ")[0]}${t < s ? " ✔" : ""}</span>`).join("")}</div>\n    <p class="small">Raid level <b class="y">${o}</b>: monsters ×${fmtD(1 + o / 250)} HP · purple chance ×${fmtD(1 + o / 150)} (1/${Math.round(10 / (1 + o / 150))}).</p>\n    <div class="chips">${[0, 100, 200, 300, 400, 500].map((e) => `<button class="chip ${o === e ? "on" : ""}" data-act="sunvault-lvl" data-id="${e}">${e}</button>`).join("")}</div>\n    <p class="muted small">Uniques: Lightbearer, Osmumten's fang, Elidinis' ward, Masori armour and Tumeken's shadow. Requires combat level 100.</p>\n    <button class="btn big" data-act="sunvault-start">${S.combat.fighting && "sunvault" === a.raid ? "Raid in progress…" : "Enter the Tombs"}</button></div>`
      );
    })(raidPanel)),
  (viewCombat = ((e) =>
    function () {
      const t = e();
      if ("minigames" !== (UI.area || curMon().area) || "monsters" !== UI.ctab) return t;
      const s = S.pc || { pts: 0, games: 0 },
        o = curMon(),
        n = voidStyle(),
        r = `<div class="panel"><h3>🛡️ Pest Control <small class="muted">· ${fmt(s.pts)} points · ${fmt(s.games)} games</small></h3>\n    <p class="small">Destroy the four portals to save the Void Knight. Each win gives <b>12 points</b> and coins. Requires combat 40.</p>\n    <button class="btn big" data-act="pc-start">${S.combat.fighting && "pc" === o.raid ? "Game in progress…" : "Board the lander"}</button>\n    <h3>Void Knight rewards</h3><p class="muted small">Full void (top, robe, gloves + a helm) gives +10% accuracy and damage for that helm's style (ranged +12.5%). Elite void adds +5% more. ${n ? `<span class="y">Active: ${n.s}${n.elite ? " (elite)" : ""}</span>` : ""}</p>\n    <div class="list">${VOID_SET.map(([e, t, , , a]) => `<div class="upg ${have(e) || Object.values(S.equip).includes(e) ? "got" : ""}"><div class="upg-icon">${itemIcon(e)}</div><div class="upg-main"><b>${t}</b><small>${a} points</small></div><button class="btn ${s.pts < a ? "poor" : ""}" data-act="pc-buy" data-id="${e}">Buy</button></div>`).join("")}</div></div>`,
        i = t.indexOf('<div class="list">');
      return i > 0 ? t.slice(0, i) + r + t.slice(i) : t + r;
    })(viewCombat)));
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
      const s = voidStyle();
      s && s.s === wclass() && ((M.capeAcc *= 1.1), (M.dmg *= ("ranged" === s.s ? 1.125 : 1.1) * (s.elite ? 1.05 : 1)));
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
        `<div class="panel small">🐾 Pet collection bonus: <b class="y">+${t}% XP and +${t}% rare-drop luck</b> (1% per pet). Combat pets add +3% max hit each, and skilling pets speed up their skill.</div><div class="panel"><div class="pet-grid">`,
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
  CLOG.push({
    id: "sunvault",
    name: "Tombs of Amascut",
    icon: "⚱️",
    cat: "Raids",
    items: [...TOA_UNIQUES.map((e) => e[0]), "pet:tumekens_guardian"],
  }),
  CLOG.push({ id: "pc", name: "Pest Control", icon: "🛡️", cat: "Minigames", items: VOID_SET.map((e) => e[0]) }),
  CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)),
  TOA_UNIQUES.forEach(([e]) => (SOURCES[e] ||= []).push("Tombs of Amascut (raid purple)")),
  VOID_SET.forEach(([e, , , , t]) => (SOURCES[e] ||= []).push(`Pest Control reward shop (${t} points)`)),
  ["prayer_potion", "super_restore"].forEach((e) => (SOURCES[e] ||= []).push("Herblore")),
  ach("sunvault_1", "Tomb Raider", "Complete the Tombs of Amascut", "⚱️", (e) => (e.S.raids?.sunvault || 0) >= 1, 25),
  ach(
    "sunvault_300",
    "Expert Raider",
    "Complete a level 300+ Tombs of Amascut",
    "🏺",
    (e) => (e.S.raids?.sunvault || 0) >= 1 && (e.S.raids?.toaLvl || 0) >= 300,
    40,
  ),
  ach("void_set", "Knight of the Void", "Wear a full void set", "🛡️", () => !!voidStyle(), 15),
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
          ("monsters" === UI.ctab ? JSON.stringify(S.pc || {}) + (S.raids?.toaLvl || 0) : "")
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
        case "pc-start": {
          const e = curMon();
          if (S.combat.fighting && "pc" === e.raid) break;
          (S.combat.fighting && retreat(), (S.combat.mon = PC_RUN[0]), startFight());
          break;
        }
        case "pc-buy": {
          const e = VOID_SET.find((e) => e[0] === a.id),
            t = (S.pc ||= { pts: 0, games: 0 });
          if (t.pts < e[4]) {
            toast(`You need ${e[4]} Pest Control points.`, "warn");
            break;
          }
          ((t.pts -= e[4]), add(e[0], 1), logItem(e[0], 1), toast(`🛡️ You receive a ${e[1]}.`, "rare"));
          break;
        }
        case "sunvault-lvl":
          if (S.combat.fighting && "sunvault" === curMon().raid) {
            toast("Finish or leave the current raid first.", "warn");
            break;
          }
          (((S.raids ||= {}).toaLvl = +a.id), toaScale());
          break;
        case "sunvault-start": {
          const e = curMon();
          if (S.combat.fighting && "sunvault" === e.raid) break;
          (S.combat.fighting && retreat(), toaScale(), (S.combat.mon = RAID_TOA[0]), startFight());
          break;
        }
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
