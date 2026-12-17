"use strict";
const SP_NOUN = {
    mining: "ore",
    woodcutting: "logs",
    fishing: "fish",
    hunter: "catches",
    farming: "harvests",
    thieving: "loot",
    rooftop: "marks",
    smithing: "bars & gear",
    cooking: "food",
    crafting: "crafts",
    fletching: "bows & arrows",
    brewing: "potions",
    spellcraft: "scrolls",
    construction: "furniture",
    darkmagic: "ashes",
    prayer: "bones",
    bosshunter: "bounties",
  },
  G1 = [
    ["double", 0.1],
    ["workers", 1.2],
    ["xp", 1.1],
    ["double", 0.1],
    ["cap", 10],
    ["coins", 1.25],
    ["workers", 1.25],
    ["double", 0.1],
    ["xp", 1.15],
    ["speed", 1.5],
  ],
  C1 = [
    ["save", 0.1],
    ["workers", 1.2],
    ["xp", 1.1],
    ["double", 0.1],
    ["cap", 10],
    ["save", 0.1],
    ["coins", 1.25],
    ["double", 0.1],
    ["xp", 1.15],
    ["speed", 1.5],
  ],
  X1 = [
    ["xp", 1.1],
    ["workers", 1.2],
    ["xp", 1.1],
    ["speed", 1.15],
    ["cap", 10],
    ["coins", 1.25],
    ["workers", 1.25],
    ["speed", 1.15],
    ["xp", 1.15],
    ["speed", 1.5],
  ],
  CB = (e) => [
    [e, 1.05],
    ["xp", 1.1],
    [e, 1.05],
    ["xp", 1.1],
    [e, 1.06],
    ["xp", 1.1],
    [e, 1.06],
    ["xp", 1.15],
    [e, 1.08],
    [e, 1.15],
  ],
  STAR_LADDER = {
    mining: G1,
    woodcutting: G1,
    fishing: G1,
    hunter: G1,
    farming: G1,
    thieving: X1,
    rooftop: X1,
    darkmagic: X1,
    prayer: [
      ["save", 0.1],
      ["xp", 1.1],
      ["save", 0.05],
      ["xp", 1.1],
      ["save", 0.05],
      ["xp", 1.1],
      ["save", 0.05],
      ["xp", 1.15],
      ["save", 0.05],
      ["xp", 1.25],
    ],
    smithing: C1,
    cooking: C1,
    crafting: C1,
    fletching: C1,
    brewing: C1,
    spellcraft: C1,
    construction: C1,
    attack: CB("dmg"),
    strength: CB("dmg"),
    ranged: CB("rdmg"),
    magic: CB("mdmg"),
    defence: [
      ["dr", 0.96],
      ["xp", 1.1],
      ["dr", 0.96],
      ["xp", 1.1],
      ["dr", 0.95],
      ["xp", 1.1],
      ["dr", 0.95],
      ["xp", 1.15],
      ["dr", 0.94],
      ["dr", 0.9],
    ],
    health: [
      ["hp", 0.05],
      ["xp", 1.1],
      ["hp", 0.05],
      ["xp", 1.1],
      ["hp", 0.06],
      ["xp", 1.1],
      ["hp", 0.06],
      ["xp", 1.15],
      ["hp", 0.08],
      ["hp", 0.15],
    ],
    bosshunter: [
      ["xp", 1.1],
      ["dmg", 1.03],
      ["xp", 1.1],
      ["rdmg", 1.03],
      ["xp", 1.1],
      ["mdmg", 1.03],
      ["xp", 1.15],
      ["dr", 0.97],
      ["xp", 1.15],
      ["xp", 1.25],
    ],
  },
  SP_NAMES = {
    double: {
      mining: "Rich veins",
      woodcutting: "Twin trunks",
      fishing: "Teeming waters",
      hunter: "Full traps",
      farming: "Bumper crops",
      _: "Bountiful",
    },
    save: {
      smithing: "Thrifty hammer",
      cooking: "Leftovers",
      crafting: "Steady hands",
      fletching: "Clean cuts",
      brewing: "Measured doses",
      spellcraft: "Saved ink",
      construction: "Offcuts",
      prayer: "Blessed bones",
      _: "Frugal",
    },
    workers: { _: "Seasoned crew" },
    speed: { _: "Mastery" },
    xp: { _: "Insight" },
    cap: { _: "Bigger crew" },
    coins: { _: "Fine goods" },
    dmg: { _: "Honed edge" },
    rdmg: { _: "True aim" },
    mdmg: { _: "Arcane focus" },
    dr: { _: "Iron hide" },
    hp: { _: "Vigour" },
  };
