"use strict";
const $ = (t, e = document) => e.querySelector(t),
  $$ = (t, e = document) => [...e.querySelectorAll(t)],
  rnd = Math.random,
  randInt = (t, e) => t + Math.floor(rnd() * (e - t + 1)),
  clamp = (t, e, a) => Math.max(e, Math.min(a, t));
function fmt(t) {
  if (((t = Math.floor(t || 0)), Math.abs(t) < 1e5)) return t.toLocaleString("en-US");
  const e = ["", "K", "M", "B", "T", "Qa", "Qi"];
  let a = 0,
    s = t;
  for (; Math.abs(s) >= 1e3 && a < e.length - 1;) ((s /= 1e3), a++);
  return (s < 10 ? s.toFixed(2) : s < 100 ? s.toFixed(1) : Math.floor(s)) + e[a];
}
const fmtD = (t) => (t < 10 ? (Math.round(10 * t) / 10).toString() : fmt(t));
function fmtTime(t) {
  return (t = Math.max(0, Math.ceil(t))) < 60
    ? t + "s"
    : t < 3600
      ? Math.floor(t / 60) + "m " + String(t % 60).padStart(2, "0") + "s"
      : Math.floor(t / 3600) + "h " + String(Math.floor((t % 3600) / 60)).padStart(2, "0") + "m";
}
const esc = (t) => String(t).replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]),
  XP_TABLE = [0, 0];
{
  let t = 0;
  for (let e = 1; e < 150; e++) ((t += Math.floor(e + 300 * Math.pow(2, e / 7))), (XP_TABLE[e + 1] = Math.floor(t / 4)));
}
let CBX_HIT = !1;
var CXP_T = {};
const xpT = (s) => CXP_T[s] || XP_TABLE;
function lvlOfSk(s, x) {
  const T = xpT(s),
    e = MAX_LVL[s] ?? 99;
  let a = 1;
  for (; a < e && x >= T[a + 1];) a++;
  return a;
}
function levelOf(t, e = 99) {
  let a = 1;
  for (; a < e && t >= XP_TABLE[a + 1];) a++;
  return a;
}
const SAVE_KEY = "clickscape_save_v2";
let S,
  LV = {},
  OFF = !1,
  SIMNOW = null,
  OFFLOG = [];
const now = () => SIMNOW ?? Date.now(),
  CROP_BY_ID = Object.fromEntries(CROPS.map((t) => [t.id, t])),
  SITE_BY_ID = Object.fromEntries(DIGSITES.map((t) => [t.id, t])),
  FOODS = Object.values(ITEMS)
    .filter((t) => t.heal > 0)
    .sort((t, e) => e.heal - t.heal)
    .map((t) => t.id);
function newState(t = {}) {
  const e = {};
  return (
    SKILL_ORDER.forEach((t) => (e[t] = 0)),
    (e.health = xpT("health")[10]),
    {
      v: 1,
      coins: 25,
      xp: e,
      bank: {},
      equip: {
        weapon: null,
        head: null,
        body: null,
        legs: null,
        shield: null,
        cape: null,
        neck: null,
        ring: null,
        hands: null,
        feet: null,
        pickaxe: "bronze_pickaxe",
        hatchet: "bronze_hatchet",
        rod: "basic_rod",
        mattock: "bronze_mattock",
      },
      workers: {},
      prog: {},
      target: {
        mine: "m_copper_ore",
        forest: "w_logs",
        fish: "fi_shrimp",
        dig: "d_quarry",
        furnace: "s_bronze",
        anvil: "a_bronze_dagger",
        range: "c_shrimp",
        fire: "f_logs",
      },
      upgrades: {},
      plots: [null, null],
      useAshes: !0,
      combat: {
        mon: "chicken",
        style: "attack",
        food: null,
        ammo: null,
        pots: [null, null, null],
        boost: {},
        fighting: !1,
        hp: 10,
        mhp: 0,
        mmax: 0,
        pT: 0,
        mT: 0,
        respawn: 0,
        regen: 0,
        spec: 100,
        paid: null,
        sup: !1,
        nextSup: !1,
        drain: 0,
      },
      kc: { orum: 0, seraphae: 0, kaelth: 0, mortis: 0 },
      kills: {},
      clues: { active: null, done: {} },
      crypt: { killed: [], chests: 0 },
      clog: t.clog || {},
      ach: t.ach || {},
      ch: {},
      ge: t.ge || { f: {}, hist: {}, t: 0, news: [], watch: [] },
      star: null,
      nextStar: Date.now() + 72e4,
      prevMine: null,
      loadouts: t.loadouts || [null, null, null, null],
      cosmetic: t.cosmetic || {},
      locked: t.locked || {},
      bosshunter: { master: null, mon: null, left: 0, total: 0, streak: 0, points: 0, done: 0, unlocks: {} },
      museum: t.museum || {},
      pets: t.pets || {},
      asc: t.asc || { points: 0, count: 0 },
      lifetime: t.lifetime || { xp: 0, kills: 0, taps: 0, earned: 0 },
      settings: t.settings || { vibrate: !0, sound: !0, volume: 0.6, autoLock: !0 },
      stats: { taps: 0, kills: 0, earned: 0, events: 0, xpRun: 0, rares: 0, started: Date.now() },
      buffs: { frenzy: 0 },
      nextEvent: Date.now() + 75e3,
      last: Date.now(),
      loot: [],
    }
  );
}
function mergeDeep(t, e) {
  if (null == e) return t;
  if ("object" != typeof t || null === t || Array.isArray(t)) return e;
  const a = { ...t };
  for (const s in e) a[s] = s in t ? mergeDeep(t[s], e[s]) : e[s];
  return a;
}
function load() {
  try {
    const t = localStorage.getItem(SAVE_KEY);
    S = t ? mergeDeep(newState(), JSON.parse(t)) : newState();
  } catch (t) {
    (console.warn(t), (S = newState()));
  }
  (S.bank.shadow_whip && (add("voidborn_whip", S.bank.shadow_whip), delete S.bank.shadow_whip),
    "shadow_whip" === S.equip.weapon && (S.equip.weapon = "voidborn_whip"));
  for (const t in S.equip) S.equip[t] && !ITEMS[S.equip[t]] && (S.equip[t] = null);
  for (const t in S.bank) (ITEMS[t] && S.bank[t] > 0) || delete S.bank[t];
  MONSTER_BY_ID[S.combat.mon] || (S.combat.mon = "chicken");
  for (const t of STATION_ORDER) ACTIONS[S.target[t]] || (S.target[t] = STATION_ACTIONS[t][0].id);
  ((S.house ||= {}),
    (S.unlocks ||= {}),
    (S.raids ||= {}),
    (S.well ||= {}),
    (S.guild ||= 0),
    (S.asc.essence ??= S.asc.points || 0),
    (S.asc.perks ||= {}),
    applyCaps(),
    refreshLevels(),
    recalc());
}
let SAVE_LOCK = !1;
function save() {
  if (!SAVE_LOCK && S) {
    S.last = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(S));
    } catch (t) {
      console.warn("save failed", t);
    }
  }
}
function refreshLevels() {
  SKILL_ORDER.forEach((t) => (LV[t] = lvlOfSk(t, S.xp[t])));
}
const lvl = (t) => LV[t],
  totalLevel = () => SKILL_ORDER.reduce((t, e) => t + LV[e], 0),
  cbL = (t) => ("function" == typeof cbLv ? cbLv(t) : LV[t]),
  combatLevel = () =>
    Math.floor(
      0.25 * (cbL("defence") + cbL("health") + 0) +
        0.325 * Math.max(cbL("attack") + cbL("strength"), Math.floor(1.5 * cbL("ranged")), Math.floor(1.5 * cbL("magic"))),
    ),
  maxHp = () => cbL("health") + ("function" == typeof gearHpBonus ? gearHpBonus() : 0),
  has = (t) => !!S.upgrades[t],
  have = (t) => S.bank[t] || 0;
let bankKeysChanged = !0;
function add(t, e = 1) {
  e <= 0 ||
    (S.bank[t] || ((bankKeysChanged = !0), S.settings?.autoLock && ITEMS[t]?.rare && !(t in S.locked) && (S.locked[t] = 1)),
    (S.bank[t] = (S.bank[t] || 0) + e));
}
function remove(t, e = 1) {
  return e > 0 && t ? !(have(t) < e || ((S.bank[t] -= e), S.bank[t] <= 0 && (delete S.bank[t], (bankKeysChanged = !0)), 0)) : 0 === e;
}
function gainCoins(t) {
  ((t = Math.floor(t)), (S.coins += t), (S.stats.earned += t), (S.lifetime.earned += t), track("coins", "*", t));
}
let M = {};
const GEAR_SLOTS = ["head", "cape", "neck", "ring", "hands", "weapon", "body", "shield", "legs", "feet"];
function upgMult(t, e) {
  let a = 1;
  for (const s in S.upgrades) {
    const n = UPGRADE_BY_ID[s];
    !n || n.eff.type !== t || (e && !e(n.eff)) || (a *= n.eff.mult);
  }
  return a;
}
function museumBuff(t) {
  let e = 1;
  for (const a of DIGSITES) S.museum[a.id] && t(a.buff) && (e *= a.buff.mult);
  return e;
}
function recalc() {
  const t = S.asc.points;
  ((M.asc = 1 + 0.05 * t),
    (M.xp = upgMult("xp") * museumBuff((t) => "xp" === t.type) * (1 + 0.02 * t)),
    (M.cxp = upgMult("cxp")),
    (M.sell = upgMult("sell") * museumBuff((t) => "sell" === t.type) * (1 + 0.02 * t)),
    (M.luck = upgMult("luck") * museumBuff((t) => "luck" === t.type)),
    (M.grow = upgMult("grow") * museumBuff((t) => "grow" === t.type)),
    (M.yield = upgMult("yield") * (S.pets.snail ? 1.1 : 1)),
    (M.dmg = upgMult("damage") * museumBuff((t) => "damage" === t.type) * (S.pets.wyrmling ? 1.1 : 1)),
    (M.tapdmg = upgMult("tapdmg")),
    (M.aspd = 2.4));
  for (const t in S.upgrades) {
    const e = UPGRADE_BY_ID[t]?.eff;
    "aspd" === e?.type && (M.aspd = Math.min(M.aspd, e.val));
  }
  M.events = upgMult("events");
  const e = ITEMS[S.equip.cape],
    a = e?.perk,
    pk = (t) => "max" === a || a === t;
  (pk("farming") && (M.yield *= 1.25),
    (M.capeAcc = pk("attack") ? 1.05 : 1),
    (M.capeDmg = pk("strength") ? 1.05 : 1),
    (M.capeDef = pk("defence") ? 1.05 : 1),
    (M.regen = pk("health") ? 2 : 1),
    (M.capePray = pk("prayer") ? 0.1 : 0),
    (M.slayPts = pk("bosshunter") ? 1.1 : 1),
    (M.luck *= ITEMS[S.equip.ring]?.luck || 1),
    (M.gemx = ITEMS[S.equip.neck]?.gemx || 1),
    (M.sxp = upgMult("sxp")));
  let s = 0;
  for (const t in S.pets) "combat" === PETS[t]?.st && "wyrmling" !== t && s++;
  M.dmg *= Math.pow(1.03, s);
  const n = clogStats();
  M.clogPages = n.pages;
  const o = achPoints();
  ((M.xp *= (1 + 0.01 * n.pages) * (1 + 0.01 * Math.floor(o / 10))),
    (M.dmg *= 1 + 0.01 * n.pages),
    (M.sell *= 1 + 0.01 * Math.floor(o / 10)));
  const i = new Set(Object.values(S.equip).filter(Boolean)),
    l = GRACEFUL.filter((t) => i.has(t[0])).length;
  ((M.grace = l),
    (M.rogue = ROGUE.filter((t) => i.has(t[0])).length),
    (M.crewGlobal = (1 + 0.003 * LV.rooftop) * (1 + 0.02 * l + (6 === l ? 0.08 : 0))));
  const r = !!ITEMS[S.equip.ring]?.starRing;
  ((M.tap = {}), (M.rate = {}));
  const c = upgMult("tapall"),
    d = upgMult("crewall");
  for (const t of STATION_ORDER) {
    const e = STATIONS[t],
      s = 1 + 0.01 * LV[e.skill],
      n = toolMult(t);
    let o = M.asc * museumBuff((e) => ("station" === e.type && e.st === t) || ("stations" === e.type && e.sts.includes(t)));
    o *= upgMult("station", (e) => e.st === t) * upgMult("stations", (e) => e.sts.includes(t));
    for (const e in S.pets) PETS[e]?.st === t && (o *= 1.1);
    (pk(e.skill) && (o *= 1.25),
      "mine" === t && r && (o *= 1.1),
      (M.tap[t] = s * n * o * upgMult("tap", (e) => e.st === t) * c),
      (M.rate[t] = 0.5 * (S.workers[t] || 0) * s * n * o * upgMult("crew", (e) => e.st === t) * d * M.crewGlobal));
  }
  const p = { atk: 0, str: 0, def: 0, ratk: 0, rstr: 0, matk: 0, mdmg: 0 };
  M.reduceGear = 0;
  for (const t of GEAR_SLOTS) {
    const e = ITEMS[S.equip[t]];
    if (e) {
      for (const t in p) p[t] += e[t] || 0;
      M.reduceGear += e.reduce || 0;
    }
  }
  M.gear = p;
  const u = ITEMS[S.equip.weapon];
  ((M.wclass = u?.wclass || "melee"),
    STYLES[M.wclass].some((t) => t[0] === S.combat.style) || (S.combat.style = STYLES[M.wclass][0][0]),
    (M.set = null));
  for (const t of BARROWS) t.pieces.every((t) => i.has(t[0])) && (M.set = t.id);
  ((M.wspd = u?.spd || 1), (M.spec = u?.spec ? SPECS[u.spec] : null), (M.dragonward = !!ITEMS[S.equip.shield]?.dragonward), recalc4());
}
function toolMult(t) {
  const e = STATIONS[t].tool;
  if (!e) return 1;
  const a = ITEMS[S.equip[e]];
  return a ? a.mult : 0.25;
}
const SKILL_XP_RATE = 1,
  WORKER_XP = 0.6,
  WORKER_POW = 0.5,
  frenzy = () => (now() < S.buffs.frenzy ? 2.5 : 1);
