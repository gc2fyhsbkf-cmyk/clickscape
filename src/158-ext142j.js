"use strict";
const BATT_BUFF = 0.25,
  BATT_TAP = 6,
  BATT_HOLD = 60,
  BATT_HOLD_FULL = 60;
try {
  ESTATE.push(["capacitor", "🔋", "Capacitor", "Skill batteries hold +5 minutes", 12]);
} catch (t) {}
const battCap = () => 3600 + 300 * ("function" == typeof estateLvl ? estateLvl("capacitor") : 0),
  battNow = () => SIMNOW || Date.now(),
  battOf = (t) => ((S.batt ||= {})[t] ||= { e: 0, hold: 0 }),
  battOn = (t) => (S?.batt?.[t]?.e || 0) > 0,
  BATT_CB = new Set(["attack", "strength", "defence", "health", "ranged", "magic", "bosshunter"]);
function battTapGain(t) {
  const e = STATIONS[t]?.tool,
    n = e && ITEMS[S.equip?.[e]],
    o = n?.mult || 1;
  return 6 * Math.min(3, 1 + 0.12 * Math.max(0, o - 1));
}
((tapStation = ((t) =>
  function (e) {
    const n = t.apply(this, arguments);
    try {
      const t = STATIONS[e]?.skill;
      if (!t || BATT_CB.has(t) || OFF) return n;
      if ("thieve" === e && Date.now() < (UI.stunUntil || 0)) return n;
      const o = battOf(t),
        a = battCap(),
        i = o.e > 0;
      ((o.e = Math.min(a, o.e + battTapGain(e))), (o.hold = battNow() + 1e3 * (o.e, 60)), i || (recalc(), (UI.force = !0)), battPaint());
    } catch (t) {}
    return n;
  })(tapStation)),
  (recalc4 = ((t) =>
    function () {
      if ((t.apply(this, arguments), M?.rate && S?.batt))
        for (const t of STATION_ORDER) {
          const e = STATIONS[t]?.skill;
          e && battOn(e) && (void 0 !== M.rate[t] && (M.rate[t] *= 1.25), void 0 !== M.tap?.[t] && (M.tap[t] *= 1.25));
        }
    })(recalc4)),
  (tickCore = ((t) =>
    function (e) {
      if ((t(e), !S?.batt)) return;
      let n = !1;
      const o = battNow();
      for (const t in S.batt) {
        const a = S.batt[t];
        a.e > 0 && (o < (a.hold || 0) || ((a.e = Math.max(0, a.e - (e || 0))), 0 === a.e && (n = !0)));
      }
      if (n) {
        try {
          recalc();
        } catch (t) {}
        UI.force = !0;
      }
    })(tickCore)));
