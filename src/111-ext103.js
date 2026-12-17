"use strict";
const DV = () => (S.delve ||= { active: !1 }),
  dvOn = () => !!S?.delve?.active,
  dvBless = (e) => (S?.delve?.active && S.delve.bless?.[e]) || 0,
  LEGENDS = [
    {
      id: "leg_storm",
      name: "Stormcaller amulet",
      slot: "neck",
      kind: "amulet",
      st: [12, 10, 12],
      extra: { ratk: 12, matk: 12, mdmg: 6 },
      tint: "#7ac8ff",
      trim: "#ffffff",
      ab: "15% of your hits call down chain lightning: an extra strike at 60% power",
      price: 1100,
    },
    {
      id: "leg_echo",
      name: "Echo ring",
      slot: "ring",
      kind: "ring",
      st: [6, 8, 6],
      extra: { ratk: 6, matk: 6 },
      tint: "#c8a0ff",
      trim: "#ffe08a",
      ab: "Every 10th hit echoes: you strike again at full power",
      price: 1e3,
    },
    {
      id: "leg_blood",
      name: "Bloodrage ring",
      slot: "ring",
      kind: "ring",
      st: [8, 10, 4],
      extra: {},
      tint: "#e0303a",
      trim: "#2a0a0a",
      ab: "While under 40% health, every hit heals you for 4% of your max health",
      price: 900,
    },
    {
      id: "leg_momentum",
      name: "Gauntlets of Momentum",
      slot: "hands",
      kind: "gloves",
      st: [14, 12, 10],
      extra: { ratk: 8 },
      tint: "#e8a040",
      trim: "#5a3a10",
      ab: "Each hit in a row adds +2% damage (up to +30%); taking a hit resets it",
      price: 1200,
    },
    {
      id: "leg_ward",
      name: "Wardstone cape",
      slot: "cape",
      kind: "cape",
      st: [6, 6, 22],
      extra: {},
      tint: "#4a9a8a",
      trim: "#d8f0e8",
      ab: "Absorbs a boss mechanic's heavy hit completely, once every 30 seconds",
      price: 1e3,
    },
    {
      id: "leg_treads",
      name: "Treads of the Delver",
      slot: "feet",
      kind: "boots",
      st: [8, 6, 14],
      extra: {},
      tint: "#3a3a5a",
      trim: "#9a8aff",
      ab: "In the Delve: +25% tokens and +10% damage",
      price: 800,
    },
  ],
  LEG_BY = Object.fromEntries(LEGENDS.map((e) => [e.id, e]));
for (const e of LEGENDS)
  (gear(e.id, e.name, e.slot, e.st, null, {
    kind: e.kind,
    tint: e.tint,
    trim: e.trim,
    rare: !0,
    untradeable: !0,
    legendary: !0,
    value: 5e6,
    desc: `Legendary · ${e.ab}.`,
    ...e.extra,
  }),
    (SOURCES[e.id] ||= []).push("The Delve: boss floors (every 5th) and the Delve shop"));
(CLOG.push({ id: "delve", name: "The Delve", icon: "🕳️", cat: "Minigames", items: LEGENDS.map((e) => e.id) }),
  LEGENDS.forEach((e) => CLOG_ITEMS.add(e.id)),
  LEGENDS.forEach((e) => SEASON_KEEP.add(e.id)),
  SEASON_KEEP.add("daily_chest"));
const legOn = (e) => Object.values(S.equip || {}).includes(e),
  legCount = () => LEGENDS.filter((e) => legOn(e.id)).length,
  LEG = { mom: 0, echo: 0, ward: 0, guard: !1 };