function gainXP(t, e) {
  if (e <= 0) return;
  // v14.68: XP gained is exactly the amount given. No multipliers of any kind.
  ((S.xp[t] = Math.min(1e300, S.xp[t] + e)),
    (S.stats.xpRun += e),
    (S.lifetime.xp += e));
  const a = lvlOfSk(t, S.xp[t]);
  if (a > LV[t]) {
    LV[t];
    ((LV[t] = a), recalc(), OFF || levelUpToast(t, a));
  }
  return e;
}
function rollCount(t, e) {
  if (e <= 0) return 0;
  if (t <= 40) {
    let a = 0;
    for (let s = 0; s < t; s++) rnd() < e && a++;
    return a;
  }
  return Math.floor(t * e + rnd());
}
function pickWeighted(t) {
  const e = t.reduce((t, e) => t + e[1], 0);
  let a = rnd() * e;
  for (const e of t) if ((a -= e[1]) <= 0) return e[0];
  return t[0][0];
}
function canMakeOne(t) {
  if (!t.inp) return !0;
  for (const e in t.inp) if (have(e) < t.inp[e]) return !1;
  return !0;
}
function burnChance(t) {
  const e = t.burn - (has("gauntlets") ? 10 : 0) - 2 * (S.house?.kitchen || 0),
    a = LV.cooking;
  return a >= e ? 0 : clamp((0.2 * (e - a)) / Math.max(1, e - t.lvl), 0, 0.2);
}
function doYield(t, e, a, s = 1) {
  if (e.thieve) return thieveYield(t, e, a, s);
  if (e.rooftop_course) return courseYield(t, e, a, s);
  if (e.star) return starYield(t, e, a, s);
  if (e.inp) {
    for (const t in e.inp) a = Math.min(a, Math.floor(have(t) / e.inp[t]));
    if (a <= 0) return 0;
    for (const t in e.inp) remove(t, e.inp[t] * a);
  }
  const n = STATIONS[t].skill;
  let o = a;
  if (e.burn) {
    const t = rollCount(a, burnChance(e));
    ((o = a - t), t && add("burnt_fish", t), (LAST_BURNT = t));
  }
  for (const t in e.out) add(t, e.out[t] * o);
  if (
    (gainXP(n, e.xp * (e.burn ? a : o) * s), track("yield", t, o), track("act", e.id, o), ["mine", "forest", "fish", "dig"].includes(t))
  ) {
    const t = rollCount(o, (1 / 4200) * M.luck);
    if (t) {
      const e = clueTierFor(1.6 * LV[n]);
      (add("clue_" + e, t), OFF || (toast(`📜 You find a <b>${e}</b> clue scroll while skilling!`, "rare"), SFX.play("clue")));
    }
  }
  const i = STATIONS[t].tool,
    l = i && ITEMS[S.equip[i]];
  l?.bonus && o > 0 && gainXP(l.bonus.skill, e.xp * o * s * l.bonus.frac);
  const r = BONUS_DROPS[t],
    batch = (t, e, a) => {
      if (!t) return;
      const s = {};
      for (let a = 0; a < Math.min(t, 200); a++) {
        const t = e();
        s[t] = (s[t] || 0) + 1;
      }
      const n = t > 200 ? t / 200 : 1;
      for (const t in s) {
        const e = Math.round(s[t] * n);
        (rareGet(t, e, a), logItem(t, e));
      }
    };
  if ("restore" === t) for (const t in e.out) logItem(t, o);
  if ((r && batch(rollCount(a, r.chance * M.luck * ("mine" === t ? M.gemx : 1)), () => pickWeighted(r.table), "skill"), "dig" === t)) {
    const t = SITE_BY_ID[e.site];
    batch(rollCount(a, (1 / 12) * M.luck), () => "damaged_" + t.arts[randInt(0, 2)][0], "artifact");
  }
  return (rollPet(t, a), a);
}
let LAST_BURNT = 0;
function rollPet(t, e) {
  for (const [a, s] of Object.entries(PETS)) s.st === t && !S.pets[a] && s.chance && rollCount(e, s.chance * M.luck) > 0 && givePet(a);
}
function givePet(t) {
  if (S.pets[t]) return;
  ((S.pets[t] = !0), logItem("pet:" + t), recalc());
  const e = PETS[t],
    a = `${e.icon} You have a funny feeling like you're being followed… <b>${e.name}</b> joined you! (${e.desc})`;
  OFF ? OFFLOG.push(a) : (toast(a, "pet", 7e3), buzz([60, 40, 120]), SFX.play("pet"));
}
function rareGet(t, e, a) {
  add(t, e);
  const s = ITEMS[t],
    n =
      "artifact" === a
        ? `🏺 You found an artifact: <b>${e > 1 ? e + " × " : ""}${s.name}</b>`
        : `✨ ${"drop" === a ? "Rare drop" : "You found"}: <b>${e > 1 ? e + " × " : ""}${s.name}</b>`;
  ((S.stats.rares += e), OFF ? OFFLOG.push(n) : (toast(itemIcon(t) + "<span>" + n + "</span>", "rare", 4500), buzz(40), SFX.play("rare")));
}
function produce(t, e, a = 1) {
  const s = ACTIONS[S.target[t]];
  if (s?.star && !starActive()) return ((S.target.mine = S.prevMine || "m_copper_ore"), -1);
  if (!s || LV[STATIONS[t].skill] < s.lvl) return -1;
  if (!canMakeOne(s)) return -2;
  if (((S.prog[t] = (S.prog[t] || 0) + e), S.prog[t] < s.hp)) return 0;
  const n = Math.floor(S.prog[t] / s.hp),
    o = doYield(t, s, n, a);
  return ((S.prog[t] = o < n ? 0 : S.prog[t] - n * s.hp), o);
}
let lastNeedToast = 0;
function tapStation(t, e, a) {
  let s = M.tap[t] * frenzy();
  if ("thieve" === t && Date.now() < (UI.stunUntil || 0)) return void floater(e, a, "Stunned!", "bad");
  if ("rooftop_course" === t) {
    const t = agiJudge();
    if ("perfect" === t)
      ((s *= 3), (S.lifetime.perfect = (S.lifetime.perfect || 0) + 1), floater(e, a - 30, "PERFECT!", "good"), SFX.play("perfect"));
    else {
      if ("good" !== t) return (floater(e, a - 30, "You slip!", "bad"), void SFX.play("slip"));
      ((s *= 1.5), floater(e, a - 30, "Good", "tap"));
    }
  }
  (S.stats.taps++, S.lifetime.taps++, SFX.play(STATION_SFX[t] || "click"));
  const n = produce(t, s);
  if ("thieve" === t && n > 0 && LAST_FAIL >= n)
    return ((UI.stunUntil = Date.now() + 1500), floater(e, a, "Caught! Stunned…", "bad"), void SFX.play("hurt"));
  const o = ACTIONS[S.target[t]];
  if (-2 === n)
    return (
      floater(e, a, "Need materials!", "bad"),
      void (
        Date.now() - lastNeedToast > 4e3 && ((lastNeedToast = Date.now()), toast(`You don't have the materials: ${inputsText(o)}`, "warn"))
      )
    );
  if (-1 === n) return;
  if (n > 0) {
    const t = Object.keys(o.out)[0];
    t
      ? o.burn && LAST_BURNT === n
        ? floater(e, a, "You burn it!", "bad")
        : floater(e, a, `+${n} ${ITEMS[t].name}`, "good")
      : floater(
          e,
          a,
          o.thieve
            ? LAST_LOOT
              ? `+${LAST_LOOT}`
              : "Success!"
            : o.rooftop_course
              ? `+${n} lap${n > 1 ? "s" : ""}`
              : `+${fmtD(o.xp * n)} xp`,
          "good",
        );
  } else floater(e, a, "+" + fmtD(s), "tap");
  const i = $(".stage");
  i && (i.classList.remove("hit"), i.offsetWidth, i.classList.add("hit"));
}
function inputsText(t) {
  return Object.entries(t.inp || {})
    .map(([t, e]) => `${e} × ${ITEMS[t].name}`)
    .join(", ");
}
const plural = (t, e) => (1 === e ? t : /man$/.test(t) ? t.replace(/man$/, "men") : t + "s"),
  hireCost = (t, e = 1) => {
    const a = STATIONS[t].wbase,
      s = S.workers[t] || 0;
    return Math.ceil((30 * a * Math.pow(1.3, s) * (Math.pow(1.3, e) - 1)) / 0.3);
  };
function hire(t, e) {
  if ("max" === e) {
    for (e = 0; hireCost(t, e + 1) <= S.coins && e < 500;) e++;
    e || (e = 1);
  }
  const a = hireCost(t, e);
  if (S.coins < a) return toast("You don't have enough coins.", "warn");
  ((S.coins -= a),
    (S.workers[t] = (S.workers[t] || 0) + e),
    recalc(),
    toast(`${STATIONS[t].wicon} Hired ${e} ${plural(STATIONS[t].worker, e)}.`),
    SFX.play("coin"));
}
const growTime = (t) => t.time * M.grow;
function plant(t, e, a) {
  const s = CROP_BY_ID[e];
  if (S.plots[t]) return !1;
  if (LV.farming < s.lvl) return (a || toast(`You need Farming level ${s.lvl}.`, "warn"), !1);
  if (!remove(e + "_seed", 1)) return (a || toast(`You have no ${ITEMS[e + "_seed"].name}s.`, "warn"), !1);
  let n = !1;
  return (
    S.useAshes && have("ashes") >= 3 && (remove("ashes", 3), (n = !0)),
    (S.plots[t] = { c: e, t0: now(), dur: 1e3 * growTime(s), b: n }),
    gainXP("farming", s.pxp),
    !0
  );
}
const plotReady = (t) => t && now() >= t.t0 + t.dur;
function harvest(t) {
  const e = S.plots[t];
  if (!plotReady(e)) return 0;
  const a = CROP_BY_ID[e.c],
    s = Math.max(1, Math.round(randInt(a.y[0], a.y[1]) * M.yield * (e.b ? 1.5 : 1)));
  return (add(a.cropItem || a.id, s), gainXP("farming", a.hxp * s), track("yield", "farm", s), (S.plots[t] = null), rollPet("farm", 1), s);
}
function farmTick() {
  has("gardener") &&
    S.plots.forEach((t, e) => {
      if (plotReady(t)) {
        const a = t.c;
        (harvest(e), plant(e, a, !0));
      }
    });
}
const STYLES = {
    melee: [
      ["attack", "Accurate", "⚔️"],
      ["strength", "Aggressive", "💪"],
      ["defence", "Defensive", "🛡️"],
    ],
    ranged: [
      ["r_acc", "Accurate", "🎯"],
      ["r_rapid", "Rapid", "⚡"],
      ["r_long", "Longrange", "🛡️"],
    ],
    magic: [
      ["m_std", "Standard", "🔮"],
      ["m_def", "Defensive", "🛡️"],
    ],
  },
  styleBonus = (t) => (S.combat.style === t ? 3 : 0);
function prayerBoost() {
  const t = LV.prayer;
  return t >= 77 && (S.unlocks?.rigour || S.unlocks?.augury)
    ? {
        n: "Piety" + (S.unlocks.rigour ? " · Rigour" : "") + (S.unlocks.augury ? " · Augury" : ""),
        a: 1.2,
        s: 1.23,
        d: 1.25,
        r: S.unlocks.rigour ? 1.2 : 1.15,
        m: S.unlocks.augury ? 1.25 : 1.15,
      }
    : t >= 70
      ? { n: "Piety", a: 1.2, s: 1.23, d: 1.25, r: 1.15, m: 1.15 }
      : t >= 60
        ? { n: "Chivalry", a: 1.15, s: 1.18, d: 1.2, r: 1.15, m: 1.15 }
        : t >= 44
          ? { n: "Eagle Eye · Mystic Might", a: 1.15, s: 1.15, d: 1.15, r: 1.15, m: 1.15 }
          : t >= 31
            ? { n: "Ultimate Strength", a: 1.15, s: 1.15, d: 1.15, r: 1.1, m: 1.1 }
            : t >= 13
              ? { n: "Superhuman Strength", a: 1.1, s: 1.1, d: 1.1, r: 1.05, m: 1.05 }
              : t >= 4
                ? { n: "Burst of Strength", a: 1.05, s: 1.05, d: 1.05, r: 1, m: 1 }
                : { n: "None", a: 1, s: 1, d: 1, r: 1, m: 1 };
}
function reduction() {
  const t = LV.prayer,
    e = t >= 43 ? 0.25 + ((t - 43) / 56) * 0.15 : 0;
  return Math.min(0.65, e + M.capePray + M.reduceGear + ("hvarak" === M.set ? 0.1 : 0));
}
const BOOST_KEY = { attack: "atk", strength: "str", defence: "def", ranged: "rng", magic: "mag" };
function boosted(t) {
  const e = LV[t],
    a = S.combat.boost?.[BOOST_KEY[t]];
  return a && a.t > 0 ? e + a.f + Math.floor(e * a.p) : e;
}
function drinkPotion(t, e) {
  const a = ITEMS[t]?.potion;
  if (!a || !remove(t, 1)) return !1;
  const s = (S.combat.boost ||= {});
  for (const t in a) "dragonward" === t ? (s.dragonward = POT_SECONDS) : (s[t] = { f: a[t][0], p: a[t][1], t: POT_SECONDS });
  return (
    (S.lifetime.pots = (S.lifetime.pots || 0) + 1),
    track("pot", t, 1),
    e || OFF || (toast(`🧪 You drink the ${ITEMS[t].name}.`), SFX.play("drink")),
    !0
  );
}
function potionNeeded(t) {
  const e = ITEMS[t]?.potion,
    a = S.combat.boost || {};
  return !!e && Object.keys(e).some((t) => ("dragonward" === t ? !(a.dragonward > 0) : !(a[t]?.t > 0)));
}
function potTick(t) {
  const e = S.combat,
    a = (e.boost ||= {});
  for (const e in a) "dragonward" === e ? (a.dragonward = Math.max(0, a.dragonward - t)) : a[e] && (a[e].t = Math.max(0, a[e].t - t));
  for (const t of e.pots || []) t && have(t) && potionNeeded(t) && drinkPotion(t, !0);
}
const curMon = () => MONSTER_BY_ID[S.combat.mon],
  onTask = (t) => S.bosshunter.mon === t.id && S.bosshunter.left > 0,
  helmBonus = (t) => (onTask(t) && ITEMS[S.equip.head]?.slayerHelm ? 7 / 6 : 1),
  wclass = () => M.wclass || "melee";
function ammoOk() {
  const t = ITEMS[S.equip.weapon];
  if (!t?.ammo) return !0;
  const e = ITEMS[S.combat.ammo];
  return !!(e && e.ammo === t.ammo && have(e.id) && e.tier <= (t.ammoCap || 9));
}
function bestAmmo() {
  const t = ITEMS[S.equip.weapon];
  return (
    (t?.ammo &&
      Object.keys(S.bank)
        .filter((e) => ITEMS[e].ammo === t.ammo && ITEMS[e].tier <= (t.ammoCap || 9))
        .sort((t, e) => ITEMS[e].rstr - ITEMS[t].rstr)[0]) ||
    null
  );
}
function spellFor() {
  let t = SPELLS[0];
  for (const e of SPELLS) LV.magic >= e[0] && (t = e);
  return t;
}
function maxHit(t, e = curMon()) {
  const a = wclass(),
    s = prayerBoost();
  let n;
  if ("ranged" === a) {
    const t = Math.floor(boosted("ranged") * s.r) + 8 + styleBonus("r_acc"),
      e = ITEMS[S.combat.ammo];
    n = 0.5 + (t * (M.gear.rstr + (ammoOk() && e ? e.rstr : 0) + 64)) / 640;
  } else if ("magic" === a) {
    const t = ITEMS[S.equip.weapon],
      e = Math.floor(boosted("magic") * s.m);
    n =
      ("trident" === t?.cast
        ? Math.max(1, Math.floor(e / 3) - 5)
        : "swamp" === t?.cast
          ? Math.max(1, Math.floor(e / 3) - 2)
          : "celestial" === t?.cast
            ? Math.floor(e / 2.5)
            : spellFor()[2]) *
      (1 + M.gear.mdmg / 100);
  } else {
    n = 0.5 + ((Math.floor(boosted("strength") * s.s) + 8 + styleBonus("strength")) * (M.gear.str + 64)) / 640;
  }
  return Math.max(1, Math.floor(n * M.dmg * M.capeDmg * helmBonus(e) * weaponVs(e) * (t ? M.tapdmg : 1)));
}
function chanceFormula(t, e) {
  return t > e ? 1 - (e + 2) / (2 * (t + 1)) : t / (2 * (e + 1));
}
function hitChance(t, e = 1) {
  const a = wclass(),
    s = prayerBoost();
  let n;
  ((n =
    "ranged" === a
      ? (Math.floor(boosted("ranged") * s.r) + 8 + styleBonus("r_acc")) * (M.gear.ratk + 64)
      : "magic" === a
        ? (Math.floor(boosted("magic") * s.m) + 8 + ("m_std" === S.combat.style ? 2 : 0)) * (M.gear.matk + 64)
        : (Math.floor(boosted("attack") * s.a) + 8 + styleBonus("attack")) * (M.gear.atk + 64)),
    (n *= M.capeAcc * helmBonus(t) * e));
  let o = Math.max(0, t.def - ((S.combat.mon === t.id && S.combat.drain) || 0));
  return (t.weak === a && (o *= 0.6), chanceFormula(n, 64 * (o + 9)));
}
const enemyHitChance = (t) =>
  chanceFormula(
    64 * (t.atk + 9),
    (Math.floor(boosted("defence") * prayerBoost().d) + 8 + styleBonus("defence") + styleBonus("r_long") + styleBonus("m_def")) *
      (M.gear.def + 64) *
      M.capeDef,
  );
