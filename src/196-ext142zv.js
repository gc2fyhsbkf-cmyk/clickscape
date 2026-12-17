"use strict";
const GOAL_MIN = { day: 20, week: 180 },
  YOBS = { t: 0, n: {} };
function yObserve(e, t) {
  YOBS.n[e] = (YOBS.n[e] || 0) + t;
  const a = Date.now();
  if ((YOBS.t || (YOBS.t = a), a - YOBS.t >= 6e4)) {
    const e = (a - YOBS.t) / 6e4;
    S.yRate ||= {};
    for (const t of STATION_ORDER) {
      const a = (YOBS.n[t] || 0) / e;
      S.yRate[t] = null == S.yRate[t] ? a : 0.7 * S.yRate[t] + 0.3 * a;
    }
    ((YOBS.t = a), (YOBS.n = {}));
  }
}
function stRate(e) {
  if (S.yRate?.[e] > 0) return S.yRate[e];
  const t = ACTIONS[S.target?.[e]];
  if (!(t && t.hp > 0)) return 0;
  let a = ((M.rate?.[e] || 0) / t.hp) * 60;
  if (t.inp) for (const e in t.inp) a = Math.min(a, have(e) / t.inp[e] / GOAL_MIN.day);
  return a;
}
const gRound = (e) =>
  e < 50
    ? Math.max(1, Math.round(e))
    : e < 1e3
      ? 10 * Math.round(e / 10)
      : Math.round(e / Math.pow(10, Math.floor(Math.log10(e)) - 1)) * Math.pow(10, Math.floor(Math.log10(e)) - 1);
