"use strict";
function peakLvl(t) {
  return S.lifetime.peak?.[t] || 0;
}
function momentum(t) {
  const e = perk("memory"),
    i = peakLvl(t);
  return (void (e, i), 1); // v14.68: past-life memory removed (no XP multipliers)
}
function trackPeaks() {
  const t = (S.lifetime.peak ||= {});
  for (const e of SKILL_ORDER) (LV[e] || 0) > (t[e] || 0) && (t[e] = LV[e]);
}
(ASC_PERKS.push({
  id: "memory",
  name: "Past-life memory",
  icon: "⚡",
  max: 5,
  cost: (t) => 6 * (t + 1) ** 2,
  desc: (t) =>
    t ? `Skills below half your best-ever level earn ×${fmtD(1 + 0.2 * t)} XP` : "Re-level faster towards your best-ever levels",
}),
  (skillXpMult = ((t) =>
    function (e) {
      return t(e) * momentum(e);
    })(skillXpMult)),
  (gainXP = ((t) =>
    function (e, i) {
      const a = t(e, i),
        n = (S.lifetime.peak ||= {});
      return (LV[e] > (n[e] || 0) && (n[e] = LV[e]), a);
    })(gainXP)),
  (skillHead = ((t) =>
    function (e) {
      const i = t(e),
        a = momentum(e);
      return a > 1
        ? i +
            `<div class="momentum">⚡ Past-life memory ×${fmtD(a)} XP <small>(until level ${Math.ceil(0.5 * peakLvl(e))} · best ever ${peakLvl(e)})</small></div>`
        : i;
    })(skillHead)));
const autoOn = (t) => !!S.autoSupply?.[t];
function autoSupplyTick() {
  if (S.autoSupply && "ironman" !== activeChal())
    for (const t in S.autoSupply) {
      if (!S.autoSupply[t]) continue;
      const e = ACTIONS[S.target[t]];
      if (!e?.inp) continue;
      const i = (M.rate[t] || 0) / Math.max(1, e.hp),
        a = Math.max(10, Math.ceil(60 * i));
      for (const [t, i] of Object.entries(e.inp)) {
        const e = i * a - have(t);
        if (e <= 0 || !GE_SET.has(t)) continue;
        const n = geBuyPrice(t),
          o = Math.floor((0.25 * S.coins) / n),
          s = Math.min(e, o);
        s > 0 &&
          ((S.coins -= s * n),
          add(t, s),
          ((S.bought ||= {})[t] = (S.bought[t] || 0) + s),
          (S.lifetime.autoSpent = (S.lifetime.autoSpent || 0) + s * n));
      }
    }
}
let asT = 0;
((tickCore = ((t) =>
  function (e) {
    (t(e), (asT += e), asT >= 5 && ((asT = 0), autoSupplyTick()));
  })(tickCore)),
  (viewSkill = ((t) =>
    function () {
      const e = t(),
        i = UI.curStation;
      i && ACTIONS[S.target[i]];
      if (!i || !(STATION_ACTIONS[i] || []).some((t) => t.inp)) return e;
      const n = autoOn(i),
        o = "ironman" === activeChal(),
        s = `<div class="panel autosup row-between"><div><b>🛒 Auto-supply</b><br><small class="muted">${o ? "Disabled during the Ironman challenge" : n ? "Buying missing ingredients from the Trading Post (spends up to 25% of your coins at a time)" : "Automatically buy this recipe’s missing ingredients"}</small></div>\n    <button class="btn ${n ? "danger" : ""} ${o ? "disabled" : ""}" data-act="autosup" data-id="${i}">${n ? "On" : "Off"}</button></div>`;
      return e.replace('<div class="list">', s + '<div class="list">');
    })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)));
