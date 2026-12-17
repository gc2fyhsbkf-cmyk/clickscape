"use strict";
const freshAccount = () => !lifeAsc() && !tcount() && !apoCount();
((relicNeed = ((n) =>
  function (t) {
    return freshAccount() ? 1e9 : n(t);
  })(relicNeed)),
  (relicPanel = ((n) =>
    function () {
      return freshAccount() ? '<div class="panel small muted">🔮 Relics unlock after your first ascension.</div>' : n();
    })(relicPanel)),
  (recalc4 = ((n) =>
    function () {
      if ((n(), !S?.asc)) return;
      const t = workerCap();
      for (const n of STATION_ORDER) {
        const e = S.workers[n] || 0;
        e > t && M.rate[n] && (M.rate[n] *= t / e);
      }
    })(recalc4)));
const omenPow = () => 1 + 0.05 * Math.min(40, S.asc?.count || 0) + 0.5 * tcount() + apoCount();
function scaledOmen(n, t) {
  const e = n.id + "@" + t.toFixed(2);
  let a = OMENS.find((n) => n.id === e);
  if (a) return a;
  const sc = (n) => ("number" == typeof n ? Math.pow(n, t) : n);
  a = { ...n, id: e, base: n.id, pow: t, st: n.st ? Object.fromEntries(Object.entries(n.st).map(([n, t]) => [n, sc(t)])) : void 0 };
  for (const t of ["grow", "luck", "xp", "sell", "dmg", "cxp", "crew", "mdmg", "coins", "hurt"]) n[t] && (a[t] = sc(n[t]));
  return ((a.desc = t > 1.01 ? `${n.desc} (intensity ×${t.toFixed(2)})` : n.desc), OMENS.push(a), a);
}
const BASE_OMENS = OMENS.filter((n) => !n.base);
rollOmen = function () {
  ((S.omen = null),
    (S.omenOffer = freshAccount()
      ? null
      : [...BASE_OMENS]
          .sort(() => rnd() - 0.5)
          .slice(0, 3)
          .map((n) => n.id)));
};
const omenBonus = () => {
  const n = omen();
  return n ? 0.25 * (n.pow || 1) : 0;
};
function omenOfferPanel() {
  if (!S.omenOffer?.length) return "";
  const n = omenPow();
  return `<div class="panel glow omen-offer"><h3>🔮 Choose an omen for this run <small class="muted">· optional</small></h3><p class="small">Omens bend the world for one run. Run with one for <b>+${Math.round(25 * n)}% sigils</b>. They grow stronger the deeper you go.</p>\n    <div class="list">${S.omenOffer
    .map((t) => {
      const e = scaledOmen(
        OMENS.find((n) => n.id === t),
        n,
      );
      return `<div class="upg"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name}</b><small>${e.desc}</small></div><button class="btn" data-act="omen-pick" data-id="${e.id}">Choose</button></div>`;
    })
    .join("")}</div>\n    <button class="btn" data-act="omen-pick" data-id="">No omen this run</button></div>`;
}
((sigilGain = ((n) =>
  function () {
    return Math.floor(n() * (1 + omenBonus()));
  })(sigilGain)),
  (viewSkills = ((n) =>
    function () {
      const t = n();
      return S.omenOffer?.length ? omenOfferPanel() + t : t;
    })(viewSkills)),
  (viewAscension = ((n) =>
    function () {
      return n().replace('<div class="ctabs asc-tabs">', omenOfferPanel() + '<div class="ctabs asc-tabs">');
    })(viewAscension)),
  (VIEWS.skills = ((n) =>
    function () {
      return rebrand(n());
    })(viewSkills)),
  (VIEWS.ascension = ((n) =>
    function () {
      return rebrand(n());
    })(viewAscension)));
for (const n of ASC_PERKS)
  if (n.max > 1 && !n.endless) {
    const t = n.cost;
    n.cost = (n) => Math.round(t(n) * Math.pow(2, n));
  }
