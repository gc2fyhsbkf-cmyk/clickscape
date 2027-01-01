"use strict";
const TC_STYLES = [
    ["attack", "Swordsmanship", "melee", (m) => `${m}_scimitar`, (m) => `${m}_kiteshield`, "⚔️"],
    ["ranged", "Ranged", "ranged", (m) => `rm_${m}_rbow`, (m) => `rm_${m}_armguard`, "🏹"],
    ["magic", "Spellcasting", "magic", (m) => `rm_${m}_mstaff`, (m) => `rm_${m}_tome`, "🔮"],
    ["defence", "Defence", null, null, null, "🛡️"],
  ],
  TC_ST = Object.fromEntries(TC_STYLES.map((x) => [x[0], x])),
  TC_STAGE = [0, 2, 5],
  TC_WPN = [20, 25, 30],
  TC_SET = [4, 4, 5],
  TC_RACK = 20,
  TC_DRILL = ["Recruit", "Veteran", "Champion"],
  TC_MAXL = 3 * ST_LADDER.length,
  TC_SHARE = 0.05,
  TC_SELF = 0.5,
  TC_RACK_STEP = 0.05,
  TC_ADV_T = 7200,
  TC_ADV_UP = 10,
  TC_ADV_X = 1.25,
  TC_BARREL = 0.15,
  TC_BARREL_MAX = 4,
  TC_REF = [
    [1, 25e3],
    [5, 33e3],
    [20, 79e3],
    [35, 145e3],
    [46, 15e4],
    [60, 195e3],
    [72, 25e4],
    [80, 33e4],
    [99, 375e3],
  ],
  TC = () => {
    const c = (S.camp ||= {});
    c.cr ||= {};
    for (const [sk] of TC_STYLES) c.cr[sk] ||= { y: -1, r: -1, n: 0, d: null, adv: 0 };
    ((c.barrel ??= 0),
      (c.food ??= "auto"),
      (c.debt ??= 0),
      (c.selfLeft ??= 0),
      (c.selfLen ??= 0),
      !c.self || c.selfLeft > 0 || (c.self = null));
    for (const [sk] of TC_STYLES) ((c.cr[sk].left ??= 0), (c.cr[sk].len ??= 0));
    return c;
  },
  tcCr = (sk) => TC().cr[sk],
  tcW = (id, k) => (k ? `${id}_w${k}` : id),
  tcLvlMeta = (L) => ({ m: ST_LADDER[Math.floor(L / 3)], g: L % 3, k: TC_STAGE[L % 3] }),
  tcMetalName = (m) => (ITEMS[`set_melee_${m}`]?.name || m).split(" ")[0],
  tcName = (L) => {
    if (L < 0) return "not built";
    const { m: m, k: k } = tcLvlMeta(L);
    return `${tcMetalName(m)} yard${k ? ` +${k}` : ""}`;
  },
  tcYard = (sk) => tcCr(sk)?.y ?? -1,
  tcRackL = (sk) => tcCr(sk)?.r ?? -1,
  tcReq = (id) => {
    const r = ITEMS[id]?.req || {},
      v = Object.values(r).filter((x) => "number" == typeof x);
    return v.length ? Math.max(...v) : 1;
  },
  tcStar = (m) => {
    try {
      return itemStar(ITEMS[`set_melee_${m}`]) || 0;
    } catch (e) {
      return 0;
    }
  },
  tcRef = (L) => {
    const T = TC_REF;
    if (L <= T[0][0]) return T[0][1];
    for (let i = 1; i < T.length; i++)
      if (L <= T[i][0]) {
        const [a, x] = T[i - 1],
          [b, y] = T[i];
        return x + ((y - x) * (L - a)) / (b - a);
      }
    return T[T.length - 1][1];
  };
function tcCap(L) {
  if (L < 0) return 0;
  const { m: m, k: k } = tcLvlMeta(L),
    i = ST_LADDER.indexOf(m),
    a = Math.min(99, tcReq(`set_melee_${m}`)),
    nm = ST_LADDER[i + 1];
  let b = nm && ITEMS[`set_melee_${nm}`] ? tcReq(`set_melee_${nm}`) : 99;
  return (b < 9999 || (b = 99), b <= a && (b = Math.min(99, a + 15)), Math.round(a + (b - a) * (0.5 + 0.1 * k)));
}
const tcDrillName = (L) => {
    const { m: m, g: g } = tcLvlMeta(L);
    return `${tcMetalName(m)} ${TC_DRILL[g]}`;
  },
  tcDrillOf = (sk) => {
    const c = tcCr(sk),
      Y = c.y;
    return Y < 0 ? -1 : null == c.d || c.d > Y ? Y : c.d;
  },
  tcDrillLv = (sk) => {
    const d = tcDrillOf(sk);
    if (d < 0) return 0;
    const c = tcCr(sk);
    return Math.min(99, tcCap(d) + (c.adv > 0 ? 10 : 0));
  },
  tcBeds = (sk) => 2 * (tcYard(sk) + 1) + (tcRackL(sk) + 1),
  tcStarCap = (sk) => {
    let r = 0;
    try {
      r = rankOf(sk) || 0;
    } catch (e) {}
    return 10 + 10 * r;
  },
  tcCapN = (sk) => Math.min(tcStarCap(sk), tcBeds(sk)),
  tcHireCost = (sk, n = 1) => {
    const w = STATIONS.anvil?.wbase || 10,
      c = tcCr(sk).n;
    return Math.ceil((30 * w * Math.pow(1.3, c) * (Math.pow(1.3, n) - 1)) / 0.3);
  };