const KITS = [
  { at: 0, items: { bronze_scimitar: 1, bronze_full_helm: 1, bronze_platebody: 1, shrimp: 40 }, coins: 500 },
  {
    at: 1,
    items: {
      steel_scimitar: 1,
      steel_full_helm: 1,
      steel_platebody: 1,
      steel_platelegs: 1,
      steel_kiteshield: 1,
      trout: 80,
      steel_pickaxe: 1,
      steel_hatchet: 1,
    },
    coins: 25e3,
  },
  {
    at: 3,
    items: {
      bluesteel_scimitar: 1,
      bluesteel_full_helm: 1,
      bluesteel_platebody: 1,
      bluesteel_platelegs: 1,
      bluesteel_kiteshield: 1,
      lobster: 150,
      bluesteel_pickaxe: 1,
      bluesteel_hatchet: 1,
      bluesteel_harpoon: 1,
      strength_potion: 5,
    },
    coins: 25e4,
  },
  {
    at: 6,
    items: {
      ancientmetal_scimitar: 1,
      ancientmetal_full_helm: 1,
      ancientmetal_platebody: 1,
      ancientmetal_platelegs: 1,
      ancientmetal_kiteshield: 1,
      swordfish: 250,
      ancientmetal_pickaxe: 1,
      ancientmetal_hatchet: 1,
      ancientmetal_harpoon: 1,
      super_combat: 5,
      prayer_potion: 10,
    },
    coins: 25e5,
  },
  {
    at: 10,
    items: {
      volcanic_scimitar: 1,
      volcanic_full_helm: 1,
      volcanic_platebody: 1,
      volcanic_platelegs: 1,
      volcanic_kiteshield: 1,
      shark: 400,
      volcanic_pickaxe: 1,
      volcanic_hatchet: 1,
      volcanic_harpoon: 1,
      super_combat: 10,
      prayer_potion: 25,
    },
    coins: 25e6,
  },
];
function giveKit() {
  const t = S.asc.count + 10 * (S.trans?.count || 0),
    e = [...KITS].reverse().find((e) => t >= e.at);
  for (const [t, i] of Object.entries(e.items)) ITEMS[t] && add(t, i);
  gainCoins(e.coins);
  for (const t of Object.keys(e.items)) {
    const e = ITEMS[t];
    e?.slot && reqOk(e.req) && equip(t);
  }
  return ((S.combat.food = Object.keys(e.items).find((t) => ITEMS[t]?.heal) || S.combat.food), e);
}
((ascend = ((t) =>
  function () {
    const e = S,
      i = S.asc.count;
    if ((t(), S === e || S.asc.count === i)) return;
    S.autoSupply = e.autoSupply;
    const a = giveKit();
    (recalc(),
      save(),
      (Object.keys(a.items).length || a.coins) &&
        setTimeout(
          () => toast(`🎒 Starter kit: ${Object.keys(a.items).length} items and 🪙${fmt(a.coins)} to kick off the run.`, "rare", 5e3),
          800,
        ));
  })(ascend)),
  (transcend = ((t) =>
    function () {
      const e = S.trans?.count || 0;
      (t(), (S.trans?.count || 0) > e && (giveKit(), recalc(), save()));
    })(transcend)));
const BEGIN_MS = 72e5,
  beginnerOn = () => !1;
let playT = Date.now();
function boot17() {
  (boot16(),
    trackPeaks(),
    !S.lifetime.kitGiven &&
      !S.asc.count &&
      !S.trans?.count &&
      totalLevel() < 60 &&
      (add("shrimp", 20),
      gainCoins(500),
      (S.combat.food = "shrimp"),
      (S.kitGear = []),
      (S.lifetime.kitGiven = 1),
      setTimeout(
        () =>
          toast(
            "⚒️ You start with nothing but basic tools. Mine copper & tin, smelt bronze bars and smith your first gear at the Anvil.",
            "rare",
            9e3,
          ),
        2500,
      )),
    recalc(),
    (UI.force = !0),
    render());
}
(setInterval(() => {
  if (!S || document.hidden) return void (playT = Date.now());
  const t = Date.now() - playT;
  ((playT = Date.now()), (S.lifetime.played = (S.lifetime.played || 0) + t));
}, 1e4),
  (recalc4 = ((t) =>
    function () {
      if ((t(), S.asc && beginnerOn())) {
        M.xp *= 1.5;
        for (const t of STATION_ORDER) ((M.rate[t] *= 2), (M.tap[t] *= 2));
      }
    })(recalc4)),
  (viewSkills = ((t) =>
    function () {
      const e = t();
      return beginnerOn()
        ? `<div class="panel glow small">🌱 <b>Beginner boost</b>: double production and +50% XP for your first 2 hours (${fmtTime(Math.max(0, 72e5 - (S.lifetime.played || 0)) / 1e3)} left).</div>` +
            e
        : e;
    })(viewSkills)),
  (VIEWS.skills = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkills)),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view
        ? t() + JSON.stringify(S.autoSupply || {}) + momentum(UI.skill)
        : "skills" === UI.view
          ? t() + beginnerOn() + Math.floor((S.lifetime.played || 0) / 6e4)
          : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      if (t.target.closest("[data-nav]")) return;
      const e = t.target.closest("[data-act]");
      e &&
        "autosup" === e.dataset.act &&
        ("ironman" === activeChal()
          ? toast("⛓️ Auto-supply is disabled during the Ironman challenge.", "warn")
          : ((S.autoSupply ||= {})[e.dataset.id] = !autoOn(e.dataset.id)),
        t.stopImmediatePropagation(),
        (UI.force = !0),
        render(),
        liveUpdate());
    },
    !0,
  ),
  ach("momentum", "Déjà Vu", "Learn Past-life memory", "⚡", (t) => (t.S.asc.perks?.memory || 0) > 0, 10));
//# sourceURL=ext17.js