([
  {
    id: "might",
    icon: "💪",
    name: "Ascendant might",
    max: 9999,
    endless: !0,
    cost: (n) => Math.round(100 * Math.pow(1.45, n)),
    desc: (n) => `All production +${10 * n}%`,
  },
  {
    id: "insightx",
    icon: "🧠",
    name: "Ascendant insight",
    max: 9999,
    endless: !0,
    cost: (n) => Math.round(120 * Math.pow(1.45, n)),
    desc: (n) => `All XP +${10 * n}%`,
  },
].forEach((n) => {
  ASC_PERKS.some((t) => t.id === n.id) || ASC_PERKS.push(n);
}),
  (recalc4 = ((n) =>
    function () {
      if ((n(), !S?.asc)) return;
      const t = 1 + 0.1 * perk("might"),
        e = 1 + 0.1 * perk("insightx");
      for (const n of STATION_ORDER) ((M.rate[n] *= t), (M.tap[n] *= t));
      M.xp *= e;
    })(recalc4)));
const FL_MAX = 6,
  flCost = (n) => Math.round(1e5 * Math.pow(10, n)),
  flHandCost = (n, t, e = 1) => Math.ceil((5e3 * (1 + t) * Math.pow(1.35, n.hands) * (Math.pow(1.35, e) - 1)) / 0.35),
  flCrops = () => CROPS.filter((n) => !n.livestock && LV.farming >= n.lvl),
  flYield = (n) => ((n.y[0] + n.y[1]) / 2) * M.yield * farmMult() * (1 + 0.2 * fhN());