function tcRate(sk, off, self) {
  const c = tcCr(sk),
    d = tcDrillOf(sk);
  if (d < 0) return 0;
  // v14.80 (Daniel): a booked session must beat training yourself. Yourself = 1 trainer, free of items; a booked session =
  // 1.5 per trainer (it costs weapons and shields and grows with the yard). A starting crew of 2 is 3x yourself.
  const n = self ? 1 : 1.5 * c.n;
  if (!n) return 0;
  const L = Math.min(LV[sk] || 1, tcDrillLv(sk)),
    s = tcStar(tcLvlMeta(d).m);
  let r = 0.05 * n * tcRef(L) * Math.pow(1.25, s) * (1 + (tperk("charter") || 0)) * (c.adv > 0 ? 1.25 : 1);
  return (off && !self && (r *= 1 + 0.05 * (tcRackL(sk) + 1)), r);
}
const tcFoodMult = () => 1 - 0.15 * Math.min(4, TC().barrel || 0);
function tcHunger(off) {
  const c = TC();
  let h = 0;
  for (const [sk] of TC_STYLES) {
    const cr = c.cr[sk];
    cr.n && cr.y >= 0 && (h += cr.n * (4 + tcDrillLv(sk) / 5) * (off ? 1 : 0.1));
  }
  return (c.self && tcYard(c.self) >= 0 && (h += 5 * (4 + tcDrillLv(c.self) / 5) * (off ? 1 : 0.5)), h * tcFoodMult());
}
const tcFoods = () =>
  Object.keys(S.bank || {})
    .filter((id) => "food" === ITEMS[id]?.cat && ITEMS[id].heal > 0 && have(id) > 0 && !S.locked?.[id])
    .sort((a, b) => ITEMS[a].heal - ITEMS[b].heal || (ITEMS[a].value || 0) - (ITEMS[b].value || 0));
function tcEat(dt, off) {
  const c = TC(),
    need = (tcHunger(off) * dt) / 3600;
  if (!(need > 0)) return !0;
  c.debt += need;
  const list = "auto" !== c.food && have(c.food) > 0 ? [c.food] : tcFoods();
  for (const id of list) {
    const h = ITEMS[id].heal;
    if (c.debt < h) break;
    const k = Math.min(have(id), Math.floor(c.debt / h));
    k > 0 && (remove(id, k), (c.debt -= k * h), (c.ate = (c.ate || 0) + k));
  }
  return c.debt > 60
    ? ((c.debt = Math.min(c.debt, 60)),
      c.hungry ||
        ((c.hungry = 1),
        OFF || toast("⛺ Your training camp has run out of food: training has stopped. Put cooked food in your bank.", "warn", 6e3)),
      !1)
    : ((c.hungry = 0), !0);
}
function tcNeeds(kind, sk, L) {
  const inp = {},
    S0 = TC_ST[sk];
  if ("b" === kind) {
    const m = ST_LADDER[L],
      s = tcStar(m),
      P = tcPlank(s, Math.min(99, tcReq(`set_melee_${m}`)));
    return (
      P && (inp[P[1]] = 40 * (L + 1)),
      (inp[`${m}_bar`] = 10 * (L + 1)),
      { s: s, inp: inp, lvl: P?.[4] || 1, ok: Object.keys(inp).every((id) => ITEMS[id]) }
    );
  }
  const { m: m, g: g, k: k } = tcLvlMeta(L),
    s = tcStar(m),
    wear = Math.min(99, tcReq(`set_melee_${m}`));
  if ("y" === kind)
    if (S0[2]) ((inp[tcW(S0[3](m), k)] = TC_WPN[g]), (inp[tcW(`set_${S0[2]}_${m}`, k)] = TC_SET[g]));
    else for (const st of ["melee", "ranged", "magic"]) inp[tcW(`set_${st}_${m}`, k)] = TC_SET[g];
  else if (S0[2]) inp[tcW(S0[4](m), k)] = 20;
  else for (const [, , st, , oh] of TC_STYLES) st && (inp[tcW(oh(m), k)] = 10);
  const P = tcPlank(s, wear),
    Q = HX_STONES.filter((q) => ITEMS[`${q[0]}_slab`] && q[2] <= s && q[3] <= Math.max(5, wear)).sort(
      (x, y) => y[2] - x[2] || y[3] - x[3],
    )[0],
    n = ("y" === kind ? 1 : 0.5) * (S0[2] ? 1 : 1.5) * (1 + 0.5 * Math.floor(L / 3));
  return (
    P && (inp[P[1]] = Math.round((30 + 10 * g) * n)),
    Q && (inp[`${Q[0]}_slab`] = Math.round((10 + 5 * g) * n)),
    { s: s, inp: inp, lvl: P?.[4] || 1, ok: Object.keys(inp).every((id) => ITEMS[id]) }
  );
}
((tickCore = ((o) =>
  function (dt) {
    o.apply(this, arguments);
    try {
      if (!(S?.camp && dt > 0)) return;
      const c = TC();
      c.self && S.combat?.fighting && ((c.self = null), (c.selfLeft = 0));
      let hp = 0;
      for (const [sk] of TC_STYLES) {
        const cr = c.cr[sk];
        cr.adv > 0 && (cr.adv = Math.max(0, cr.adv - dt));
        let x = 0;
        if (cr.left > 0 && cr.n > 0) {
          const t = Math.min(dt, cr.left);
          ((cr.left -= dt),
            (x += (tcRate(sk, OFF) / 3600) * t),
            cr.left <= 0 &&
              ((cr.left = 0),
              OFF
                ? OFFLOG.push(`⛺ Your ${TC_ST[sk][1]} crew finished its session.`)
                : toast(`⛺ Your ${TC_ST[sk][1]} crew finished its ${tcDur(cr.len)} session.`, "info", 5e3)));
        }
        if (c.self === sk && c.selfLeft > 0) {
          const t = Math.min(dt, c.selfLeft);
          ((c.selfLeft -= dt),
            (x += (tcRate(sk, OFF, !0) / 3600) * t),
            c.selfLeft <= 0 && ((c.selfLeft = 0), (c.self = null), OFF || toast(`⛺ Your ${TC_ST[sk][1]} session is over.`, "info", 5e3)));
        }
        x > 0 && (gainXP(sk, x), (hp += x / 3));
      }
      hp > 0 && gainXP("health", hp);
    } catch (e) {}
  })(tickCore)),
  (startFight = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (S.combat?.fighting && S.camp?.self) {
          const sk = S.camp.self;
          ((S.camp.self = null), toast(`⛺ You left the ${TC_ST[sk][1]} yard to fight.`, "info", 2500));
        }
      } catch (e) {}
      return r;
    })(startFight)));
