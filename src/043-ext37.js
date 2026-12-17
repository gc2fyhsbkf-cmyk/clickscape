"use strict";
const WB_BOSSES = [
  { id: "wyrm", icon: "🐉", name: "The Colossal Wyrm", skin: ["wb_wyrm_helm", "Wyrmscale helm", "head", "full_helm", "#3a8a4a"] },
  { id: "king", icon: "👑", name: "The Hollow King", skin: ["wb_hollow_crown", "Hollow crown", "head", "hat", "#d8b040"] },
  { id: "titan", icon: "⛈️", name: "The Tempest Titan", skin: ["wb_storm_cape", "Stormcaller cape", "cape", "cape", "#4a6ad8"] },
  { id: "levi", icon: "🐙", name: "The Abyssal Leviathan", skin: ["wb_abyss_robe", "Abyssal robe", "body", "robe", "#5a2a8a"] },
];
WB_BOSSES.forEach((t) => {
  const [e, a, o, s, n] = t.skin;
  (cosmetic(e, a, o, s, n, [0, 0, 0], { value: 4e7, trim: "#ffffff" }),
    (ITEM_ORDER[e] = 1e6 + Object.keys(ITEM_ORDER).length),
    WARD_IDS.includes(e) || WARD_IDS.push(e));
});
const WB_HOURS = 24,
  WB_MS = [0.25, 0.5, 0.75, 1],
  wbWeek = () => Math.floor((Date.now() / 864e5 + 3) / 7),
  WB_MON = { id: "world_boss", name: "World boss", def: 60, lvl: 500, hp: 1, atk: 1, mh: 1, spd: 3 };
function wbDps() {
  try {
    const t = WB_MON,
      e = maxHit(!1, t),
      a = hitChance(t);
    return Math.max(0.1, (0.5 * e * a) / attackInterval());
  } catch (t) {
    return 0.1;
  }
}
function wbState() {
  const t = S.lifetime,
    e = (t.wb ||= { peak: 0, wk: -1, kills: 0, skins: {} }),
    a = wbWeek();
  if (e.wk !== a) {
    const t = WB_BOSSES[((a % WB_BOSSES.length) + WB_BOSSES.length) % WB_BOSSES.length];
    ((e.peak = Math.max(e.peak || 0, wbDps())),
      Object.assign(e, { wk: a, boss: t.id, max: Math.round(24 * e.peak * 3600), dmg: 0, got: [] }));
  }
  return e;
}
const wbBoss = () => WB_BOSSES.find((t) => t.id === wbState().boss) || WB_BOSSES[0],
  wbCoin = () => Math.round(2e4 * Math.pow(3, Math.min(14, lifeAsc() + 3 * tcount() + 6 * apoCount()))),
  WB_REW = [
    [
      () => {
        const t = wbCoin();
        return (gainCoins(t), add("mystery_box", 2), `🪙${fmt(t)} + 2 mystery boxes`);
      },
    ],
    [
      () => {
        const t = 2 * wbCoin();
        return (gainCoins(t), add("clue_hard", 1), add("xp_lamp", 2), `🪙${fmt(t)}, a hard clue + 2 Chance Cards`);
      },
    ],
    [
      () => {
        const t = 3 * wbCoin();
        return (gainCoins(t), add("clue_elite", 1), add("xp_lamp", 3), `🪙${fmt(t)}, an elite clue + 3 Chance Cards`);
      },
    ],
    [
      () => {
        const t = wbState(),
          e = wbBoss(),
          a = 5 * wbCoin();
        (gainCoins(a), add("clue_master", 1), (t.kills = (t.kills || 0) + 1));
        const s = !t.skins[e.id] || Math.random() < 1 / 3;
        let n = `🪙${fmt(a)} + a master clue`;
        return (s && (add(e.skin[0], 1), (t.skins[e.id] = (t.skins[e.id] || 0) + 1), (n += ` + ${ITEMS[e.skin[0]].name}!`)), n);
      },
    ],
  ];
