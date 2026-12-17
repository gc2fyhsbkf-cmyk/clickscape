"use strict";
const PERF = { r: 0, l: 0, s: 0 },
  smoothAnims = () => !!S?.settings?.smoothAnims;
((render = ((t) =>
  function () {
    if (document.hidden) return;
    const e = performance.now();
    return !UI.force && e - PERF.r < 250 ? void 0 : ((PERF.r = e), t.apply(this, arguments));
  })(render)),
  (liveUpdate = ((t) =>
    function () {
      if (document.hidden) return;
      const e = performance.now(),
        n = "bank" === UI.view ? 1e3 : 250;
      return e - PERF.l < n ? void 0 : ((PERF.l = e), t.apply(this, arguments));
    })(liveUpdate)));
{
  let t = 0;
  tickCore = ((e) =>
    function (n) {
      if (((t += n || 0), t < 0.25 && !OFF)) return;
      const s = t;
      return ((t = 0), e.call(this, s));
    })(tickCore);
}
resStep = ((t) =>
  function () {
    if (document.hidden) return;
    const e = performance.now();
    return e - PERF.s < 240 ? void 0 : ((PERF.s = e), t.apply(this, arguments));
  })(resStep);
{
  const t = document.createElement("style");
  ((t.textContent =
    "\nhtml.saver svg *, html.saver .hero-svg, html.saver .sc-tw, html.saver .scw-arm, html.saver .cw-arm, html.saver .sc-sway, html.saver .sc-flick{animation-timing-function:steps(4,end)!important}\nhtml.saver .sc-tw, html.saver .anim-shimmer, html.saver .sc-flick{animation:none!important}\nhtml.saver .rand-event{animation-timing-function:steps(6,end)!important}\nhtml.saver.idle *:not(.rand-event):not(.toast):not(.floater){animation-play-state:paused!important}"),
    document.head.appendChild(t));
}
function perfApply() {
  (document.documentElement.classList.toggle("saver", !smoothAnims()), perfWake());
}
let PERF_T = 0;
function perfWake() {
  const t = document.documentElement;
  (t.classList.remove("idle"), clearTimeout(PERF_T), smoothAnims() || (PERF_T = setTimeout(() => t.classList.add("idle"), 1e4)));
}
for (const t of ["pointerdown", "keydown", "wheel", "touchmove"]) document.addEventListener(t, perfWake, { passive: !0, capture: !0 });
load = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      perfApply();
    } catch (t) {}
    return e;
  })(load);
try {
  perfApply();
} catch (t) {}
(VIEWS.settings &&
  (VIEWS.settings = ((t) =>
    function () {
      const e = t();
      try {
        return e.replace(
          /(<div class="panel)/,
          `<div class="panel"><h3>🔋 Battery</h3><label class="row-between"><span>Smooth animations <small class="muted">(uses more battery)</small></span><input type="checkbox" data-act="perf-smooth" ${smoothAnims() ? "checked" : ""}></label></div>$1`,
        );
      } catch (t) {
        return e;
      }
    })(VIEWS.settings)),
  document.addEventListener("change", (t) => {
    const e = t.target.closest('[data-act="perf-smooth"]');
    e && ((S.settings ||= {}), (S.settings.smoothAnims = !!e.checked), perfApply(), save());
  }));
{
  const t = {},
    key = () => UI.skill + ":" + (UI.station?.[UI.skill] || UI.curStation || ""),
    get = () => ({ w: window.scrollY, m: document.querySelector("main")?.scrollTop || 0 });
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="station"]') &&
        "skill" === UI.view &&
        ((t[key()] = get()),
        setTimeout(() => {
          const e = t[key()] || { w: 0, m: 0 },
            n = document.querySelector("main");
          try {
            (window.scrollTo(0, e.w), n && (n.scrollTop = e.m));
          } catch (t) {}
        }, 30));
    },
    !0,
  );
}
//# sourceURL=ext142zu.js
