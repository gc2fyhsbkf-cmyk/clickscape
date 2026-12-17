"use strict";
const CATCH = 0.35,
  RELEASE_XP = 1.25,
  SPOTS = [
    [
      "fs_pond",
      "Village pond",
      "🦆",
      [
        ["shrimp", 60],
        ["sardine", 40],
      ],
    ],
    [
      "fs_river",
      "Riverbank",
      "🏞️",
      [
        ["trout", 55],
        ["salmon", 45],
      ],
    ],
    [
      "fs_lake",
      "Mountain lake",
      "🏔️",
      [
        ["lobster", 60],
        ["swordfish", 40],
      ],
    ],
    [
      "fs_coast",
      "Rocky coast",
      "🪨",
      [
        ["monkfish", 60],
        ["shark", 40],
      ],
    ],
    [
      "fs_deep",
      "Deep sea",
      "🌊",
      [
        ["manta_ray", 45],
        ["anglerfish", 40],
        ["sailfish", 15],
      ],
    ],
    [
      "fs_abyss",
      "Abyssal trench",
      "🕳️",
      [
        ["voidborn_eel", 65],
        ["starlight_ray", 35],
      ],
    ],
  ],
  fishAct = (e) => ACTIONS["fi_" + e],
  SPOT_OF = {};
for (const [e, t, s, n] of SPOTS) {
  const a = n.map(([e, t]) => [e, t, fishAct(e)]).filter((e) => e[2] && ITEMS["raw_" + e[0]]);
  if (!a.length) continue;
  const i = Math.min(...a.map((e) => e[2].lvl)),
    r = a.reduce((e, t) => e + t[1], 0),
    o = a.reduce((e, t) => e + t[2].xp * t[1], 0) / r,
    l = Math.round(a.reduce((e, t) => e + t[2].hp * t[1], 0) / r),
    c = {
      id: e,
      st: "fish",
      name: `${s} ${t}`,
      lvl: i,
      xp: Math.round(o),
      hp: Math.max(2, l),
      out: {},
      icon: "raw_" + a[0][0],
      spot: a.map((e) => ["raw_" + e[0], e[1], e[2].lvl]),
    };
  ACTIONS[e] = c;
  for (const t of a) SPOT_OF[t[2].id] = e;
}
function spotPool(e) {
  const t = (e.spot || []).filter(([, , e]) => LV.fishing >= e);
  return t.length ? t : (e.spot || []).slice(0, 1);
}
!(function () {
  const e = STATION_ACTIONS.fish,
    t = new Set(Object.keys(SPOT_OF)),
    s = e.filter((e) => !t.has(e.id)),
    n = SPOTS.map((e) => ACTIONS[e[0]]).filter(Boolean);
  ((e.length = 0), e.push(...n, ...s), e.sort((e, t) => e.lvl - t.lvl));
})();
const releasing = () => !!S.settings.fishRelease;
function migrateFishTarget() {
  const e = S.target?.fish;
  e && SPOT_OF[e] && (S.target.fish = SPOT_OF[e]);
}
((doYield = ((e) =>
  function (t, s, n, a) {
    if ("fish" !== t || !s || s.crateDef) return e.apply(this, arguments);
    const i = s.out,
      r = s.spot ? null : Object.entries(s.out || {})[0];
    let o;
    s.out = {};
    try {
      o = e.call(this, t, s, n, (a ?? 1) * (releasing() ? 1.25 : 1));
    } finally {
      s.out = i;
    }
    if (!(o > 0) || releasing()) return o;
    const l = o;
    if (!l) return o;
    if (r) return (add(r[0], r[1] * l), o);
    const c = spotPool(s),
      f = c.reduce((e, t) => e + t[1], 0);
    if (l <= 40) {
      const e = {};
      for (let t = 0; t < l; t++) {
        let t = Math.random() * f;
        const s = c.find((e) => (t -= e[1]) <= 0) || c[0];
        e[s[0]] = (e[s[0]] || 0) + 1;
      }
      for (const t in e) add(t, e[t]);
    } else {
      let e = l;
      c.forEach((t, s) => {
        const n = s === c.length - 1 ? e : Math.min(e, Math.round((l * t[1]) / f));
        (n > 0 && add(t[0], n), (e -= n));
      });
    }
    return o;
  })(doYield)),
  (viewSkill = ((e) =>
    function () {
      let t = e();
      if ("fishing" !== UI.skill) return t;
      t = t.replace(
        /(data-act="target" data-st="fish" data-id="(fs_[a-z]+)">[\s\S]*?<span class="ar-main">[\s\S]*?<\/small>)/g,
        (e, t, s) => {
          const n = ACTIONS[s];
          return n?.spot
            ? `${t}<span class="ar-loot">Catches: ${n.spot.map(([e, t, s]) => `<span class="${LV.fishing >= s ? "" : "locked-fish"}" title="${esc(ITEMS[e].name)} (level ${s})">${itemIcon(e)}</span>`).join("")}</span>`
            : e;
        },
      );
      const s = `<div class="panel small fish-mode"><b>🎣 ${releasing() ? "Catch & release" : "Keeping the catch"}</b> <small class="muted">${releasing() ? `no fish, +${Math.round(25)}% XP` : "a fish on about 1 cast in 3; XP on every cast"}</small><button class="btn small" data-act="fish-release">${releasing() ? "Keep fish" : "Release for XP"}</button></div>`;
      return t.replace(/(<div class="list">)/, s + "$1");
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view && "fishing" === UI.skill ? e() + "|rel" + releasing() : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="fish-release"]') &&
        (e.stopImmediatePropagation(), (S.settings.fishRelease = !releasing()), (UI.force = !0), render());
    },
    !0,
  ));
