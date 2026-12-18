"use strict";
// v14.61 test · scene themes as overlays: one layer set per theme sits on top of every skill scene (field and room),
// so no scene needs repainting and every hotspot and upgrade layer stays where it is. Sample: Christmas.
const THEMES = {
  xmas: {
    name: "Christmas",
    parts: ["garland", "drift", "snow_far", "snow_near"],
  },
};
const thmCur = () => {
  const v = S?.settings?.theme;
  return v === "off" ? null : THEMES[v] ? v : "xmas"; // test build: Christmas on unless switched off
};
function thmHTML(k) {
  return `<div class="thm-ov thm-${k}" aria-hidden="true"><i class="thm-grade"></i><i class="thm-sf far"></i><i class="thm-sf near"></i><i class="thm-gar"></i><i class="thm-drift"></i></div>`;
}
const THM_OUTDOOR = ["farming", "hunter", "thieving", "agility"];
function thmApply() {
  const k = thmCur();
  document.querySelectorAll(".sfield, .b-scene").forEach((f) => {
    const o = f.querySelector(":scope > .thm-ov");
    if (!k) return o && o.remove();
    const out = f.classList.contains("b-scene") || !f.classList.contains("room") || THM_OUTDOOR.includes(UI.skill);
    if (o && o.classList.contains(`thm-${k}`) && o.classList.contains("out") === out) return;
    o && o.remove();
    f.insertAdjacentHTML("beforeend", thmHTML(k));
    out && f.lastElementChild.classList.add("out");
  });
}
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      thmApply();
    } catch (e) {}
    return r;
  })(render);
{
  let q = 0;
  const mo = new MutationObserver(() => {
    q ||
      (q = requestAnimationFrame(() => {
        q = 0;
        try {
          thmApply();
        } catch (e) {}
      }));
  });
  const start = () => {
    const v = document.getElementById("view") || document.body;
    mo.observe(v, { childList: !0, subtree: !0 });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
}
VIEWS.settings = ((o) =>
  function () {
    const h = o.apply(this, arguments),
      k = thmCur();
    const P =
      `<div class="panel thm-set"><h3>🎨 Scene theme</h3><p class="small muted">A theme dresses every skill scene. Test build: more themes will come as rare rewards.</p><div class="chips"><button class="chip ${k ? "" : "on"}" data-act="thm-set" data-id="off">Off</button>${Object.entries(
        THEMES,
      )
        .map(([id, t]) => `<button class="chip ${k === id ? "on" : ""}" data-act="thm-set" data-id="${id}">${t.name}</button>`)
        .join("")}</div></div>`;
    try {
      const d = document.createElement("div");
      d.innerHTML = h;
      const f = d.querySelector(".panel");
      if (f) return (f.insertAdjacentHTML("beforebegin", P), d.innerHTML);
    } catch (e) {}
    return h + P;
  })(VIEWS.settings);
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="thm-set"]');
    if (!b) return;
    e.stopImmediatePropagation();
    (S.settings ||= {}).theme = b.dataset.id;
    UI.force = !0;
    render();
    thmApply();
  },
  !0,
);
{
  const u = (n) => artURL(`art/thm/xmas/${n}.webp`),
    s = document.createElement("style");
  s.textContent = `
.thm-ov{position:absolute;inset:0;pointer-events:none;z-index:6;overflow:hidden}
.thm-ov > i{position:absolute;display:block;pointer-events:none}
.sfield .rm-spot{z-index:7}.sfield .crew-chip{z-index:8}
.thm-xmas .thm-grade{inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(255,255,255,0) 55%,rgba(225,238,255,.55) 100%),linear-gradient(180deg,rgba(170,200,255,.16),rgba(255,255,255,.10));mix-blend-mode:screen}
.thm-xmas .thm-sf{will-change:transform}
.thm-xmas.out .thm-grade::after,.sfield:not(.room) .thm-xmas .thm-grade::after{content:"";position:absolute;inset:0;background:rgba(150,170,200,.16);mix-blend-mode:color}
.thm-xmas .thm-gar{left:0;right:0;top:-6px;height:50px;background:url(${u("garland")}) repeat-x 0 0/329px 50px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.45))}
.thm-xmas .thm-drift{left:0;right:0;bottom:-4px;height:32px;background:url(${u("drift")}) repeat-x 0 100%/395px 32px}
.thm-xmas .thm-sf{inset:-256px -64px 0 -64px;background-repeat:repeat}
.thm-xmas .thm-sf.far{background-image:url(${u("snow_far")});background-size:180px 180px;animation:thmFall 14s linear infinite;opacity:.8}
.thm-xmas .thm-sf.near{background-image:url(${u("snow_near")});background-size:256px 256px;animation:thmFall2 9s linear infinite}
.sfield.room .thm-xmas:not(.out) .thm-sf,.sfield.room .thm-xmas:not(.out) .thm-drift{display:none}
.sfield.room .thm-xmas:not(.out) .thm-grade{mix-blend-mode:soft-light;background:radial-gradient(ellipse at 50% 40%,rgba(255,200,120,.28),rgba(255,170,90,0) 70%)}
.b-scene{position:relative}.b-scene>.thm-ov{z-index:1}.b-scene .thm-xmas .thm-gar{height:34px;background-size:224px 34px;top:-4px}.b-scene .thm-xmas .thm-drift{height:22px;background-size:272px 22px}
@keyframes thmFall{from{transform:translate3d(0,0,0)}to{transform:translate3d(-40px,180px,0)}}
@keyframes thmFall2{from{transform:translate3d(0,0,0)}to{transform:translate3d(30px,256px,0)}}
@media (prefers-reduced-motion:reduce){.thm-ov .thm-sf{animation:none}}
`;
  document.head.appendChild(s);
}
//# sourceURL=themes.js
