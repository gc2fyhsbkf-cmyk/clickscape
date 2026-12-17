"use strict";
const OFF_BASE = 4,
  OFF_MAX = 48,
  NIGHT = { max: 8, hours: 2, cost: (e) => 1e6 * Math.pow(12, e) },
  nightLvl = () => S.lifetime?.night || 0;
function offlineParts() {
  const e = [["Base", 4]];
  (has("long_rest") && e.push(["🛏️ Feather Bed", 2]),
    nightLvl() && e.push(["🌙 Night shift", NIGHT.hours * nightLvl()]),
    perk("tireless") && e.push(["⏳ Tireless (essence)", 2 * perk("tireless")]),
    room("portal") && e.push(["🌀 Portal chamber", 2 * room("portal")]));
  const t = S.trans?.perks?.timeless || 0;
  (t && e.push(["✴️ Timeless", 6 * t]), "function" == typeof relicOn && relicOn("fairy") && e.push(["🧚 Fairy's Flight", 4]));
  const s = permBuffs().reduce((e, t) => e + (t.offline || 0), 0);
  return (s && e.push(["📜 Quests", s]), e);
}
function nightPanel() {
  const e = nightLvl(),
    t = NIGHT.cost(e),
    s = offlineHours(),
    r = offlineParts();
  return `<div class="panel night"><div class="row-between"><div><b>🌙 Night shift</b> <small class="muted">· Lv ${e}/${NIGHT.max}</small><br>\n      <small class="muted">Your workers keep going for <b class="y">${s}h</b> while you're away (max 48h). Night shift levels are kept forever.</small></div>\n      ${e < NIGHT.max ? `<button class="btn ${S.coins >= t ? "" : "poor"}" data-act="night-buy" data-afford="${t}">+${NIGHT.hours}h<br><small>🪙${fmt(t)}</small></button>` : '<button class="btn disabled" disabled>Max</button>'}</div>\n    <small class="muted">${r.map(([e, t]) => `${e} ${t}h`).join(" · ")}</small></div>`;
}
((offlineHours = function () {
  return Math.min(
    48,
    offlineParts().reduce((e, [, t]) => e + t, 0),
  );
}),
  (() => {
    const e = UPGRADES.find((e) => "long_rest" === e.id);
    e && ((e.desc = "Offline progress limit +2h"), (e.cost = 25e4), (e.eff = { type: "offline", hours: 2 }));
    const t = ASC_PERKS.find((e) => "tireless" === e.id);
    t && (t.desc = (e) => `+${2 * e}h offline progress`);
    const s = HOUSE.find((e) => "portal" === e.id);
    s && (s.desc = (e) => `+${2 * e}h offline progress`);
    const r = ("undefined" != typeof TRANS_PERKS ? TRANS_PERKS : []).find((e) => "timeless" === e.id);
    r && (r.desc = (e) => `+${6 * e}h offline progress`);
    const a = RELICS.flat(2).find((e) => e && "fairy" === e.id);
    a && (a.desc = "+4h offline time this run");
  })(),
  (viewUpgrades = ((e) =>
    function () {
      return nightPanel() + e();
    })(viewUpgrades)),
  (VIEWS.upgrades = ((e) =>
    function () {
      return rebrand(e());
    })(viewUpgrades)),
  (viewSettings = ((e) =>
    function () {
      return e().replace(
        '<div class="panel"><h3>💾 Save</h3>',
        `<div class="panel small">🌙 Offline limit: <b>${offlineHours()}h</b> · raise it with Night shift on the Upgrades page, the Feather Bed, essence perks and more.</div><div class="panel"><h3>💾 Save</h3>`,
      );
    })(viewSettings)),
  (VIEWS.settings = ((e) =>
    function () {
      return rebrand(e());
    })(viewSettings)),
  (viewSig = ((e) =>
    function () {
      return "upgrades" === UI.view ? e() + "|n" + nightLvl() : e();
    })(viewSig)),
  (simulateOffline = ((e) =>
    function () {
      const t = (Date.now() - S.last) / 1e3 > 3600 * offlineHours();
      (e(),
        t &&
          setTimeout(
            () =>
              !$("#modal .wb2") &&
              $("#modal .btn.big")?.insertAdjacentHTML(
                "beforebegin",
                `<p class="small y">🌙 Your workers stopped after ${offlineHours()}h. Raise the limit with Night shift on the Upgrades page.</p>`,
              ),
            0,
          ));
    })(simulateOffline)));
const isWardrobe = (e) => !!ITEMS[e]?.cosmetic,
  WARD_IDS = Object.keys(ITEMS).filter(isWardrobe),
  wardPts = (e) => Math.max(1, Math.min(5, Math.round(Math.log10((ITEMS[e].value || 5e4) / 1e4)))),
  wardTotal = () => WARD_IDS.reduce((e, t) => e + wardPts(t), 0),
  wardOwned = () => WARD_IDS.filter((e) => (S.costume?.[e] || 0) > 0),
  wardScore = () => wardOwned().reduce((e, t) => e + wardPts(t), 0),
  WARD_SETS = Object.entries(CLUE_UNIQUES)
    .map(([e, t]) => [e, [...new Set(t)].filter(isWardrobe)])
    .filter(([, e]) => e.length),
  wardSets = () => WARD_SETS.filter(([, e]) => e.every((e) => (S.costume?.[e] || 0) > 0)).map(([e]) => e),
  wardMult = () => {
    const e = wardScore(),
      t = 1 + 0.2 * wardSets().length;
    return { xp: 1 + Math.min(0.6, 0.005 * e * t), luck: 1 + Math.min(1.2, 0.01 * e * t) };
  };