const tcPlank = (s, wear) =>
    HX_PLANKS.filter((p) => ITEMS[p[1]] && p[3] <= s && p[4] <= Math.max(1, wear - 10)).sort((x, y) => y[3] - x[3] || y[4] - x[4])[0],
  TC_JOB = (k, sk, L) => ("b" === k ? `tc_b_${L}` : `tc_${k}_${sk}_${L}`);
for (const [sk, nm] of TC_STYLES)
  for (let L = 0; L < TC_MAXL; L++)
    for (const k of ["y", "r"])
      act3({
        id: TC_JOB(k, sk, L),
        st: "workbench",
        name: `⛺ ${nm} ${"y" === k ? "yard" : "off-hand stand"}: ${tcName(L)}`,
        lvl: 9999,
        xp: 1,
        hp: 1,
        inp: {},
        out: {},
        icon: "plank",
        hx: "tc",
        tcK: k,
        tcSk: sk,
        tcL: L,
        retired: !0,
        _s: 0,
        _s0: 0,
        _L: 1,
        _E: 1,
      });
for (let L = 0; L < 4; L++)
  act3({
    id: TC_JOB("b", null, L),
    st: "workbench",
    name: `⛺ Fish barrel ${L + 1}`,
    lvl: 9999,
    xp: 1,
    hp: 1,
    inp: {},
    out: {},
    icon: "plank",
    hx: "tc",
    tcK: "b",
    tcSk: null,
    tcL: L,
    retired: !0,
    _s: 0,
    _s0: 0,
    _L: 1,
    _E: 1,
  });
function tcSync() {
  if (!S) return;
  let rkC = 0;
  try {
    rkC = rankOf("construction");
  } catch (e) {}
  for (const a of STATION_ACTIONS.workbench || []) {
    if ("tc" !== a?.hx) continue;
    const n = tcNeeds(a.tcK, a.tcSk, a.tcL),
      cur = "y" === a.tcK ? tcYard(a.tcSk) : "r" === a.tcK ? tcRackL(a.tcSk) : (TC().barrel || 0) - 1,
      open = n.ok && a.tcL === cur + 1 && rkC >= n.s && ("r" !== a.tcK || a.tcL <= tcYard(a.tcSk));
    ((a.inp = n.inp), (a.lvl = open ? n.lvl : 9999), (a.retired = !open), (a._lock = !1));
    const g = "b" === a.tcK ? a.tcL % 3 : tcLvlMeta(a.tcL).g;
    a.hp = Math.max(30, Math.round(profReal(n.s, n.lvl) * ("y" === a.tcK ? 300 : 150) * (1 + 0.5 * g)));
    try {
      a.xp = Math.max(1, Math.round(spLine(n.s, Math.max(1, Math.min(n.lvl, 99))) * a.hp * 10) / 10); // v14.71: fixed per recipe
    } catch (e) {}
  }
}
((hxSync = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      tcSync();
    } catch (e) {
      console.warn("tc", e);
    }
    return r;
  })(hxSync)),
  (doYield = ((o) =>
    function (st, a, n, s) {
      const r = o.apply(this, arguments);
      try {
        if (r > 0 && "tc" === a?.hx) {
          const c = TC();
          if ("b" === a.tcK)
            ((c.barrel = Math.max(c.barrel || 0, a.tcL + 1)),
              OFF || toast(`⛺ Fish barrel ${c.barrel}: the camp eats ${Math.round(15 * c.barrel)}% less.`, "pet", 5e3));
          else {
            const cr = c.cr[a.tcSk],
              nm = TC_ST[a.tcSk][1];
            "y" === a.tcK
              ? ((cr.y = Math.max(cr.y, a.tcL)),
                OFF ||
                  toast(
                    `⛺ <b>${nm} ${tcName(a.tcL)}</b> built: new drill <b>${tcDrillName(a.tcL)}</b> (level ${tcCap(a.tcL)}), +2 beds.`,
                    "pet",
                    5e3,
                  ))
              : ((cr.r = Math.max(cr.r, a.tcL)),
                OFF ||
                  toast(`⛺ ${nm} off-hand stand ${a.tcL + 1}: offline training +${Math.round(5 * (a.tcL + 1))}%, +1 bed.`, "pet", 5e3));
          }
          (tcSync(), (UI.force = !0));
        }
      } catch (e) {}
      return r;
    })(doYield)));
