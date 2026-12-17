"use strict";
function battAdd(t, e) {
  try {
    if (OFF || BATT_CB.has(t)) return;
    const a = battOf(t),
      n = battCap(),
      l = a.e > 0;
    ((a.e = Math.min(n, a.e + e)),
      (a.hold = battNow() + 1e3 * (a.e >= n - 1 ? BATT_HOLD_FULL : BATT_HOLD)),
      l || (recalc(), (UI.force = !0)),
      battPaint());
  } catch (t) {}
}
battTapGain = ((t) =>
  function (e) {
    return t.apply(this, arguments) * ("thieve" === e ? 3 : 1);
  })(battTapGain);
const agiHiGet = (t) => (S.agiHiC ||= {})[t] || 0,
  agiObsLv = (t) => t?._L ?? t?.lvl ?? 1;
agiLoop = function (t) {
  const e = document.getElementById("agi-run");
  if (!e) return void (AGR.run = !1);
  const a = Math.min(0.05, AGR.last ? (t - AGR.last) / 1e3 : 0.016);
  AGR.last = t;
  const n = e.clientWidth || 300,
    l = e.clientHeight || 110;
  (e.width === 2 * n && e.height === 2 * l) || ((e.width = 2 * n), (e.height = 2 * l));
  const s = e.getContext("2d");
  s.setTransform(2, 0, 0, 2, 0, 0);
  const o = agWorld(),
    i = S.target.rooftop_course,
    r = ACTIONS[i],
    c = agiObsLv(r);
  AGR.rooftop_course !== i && ((AGR.rooftop_course = i), (AGR.score = 0), (AGR.hs = []), (AGR.spawn = 1));
  const h = 150 + 0.9 * (r?.lvl || 1) + Math.min(90, 1.5 * AGR.score);
  AGR.spd = AGR.spd ? AGR.spd + (h - AGR.spd) * Math.min(1, 1.5 * a) : h;
  const p = AGR.spd;
  AGR.jt += a;
  const A = AGR.hold && AGR.vy > 0 && AGR.jt < 0.26 ? 520 : 1500;
  if (
    ((AGR.vy -= A * a),
    (AGR.y = Math.max(0, AGR.y + AGR.vy * a)),
    0 === AGR.y && AGR.vy < 0 && (AGR.vy = 0),
    (AGR.t += a),
    (AGR.dist += p * a),
    (AGR.spawn -= a),
    (AGR.frame += (a * p) / 22),
    AGR.spawn <= 0)
  ) {
    const t = ["hurdle"];
    (c >= 30 && t.push("pit"), c >= 50 && t.push("double"), c >= 70 && t.push("wall"));
    const e = t[Math.floor(Math.random() * t.length)],
      a = Math.min(0.45, 0.15 + c / 300);
    if ("pit" === e) AGR.hs.push({ x: n + 10, pit: !0, h: 0, w: 22 + Math.random() * Math.min(26, c / 4), done: !1 });
    else if ("wall" === e) AGR.hs.push({ x: n + 10, h: 44 + 6 * Math.random(), w: 14, done: !1, wall: !0 });
    else if ("double" === e)
      (AGR.hs.push({ x: n + 10, h: 13 + 5 * Math.random(), w: 12, done: !1 }),
        AGR.hs.push({ x: n + 10 + 34 + 10 * Math.random(), h: 13 + 5 * Math.random(), w: 12, done: !1 }));
    else {
      const t = Math.random() < a;
      AGR.hs.push({ x: n + 10, h: t ? 34 + 6 * Math.random() : 13 + 6 * Math.random(), w: t ? 16 : 14 + 8 * Math.random(), done: !1 });
    }
    AGR.spawn = (0.7 + 0.9 * Math.random()) * ("double" === e ? 1.3 : 1) * Math.max(0.6, 1 - c / 400);
  }
  const f = l - 16;
  let u = 0;
  const fail = (t) => {
    ((t.done = !0), (t.hit = !0), (AGR.score = 0), (AGR.flash = 0.35));
    try {
      SFX.play("slip");
    } catch (t) {}
    floaterOn("#agi-run", t.pit ? "Fell in!" : "Oof!", "bad");
  };
  for (const t of AGR.hs)
    if (
      ((t.x -= p * a),
      !t.done && t.x < 50 && t.x + t.w > 43 && (t.pit ? AGR.y <= 0.5 : AGR.y < t.h - 3) && fail(t),
      !t.done && t.x + t.w < 40)
    ) {
      ((t.done = !0), AGR.score++);
      const e = (S.agiHiC ||= {});
      AGR.score > (e[i] || 0) && (e[i] = AGR.score);
      try {
        trialAgi(i, AGR.score);
      } catch (t) {}
      (AGR.score > (S.agiHi || 0) && (S.agiHi = AGR.score), (u += t.wall ? 4 : t.h > 26 || t.pit ? 3 : 2));
    }
  AGR.hs = AGR.hs.filter((t) => t.x > -60);
  const x = s.createLinearGradient(0, 0, 0, l);
  (x.addColorStop(0, o.sky[0]),
    x.addColorStop(1, o.sky[1]),
    (s.fillStyle = x),
    s.fillRect(0, 0, n, l),
    (AGR.flash = Math.max(0, AGR.flash - a)),
    drawDeco(s, n, l, f, o, AGR.t, AGR.dist),
    (s.fillStyle = o.ground),
    s.fillRect(0, f, n, l - f),
    (s.fillStyle = o.dirt));
  for (let t = -AGR.dist % 20; t < n; t += 20) s.fillRect(t, f + 6, 9, 2);
  for (const t of AGR.hs)
    if (t.pit)
      ((s.fillStyle = "#0c0a08"),
        s.fillRect(t.x, f, t.w, l - f),
        (s.fillStyle = "rgba(0,0,0,.35)"),
        s.fillRect(t.x - 2, f, 2, 4),
        s.fillRect(t.x + t.w, f, 2, 4));
    else if (t.wall) {
      ((s.globalAlpha = t.hit ? 0.5 : 1), (s.fillStyle = "#6a6a74"), s.fillRect(t.x, f - t.h, t.w, t.h), (s.fillStyle = "#4a4a54"));
      for (let e = f - t.h + 5; e < f; e += 7) s.fillRect(t.x, e, t.w, 1);
      s.fillStyle = "#c8c8d0";
      for (let e = t.x; e < t.x + t.w; e += 4)
        (s.beginPath(), s.moveTo(e, f - t.h), s.lineTo(e + 2, f - t.h - 5), s.lineTo(e + 4, f - t.h), s.fill());
      s.globalAlpha = 1;
    } else drawObs(s, t, f, o);
  for (const t of AGR.dust)
    ((t.t -= a),
      (t.x += t.vx * a),
      (t.y += t.vy * a),
      (s.fillStyle = `rgba(220,210,190,${Math.max(0, t.t)})`),
      s.fillRect(t.x, f - t.y, 3, 3));
  ((AGR.dust = AGR.dust.filter((t) => t.t > 0)),
    AGR.y <= 0 && Math.random() < 6 * a && AGR.dust.push({ x: 42, y: 1, vx: -40, vy: 10, t: 0.3 }),
    drawRunner(s, 40, f - AGR.y, AGR.frame, AGR.y > 0.5),
    AGR.flash > 0 && ((s.fillStyle = `rgba(220,40,30,${(0.6 * AGR.flash).toFixed(2)})`), s.fillRect(0, 0, n, l)));
  const G = document.getElementById("agi-sc");
  G && (G.textContent = AGR.score);
  const m = document.getElementById("agi-hi");
  (m && (m.textContent = agiHiGet(i)),
    requestAnimationFrame(agiLoop),
    u &&
      setTimeout(() => {
        try {
          battAdd("rooftop", 2 * BATT_TAP * u);
          const t = produce("rooftop_course", (M.tap.rooftop_course || 1) * u);
          floaterOn("#agi-run", t > 0 ? `+${fmtD(r.xp * t)} xp` : u > 2 ? "Big jump!" : "Hop!", "good");
        } catch (t) {}
      }, 0));
};
const XPM = {},
  XPM_T = {},
  xpVis = (t) => {
    try {
      const e = rankOf(t);
      return M.xp * (COMBAT_SKILLS.includes(t) ? M.cxp : SKILL_XP_RATE) * skillXpMult(t) * (e ? starMult(e) : 1);
    } catch (t) {
      return 1;
    }
  };
