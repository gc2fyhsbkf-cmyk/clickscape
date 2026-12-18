"use strict";
// v14.67 · battery: the screen rebuild runs at full rate only while you're touching the game.
// Counters and progress bars (liveUpdate) still update every tick; the full render runs every tick for 3 s after any
// input, then every 4th tick (2.5/s). After 30 s idle the older UI_IDLE rule drops it to 1/s. The game itself
// (tickCore) always runs every tick, so nothing about progress changes.
let UI_RN = 0;
function UI_RENDER_DUE() {
  if (UI.force) return !0;
  if (Date.now() - UI_LAST_IN < 3e3) return !0;
  return ++UI_RN % 4 == 0;
}
// "What next?" is worked out once a second at most (it was rebuilt on every tick for the home screen check)
wnList = ((o) => {
  let t = 0,
    v = null;
  return function () {
    const n = Date.now();
    if (v && n - t < 1e3) return v;
    t = n;
    return (v = o.apply(this, arguments));
  };
})(wnList);
//# sourceURL=battery.js
// Scenes animate only while you can see them: a scene scrolled off-screen pauses its animations and resumes the
// moment it scrolls back. The same goes for the combat arena and the boss.
{
  const io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (es) => {
            for (const e of es) e.target.classList.toggle("bt-off", !e.isIntersecting);
          },
          { rootMargin: "40px" },
        )
      : null;
  const SEL = ".sfield, .ar-scene, .bz, .rbg, .b-scene";
  const watch = () => {
    if (!io) return;
    document.querySelectorAll(SEL).forEach((el) => {
      el._btW || ((el._btW = 1), io.observe(el));
    });
    // the room hotspot glow was animated on a ::before, which can't run on the GPU: give it a real element
    document.querySelectorAll(".rm-spot:not(.bt-g)").forEach((el) => (el.classList.add("bt-g"), el.insertAdjacentHTML("afterbegin", '<i class="bt-glow"></i>')));
  };
  render = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        watch();
      } catch (e) {}
      return r;
    })(render);
  setTimeout(watch, 500);
  const s = document.createElement("style");
  s.textContent = `.bt-off, .bt-off *, .bt-off *::before, .bt-off *::after{animation-play-state:paused!important}
.rm-spot.bt-g::before{animation:none;opacity:0}
.bt-glow{position:absolute;inset:-30% -40%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,220,120,.22),transparent);pointer-events:none;animation:rmpulse 2.4s ease-in-out infinite;will-change:transform,opacity}
.thm-ov .thm-sf{will-change:transform}`;
  document.head.appendChild(s);
}
//# sourceURL=battery2.js