try {
  const W = SM_TABS?.workbench;
  if (W && !W.some((t) => "camp" === t[0])) {
    const i = W.findIndex((t) => "shed" === t[0]);
    W.splice(i < 0 ? 0 : i, 0, [
      "camp",
      "Training camp",
      "plank",
      (a) => "tc" === a?.hx,
      "Yards, stands and the fish barrel for your combat trainers.",
      null,
    ]);
  }
} catch (e) {}
function tcHire(sk, n) {
  const cr = tcCr(sk),
    nm = TC_ST[sk][1];
  if (cr.y < 0) return toast(`⛺ Build the ${nm} yard first.`, "warn", 3e3);
  const cap = tcCapN(sk);
  if ("max" === n) {
    for (n = 0; cr.n + n < cap && tcHireCost(sk, n + 1) <= S.coins && n < 500;) n++;
    n || (n = 1);
  }
  if (cr.n + n > cap)
    return toast(
      cap < tcStarCap(sk)
        ? "⛺ No beds free: each yard level sleeps 2 trainers and each stand level 1."
        : `⛺ Up to ${cap} trainers for now (+10 for each ${nm} star).`,
      "warn",
      4e3,
    );
  const cost = tcHireCost(sk, n);
  if (S.coins < cost) return toast("You don't have enough coins.", "warn");
  ((S.coins -= cost), (cr.n += n), SFX.play("coin"), toast(`⛺ Hired ${n} ${nm} trainer${n > 1 ? "s" : ""}.`, "rare", 2500));
}
const tcAdvCost = (sk) => {
  const d = tcDrillOf(sk);
  if (d < 0) return null;
  const m = tcLvlMeta(d).m,
    S0 = TC_ST[sk],
    o = {};
  if (S0[2]) o[S0[3](m)] = 10;
  else for (const [, , st, , oh] of TC_STYLES) st && (o[oh(m)] = 5);
  return o;
};
function tcAdv(sk) {
  const cr = tcCr(sk),
    cost = tcAdvCost(sk);
  if (cost) {
    if (cr.adv > 0) return toast("⛺ An advanced drill is already running.", "warn");
    for (const [i, q] of Object.entries(cost)) if (have(i) < q) return toast(`⛺ Needs ${q}× ${ITEMS[i]?.name || i}.`, "warn", 3e3);
    for (const [i, q] of Object.entries(cost)) remove(i, q);
    ((cr.adv = 7200), toast(`⛺ Advanced drill: 2 hours at level ${tcDrillLv(sk)} and ×1.25 XP.`, "rare", 4e3));
  }
}
const TC_DURS = [1, 2, 4, 8, 12, 24],
  TC_SDURS = [0.5, 1, 2, 4],
  TC_GATE = { 1: [0, 1], 2: [1, 10], 4: [2, 20], 8: [3, 35], 12: [5, 50], 24: [6, 65] },
  tcCbLv = () => {
    try {
      return Math.floor(combatLevel());
    } catch (e) {
      return 1;
    }
  },
  tcDurOk = (sk, h) => {
    const g = TC_GATE[h];
    return !g || (tcYard(sk) >= g[0] && tcCbLv() >= g[1]);
  },
  tcDurWhy = (sk, h) => {
    const g = TC_GATE[h];
    if (!g) return "";
    const L = [];
    return (tcYard(sk) < g[0] && L.push(tcName(g[0])), tcCbLv() < g[1] && L.push(`combat level ${g[1]}`), L.join(" and "));
  },
  tcLongX = (h) => 1 + 0.12 * Math.log2(Math.max(1, h)),
  TC_ARM = ["platebody", "platelegs", "full_helm", "gauntlets", "sabatons"],
  tcSessFood = (sk, h) => Math.ceil(tcCr(sk).n * (4 + tcDrillLv(sk) / 5) * h * tcLongX(h) * tcFoodMult()),
  tcSelfFood = (sk, h) => Math.ceil(2.5 * (4 + tcDrillLv(sk) / 5) * h * tcFoodMult());