((playerAttack = ((e) =>
  function (t, a = 1, s = 1, n) {
    if (LEG.guard) return e.apply(this, arguments);
    let o = a;
    legOn("leg_momentum") && (o *= 1 + 0.02 * Math.min(15, LEG.mom));
    let l = e.call(this, t, o, s, n);
    const i = S.combat;
    if (l > 0) {
      legOn("leg_momentum") && LEG.mom++;
      const extra = (t, a) => {
        if (!(i.mhp <= 0) && i.fighting) {
          LEG.guard = !0;
          try {
            const n = e.call(this, !1, o * t, s, !0) || 0;
            ((l += n), !OFF && n > 0 && floaterOn?.("#mstage", a, "good"));
          } finally {
            LEG.guard = !1;
          }
        }
      };
      (legOn("leg_echo") && ++LEG.echo >= 10 && ((LEG.echo = 0), extra(1, "🔁 Echo!")),
        legOn("leg_storm") && rnd() < 0.15 && extra(0.6, "⚡ Chain lightning!"),
        legOn("leg_blood") && i.hp < 0.4 * maxHp() && (i.hp = Math.min(maxHp(), i.hp + Math.max(1, Math.round(0.04 * maxHp())))));
    }
    return l;
  })(playerAttack)),
  (monsterAttack = ((e) =>
    function () {
      const t = S.combat.hp;
      (e.apply(this, arguments), S.combat.hp < t && (LEG.mom = 0));
    })(monsterAttack)),
  (heavyHit = ((e) =>
    function (t, a) {
      const s = Date.now();
      return legOn("leg_ward") && s > LEG.ward
        ? ((LEG.ward = s + 3e4), void (OFF || toast("🛡️ Your Wardstone cape absorbs the blow!", "rare", 2200)))
        : dvBless("ward") && !S.delve.wardUsed
          ? ((S.delve.wardUsed = !0), void (OFF || toast("🕊️ Blessing of Warding absorbs the blow!", "rare", 2200)))
          : e.apply(this, arguments);
    })(heavyHit)),
  (recalc4 = ((e) =>
    function () {
      (e(),
        S?.asc &&
          (legCount() >= 3 && (M.dmg *= 1.15),
          dvOn() &&
            ((M.dmg *= Math.pow(1.25, dvBless("might")) * (legOn("leg_treads") ? 1.1 : 1)), (M.aspd *= Math.pow(0.87, dvBless("fury"))))));
    })(recalc4)),
  (reduction = ((e) =>
    function () {
      return Math.min(0.8, e() + 0.1 * dvBless("stone"));
    })(reduction)),
  (openItemModal = ((e) =>
    function (t, a) {
      e(t, a);
      const s = LEG_BY[t];
      if (!s) return;
      const n = $("#modal .item-modal");
      n &&
        !n.querySelector(".leg-ab") &&
        n
          .querySelector("h2")
          ?.insertAdjacentHTML(
            "afterend",
            `<p class="leg-ab">✨ <b>Legendary ability</b>: ${s.ab}.<br><small class="muted">Wear 3 legendary pieces for +15% damage everywhere (${legCount()}/3 worn).</small></p>`,
          );
    })(openItemModal)));
const BLESS = [
    { id: "might", icon: "💪", name: "Might", desc: "Damage ×1.25" },
    { id: "fury", icon: "⚡", name: "Fury", desc: "Attack 13% faster" },
    { id: "stone", icon: "🪨", name: "Stoneskin", desc: "Take 10% less damage" },
    { id: "vigor", icon: "💚", name: "Vigor", desc: "Heal 25% of your max health after every kill" },
    { id: "ward", icon: "🕊️", name: "Warding", desc: "The first boss-mechanic hit each floor does no damage" },
    { id: "greed", icon: "🎟️", name: "Greed", desc: "+40% Delve tokens" },
  ],
  BLESS_BY = Object.fromEntries(BLESS.map((e) => [e.id, e])),
  TWISTS = [
    { id: "frenzy", icon: "😤", name: "Frenzy", desc: "Foes attack 30% faster" },
    { id: "armour", icon: "🛡️", name: "Ironhide", desc: "Foes have much more defence" },
    { id: "glass", icon: "🗡️", name: "Glass cannon", desc: "Foes hit 50% harder but have 25% less health" },
    { id: "famine", icon: "🍂", name: "Famine", desc: "Food heals half as much this floor" },
    { id: "titan", icon: "🗿", name: "Titans", desc: "Foes have 60% more health" },
  ],
  TWIST_BY = Object.fromEntries(TWISTS.map((e) => [e.id, e]));
autoEat = ((e) =>
  function () {
    const t = S.combat.hp,
      a = e.apply(this, arguments);
    return (a && dvOn() && "famine" === S.delve.twist && (S.combat.hp = Math.round(t + (S.combat.hp - t) / 2)), a);
  })(autoEat);
