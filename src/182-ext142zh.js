"use strict";
const PCAP = { base: 2, perTD: 1 },
  pcapMult = () => PCAP.base * Math.pow(PCAP.perTD, tcount());
function pcapFor(t) {
  const e = STATIONS[t]?.skill;
  if (!e || PACE_CB.has(e) || REFK_BUSY) return 1 / 0;
  const a = rankOf(e),
    s = e + "|" + a + "|" + tcount();
  if (!REFK_ST[s] && !refKit(e, a)) return 1 / 0;
  const n = REFK_ST[s]?.[t];
  return n > 0 ? n * pcapMult() : 1 / 0;
}
((recalc = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      if (!REFK_BUSY && S?.workers && M?.rate && ("undefined" == typeof BOOT_DEFER || !BOOT_DEFER.on)) {
        M.capped = {};
        for (const t of STATION_ORDER) {
          const e = pcapFor(t);
          M.rate[t] > e && ((M.capped[t] = M.rate[t] / e), (M.rate[t] = e));
        }
      }
    } catch (t) {}
    return e;
  })(recalc)),
  (VIEWS.skill = ((t) =>
    function () {
      let e = t();
      try {
        const t = UI.curStation;
        M.capped?.[t] &&
          (e = e.replace(
            /(data-ipm="[^"]*"><\/span> per min)/,
            `$1 · <span class="muted" title="Bonuses past this don't add speed">⛔ at the speed ceiling (${fmtD(pcapMult())}× the star's kit)</span>`,
          ));
      } catch (t) {}
      return e;
    })(VIEWS.skill)));
const EST2 = [
    ["hall", "🏛️", "Great hall", (t) => `All stations +${10 * t}% speed`, 5, 1e9],
    ["library", "📚", "Library", (t) => `All XP +${5 * t}%`, 5, 1e9],
    ["vault", "💰", "Treasury", (t) => `Selling +${5 * t}%`, 5, 1e9],
    ["mess", "🍲", "Mess hall", (t) => `Workers eat ${10 * t}% less · food bag +${2 * t} slots`, 5, 5e8],
    ["barracks", "🛡️", "Barracks", (t) => `Combat damage +${4 * t}% · rare drops +${4 * t}%`, 5, 1e9],
    ["capacitor", "🔋", "Capacitor", (t) => `Skill batteries hold +${15 * t} minutes`, 4, 5e8],
  ],
  est2 = () => (S.lifetime.estate2 ||= {}),
  est2Lvl = (t) => S?.lifetime?.estate2?.[t] || 0,
  est2Cost = (t, e) => Math.round(t[5] * Math.pow(4, e)),
  est2Open = () => tcount() > 0 || apoCount() > 0;
function est2Migrate() {
  if (!S?.lifetime || S.lifetime.estate2v) return;
  let t = 0;
  try {
    for (const [e, , , ,] of ESTATE) {
      const a = S.lifetime.estate?.[e] || 0;
      for (let e = 0; e < a; e++) t += Math.max(5e5 * Math.pow(2.2, e), 0);
    }
  } catch (t) {}
  try {
    for (const e of HOUSE) {
      const a = S.house?.[e.id] || 0;
      for (let s = 0; s < a; s++) t += houseCost(e, s);
    }
  } catch (t) {}
  ((S.lifetime.estate = {}),
    (S.house = {}),
    (S.lifetime.estate2v = 1),
    t > 0 &&
      ((S.coins += Math.round(t)),
      setTimeout(() => {
        try {
          toast(
            `🏛️ The house rooms and old Estate are replaced by a short Estate (after your first Transcendence). 🪙${fmt(t)} spent on them came back.`,
            "rare",
            8e3,
          );
        } catch (t) {}
      }, 3e3)));
}
function est2Panel() {
  return est2Open()
    ? `<div class="panel estate"><h3>🏛️ Estate <small class="muted">· kept forever</small></h3><div class="list">${EST2.map((t) => {
        const [e, a, s, n, r] = t,
          o = est2Lvl(e),
          l = est2Cost(t, o),
          c = o >= r;
        return `<div class="upg ${o ? "got" : ""}"><div class="upg-icon"><span class="emo">${a}</span></div><div class="upg-main"><b>${s} <small class="muted">${o}/${r}</small></b><small>${n(o || 1)}${!c && o ? ` → next: ${n(o + 1)}` : ""}</small></div>${c ? '<span class="y">MAX</span>' : `<button class="btn ${S.coins >= l ? "" : "disabled"}" data-act="est2-buy" data-id="${e}">🪙${fmt(l)}</button>`}</div>`;
      }).join("")}</div></div>`
    : '<div class="panel estate"><h3>🏛️ Estate</h3><p class="muted">🔒 Opens after your first Transcendence: six big, permanent upgrades for the end game.</p></div>';
}
((estateLvl = function (t) {
  return { capacitor: 3 * est2Lvl("capacitor"), larder: est2Lvl("mess"), mess: 5 * est2Lvl("mess") }[t] || 0;
}),
  (recalc4 = ((t) =>
    function () {
      if ((t.apply(this, arguments), !S?.lifetime?.estate2)) return;
      const e = S.lifetime.estate2;
      if (e.hall)
        for (const t of STATION_ORDER)
          (void 0 !== M.rate[t] && (M.rate[t] *= 1 + 0.1 * e.hall), void 0 !== M.tap?.[t] && (M.tap[t] *= 1 + 0.1 * e.hall));
      (e.library && (M.xp *= 1 + 0.05 * e.library),
        e.vault && (M.sell *= 1 + 0.05 * e.vault),
        e.barracks && ((M.dmg *= 1 + 0.04 * e.barracks), (M.luck *= 1 + 0.04 * e.barracks)));
    })(recalc4)),
  (VIEWS.house = function () {
    return subHead("🏛️ Estate", "menu") + est2Panel() + ("function" == typeof cosmeticPanel ? cosmeticPanel() : "");
  }),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="est2-buy"]');
      if (!e) return;
      t.stopImmediatePropagation();
      const a = EST2.find((t) => t[0] === e.dataset.id);
      if (!a || !est2Open()) return;
      const s = est2Lvl(a[0]),
        n = est2Cost(a, s);
      if (!(s >= a[4])) {
        if (S.coins < n) return toast("Not enough coins.", "warn");
        ((S.coins -= n), (est2()[a[0]] = s + 1), recalc(), (UI.force = !0), render(), toast(`${a[1]} ${a[2]} → level ${s + 1}`, "rare"));
      }
    },
    !0,
  ),
  (load = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        est2Migrate();
      } catch (t) {}
      return e;
    })(load)));
