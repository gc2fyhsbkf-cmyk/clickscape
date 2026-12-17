"use strict";
(addStation(
  "field",
  { skill: "farming", name: "Fields", verb: "Grow", worker: "Farmhand", wicon: "🧑‍🌾", wbase: 35, upg: "Farmer's" },
  "fish",
),
  addStation(
    "pasture",
    { skill: "farming", name: "Pasture", verb: "Tend", worker: "Rancher", wicon: "🤠", wbase: 45, upg: "Rancher's" },
    "field",
  ),
  Object.assign(SK_POSE, { field: ["shovel", "chop", "leaf"], pasture: ["hand", "tap", "leaf"] }),
  (STATION_SFX.field ||= STATION_SFX.forest || "click"),
  (STATION_SFX.pasture ||= "click"));
const FARM_ST = ["field", "pasture"],
  farmR = (t) => Math.min(14, 5.5 + 0.12 * t) / 1.35,
  isHerb = (t) => "herb" === ITEMS[t]?.kind;
function farmAction(t) {
  const e = t.livestock ? "pasture" : "field",
    a = t.cropItem || t.id,
    s = t.id + "_seed";
  if (!ITEMS[a] || !ITEMS[s]) return;
  const i = (t.y[0] + t.y[1]) / 2,
    o = Math.max(1, Math.round(isHerb(a) ? i - 0.5 : i)),
    n = { [a]: o };
  for (const [e, a, s] of t.extra || []) ITEMS[e] && (n[e] = Math.max(1, Math.round((a + s) / 2)));
  const r = Math.round(10 * (t.pxp + t.hxp * o)) / 10;
  A7({
    id: ("field" === e ? "fa_" : "pa_") + t.id,
    st: e,
    name: t.name,
    lvl: t.lvl,
    xp: r,
    hp: Math.max(4, Math.round(r / farmR(t.lvl))),
    inp: { [s]: 1 },
    out: n,
    icon: a,
    crop: t.id,
  });
}
for (const t of CROPS) {
  const e = ITEMS[t.cropItem || t.id];
  t.livestock || "farm" !== e?.cat || e.halved || ((e.value = Math.max(1, Math.round(e.value / 2))), (e.halved = 1));
}
CROPS.forEach(farmAction);
for (const t of [...STATION_ACTIONS.field, ...STATION_ACTIONS.pasture]) {
  const e = Object.keys(t.inp)[0],
    a = SHOP.seeds.find((t) => t.id === e);
  if (!a) continue;
  const s = Object.entries(t.out).reduce((t, [e, a]) => t + (ITEMS[e]?.value || 0) * a, 0),
    i = Math.max(1, Math.round(0.4 * s));
  (a.base ?? a.price) > i && ((a.price = a.base = i), (ITEMS[e].value = Math.max(1, Math.round(i / 3))));
}
for (const t in _iconCache) delete _iconCache[t];
((doYield = ((t) =>
  function (e, a, s, i) {
    const o = t.apply(this, arguments);
    if (o > 0 && FARM_ST.includes(e)) {
      if (M.yield > 1)
        for (const t in a.out) {
          const e = rr(a.out[t] * o * (M.yield - 1));
          e && add(t, e);
        }
      S.lifetime.harvests = (S.lifetime.harvests || 0) + o;
      const t = S.fcon;
      if (t && a.crop === t.c && ((t.prog += o * Object.values(a.out)[0]), t.prog >= t.n)) {
        const t = 1 + Math.floor(LV.farming / 30);
        (add("seed_pack", t),
          gainXP("farming", (150 * LV.farming) / SKILL_XP_RATE / 10),
          OFF || toast(`🌱 Farming contract complete! You receive ${t} seed pack${t > 1 ? "s" : ""}.`, "pet", 5e3),
          (S.fcon = null));
      }
    }
    return o;
  })(doYield)),
  (recalc4 = ((t) =>
    function () {
      if ((t(), !S?.asc)) return;
      const e = Math.max(0.25, M.grow || 1);
      for (const t of FARM_ST) (null != M.rate[t] && (M.rate[t] /= e), null != M.tap?.[t] && (M.tap[t] /= e));
    })(recalc4)),
  (newContract = function () {
    const t = CROPS.filter((t) => !t.livestock && t.lvl <= LV.farming && t.lvl >= Math.max(1, LV.farming - 40) && ACTIONS["fa_" + t.id]),
      e = t[randInt(0, t.length - 1)] || CROPS[0];
    S.fcon = { c: e.id, n: Math.max(10, Math.round(10 + LV.farming / 3)), prog: 0 };
  }));
