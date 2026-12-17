"use strict";
const LV_WHO = {};
let LV_GUARD_LOG = !1;
function lvNote(e, t, n) {
  try {
    const i = LV_WHO[e],
      l = "lvfix|" + e,
      s = BUGS.find((e) => e.key === l);
    (s
      ? ((s.n = (s.n || 1) + 1),
        (s.t = Date.now()),
        (s.msg = `${SKILLS[e]?.name || e} showed level ${t}, its XP says ${n}`),
        (s.line = i?.at || s.line))
      : BUGS.unshift({
          key: l,
          where: "level fix",
          msg: `${SKILLS[e]?.name || e} showed level ${t}, its XP says ${n}`,
          line: i ? `set ${i.v}${i.off ? " (in a simulation)" : ""} by: ${i.at}` : "set by: unknown",
          view: UI?.view,
          skill: UI?.skill,
          ver: "undefined" != typeof APP_VER ? APP_VER : document.title,
          t: Date.now(),
          n: 1,
        }),
      (BUGS = BUGS.slice(0, 20)),
      localStorage.setItem(BUGS_KEY, JSON.stringify(BUGS)));
  } catch (e) {}
}
function lvGuard() {
  if (!OFF && S?.xp)
    for (const e of SKILL_ORDER) {
      if (!(e in S.xp)) continue;
      const t = lvlOfSk(e, S.xp[e] || 0);
      if (LV[e] !== t) {
        const n = LV[e];
        ((LV[e] = t), "attack" === e && (LV.strength = t), LV_GUARD_LOG && lvNote(e, n, t));
      }
    }
}
(setTimeout(() => {
  LV_GUARD_LOG = !0;
}, 8e3),
  (liveUpdate = ((e) =>
    function () {
      try {
        lvGuard();
      } catch (e) {}
      return e.apply(this, arguments);
    })(liveUpdate)),
  (render = ((e) =>
    function () {
      try {
        lvGuard();
      } catch (e) {}
      return e.apply(this, arguments);
    })(render)));
//# sourceURL=ext142zzr.js