function spLabel(e, [s, n]) {
  const t = SP_NOUN[e] || "products",
    pc = (e) => `${Math.round(100 * e)}%`,
    mx = (e) => "×" + +e.toFixed(2);
  return (
    {
      double: `${pc(n)} chance of double ${t}`,
      save: `${pc(n)} chance to keep your materials`,
      workers: `Workers ${mx(n)}`,
      speed: `Stations ${mx(n)} (tap & workers)`,
      xp: `XP ${mx(n)}`,
      cap: `+${n} workers per station`,
      coins: `${cap1(t)} sell for ${mx(n)}`,
      dmg: `Melee damage +${pc(n - 1)}`,
      rdmg: `Ranged damage +${pc(n - 1)}`,
      mdmg: `Magic damage +${pc(n - 1)}`,
      dr: `Damage taken −${pc(1 - n)}`,
      hp: `Health +${pc(n)}`,
    }[s] || s
  );
}
const spName = (e, s) => SP_NAMES[s]?.[e] || SP_NAMES[s]?._ || s;
function spTotals(e, s = rankOf(e)) {
  const n = { double: 0, save: 0, workers: 1, speed: 1, xp: 1, cap: 0, coins: 1, dmg: 1, rdmg: 1, mdmg: 1, dr: 1, hp: 0 };
  return (
    (STAR_LADDER[e] || []).slice(0, Math.min(s, 10)).forEach(([e, s]) => {
      ["double", "save", "cap", "hp"].includes(e) ? (n[e] += s) : (n[e] *= s);
    }),
    (n.double = Math.min(0.9, n.double)),
    (n.save = Math.min(0.9, n.save)),
    n
  );
}
let SP_CACHE = null;
const spAll = () => SP_CACHE || (SP_CACHE = Object.fromEntries(SKILL_ORDER.map((e) => [e, spTotals(e)]))),
  spOf = (e) => spAll()[e] || spTotals(e);
((recalc4 = ((e) =>
  function () {
    if (((SP_CACHE = null), e.apply(this, arguments), S?.xp && M.rate))
      for (const e of STATION_ORDER) {
        const s = STATIONS[e]?.skill;
        if (!s) continue;
        const n = spOf(s);
        (void 0 !== M.rate[e] && (M.rate[e] *= n.workers * n.speed), void 0 !== M.tap?.[e] && (M.tap[e] *= n.speed));
      }
  })(recalc4)),
  (gainXP = ((e) =>
    function (s, n) {
      const t = spOf(s);
      return e.call(this, s, t && 1 !== t.xp ? n * t.xp : n);
    })(gainXP)));
const binom = (e, s) => {
  if (s <= 0 || e <= 0) return 0;
  if (e > 40) {
    const n = e * s,
      t = Math.sqrt(e * s * (1 - s));
    return Math.max(0, Math.min(e, Math.round(n + t * (Math.random() + Math.random() + Math.random() - 1.5) * 1.4)));
  }
  let n = 0;
  for (let t = 0; t < e; t++) Math.random() < s && n++;
  return n;
};
doYield = ((e) =>
  function (s, n, t) {
    const r = STATIONS[s]?.skill,
      a = r && spOf(r),
      o = e.apply(this, arguments);
    if (!a || !(o > 0) || !n || n.thieve || n.rooftop_course || n.star) return o;
    if (a.double && n.out) {
      const e = binom(o, a.double);
      if (e) for (const s in n.out) add(s, n.out[s] * e);
    }
    if (a.save && n.inp) {
      const e = binom(o, a.save);
      if (e) for (const s in n.inp) add(s, n.inp[s] * e);
    }
    return o;
  })(doYield);