function tcSessItems(sk, h) {
  const d = tcDrillOf(sk);
  if (d < 0) return {};
  const m = tcLvlMeta(d).m,
    S0 = TC_ST[sk],
    k = Math.max(1, Math.ceil((tcCr(sk).n * h * tcLongX(h)) / 10)),
    o = {},
    put = (id, q) => {
      ITEMS[id] && q > 0 && (o[id] = (o[id] || 0) + q);
    };
  if (S0[2]) (put(S0[3](m), k), put(S0[4](m), Math.ceil(k / 2)));
  else for (let i = 0; i < k; i++) put(`${m}_${TC_ARM[i % 5]}`, 1);
  return (h >= 12 && put(`${m}_pickaxe`, 1), h >= 24 && put(`${m}_hatchet`, 1), o);
}
const tcStore = () => {
  const c = TC();
  return ("auto" !== c.food && have(c.food) > 0 ? [c.food] : tcFoods()).reduce((t, id) => t + (have(id) || 0) * (ITEMS[id]?.heal || 0), 0);
};
function tcPayFood(heal) {
  const c = TC(),
    L = "auto" !== c.food && have(c.food) > 0 ? [c.food] : tcFoods();
  let need = heal;
  for (const id of L) {
    if (need <= 0) break;
    const hh = ITEMS[id].heal,
      k = Math.min(have(id), Math.ceil(need / hh));
    k > 0 && (remove(id, k), (need -= k * hh));
  }
}
function tcStart(sk, h) {
  const cr = tcCr(sk),
    nm = TC_ST[sk][1];
  if (tcYard(sk) < 0) return toast(`⛺ Build the ${nm} yard first.`, "warn", 3e3);
  if (!cr.n) return toast(`⛺ Hire a ${nm} trainer first.`, "warn", 3e3);
  if (cr.left > 0) return toast("⛺ This crew is already training.", "warn");
  if (TC().self === sk) return toast(`⛺ You're drilling ${nm} yourself. One session per skill at a time: leave the yard first.`, "warn", 3500);
  if (!tcDurOk(sk, h)) return toast(`⛺ ${h}h sessions need ${tcDurWhy(sk, h)}.`, "warn", 3500);
  const food = tcSessFood(sk, h),
    it = tcSessItems(sk, h);
  if (tcStore() < food) return toast(`⛺ Needs ${fmt(food)} healing of cooked food in the bank.`, "warn", 3500);
  for (const [i, q] of Object.entries(it)) if (have(i) < q) return toast(`⛺ Needs ${q}× ${ITEMS[i]?.name || i}.`, "warn", 3500);
  tcPayFood(food);
  for (const [i, q] of Object.entries(it)) remove(i, q);
  ((cr.left = cr.len = 3600 * h), SFX.play("coin"), toast(`⛺ ${nm} crew: ${tcDur(3600 * h)} session started.`, "rare", 3e3));
}
function tcStop(sk) {
  ((tcCr(sk).left = 0), toast("⛺ Session ended early (nothing is refunded).", "info", 3e3));
}
function tcSelf(sk) {
  const c = TC(),
    nm = TC_ST[sk][1];
  if (c.self === sk) return ((c.self = null), (c.selfLeft = 0), toast("⛺ You left the yard.", "info", 2e3));
  if (tcYard(sk) < 0) return toast(`⛺ Build the ${nm} yard first.`, "warn", 3e3);
  if (tcCr(sk).left > 0) return toast(`⛺ Your ${nm} crew is mid-session. One session per skill at a time.`, "warn", 3500);
  const h = UI.tcSDur || 1,
    food = tcSelfFood(sk, h);
  if (tcStore() < food) return toast(`⛺ Needs ${fmt(food)} healing of cooked food in the bank.`, "warn", 3500);
  if (S.combat?.fighting)
    try {
      retreat();
    } catch (e) {}
  (tcPayFood(food),
    (c.self = sk),
    (c.selfLeft = c.selfLen = 3600 * h),
    toast(`⛺ You're drilling ${nm} for ${tcDur(3600 * h)}. Starting a fight ends it.`, "rare", 3500));
}
const tcHrs = (s) =>
  s >= 3600 ? `${Math.floor(s / 3600)}h${Math.floor((s % 3600) / 60) ? ` ${Math.floor((s % 3600) / 60)}m` : ""}` : `${Math.ceil(s / 60)}m`;