const _actInfo = actInfo;
actInfo = function (e) {
  _actInfo(e);
  const t = ACTIONS[e];
  if (!t?.spot) return;
  const s = $("#modal .act-info");
  s &&
    s
      .querySelector("h3")
      ?.insertAdjacentHTML(
        "beforebegin",
        `<h3>Fish here</h3><div class="ai-list">${t.spot.map(([e, s, n]) => itemLine(e, 0, `${Math.round((s / t.spot.reduce((e, t) => e + t[1], 0)) * 100)}% of catches · needs Fishing ${n}${LV.fishing < n ? " 🔒" : ""}`)).join("")}</div><p class="small muted">XP on every cast; a fish on every cast (or none with catch & release, for +25% XP).</p>`,
      );
};
const MEAL_MIN = 10,
  MEAL_FULL = 40,
  MEAL_BASE = 0.0015,
  appetite = (e) => Math.max(0, Math.min(1, (e - 10) / 30)),
  crewSize = () => STATION_ORDER.reduce((e, t) => e + Math.max(0, S.workers?.[t] || 0), 0);
function mealRate() {
  const e = crewSize(),
    t = appetite(e);
  if (t <= 0) return 0;
  let s = 0;
  for (const e of STATION_ORDER) s += M.rate?.[e] || 0;
  const n = Math.max(1, s / Math.max(1, 0.2 * e)) * (S.hungry ? 1 / 0.75 : 1);
  return 0.0015 * e * Math.pow(n, 0.92) * t;
}
let MEAL_ACC = 0,
  mealT = 0;
function feedCrew(e) {
  const t = mealRate() * e;
  if (t <= 0) return void (S.hungry && ((S.hungry = !1), recalc()));
  MEAL_ACC += t;
  const s = S.combat?.food;
  for (const e of FOODS.slice().reverse()) {
    if (MEAL_ACC <= 0) break;
    const t = ITEMS[e]?.heal || 0;
    if (!t) continue;
    let a = have(e) - (e === s ? 40 : 0);
    if (a <= 0) continue;
    const i = Math.min(a, Math.ceil(MEAL_ACC / t));
    (remove(e, i), (MEAL_ACC -= i * t), (S.lifetime.mealsHP = (S.lifetime.mealsHP || 0) + i * t));
  }
  const a = MEAL_ACC > 0;
  if (((MEAL_ACC = a ? Math.min(MEAL_ACC, t) : Math.max(MEAL_ACC, 0)), a !== !!S.hungry)) {
    ((S.hungry = a), recalc());
    const e = a
      ? "🍖 Your workers are hungry: they work at 75% speed until there is cooked food in the bank."
      : "🍖 Your workers have eaten: back to full speed.";
    OFF ? OFFLOG.push(e) : toast(e, a ? "warn" : "rare", 6e3);
  }
}
function mealLine() {
  const e = mealRate();
  if (!e)
    return `<div class="panel small meals">🍖 <b>Worker meals</b> start once you have more than 10 workers (now ${crewSize()}), and your crew's appetite grows until 40.</div>`;
  const s = FOODS.reduce((e, t) => e + have(t) * (ITEMS[t]?.heal || 0), 0) / (3600 * e);
  return `<div class="panel small meals ${S.hungry ? "hungry" : ""}">🍖 <b>Worker meals</b>${appetite(crewSize()) < 1 ? ` <small class="muted">(appetite ${Math.round(100 * appetite(crewSize()))}%, full at 40 workers)</small>` : ""} · your crew eats <b>${fmt(3600 * e)} HP</b> of cooked food an hour · ${S.hungry ? '<b class="r">hungry: 75% speed!</b> Cook some fish.' : `food in the bank lasts <b class="y">${s > 999 ? "999h+" : fmtTime(3600 * s)}</b>`}</div>`;
}
function boot74() {
  (boot73(), migrateFishTarget(), recalc(), (UI.force = !0), render());
}
((tickCore = ((e) =>
  function (t) {
    if ((e(t), (mealT += t), mealT >= 30)) {
      const e = mealT;
      ((mealT = 0), feedCrew(e));
    }
  })(tickCore)),
  (recalc4 = ((e) =>
    function () {
      if ((e(), S?.hungry)) for (const e of STATION_ORDER) void 0 !== M.rate[e] && (M.rate[e] *= 0.75);
    })(recalc4)),
  (viewSkills = ((e) =>
    function () {
      return mealLine() + e();
    })(viewSkills)),
  (VIEWS.skills = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkills)),
  (viewSkill = ((e) =>
    function () {
      const t = e();
      return ["fishing", "cooking"].includes(UI.skill) ? t.replace(/(<div class="list">)/, mealLine() + "$1") : t;
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  (viewSig = ((e) =>
    function () {
      return "skills" === UI.view || "skill" === UI.view ? e() + "|h" + !!S.hungry + (mealRate() > 0) : e();
    })(viewSig)));
//# sourceURL=ext74.js
