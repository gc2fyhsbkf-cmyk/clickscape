"use strict";
([
  { id: "frugal", icon: "🪙", name: "Frugal", desc: "No upgrades may be bought.", reward: "+15% production (stacks ×5)", mult: 1.75 },
  { id: "glass", icon: "🥂", name: "Glass Cannon", desc: "No food may be eaten.", reward: "+10% max hit (stacks ×5)", mult: 1.75 },
  {
    id: "speedrun",
    icon: "⏱️",
    name: "Speedrun",
    desc: "Ascend within 3 hours of starting the run.",
    reward: "Echo engine +25% (stacks ×5)",
    mult: 2.5,
  },
  { id: "minimal", icon: "🧺", name: "Minimalist", desc: "Only 5 workers per station.", reward: "Worker cap +5 (stacks ×5)", mult: 2 },
  { id: "purist", icon: "🕯️", name: "Purist", desc: "No relics and no omen this run.", reward: "+10% sigils (stacks ×5)", mult: 1.5 },
].forEach((e) => {
  CHALLENGES.some((a) => a.id === e.id) || CHALLENGES.push(e);
}),
  CHALLENGES.forEach((e) => {
    e.reward = e.reward.replace("stacks ×3", "stacks ×5");
  }));
const chalN = (e) => Math.min(5, S.lifetime.chal?.[e] || 0),
  timedOk = (e) => ("speedrun" === e ? now() - (S.chal?.t || 0) <= 144e6 : "hourglass" !== e || now() - (S.chal?.t || 0) <= 2592e5);
((sigilGain = ((e) =>
  function () {
    const a = activeChal();
    let s = e();
    return (a && timedOk(a) && (s *= chalDef(a).mult), (s *= 1 + 0.1 * chalN("purist")), Math.floor(s));
  })(sigilGain)),
  (ascend = ((e) =>
    function () {
      return ("speedrun" !== activeChal() || timedOk("speedrun") || chalFail("over 3 hours"), e());
    })(ascend)),
  (buyUpgrade = ((e) =>
    function (a) {
      return "frugal" === activeChal() ? toast("🪙 Frugal challenge: no upgrades this run.", "warn") : e(a);
    })(buyUpgrade)),
  (eat = ((e) =>
    function (a) {
      return "glass" === activeChal() ? toast("🥂 Glass Cannon challenge: no eating this run.", "warn") : e(a);
    })(eat)),
  (autoEat = ((e) =>
    function () {
      if ("glass" !== activeChal()) return e();
    })(autoEat)),
  (workerCap = ((e) =>
    function () {
      return "minimal" === activeChal() ? 5 : e() + 5 * chalN("minimal");
    })(workerCap)),
  (relicNeed = ((e) =>
    function (a) {
      return "purist" === activeChal() ? 1e9 : e(a);
    })(relicNeed)),
  (rollOmen = ((e) =>
    function () {
      (e(), ("purist" !== S.chal?.id && "purist" !== S.nextChal) || ((S.omen = null), (S.omenOffer = null)));
    })(rollOmen)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), !S?.asc)) return;
      const a = S.lifetime.chal || {},
        x = (e) => Math.max(0, Math.min(5, a[e] || 0) - 3);
      if ((x("ironman") && (M.luck *= 1 + 0.1 * x("ironman")), x("lonewolf"))) for (const e of STATION_ORDER) M.tap[e] *= 1 + x("lonewolf");
      if ((x("pacifist") && (M.xp *= 1 + 0.1 * x("pacifist")), x("warrior") && (M.dmg *= 1 + 0.1 * x("warrior")), x("hourglass")))
        for (const e of STATION_ORDER) M.rate[e] *= 1 + 0.2 * x("hourglass");
      if ((x("hardcore") && ((M.dmg *= 1 + 0.05 * x("hardcore")), (M.luck *= 1 + 0.05 * x("hardcore"))), chalN("frugal")))
        for (const e of STATION_ORDER) ((M.rate[e] *= 1 + 0.15 * chalN("frugal")), (M.tap[e] *= 1 + 0.15 * chalN("frugal")));
      chalN("glass") && (M.dmg *= 1 + 0.1 * chalN("glass"));
    })(recalc4)),
  (engineRate = ((e) =>
    function () {
      return e() * (1 + 0.25 * chalN("speedrun"));
    })(engineRate)),
  (chalPanel = ((e) =>
    function () {
      return e()
        .replace(/runes &amp; essence|runes & essence/gi, "sigils & essence")
        .replace(/Runes & essence/g, "Sigils & essence");
    })(chalPanel)));
const ASC_MS = [5, 10, 25, 50, 100, 250, 500, 1e3, 2500, 1e4, 1e5, 1e6],
  skAscCount = () => Math.max(lifeAsc(), S.lifetime.skAsc || 0),
  msReached = () => ASC_MS.filter((e) => skAscCount() >= e).length;
((recalc4 = ((e) =>
  function () {
    if ((e(), !S?.asc)) return;
    const a = Math.pow(1.1, msReached());
    if (a > 1) {
      for (const e of STATION_ORDER) ((M.rate[e] *= a), (M.tap[e] *= a));
      M.xp *= a;
    }
  })(recalc4)),
  (viewAscension = ((e) =>
    function () {
      const a = msReached(),
        s = ASC_MS[a],
        n = ASC_MS.map((e, s) => `<span class="chip ${s < a ? "on" : "locked"}">${fmt(e)}</span>`).join("");
      return e().replace(
        '<div class="ctabs asc-tabs">',
        `<div class="panel small"><b>🏆 Ascension milestones</b> <small class="muted">· ${fmt(lifeAsc())} lifetime ascensions · ×${fmtD(Math.pow(1.1, a))} production & XP${s ? ` · next at ${fmt(s)}` : ""}</small><div class="chips">${n}</div></div><div class="ctabs asc-tabs">`,
      );
    })(viewAscension)),
  (VIEWS.ascension = ((e) =>
    function () {
      return rebrand(e());
    })(viewAscension)));
const bossScale = () => 1 + capBonus() / 50,
  scaled = (e) => e.boss || "beyond" === e.area || e.raid || "gwd" === e.area || "bosses" === e.area;
function applyBossScale() {
  const e = bossScale();
  for (const a of MONSTERS)
    scaled(a) &&
      ((a.b0 ||= { hp: a.hp, atk: a.atk, def: a.def, mh: a.mh, coins: a.coins ? [...a.coins] : null }),
      (a.hp = Math.round(a.b0.hp * e * e)),
      (a.atk = Math.round(a.b0.atk * e)),
      (a.def = Math.round(a.b0.def * e)),
      (a.mh = Math.round(a.b0.mh * e)),
      a.b0.coins && (a.coins = a.b0.coins.map((a) => Math.round(a * e * e))),
      (a.scale = e));
}
function boot27() {
  (boot26(), applyBossScale(), recalc(), (UI.force = !0), render());
}
((recalc4 = ((e) =>
  function () {
    (e(), !S?.asc || (S.combat?.fighting && scaled(curMon() || {})) || applyBossScale());
  })(recalc4)),
  ach(
    "chal_5",
    "Glutton for punishment",
    "Complete any challenge 5 times",
    "🏁",
    (e) => Object.values(e.S.lifetime.chal || {}).some((e) => e >= 5),
    30,
  ),
  ach("ms_100", "Centurion", "Ascend skills 100 times", "🏆", () => skAscCount() >= 100, 40));
//# sourceURL=ext27.js