function wbCheck() {
  const t = wbState();
  t.max &&
    WB_MS.forEach((e, a) => {
      if (!t.got.includes(a) && t.dmg >= e * t.max) {
        t.got.push(a);
        const o = WB_REW[a][0]();
        OFF
          ? OFFLOG?.push(`${wbBoss().icon} World boss ${100 * e}% reward: ${o}`)
          : toast(`${wbBoss().icon} World boss ${100 * e}%: ${o}`, "rare", 7e3);
      }
    });
}
let wbT = 0,
  wbPk = 0;
function viewWorldBoss() {
  const t = wbState(),
    e = wbBoss(),
    a = t.max ? t.dmg / t.max : 0,
    o = wbDps(),
    s = Math.max(0, t.max - t.dmg),
    i = (864e5 * (7 * (wbWeek() + 1) - 3) - Date.now()) / 1e3,
    l = t.dmg >= t.max;
  return (
    subHead("🌍 World boss") +
    `<div class="panel wb">\n      <div class="wb-icon">${e.icon}</div><h2>${e.name}</h2>\n      <div class="hpbar"><i style="width:${(100 * (1 - a)).toFixed(2)}%"></i><span>${l ? "Defeated!" : `${fmt(s)} / ${fmt(t.max)}`}</span></div>\n      <p class="small muted">${l ? "Slain this week. " : ""}A new boss arrives in <b>${i > 86400 ? `${Math.floor(i / 86400)}d ${Math.floor((i % 86400) / 3600)}h` : fmtTime(i)}</b>.</p>\n      ${l ? "" : `<p class="small">Your damage: <b class="y">${o < 10 ? o.toFixed(2) : fmt(o)}/s</b> · ${t.on ? `kills it in about <b>${fmtTime(s / o)}</b>` : "not fighting"}</p>\n      <button class="btn big" data-act="wb-toggle">${t.on ? "⏸️ Recall your fighter" : "⚔️ Send your fighter"}</button>`}\n    </div>\n    <div class="panel"><h3>🎁 Rewards this week</h3>${WB_MS.map((a, o) => `<div class="trib ${t.got.includes(o) ? "ok" : ""}">${t.got.includes(o) ? "✅" : "⬜"} <b>${100 * a}%</b> <small class="muted">${["🪙 + 2 mystery boxes", "🪙×2, hard clue, 2 Chance Cards", "🪙×3, elite clue, 3 Chance Cards", `🪙×5, master clue, ${t.skins[e.id] ? "1 in 3 chance of" : "guaranteed"} ${ITEMS[e.skin[0]].name} (👑 wardrobe piece)`][o]}</small></div>`).join("")}\n      <small class="muted">Coins grow with your AC, TD and Apotheosis count (🪙${fmt(wbCoin())} base).</small></div>\n    <div class="panel small muted">While your fighter is on the boss it keeps hitting, even while you're away (up to your offline limit), but it can't fight anything else. The boss's health is set each Monday from the best damage you've ever shown, so better gear makes it fall faster during the week. Bosses slain: ${fmt(t.kills || 0)}.</div>`
  );
}
((tickCore = ((t) =>
  function (e) {
    if ((t(e), (wbT += e), wbT < 1)) return;
    const a = wbT;
    wbT = 0;
    const o = wbState();
    (!OFF && (wbPk += a) >= 30 && ((wbPk = 0), (o.peak = Math.max(o.peak || 0, wbDps()))),
      !o.on ||
        o.dmg >= o.max ||
        (S.combat?.fighting && (S.combat.fighting = !1),
        (o.dmg = Math.min(o.max, o.dmg + wbDps() * a)),
        wbCheck(),
        o.dmg >= o.max &&
          ((o.on = !1), OFF || toast(`${wbBoss().icon} ${wbBoss().name} has fallen! A new boss arrives on Monday.`, "rare", 7e3))));
  })(tickCore)),
  (startFight = ((t) =>
    function (...e) {
      const a = S.lifetime.wb;
      return (a?.on && !e[0] && ((a.on = !1), toast("🐉 Left the world boss to fight here.", "", 2500)), t.apply(this, e));
    })(startFight)),
  (VIEWS.worldboss = () => rebrand(viewWorldBoss())),
  HUB_VIEWS.push("worldboss"),
  (viewMenu = ((t) =>
    function () {
      const e = wbState(),
        a = e.dmg >= e.max;
      return t().replace(
        '<button class="hub-tile" data-act="hub" data-id="character">',
        `<button class="hub-tile" data-act="hub" data-id="worldboss"><span class="ht-icon">${wbBoss().icon}</span><b>World boss</b><small>${a ? "Slain · back Monday" : `${fmt((100 * e.dmg) / Math.max(1, e.max))}% done${e.on ? " · fighting" : ""}`}</small></button><button class="hub-tile" data-act="hub" data-id="character">`,
      );
    })(viewMenu)),
  (VIEWS.menu = ((t) =>
    function () {
      return rebrand(t());
    })(viewMenu)),
  (viewCombat = ((t) =>
    function () {
      const e = wbState();
      return e.dmg >= e.max
        ? t()
        : `<div class="panel row-between"><div><b>${wbBoss().icon} World boss</b><br><small class="muted">${e.on ? "Your fighter is on the boss" : `${wbBoss().name} · ${fmt((100 * e.dmg) / Math.max(1, e.max))}% down`}</small></div><button class="btn small" data-act="hub" data-id="worldboss">Open</button></div>` +
            t();
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  (viewSig = ((t) =>
    function () {
      if ("worldboss" !== UI.view) return t();
      const e = wbState();
      return "wb" + Math.floor((1e3 * e.dmg) / Math.max(1, e.max)) + e.on + e.got.length + e.wk;
    })(viewSig)));
const ocStyle = (t) =>
    "weapon" === t.slot
      ? t.wclass ||
        (["longbow", "shortbow", "crossbow", "blowpipe"].includes(t.kind)
          ? "ranged"
          : ["staff", "wand", "trident"].includes(t.kind)
            ? "magic"
            : "melee")
      : (t.ratk || 0) + (t.rstr || 0) > (t.atk || 0) + (t.str || 0) && (t.ratk || 0) + (t.rstr || 0) >= (t.matk || 0) + (t.mdmg || 0)
        ? "ranged"
        : (t.matk || 0) + (t.mdmg || 0) > (t.atk || 0) + (t.str || 0)
          ? "magic"
          : "melee",
  ocScore = (t, e) => {
    const a = ITEMS[t] || {},
      o = 0.6 * (a.def || 0);
    return "ranged" === e
      ? (a.ratk || 0) + 2 * (a.rstr || 0) + o
      : "magic" === e
        ? (a.matk || 0) + 3 * (a.mdmg || 0) + o
        : (a.atk || 0) + 1.2 * (a.str || 0) + o;
  };
function outclassed() {
  const t = new Set([
    ...Object.values(S.equip),
    ...(S.carried || []),
    ...Object.values(S.loadouts || {}).flatMap((t) => Object.values(t?.equip || {})),
  ]);
  (S.tribute?.items || []).forEach(([e]) => t.add(e));
  for (const e of Object.values(S.lifetime?.contracts || {}))
    (e?.items || []).forEach(([e, a, o]) => {
      o < a && t.add(e);
    });
  const e = [...new Set([...Object.keys(S.bank).filter((t) => have(t)), ...Object.values(S.equip).filter(Boolean)])].filter(
      (t) => ITEMS[t]?.slot,
    ),
    a = {};
  for (const t of e) {
    const e = ITEMS[t];
    if (e.cosmetic || !reqOk(e.req)) continue;
    const o = e.slot + ":" + ocStyle(e) + (e.dragonward ? ":af" : ""),
      s = ocScore(t, ocStyle(e));
    (!a[o] || s > a[o]) && (a[o] = s);
  }
  return Object.keys(S.bank).filter((e) => {
    const o = ITEMS[e];
    if (!o?.slot || !have(e) || t.has(e)) return !1;
    if (S.locked[e] || S.fav?.[e] || o.cosmetic || (o.untradeable && !o.quality) || "tool" === o.cat || o.outfit || o.perk) return !1;
    if (o.rare && !o.quality) return !1;
    if (["pickaxe", "hatchet", "rod", "ammo", "mattock"].includes(o.slot)) return !1;
    const s = o.slot + ":" + ocStyle(o) + (o.dragonward ? ":af" : ""),
      n = ocScore(e, ocStyle(o));
    return void 0 !== a[s] && n < a[s] - 0.01;
  });
}
function ocModal() {
  const t = outclassed(),
    e = (UI.ocSkip ||= {});
  if (!t.length) return closeModal();
  const a = t.filter((t) => !e[t]),
    o = a.reduce((t, e) => t + have(e), 0),
    n =
      (a.reduce((t, e) => t + sellPrice(e) * have(e), 0),
      ["melee", "ranged", "magic"].map((e) => [e, t.filter((t) => ocStyle(ITEMS[t]) === e)]).filter(([, t]) => t.length));
  openModal(
    `<div class="item-modal oc-modal"><h2>🧹 Clear out outclassed gear?</h2><p class="small muted">Each item below is weaker than something you already own for the same slot and combat style. Tap an item to keep it. Locked and favourite items are never sold.</p>\n    ${n.map(([t, a]) => `<h3>${{ melee: "⚔️ Melee", ranged: "🎯 Ranged", magic: "🔮 Magic" }[t]}</h3><div class="oc-list">${a.map((t) => `<button class="oc-row ${e[t] ? "kept" : ""}" data-act="oc-toggle" data-id="${t}">${itemIcon(t)}<span><b>${have(t) > 1 ? fmt(have(t)) + " × " : ""}${ITEMS[t].name}</b><small>${e[t] ? "Keeping" : "🪙" + fmt(sellPrice(t) * have(t))}</small></span><i>${e[t] ? "🔒" : "✓"}</i></button>`).join("")}</div>`).join("")}\n    <div class="row-btns"><button class="btn big danger ${o ? "" : "disabled"}" data-act="oc-confirm">📦 Move ${fmt(o)} item${1 === o ? "" : "s"} to the caravan chest</button><button class="btn" data-act="close">Cancel</button></div></div>`,
  );
}
function boot37() {
  (boot36(), wbState(), (UI.force = !0), render());
}
((viewBank = ((t) =>
  function () {
    const e = outclassed();
    if (!e.length) return t();
    const a = e.reduce((t, e) => t + sellPrice(e) * have(e), 0);
    return t().replace(
      '<div class="bank-grid" id="bankgrid">',
      `<div class="panel row-between small"><div>🧹 <b>${e.length} outclassed gear item${e.length > 1 ? "s" : ""}</b><br><small class="muted">You own something better for that slot and style · about 🪙${fmt(a)}</small></div><button class="btn small" data-act="sell-outclassed">Review</button></div><div class="bank-grid" id="bankgrid">`,
    );
  })(viewBank)),
  (VIEWS.bank = ((t) =>
    function () {
      return rebrand(t());
    })(viewBank)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act;
      if ("wb-toggle" === a) {
        t.stopImmediatePropagation();
        const e = wbState();
        return (
          (e.on = !e.on),
          e.on && (S.combat && (S.combat.fighting = !1), toast(`${wbBoss().icon} Your fighter heads off to face ${wbBoss().name}.`)),
          (UI.force = !0),
          void render()
        );
      }
      if ("sell-outclassed" === a) return (t.stopImmediatePropagation(), (UI.ocSkip = {}), void ocModal());
      if ("oc-toggle" === a) {
        t.stopImmediatePropagation();
        const a = (UI.ocSkip ||= {});
        return ((a[e.dataset.id] = !a[e.dataset.id]), void ocModal());
      }
      if ("oc-confirm" === a) {
        t.stopImmediatePropagation();
        const e = outclassed().filter((t) => !(UI.ocSkip || {})[t]);
        S.coins;
        let o = 0;
        const s = toast;
        toast = () => {};
        try {
          e.forEach((t) => {
            ((o += have(t)), sell(t, have(t)));
          });
        } finally {
          toast = s;
        }
        return (
          closeModal(),
          toast(`🧹 ${fmt(o)} outclassed gear item${1 === o ? "" : "s"} moved to the caravan chest.`),
          (UI.force = !0),
          void render()
        );
      }
    },
    !0,
  ));
//# sourceURL=ext37.js
