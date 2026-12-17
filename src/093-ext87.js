"use strict";
const CB_XP = 1,
  WS_EVERY = [5e3, 9e3],
  WS_FOR = 2200,
  FOCUS_MAX = 5,
  FOCUS_FADE = 2e4,
  WS = { next: 0, until: 0, x: 50, y: 40, on: !1 },
  focusN = () => (S.combat.focus && Date.now() < S.combat.focus.until ? S.combat.focus.n : 0);
function addFocus() {
  const t = S.combat.focus && Date.now() < S.combat.focus.until ? S.combat.focus : { n: 0 };
  S.combat.focus = { n: Math.min(5, t.n + 1), until: Date.now() + 2e4 };
}
function wsLayer() {
  const t = document.getElementById("mstage");
  if (!t) return null;
  let e = t.querySelector(".ws-layer");
  return (e || ((e = document.createElement("div")), (e.className = "ws-layer"), t.appendChild(e)), e);
}
function wsRender() {
  const t = wsLayer(),
    e = focusN(),
    n =
      (WS.on
        ? `<button class="ws-spot" data-act="ws-hit" style="left:${WS.x}%;top:${WS.y}%"><span>🎯</span><i style="animation-duration:2200ms"></i></button>`
        : "") + (e ? `<div class="ws-focus">🔥 Focus ×${e} <small>+${10 * e}% dmg</small></div>` : "");
  t && t._h !== n && ((t._h = n), (t.innerHTML = n));
  const o = document.querySelector(".cb-mini");
  if (o) {
    let t = o.querySelector(".cbm-ws");
    (t ||
      (o.querySelector(".cbm-btns")?.insertAdjacentHTML("afterbegin", '<button class="btn small cbm-ws" data-act="ws-hit">🎯</button>'),
      (t = o.querySelector(".cbm-ws"))),
      t && (t.style.visibility = WS.on ? "visible" : "hidden"));
  }
}
((tapMonster = function () {
  if (!S.combat.fighting) return (startFight(), void (UI.force = !0));
  const e = document.querySelector("#mstage .mon");
  e && (e.classList.remove("nudge"), e.offsetWidth, e.classList.add("nudge"));
}),
  (recalc4 = ((t) =>
    function () {
      (t(), M.cxp && (M.cxp *= 1));
    })(recalc4)),
  (maxHit = ((t) =>
    function (e, n) {
      const o = t(e, n),
        a = focusN();
      return a ? Math.round(o * (1 + 0.1 * a)) : o;
    })(maxHit)),
  document.addEventListener(
    "click",
    (t) => {
      t.target.closest('[data-act="bm-weak"]') && addFocus();
    },
    !0,
  ),
  setInterval(() => {
    const t = S?.combat,
      e = t && curMon();
    if ("combat" !== UI.view || document.hidden || OFF || !t?.fighting || !e || e.boss || t.mhp <= 0)
      return (WS.on && (WS.on = !1), (WS.next = 0), void wsRender());
    const n = Date.now();
    (WS.next || (WS.next = n + WS_EVERY[0] + Math.random() * (WS_EVERY[1] - WS_EVERY[0])),
      WS.on && n > WS.until && ((WS.on = !1), (WS.next = n + WS_EVERY[0] + Math.random() * (WS_EVERY[1] - WS_EVERY[0]))),
      !WS.on && n > WS.next && ((WS.on = !0), (WS.until = n + 2200), (WS.x = 20 + 60 * Math.random()), (WS.y = 12 + 50 * Math.random())),
      wsRender());
  }, 150),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="ws-hit"]');
      if (!e) return;
      if ((t.stopImmediatePropagation(), !WS.on || !S.combat.fighting)) return;
      ((WS.on = !1), (WS.next = Date.now() + WS_EVERY[0] + Math.random() * (WS_EVERY[1] - WS_EVERY[0])), addFocus());
      const n = playerAttack(!1, 3, 10);
      try {
        const t = e.getBoundingClientRect();
        floater(t.left + t.width / 2, t.top, `CRIT ${fmt(n || 0)}!`, "good");
      } catch (t) {}
      (wsRender(), liveUpdate());
    },
    !0,
  ),
  document.addEventListener(
    "pointerdown",
    (t) => {
      t.target.closest('[data-act="ws-hit"]') && t.stopImmediatePropagation();
    },
    !0,
  ),
  (viewCombat = ((t) =>
    function () {
      return t()
        .replace(
          /Tap to strike! Auto-attack every ([\d.]+)s/,
          "Auto-battling: a hit every $1s · catch the 🎯 weak spots for crits & 🔥 Focus",
        )
        .replace(/>Tap to attack</, ">Tap to start the fight<");
    })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)));
const css87 = document.createElement("style");
function boot87() {
  (boot86(), recalc(), (UI.force = !0), render());
}
((css87.textContent =
  ".ws-layer{position:absolute;inset:0;pointer-events:none;z-index:5}\n.ws-spot{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;width:54px;height:54px;border-radius:50%;border:2px solid #ffd84a;background:radial-gradient(rgba(255,216,74,.35),rgba(255,120,40,.15));box-shadow:0 0 16px rgba(255,200,60,.7);font-size:26px;display:flex;align-items:center;justify-content:center;animation:wsPop .18s ease-out;cursor:pointer}\n.ws-spot i{position:absolute;inset:-6px;border-radius:50%;border:3px solid rgba(255,216,74,.9);animation:wsRing linear forwards}\n@keyframes wsPop{from{transform:translate(-50%,-50%) scale(.4);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}\n@keyframes wsRing{from{transform:scale(1);opacity:1}to{transform:scale(.55);opacity:.2}}\n.ws-focus{position:absolute;left:8px;top:8px;background:rgba(40,20,8,.85);border:1px solid #e88a30;border-radius:8px;padding:2px 7px;font-size:.75rem;color:#ffb060}\n#mstage .mon.nudge{animation:monNudge .25s ease}@keyframes monNudge{50%{transform:translateX(3px)}}"),
  document.head.appendChild(css87));
//# sourceURL=ext87.js