const seedPrice = (t) => SHOP.seeds.find((e) => e.id === t)?.price || (GE_SET.has(t) && !NOBUY.has(t) ? geBuyPrice(t) : 0);
let farmAsT = 0;
tickCore = ((t) =>
  function (e) {
    if (
      (t(e),
      S.lifetime.farmV2 || farmMigrate(),
      (farmAsT += e),
      !(farmAsT < 5) && ((farmAsT = 0), S.autoSupply && unlocked("autosupply") && "ironman" !== activeChal()))
    )
      for (const t of FARM_ST) {
        if (!S.autoSupply[t]) continue;
        const e = ACTIONS[S.target[t]];
        if (!e?.inp) continue;
        const a = Math.max(10, Math.ceil(((M.rate[t] || 0) / Math.max(1, e.hp)) * 60));
        for (const [t, s] of Object.entries(e.inp)) {
          const e = seedPrice(t),
            i = s * a - have(t);
          if (!e || i <= 0) continue;
          const o = Math.min(i, Math.floor((0.25 * S.coins) / e));
          o > 0 && ((S.coins -= o * e), add(t, o), (S.lifetime.autoSpent = (S.lifetime.autoSpent || 0) + o * e));
        }
      }
  })(tickCore);
const RETIRED_UPG = ["composter", "gardener", "greenhouse"],
  RETIRED_COST = Object.fromEntries(RETIRED_UPG.map((t) => [t, UPGRADES.find((e) => e.id === t)?.cost || 0]));
for (const t of RETIRED_UPG) {
  const e = UPGRADES.findIndex((e) => e.id === t);
  e >= 0 && UPGRADES.splice(e, 1);
}
function farmMigrate() {
  S.lifetime.farmV2 = 1;
  let t = 0,
    e = 0,
    a = 0;
  ((S.plots || []).forEach((a, s) => {
    a && (plotReady(a) ? (t += harvest(s) || 0) : (add(a.c + "_seed", 1), e++));
  }),
    (S.plots = []));
  const s = S.farmlands || [],
    i = s.reduce((t, e) => t + (e.hands || 0), 0) + (S.farmhands || 0);
  (s.forEach((t, e) => {
    a += flCost(e);
  }),
    (S.farmlands = []),
    (S.farmhands = 0));
  for (const t of RETIRED_UPG) S.upgrades?.[t] && ((a += RETIRED_COST[t]), delete S.upgrades[t]);
  const o = Math.min(i, "function" == typeof workerCap ? workerCap() : i);
  if ((o && (S.workers.field = (S.workers.field || 0) + o), a && (S.coins += a), ensureTargets(), recalc(), t + e + o + a > 0)) {
    const s = `🌾 Farming now works like every other skill: Fields and Pasture stations.${t ? ` Ready crops harvested (${fmt(t)}).` : ""}${e ? ` ${e} growing seed${e > 1 ? "s" : ""} returned.` : ""}${o ? ` ${o} farmhand${o > 1 ? "s" : ""} moved to the Fields.` : ""}${a ? ` 🪙${fmt(a)} refunded for farmlands and old farm upgrades.` : ""}`;
    OFF ? OFFLOG.push(s) : setTimeout(() => toast(s, "rare", 9e3), 1500);
  }
}
((farmTick = function () {}),
  (farmhandTick = function () {}),
  (farmlandTick = function () {}),
  (viewSkill = ((t) =>
    function () {
      let e = t();
      if (
        "farming" === UI.skill &&
        ((e = e
          .replace("Automatically buy cheap basic ingredients (vials, feathers, essence…)", "Automatically buy seeds from the seed shop")
          .replace(
            /Topping up cheap basic ingredients \(worth ≤ 🪙[^)]*\) from the Trading Post/,
            "Buying seeds from the seed shop as they run low",
          )),
        "field" === UI.curStation)
      ) {
        const t = S.fcon,
          a = t && CROP_BY_ID[t.c],
          s = `<div class="panel fcon"><h3>📜 Farming contract</h3>${t && a ? `<p class="small">Grow <b>${t.n} × ${a.name}</b> · ${fmt(Math.min(t.prog, t.n))}/${t.n}</p><div class="hpbar pp"><i style="width:${Math.min(100, (t.prog / t.n) * 100)}%"></i></div>` : '<p class="small">Take a contract from the Farming Guild: grow a set number of a crop for <b>seed packs</b> (rare seeds) and bonus XP.</p><button class="btn" data-act="fcon-new">Get a contract</button>'}</div>`;
        e = e.replace('<div class="list">', s + '<div class="list">');
      }
      if ("herb" === UI.curStation) {
        const t = ACTIONS[S.target.herb],
          a = t?.inp && Object.keys(t.inp).filter((e) => have(e) < t.inp[e] && CROPS.some((t) => (t.cropItem || t.id) === e));
        if (a?.length) {
          const t = CROPS.find((t) => (t.cropItem || t.id) === a[0]);
          e = e.replace(
            '<div class="list">',
            `<div class="panel small herb-hint">🌱 <b>${ITEMS[a[0]].name}</b> comes from Farming → ${t.livestock ? "Pasture" : "Fields"}${LV.farming < t.lvl ? ` (Farming ${t.lvl})` : ""}. <button class="btn small" data-act="farm-go" data-st="${t.livestock ? "pasture" : "field"}" data-id="${(t.livestock ? "pa_" : "fa_") + t.id}">Grow it</button></div><div class="list">`,
          );
        }
        e = e.replace('<div class="list">', beltPanel() + '<div class="list">');
      }
      return e;
    })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)),
  (viewSig = ((t) =>
    function () {
      return "skill" !== UI.view || ("farming" !== UI.skill && "brewing" !== UI.skill)
        ? t()
        : t() + JSON.stringify(S.fcon || {}) + (S.combat.pots || []).join();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="farm-go"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const a = e.dataset.st,
        s = ACTIONS[e.dataset.id];
      (s && LV.farming >= s.lvl && (S.target[a] = s.id),
        (UI.station.farming = a),
        go("skill", { skill: "farming" }),
        (UI.skill = "farming"),
        (UI.force = !0),
        render());
    },
    !0,
  ));
{
  const t = JOURNEY.find((t) => "farm" === t[0]);
  t && ((t[1] = "🌱 Grow a crop"), (t[2] = "Pick a crop in Farming → Fields and grow it. Herbs feed Herbalism."));
}
(SHOP.seeds.forEach((t) => {
  const e = CROP_BY_ID[t.id.replace(/_seed$/, "")];
  e?.livestock && (t.note = "Pasture");
}),
  PETS.snail && (PETS.snail.st = "field"));