const QTY_U = [
  [1e21, "Sx", "q-sx"],
  [1e18, "Qi", "q-qi"],
  [1e15, "Qu", "q-qu"],
  [1e12, "T", "q-t"],
  [1e9, "B", "q-b"],
];
((qtyText = ((t) =>
  function (e) {
    for (const [t, a] of QTY_U)
      if (e >= t) {
        const s = e / t;
        return (s < 10 ? Math.floor(10 * s) / 10 : Math.floor(s)) + a;
      }
    return t.apply(this, arguments);
  })(qtyText)),
  (qtyClass = ((t) =>
    function (e) {
      for (const [t, , a] of QTY_U) if (e >= t) return "q-m " + a;
      return t.apply(this, arguments);
    })(qtyClass)));
{
  const t = document.createElement("style");
  ((t.textContent =
    ".q-m.q-b{color:#5ab4ff!important}.q-m.q-t{color:#ff9a2e!important}.q-m.q-qu{color:#c77dff!important}.q-m.q-qi{color:#ff5a5a!important}.q-m.q-sx{color:#ff7ad9!important}"),
    document.head.appendChild(t));
}
const XP_BOOST_CAP = 1.5;
function capEta(t) {
  const e = UI.curStation;
  if (!e || STATIONS[e]?.skill !== t || LV[t] >= MAX_LVL[t]) return null;
  const a = (STATION_ACTIONS[e] || []).filter(
      (t) => t && !t._lock && !t.retired && !t.star && t.xp > 0 && t.hp > 0 && "number" == typeof t.lvl && canMakeOne(t),
    ),
    best = (t) => {
      let e = 0;
      for (const s of a) s.lvl <= t && (e = Math.max(e, s.xp / s.hp));
      return e;
    },
    s = 60 * (M.rate?.[e] || 0) * xpVis(t) * xpHidden(t);
  if (!(s > 0)) return null;
  const n = rankOf(t),
    r = n ? XPC_F[Math.min(n, XPC_F.length - 1)] : null,
    f = (t) => (r && r[Math.min(t, r.length - 1)] > 0 ? r[Math.min(t, r.length - 1)] : 1),
    o = LV[t],
    l = f(o);
  let c = 0;
  for (let e = o; e < MAX_LVL[t]; e++) {
    const a = best(e);
    if (!(a > 0)) return null;
    c += (e === o ? XP_TABLE[e + 1] - S.xp[t] : XP_TABLE[e + 1] - XP_TABLE[e]) / ((s * a * f(e)) / l);
  }
  return 60 * c;
}
((recalc = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      if (!REFK_BUSY && M && ("undefined" == typeof BOOT_DEFER || !BOOT_DEFER.on) && ((M.xpRaw = M.xp), M.xp > 1.5 && (M.xp = 1.5), M.tap))
        for (const t of STATION_ORDER) {
          const e = pcapFor(t);
          isFinite(e) && M.tap[t] > 2 * e && (M.tap[t] = 2 * e);
        }
    } catch (t) {}
    return e;
  })(recalc)),
  (VIEWS.skill = ((t) =>
    function () {
      let e = t();
      const a = UI.skill;
      if (!a || PACE_CB.has(a)) return e;
      try {
        const t = capEta(a);
        null != t &&
          (e = e.replace(
            /(<span class="y">~[^<]* xp\/min<\/span>)/,
            `$1 · <span class="muted">⏱ ~${fmtTime(t)} to level ${MAX_LVL[a]}</span>`,
          ));
      } catch (t) {}
      return e;
    })(VIEWS.skill)));
//# sourceURL=ext142zh.js