function goalAdvice(e) {
  const t = "week" === e,
    a = [],
    n = GOAL_MIN[e];
  try {
    const e = mealRate(),
      n = ACTIONS[S.target?.range],
      o = n?.out && Object.keys(n.out)[0];
    if (e > 0 && o && ITEMS[o]?.heal) {
      const i = FOODS.reduce((e, t) => e + have(t) * (ITEMS[t]?.heal || 0), 0) / (3600 * e),
        s = t ? 72 : 12;
      if (i < s) {
        const t = gRound(((s - i) * e * 3600) / ITEMS[o].heal);
        a.push({
          type: "make",
          key: o,
          n: t,
          icon: "🍳",
          text: `Cook ${fmt(t)} ${ITEMS[o].name}`,
          why: `Your crews eat ${fmt(3600 * e)} HP of food an hour; what's in the bank lasts ${i < 1 ? "under an hour" : Math.floor(i) + "h"}.`,
        });
        const l = n.inp && Object.keys(n.inp)[0];
        if (l && have(l) < t * (n.inp[l] || 1)) {
          const e = gRound(t * (n.inp[l] || 1) - have(l));
          a.push({
            type: "make",
            key: l,
            n: e,
            icon: "🎣",
            text: `Catch ${fmt(e)} ${ITEMS[l].name}`,
            why: `You'll need it to cook that ${ITEMS[o].name}.`,
          });
        }
      }
    }
  } catch (e) {}
  try {
    const e = { head: "full_helm", body: "platebody", legs: "platelegs", shield: "kiteshield", weapon: "scimitar" },
      t = metalLadder();
    let n = null;
    for (const [a, o] of Object.entries(e)) {
      const e = "weapon" === a ? "attack" : "defence",
        l = rankOf(e),
        smithable = (e) =>
          Object.values(ACTIONS).some((t) => t && !t.retired && "anvil" === t.st && t.out?.[e] && !t._lock && t.lvl <= LV.smithing),
        i = Object.keys(METAL_TIER)
          .filter(
            (a) =>
              null != t.gear[a] &&
              (t.gear[a] < l || (t.gear[a] === l && (t.lvl[a] || 1) <= LV[e])) &&
              ITEMS[`${a}_${o}`] &&
              smithable(`${a}_${o}`),
          )
          .sort((e, t) => METAL_TIER[t] - METAL_TIER[e])[0];
      if (!i) continue;
      const s = `${i}_${o}`,
        c = ITEMS[S.equip[a]],
        r = c ? itemTier(c) : 0;
      itemTier(ITEMS[s]) <= r + 0.5 || have(s) || ((!n || r < n.ct) && (n = { id: s, slot: a, ct: r, cur: c }));
    }
    n &&
      a.push({
        type: "make",
        key: n.id,
        n: 1,
        icon: "🛡️",
        text: `Smith 1 ${ITEMS[n.id].name}`,
        why: `Your ${n.slot} is ${n.cur ? n.cur.name : "empty"}; ${ITEMS[n.id].name} fits your star and you can make it.`,
      });
  } catch (e) {}
  try {
    const o = SKILL_ORDER.filter((e) => !COMBAT_SKILLS.includes(e) && (SKILL_STATIONS[e] || []).some((e) => ACTIONS[S.target?.[e]])).sort(
      (e, t) => 200 * rankOf(e) + LV[e] - (200 * rankOf(t) + LV[t]),
    )[0];
    if (o) {
      const e = (SKILL_STATIONS[o] || []).find((e) => ACTIONS[S.target?.[e]]),
        l = stRate(e),
        i = gRound(Math.max(t ? 100 : 10, l * n)),
        s = CH_TPL.find((t) => "yield" === t.type && t.key === e);
      a.push({
        type: "yield",
        key: e,
        n: i,
        icon: SKILLS[o].icon,
        text: s ? s.t.replace("{n}", fmt(i)) : `${STATIONS[e].verb} ${fmt(i)} times`,
        why: `${SKILLS[o].name} is your furthest-behind skill (★${rankOf(o)} level ${LV[o]}).`,
      });
    }
  } catch (e) {}
  try {
    const e = weaponTier(),
      n = MONSTERS.filter(
        (t) =>
          ["overworld", "bosshunter", "badlands", "gwd"].includes(t.area) &&
          !t.boss &&
          !t.needs &&
          !canFight(t) &&
          Math.abs(mTier(t) - e) <= 0.75,
      ).sort((t, a) => Math.abs(mTier(t) - e) - Math.abs(mTier(a) - e)),
      o = n[0];
    if (o) {
      const n = t ? 300 : 40;
      a.push({
        type: "kill",
        key: o.id,
        n: n,
        icon: o.icon || "⚔️",
        text: `Kill ${n} ${o.name}`,
        why: `A fair fight for your gear (both around ⚡${fmtPow(e)}).`,
      });
    }
  } catch (e) {}
  return (
    t &&
      a.push({
        type: "clue",
        key: "*",
        n: 3,
        icon: "🗺️",
        text: "Complete 3 treasure maps",
        why: "Maps pay out in your Transcendence's metals.",
      }),
    a
  );
}
function goalRow(e) {
  const t = Math.min(1, (e.prog || 0) / Math.max(1, e.n));
  return `<div class="gl-row ${e.done ? "done" : ""}"><span class="gl-ic">${e.done ? "✅" : e.icon || "📌"}</span><span class="gl-main"><b>${e.text}</b>${e.why && !e.done ? `<small class="muted">${e.why}</small>` : ""}<span class="gl-bar"><i style="width:${(100 * t).toFixed(1)}%"></i></span></span><small class="gl-n">${stk(e.prog || 0, e.n)}/${fmt(e.n)}</small></div>`;
}
function goalPanel() {
  try {
    ensureChallenges();
  } catch (e) {}
  const e = S.ch?.daily || [],
    t = S.ch?.weekly || [];
  return `<div class="hm-sec"><h3>TODAY</h3><small class="muted">new goals in ${(() => {
    const e = new Date(),
      t = new Date(e);
    t.setHours(24, 0, 0, 0);
    return `${Math.floor((t - e) / 36e5)}h ${Math.floor(((t - e) % 36e5) / 6e4)}m`;
  })()}</small></div><div class="hm-box gl-box">${e.map(goalRow).join("")}</div>\n    <div class="hm-sec"><h3>THIS WEEK</h3><small class="muted">bigger rewards</small></div><div class="hm-box gl-box">${t.map(goalRow).join("")}</div>`;
}
((makeChallenges = ((e) =>
  function (t, a, n) {
    const o = n > 1 ? "week" : "day";
    let l = [];
    try {
      l = goalAdvice(o)
        .slice(0, a)
        .map((e) => ({ ...e, prog: 0, done: !1, claimed: !1 }));
    } catch (e) {}
    if (l.length < a) {
      const o = e(t, a + 3, n).filter((e) => !l.some((t) => t.type === e.type && t.key === e.key));
      l = l.concat(o.slice(0, a - l.length));
    }
    return l;
  })(makeChallenges)),
  (doYield = ((e) =>
    function (t, a, n) {
      const o = a?.out ? Object.keys(a.out) : [],
        l = o.map((e) => have(e)),
        i = e.apply(this, arguments);
      try {
        o.forEach((e, t) => {
          const a = have(e) - l[t];
          a > 0 && track("make", e, a);
        });
      } catch (e) {}
      return i;
    })(doYield)),
  (track = ((e) =>
    function () {
      const t = e.apply(this, arguments);
      try {
        "yield" !== arguments[0] || OFF || yObserve(arguments[1], arguments[2] || 1);
      } catch (e) {}
      try {
        for (const e of ["daily", "weekly"])
          (S.ch?.[e] || []).forEach((t, a) => {
            t.done && !t.claimed && claimChallenge(e, a);
          });
      } catch (e) {}
      return t;
    })(track)),
  (hmReady = ((e) =>
    function (t) {
      const a = (t || []).filter((e) => !/📅|🧺|challenge reward|things? ready/i.test(e));
      let n = 0;
      try {
        n = S.plots.filter((e) => plotReady(e)).length;
      } catch (e) {}
      return (
        n &&
          a.push(
            `<div class="panel"><button class="btn small" data-act="skill" data-id="farming">🌱 ${n} crop${n > 1 ? "s" : ""} ready to harvest</button></div>`,
          ),
        e.call(this, a) + goalPanel()
      );
    })(hmReady)),
  (viewSig = ((e) =>
    function () {
      return "home" === UI.view
        ? e() +
            "|gl" +
            JSON.stringify(
              (S.ch?.daily || []).concat(S.ch?.weekly || []).map((e) => [Math.floor(((e.prog || 0) / Math.max(1, e.n)) * 50), e.done]),
            )
        : e();
    })(viewSig)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.gl-box{display:flex;flex-direction:column;gap:6px;padding:8px 10px!important}\n.gl-row{display:flex;gap:8px;align-items:center}.gl-row.done{opacity:.6}.gl-ic{font-size:1.2rem;width:26px;text-align:center}\n.gl-main{flex:1;display:flex;flex-direction:column;min-width:0}.gl-main small{font-size:.7rem;line-height:1.25}\n.gl-bar{height:5px;border-radius:3px;background:rgba(0,0,0,.4);overflow:hidden;margin-top:3px}.gl-bar i{display:block;height:100%;background:linear-gradient(90deg,#3fae5a,#8ee06a)}\n.gl-n{font-size:.7rem;opacity:.8;white-space:nowrap}"),
    document.head.appendChild(e));
}
gearBoot = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      if (S.ch && !S.ch.v2) {
        for (const e of ["daily", "weekly"])
          (S.ch[e] || []).forEach((t, a) => {
            t.done && !t.claimed && claimChallenge(e, a);
          });
        ((S.ch.day = null), (S.ch.week = null), (S.ch.v2 = 1), ensureChallenges());
      }
    } catch (e) {}
    return t;
  })(gearBoot);
//# sourceURL=ext142zv.js