function xpHidden(t) {
  const e = Date.now(),
    a = t + "|" + LV[t] + "|" + rankOf(t);
  if (XPM_T[t]?.k === a && e - XPM_T[t].t < 3e3) return XPM[t];
  let n = 1;
  try {
    const e = S.xp[t],
      a = LV[t],
      l = OFF,
      s = S.stats.xpRun,
      o = S.lifetime.xp,
      i = recalc;
    ((OFF = !0), (recalc = () => {}), (S.xp[t] = 0));
    try {
      (gainXP(t, 1), (n = S.xp[t]));
    } finally {
      ((S.xp[t] = e), (LV[t] = a), (OFF = l), (recalc = i), (S.stats.xpRun = s), (S.lifetime.xp = o));
    }
    n /= Math.max(1e-300, xpVis(t));
  } catch (t) {
    n = 1;
  }
  return ((XPM[t] = n > 0 ? n : 1), (XPM_T[t] = { k: a, t: e }), XPM[t]);
}
const xpShow = (t, e) => fmtD(e * xpVis(t));
((xpProgress = ((t) =>
  function (e) {
    if (!e || PACE_CB.has(e) || !S?.xp) return t.apply(this, arguments);
    const a = LV[e],
      n = xpHidden(e);
    if (a >= MAX_LVL[e]) return [1, "MAX"];
    const l = xpT(e)[a],
      s = xpT(e)[a + 1];
    return [(S.xp[e] - l) / (s - l), `${fmt(Math.max(0, (S.xp[e] - l) / n))} / ${fmt((s - l) / n)} xp`];
  })(xpProgress)),
  (VIEWS.skill = ((t) =>
    function () {
      let e = t();
      const a = UI.skill;
      if (!a || PACE_CB.has(a)) return e;
      try {
        const t = document.createElement("template");
        ((t.innerHTML = e),
          t.content.querySelectorAll("[data-id]").forEach((t) => {
            const e = ACTIONS[t.dataset.id];
            if (!(e && e.xp > 0)) return;
            const n = t.querySelector(".ar-main small");
            if (!n) return;
            const l = `· ${fmtD(e.xp)} xp`;
            n.innerHTML.includes(l) && (n.innerHTML = n.innerHTML.replace(l, `· ${xpShow(a, e.xp)} xp`));
          }),
          (e = t.innerHTML),
          (e = e.replace(/(★\d+: levels need ×)[^ <]+( XP)/, (t, e, n) => `${e}${fmtD(1 / xpHidden(a))}${n}`)));
        const n = UI.curStation,
          l = ACTIONS[S.target?.[n]];
        if (l && l.xp > 0 && l.hp > 0) {
          const t = ((M.rate?.[n] || 0) / l.hp) * 60 * l.xp * xpVis(a);
          t > 0 && (e = e.replace(/(data-ipm="[^"]*"><\/span> per min)/, `$1 · <span class="y">~${fmtD(t)} xp/min</span>`));
        }
      } catch (t) {}
      return e;
    })(VIEWS.skill)),
  (actInfo = ((t) =>
    function (e) {
      const a = t.apply(this, arguments);
      try {
        const t = ACTIONS[e],
          a = STATIONS[t?.st]?.skill;
        a &&
          !PACE_CB.has(a) &&
          document.querySelectorAll("#modal small, #modal p").forEach((e) => {
            e.innerHTML = e.innerHTML.replace(/([\d.,]+[KMBT]?) XP each/g, (e, n) => {
              const l = Object.values(ACTIONS).find((e) => e && e.st === t.st && fmtD(e.xp) === n);
              return l ? `${xpShow(a, l.xp)} XP each` : e;
            });
          });
      } catch (t) {}
      return a;
    })(actInfo)));
{
  const fix = (t) => {
    try {
      const e = /^\+([\d.]+)(K|M|B|T)? xp$/.exec(t),
        a = "skill" === UI.view ? UI.skill : null;
      if (!e || !a || PACE_CB.has(a)) return t;
      const n = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[e[2]] || 1;
      return `+${fmtD(parseFloat(e[1]) * n * xpVis(a))} xp`;
    } catch (e) {
      return t;
    }
  };
  floater = ((t) =>
    function (e, a, n, ...l) {
      return t.call(this, e, a, "string" == typeof n ? fix(n) : n, ...l);
    })(floater);
}
//# sourceURL=ext142zg.js