function tcNeedRow(id) {
  const a = ACTIONS[id];
  if (!a || a.retired) return "";
  const ok = Object.entries(a.inp).every(([i, q]) => have(i) >= q);
  return `<div class="hx-needs">${Object.entries(a.inp)
    .map(
      ([i, q]) =>
        `<span class="hx-need ${have(i) >= q ? "ok" : ""}">${itemIcon(i)}<b>${stk(have(i), q)}/${fmt(q)}</b><small>${ITEMS[i]?.name || i}</small></span>`,
    )
    .join("")}<button class="btn small ${ok ? "vg-ok" : "vg-no"}" data-act="hx-go" data-id="${id}">🔨 Build</button></div>`;
}
function tcCrewHTML(sk, compact) {
  const c = TC(),
    cr = c.cr[sk],
    [, nm, st, , , ic] = TC_ST[sk],
    Y = cr.y,
    R = cr.r,
    cap = tcCapN(sk),
    d = tcDrillOf(sk),
    dl = tcDrillLv(sk),
    self = c.self === sk;
  if (Y < 0) {
    return `<div class="panel tc-yard"><div class="tc-yh"><span class="tc-ic">${ic}</span><div><b>${nm} yard</b><small>Not built. Build it to hire ${nm} trainers.</small></div></div>${tcNeedRow(TC_JOB("y", sk, 0)) || '<small class="muted">Opens with Carpentry.</small>'}</div>`;
  }
  const lim =
      (LV[sk] || 1) > dl
        ? `<small class="tc-warn">Your ${nm} ${LV[sk]} is above the drill's level ${dl}: upgrade the yard to train at your full level.</small>`
        : "",
    drills = Array.from(
      { length: Y + 1 },
      (_, L) =>
        `<button class="btn small ${L === d ? "on" : ""}" data-act="tc-drill" data-sk="${sk}" data-id="${L}">${tcDrillName(L)} <small>lv ${tcCap(L)}</small></button>`,
    ).join(""),
    ac = tcAdvCost(sk),
    advTxt =
      cr.adv > 0
        ? `<span class="tc-badge">Advanced drill · ${tcHrs(cr.adv)} left</span>`
        : `<button class="btn small" data-act="tc-adv" data-sk="${sk}">⚡ Advanced drill: ${Object.entries(ac)
            .map(([i, q]) => `${q}× ${ITEMS[i]?.name}`)
            .join(", ")}</button>`,
    nY = TC_JOB("y", sk, Y + 1),
    nR = TC_JOB("r", sk, R + 1),
    nextY =
      ACTIONS[nY] && !ACTIONS[nY].retired
        ? `<div class="tc-next"><small>Next yard: <b>${tcName(Y + 1)}</b>: drill ${tcDrillName(Y + 1)} (lv ${tcCap(Y + 1)}), +2 beds</small>${tcNeedRow(nY)}</div>`
        : Y + 1 < TC_MAXL
          ? `<small class="muted">Next yard (${tcName(Y + 1)}) opens at ★${tcStar(tcLvlMeta(Y + 1).m)} Carpentry.</small>`
          : "",
    nextR =
      ACTIONS[nR] && !ACTIONS[nR].retired
        ? `<div class="tc-next"><small>Off-hand stand ${R + 2}: offline +${Math.round(5 * (R + 2))}%, +1 bed</small>${tcNeedRow(nR)}</div>`
        : `<small class="muted">Off-hand stand ${R + 1} (offline +${Math.round(5 * (R + 1))}%). Upgrade the yard to raise it.</small>`;
  return `<div class="panel tc-yard ${self ? "tc-on" : ""}"><div class="tc-yh"><span class="tc-ic">${ic}</span><div><b>${nm}: ${tcName(Y)}</b><small>${cr.n}/${cap} trainers · beds ${tcBeds(sk)} · star cap ${tcStarCap(sk)}</small><small>Crew: ${fmt(tcRate(sk, !1))} XP/h now · ${fmt(tcRate(sk, !0))} XP/h offline</small>${self ? `<small class="tc-you">You: +${fmt(tcRate(sk, !1, !0))} XP/h</small>` : ""}</div>${self ? '<span class="tc-badge">You are here</span>' : ""}</div>\n    <div class="tc-hire"><button class="btn" data-act="tc-hire" data-sk="${sk}" data-id="1" ${cr.n < cap && S.coins >= tcHireCost(sk, 1) ? "" : "disabled"}>Hire 🪙${fmt(tcHireCost(sk, 1))}</button><button class="btn" data-act="tc-hire" data-sk="${sk}" data-id="max" ${cr.n < cap ? "" : "disabled"}>Hire max</button>\n    <button class="btn ${self ? "on" : ""}" data-act="tc-self" data-sk="${sk}">${self ? "🏃 Leave the yard" : "🧍 Train here yourself"}</button></div>\n    ${lim}<div class="tc-drills"><small class="muted">Drill:</small>${drills}</div><div class="tc-advrow">${advTxt}</div>\n    ${compact ? "" : nextY + nextR}</div>`;
}
function tcFoodHTML() {
  const c = TC(),
    F = tcFoods(),
    pick = `<select data-act="tc-food"><option value="auto" ${"auto" === c.food ? "selected" : ""}>Cheapest food first</option>${F.map((id) => `<option value="${id}" ${c.food === id ? "selected" : ""}>${ITEMS[id].name} (${fmt(have(id))}, heals ${hpD(ITEMS[id].heal)})</option>`).join("")}</select>`,
    nb = `tc_b_${c.barrel || 0}`,
    barrel =
      (c.barrel || 0) >= 4
        ? `<small class="muted">Fish barrel ${c.barrel} (max): −${Math.round(15 * c.barrel)}% food.</small>`
        : ACTIONS[nb] && !ACTIONS[nb].retired
          ? `<div class="tc-next"><small>Fish barrel ${(c.barrel || 0) + 1}: −${Math.round(15 * ((c.barrel || 0) + 1))}% food</small>${tcNeedRow(nb)}</div>`
          : '<small class="muted">The next fish barrel opens at a higher Carpentry star.</small>';
  return `<div class="panel tc-food"><b>🐟 Food</b><br><small class="muted">Sessions are paid up front. You have <b>${fmt(tcStore())}</b> healing of food in the bank.</small><div class="tc-foodsel">${pick}</div>${barrel}</div>`;
}
const tcActive = () => TC_STYLES.filter(([sk]) => TC().cr[sk].left > 0).map(([sk]) => sk),
  tcDur = (s) =>
    s === 1 / 0
      ? "∞"
      : s >= 86400
        ? `${Math.floor(s / 86400)}d ${Math.floor((s % 86400) / 3600)}h`
        : s >= 3600
          ? `${Math.floor(s / 3600)}h${Math.floor((s % 3600) / 60) ? ` ${Math.floor((s % 3600) / 60)}m` : ""}`
          : `${Math.max(0, Math.ceil(s / 60))}m`,
  tcAny = () => TC_STYLES.some(([sk]) => tcYard(sk) >= 0);
function tcTotal(off) {
  let x = 0;
  const c = TC();
  for (const [sk] of TC_STYLES)
    (c.cr[sk].left > 0 && (x += tcRate(sk, off)), c.self === sk && c.selfLeft > 0 && (x += tcRate(sk, off, !0)));
  return x;
}
const tcSummary = () => {
    const c = TC();
    if (!tcAny()) return "Build a yard to start";
    const a = tcActive().length;
    return `${a} crew${1 === a ? "" : "s"} training${c.self ? ` · you: ${TC_ST[c.self][1]}` : ""} · ${fmt(tcTotal(!1))} XP/h`;
  },
  tcTile = () => "";