const DV_SKIP = new Set(["event", "echo", "rift", "beyond", "raids", "minigames", "badlands"]),
  dvPool = (e) =>
    MONSTERS.filter(
      (t) =>
        !(
          !!t.boss !== e ||
          t.raid ||
          t.season ||
          t.needs ||
          t.leaf ||
          t.noMelee ||
          t.sl ||
          t.god ||
          t.sacrifice ||
          t.ascReq ||
          t.minCombat ||
          DV_SKIP.has(t.area) ||
          !(t.hp > 0) ||
          !(t.lvl > 0)
        ),
    );
function dvTemplate(e, t) {
  const a = dvPool(e);
  if (!a.length) return MONSTERS[0];
  const s = a.filter((e) => e.lvl >= 0.6 * t && e.lvl <= 1.5 * t),
    n = s.length
      ? s
      : a
          .slice()
          .sort((e, a) => Math.abs(e.lvl - t) - Math.abs(a.lvl - t))
          .slice(0, 4);
  return n[Math.floor(Math.random() * n.length)];
}
function dvFoe() {
  const e = DV(),
    t = e.floor,
    s = t % 5 == 0 && 3 === e.fight,
    n = Math.max(5, combatLevel() * (0.72 + 0.045 * t) * (s ? 1.15 : 1)),
    o = dvTemplate(s, n),
    l = n / Math.max(1, o.lvl),
    i = 1 + 0.09 * (t - 1),
    d = e.twist,
    r = s ? "delve_boss" : "delve_foe",
    c = {
      id: r,
      name: (s ? "Delve warden: " : "") + o.name,
      icon: o.icon,
      hue: o.hue,
      weak: o.weak,
      area: "delve",
      delve: !0,
      boss: s,
      lvl: Math.round(n),
      hp: Math.max(5, Math.round(o.hp * l * i * (s ? 1.6 : 1) * ("glass" === d ? 0.75 : 1) * ("titan" === d ? 1.6 : 1))),
      atk: Math.round(o.atk * l * Math.sqrt(i)),
      def: Math.round(o.def * l * ("armour" === d ? 1.6 : 1)),
      mh: Math.max(1, Math.round(o.mh * l * Math.pow(i, 0.6) * ("glass" === d ? 1.5 : 1))),
      spd: (o.spd || 2.4) * ("frenzy" === d ? 0.77 : 1),
      coins: [0, 0],
      drops: [],
    };
  return (
    (MONSTER_BY_ID[r] = c),
    (S.combat.mon = r),
    s && "undefined" != typeof BOSS_STYLE_OF && (bossStyle(o), (BOSS_STYLE_OF.delve_boss = BOSS_STYLE_OF[o.id])),
    c
  );
}
canFight = ((e) =>
  function (t) {
    return t?.delve
      ? "ranged" !== wclass() || ammoOk() || bestAmmo()
        ? ""
        : "You need ammo your weapon can fire"
      : e.apply(this, arguments);
  })(canFight);