function dragonfireMult() {
  const t = (S.combat.boost?.dragonward || 0) > 0;
  return M.dragonward ? 1 : t ? 1.5 : 3;
}
function fireMult(t) {
  return t && t.dragon ? dragonfireMult() : 1;
}
const enemyMaxHit = (t) => Math.max(1, Math.round(t.mh * fireMult(t) * ("function" == typeof tierTaken ? tierTaken(t) : 1)));
function canFight(t) {
  if (t.ascReq && S.asc.count < t.ascReq) return `Requires ${t.ascReq} ascension${t.ascReq > 1 ? "s" : ""}`;
  if (t.sl && LV.bosshunter < t.sl) return `Requires Slayer level ${t.sl}`;
  if (t.minCombat && combatLevel() < t.minCombat) return `Requires combat level ${t.minCombat}`;
  if (t.needs) {
    const e = t.needs,
      a = ITEMS[S.equip.head]?.slayerHelm && ["earmuffs", "nose_peg", "facemask"].includes(e);
    if ("mirror_shield" === e) {
      if (!ITEMS[S.equip.shield]?.mirror) return "Equip a Mirror shield (its gaze petrifies)";
    } else if (!a && !have(e) && !Object.values(S.equip).includes(e)) return `Requires a ${ITEMS[e].name}`;
  }
  if (t.leaf && !ITEMS[S.equip.weapon]?.leaf) return "Only a leaf-bladed weapon can hurt it";
  if (t.noMelee && "melee" === wclass()) return "It flies out of reach: use Ranged or Magic";
  if ("ranged" === wclass() && !ammoOk()) {
    const t = bestAmmo();
    if (!t) return `You need ${"bolt" === ITEMS[S.equip.weapon].ammo ? "bolts" : "arrows"} your weapon can fire`;
    S.combat.ammo = t;
  }
  return t.god && S.combat.paid !== t.id && (S.kc[t.god] || 0) < GWD_KC
    ? `Requires ${GWD_KC} ${GODS[t.god]} kill count`
    : t.sacrifice && S.combat.paid !== t.id && !have(t.sacrifice)
      ? `Sacrifice a ${ITEMS[t.sacrifice].name} to enter`
      : null;
}
function monReqs(t) {
  const e = [];
  return (
    t.sl && e.push(`Slayer ${t.sl}`),
    t.minCombat && e.push(`Combat ${t.minCombat}`),
    t.needs && e.push(ITEMS[t.needs].name),
    t.leaf && e.push("Leaf-bladed weapon"),
    t.noMelee && e.push("Ranged/Magic only"),
    t.god && e.push(`${GWD_KC} ${GODS[t.god]} KC`),
    t.faction && e.push(`+1 ${GODS[t.faction]} KC`),
    t.sacrifice && e.push(`Sacrifice ${ITEMS[t.sacrifice].name}`),
    t.dragon && e.push("🔥 Dragonfire"),
    t.behemoth && e.push("½ dmg unless spear"),
    t.weak && e.push(`Weak to ${t.weak}`),
    t.ascReq && e.push(`🌀 ${t.ascReq} ascension${t.ascReq > 1 ? "s" : ""}`),
    t.raid && e.push(`Raid room ${t.order + 1}/5`),
    e
  );
}
const STYLE_XP = {
  attack: [["attack", 4]],
  strength: [["strength", 4]],
  defence: [["defence", 4]],
  r_acc: [["ranged", 4]],
  r_rapid: [["ranged", 4]],
  r_long: [
    ["ranged", 2],
    ["defence", 2],
  ],
  m_std: [["magic", 4]],
  m_def: [
    ["magic", 2.6],
    ["defence", 1.4],
  ],
};
function playerAttack(t, e = 1, a = 1, s) {
  const n = S.combat,
    o = curMon();
  if (n.mhp <= 0) return 0;
  const i = wclass();
  if ("ranged" === i && !s && ITEMS[S.equip.weapon]?.ammo) {
    if (!ammoOk()) {
      const t = bestAmmo();
      if (!t) return (retreat(), OFF || (toast("You have run out of ammo!", "warn"), (UI.force = !0)), 0);
      n.ammo = t;
    }
    const e = rollCount(ITEMS[S.equip.weapon].doubleShot ? 2 : 1, 0.2);
    e && remove(n.ammo, Math.min(e, have(n.ammo)));
  }
  let l = Math.max(1, Math.floor(maxHit(t, o) * e));
  ("ronbark" === M.set && (l = Math.floor(l * (1 + Math.max(0, maxHp() - n.hp) / maxHp()))),
    "ysolde" === M.set && rnd() < 0.25 && (l = Math.floor(1.3 * l)));
  let c = ("trindf" === M.set && rnd() < 0.25) || rnd() < hitChance(o, a) ? randInt(1, l) : 0;
  o.behemoth && !ITEMS[S.equip.weapon]?.spear && (c = Math.floor(c / 2));
  const d = Math.min(c, n.mhp);
  if (((n.mhp -= d), d > 0)) {
    CBX_HIT = !0;
    try {
      const w = ("undefined" != typeof XPD_MON && XPD_MON[o.id]) || 0.525; // v14.68: fixed XP per damage for this monster
      for (const [t, e] of STYLE_XP[n.style] || STYLE_XP.attack) gainXP(t, d * e * w);
      gainXP("health", 1.33 * d * w);
    } finally {
      CBX_HIT = !1;
    }
    "blightpain" === M.set && rnd() < 0.25 && (n.hp = Math.min(maxHp(), n.hp + d));
  }
  if ((OFF || (splat("m", c), SFX.play(c ? "hit" : "miss")), n.mhp <= 0)) return (killMonster(o), d);
  if ("ranged" === i && !s) {
    if (ITEMS[S.equip.weapon].doubleShot) return d + playerAttack(t, e, a, !0);
    if ("brakka" === M.set && rnd() < 0.25) return d + playerAttack(t, 0.5 * e, a, !0);
  }
  return d;
}
function doSpec() {
  const t = S.combat,
    e = M.spec,
    a = curMon();
  if (!e || !t.fighting || t.mhp <= 0 || t.spec < e.cost) return !1;
  t.spec -= e.cost;
  let s = 0;
  for (let a = 0; a < e.hits && t.mhp > 0; a++) s += playerAttack(!1, e.dmg, e.acc);
  if (
    (e.heal && (t.hp = Math.min(maxHp(), t.hp + Math.floor(s * e.heal))),
    e.drain && (t.drain = (t.drain || 0) + s),
    e.drainPct && s > 0 && (t.drain = (t.drain || 0) + Math.round(a.def * e.drainPct)),
    e.freeze && (t.mT += a.spd),
    e.bleed && t.mhp > 0)
  ) {
    const s = Math.min(t.mhp, e.bleed);
    ((t.mhp -= s), OFF || splat("m", s), t.mhp <= 0 && killMonster(a));
  }
  return (OFF || (floaterOn("#mstage", e.name + "!", "tap"), SFX.play("spec")), !0);
}
function killMonster(t) {
  const e = S.combat;
  (S.stats.kills++,
    S.lifetime.kills++,
    (S.kills[t.id] = (S.kills[t.id] || 0) + 1),
    (e.respawn = 1.2),
    t.faction && (S.kc[t.faction] = (S.kc[t.faction] || 0) + 1));
  const a = e.sup,
    s = onTask(t);
  (track("kill", t.id, 1),
    t.boss && track("boss", t.id, 1),
    s &&
      (track("task", t.id, 1),
      gainXP("bosshunter", t.hp * (a ? 10 : 1)),
      S.bosshunter.left--,
      S.bosshunter.left <= 0
        ? completeTask()
        : S.bosshunter.unlocks.bigger &&
          !t.boss &&
          rnd() < 1 / 120 &&
          ((e.nextSup = !0), OFF || toast("😤 A superior foe has appeared…", "pet", 4e3))),
    clueStepKill(t));
  const n = [];
  if (t.coins) {
    const e = randInt(t.coins[0], t.coins[1]) * (a ? 3 : 1);
    (gainCoins(e), n.push("🪙" + fmt(e)));
  }
  for (let e = 0; e < (a ? 4 : 1); e++)
    for (const [e, a, s, o] of t.drops) {
      const t = a >= 1 ? 1 : a * M.luck;
      if (rnd() >= t) continue;
      if (e.startsWith("pet:")) {
        givePet(e.slice(4));
        continue;
      }
      let i = randInt(s, o);
      (has("bonecrusher") && BONE_XP[e] && (i = Math.floor(1.25 * i + rnd())),
        a <= 0.02 ? rareGet(e, i, "drop") : add(e, i),
        logItem(e, i),
        n.push((i > 1 ? i + "× " : "") + ITEMS[e].name));
    }
  const o = monsterExtras(t);
  if ((n.push(...o), t.crypt && barrowsKill(t), t.raid && raidKill(t), !OFF)) {
    (S.loot.unshift(`${t.icon} ${a ? "Superior " : ""}${t.name}: ${n.join(", ") || "nothing"}`),
      (S.loot.length = Math.min(S.loot.length, 8)));
    const s = $("#mstage");
    s && e.mhp <= 0 && s.classList.add("dead");
  }
}
function monsterAttack() {
  const t = S.combat,
    e = curMon();
  let a = rnd() < enemyHitChance(e) ? randInt(1, enemyMaxHit(e)) : 0;
  (a && (a = Math.round(a * (1 - reduction()))), (t.hp -= a), OFF || (splat("p", a), a && SFX.play("hurt")));
  for (let e = 0; e < 3 && t.hp > 0 && t.hp <= 0.5 * maxHp() && autoEat(); e++);
  t.hp <= 0 && die();
}
function autoEat() {
  const t = S.combat,
    e = t.food && have(t.food) ? t.food : FOODS.find((t) => have(t));
  return (
    !!e &&
    (remove(e, 1),
    (t.hp = Math.min(maxHp(), t.hp + ITEMS[e].heal)),
    OFF || (floaterOn("#php", `+${hpD(ITEMS[e].heal)} 🍖`, "good"), SFX.play("eat")),
    !0)
  );
}
function die() {
  const t = S.combat;
  ((t.fighting = !1), (t.hp = maxHp()), (t.mhp = 0), (t.paid = null));
  const e = `💀 Oh dear, you are dead! You were defeated by ${curMon().name}. Bring food, potions, better armour and a higher Prayer level.`;
  OFF ? OFFLOG.push(e) : (toast(e, "warn", 6e3), SFX.play("death"), (UI.force = !0));
}
function startFight(t) {
  const e = S.combat,
    a = curMon(),
    s = canFight(a);
  return s
    ? ((e.fighting = !1), t || OFF || toast("🔒 " + s, "warn"), !1)
    : (e.paid !== a.id &&
        ((e.paid = null),
        a.god &&
          ((S.kc[a.god] -= GWD_KC),
          (e.paid = a.id),
          OFF || toast(`You spend ${GWD_KC} ${GODS[a.god]} kill count and enter ${a.name}'s chamber.`)),
        a.sacrifice &&
          (remove(a.sacrifice, 1),
          (e.paid = a.id),
          OFF || toast(`You sacrifice your ${ITEMS[a.sacrifice].name} and step into the Inferno…`, "warn"))),
      Object.assign(e, { fighting: !0, sup: !1, nextSup: !1, drain: 0, mmax: a.hp, mhp: a.hp, pT: 0.6, mT: a.spd, respawn: 0 }),
      e.hp <= 0 && (e.hp = maxHp()),
      !0);
}
function retreat() {
  const t = S.combat;
  ((t.fighting = !1), (t.mhp = 0), (t.paid = null));
}
function combatTick(t) {
  const e = S.combat;
  if (
    ((e.regen += t * M.regen),
    e.regen >= 8 && ((e.regen = 0), (e.hp = Math.min(maxHp(), e.hp + 1))),
    (e.spec = Math.min(100, (e.spec ?? 100) + (t / 3) * (M.specRegen || 1))),
    !e.fighting)
  )
    return;
  potTick(t);
  const a = curMon();
  if (e.mhp <= 0) {
    if (((e.respawn -= t), e.respawn <= 0)) {
      const t = curMon(),
        a = canFight(t);
      if (a) return (retreat(), void (OFF || (toast("🔒 " + a, "warn"), (UI.force = !0))));
      ((e.sup = e.nextSup),
        (e.nextSup = !1),
        (e.drain = 0),
        (e.mmax = Math.round(t.hp * (e.sup ? 2.5 : 1))),
        (e.mhp = e.mmax),
        (e.pT = attackInterval()),
        (e.mT = t.spd),
        OFF || ($("#mstage")?.classList.remove("dead"), (UI.force = !0)));
    }
  } else {
    for (has("auto_spec") && M.spec && e.spec >= M.spec.cost && doSpec(), e.pT -= t; e.pT <= 0 && e.mhp > 0 && e.fighting;)
      (playerAttack(!1), (e.pT += attackInterval()));
    if (e.mhp > 0 && e.fighting) for (e.mT -= t; e.mT <= 0 && e.fighting;) (monsterAttack(), (e.mT += a.spd));
  }
}
const attackInterval = () => M.aspd * M.wspd * ("r_rapid" === S.combat.style ? 0.83 : 1);
function taskPool(t) {
  return MONSTERS.filter(
    (e) =>
      !(
        ["chicken", "cow", "magmor", "pyraxis", "nyxara"].includes(e.id) ||
        (e.sl || 1) > LV.bosshunter ||
        (e.boss ? !t.boss || !S.bosshunter.unlocks.boss : !(e.lvl >= t.range[0] && e.lvl <= t.range[1]))
      ),
  );
}
function assignTask(t, e) {
  const a = SLAYER_MASTERS.find((e) => e.id === t),
    s = S.bosshunter;
  if (combatLevel() < a.cb) return toast(`${a.name} only teaches adventurers with combat level ${a.cb}+.`, "warn");
  if (LV.bosshunter < a.sl) return toast(`${a.name} requires Slayer level ${a.sl}.`, "warn");
  if (s.left > 0) {
    if ("turael" !== t)
      return toast(
        "You already have a task. Finish it, cancel it in the Slayer shop, or ask Turael for an easier one (resets your streak).",
        "warn",
      );
    s.streak = 0;
  }
  const n = taskPool(a);
  if (!n.length) return toast(`${a.name} has nothing suitable for you yet.`, "warn");
  const o = pickWeighted(n.map((t) => [t, "bosshunter" === t.area ? 3 : t.boss ? 0.7 : 1])),
    i = o.boss ? randInt(3, 12) : randInt(a.amt[0], a.amt[1]);
  (Object.assign(s, { master: t, mon: o.id, left: i, total: i }),
    e || OFF || toast(`${a.icon} ${a.name}: “Your new task is to kill <b>${i} × ${o.name}</b>.”`, "rare", 5e3),
    (UI.force = !0));
}
function completeTask() {
  const t = S.bosshunter,
    e = SLAYER_MASTERS.find((e) => e.id === t.master);
  (t.streak++, t.done++);
  const a = t.streak % 100 == 0 ? 25 : t.streak % 50 == 0 ? 15 : t.streak % 10 == 0 ? 5 : 1,
    s = Math.round((e ? e.pts : 0) * a * M.slayPts);
  t.points += s;
  const n = t.mon;
  ((t.mon = null), (t.left = 0));
  const o = `💀 Task complete! ${t.streak} in a row · +${s} Slayer points (${t.points} total).`;
  if ((OFF ? OFFLOG.push(o) : (toast(o, "pet", 5e3), buzz(40)), t.unlocks.autopilot && e)) {
    assignTask(e.id, !0);
    const a = MONSTER_BY_ID[t.mon];
    if (a && S.combat.mon === n) {
      const e = S.combat.mon;
      ((S.combat.mon = a.id),
        startFight(!0) ? OFF || toast(`💍 New task: ${t.left} × ${a.name}. Teleporting there now.`, "rare", 4e3) : (S.combat.mon = e));
    }
  }
  UI.force = !0;
}
function slayerBuy(t) {
  const e = SLAYER_SHOP.find((e) => e.id === t),
    a = S.bosshunter;
  if (!e.unlock || !a.unlocks[t]) {
    if (a.points < e.pts) return toast(`You need ${e.pts} Slayer points.`, "warn");
    if ("skip" === t) {
      if (a.left <= 0) return toast("You have no task to cancel.", "warn");
      ((a.left = 0), (a.mon = null));
    } else e.item ? add(t, 1) : (a.unlocks[t] = !0);
    ((a.points -= e.pts), toast(`💀 Bought: ${e.name}`, "rare"));
  }
}
let lastCombatTap = 0;
function tapMonster(t, e) {
  const a = S.combat;
  if (!a.fighting) return (startFight(), void (UI.force = !0));
  if (a.mhp <= 0) return;
  const s = Date.now();
  if (s - lastCombatTap < 220) return;
  ((lastCombatTap = s), S.stats.taps++, S.lifetime.taps++, playerAttack(!0));
  const n = $("#mstage .mon");
  n && (n.classList.remove("hit"), n.offsetWidth, n.classList.add("hit"));
}
function sellPrice(t) {
  return Math.max(1, Math.floor(ITEMS[t].value * M.sell));
}
function saleTake(t, e, a) {
  return a * e;
}
function sell(t, e) {
  if (S.locked[t]) return toast(`${ITEMS[t].name} is locked. Unlock it first.`, "warn");
  if ((e = Math.min(e, have(t))) <= 0) return;
  const a = saleTake(t, e, sellPrice(t));
  (remove(t, e), gainCoins(a), toast(`Sold ${fmt(e)} × ${ITEMS[t].name} for 🪙${fmt(a)}`), SFX.play("coin"));
}
function reqOk(t) {
  return !t || Object.entries(t).every(([t, e]) => LV[t] >= e);
}
function reqText(t) {
  return Object.entries(t || {})
    .map(([t, e]) => `${SKILLS[t].name} ${e}`)
    .join(", ");
}
function equip(t) {
  const e = ITEMS[t];
  if (e?.slot && have(t)) {
    if (!reqOk(e.req)) return toast(`You need ${reqText(e.req)} to wear that.`, "warn");
    (remove(t, 1),
      S.equip[e.slot] && add(S.equip[e.slot], 1),
      "weapon" === e.slot && e.twoHanded && S.equip.shield && (add(S.equip.shield, 1), (S.equip.shield = null)),
      "shield" === e.slot && ITEMS[S.equip.weapon]?.twoHanded && (add(S.equip.weapon, 1), (S.equip.weapon = null)),
      (S.equip[e.slot] = t),
      recalc(),
      toast(`${itemIcon(t)}<span>Equipped ${e.name}</span>`));
  }
}
function unequip(t) {
  S.equip[t] && (add(S.equip[t], 1), (S.equip[t] = null), recalc());
}
function eat(t) {
  const e = ITEMS[t];
  e.heal &&
    remove(t, 1) &&
    ((S.combat.hp = Math.min(maxHp(), S.combat.hp + e.heal)), toast(`You eat the ${e.name}. It heals some health.`));
}
function openItem(t, e = 1) {
  if (ITEMS[t].clue) return readClue(ITEMS[t].clue);
  if (ITEMS[t].lamp) return openLampPicker();
  if ((e = Math.min(e, have(t))) <= 0) return;
  remove(t, e);
  const a = {};
  let s = 0;
  const give = (t, e) => {
    ((a[t] = (a[t] || 0) + e), add(t, e));
  };
  for (let a = 0; a < e; a++)
    if ("casket" === t)
      ((s += randInt(20, 600)),
        rnd() < 0.3 &&
          give(
            pickWeighted([
              ["sapphire", 50],
              ["emerald", 30],
              ["ruby", 15],
              ["diamond", 5],
            ]),
            1,
          ),
        rnd() < 0.2 && give(randomSeed(), randInt(1, 3)));
    else if ("bird_nest" === t) give(randomSeed(), randInt(1, 3));
    else if ("mystery_box" === t) {
      const t = pickWeighted([
        ["coins", 30],
        ["gem", 25],
        ["bar", 15],
        ["seed", 20],
        ["casket", 10],
      ]);
      "coins" === t
        ? (s += randInt(400, 3e3))
        : "gem" === t
          ? give(
              pickWeighted([
                ["ruby", 60],
                ["diamond", 40],
              ]),
              randInt(1, 3),
            )
          : "bar" === t
            ? give(
                pickWeighted([
                  ["bluesteel_bar", 50],
                  ["ancientmetal_bar", 35],
                  ["volcanic_bar", 15],
                ]),
                randInt(2, 6),
              )
            : "seed" === t
              ? give(
                  pickWeighted([
                    ["halowort_seed", 50],
                    ["briarrose_seed", 35],
                    ["kingsroot_seed", 15],
                  ]),
                  randInt(1, 3),
                )
              : give("casket", 3);
    }
  s && gainCoins(s);
  const n = Object.entries(a).map(([t, e]) => `${e} × ${ITEMS[t].name}`);
  (s && n.unshift("🪙" + fmt(s)),
    toast(`You open the ${ITEMS[t].name}${e > 1 ? "s" : ""}: ${n.join(", ") || "it was empty"}`, "rare", 5e3));
}
function randomSeed() {
  return pickWeighted(CROPS.map((t) => [t.id + "_seed", 1 / Math.sqrt(t.seed)]));
}
function upgUnlocked(t) {
  const e = t.req;
  return !(
    (e.skill && LV[e.skill] < e.lvl) ||
    (e.workers && (S.workers[e.workers] || 0) < e.n) ||
    (e.total && totalLevel() < e.total) ||
    (e.earned && S.stats.earned < e.earned) ||
    (e.kills && S.stats.kills < e.kills) ||
    (e.combat && combatLevel() < e.combat) ||
    (e.events && S.stats.events < e.events) ||
    (e.workersTotal && Object.values(S.workers).reduce((t, e) => t + e, 0) < e.workersTotal)
  );
}
function upgReqText(t) {
  const e = t.req;
  return e.skill
    ? `${SKILLS[e.skill].name} level ${e.lvl}`
    : e.workers
      ? `${e.n} ${STATIONS[e.workers].worker}${e.n > 1 ? "s" : ""}`
      : e.total
        ? `Total level ${e.total}`
        : e.earned
          ? `Earn 🪙${fmt(e.earned)} this run`
          : e.kills
            ? `${fmt(e.kills)} kills`
            : e.combat
              ? `Combat level ${e.combat}`
              : e.events
                ? `Draw ${e.events} chance cards`
                : e.workersTotal
                  ? `${e.workersTotal} workers total`
                  : "";
}
function canAffordUpg(t) {
  if (S.coins < t.cost) return !1;
  for (const e in t.items || {}) if (have(e) < t.items[e]) return !1;
  return !0;
}
function buyUpgrade(t) {
  const e = UPGRADE_BY_ID[t];
  if (e && !has(t) && upgUnlocked(e)) {
    if (!canAffordUpg(e)) return toast("You can't afford that yet.", "warn");
    S.coins -= e.cost;
    for (const t in e.items || {}) remove(t, e.items[t]);
    ((S.upgrades[t] = !0),
      recalc(),
      toast(`${e.icon} Upgrade bought: <b>${e.name}</b> — ${e.desc}`, "rare"),
      "grow" === e.eff.type &&
        S.plots.forEach((t) => {
          if (t && !plotReady(t)) {
            const a = t.t0 + t.dur - now();
            t.dur -= a * (1 - e.eff.mult);
          }
        }));
  }
}
function ascendGain() {
  return Math.floor(Math.sqrt(S.stats.xpRun / 4e4));
}
function ascend() {
  const t = ascendGain();
  if (totalLevel() < ascReqTotal() || t < 1) return;
  const e = {
    museum: S.museum,
    pets: S.pets,
    asc: { points: S.asc.points + t, count: S.asc.count + 1 },
    lifetime: S.lifetime,
    settings: S.settings,
    clog: S.clog,
    ach: S.ach,
    ge: S.ge,
    loadouts: S.loadouts,
    cosmetic: S.cosmetic,
    locked: S.locked,
  };
  ((S = newState(e)),
    refreshLevels(),
    recalc(),
    save(),
    closeModal(),
    go("skills"),
    toast(`🌀 You ascend! You now hold <b>${S.asc.points}</b> Ancient Runes.`, "pet", 7e3));
}
const EVENTS = [
  { icon: "🧞", name: "Genie" },
  { icon: "🧙", name: "Mysterious Old Man" },
  { icon: "🐸", name: "Frog Prince" },
  { icon: "🍺", name: "Drunken Dwarf" },
  { icon: "📦", name: "Supply Drop" },
];
let activeEvent = null;
function scheduleEvent() {
  S.nextEvent = Date.now() + 1e3 * randInt(300, 600) * M.events * (M.eventFreq || 1);
}
function spawnEvent() {
  if (activeEvent || document.hidden) return;
  const t = activeSeason(),
    e = t && rnd() < 0.5 ? { icon: t.icon, name: t.name + " spirit" } : EVENTS[randInt(0, EVENTS.length - 1)],
    a = document.createElement("button");
  ((a.className = "rand-event"), (a.innerHTML = e.icon), (a.title = e.name), a.setAttribute("aria-label", e.name));
  const s = window.innerWidth,
    n = window.innerHeight;
  ((a.style.left = randInt(20, Math.max(30, s - 90)) + "px"),
    (a.style.top = randInt(90, Math.max(100, n - 180)) + "px"),
    a.addEventListener("click", () => claimEvent(e, a)),
    document.body.appendChild(a),
    (activeEvent = a),
    setTimeout(() => {
      activeEvent === a && (a.remove(), (activeEvent = null));
    }, 14e3),
    scheduleEvent());
}
function claimEvent(t, e) {
  (e.remove(), (activeEvent = null), S.stats.events++);
  const a = activeSeason();
  if (a) {
    const t = randInt(3, 8);
    (add(a.token, t),
      toast(`${a.icon} You also receive <b>${t} ${ITEMS[a.token].name.toLowerCase()}s</b> for the ${a.name} event!`, "rare", 5e3));
  }
  const s = pickWeighted([
    ["frenzy", 40],
    ["lamp", 25],
    ["coins", 25],
    ["box", 10],
  ]);
  if ("frenzy" === s)
    ((S.buffs.frenzy = Date.now() + 45e3),
      toast(`${t.icon} The ${t.name} grants you a <b>FRENZY</b>! All production ×2.5 for 45 seconds!`, "pet", 5e3));
  else if ("lamp" === s) {
    const e = SKILL_ORDER.reduce((t, e) => (LV[e] < LV[t] ? e : t), "mining"),
      s = gainXP(e, 10 * LV[e] * LV[e] + 150);
    toast(`${t.icon} The ${t.name} hands you a lamp: <b>${fmt(s)} ${SKILLS[e].name} XP</b>!`, "pet", 5e3);
  } else if ("coins" === s) {
    const e = Math.floor(Math.min(400 * totalLevel(), Math.max(25 * totalLevel(), 0.04 * S.coins)));
    (gainCoins(e), toast(`${t.icon} The ${t.name} drops a pouch of <b>🪙${fmt(e)}</b>!`, "pet", 5e3));
  } else (add("mystery_box", 1), toast(`${t.icon} The ${t.name} gives you a 🎁 <b>Mystery box</b>! Open it in your bank.`, "pet", 5e3));
  (buzz(30), SFX.play("rare"));
}
function tickCore(t) {
  const e = frenzy();
  for (const a of STATION_ORDER) {
    const s = M.rate[a];
    s > 0 && produce(a, s * e * t, 0.6);
  }
  (combatTick(t), farmTick(), starTick(), geTick());
}
function simulateOffline() {
  const t = Date.now();
  let e = (t - S.last) / 1e3;
  if (e < 30) return;
  const a = 3600 * offlineHours(),
    s = e > a;
  ((e = Math.min(e, a)), (OFF = !0), (OFFLOG = []));
  const n = { ...S.bank },
    o = S.coins,
    i = S.stats.kills,
    l = { ...S.xp },
    r = { ...LV },
    c = e > 7200 ? 2 : 1,
    d = S.last;
  for (let t = 0; t < e; t += c) ((SIMNOW = d + 1e3 * t), tickCore(c));
  ((SIMNOW = null), (OFF = !1), (S.last = Date.now()));
  const p = [],
    u = [],
    m = new Set([...Object.keys(n), ...Object.keys(S.bank)]);
  for (const t of m) {
    const e = have(t) - (n[t] || 0);
    e > 0 ? p.push([t, e]) : e < 0 && u.push([t, -e]);
  }
  SKILL_ORDER.forEach((t) => {
    LV[t] > r[t] && OFFLOG.unshift(`${SKILLS[t].icon} ${SKILLS[t].name} level <b>${r[t]} → ${LV[t]}</b>`);
  });
  const f = SKILL_ORDER.map((t) => [t, S.xp[t] - l[t]]).filter((t) => t[1] > 0.5);
  (p.length || f.length || S.coins !== o) &&
    (p.sort((t, e) => e[1] * ITEMS[e[0]].value - t[1] * ITEMS[t[0]].value),
    openModal(
      `<h2>Welcome back!</h2>\n    <p class="muted">You were away for <b>${fmtTime((t - d) / 1e3)}</b>${s ? ` (progress capped at ${a / 3600}h)` : ""}. Your workers kept busy:</p>\n    ${
        OFFLOG.length
          ? `<div class="offlog">${OFFLOG.slice(0, 12)
              .map((t) => `<div>${t}</div>`)
              .join("")}</div>`
          : ""
      }\n    ${f.length ? `<h3>Experience</h3><div class="chips">${f.map(([t, e]) => `<span class="chip">${SKILLS[t].icon} +${fmt(e)} xp</span>`).join("")}</div>` : ""}\n    ${S.coins !== o ? `<p>🪙 +${fmt(S.coins - o)} coins</p>` : ""}\n    ${S.stats.kills > i ? `<p>⚔️ ${fmt(S.stats.kills - i)} kills</p>` : ""}\n    ${
        p.length
          ? `<h3>Gained</h3><div class="mini-grid">${p
              .slice(0, 24)
              .map(([t, e]) => `<div class="mini">${itemIcon(t)}<span>+${fmt(e)}</span></div>`)
              .join("")}</div>`
          : ""
      }\n    ${
        u.length
          ? `<h3>Used up</h3><div class="mini-grid">${u
              .slice(0, 12)
              .map(([t, e]) => `<div class="mini used">${itemIcon(t)}<span>−${fmt(e)}</span></div>`)
              .join("")}</div>`
          : ""
      }\n    <button class="btn big" data-act="close">Continue</button>`,
    ));
}
const UI = {
    view: "skills",
    skill: null,
    station: {},
    bankFilter: "all",
    shopCat: "tools",
    anvilMetal: null,
    force: !0,
    sig: "",
    modal: !1,
  },
  NAV = [
    ["skills", "📜", "Skills"],
    ["combat", "⚔️", "Combat"],
    ["bank", "💰", "Bank"],
    ["shop", "🏪", "Shop"],
    ["upgrades", "⭐", "Upgrades"],
    ["menu", "☰", "More"],
  ];
