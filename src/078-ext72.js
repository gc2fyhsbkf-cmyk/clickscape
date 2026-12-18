"use strict";
for (const t of MONSTERS) {
  if (!t.boss || t.lvl < 1e3) continue;
  const a = t.b0 || t,
    e = Math.round(1200 + 0.3 * t.lvl);
  a.hp > e && ((a.hp = e), t.b0 && (t.hp = Math.round(e * (t.scale || 1) * (t.scale || 1))));
}
const BAG_BASE = 20,
  bagCap = () => 20 + ("function" == typeof estateLvl ? 2 * estateLvl("larder") : 0),
  bag = () => (S.combat.bag ||= { id: null, n: 0 });
function bagFood() {
  const t = S.combat.food;
  return t && ITEMS[t]?.heal ? t : FOODS.find((t) => have(t) > 0) || null;
}
function refillBag() {
  const t = bag(),
    a = bagFood();
  if (!a) return;
  (t.id && t.id !== a && t.n > 0 && (add(t.id, t.n), (t.n = 0)), (t.id = a));
  const e = Math.min(bagCap() - t.n, have(a));
  e > 0 && (remove(a, e), (t.n += e));
}
((autoEat = function () {
  if ("function" == typeof activeChal && "glass" === activeChal()) return !1;
  const t = S.combat,
    a = bag();
  if (!a.id || a.n <= 0 || !ITEMS[a.id]) return !1;
  if ((a.n--, (t.hp = Math.min(maxHp(), t.hp + ITEMS[a.id].heal)), !OFF))
    try {
      (floaterOn("#php", `+${hpD(ITEMS[a.id].heal)} 🍖`, "good"), SFX.play("eat"));
    } catch (t) {}
  return !0;
}),
  (startFight = ((t) =>
    function () {
      return (refillBag(), t.apply(this, arguments));
    })(startFight)),
  (killMonster = ((t) =>
    function () {
      const a = t.apply(this, arguments);
      return (refillBag(), a);
    })(killMonster)),
  document.addEventListener(
    "click",
    (t) => {
      t.target.closest('[data-act="food"]') &&
        setTimeout(() => {
          (refillBag(), (UI.force = !0), render());
        }, 0);
    },
    !0,
  ),
  (fightCalc = ((t) =>
    function (a, e) {
      const o = t.apply(this, arguments),
        n = bag(),
        l = n.id || bagFood(),
        i = l ? ITEMS[l].heal * Math.min(bagCap(), (n.id === l ? n.n : 0) + have(l)) : 0,
        s = maxHp();
      return ((o.food = i), (o.survive = o.net <= 0 ? 1 / 0 : (0.5 * s + i + 0.5 * s) / o.net), (o.perKill = !0), o);
    })(fightCalc)),
  (riskOf = ((t) =>
    function (a) {
      if (!a?.perKill) return t.apply(this, arguments);
      if (a.survive === 1 / 0) return ["safe", "🟢 Safe", "You out-heal everything it does."];
      const e = a.survive / (a.ttk + 1.2);
      return e >= 3
        ? ["safe", "🟢 Safe", "One food bag covers each kill easily."]
        : e >= 1.2
          ? ["ok", "🟡 Steady", `Your food bag lasts about ${fmtD(e)} kills' worth.`]
          : e >= 0.6
            ? ["risky", "🟠 Risky", "Your food bag may run out mid-kill."]
            : ["deadly", "🔴 Deadly", a.food ? "You'd run out of food well before it dies." : "No food in your bag."];
    })(riskOf)),
  (viewCombat = ((t) =>
    function () {
      const a = bag(),
        e = a.id || bagFood(),
        o = `<div class="bag-line">🎒 <b>Food bag</b> ${e ? `${itemIcon(e)} <b class="y">${a.n}</b>/${bagCap()} ${ITEMS[e].name} <small class="muted">(heals ${hpD(ITEMS[e].heal)} · refills between kills · ${fmt(have(e))} in the bank)</small>` : '<span class="r">empty: cook some fish</span>'}</div>`;
      return t().replace(/(<div class="fight-btns">)/, o + "$1");
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  (viewSig = ((t) =>
    function () {
      return "combat" === UI.view ? t() + "|bag" + (S.combat.bag?.n || 0) + (S.combat.bag?.id || "") : t();
    })(viewSig)));
const xpFall = () => 1;
((doYield = ((t) =>
  function (a, e, o, n = 1) {
    const l = STATIONS[a]?.skill;
    return e && l && null != e.lvl ? t.call(this, a, e, o, (n ?? 1) * xpFall(LV[l], e.lvl)) : t.apply(this, arguments);
  })(doYield)),
  (viewSkill = ((t) =>
    function () {
      const a = UI.skill;
      return t().replace(/(data-act="target" data-st="[a-z_]+" data-id="([a-z0-9_]+)">[\s\S]*?Lv \d+ · )([\d.,]+ xp)/g, (t, e, o, n) => {
        const l = ACTIONS[o],
          i = l && !l.salv ? xpFall(LV[a], l.lvl) : 1;
        return i < 0.99 ? `${e}${n} <span class="xp-fall">×${Math.round(100 * i)}%</span>` : t;
      });
    })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)));
const METAL_TIERS = ["primal", "void", "ascended", "exalted", "divine", "eternal", "godforged", "starmetal", "voidsteel", "primordial"];
for (const t of Object.values(ACTIONS)) {
  if (!["anvil", "furnace"].includes(t.st) || t._slow) continue;
  const a = Object.keys(t.out || {})[0] || "",
    e = METAL_TIERS.findIndex((t) => a.startsWith(t + "_")) + 1;
  if (!e) continue;
  const o = Math.pow("anvil" === t.st ? 1.5 : 1.3, e);
  ((t.hp = Math.round(t.hp * o)),
    (t.xp = Math.round(t.xp * o)),
    t.base && ((t.base.hp = Math.round(t.base.hp * o)), (t.base.xp = Math.round(t.base.xp * o))),
    (t._slow = e));
}
function boot72() {
  (boot71(), "function" == typeof applyBossScale && applyBossScale(), refillBag(), recalc(), (UI.force = !0), render());
}
//# sourceURL=ext72.js