const dvTokensFor = (e) => Math.round((2 + e) * (e % 5 == 0 ? 3 : 1) * (1 + 0.4 * dvBless("greed")) * (legOn("leg_treads") ? 1.25 : 1));
function dvStart() {
  if (combatLevel() < 20) return toast("🕳️ The Delve opens at combat level 20.", "warn");
  ((S.delve = { active: !0, floor: 1, fight: 1, run: 0, bless: {}, twist: null, wardUsed: !1, choosing: null, kills: 0 }),
    (LEG.mom = 0),
    dvFoe(),
    recalc(),
    startFight(!0),
    go("combat"),
    (UI.force = !0),
    render(),
    toast("🕳️ You descend into the Delve. Floor 1…", "rare", 3e3));
}
function dvEnd(e) {
  const t = DV();
  if (!t.active) return;
  const a = "died" === e ? Math.floor(t.run / 2) : t.run,
    s = t.floor - (t.choosing ? 0 : 1);
  ((S.lifetime.delveTokens = (S.lifetime.delveTokens || 0) + a),
    (S.lifetime.delveBest = Math.max(S.lifetime.delveBest || 0, s)),
    (S.lifetime.delveRuns = (S.lifetime.delveRuns || 0) + 1),
    (t.active = !1),
    (t.choosing = null),
    (t.last = { floor: s, tokens: a, why: e }),
    ("delve_foe" !== S.combat.mon && "delve_boss" !== S.combat.mon) ||
      (retreat(), (S.combat.mon = S.combat.prevMon && MONSTER_BY_ID[S.combat.prevMon] ? S.combat.prevMon : "chicken")),
    recalc(),
    (UI.force = !0));
  const n = `🕳️ ${"died" === e ? "You fall in the Delve" : "You leave the Delve"} after clearing ${s} floor${1 === s ? "" : "s"}: +${fmt(a)} tokens${"died" === e ? " (half lost)" : ""}. Best floor: ${S.lifetime.delveBest}.`;
  OFF ? OFFLOG.push(n) : toast(n, "died" === e ? "warn" : "rare", 6500);
}
function dvFloorCleared() {
  const e = DV(),
    t = e.floor,
    a = dvTokensFor(t);
  ((e.run += a), (S.lifetime.delveBest = Math.max(S.lifetime.delveBest || 0, t)));
  let s = "";
  if (t % 5 == 0 && rnd() < Math.min(0.5, 0.06 + 0.012 * t)) {
    const t = LEGENDS.filter(
        (e) =>
          !(have(e.id) || legOn(e.id) || ("function" == typeof vault && JSON.stringify(vault()?.items || []).includes('"' + e.id + '"'))),
      ),
      a = t.length ? t[Math.floor(rnd() * t.length)] : null;
    a
      ? (add(a.id, 1),
        logItem(a.id, 1),
        (S.lifetime.legends ||= []).includes(a.id) || S.lifetime.legends.push(a.id),
        (s = a.id),
        OFF ||
          "function" != typeof fanLegend ||
          setTimeout(() => fanLegend({ kind: "✨ LEGENDARY ✨", icon: itemIcon(a.id), name: a.name, sub: a.ab, cls: "purple" }), 400))
      : ((e.run += 150), (s = "tokens"));
  }
  const n = BLESS.slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((e) => e.id);
  ((e.choosing = n),
    (S.combat.fighting = !1),
    OFF ||
      (toast(`🕳️ Floor ${t} cleared! +${a} tokens${"tokens" === s ? " +150 (you own every legendary)" : ""}.`, "rare", 3500),
      setTimeout(dvBlessModal, 600)),
    (UI.force = !0));
}
function dvPick(e) {
  const t = DV();
  if (!t.active || !t.choosing?.includes(e)) return;
  ((t.bless[e] = (t.bless[e] || 0) + 1),
    (t.choosing = null),
    t.floor++,
    (t.fight = 1),
    (t.wardUsed = !1),
    (t.twist = t.floor >= 3 ? TWISTS[Math.floor(Math.random() * TWISTS.length)].id : null),
    dvFoe(),
    recalc(),
    startFight(!0),
    closeModal(),
    (UI.force = !0),
    render());
  const a = TWIST_BY[t.twist];
  toast(`${BLESS_BY[e].icon} ${BLESS_BY[e].name} · Floor ${t.floor}${a ? ` · twist: ${a.icon} ${a.name}` : ""}`, "rare", 3500);
}
function dvBlessModal() {
  const e = DV();
  e.active &&
    e.choosing &&
    ($("#modal").hidden
      ? openModal(
          `<div class="item-modal"><h2>🕳️ Floor ${e.floor} cleared</h2><p class="small">Pick a blessing for the rest of this run (they stack). 🎟️ ${fmt(e.run)} tokens banked so far.</p><div class="boon-cards">${e.choosing
            .map((t) => {
              const a = BLESS_BY[t];
              return `<button class="boon-card" data-act="dv-pick" data-id="${t}"><span class="bc-icon">${a.icon}</span><b>${a.name}${e.bless[t] ? ` ${e.bless[t] + 1}` : ""}</b><small>${a.desc}</small></button>`;
            })
            .join(
              "",
            )}</div>\n    <div class="row-btns"><button class="btn danger" data-act="dv-leave">Leave with ${fmt(e.run)} tokens</button></div></div>`,
        )
      : setTimeout(dvBlessModal, 1500));
}
((killMonster = ((e) =>
  function (t) {
    const a = e.apply(this, arguments);
    if (t?.delve && dvOn()) {
      const e = DV();
      (e.kills++,
        dvBless("vigor") && (S.combat.hp = Math.min(maxHp(), S.combat.hp + Math.round(0.25 * maxHp() * dvBless("vigor")))),
        e.fight >= 3 ? dvFloorCleared() : (e.fight++, dvFoe()));
    }
    return a;
  })(killMonster)),
  (die = ((e) =>
    function () {
      const t = dvOn() && curMon()?.delve;
      (e.apply(this, arguments), t && dvEnd("died"));
    })(die)));