let flAcc = {};
function flCps(n, t) {
  return (1.5 * Math.pow(n.hands, 0.75)) / Math.max(10, t.time * M.grow);
}
function farmlandTick(n) {
  (S.farmlands || []).forEach((t, e) => {
    const a = CROP_BY_ID[t.crop];
    if (!a || !t.hands) return;
    const s = (flAcc[e] || 0) + flCps(t, a) * n;
    let o = Math.floor(s);
    if (((flAcc[e] = s - o), !o)) return;
    const i = a.id + "_seed";
    if (have(i) < o) {
      const n = SHOP.seeds.find((n) => n.id === i),
        t = o - have(i);
      n && S.coins >= n.price * t * 2 && ((S.coins -= n.price * t), add(i, t));
    }
    if (((o = Math.min(o, have(i))), !o)) return void (t.idle = !0);
    ((t.idle = !1), remove(i, o));
    const l = Math.max(1, Math.round(o * flYield(a)));
    (add(a.cropItem || a.id, l),
      logItem(a.cropItem || a.id, l),
      gainXP("farming", (a.pxp + (a.hxp * l) / o) * o * 0.5),
      (t.made = (t.made || 0) + l));
  });
}
function farmlandPanel() {
  const n = S.farmlands || [],
    e = (flCrops(), workerCap());
  return `<div class="panel"><h3>🌾 Farmlands <small class="muted">· whole fields worked by hired hands, kept through ascension</small></h3>\n    <p class="small muted">Pick any crop you can grow (herbs too), hire hands, and the field produces non-stop, buying seeds from the shop as it goes. More hands = faster harvests.</p>\n    <div class="list">${
    n
      .map((n, t) => {
        const a = CROP_BY_ID[n.crop],
          s = a && n.hands ? 60 * flYield(a) * flCps(n, a) : 0;
        return `<div class="upg"><div class="upg-icon">${a ? itemIcon(a.cropItem || a.id) : "🟫"}</div><div class="upg-main"><b>Farmland ${t + 1}: ${a ? a.name : "nothing planted"}</b>\n      <small>🧑‍🌾 ${n.hands}/${e} hands · ${a && n.hands ? `≈${fmtD(s)}/min` : "needs a crop and hands"}${n.idle ? ' · <span class="cb-red">out of seeds</span>' : ""}</small>\n      <div class="shop-btns"><button class="btn small" data-act="fl-crop" data-i="${t}" data-d="-1">◀</button><button class="btn small" data-act="fl-crop" data-i="${t}" data-d="1">▶ crop</button>\n      <button class="btn small ${S.coins < flHandCost(n, t) || n.hands >= e ? "poor" : ""}" data-act="fl-hand" data-i="${t}" data-k="1">+1 hand 🪙${fmt(flHandCost(n, t))}</button><button class="btn small ${n.hands + 10 > e ? "poor" : ""}" data-act="fl-hand" data-i="${t}" data-k="10">+10</button></div></div></div>`;
      })
      .join("") || '<p class="muted small">No farmland yet.</p>'
  }</div>${n.length < 6 ? `<button class="btn ${S.coins < flCost(n.length) ? "poor" : ""}" data-act="fl-buy">Buy farmland ${n.length + 1} · 🪙${fmt(flCost(n.length))}</button>` : ""}</div>`;
}
function boot26() {
  (boot25(),
    freshAccount() && S.omen && !S.lifetime.omenFix && ((S.omen = null), (S.omenOffer = null)),
    (S.lifetime.omenFix = 1),
    recalc(),
    (UI.force = !0),
    render());
}
((tickCore = ((n) =>
  function (t) {
    (n(t), farmlandTick(t));
  })(tickCore)),
  (viewFarming = ((n) =>
    function () {
      return n().replace('<div class="plots', farmlandPanel() + '<div class="plots');
    })(viewFarming)),
  (ascend = ((n) =>
    function () {
      const t = S,
        e = t.farmlands,
        a = t.farmhands;
      (n(), S !== t && ((S.farmlands = e), (S.farmhands = Math.floor((a || 0) / 2)), rollOmen(), recalc()));
    })(ascend)),
  document.addEventListener(
    "click",
    (n) => {
      const t = n.target.closest("[data-act]");
      if (!t) return;
      const e = t.dataset.act;
      if (!["omen-pick", "fl-buy", "fl-crop", "fl-hand"].includes(e)) return;
      n.stopImmediatePropagation();
      const a = (S.farmlands ||= []);
      if ("omen-pick" === e)
        ((S.omen = t.dataset.id || null),
          (S.omenOffer = null),
          recalc(),
          toast(S.omen ? `${omen().icon} ${omen().name} hangs over this run.` : "No omen this run."));
      else if ("fl-buy" === e) {
        const n = flCost(a.length);
        if (a.length >= 6) return;
        S.coins < n
          ? toast("You don't have enough coins.", "warn")
          : ((S.coins -= n), a.push({ crop: null, hands: 0 }), toast("🌾 New farmland bought.", "rare"));
      } else if ("fl-crop" === e) {
        const n = a[+t.dataset.i],
          e = flCrops();
        if (!e.length) return;
        let s = e.findIndex((t) => t.id === n.crop);
        ((s = (s + +t.dataset.d + e.length) % e.length), (n.crop = e[s].id));
      } else if ("fl-hand" === e) {
        const n = +t.dataset.i,
          e = a[n],
          s = Math.min(+t.dataset.k, workerCap() - e.hands),
          o = flHandCost(e, n, s);
        s <= 0
          ? toast(`Farmland ${n + 1} is full (${workerCap()} hands).`, "warn")
          : S.coins < o
            ? toast("You don't have enough coins.", "warn")
            : ((S.coins -= o), (e.hands += s));
      }
      ((UI.force = !0), render(), liveUpdate());
    },
    !0,
  ),
  (viewSig = ((n) =>
    function () {
      return ("skill" === UI.view && "farming" === UI.skill) || "skills" === UI.view
        ? n() + JSON.stringify(S.farmlands || []) + JSON.stringify(S.omenOffer || "") + S.omen
        : n();
    })(viewSig)));
//# sourceURL=ext26.js