recalc4 = ((e) =>
  function () {
    if ((e(), !S?.costume)) return;
    const t = wardMult();
    ((M.xp *= t.xp), (M.luck *= t.luck));
  })(recalc4);
const keepWardrobe = (e) => {
  return (
    (t = e),
    function (...e) {
      const s = S,
        r = {};
      for (const e in S.costume || {}) isWardrobe(e) && S.costume[e] > 0 && (r[e] = S.costume[e]);
      const a = t.apply(this, e);
      if (S !== s) {
        const e = (S.costume ||= {});
        for (const t in r) e[t] = Math.max(e[t] || 0, r[t]);
        recalc();
      }
      return a;
    }
  );
  var t;
};
function boot36() {
  (boot35(), recalc(), (UI.force = !0), render());
}
((ascend = keepWardrobe(ascend)),
  "function" == typeof transcend && (transcend = keepWardrobe(transcend)),
  "function" == typeof transcend2 && (transcend2 = keepWardrobe(transcend2)),
  "function" == typeof apotheosis && (apotheosis = keepWardrobe(apotheosis)),
  (viewCostume = ((e) =>
    function () {
      const t = wardScore(),
        s = wardMult(),
        r = wardOwned().length,
        a = WARD_SETS.map(([e, t]) => {
          const s = t.filter((e) => S.costume?.[e] > 0).length;
          return `<span class="chip ${s === t.length ? "y" : ""}">${CLUE_TIERS[e]?.name || e} ${s}/${t.length}</span>`;
        }).join(" "),
        n = `<div class="panel ward"><h3>👑 Wardrobe <small class="muted">· ${r}/${WARD_IDS.length} pieces · ${t}/${wardTotal()} pts</small></h3>\n    <small>Rare cosmetics stored here are <b>kept forever</b>, through every ascension, transcendence and apotheosis, and each one gives a permanent bonus (rarer pieces give more).</small>\n    <div class="stats"><div>XP</div><b class="y">+${fmt(100 * (s.xp - 1))}%</b><div>Rare drops</div><b class="y">+${fmt(100 * (s.luck - 1))}%</b></div>\n    <small class="muted">Clue sets: complete every unique of a clue tier for +20% on all wardrobe bonuses (wardrobe caps: +60% XP, +120% rare drops).</small><div class="chips">${a}</div></div>`;
      return e().replace('<div class="list">', n + '<div class="list">');
    })(viewCostume)),
  (viewCostume = ((e) =>
    function () {
      return e()
        .replace(/data-act="costume-take" data-id="([a-z0-9_]+)"/g, (e, t) =>
          isWardrobe(t) ? `${e} title="Taking it out removes its wardrobe bonus"` : e,
        )
        .replace(/<b>([^<]+)<\/b><small>([^<]*) · ×(\d+)<\/small>/g, (e, t, s, r) => {
          const a = WARD_IDS.find((e) => ITEMS[e].name === t);
          return a ? `<b>${t} <small class="y">👑 ${wardPts(a)} pt${wardPts(a) > 1 ? "s" : ""}</small></b><small>${s} · ×${r}</small>` : e;
        });
    })(viewCostume)),
  (VIEWS.costume = ((e) =>
    function () {
      return rebrand(e());
    })(viewCostume)),
  (openItemModal = ((e) =>
    function (t, s) {
      if ((e(t, s), !isWardrobe(t))) return;
      const r = $("#modal .item-modal") || $("#modal");
      if (!r) return;
      const a = (S.costume?.[t] || 0) > 0;
      r.insertAdjacentHTML(
        "beforeend",
        `<p class="small ${a ? "muted" : "y"}">👑 Wardrobe piece (${wardPts(t)} pt${wardPts(t) > 1 ? "s" : ""}): ${a ? "already in your costume room." : `store it for a permanent +${fmtD(0.5 * wardPts(t))}% XP and +${wardPts(t)}% rare drops, kept through every reset.`}</p>`,
      );
    })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const s = t.dataset.act;
      if ("night-buy" === s) {
        e.stopImmediatePropagation();
        const t = nightLvl();
        if (t >= NIGHT.max) return;
        const s = NIGHT.cost(t);
        return S.coins < s
          ? toast(`🌙 You need 🪙${fmt(s)} for the next Night shift.`, "warn")
          : ((S.coins -= s),
            (S.lifetime.night = t + 1),
            toast(`🌙 Night shift ${t + 1}: your workers now keep going for ${offlineHours()}h while you're away.`, "rare", 5e3),
            (UI.force = !0),
            void render());
      }
      ("costume-take" === s &&
        isWardrobe(t.dataset.id) &&
        setTimeout(() => {
          (recalc(), toast(`👑 ${ITEMS[t.dataset.id].name} left the wardrobe: its bonus is gone until you store it again.`, "warn", 4500));
        }, 0),
        ("costume-store" !== s && "costume-one" !== s) ||
          setTimeout(() => {
            (recalc(), (UI.force = !0), render());
          }, 0));
    },
    !0,
  ));
//# sourceURL=ext36.js