function go(t, e = {}) {
  (Object.assign(UI, { view: t }, e), (UI.force = !0), ($("#view").scrollTop = 0), window.scrollTo(0, 0), render());
}
function xpBar(t) {
  return `<div class="xpbar"><i data-xp="${t}"></i><span data-xptext="${t}"></span></div>`;
}
function xpProgress(t) {
  const e = LV[t];
  if (e >= MAX_LVL[t]) return [1, `${fmt(S.xp[t])} xp · MAX`];
  const a = xpT(t)[e],
    s = xpT(t)[e + 1];
  return [(S.xp[t] - a) / (s - a), `${fmt(S.xp[t])} / ${fmt(s)} xp`];
}
function skillHead(t, e = "skills") {
  return `<div class="skill-head panel">\n    <button class="btn back" data-nav="${e}">‹</button>\n    <div class="sh-icon">${SKILLS[t].icon}</div>\n    <div class="sh-main"><div class="sh-title">${SKILLS[t].name} <span class="lvlnum" data-lvl="${t}">${LV[t]}</span></div>${xpBar(t)}</div>\n  </div>`;
}
function viewSkills() {
  const e =
      SKILL_ORDER.map(
        (t) =>
          `<button class="skill-cell" data-act="skill" data-id="${t}">\n      <span class="sc-icon">${SKILLS[t].icon}</span>\n      <span class="sc-lvl"><span>${LV[t]}</span><span class="slash">/</span><span>${LV[t]}</span></span>\n      <span class="sc-bar"><i data-xp="${t}"></i></span>\n      <span class="sc-name">${SKILLS[t].name}</span></button>`,
      ).join("") +
      `<div class="skill-cell total"><span class="sc-name">Total level</span><span class="sc-lvl">${totalLevel()}</span></div>`,
    a = STATION_ORDER.filter((t) => S.workers[t])
      .map((t) => {
        const e = ACTIONS[S.target[t]];
        return `<div class="work-line">${STATIONS[t].wicon} <b>${S.workers[t]}</b> × ${STATIONS[t].worker} → ${itemIcon(e.icon)} ${e.name} <span class="status" data-status="${t}"></span></div>`;
      })
      .join("");
  return `<div class="panel title-panel"><div class="tp-row"><span>Total level: <b class="y">${totalLevel()}</b></span><span>Combat: <b class="y">${combatLevel()}</b></span>${S.asc.points ? `<span>🌀 <b class="y">${S.asc.points}</b></span>` : ""}</div></div>\n    <div class="skill-grid">${e}</div>\n    <div class="panel"><h3>Your workforce</h3>${a || '<p class="muted">No workers yet. Open a skill and hire some help — they keep working even while you\'re away.</p>'}</div>\n    ${FARM_SUMMARY()}`;
}
function FARM_SUMMARY() {
  const t = S.plots.filter(plotReady).length;
  return t
    ? `<div class="panel glow" data-act="skill" data-id="farming">🌱 <b>${t}</b> crop${t > 1 ? "s are" : " is"} ready to harvest! Tap to go.</div>`
    : "";
}
function stationTabs(t, e) {
  const a = SKILL_STATIONS[t];
  return a.length < 2
    ? ""
    : `<div class="tabs">${a.map((t) => `<button class="tab ${t === e ? "on" : ""}" data-act="station" data-st="${t}">${STATIONS[t].name}</button>`).join("")}</div>`;
}
function viewSkill() {
  const t = UI.skill;
  if (COMBAT_SKILLS.includes(t))
    return (
      skillHead(t) +
      `<div class="panel"><p>${SKILLS[t].name} is trained by fighting monsters in the <b>Combat</b> tab.</p>\n      <p class="muted">${"bosshunter" === t ? "Get a task from a Slayer master in Combat → 💀 Slayer. Only kills on your task give Slayer XP, and many monsters need a Slayer level before you can damage them." : "health" === t ? "You gain Hitpoints XP from every hit you land. Each level is +10 max HP." : `Pick the <b>${{ attack: "Accurate", strength: "Aggressive", defence: "Defensive" }[t]}</b> combat style to train ${SKILLS[t].name}.`}</p>\n      <button class="btn big" data-act="gocombat" data-id="${"bosshunter" === t ? "bosshunter" : ""}">Go fight ⚔️</button></div>`
    );
  const e = SKILL_STATIONS[t],
    a = e.includes(UI.station[t]) ? UI.station[t] : e[0];
  UI.curStation = a;
  const s = STATIONS[a],
    n = ACTIONS[S.target[a]],
    o = S.workers[a] || 0;
  let i = STATION_ACTIONS[a],
    l = "";
  if ("anvil" === a) {
    const t = METALS.filter((t) => LV.smithing >= t.lvl),
      e = UI.anvilMetal || n.metal || t[t.length - 1].id;
    ((l = `<div class="chips">${METALS.map((t) => `<button class="chip ${t.id === e ? "on" : ""} ${LV.smithing < t.lvl ? "locked" : ""}" data-act="metal" data-id="${t.id}"><i class="dot" style="background:${t.tint}"></i>${t.name}</button>`).join("")}</div>`),
      (i = i.filter((t) => t.metal === e)));
  }
  const r = s.tool ? ITEMS[S.equip[s.tool]] : null,
    c = s.tool
      ? `<div class="panel tool-row">${r ? itemIcon(r.id) : '<span class="emo">🚫</span>'}<div><b>${r ? r.name : "No " + s.tool + " equipped!"}</b><div class="muted">Tool power ×${r ? r.mult : 0.25} · ${"pickaxe" === s.tool || "hatchet" === s.tool ? "Forge better ones at the Anvil or buy in the Shop" : "Buy better ones in the Shop"}</div></div></div>`
      : "",
    d = i
      .map((e) => {
        const s = LV[t] < e.lvl,
          n = S.target[a] === e.id,
          o = e.inp
            ? Object.entries(e.inp)
                .map(
                  ([t, e]) => `<span class="need">${itemIcon(t)}${e}<small>(<span data-count="${t}">${fmt(have(t))}</span>)</small></span>`,
                )
                .join("")
            : "",
          i = Object.keys(e.out)[0] || Object.keys(e.inp)[0],
          l = e.burn ? " · stops burning at " + (e.burn - (has("gauntlets") ? 10 : 0)) : "";
        return `<button class="act-row ${n ? "on" : ""} ${s ? "locked" : ""}" data-act="target" data-st="${a}" data-id="${e.id}">\n      <span class="ar-icon">${itemIcon(e.icon)}</span>\n      <span class="ar-main"><b>${e.name}</b><small>${s ? "🔒 " : ""}Lv ${e.lvl} · ${fmtD(e.xp)} xp${l}</small>${o ? `<span class="needs">${o}</span>` : ""}</span>\n      <span class="ar-have">${itemIcon(i)}<span data-count="${i}">${fmt(have(i))}</span></span>\n    </button>`;
      })
      .join(""),
    p = n.inp
      ? `<div class="stage-in">${s.verb}s: ${Object.entries(n.inp)
          .map(([t, e]) => `${e}× ${ITEMS[t].name}`)
          .join(" + ")}</div>`
      : "";
  return (
    skillHead(t) +
    stationTabs(t, a) +
    `\n    <div class="stage" data-tap="${a}">\n      <div class="stage-bg ${a}"></div>\n      <div class="stage-icon">${itemIcon(n.icon)}</div>\n      <div class="stage-name">${n.name}</div>${p}\n      <div class="bar big"><i data-prog="${a}"></i></div>\n      <div class="stage-sub">TAP to ${s.verb.toLowerCase()} · power <b data-tappower="${a}"></b> / ${n.hp} <span class="status" data-status="${a}"></span></div>\n    </div>\n    <div class="panel worker-row">\n      <div class="w-icon">${s.wicon}</div>\n      <div class="w-main"><b>${o} ${s.worker}${1 === o ? "" : "s"}</b><div class="muted"><span data-rate="${a}"></span> power/s · ~<span data-ipm="${a}"></span> per min</div></div>\n      <div class="w-btns">\n        <button class="btn" data-act="hire" data-st="${a}" data-k="1">Hire<small data-hire="${a}:1"></small></button>\n        <button class="btn" data-act="hire" data-st="${a}" data-k="10">×10<small data-hire="${a}:10"></small></button>\n        <button class="btn" data-act="hire" data-st="${a}" data-k="max">Max</button>\n      </div>\n    </div>\n    ${c}${l}\n    <div class="list">${d}</div>\n    ${"dig" === a ? museumPanel() : ""}`
  );
}
function museumPanel() {
  return `<div class="panel"><h3>🏛️ Museum collections</h3><p class="muted">Donate one of each artifact from a site to complete its collection and earn a permanent bonus that survives Ascension.</p>\n  ${DIGSITES.map(
    (t) => {
      const e = S.museum[t.id],
        a = !e && t.arts.every(([t]) => have(t) > 0);
      return `<div class="coll ${e ? "done" : ""}"><div class="coll-head"><b>${t.name}</b><span class="muted">${t.buff.desc}</span></div>\n      <div class="coll-arts">${t.arts.map(([t, a]) => `<span class="art ${have(t) || e ? "got" : ""}" title="${esc(a)}">${itemIcon(t)}<small>${e ? "✔" : have(t)}</small></span>`).join("")}\n      ${e ? '<span class="y">✔ Complete</span>' : `<button class="btn ${a ? "" : "disabled"}" data-act="donate" data-id="${t.id}">Donate</button>`}</div></div>`;
    },
  ).join("")}</div>`;
}
function viewFarming() {
  const t = S.plots
      .map((t, e) => {
        if (!t)
          return `<button class="plot empty" data-act="plot" data-i="${e}"><span class="pl-icon">🟫</span><span>Empty patch</span><small>Tap to plant</small></button>`;
        const a = CROP_BY_ID[t.c],
          s = itemIcon(a.id);
        return `<button class="plot ${plotReady(t) ? "ready" : "growing"}" data-act="plot" data-i="${e}">\n      <span class="pl-icon">${s}</span><span>${a.name}${t.b ? " 🌫️" : ""}</span><div class="bar"><i data-plot="${e}"></i></div><small data-plottime="${e}"></small></button>`;
      })
      .join(""),
    e = S.plots.length < 8 ? PLOT_COSTS[S.plots.length] : null,
    a = CROPS.map(
      (t) =>
        `<div class="act-row static ${LV.farming < t.lvl ? "locked" : ""}"><span class="ar-icon">${itemIcon(t.id + "_seed")}</span>\n      <span class="ar-main"><b>${t.name}</b><small>Lv ${t.lvl} · ${fmtTime(growTime(t))} · ${t.y[0]}-${t.y[1]} crops · ${fmtD(t.hxp)} xp each</small></span>\n      <span class="ar-have">${itemIcon(t.id + "_seed")}<span data-count="${t.id}_seed">${fmt(have(t.id + "_seed"))}</span></span></div>`,
    ).join("");
  return (
    skillHead("farming") +
    `\n    <div class="panel"><div class="farm-actions"><button class="btn" data-act="harvestall">Harvest all</button><button class="btn" data-act="replant">Replant empty</button>\n      <label class="toggle"><input type="checkbox" data-act="ashes" ${S.useAshes ? "checked" : ""}> Use 3 ashes per plant (+50% yield) · have <span data-count="ashes">${fmt(have("ashes"))}</span></label></div>\n      ${has("gardener") ? '<p class="muted">👩‍🌾 Your gardener auto-harvests and replants.</p>' : ""}</div>\n    <div class="plots">${t}${null !== e ? `<button class="plot buy" data-act="buyplot"><span class="pl-icon">➕</span><span>New patch</span><small data-afford="${e}">🪙${fmt(e)}</small></button>` : ""}</div>\n    <div class="panel"><h3>Seeds</h3><p class="muted">Buy seeds in the Shop, find them in bird's nests, or loot them from monsters. Crops grow in real time — even when the app is closed.</p></div>\n    <div class="list">${a}</div>`
  );
}
function openSeedPicker(t) {
  const e = CROPS.filter((t) => have(t.id + "_seed") && LV.farming >= t.lvl);
  if (!e.length)
    return openModal(
      '<h2>No seeds</h2><p>You have no seeds you can plant. Buy some in the Shop.</p><button class="btn big" data-act="gotoshop-seeds">Open seed shop</button>',
    );
  openModal(
    `<h2>Plant a seed</h2><div class="list">${e.map((e) => `<button class="act-row" data-act="plant" data-i="${t}" data-id="${e.id}">\n    <span class="ar-icon">${itemIcon(e.id + "_seed")}</span><span class="ar-main"><b>${e.name}</b><small>${fmtTime(growTime(e))} · have ${fmt(have(e.id + "_seed"))}</small></span><span class="ar-have">${itemIcon(e.id)}</span></button>`).join("")}</div>\n    <p class="muted">Tip: “Replant empty” reuses the last seed you planted.</p>`,
  );
}
function taskBar() {
  const t = S.bosshunter;
  if (!t.mon || t.left <= 0)
    return '<div class="panel task">💀 <span>No Slayer task.</span> <button class="btn small" data-act="area" data-id="bosshunter">Get a task</button></div>';
  const e = MONSTER_BY_ID[t.mon],
    a = S.combat.mon === e.id && S.combat.fighting;
  return `<div class="panel task on">💀 <span>Task: <b>${e.name}</b> · <b class="y" data-live="taskleft">${t.left}</b> / ${t.total} left</span>\n    ${a ? '<span class="pill">On task</span>' : '<button class="btn small" data-act="fighttask">Fight task</button>'}</div>`;
}
function viewCombat() {
  const t = S.combat,
    e = curMon(),
    a = UI.area || e.area,
    s = FOODS.filter((t) => have(t)),
    o = prayerBoost(),
    i = reduction(),
    l = MONSTERS.filter((t) => t.area === a)
      .map((e) => {
        const a = e.lvl - combatLevel(),
          s = a > 10 ? "red" : a > 0 ? "orange" : a > -10 ? "yellow" : "green",
          n = canFight(e),
          o = monReqs(e),
          i = onTask(e);
        return `<button class="act-row ${e.id === t.mon ? "on" : ""} ${n ? "locked" : ""}" data-act="mon" data-id="${e.id}">\n      <span class="ar-icon emo-big" style="${monFilter(e)}">${e.icon}</span>\n      <span class="ar-main"><b>${e.name}${e.boss ? " 👑" : ""}${i ? ' <span class="pill">TASK</span>' : ""}</b><small><span class="cb-${s}">level-${e.lvl}</span> · ${hpD(e.hp)} HP · max hit ${hpD(enemyMaxHit(e))}</small>\n        ${o.length ? `<small class="reqs ${n ? "bad" : ""}">${n ? "🔒 " : ""}${o.join(" · ")}</small>` : ""}</span>\n      <span class="ar-have small">${e.drops
          .filter((t) => t[1] <= 0.02 && !t[0].startsWith("pet"))
          .slice(-3)
          .map((t) => itemIcon(t[0]))
          .join("")}</span></button>`;
      })
      .join("");
  let r = "";
  if ("bosshunter" === a) {
    const t = S.bosshunter;
    r = `<div class="panel"><h3>Slayer masters <small class="muted">· ${fmt(t.points)} points · streak ${t.streak}</small></h3>\n      <div class="masters">${SLAYER_MASTERS.map(
      (e) => {
        const a = combatLevel() < e.cb || LV.bosshunter < e.sl;
        return `<button class="master ${a ? "locked" : ""} ${t.master === e.id ? "on" : ""}" data-act="master" data-id="${e.id}"><span>${e.icon}</span><b>${e.name}</b><small>${a ? `🔒 Combat ${e.cb}${e.sl > 1 ? " · Slayer " + e.sl : ""}` : `${e.pts} pts / task`}</small></button>`;
      },
    ).join(
      "",
    )}</div>\n      <p class="muted small">Tap a master for a task. Only task kills give Slayer XP (XP = the monster's HP). Every 10th task gives 5× points.</p>\n      <button class="btn big" data-act="slshop">💀 Slayer shop</button></div>`;
  } else
    "gwd" === a &&
      (r = `<div class="panel"><h3>God Wars kill count</h3><div class="kc-grid">${Object.entries(GODS)
        .map(
          ([t, e]) =>
            `<div class="kc"><span class="dot" style="background:${GOD_TINT[t]}"></span>${e}<b data-live="kc-${t}">${fmt(S.kc[t] || 0)}</b><small>/ ${GWD_KC}</small></div>`,
        )
        .join(
          "",
        )}</div>\n      <p class="muted small">Kill a god's followers to build kill count. Entering a general's chamber costs ${GWD_KC} KC; you stay inside until you retreat or die. Nex needs a Frozen key, made from the four key pieces the generals drop.</p></div>`);
  const c = M.spec,
    d = (t.fighting && t.sup ? "Superior " : "") + e.name;
  return (
    taskBar() +
    `<div class="arena panel ${t.fighting && t.sup ? "superior" : ""}">\n      <div class="fighter" id="php"><div class="f-name">You <small>(level-${combatLevel()})</small></div>\n        <div class="hpbar"><i data-live="php"></i><span data-live="phptext"></span></div><div class="splats" id="psplat"></div>\n        <div class="f-stats">Max hit <b>${hpD(maxHit(!1, e))}</b> · Accuracy <b>${Math.round(100 * hitChance(e))}%</b> · Dodge <b>${Math.round(100 * (1 - enemyHitChance(e)))}%</b>${i ? ` · 🙏 −${Math.round(100 * i)}% dmg` : ""}</div>\n        ${c ? `<div class="spec-row"><div class="specbar"><i data-live="spec"></i><span data-live="spectext"></span></div><button class="btn small" data-act="spec" data-live="specbtn">${c.name} (${c.cost}%)</button></div>` : ""}</div>\n      <div class="mstage ${t.fighting && t.mhp <= 0 ? "dead" : ""}" id="mstage" data-tap="combat">\n        <div class="mon" style="${monFilter(e)}">${e.icon}</div><div class="splats" id="msplat"></div>\n        <div class="f-name">${d} <small>(level-${e.lvl})</small></div>\n        <div class="hpbar enemy"><i data-live="mhp"></i><span data-live="mhptext"></span></div>\n        <div class="muted small">${t.fighting ? `Tap to strike! Auto-attack every ${fmtD(M.aspd * M.wspd)}s` : "Tap to attack"}${e.dragon && !M.dragonward ? ' · <span class="cb-red">no anti-dragon shield: dragonfire ×3!</span>' : ""}</div>\n      </div>\n      <div class="fight-btns"><button class="btn big ${t.fighting ? "danger" : ""}" data-act="fight">${t.fighting ? "Retreat" : "Fight!"}</button></div>\n    </div>\n    <div class="tabs">${AREAS.map(([t, e]) => `<button class="tab ${a === t ? "on" : ""}" data-act="area" data-id="${t}">${e}</button>`).join("")}</div>\n    ${r}\n    <div class="list">${l}</div>\n    <div class="panel"><h3>Combat style</h3><div class="chips">${[
      ["attack", "Accurate", "⚔️"],
      ["strength", "Aggressive", "💪"],
      ["defence", "Defensive", "🛡️"],
    ]
      .map(([e, a, s]) => `<button class="chip ${t.style === e ? "on" : ""}" data-act="style" data-id="${e}">${s} ${a}</button>`)
      .join(
        "",
      )}</div>\n      <p class="small">🙏 Prayer: <b>${o.n}</b>${o.a > 1 ? ` (+${Math.round(100 * (o.a - 1))}% atk, +${Math.round(100 * (o.s - 1))}% str, +${Math.round(100 * (o.d - 1))}% def)` : ""}${LV.prayer >= 43 ? " · Protect from Melee" : ' · <span class="muted">Protect from Melee at 43</span>'}</p>\n      <h3>Auto-eat food <small class="muted">(eats below 50% HP)</small></h3>\n      <div class="chips">${s.length ? s.map((e) => `<button class="chip ${t.food === e ? "on" : ""}" data-act="food" data-id="${e}">${itemIcon(e)} ${ITEMS[e].name} <small>+${hpD(ITEMS[e].heal)} · <span data-count="${e}">${fmt(have(e))}</span></small></button>`).join("") : '<span class="muted">No food! Cook fish or buy some in the Shop.</span>'}</div>\n      <div class="gear-sum">Gear: ⚔️ +${M.gear.atk} · 💪 +${M.gear.str} · 🛡️ +${M.gear.def} <button class="btn small" data-nav="bank">Equipment</button></div></div>\n    <div class="panel"><h3>Loot</h3><div id="lootlog" class="lootlog"></div></div>`
  );
}
function openSlayerShop() {
  const t = S.bosshunter;
  openModal(
    `<h2>💀 Slayer shop</h2><p>You have <b class="y">${fmt(t.points)}</b> Slayer points.</p>\n    <div class="list">${SLAYER_SHOP.map(
      (e) => {
        const a = e.unlock && t.unlocks[e.id];
        return `<div class="upg"><div class="upg-icon">${e.item ? itemIcon(e.id) : e.icon}</div><div class="upg-main"><b>${e.name}</b><small>${e.desc}</small><small class="cost">${a ? "✔ Unlocked" : e.pts + " points"}</small></div>\n        ${a ? "" : `<button class="btn ${t.points < e.pts ? "poor" : ""}" data-act="slbuy" data-id="${e.id}">Buy</button>`}</div>`;
      },
    ).join(
      "",
    )}</div>\n    <h3>Slayer equipment</h3><div class="list">${SLAYER_GEAR_SHOP.map(([t, e]) => `<div class="upg"><div class="upg-icon">${itemIcon(t)}</div><div class="upg-main"><b>${ITEMS[t].name}</b><small>Own ${fmt(have(t))}</small></div>\n      <button class="btn ${S.coins < e ? "poor" : ""}" data-act="slgear" data-id="${t}">🪙${fmt(e)}</button></div>`).join("")}</div>`,
  );
}
function monFilter(t) {
  const e = [];
  return (
    t.hue && e.push(`hue-rotate(${t.hue}deg)`),
    t.bright && e.push(`brightness(${t.bright})`),
    e.length ? `filter:${e.join(" ")}` : ""
  );
}
// v14.69: health, damage and heals show ×10 (display only; the maths is unchanged)
function hpD(x) {
  return fmt(Math.round(10 * (+x || 0)));
}
function splat(t, e) {
  const a = $("m" === t ? "#msplat" : "#psplat");
  if (!a) return;
  const s = document.createElement("div");
  ((s.className = "splat " + (e > 0 ? "hit" : "miss")),
    (s.textContent = e > 0 ? hpD(e) : e),
    (s.style.left = 35 + 30 * rnd() + "%"),
    (s.style.top = 20 + 40 * rnd() + "%"),
    a.appendChild(s),
    setTimeout(() => s.remove(), 900));
}
const BANK_FILTERS = [
  ["all", "All"],
  ["ore", "Ores & bars"],
  ["gear", "Gear & tools"],
  ["food", "Food & fish"],
  ["farm", "Farming"],
  ["other", "Other"],
];
function bankCat(t) {
  return ["ore", "bar"].includes(t.cat)
    ? "ore"
    : ["gear", "tool"].includes(t.cat)
      ? "gear"
      : ["food", "fish"].includes(t.cat)
        ? "food"
        : "farm" === t.cat || "log" === t.cat
          ? "log" === t.cat
            ? "other"
            : "farm"
          : "other";
}
const ITEM_ORDER = Object.fromEntries(Object.keys(ITEMS).map((t, e) => [t, e]));
function viewBank() {
  const e = [
      ["head", "⛑️"],
      ["cape", "🧣"],
      ["neck", "📿"],
      ["ring", "💍"],
      ["hands", "🧤"],
      ["weapon", "🗡️"],
      ["body", "🦺"],
      ["shield", "🛡️"],
      ["legs", "👖"],
      ["feet", "👢"],
      ["pickaxe", "⛏️"],
      ["hatchet", "🪓"],
      ["rod", "🎣"],
      ["mattock", "⛏"],
    ]
      .map(([t, e]) => {
        const a = S.equip[t];
        return `<button class="eq-slot ${a ? "" : "empty"}" data-act="${a ? "item-eq" : ""}" data-slot="${t}">${a ? itemIcon(a) : `<span class="emo ph">${e}</span>`}<small>${t}</small></button>`;
      })
      .join(""),
    a = Object.keys(S.bank)
      .filter((t) => "all" === UI.bankFilter || bankCat(ITEMS[t]) === UI.bankFilter)
      .sort((t, e) => ITEM_ORDER[t] - ITEM_ORDER[e]),
    s = Object.entries(S.bank).reduce((t, [e, a]) => t + sellPrice(e) * a, 0);
  return `<div class="panel"><h3>Worn equipment</h3><div class="eq-grid">${e}</div>\n      <div class="gear-sum">⚔️ Attack +${M.gear.atk} · 💪 Strength +${M.gear.str} · 🛡️ Defence +${M.gear.def}</div></div>\n    <div class="chips">${BANK_FILTERS.map(([t, e]) => `<button class="chip ${UI.bankFilter === t ? "on" : ""}" data-act="bankfilter" data-id="${t}">${e}</button>`).join("")}</div>\n    <div class="bank-grid">${a.map((t) => `<button class="tile ${ITEMS[t].rare ? "rare" : ""}" data-act="item" data-id="${t}">${itemIcon(t)}<span class="qty" data-count="${t}" data-qty>${qtyText(have(t))}</span></button>`).join("") || '<p class="muted pad">Nothing here yet. Go gather something!</p>'}</div>\n    ${combinePanel()}\n    <div class="panel muted small">Bank value: 🪙${fmt(s)} · ${Object.keys(S.bank).length} item types</div>`;
}
function recipeRow(t, e) {
  const a = Object.entries(t.inp).every(([t, e]) => have(t) >= e);
  return `<div class="recipe">${Object.keys(t.inp)
    .map((t) => `<span class="rc-in ${have(t) ? "got" : ""}" title="${esc(ITEMS[t]?.name || t)}">${itemIcon(t)}</span>`)
    .join(
      "<b>+</b>",
    )}<b>→</b>\n    <span class="rc-out">${itemIcon(t.out)}</span><span class="rc-name">${ITEMS[t.out]?.name || t.out}</span><button class="btn small ${a ? "" : "disabled"}" data-act="combine" data-i="${e}">Make</button></div>`;
}
function combinePanel() {
  const t = RECIPES.map((t, e) => [t, e]).filter(([t]) => Object.keys(t.inp).some((t) => have(t)));
  return t.length
    ? `<div class="panel"><h3>🔧 Combine items</h3><p class="muted small">Parts must be in your bank (not worn).</p>${t.map(([t, e]) => recipeRow(t, e)).join("")}</div>`
    : "";
}
function makeRecipe(t) {
  const e = RECIPES[t];
  if (!Object.entries(e.inp).every(([t, e]) => have(t) >= e))
    return toast("You are missing some parts (unequip them first if you are wearing them).", "warn");
  for (const [t, a] of Object.entries(e.inp)) remove(t, a);
  (add(e.out, 1), toast(`${itemIcon(e.out)}<span>You combine the parts into <b>${ITEMS[e.out].name}</b>!</span>`, "rare", 4500), burst());
}
function qtyText(t) {
  return t >= 1e7 ? Math.floor(t / 1e6) + "M" : t >= 1e5 ? Math.floor(t / 1e3) + "K" : String(t);
}
function stkTxt(n) {
  if ((n = Math.floor(n || 0)) < 1e3) return String(Math.max(0, n));
  const U = [
    [1e15, "Q"],
    [1e12, "T"],
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "k"],
  ];
  for (const [u, l] of U)
    if (n >= u) {
      const v = n / u;
      return (v < 100 ? Math.floor(10 * v) / 10 : Math.floor(v)) + l;
    }
}
function stk(h, n) {
  return (h = Math.floor(h || 0)) >= n
    ? `<span class="stk ${qtyClass(h)}" title="${h.toLocaleString("en-US")} in stock">${stkTxt(h)}</span>`
    : stkTxt(h);
}
function qtyClass(t) {
  return t >= 1e7 ? "q-m" : t >= 1e5 ? "q-k" : "";
}
function itemDesc(t) {
  const e = [];
  if (
    (t.slot && (t.atk || t.str || t.def) && e.push(`⚔️ +${t.atk || 0} · 💪 +${t.str || 0} · 🛡️ +${t.def || 0}`),
    "weapon" === t.slot && e.push(`Attack speed ×${t.spd || 1}${t.twoHanded ? " · two-handed" : ""}`),
    t.spec)
  ) {
    const a = SPECS[t.spec];
    e.push(`⚡ Special: <b>${a.name}</b> (${a.cost}% energy)`);
  }
  return (
    t.leaf && e.push("🍃 Can damage Turoth and Kurask"),
    t.spear && e.push("Full damage against the Corporeal Beast"),
    t.dragonward && e.push("🔥 Protects against dragonfire"),
    t.mirror && e.push("🪞 Lets you fight Cockatrice and Basilisks"),
    t.reduce && e.push(`Reduces damage taken by ${100 * t.reduce}%`),
    t.luck && e.push(`Rare drops ×${t.luck}`),
    t.gemx && e.push(`Gems found while mining ×${t.gemx}`),
    t.slayerHelm && e.push("+16.7% accuracy & damage on Slayer task · works as earmuffs, nose peg & facemask"),
    t.perk &&
      e.push(
        "max" === t.perk
          ? "Grants every skillcape perk"
          : `Perk: ${SKILLS[t.perk].name} ${["attack", "strength", "defence"].includes(t.perk) ? "+5%" : "health" === t.perk ? "regen ×2" : "prayer" === t.perk ? "−10% damage taken" : "bosshunter" === t.perk ? "+10% Slayer points" : "farming" === t.perk ? "+25% crop yield" : "+25% speed"}`,
      ),
    t.bonus && e.push(t.bonus.desc),
    t.mult && e.push(`Tool power ×${t.mult}`),
    t.req && e.push(`Requires ${reqText(t.req)}`),
    t.heal && e.push(`Heals ${hpD(t.heal)}`),
    "arch" === t.cat &&
      "artifact" === t.kind &&
      e.push("Donate at the Museum (Archaeology) for a permanent bonus, or sell to a collector."),
    t.open && e.push("Can be opened."),
    e.join("<br>")
  );
}
function openItemModal(t, e) {
  const a = ITEMS[t],
    s = have(t),
    n = sellPrice(t),
    o = [];
  e
    ? o.push(`<button class="btn big" data-act="unequip" data-slot="${e}">Remove</button>`)
    : (a.slot && o.push(`<button class="btn big" data-act="equip" data-id="${t}">${"tool" === a.cat ? "Wield tool" : "Wear"}</button>`),
      a.heal && o.push(`<button class="btn" data-act="eat" data-id="${t}">Eat</button>`),
      a.open &&
        o.push(
          `<button class="btn big" data-act="open" data-id="${t}" data-q="1">Open</button><button class="btn" data-act="open" data-id="${t}" data-q="${s}">Open all</button>`,
        ),
      o.push(`<button class="btn" data-act="sell" data-id="${t}" data-q="1">Sell 1<small>🪙${fmt(n)}</small></button>`),
      s >= 10 && o.push(`<button class="btn" data-act="sell" data-id="${t}" data-q="10">Sell 10<small>🪙${fmt(10 * n)}</small></button>`),
      s > 1 && o.push(`<button class="btn" data-act="sell" data-id="${t}" data-q="${s - 1}">All but 1</button>`),
      o.push(`<button class="btn danger" data-act="sell" data-id="${t}" data-q="${s}">Sell all<small>🪙${fmt(n * s)}</small></button>`));
  const i = RECIPES.map((t, e) => [t, e]).filter(([e]) => e.inp[t] || e.out === t);
  openModal(
    `<div class="item-modal"><div class="im-icon">${itemIcon(t)}</div><h2>${a.name}</h2>\n    <p class="muted">${e ? "Equipped" : `You have ${fmt(s)}`} · worth 🪙${fmt(n)} each</p><p class="small">${itemDesc(a)}</p>\n    <div class="im-btns">${o.join("")}</div>${i.length ? `<h3>Combinations</h3>${i.map(([t, e]) => recipeRow(t, e)).join("")}` : ""}</div>`,
  );
}
const SHOP_CATS = [
  ["tools", "⛏️ Tools"],
  ["gear", "🛡️ Gear"],
  ["food", "🍖 Food"],
  ["seeds", "🌱 Seeds"],
  ["capes", "🧣 Capes"],
];
function viewShop() {
  const e = SHOP[UI.shopCat]
    .map(({ id: t, price: e }) => {
      const a = ITEMS[t],
        s = "food" === UI.shopCat || "seeds" === UI.shopCat;
      if ("capes" === UI.shopCat) {
        const s = reqOk(a.req);
        return `<div class="act-row static ${s ? "" : "locked"}"><span class="ar-icon">${itemIcon(t)}</span><span class="ar-main"><b>${a.name}</b><small>${s ? "" : "🔒 "}${"max" === a.perk ? "Every skill at 99" : SKILLS[a.perk].name + " 99"} · ${itemDesc(
          a,
        )
          .split("<br>")
          .filter((t) => t.startsWith("Perk") || t.startsWith("Grants"))
          .join(
            "",
          )}</small></span>\n        <span class="shop-btns"><button class="btn ${s ? "" : "disabled"}" data-act="buy" data-id="${t}" data-q="1" data-afford="${e}">🪙${fmt(e)}</button></span></div>`;
      }
      const n = CROP_BY_ID[t.replace("_seed", "")],
        o = a.req ? `Req ${reqText(a.req)}` : n ? `Farming ${n.lvl}` : a.heal ? `Heals ${hpD(a.heal)}` : "",
        i = a.slot ? (a.mult ? ` · ×${a.mult}` : ` · ⚔️${a.atk} 💪${a.str} 🛡️${a.def}`) : "";
      return `<div class="act-row static"><span class="ar-icon">${itemIcon(t)}</span>\n      <span class="ar-main"><b>${a.name}</b><small>${o}${i} · own <span data-count="${t}">${fmt(have(t))}</span></small></span>\n      <span class="shop-btns"><button class="btn" data-act="buy" data-id="${t}" data-q="1" data-afford="${e}">🪙${fmt(e)}</button>\n      ${s ? `<button class="btn" data-act="buy" data-id="${t}" data-q="10" data-afford="${10 * e}">×10</button>` : ""}</span></div>`;
    })
    .join("");
  return `<div class="panel shop-head"><h2>🏪 General Store</h2><p class="muted">“Welcome! Buy something or sell your goods from your bank.”</p></div>\n    <div class="tabs">${SHOP_CATS.map(([t, e]) => `<button class="tab ${UI.shopCat === t ? "on" : ""}" data-act="shopcat" data-id="${t}">${e}</button>`).join("")}</div>\n    <div class="list">${e}</div>\n    <div class="panel"><h3>Quick sell</h3><p class="muted">Sell all of a category in one tap (keeps gear, tools, seeds, artifacts &amp; food).</p>\n      <div class="chips"><button class="chip" data-act="quicksell" data-id="ore">Ores & bars</button><button class="chip" data-act="quicksell" data-id="log">Logs</button>\n      <button class="chip" data-act="quicksell" data-id="drop">Bones & hides</button><button class="chip" data-act="quicksell" data-id="gem">Gems</button><button class="chip" data-act="quicksell" data-id="smith">Smithed gear (not worn)</button><button class="chip" data-act="quicksell" data-id="junk">Burnt food & ashes</button></div></div>`;
}
function buy(t, e, a) {
  const s = a * e;
  return S.coins < s
    ? toast("You don't have enough coins.", "warn")
    : ITEMS[t].perk && !reqOk(ITEMS[t].req)
      ? toast(
          `Only those with ${reqText(ITEMS[t].req).split(",").length > 2 ? "every skill at 99" : reqText(ITEMS[t].req)} may buy this cape.`,
          "warn",
        )
      : ((S.coins -= s), add(t, e), void toast(`${itemIcon(t)}<span>Bought ${e} × ${ITEMS[t].name}</span>`));
}
function quickSell(t) {
  let e = 0,
    a = 0;
  for (const s of Object.keys(S.bank)) {
    const n = ITEMS[s];
    let o = !1;
    if (
      ("ore" === t
        ? (o = "ore" === n.cat || "bar" === n.cat)
        : "log" === t
          ? (o = "log" === n.cat)
          : "drop" === t
            ? (o = "drop" === n.cat)
            : "gem" === t
              ? (o = "gem" === n.cat)
              : "smith" === t
                ? (o = ("gear" === n.cat || "tool" === n.cat) && n.tier && n.tier < 7)
                : "junk" === t && (o = "burnt_fish" === s || "ashes" === s),
      !o || S.locked[s])
    )
      continue;
    const i = have(s);
    ((e += saleTake(s, i, sellPrice(s))), (a += i), remove(s, i));
  }
  if (!a) return toast("Nothing to sell.", "warn");
  (gainCoins(e), toast(`Sold ${fmt(a)} items for 🪙${fmt(e)}`));
}
function viewUpgrades() {
  const t = UPGRADES.filter((t) => !has(t.id) && upgUnlocked(t)).sort((t, e) => t.cost - e.cost),
    e = UPGRADES.filter((t) => !has(t.id) && !upgUnlocked(t))
      .sort((t, e) => t.cost - e.cost)
      .slice(0, 4),
    a = UPGRADES.filter((t) => has(t.id)),
    s = ascendGain(),
    n = totalLevel() >= ascReqTotal() && s >= 1;
  return `<div class="panel"><h2>⭐ Upgrades</h2><p class="muted">Upgrades unlock as you level, hire workers and fight. Each one is permanent for this run.</p></div>\n    ${now() < S.buffs.frenzy ? '<div class="panel glow">🔥 FRENZY active! ×2.5 production</div>' : ""}\n    <div class="list">${
    t
      .map(
        (t) =>
          `<div class="upg"><div class="upg-icon">${t.icon}</div><div class="upg-main"><b>${t.name}</b><small>${t.desc}</small>\n      <small class="cost">🪙${fmt(t.cost)}${Object.entries(
            t.items || {},
          )
            .map(([t, e]) => ` + ${e}× ${ITEMS[t].name} (<span data-count="${t}">${fmt(have(t))}</span>)`)
            .join(
              "",
            )}</small></div>\n      <button class="btn" data-act="upg" data-id="${t.id}" data-afford="${t.cost}" ${t.items ? 'data-items="' + esc(JSON.stringify(t.items)) + '"' : ""}>Buy</button></div>`,
      )
      .join("") || '<p class="muted pad">No upgrades available right now — keep training!</p>'
  }</div>\n    ${e.length ? `<div class="panel"><h3>Coming up</h3>${e.map((t) => `<div class="upg locked"><div class="upg-icon">❔</div><div class="upg-main"><b>???</b><small>Unlocks at: ${upgReqText(t)}</small></div></div>`).join("")}</div>` : ""}\n    <div class="panel asc"><h3>🌀 Ascension</h3>\n      <p>Reset your levels, items, coins, workers and upgrades to earn <b>Ancient Runes</b>. Each rune permanently gives <b>+5%</b> production and <b>+2%</b> XP &amp; sell prices.</p>\n      <p class="muted">Museum collections, pets and runes are kept. Requires total level ${ascReqTotal()}.</p>\n      <p>You hold <b class="y">${S.asc.points}</b> runes · ascending now grants <b class="y">+${s}</b></p>\n      <button class="btn big ${n ? "" : "disabled"}" data-act="ascend">${n ? "Ascend…" : `Total level ${totalLevel()}/${ascReqTotal()}`}</button></div>\n    ${a.length ? `<details class="panel"><summary>Owned upgrades (${a.length})</summary>${a.map((t) => `<div class="owned">${t.icon} <b>${t.name}</b> <small class="muted">${t.desc}</small></div>`).join("")}</details>` : ""}`;
}
let deferredInstall = null;
function viewMenu() {
  const t = S.stats,
    e = S.lifetime,
    a = /iphone|ipad|ipod/i.test(navigator.userAgent);
  return `<div class="panel"><h2>☰ More</h2></div>\n    ${matchMedia("(display-mode: standalone)").matches || navigator.standalone ? "" : `<div class="panel glow"><h3>📲 Install as an app</h3>${deferredInstall ? '<button class="btn big" data-act="install">Install Clickscape</button>' : a ? "<p>In Safari tap the <b>Share</b> button, then <b>Add to Home Screen</b>.</p>" : "<p>Open your browser menu (⋮) and choose <b>Install app</b> or <b>Add to Home screen</b>.</p>"}\n      <p class="muted small">Once installed it runs full-screen and works offline.</p></div>`}\n    <div class="panel"><h3>🐾 Pets</h3><div class="pet-grid">${Object.entries(
    PETS,
  )
    .map(
      ([t, e]) =>
        `<div class="pet ${S.pets[t] ? "got" : ""}"><span>${S.pets[t] ? e.icon : "❔"}</span><small>${S.pets[t] ? e.name : "???"}</small><small class="muted">${e.desc}</small></div>`,
    )
    .join(
      "",
    )}</div></div>\n    <div class="panel"><h3>📊 Stats</h3><div class="stats">\n      <div>Taps (run / all)</div><b>${fmt(t.taps)} / ${fmt(e.taps)}</b>\n      <div>Kills (run / all)</div><b>${fmt(t.kills)} / ${fmt(e.kills)}</b>\n      <div>Coins earned (run)</div><b>🪙${fmt(t.earned)}</b>\n      <div>Total XP (run / all)</div><b>${fmt(t.xpRun)} / ${fmt(e.xp)}</b>\n      <div>Rare finds</div><b>${fmt(t.rares)}</b>\n      <div>Random events</div><b>${fmt(t.events)}</b>\n      <div>Ascensions</div><b>${S.asc.count}</b>\n      <div>Workers</div><b>${Object.values(S.workers).reduce((t, e) => t + e, 0)}</b></div></div>\n    <div class="panel"><h3>💾 Save</h3><p class="muted small">Your game autosaves on this device. Export a backup code to move it to another phone.</p>\n      <div class="chips"><button class="chip" data-act="export">Export save</button><button class="chip" data-act="import">Import save</button><button class="chip" data-act="savenow">Save now</button></div>\n      <label class="toggle"><input type="checkbox" data-act="vibrate" ${S.settings.vibrate ? "checked" : ""}> Vibrate on rare drops</label>\n      <button class="btn danger" data-act="wipe">Delete save &amp; restart</button></div>\n    <div class="panel muted small"><h3>How to play</h3>\n      <p>⛏️ <b>Tap</b> a skill's stage to gather or craft. Mine ore → smelt bars at the <b>Furnace</b> → smith gear at the <b>Anvil</b>.</p>\n      <p>👷 <b>Hire workers</b> — they produce automatically, even while the app is closed (8h cap, upgradable).</p>\n      <p>⭐ Buy <b>Upgrades</b> to multiply everything. Catch the wandering 🧞 <b>random events</b> for frenzies, lamps and loot.</p>\n      <p>⚔️ Fight monsters for XP, coins and rare drops. Bring cooked food — you auto-eat below 50% HP.</p>\n      <p>🏺 Dig up artifact sets and donate them to the Museum for permanent bonuses. Then <b>Ascend</b> for Ancient Runes.</p>\n      <p>💀 Get <b>Slayer tasks</b> from masters. Higher Slayer levels unlock tougher monsters, some needing special kit (earmuffs, mirror shield, leaf-bladed weapons, rock hammer).</p>\n      <p>⚔️ In the <b>God Wars Dungeon</b>, kill followers for kill count, then face the generals for Bandos, Armadyl and godsword pieces. Combine parts in your bank.</p>\n      <p>🙏 Offer bones at the altar. Prayer boosts your combat and, from level 43, protects you from melee.</p>\n      <p>A fan-made idle game inspired by classic MMO skilling. Not affiliated with any game company.</p></div>`;
}
function openModal(t) {
  const e = $("#modal");
  ((e.innerHTML = `<div class="modal-card panel"><button class="x" data-act="close">✕</button>${t}</div>`),
    (e.hidden = !1),
    (UI.modal = !0));
}
function closeModal() {
  const t = $("#modal");
  ((t.hidden = !0), (t.innerHTML = ""), (UI.modal = !1), (UI.force = !0));
}
function levelUpToast(t, e) {
  (toast(
    `<span class="lu-icon">${SKILLS[t].icon}</span><span><b>Congratulations!</b> You've just advanced a ${SKILLS[t].name} level. You are now level <b>${e}</b>.${99 === e ? " 🏆 MAX LEVEL! 🏆" : ""}</span>`,
    "lvlup",
    3200,
  ),
    burst(),
    buzz(25),
    SFX.play("level"),
    (UI.force = !0));
}
function burst() {
  const t = $("#floaters");
  for (let e = 0; e < 14; e++) {
    const a = document.createElement("div");
    ((a.className = "firework"),
      (a.style.left = window.innerWidth / 2 + "px"),
      (a.style.top = "120px"),
      a.style.setProperty("--dx", 240 * rnd() - 120 + "px"),
      a.style.setProperty("--dy", 160 * rnd() - 40 + "px"),
      (a.style.background = ["#ff981f", "#ffff00", "#00ff80", "#ff4040"][e % 4]),
      t.appendChild(a),
      setTimeout(() => a.remove(), 900));
  }
}
function floater(t, e, a, s) {
  const n = $("#floaters");
  if (n.children.length > 30) return;
  const o = document.createElement("div");
  ((o.className = "floater " + (s || "")),
    (o.textContent = a),
    (o.style.left = t + (30 * rnd() - 15) + "px"),
    (o.style.top = e - 10 + "px"),
    n.appendChild(o),
    setTimeout(() => o.remove(), 900));
}
function floaterOn(t, e, a) {
  const s = $(t);
  if (!s) return;
  const n = s.getBoundingClientRect();
  floater(n.left + n.width / 2, n.top + 20, e, a);
}
function buzz(t) {
  if (S.settings.vibrate && navigator.vibrate)
    try {
      navigator.vibrate(t);
    } catch (t) {}
}
const VIEWS = {
  skills: viewSkills,
  skill: viewSkill,
  combat: viewCombat,
  bank: viewBank,
  shop: viewShop,
  upgrades: viewUpgrades,
  menu: viewMenu,
};
function viewSig() {
  const t = SKILL_ORDER.map((t) => LV[t]).join(",");
  switch (UI.view) {
    case "skills":
      return t + JSON.stringify(S.workers) + JSON.stringify(S.target) + S.plots.filter(plotReady).length;
    case "skill":
      return (
        t +
        UI.skill +
        JSON.stringify(UI.station) +
        JSON.stringify(S.target) +
        JSON.stringify(S.workers) +
        JSON.stringify(S.equip) +
        UI.anvilMetal +
        JSON.stringify(S.museum) +
        ("archaeology" === UI.skill ? DIGSITES.map((t) => t.arts.map((t) => (have(t[0]) > 0 ? 1 : 0)).join("")).join("") : "") +
        ("farming" === UI.skill ? S.plots.map((t) => (t ? t.c + plotReady(t) : "-")).join() + S.useAshes + has("gardener") : "")
      );
    case "combat": {
      const e = S.combat,
        a = S.bosshunter;
      return (
        t +
        e.mon +
        e.fighting +
        e.style +
        e.food +
        JSON.stringify(S.equip) +
        FOODS.filter((t) => have(t)).join() +
        M.aspd +
        UI.area +
        e.sup +
        a.mon +
        a.master +
        a.points +
        JSON.stringify(a.unlocks) +
        MONSTERS.filter((t) => t.area === (UI.area || curMon().area))
          .map((t) => (canFight(t) ? 0 : 1))
          .join("")
      );
    }
    case "bank":
      return Object.keys(S.bank).join() + JSON.stringify(S.equip) + UI.bankFilter;
    case "shop":
      return UI.shopCat;
    case "upgrades":
      return (
        UPGRADES.filter((t) => !has(t.id) && upgUnlocked(t))
          .map((t) => t.id)
          .join() +
        Object.keys(S.upgrades).length +
        S.asc.points +
        totalLevel() +
        (now() < S.buffs.frenzy)
      );
    case "menu":
      return JSON.stringify(S.pets) + !!deferredInstall;
  }
  return "";
}
let LIVE = [];
function render() {
  const t = viewSig();
  if (!UI.force && t === UI.sig) return;
  ((UI.force = !1), (UI.sig = t));
  const e = $("#view"),
    a = window.scrollY,
    s = document.activeElement,
    n = s && s.id && e.contains(s) ? s.id : null,
    o = n ? [s.selectionStart, s.selectionEnd] : null;
  if (((e.innerHTML = VIEWS[UI.view]()), window.scrollTo(0, a), n)) {
    const t = document.getElementById(n);
    if (t) {
      t.focus();
      try {
        t.setSelectionRange(o[0], o[1]);
      } catch (t) {}
    }
  }
  ($$("#nav button").forEach((t) =>
    t.classList.toggle("on", t.dataset.nav === UI.view || ("skill" === UI.view && "skills" === t.dataset.nav)),
  ),
    (LIVE = {
      prog: $$("[data-prog]", e),
      count: $$("[data-count]", e),
      xp: $$("[data-xp]", e),
      xpt: $$("[data-xptext]", e),
      tp: $$("[data-tappower]", e),
      rate: $$("[data-rate]", e),
      ipm: $$("[data-ipm]", e),
      hire: $$("[data-hire]", e),
      afford: $$("[data-afford]", e),
      status: $$("[data-status]", e),
      plot: $$("[data-plot]", e),
      plott: $$("[data-plottime]", e),
      live: $$("[data-live]", e),
    }),
    postRender(),
    liveUpdate());
}
const setT = (t, e) => {
  t._v !== e && ((t._v = e), (t.textContent = e));
};
function liveUpdate() {
  setT($("#coins"), fmt(S.coins));
  const t = now() < S.buffs.frenzy,
    e = $("#buffs"),
    a = t ? `<span class="buff">🔥×2.5 ${Math.ceil((S.buffs.frenzy - now()) / 1e3)}s</span>` : "";
  e._h !== a && ((e._h = a), (e.innerHTML = a));
  const s = LIVE;
  if (
    s.prog &&
    (s.prog.forEach((t) => {
      const e = t.dataset.prog,
        a = ACTIONS[S.target[e]];
      t.style.width = clamp(((S.prog[e] || 0) / a.hp) * 100, 0, 100) + "%";
    }),
    s.count.forEach((t) => {
      const e = have(t.dataset.count);
      if (void 0 !== t.dataset.stk) {
        setT(t, stkTxt(e));
        const c = e >= +t.dataset.stk ? "stk " + qtyClass(e) : "";
        t.className !== c && (t.className = c);
      } else if (void 0 !== t.dataset.qty) {
        setT(t, qtyText(e));
        const a = "qty " + qtyClass(e);
        t.className !== a && (t.className = a);
      } else setT(t, fmt(e));
    }),
    s.xp.forEach((t) => (t.style.width = 100 * xpProgress(t.dataset.xp)[0] + "%")),
    s.xpt.forEach((t) => setT(t, xpProgress(t.dataset.xptext)[1])),
    s.tp.forEach((t) => setT(t, fmtD(M.tap[t.dataset.tappower] * frenzy()))),
    s.rate.forEach((t) => setT(t, fmtD(M.rate[t.dataset.rate] * frenzy()))),
    s.ipm.forEach((t) => {
      const e = t.dataset.ipm,
        a = ACTIONS[S.target[e]];
      setT(t, fmtD(((M.rate[e] * frenzy()) / a.hp) * 60));
    }),
    s.hire.forEach((t) => {
      const [e, a] = t.dataset.hire.split(":"),
        s = hireCost(e, +a);
      setT(t, "🪙" + fmt(s));
      const n = S.coins < s;
      t.parentElement._p !== n && ((t.parentElement._p = n), t.parentElement.classList.toggle("poor", n));
    }),
    s.afford.forEach((t) => {
      let e = S.coins >= +t.dataset.afford;
      if (e && t.dataset.items) {
        const a = JSON.parse(t.dataset.items);
        for (const t in a) have(t) < a[t] && (e = !1);
      }
      t._p !== !e && ((t._p = !e), t.classList.toggle("poor", !e));
    }),
    s.status.forEach((t) => {
      const e = t.dataset.status,
        a = ACTIONS[S.target[e]];
      setT(t, canMakeOne(a) ? "" : "⚠ out of materials");
    }),
    s.plot.forEach((t) => {
      const e = S.plots[t.dataset.plot];
      e && (t.style.width = clamp(((now() - e.t0) / e.dur) * 100, 0, 100) + "%");
    }),
    liveExtra(s),
    s.plott.forEach((t) => {
      const e = S.plots[t.dataset.plottime];
      if (e) {
        const a = (e.t0 + e.dur - now()) / 1e3;
        setT(t, a > 0 ? fmtTime(a) : "Ready! Tap to harvest");
      }
    }),
    "combat" === UI.view)
  ) {
    const t = S.combat,
      e = MONSTER_BY_ID[t.mon];
    (s.live.forEach((a) => {
      const s = a.dataset.live;
      ("php" === s && (a.style.width = clamp((t.hp / maxHp()) * 100, 0, 100) + "%"),
        "phptext" === s && setT(a, `${hpD(Math.max(0, t.hp))} / ${hpD(maxHp())}`));
      const n = t.fighting && t.mmax ? t.mmax : e.hp;
      if (
        ("mhp" === s && (a.style.width = clamp(((t.fighting ? t.mhp : n) / n) * 100, 0, 100) + "%"),
        "mhptext" === s && setT(a, `${hpD(t.fighting ? Math.max(0, t.mhp) : n)} / ${hpD(n)}`),
        "spec" === s && (a.style.width = t.spec + "%"),
        "spectext" === s && setT(a, `Special ${Math.floor(t.spec)}%`),
        "specbtn" === s)
      ) {
        const e = !M.spec || t.spec < M.spec.cost || !t.fighting;
        a._p !== e && ((a._p = e), a.classList.toggle("poor", e));
      }
      ("taskleft" === s && setT(a, String(S.bosshunter.left)), s.startsWith("kc-") && setT(a, fmt(S.kc[s.slice(3)] || 0)));
    }),
      liveCombatExtra(s));
    const a = $("#lootlog");
    if (a) {
      const t = S.loot.map((t) => `<div>${esc(t)}</div>`).join("") || '<span class="muted">Kill something!</span>';
      a._h !== t && ((a.innerHTML = t), (a._h = t));
    }
  }
}
var HID_AT = 0;
function boot() {
  (load(),
    ($("#nav").innerHTML = NAV.map(([t, e, a]) => `<button data-nav="${t}"><span>${e}</span><small>${a}</small></button>`).join("")),
    simulateOffline(),
    render());
  let t = performance.now();
  (setInterval(() => {
    // v14.67: nothing runs while the app is hidden; on return the elapsed time is simulated (offline catch-up)
    if (document.hidden) return;
    const e = performance.now(),
      a = (e - t) / 1e3;
    if (((t = e), a > 30)) simulateOffline();
    else if (a > 2) for (let t = 0; t < a; t++) tickCore(Math.min(1, a - t));
    else tickCore(a);
    ((S.last = Date.now()),
      Date.now() >= S.nextEvent && spawnEvent(),
      document.hidden || ("function" == typeof UI_IDLE && UI_IDLE() && ++UI_IDLE_N % 10) || (UI.modal || ("function" == typeof UI_RENDER_DUE && !UI_RENDER_DUE()) || render(), liveUpdate()));
  }, 100),
    setInterval(save, 15e3),
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) return ((HID_AT = Date.now()), save());
      // v14.67: the loop pauses while hidden. Long absences go through offline catch-up; short ones are caught up by
      // in the same 0.1 s steps the live game uses, so the result is the same as if it had stayed open.
      const away = Math.max(0, (Date.now() - (HID_AT || Date.now())) / 1e3);
      HID_AT = 0;
      if (away >= 30) simulateOffline();
      else for (let i = Math.round(10 * away); i > 0; i--) tickCore(0.1);
      t = performance.now();
      S.last = Date.now();
      UI.force = !0;
    }),
    window.addEventListener("pagehide", save),
    window.addEventListener("beforeinstallprompt", (t) => {
      (t.preventDefault(), (deferredInstall = t), (UI.force = !0));
    }),
    "serviceWorker" in navigator && location.protocol.startsWith("http") && navigator.serviceWorker.register("sw.js").catch(() => {}));
}
(document.addEventListener(
  "pointerdown",
  (t) => {
    const e = t.target.closest("[data-tap]");
    if (!e || UI.modal) return;
    t.preventDefault();
    const a = e.dataset.tap;
    ("combat" === a ? tapMonster(t.clientX, t.clientY) : tapStation(a, t.clientX, t.clientY), liveUpdate());
  },
  { passive: !1 },
),
  document.addEventListener("contextmenu", (t) => {
    t.target.closest("[data-tap]") && t.preventDefault();
  }),
  document.addEventListener("click", (t) => {
    const e = t.target.closest("[data-nav]");
    if (e) return (closeModal(), go(e.dataset.nav));
    if ("modal" === t.target.id) return closeModal();
    const a = t.target.closest("[data-act]");
    if (!a) return;
    const s = a.dataset,
      n = s.id;
    switch (s.act) {
      case "close":
        closeModal();
        break;
      case "skill":
        go("skill", { skill: n });
        break;
      case "station":
        ((UI.station[UI.skill] = s.st), (UI.force = !0));
        break;
      case "metal":
        ((UI.anvilMetal = n), (UI.force = !0));
        break;
      case "target": {
        const t = ACTIONS[n];
        if (LV[STATIONS[t.st].skill] < t.lvl) {
          toast(`You need ${SKILLS[STATIONS[t.st].skill].name} level ${t.lvl} for that.`, "warn");
          break;
        }
        ((S.target[s.st] = n), (S.prog[s.st] = 0));
        break;
      }
      case "hire":
        hire(s.st, "max" === s.k ? "max" : +s.k);
        break;
      case "donate": {
        const t = SITE_BY_ID[n];
        if (S.museum[n] || !t.arts.every(([t]) => have(t))) {
          toast("You need one of each artifact from this site.", "warn");
          break;
        }
        (t.arts.forEach(([t]) => remove(t, 1)),
          (S.museum[n] = !0),
          recalc(),
          toast(`🏛️ Collection complete: <b>${t.name}</b>! ${t.buff.desc} (permanent)`, "pet", 6e3),
          burst(),
          (UI.force = !0));
        break;
      }
      case "plot": {
        const t = +s.i,
          e = S.plots[t];
        if (e)
          if (plotReady(e)) {
            const a = e.c,
              s = harvest(t);
            (toast(`${itemIcon(a)}<span>You harvest ${s} × ${CROP_BY_ID[a].name}</span>`), (UI.lastSeed = a));
          } else toast(`${CROP_BY_ID[e.c].name} is still growing.`);
        else openSeedPicker(t);
        break;
      }
      case "plant":
        plant(+s.i, n) && ((UI.lastSeed = n), closeModal());
        break;
      case "harvestall": {
        let t = 0;
        (S.plots.forEach((e, a) => {
          plotReady(e) && ((UI.lastSeed = e.c), (t += harvest(a)));
        }),
          toast(t ? `Harvested ${t} crops.` : "Nothing is ready yet."));
        break;
      }
      case "replant": {
        const t = UI.lastSeed || CROPS.filter((t) => have(t.id + "_seed") && LV.farming >= t.lvl).pop()?.id;
        if (!t) {
          toast("You have no seeds to plant.", "warn");
          break;
        }
        let e = 0;
        (S.plots.forEach((a, s) => {
          !a && plant(s, t, !0) && e++;
        }),
          toast(e ? `Planted ${e} × ${CROP_BY_ID[t].name}.` : "No empty patches or no seeds."));
        break;
      }
      case "ashes":
        S.useAshes = a.checked;
        break;
      case "vibrate":
        S.settings.vibrate = a.checked;
        break;
      case "buyplot": {
        const t = PLOT_COSTS[S.plots.length];
        if (S.coins < t) {
          toast("You don't have enough coins.", "warn");
          break;
        }
        ((S.coins -= t), S.plots.push(null), toast("🌱 You bought a new farming patch!"), (UI.force = !0));
        break;
      }
      case "gotoshop-seeds":
        (closeModal(), go("shop", { shopCat: "seeds" }));
        break;
      case "fight":
        (S.combat.fighting ? retreat() : startFight(), (UI.force = !0));
        break;
      case "mon": {
        S.combat.mon !== n && (S.combat.fighting && retreat(), (S.combat.mon = n));
        const t = canFight(MONSTER_BY_ID[n]);
        (t && toast("🔒 " + t, "warn"), (UI.force = !0));
        break;
      }
      case "area":
        ((UI.area = n), (UI.force = !0));
        break;
      case "gocombat":
        go("combat", { area: n || UI.area });
        break;
      case "master":
        assignTask(n);
        break;
      case "fighttask": {
        const t = MONSTER_BY_ID[S.bosshunter.mon];
        if (!t) break;
        (S.combat.fighting && retreat(), (S.combat.mon = t.id), (UI.area = t.area), startFight(), (UI.force = !0));
        break;
      }
      case "slshop":
        openSlayerShop();
        break;
      case "slbuy":
        (slayerBuy(n), openSlayerShop());
        break;
      case "slgear": {
        const t = SLAYER_GEAR_SHOP.find((t) => t[0] === n)[1];
        (buy(n, 1, t), openSlayerShop());
        break;
      }
      case "spec":
        doSpec() || toast(M.spec ? "Not enough special attack energy." : "Your weapon has no special attack.", "warn");
        break;
      case "combine":
        (makeRecipe(+s.i), UI.modal && closeModal());
        break;
      case "style":
        ((S.combat.style = n), recalc(), (UI.force = !0));
        break;
      case "food":
        S.combat.food = n;
        break;
      case "bankfilter":
        UI.bankFilter = n;
        break;
      case "item":
        openItemModal(n);
        break;
      case "item-eq":
        openItemModal(S.equip[s.slot], s.slot);
        break;
      case "equip":
        (equip(n), closeModal());
        break;
      case "unequip":
        (unequip(s.slot), closeModal());
        break;
      case "eat":
        (eat(n), have(n) ? openItemModal(n) : closeModal());
        break;
      case "open":
        (openItem(n, +s.q), have(n) ? openItemModal(n) : closeModal());
        break;
      case "sell":
        (sell(n, +s.q), have(n) ? openItemModal(n) : closeModal());
        break;
      case "shopcat":
        UI.shopCat = n;
        break;
      case "buy": {
        const t = SHOP[UI.shopCat].find((t) => t.id === n);
        t && buy(n, +s.q, t.price);
        break;
      }
      case "quicksell":
        quickSell(n);
        break;
      case "upg":
        buyUpgrade(n);
        break;
      case "ascend":
        if (totalLevel() < ascReqTotal() || ascendGain() < 1) {
          toast(`Reach total level ${ascReqTotal()} to ascend.`, "warn");
          break;
        }
        openModal(
          `<h2>🌀 Ascend?</h2><p>You will gain <b class="y">${ascendGain()}</b> Ancient Runes (total ${S.asc.points + ascendGain()}).</p>\n        <p>Everything except museum collections, pets and runes will be reset.</p><button class="btn big danger" data-act="ascend-yes">Yes, ascend</button><button class="btn" data-act="close">Not yet</button>`,
        );
        break;
      case "ascend-yes":
        ascend();
        break;
      case "install":
        deferredInstall && (deferredInstall.prompt(), (deferredInstall = null), (UI.force = !0));
        break;
      case "export":
        save();
        openModal(
          `<h2>Export save</h2><p class="muted">Copy this code somewhere safe.</p><textarea class="code" readonly>${btoa(unescape(encodeURIComponent(localStorage.getItem(SAVE_KEY))))}</textarea><button class="btn big" data-act="copy">Copy</button>`,
        );
        break;
      case "copy": {
        const t = $("#modal textarea");
        (t.focus(),
          t.select(),
          t.setSelectionRange(0, t.value.length),
          navigator.clipboard?.writeText(t.value).then(
            () => toast("Copied!"),
            () => document.execCommand("copy"),
          ));
        break;
      }
      case "import":
        openModal(
          '<h2>Import save</h2><textarea class="code" placeholder="Paste your save code"></textarea><button class="btn big" data-act="import-go">Load save</button>',
        );
        break;
      case "import-go":
        try {
          const t = $("#modal textarea").value.trim();
          let e;
          if (t.startsWith("{")) e = t;
          else {
            let a = t
              .replace(/[^A-Za-z0-9+/=_-]/g, "")
              .replace(/-/g, "+")
              .replace(/_/g, "/");
            for (; a.length % 4;) a += "=";
            e = decodeURIComponent(escape(atob(a)));
          }
          const a = JSON.parse(e);
          if (!a || "object" != typeof a || !a.xp) throw new Error("not a save");
          ((SAVE_LOCK = !0),
            localStorage.setItem(SAVE_KEY, e),
            toast("💾 Save imported, reloading…"),
            setTimeout(() => location.reload(), 300));
        } catch (t) {
          toast("That save code is not valid.", "warn");
        }
        break;
      case "savenow":
        (save(), toast("💾 Game saved."));
        break;
      case "wipe":
        openModal(
          '<h2>Delete everything?</h2><p>This permanently deletes your save on this device, including runes and pets.</p><button class="btn big danger" data-act="wipe-yes">Delete save</button><button class="btn" data-act="close">Cancel</button>',
        );
        break;
      case "wipe-yes":
        ((SAVE_LOCK = !0), localStorage.removeItem(SAVE_KEY), location.reload());
    }
    ["close", "skill"].includes(s.act) || (render(), liveUpdate());
  }));
//# sourceURL=game.js
