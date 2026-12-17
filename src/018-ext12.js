"use strict";
viewSig = ((e) =>
  function () {
    const t = e(),
      r = SKILL_ORDER.map((e) => LV[e]).join(",");
    return "skill" === UI.view && t.startsWith(r)
      ? LV[UI.skill] + "|" + msCount?.(UI.skill) + t.slice(r.length)
      : "combat" === UI.view && t.startsWith(r)
        ? ["attack", "strength", "defence", "health", "ranged", "magic", "prayer", "bosshunter"].map((e) => LV[e]).join(",") +
          t.slice(r.length)
        : "skills" === UI.view && t.startsWith(r)
          ? Math.floor(totalLevel() / 5) + t.slice(r.length)
          : t;
  })(viewSig);
let rTouch = !1,
  rScroll = 0,
  rClick = 0,
  rLast = 0;
(addEventListener(
  "touchstart",
  () => {
    rTouch = !0;
  },
  { passive: !0, capture: !0 },
),
  addEventListener(
    "touchend",
    () => {
      ((rTouch = !1), (rScroll = Date.now()));
    },
    { passive: !0, capture: !0 },
  ),
  addEventListener(
    "touchcancel",
    () => {
      rTouch = !1;
    },
    { passive: !0, capture: !0 },
  ),
  addEventListener(
    "scroll",
    () => {
      rScroll = Date.now();
    },
    { passive: !0 },
  ),
  addEventListener(
    "click",
    () => {
      rClick = Date.now();
    },
    !0,
  ),
  (render = ((e) =>
    function () {
      const t = Date.now(),
        r = t - rClick < 400;
      if (!r && (rTouch || t - rScroll < 600)) return;
      if (!r && t - rLast < (UI.force ? 700 : 1500)) return;
      if (UI.sig === viewSig() && !UI.force) return;
      rLast = t;
      const i = window.scrollY;
      (e(), Math.abs(window.scrollY - i) > 2 && window.scrollTo(0, i));
    })(render)),
  (go = ((e) =>
    function (t, r) {
      return ((rClick = Date.now()), e(t, r));
    })(go)),
  (viewSkill = ((e) =>
    function () {
      const t = UI.curStation,
        r = t && ACTIONS[S.target[t]];
      return e().replace(/<div class="panel buybar">[\s\S]*?<\/div>/, (e) =>
        r?.inp && Object.entries(r.inp).some(([e, t]) => have(e) < 5 * t) ? e : "",
      );
    })(viewSkill)),
  (VIEWS.skill = viewSkill));
//# sourceURL=ext12.js