(() => {
  const st = document.createElement("style");
  ((st.textContent =
    ".tc-skp{display:flex;align-items:center;gap:10px}.tc-skp>span{font-size:1.6rem}.tc-skp>div{flex:1;min-width:0}.tc-skp b{display:block}.tc-skp small{opacity:.85}"),
    document.head.appendChild(st));
})();
const tcSig = () => {
  const c = TC();
  return (
    JSON.stringify(UI.tcDur || {}) +
    UI.tcSDur +
    Math.floor((c.selfLeft || 0) / 60) +
    TC_STYLES.map(
      ([k]) => Math.floor(c.cr[k].left / 60) + "/" + c.cr[k].n + "/" + c.cr[k].y + "/" + c.cr[k].d + "/" + Math.floor(c.cr[k].adv / 60),
    ).join() +
    c.self +
    c.barrel +
    c.food +
    c.hungry +
    Math.floor(S.coins / 1e3) +
    TC_STYLES.map(([sk]) => LV[sk]).join() +
    tcFoods()
      .map((id) => have(id))
      .join() +
    Object.values(ACTIONS)
      .filter((a) => "tc" === a?.hx && !a.retired)
      .map((a) =>
        Object.keys(a.inp)
          .map((i) => Math.min(have(i), a.inp[i]))
          .join(),
      )
      .join()
  );
};
function tcPage() {
  try {
    tcSync();
  } catch (e) {}
  TC();
  return (
    '<div class="panel tc-intro"><p><b>Offline training for combat.</b> Each combat skill has its own crew. Hire trainers and they drill all the time, online and offline: each gives 5% of what you\'d make fighting, up to the drill\'s level. Health gets a third on top. Drills give no loot: drops are for standard combat.</p>\n    <p class="small muted">Not fighting? <b>Train here yourself</b> to drill a skill at half your fighting XP. Starting a fight ends the session.</p></div>' +
    tcFoodHTML() +
    `<div class="tc-grid">${TC_STYLES.map(([sk]) => tcCrewHTML(sk)).join("")}</div>`
  );
}
VIEWS.academy = function () {
  return subHead("⛺ Training camp") + tcPage();
};
try {
  CBX_SEC.training = ["⛺", "Training", "Your training camp: offline combat XP with trainers."];
} catch (e) {}
function tcMigrate() {
  if (!S) return;
  if (!S.campV1) {
    S.campV1 = 1;
    let left = 0;
    for (const v of Object.values(S.dummy || {})) left += v || 0;
    if ((delete S.dummy, delete S.dummyRate, left > 0)) {
      const g = Math.round((left / 300) * 2e3);
      ((S.coins += g),
        setTimeout(() => {
          try {
            toast(`⛺ Training dummies are gone: the Training camp replaces them. Refunded 🪙${fmt(g)} for unused bookings.`, "pet", 8e3);
          } catch (e) {}
        }, 2500));
    }
  }
  const c = S.camp;
  if (c && c.yard && !c.cr) {
    const old = { yard: c.yard, rack: c.rack || {}, n: c.n || 0, focus: c.focus };
    (delete c.yard, delete c.rack, delete c.n, delete c.focus, delete c.split, TC());
    for (const [st, sk] of [
      ["melee", "attack"],
      ["ranged", "ranged"],
      ["magic", "magic"],
    ])
      ((c.cr[sk].y = old.yard[st] ?? -1), (c.cr[sk].r = old.rack[st] ?? -1));
    const fs = { melee: "attack", ranged: "ranged", magic: "magic" }[old.focus] || "attack";
    c.cr[fs].n = Math.min(old.n, Math.max(0, tcCapN(fs)));
  }
  TC();
}
((VIEWS.combat = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      if (h.indexOf("cbx-menu") < 0) return h;
      const t = document.createElement("template");
      t.innerHTML = h;
      const menu = t.content.querySelector(".cbx-menu");
      if (!menu) return h;
      const tile = document.createElement("button");
      ((tile.className = "cbx-tile" + (UI.cbxTr ? " on" : "")),
        (tile.dataset.act = "cbx-tr"),
        (tile.innerHTML = `<span class="cbx-ic">⛺</span><b>Training</b><small>${esc(tcSummary())}</small>`));
      const ev = menu.querySelector('[data-act="cbx-ev"]');
      if (
        (menu.insertBefore(tile, ev || null),
        t.content.querySelectorAll('.cbd [data-act="tc-open"]').forEach((b) => b.closest(".panel")?.remove()),
        UI.cbxTr)
      ) {
        menu.querySelectorAll(".cbx-tile.on").forEach((b) => b !== tile && b.classList.remove("on"));
        const body = t.content.querySelector(".cbx-body");
        body &&
          (body.innerHTML =
            `<div class="cbx-head"><span>⛺</span><div><b>Training</b><small>${CBX_SEC.training[2]}</small></div></div>` + tcPage());
      }
      h = t.innerHTML;
    } catch (e) {}
    return h;
  })(VIEWS.combat)),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const sk = UI.skill;
        TC_ST[sk] &&
          (tcSync(),
          (h += (() => {
            const c = TC(),
              cr = c.cr[sk],
              Y = cr.y,
              st =
                (TC_ST[sk][1],
                Y < 0
                  ? "No yard yet"
                  : cr.left > 0
                    ? `Crew training · <b>${tcDur(cr.left)}</b> left`
                    : cr.n
                      ? `${cr.n} trainer${1 === cr.n ? "" : "s"} resting`
                      : "No trainers yet");
            return `<div class="panel tc-skp"><span>⛺</span><div><b>Training camp${Y >= 0 ? ` · ${tcName(Y)}` : ""}</b><small>${st}${c.self === sk ? ` · you: <b>${tcDur(c.selfLeft)}</b> left` : ""}</small></div><button class="btn small" data-act="tc-open" data-sk="${sk}">Open ›</button></div>`;
          })()));
      } catch (e) {}
      return h;
    })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.("[data-act]");
      if (!b) return;
      const a = b.dataset.act;
      if ("ctab" === a || "cbx-ev" === a) return void (UI.cbxTr = !1);
      if (!/^tc-|^cbx-tr$/.test(a)) return;
      e.stopImmediatePropagation();
      const sk = b.dataset.sk;
      if ("cbx-tr" === a) ((UI.cbxTr = !0), (UI.cbxEv = !1));
      else if ("tc-open" === a) (sk && (UI.tcSk = sk), (UI.cbxTr = !0), (UI.cbxEv = !1), go("combat"));
      else if ("tc-hire" === a) tcHire(sk, "max" === b.dataset.id ? "max" : 1);
      else if ("tc-drill" === a) tcCr(sk).d = +b.dataset.id;
      else if ("tc-adv" === a) tcAdv(sk);
      else if ("tc-self" === a) tcSelf(sk);
      else if ("tc-start" === a) tcStart(sk, +b.dataset.h);
      else if ("tc-stop" === a) tcStop(sk);
      else if ("tc-dur" === a) (UI.tcDur ||= {})[sk] = +b.dataset.h;
      else {
        if ("tc-sdur" !== a) return;
        UI.tcSDur = +b.dataset.h;
      }
      ((UI.force = !0), render());
    },
    !0,
  ),
  document.addEventListener(
    "change",
    (e) => {
      const s = e.target.closest?.('[data-act="tc-food"]');
      s && ((TC().food = s.value), (UI.force = !0), render());
    },
    !0,
  ),
  (go = ((o) =>
    function (v, x) {
      return "academy" === v ? ((UI.cbxTr = !0), (UI.cbxEv = !1), o.call(this, "combat", x)) : o.apply(this, arguments);
    })(go)),
  (load = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        (tcMigrate(), tcSync());
      } catch (e) {}
      return r;
    })(load)));