const SP_MAKER = {};
for (const e in ACTIONS) {
  const s = ACTIONS[e],
    n = STATIONS[s.st]?.skill;
  if (n) for (const e in s.out || {}) SP_MAKER[e] ||= n;
}
function spPanel(e) {
  const s = STAR_LADDER[e];
  if (!s) return "";
  const n = rankOf(e),
    t = {},
    r = ["", " II", " III", " IV", " V"];
  return `<div class="panel sp-panel"><div class="sp-head"><b>★ ${SKILLS[e].name} star perks</b><small>${Math.min(n, 10)}/10</small></div><div class="sp-list">${s.map((s, a) => `<div class="sp-row ${a < n ? "got" : a === n ? "next" : ""}"><span class="sp-star">★${a + 1}</span><span class="sp-txt"><b>${spName(e, s[0])}${r[(t[s[0]] = (t[s[0]] || 0) + 1) - 1] || ""}</b><small>${spLabel(e, s)}</small></span>${a < n ? '<span class="sp-tick">✔</span>' : a === n ? '<span class="sp-next">next</span>' : ""}</div>`).join("")}</div></div>`;
}
((sellPrice = ((e) =>
  function (s) {
    const n = e(s),
      t = SP_MAKER[qBase(s)],
      r = t ? spOf(t).coins : 1;
    return 1 !== r ? Math.max(1, Math.floor(n * r)) : n;
  })(sellPrice)),
  (workerCap = ((e) =>
    function (s) {
      const n = e.apply(this, arguments),
        t = s || ("undefined" != typeof WCAP_ST ? WCAP_ST : null);
      if (t && "*" !== t) {
        const e = STATIONS[t]?.skill;
        return n + (e ? spOf(e).cap : 0);
      }
      return !t && "skill" === UI.view && SKILLS[UI.skill]
        ? n + spOf(UI.skill).cap
        : n + Math.max(0, ...SKILL_ORDER.map((e) => spOf(e).cap));
    })(workerCap)),
  (maxHit = ((e) =>
    function (s, n) {
      const t = e.apply(this, arguments),
        r = wclass(),
        a =
          "ranged" === r
            ? spOf("ranged").rdmg * spOf("bosshunter").rdmg
            : "magic" === r
              ? spOf("magic").mdmg * spOf("bosshunter").mdmg
              : spOf("attack").dmg * spOf("strength").dmg * spOf("bosshunter").dmg;
      return 1 !== a ? Math.max(1, Math.round(t * a)) : t;
    })(maxHit)),
  (tierTaken = ((e) =>
    function (s) {
      return e.apply(this, arguments) * spOf("defence").dr * spOf("bosshunter").dr;
    })(tierTaken)),
  (cbLv = ((e) =>
    function (s) {
      const n = e.apply(this, arguments);
      return "health" === s ? Math.round(n * (1 + spOf("health").hp)) : n;
    })(cbLv)),
  (VIEWS.skill = ((e) =>
    function () {
      const s = e();
      if (!STAR_LADDER[UI.skill]) return s;
      const n = s.indexOf('<div class="skh-spacer">');
      return n > 0 ? s.slice(0, n) + spPanel(UI.skill) + s.slice(n) : s + spPanel(UI.skill);
    })(VIEWS.skill)),
  (skAscModal = ((e) =>
    function (s) {
      e.apply(this, arguments);
      const n = rankOf(s),
        t = STAR_LADDER[s]?.[n];
      t &&
        document
          .querySelector("#modal .ska-grid > div small")
          ?.insertAdjacentHTML("afterend", `<small class="y">★${n + 1} perk: <b>${spName(s, t[0])}</b> · ${spLabel(s, t)}</small>`);
    })(skAscModal)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view ? e() + "|sp" + rankOf(UI.skill) : e();
    })(viewSig)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.sp-panel{padding:10px 12px}.sp-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}.sp-head b{color:var(--orange)}.sp-head small{color:var(--yellow);font-weight:700}\n.sp-row{display:flex;align-items:center;gap:9px;padding:5px 0;border-top:1px solid rgba(0,0,0,.3);opacity:.55}.sp-row:first-child{border-top:0}\n.sp-row.got{opacity:1}.sp-row.next{opacity:1}.sp-row.next .sp-star{background:var(--orange);color:#000}\n.sp-star{flex:none;width:30px;text-align:center;font-size:.72rem;font-weight:700;color:#ffd84a;background:rgba(0,0,0,.35);border-radius:6px;padding:2px 0}\n.sp-txt{flex:1;display:flex;flex-direction:column;min-width:0}.sp-txt b{font-size:.84rem}.sp-txt small{font-size:.72rem;color:var(--muted)}\n.sp-tick{color:var(--green)}.sp-next{font-size:.64rem;text-transform:uppercase;color:var(--orange);letter-spacing:.05em}"),
    document.head.appendChild(e));
}
try {
  (recalc(), (UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext122.js