let dvT = 0;
((tickCore = ((e) =>
  function (t) {
    if ((e(t), (dvT += t), dvT < 1)) return;
    dvT = 0;
    const a = S.delve;
    a?.active && (["delve_foe", "delve_boss"].includes(S.combat.mon) ? MONSTER_BY_ID[S.combat.mon] || dvFoe() : dvEnd("left"));
  })(tickCore)),
  (startFight = ((e) =>
    function () {
      if (dvOn() && S.delve.choosing) return (OFF || dvBlessModal(), !1);
      const t = S.combat.mon;
      return (!/^delve_/.test(t) && MONSTER_BY_ID[t] && (S.combat.prevMon = t), e.apply(this, arguments));
    })(startFight)),
  (load = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      try {
        S.delve?.active && dvFoe();
      } catch (e) {}
      return t;
    })(load)));
try {
  S.delve?.active && dvFoe();
} catch (e) {}
const DV_SHOP = [...LEGENDS.map((e) => ({ id: e.id, price: e.price })), { id: "skin:abyssal", price: 700 }],
  dvTok = () => S.lifetime.delveTokens || 0;
function dvBuy(e) {
  const t = DV_SHOP.find((t) => t.id === e);
  if (t) {
    if (dvTok() < t.price) return toast(`🎟️ You need ${fmt(t.price)} Delve tokens.`, "warn");
    if ("skin:abyssal" === e) {
      if ((S.lifetime.skinsBought || []).includes("voidborn")) return;
      ((S.lifetime.skinsBought ||= []).push("voidborn"), (S.lifetime.skin = "voidborn"), applySkin());
    } else {
      if (have(e) || legOn(e)) return toast("You already have that one.", "warn");
      (add(e, 1), logItem(e, 1), (S.lifetime.legends ||= []).includes(e) || S.lifetime.legends.push(e));
    }
    ((S.lifetime.delveTokens -= t.price),
      toast(`🕳️ Bought ${"skin:abyssal" === e ? "the Abyssal station skin" : LEG_BY[e].name}!`, "rare", 4e3));
  }
}
function dvStatus() {
  const e = DV();
  if (!e.active) return "";
  const t = TWIST_BY[e.twist],
    a = Object.entries(e.bless)
      .map(([e, t]) => `${BLESS_BY[e].icon}${t > 1 ? "×" + t : ""}`)
      .join(" "),
    s = Array.from(
      { length: 3 },
      (t, a) =>
        `<i class="${a + 1 < e.fight || e.choosing ? "done" : a + 1 === e.fight ? "now" : ""} ${e.floor % 5 == 0 && 2 === a ? "boss" : ""}"></i>`,
    ).join("");
  return `<div class="panel dv-status"><div class="row-between"><div><b>🕳️ Delve · floor ${e.floor}</b> <span class="dv-pips">${s}</span><br><small class="muted">🎟️ ${fmt(e.run)} tokens banked${t ? ` · twist: ${t.icon} ${t.name}` : ""}${a ? ` · ${a}` : ""}</small></div>\n    <div class="dv-btns">${e.choosing ? '<button class="btn small" data-act="dv-bless">Choose blessing</button>' : ""}<button class="btn small danger" data-act="dv-leave">Leave</button></div></div></div>`;
}
function delveView() {
  const e = DV(),
    t = S.lifetime.delveBest || 0,
    a = e.last,
    s = LEGENDS.map((e) => {
      const t = have(e.id) > 0 || legOn(e.id);
      return `<div class="upg ${t ? "got" : ""}"><div class="upg-icon">${itemIcon(e.id)}</div><div class="upg-main"><b>${e.name}</b><small>${e.ab}</small></div>\n    ${t ? '<span class="cb-green small">owned</span>' : `<button class="btn small ${dvTok() < e.price ? "poor" : ""}" data-act="dv-buy" data-id="${e.id}">🎟️ ${fmt(e.price)}</button>`}</div>`;
    }).join(""),
    n = (S.lifetime.skinsBought || []).includes("voidborn");
  return `<div class="panel dv-hero"><h2>🕳️ The Delve</h2><p class="small">An endless dungeon. Each floor is 3 fights; every 5th floor ends with a <b>Delve warden</b> (a boss with its fighting style). Foes match your combat level and grow stronger every floor, and from floor 3 each floor has a twist. After each floor, pick a blessing.</p>\n    <p class="small">Cleared floors bank <b>🎟️ tokens</b>: leave any time and keep them all; fall and you keep half. Wardens can drop <b>legendary gear</b>.</p>\n    <div class="dv-stats"><div><b>${t}</b><small>best floor</small></div><div><b>${fmt(dvTok())}</b><small>tokens</small></div><div><b>${fmt(S.lifetime.delveRuns || 0)}</b><small>runs</small></div></div>\n    ${e.active ? `<button class="btn big" data-nav="combat">Continue floor ${e.floor}</button>` : '<button class="btn big" data-act="dv-start">Enter the Delve</button>'}\n    ${a && !e.active ? `<small class="muted">Last run: floor ${a.floor}, +${fmt(a.tokens)} tokens${"died" === a.why ? " (fell)" : ""}.</small>` : ""}</div>\n    <div class="panel"><h3>✨ Legendary gear <small class="muted">· abilities work everywhere · wear 3 for +15% damage</small></h3><div class="list">${s}</div></div>\n    <div class="panel"><h3>🎨 Cosmetics</h3><div class="upg ${n ? "got" : ""}"><div class="upg-icon"><span class="emo">🕳️</span></div><div class="upg-main"><b>Abyssal station skin</b><small>A swirling void with drifting motes</small></div>${n ? '<span class="cb-green small">owned</span>' : `<button class="btn small ${dvTok() < 700 ? "poor" : ""}" data-act="dv-buy" data-id="skin:abyssal">🎟️ 700</button>`}</div>\n    <small class="muted">Titles: the Delver (floor 20), Abyss Walker (floor 50), the Legendary (all 6 legendaries).</small></div>\n    <div class="panel small"><h3>💫 Blessings</h3>${BLESS.map((e) => `<div>${e.icon} <b>${e.name}</b>: ${e.desc}</div>`).join("")}<h3 style="margin-top:8px">🌀 Twists</h3>${TWISTS.map((e) => `<div>${e.icon} <b>${e.name}</b>: ${e.desc}</div>`).join("")}</div>`;
}
((SKIN_SRC = ((e) =>
  function () {
    const t = e();
    return (
      t.push([
        "🕳️ Delve",
        [{ k: "voidborn", n: "Abyssal", own: (S.lifetime.skinsBought || []).includes("voidborn"), how: "700 Delve tokens" }],
      ]),
      t
    );
  })(SKIN_SRC)),
  [
    ["t_delver", "the Delver", () => (S.lifetime.delveBest || 0) >= 20],
    ["t_abyss", "Abyss Walker", () => (S.lifetime.delveBest || 0) >= 50],
    ["t_legend", "the Legendary", () => (S.lifetime.legends || []).length >= 6],
  ].forEach((e) => {
    TITLES.some((t) => t[0] === e[0]) || TITLES.push(e);
  }),
  (VIEWS.delve = () => ("function" == typeof rebrand ? rebrand(delveView()) : delveView())),
  HUB_VIEWS.includes("delve") || HUB_VIEWS.push("delve"),
  MORE_GROUPS.find((e) => e[0].includes("Adventures"))?.[1].splice(1, 0, "delve"),
  (regroupMore = ((e) =>
    function (t) {
      const a = `<button class="hub-tile" data-act="hub" data-id="delve"><span class="ht-icon">🕳️</span><b>The Delve</b><small>Best floor ${S.lifetime.delveBest || 0}</small></button>`;
      return e(
        t.includes('data-id="delve"')
          ? t
          : t.replace(
              '<button class="hub-tile" data-act="hub" data-id="character">',
              a + '<button class="hub-tile" data-act="hub" data-id="character">',
            ),
      );
    })(regroupMore)),
  (cbTopHTML = ((e) =>
    function () {
      const t = e(),
        a = DV(),
        s = `<button class="cb-tb ${a.active ? "on" : ""}" data-act="hub" data-id="delve"><span class="emo">🕳️</span><span>Delve<small>${a.active ? `floor ${a.floor} · ${fmt(a.run)} 🎟️` : `best floor ${S.lifetime.delveBest || 0}`}</small></span></button>`;
      return t.replace(/<\/div>$/, s + "</div>");
    })(cbTopHTML)),
  (viewSig = ((e) =>
    function () {
      const t = S.delve;
      return ["combat", "delve"].includes(UI.view)
        ? e() +
            "|dv" +
            (t?.active ? [t.floor, t.fight, t.run, !!t.choosing, t.twist, JSON.stringify(t.bless)].join() : "0") +
            (S.lifetime.delveTokens || 0) +
            (S.lifetime.legends || []).length
        : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest(
        '[data-act="dv-start"],[data-act="dv-leave"],[data-act="dv-pick"],[data-act="dv-buy"],[data-act="dv-bless"]',
      );
      if (!t) return;
      e.stopImmediatePropagation();
      const a = t.dataset.act;
      ("dv-start" === a
        ? dvStart()
        : "dv-leave" === a
          ? (closeModal(), dvEnd("left"))
          : "dv-pick" === a
            ? dvPick(t.dataset.id)
            : "dv-bless" === a
              ? dvBlessModal()
              : "dv-buy" === a && dvBuy(t.dataset.id),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (VIEWS.combat = ((e) =>
    function () {
      let t = e();
      dvOn() && (t = t.replace(/(<div class="cb-top">[\s\S]*?<\/button><\/div>)/, "$1" + dvStatus()));
      const a = document.createElement("template");
      a.innerHTML = t;
      const s = [...a.content.querySelectorAll(".panel")].find((e) =>
        e.querySelector(":scope > h3")?.textContent.startsWith("Combat style"),
      );
      if (s) {
        const e = [];
        let n = null;
        for (const t of [...s.childNodes])
          1 !== t.nodeType || "H3" !== t.tagName
            ? (n || ((n = { h: null, rest: [] }), e.push(n)),
              1 === t.nodeType && t.classList.contains("gear-sum")
                ? (e.push({ h: null, rest: [t], gear: !0 }), (n = e[e.length - 1]))
                : n.rest.push(t))
            : ((n = { h: t, rest: [] }), e.push(n));
        const label = (e) => {
            const t = e.textContent;
            if (/^Combat style/.test(t)) return "⚔️ Combat style";
            if (/Potion belt/.test(t)) {
              const e = t.match(/\((\d+) slots/);
              return `🧪 Potion belt <small class="muted">· ${(S.combat.pots || []).filter(Boolean).length}/${e ? e[1] : 3} · drinks while you fight</small>`;
            }
            return /^Auto-eat/.test(t)
              ? '🍖 Food <small class="muted">· eats below 50% health</small>'
              : /^Ammo/.test(t)
                ? e.innerHTML.replace(/^Ammo/, "🏹 Ammo")
                : e.innerHTML;
          },
          o = e
            .filter((e) => e.h || e.rest.some((e) => (e.textContent || "").trim() || 1 === e.nodeType))
            .map((e) => {
              const t = e.rest.map((e) => (1 === e.nodeType ? e.outerHTML : e.textContent)).join("");
              return e.gear
                ? `<div class="panel cb-sec gear-sec"><h3>🎽 Gear</h3>${t}</div>`
                : `<div class="panel cb-sec">${e.h ? `<h3>${label(e.h)}</h3>` : ""}${t}</div>`;
            })
            .join(""),
          l = document.createElement("div");
        ((l.innerHTML = o), s.replaceWith(...l.childNodes), (t = a.innerHTML));
      }
      return t;
    })(VIEWS.combat)));
//# sourceURL=ext103.js