try {
  (tcMigrate(), tcSync());
} catch (e) {}
((VIEWS.village = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      const rows = TC_STYLES.map(
        ([sk, nm, , , , ic]) =>
          `<span class="tc-vchip">${ic} ${nm}: <b>${tcYard(sk) < 0 ? "not built" : `${tcName(tcYard(sk))} · ${tcCr(sk).n} trainers`}</b></span>`,
      ).join("");
      h += `<div class="panel tc-vcard"><div class="row-between"><div><b>⛺ Training camp</b><br><small class="muted">${tcSummary()}</small></div><button class="btn" data-act="tc-open">Open</button></div><div class="tc-vrow">${rows}</div></div>`;
    } catch (e) {}
    return h;
  })(VIEWS.village)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".tc-intro p{margin:4px 0}.tc-hire{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}\n.tc-hire .btn{white-space:nowrap;padding:6px 12px;min-height:0;display:inline-flex !important;flex-direction:row !important;align-items:center;gap:4px}.tc-hire .btn img{width:16px;height:16px;margin:0}\n.tc-hire .btn.on,.tc-drills .btn.on{background:var(--orange);color:#000;border-color:var(--orange)}\n.tc-drills{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0}.tc-drills .btn small{opacity:.75;margin-left:3px}.tc-advrow{margin:6px 0}\n.tc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}.tc-yard{margin:0 0 10px}.tc-yard.tc-on{box-shadow:0 0 0 2px var(--orange) inset}\n.tc-yh{display:flex;gap:10px;align-items:center;margin-bottom:6px}.tc-yh>div{flex:1}.tc-yh small{display:block;color:var(--muted)}.tc-ic{font-size:1.6rem}\n.tc-badge{background:var(--orange);color:#000;border-radius:10px;padding:1px 8px;font-size:.75rem;font-weight:700;white-space:nowrap}\n.tc-next{margin-top:6px}.tc-advrow .btn{display:inline-flex!important;flex-direction:row!important;align-items:center;gap:4px}.tc-advrow .btn img{width:16px;height:16px;margin:0}.tc-yh small.tc-you{color:var(--orange);font-weight:700}.tc-warn{display:block;color:#ffb060;margin:4px 0}.tc-food.tc-hungry{box-shadow:0 0 0 2px #c84 inset}.tc-foodsel select{width:100%;margin:6px 0;padding:6px;background:var(--panel2,#222);color:inherit;border-radius:8px}\n.tc-vrow{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.tc-vchip{font-size:.8rem;background:rgba(255,255,255,.06);border-radius:8px;padding:2px 8px}\n.tc-skh{margin:12px 0 6px}.tc-more{width:100%;margin-bottom:10px}\n.cbx .cbx-menu{grid-template-columns:repeat(4,1fr)!important}"),
      document.head.appendChild(s));
  })());
//# sourceURL=camps.js