const beltSlots = () => 3 + (LV.brewing >= 60 ? 1 : 0) + (LV.brewing >= 90 ? 1 : 0);
function beltPanel() {
  const t = S.combat.pots || [],
    e = beltSlots(),
    a = S.combat.boost || {},
    left = (t) => {
      const e = ITEMS[t]?.potion;
      return e ? Math.max(...Object.keys(e).map((t) => ("dragonward" === t ? a.dragonward || 0 : a[t]?.t || 0))) : 0;
    },
    s = Array.from({ length: e }, (e, a) => {
      const s = t[a];
      return s
        ? `<span class="belt-slot">${itemIcon(s)}<small>${fmt(have(s))}${left(s) > 0 ? ` · ${fmtTime(left(s))}` : ""}</small></span>`
        : '<span class="belt-slot empty">+</span>';
    }).join("");
  return `<div class="panel belt row-between small"><div><b>🧪 Potion belt</b> <small class="muted">· ${t.filter(Boolean).length}/${e} slots${e < 5 ? " · " + (3 === e ? "slot 4 at 60" : "slot 5 at 90") : ""}</small><div class="belt-row">${s}</div><small class="muted">Drinks automatically while you fight.</small></div><button class="btn small" data-act="gocombat" data-id="">Set up</button></div>`;
}
((potTick = ((t) =>
  function (e) {
    if (S.combat.fighting) return t(e);
  })(potTick)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="potset"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const a = e.dataset.id,
        s = beltSlots(),
        i = (S.combat.pots ||= []);
      for (; i.length < s;) i.push(null);
      const o = i.indexOf(a);
      if (o >= 0) i[o] = null;
      else {
        const t = i.findIndex((t, e) => !t && e < s);
        t < 0
          ? toast(
              `Your potion belt holds ${s} potions${s < 5 ? " (more slots at Herbalism 60 and 90)" : ""}. Tap one to remove it.`,
              "warn",
            )
          : (i[t] = a);
      }
      ((UI.force = !0), render());
    },
    !0,
  ),
  (viewCombat = ((t) =>
    function () {
      const e = beltSlots();
      return t().replace(
        /<h3>Potions <small class="muted">\(pick up to 3 to auto-drink; each lasts ([^)]*)\)<\/small><\/h3>/,
        (t, a) =>
          `<h3>🧪 Potion belt <small class="muted">(${e} slots${e < 5 ? ", more at Herbalism " + (3 === e ? 60 : 90) : ""} · drinks while you fight · each lasts ${a})</small></h3>`,
      );
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)));
const sigPct = (t) => {
    const e = 100 * (sigilPow(t) - 1);
    return e >= 100 ? `×${fmtD(sigilPow(t))}` : `+${e < 10 ? e.toFixed(1) : Math.round(e)}%`;
  },
  sigNext = (t) => {
    const e = S.asc.points || 0,
      a = sigilGain();
    return (100 * (Math.pow((1 + (e + a) / SIG.powDiv) / (1 + e / SIG.powDiv), SIG.powE[t]) - 1)).toFixed(1);
  };
((VIEWS.ascension = ((t) =>
  function () {
    return t()
      .replace(
        /sigils (&amp;|&) <b class="y">\+[^<]*<\/b> essence/g,
        `sigils <small class="muted">(+${sigNext("prod")}% more production & XP)</small>`,
      )
      .replace(/<small>production ×[^<]* · XP ×[^<]*<\/small>/, `<small>production ${sigPct("prod")} · XP ${sigPct("xp")}</small>`)
      .replace(/(<b>🔆 [^<]* sigils<\/b>)/, "$1")
      .replace(
        /(Next ascension: <b>\+[^<]*<\/b> sigils)/,
        '$1 <span class="muted">· each sigil adds a little production & XP, forever until you transcend</span>',
      );
  })(VIEWS.ascension)),
  (regroupMore = ((t) =>
    function (e) {
      return t(e).replace(/(ascensions) · [^<]*? essence/, `$1 · ${fmt(S.asc.points || 0)} sigils`);
    })(regroupMore)));
//# sourceURL=ext99.js
