"use strict";
const BUGS_KEY = "clickscape_bugs";
let BUGS = [];
try {
  BUGS = JSON.parse(localStorage.getItem(BUGS_KEY) || "[]");
} catch (t) {
  BUGS = [];
}
let BUG_TOAST = 0;
function bugLog(t, e) {
  try {
    const a = String(e?.message || e),
      s = String(e?.stack || "")
        .split("\n")
        .slice(0, 3)
        .join(" ← ")
        .slice(0, 300),
      n = t + "|" + a,
      r = BUGS.find((t) => t.key === n);
    if (r) {
      if (((r.n = (r.n || 1) + 1), (r.t = Date.now()), r.n % 50)) return;
    } else
      BUGS.unshift({
        key: n,
        where: t,
        msg: a,
        line: s,
        view: UI?.view,
        skill: UI?.skill,
        ver: "undefined" != typeof APP_VER ? APP_VER : document.title,
        t: Date.now(),
        n: 1,
      });
    ((BUGS = BUGS.slice(0, 20)),
      localStorage.setItem(BUGS_KEY, JSON.stringify(BUGS)),
      Date.now() - BUG_TOAST > 6e4 &&
        "function" == typeof toast &&
        ((BUG_TOAST = Date.now()), toast("⚠️ Something went wrong on this screen. Details: Settings → 🐞 Problems.", "warn", 5e3)));
  } catch (t) {}
}
(window.addEventListener("error", (t) => bugLog("error", t.error || t.message)),
  window.addEventListener("unhandledrejection", (t) => bugLog("promise", t.reason)));
const setT2 = (t, e) => {
  t._v !== e && ((t._v = e), (t.textContent = e));
};
function liveSafe() {
  const t = LIVE;
  if (!t?.prog) return;
  const one = (t, e) =>
    t?.forEach((t) => {
      try {
        e(t);
      } catch (e) {
        bugLog("live:" + Object.keys(t.dataset)[0], e);
      }
    });
  (one(t.prog, (t) => {
    const e = t.dataset.prog,
      a = ACTIONS[S.target[e]];
    t.style.width = clamp(((S.prog[e] || 0) / a.hp) * 100, 0, 100) + "%";
  }),
    one(t.xp, (t) => {
      t.style.width = 100 * xpProgress(t.dataset.xp)[0] + "%";
    }),
    one(t.xpt, (t) => setT2(t, xpProgress(t.dataset.xptext)[1])),
    one(t.tp, (t) => setT2(t, fmtD(M.tap[t.dataset.tappower] * frenzy()))),
    one(t.rate, (t) => setT2(t, fmtD(M.rate[t.dataset.rate] * frenzy()))),
    one(t.ipm, (t) => {
      const e = t.dataset.ipm,
        a = ACTIONS[S.target[e]];
      setT2(t, fmtD(((M.rate[e] * frenzy()) / a.hp) * 60));
    }),
    one(t.hire, (t) => {
      const [e, a] = t.dataset.hire.split(":");
      setT2(t, "🪙" + fmt(hireCost(e, +a)));
    }));
}
((liveUpdate = ((t) =>
  function () {
    try {
      return t.apply(this, arguments);
    } catch (t) {
      bugLog("liveUpdate", t);
      try {
        liveSafe();
      } catch (t) {}
    }
  })(liveUpdate)),
  (render = ((t) =>
    function () {
      try {
        return t.apply(this, arguments);
      } catch (t) {
        bugLog("render:" + UI.view, t);
      }
    })(render)),
  (VIEWS.settings = ((t) =>
    function () {
      return (
        t.apply(this, arguments) +
        `<div class="panel"><h3>🐞 Problems</h3>${BUGS.length ? BUGS.map((t) => `<div class="bug-row"><b>${esc(t.msg)}</b> <small class="muted">×${t.n} · ${new Date(t.t).toLocaleString()} · ${esc(t.where)} · ${esc(t.view || "")}${t.skill ? "/" + esc(t.skill) : ""}</small><br><small class="muted">${esc(t.line || "")}</small></div>`).join("") : '<small class="muted">No problems recorded.</small>'}<div class="row-btns" style="margin-top:6px">${BUGS.length ? '<button class="btn small" data-act="bug-copy">Copy</button><button class="btn small" data-act="bug-clear">Clear</button>' : ""}</div></div>`
      );
    })(VIEWS.settings)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="bug-copy"],[data-act="bug-clear"]');
      if (!e) return;
      if ((t.stopImmediatePropagation(), "bug-clear" === e.dataset.act)) {
        BUGS = [];
        try {
          localStorage.removeItem(BUGS_KEY);
        } catch (t) {}
        return ((UI.force = !0), void render());
      }
      const a = BUGS.map(
        (t) => `${new Date(t.t).toISOString()} ×${t.n} [${t.where}] ${t.view}/${t.skill || ""} ${t.msg} :: ${t.line}`,
      ).join("\n");
      try {
        navigator.clipboard.writeText(a).then(
          () => toast("Copied.", "", 1500),
          () => prompt("Copy this:", a),
        );
      } catch (t) {
        prompt("Copy this:", a);
      }
    },
    !0,
  ));
{
  const t = document.createElement("style");
  ((t.textContent = ".bug-row{padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);word-break:break-word}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zzf.js