const BATT_STOPS = [
  [0, [74, 186, 74]],
  [0.33, [232, 212, 64]],
  [0.62, [240, 140, 40]],
  [0.86, [216, 48, 40]],
  [1, [122, 14, 18]],
];
function battColor(t, e) {
  let n = BATT_STOPS[0],
    o = BATT_STOPS[BATT_STOPS.length - 1];
  for (let e = 0; e < BATT_STOPS.length - 1; e++)
    if (t >= BATT_STOPS[e][0] && t <= BATT_STOPS[e + 1][0]) {
      ((n = BATT_STOPS[e]), (o = BATT_STOPS[e + 1]));
      break;
    }
  const a = (t - n[0]) / Math.max(1e-6, o[0] - n[0]);
  return `rgb(${n[1].map((t, n) => Math.round((t + (o[1][n] - t) * a) * (e ? 0.62 : 1))).join(",")})`;
}
const battMin = (t) => Math.ceil((S.batt?.[t]?.e || 0) / 60);
function battInfo(t) {
  const e = S.batt?.[t] || { e: 0, hold: 0 },
    n = battCap(),
    o = Math.min(1, e.e / n),
    a = battNow() < (e.hold || 0);
  return {
    f: o,
    held: a,
    col: battColor(o, e.e > 0 && !a),
    min: battMin(t),
    holdMin: Math.ceil(Math.max(0, (e.hold || 0) - battNow()) / 6e4),
  };
}
function battPaint() {
  if ("skill" === UI.view) {
    const t = UI.curStation,
      e = STATIONS[t]?.skill;
    if (!e || BATT_CB.has(e)) return;
    const n = battInfo(e);
    (document.querySelectorAll(`[data-prog="${t}"]`).forEach((t) => {
      t.style.background = n.f > 0 ? `linear-gradient(90deg, ${n.col}, ${battColor(Math.min(1, n.f + 0.08), !n.held && n.f > 0)})` : "";
    }),
      document.querySelectorAll("[data-batt]").forEach((t) => {
        ((t.textContent = n.f > 0 ? `🔋 +25% · ${n.min} min` : "🔋 tap to charge"), (t.style.color = n.f > 0 ? n.col : ""));
      }));
  } else
    "skills" === UI.view &&
      document.querySelectorAll(".skill-cell[data-id]").forEach((t) => {
        const e = t.dataset.id;
        if (BATT_CB.has(e)) return;
        let n = t.querySelector(".batt-ring");
        const o = battInfo(e);
        o.f
          ? (n || ((n = document.createElement("i")), (n.className = "batt-ring"), t.appendChild(n)),
            (n.style.background = `conic-gradient(${o.col} ${Math.round(360 * o.f)}deg, rgba(0,0,0,.35) 0)`),
            (n.title = `${o.min} min of +25%`))
          : n?.remove();
      });
}
(setInterval(() => {
  try {
    document.hidden || battPaint();
  } catch (t) {}
}, 500),
  (VIEWS.skill = ((t) =>
    function () {
      const e = t(),
        n = UI.curStation,
        o = STATIONS[n]?.skill;
      if (!o || BATT_CB.has(o)) return e;
      const a = document.createElement("template");
      a.innerHTML = e;
      const i = a.content.querySelector(`.stage[data-tap="${n}"]`) || a.content.querySelector(".stage");
      if (!i) return e;
      const c = i.querySelectorAll(".stage-sub"),
        r = c[c.length - 1];
      return r
        ? (r.insertAdjacentHTML("beforeend", ' <span class="batt-chip" data-batt></span>'), setTimeout(battPaint, 0), a.innerHTML)
        : e;
    })(VIEWS.skill)),
  (render = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        battPaint();
      } catch (t) {}
      return e;
    })(render)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.batt-chip{display:inline-block;font-weight:700;font-size:.85em}\n.skill-cell{position:relative}\n.batt-ring{position:absolute;top:4px;right:4px;width:12px;height:12px;border-radius:50%;box-shadow:0 0 0 1.5px rgba(0,0,0,.6);pointer-events:none}\n.bar.big i[data-prog]{transition:width .1s linear, background .4s}"),
    document.head.appendChild(t));
}
const CB_RANGE = 170;
function hdrFresh(t, e) {
  if (t.dataset.init) return !1;
  t.dataset.init = "1";
  const n = t.style.transition;
  return ((t.style.transition = "none"), t.style.setProperty("--cp", e), t.offsetHeight, (t.style.transition = n), !0);
}
((cbhApply = function () {
  cbhRaf = 0;
  const t = document.querySelector(".cb-sticky");
  if (!t) return void (HDR.cb.on = !1);
  const e = document.querySelector("main");
  if (!e) return;
  const n = t.previousElementSibling,
    o = n ? n.getBoundingClientRect().bottom - e.getBoundingClientRect().top + e.scrollTop : 0,
    a = e.scrollTop - Math.max(0, o - 8),
    i = HDR.cb;
  let c;
  if (i.on) e.scrollTop <= 2 ? ((i.on = !1), (c = 0)) : (c = 1);
  else {
    const t = Math.max(0, Math.min(1, a / 170));
    ((c = t * t * (3 - 2 * t)), t >= 1 && (i.on = !0));
  }
  try {
    hdrMeasure(t);
  } catch (t) {}
  const r = c.toFixed(3);
  hdrFresh(t, r) || t.style.setProperty("--cp", r);
}),
  (skhApply = ((t) =>
    function () {
      const e = document.querySelector(".sk-sticky2");
      if (e && !e.dataset.init) {
        e.dataset.init = "1";
        const n = e.style.transition;
        e.style.transition = "none";
        const o = t.apply(this, arguments);
        return (e.offsetHeight, (e.style.transition = n), o);
      }
      return t.apply(this, arguments);
    })(skhApply)),
  window.addEventListener(
    "click",
    (t) => {
      if (!t.target.closest('[data-act="ctab"]')) return;
      const n = document.querySelector("main"),
        o = HDR.cb.on;
      setTimeout(() => {
        try {
          const t = document.querySelector(".cb-sticky");
          if (!n || !t) return;
          const e = t.previousElementSibling,
            a = e ? e.getBoundingClientRect().bottom - n.getBoundingClientRect().top + n.scrollTop : 0;
          ((n.scrollTop = o ? Math.max(0, a - 8) + 170 + 2 : 0), (HDR.cb.on = o), cbhApply());
        } catch (t) {}
      }, 0);
    },
    !0,
  ));
{
  const t = document.createElement("style");
  ((t.textContent = ".cb-sticky{transition:--cp .12s linear}"), document.head.appendChild(t));
}
try {
  recalc();
} catch (t) {}
//# sourceURL=ext142j.js
