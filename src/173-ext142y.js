"use strict";
const ERRLOG = [];
function errNote(t, e) {
  const r = `${t}: ${e?.message || e}`.slice(0, 160),
    n = (e?.stack || "")
      .split("\n")
      .filter((t) => !/^\w*Error/.test(t))
      .slice(0, 3)
      .map((t) =>
        t
          .trim()
          .replace(/^at /, "")
          .replace(/https?:\/\/[^ )]+\//g, ""),
      )
      .join(" < ");
  (ERRLOG.unshift({ t: Date.now(), msg: r, at: n }), (ERRLOG.length = Math.min(ERRLOG.length, 20)));
  try {
    ((S.errLog ||= []).unshift({ t: Date.now(), msg: r, at: n, v: "undefined" != typeof VERSION ? VERSION : "" }),
      (S.errLog.length = Math.min(S.errLog.length, 20)));
  } catch (t) {}
  try {
    OFF || toast(`⚠️ Something broke (${r}). It's logged under Settings → Error log — send me a screenshot.`, "warn", 8e3);
  } catch (t) {}
  console.warn(t, e);
}
((killMonster = ((t) =>
  function (e) {
    try {
      return t.apply(this, arguments);
    } catch (t) {
      errNote("kill " + (e?.id || "?"), t);
      try {
        const t = S.combat;
        t && t.mhp <= 0 && (t.mhp = 0);
      } catch (t) {}
    }
  })(killMonster)),
  window.addEventListener("error", (t) => {
    try {
      t?.error && errNote("error", t.error);
    } catch (t) {}
  }),
  VIEWS.settings &&
    (VIEWS.settings = ((t) =>
      function () {
        const e = t(),
          r = S.errLog || [];
        return r.length
          ? e +
              `<div class="panel"><h3>⚠️ Error log</h3>${r
                .slice(0, 8)
                .map(
                  (t) =>
                    `<div class="small"><b>${new Date(t.t).toLocaleString()}</b> ${t.v || ""}<br>${t.msg}<br><span class="muted">${t.at}</span></div>`,
                )
                .join("<hr>")}</div>`
          : e;
      })(VIEWS.settings)));
//# sourceURL=ext142y.js
