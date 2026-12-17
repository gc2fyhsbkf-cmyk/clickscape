"use strict";
{
  const ren = (e) => ("string" == typeof e ? e.replace(/Ronvijk/g, "Ronbark").replace(/Primal Golem/g, "Gold Steel Golem") : e);
  for (const e in ITEMS) ITEMS[e].name = ren(ITEMS[e].name);
  for (const e of MONSTERS) e.name = ren(e.name);
  for (const e in SOURCES) Array.isArray(SOURCES[e]) && (SOURCES[e] = SOURCES[e].map(ren));
  rebrand = ((e) =>
    function (t) {
      return ren(e(t));
    })(rebrand);
  for (const e in _iconCache) delete _iconCache[e];
}
const V_TIER_M = [1.15, 1.3, 1.45, 1.6],
  V_NAMES = {
    forest: ["Old", "Great", "Ancient", "Elder"],
    hunt: ["Busy", "Swarming", "Teeming", "Glittering"],
    fish: ["Busy", "Teeming", "Bountiful", "Glittering"],
    thieve: ["Busy", "Crowded", "Guarded", "Royal"],
  },
  V_SUFFIX = { rooftop_course: [" (Hard)", " (Expert)", " (Master)", " (Legend)"] },
  V_SKIP = new Set(["mine", "field", "pasture", "altar", "furnace", "anvil"]),
  scaleQ = (e, t) => (e ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, n * t])) : e);
function mkVariant(e, t, n) {
  const o = e.st,
    a = V_TIER_M[t],
    r = { ...e };
  for (const e of ["_lock", "_req", "variantOf"]) delete r[e];
  ((r.id = `${e.id}_v${t + 1}`), (r.lvl = n), (r._E = n), (r._L = n), (r._s = 0), (r.variantOf = e.id));
  const i = (e.name.match(/^(\p{Extended_Pictographic}️?\s*)/u) || [""])[0],
    c = e.name.slice(i.length);
  if ("fish" === o || "thieve" === o || "rooftop_course" === o)
    ((r.xp = Math.round(e.xp * a * 10) / 10),
      r.thieve && (r.thieve = { ...r.thieve, xp: r.xp, name: `${V_NAMES.thieve[t]} ${r.thieve.name.toLowerCase()}` }),
      r.rooftop_course && (r.rooftop_course = { ...r.rooftop_course, xp: r.xp }),
      r.spot && (r.spot = r.spot.map((e) => e.slice())),
      (r.name = V_SUFFIX[o] ? c + V_SUFFIX[o][t] : `${i}${V_NAMES[o][t]} ${c}`));
  else if (e.inp && Object.keys(e.inp).length) {
    const n = t + 2;
    ((r.inp = scaleQ(e.inp, n)), (r.out = scaleQ(e.out, n)), (r.hp = e.hp * n), (r.xp = Math.round(e.xp * n * a * 10) / 10));
    const o = c.match(/×(\d+)$/);
    ((r.name = o ? c.replace(/×\d+$/, "×" + +o[1] * n) : `${c} ×${n}`), (r.name = i + r.name));
  } else
    ((r.out = scaleQ(e.out, 2)),
      (r.hp = 2 * e.hp),
      (r.xp = Math.round(2 * e.xp * a * 10) / 10),
      (r.name = `${i}${(V_NAMES[o] || ["Rich", "Richer", "Lavish", "Lush"])[t]} ${c}`));
  return r;
}
for (const e of SKILL_ORDER)
  for (const t of SKILL_STATIONS[e] || []) {
    if (V_SKIP.has(t)) continue;
    const e = (STATION_ACTIONS[t] || []).filter((e) => !e.star && 0 === e._s && "number" == typeof e._L && !e.variantOf && !e.crate);
    if (!e.length) continue;
    const n = e.slice().sort((e, t) => t._L - e._L || t.xp / t.hp - e.xp / e.hp)[0];
    if (VARS[n.id]) continue;
    const o = Math.max(...e.map((e) => e._L)),
      a = Math.max(30, o + 12),
      r = (90 - a) / 3;
    V_TIER_M.forEach((e, t) => {
      const o = Math.round(a + r * t),
        i = mkVariant(n, t, o);
      ACTIONS[i.id] || (A7(i), (VAR_OF[i.id] = n.id), (VARS[n.id] ||= []).push(i.id));
    });
  }
for (const [e, t, n] of [
  ["s_gold", 3, 80],
  ["a_gold_platebody", 2, 90],
]) {
  const o = ACTIONS[e];
  if (!o) continue;
  const a = `${e}_v1`;
  if (ACTIONS[a]) continue;
  const r = {
    ...o,
    id: a,
    lvl: n,
    _E: n,
    _L: n,
    _s: 0,
    variantOf: e,
    inp: scaleQ(o.inp, t),
    out: scaleQ(o.out, t),
    hp: o.hp * t,
    xp: Math.round(o.xp * t * 1.3 * 10) / 10,
    name: `${o.name} ×${t}`,
  };
  (delete r._lock, A7(r), (VAR_OF[a] = e), (VARS[e] ||= []).push(a));
}
const vSkillOf = (e) => STATIONS[e?.st]?.skill,
  vOpen = (e) => {
    const t = ACTIONS[e];
    return !!t && !t._lock && LV[vSkillOf(t)] >= t.lvl;
  };
function vShown(e) {
  const t = ACTIONS[e]?.st,
    n = S.target?.[t],
    o = S.varPick?.[e];
  return n === e || VAR_OF[n] === e ? n : o === e || (o && vOpen(o)) ? o : VARS[e].filter(vOpen).pop() || e;
}
((varShown = vShown),
  (VIEWS.skill = ((e) =>
    function () {
      const t = e();
      if ("mining" === UI.skill) return t;
      const n = Object.keys(VARS).filter((e) => vSkillOf(ACTIONS[e]) === UI.skill);
      if (!n.length) return t;
      const o = document.createElement("template");
      o.innerHTML = t;
      const row = (e) => o.content.querySelector(`.act-row[data-id="${e}"]`);
      for (const e of n) {
        const t = [e, ...VARS[e].filter(vOpen)],
          n = vShown(e),
          o = row(e);
        for (const t of VARS[e]) {
          const e = row(t);
          e && t !== n && e.remove();
        }
        if (o) {
          if (n !== e) {
            const e = row(n);
            e && (o.before(e), o.remove());
          }
          if (t.length > 1) {
            const o = row(n),
              a = t.indexOf(n),
              r = t[(a + 1) % t.length];
            o?.querySelector(".ar-main small")?.insertAdjacentHTML(
              "beforeend",
              ` <span class="var-swap" data-act="var-swap" data-id="${e}" data-to="${r}" role="button">⇄ ${ACTIONS[r].name.replace(/^\p{Extended_Pictographic}️?\s*/u, "")}</span>`,
            );
          }
        }
      }
      return o.innerHTML;
    })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="var-swap"]');
      if (!t) return;
      const n = t.dataset.id,
        o = t.dataset.to,
        a = ACTIONS[n]?.st;
      if (!a || "mine" === a) return;
      (e.stopPropagation(), e.preventDefault(), ((S.varPick ||= {})[n] = o));
      const r = S.target?.[a];
      if (r === n || VAR_OF[r] === n) {
        S.target[a] = o;
        try {
          S.prog[a] = 0;
        } catch (e) {}
        recalc();
      }
      ((UI.force = !0), render());
    },
    !0,
  ));
try {
  (applyStars(), recalc(), (UI.force = !0), render());
} catch (e) {
  console.warn(e);
}
//# sourceURL=ext128.js
