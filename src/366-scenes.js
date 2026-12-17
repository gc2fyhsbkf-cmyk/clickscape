const SCENE3 = {
  brewing: {
    dir: "art/f/brew2/",
    feature: "ledger",
    shed: "brewing",
    spots: [["herb", 27, 60, "🧪 Cauldron"]],
    shedBox: [
      [78, 9, 22.16, 46],
      [78, 9, 22.23, 46],
      [78, 9, 22.31, 46],
      [78, 9, 22.1, 46],
    ],
    worker: [35, 17, 17.66, 55],
    feat: [
      [30, 56.62, 34, 40.38],
      [28.5, 51.33, 37, 45.67],
      [26.5, 48.74, 41, 48.26],
    ],
  },
  cooking: {
    dir: "art/f/cook2/",
    feature: "barrel",
    shed: "cooking",
    spots: [["range", 19, 66, "🍳 Stove"]],
    shedBox: [
      [80.5, 10, 19.17, 30],
      [80.5, 10, 19.14, 30],
      [80.5, 10, 19.25, 30],
      [80.5, 10, 19.33, 30],
    ],
    worker: [36, 24, 24.07, 58],
    feat: [
      [68, 68.75, 24, 24.25],
      [65, 53.97, 30, 39.03],
      [63, 47.26, 34, 45.74],
    ],
  },
  crafting: {
    dir: "art/f/craft2/",
    feature: "flaxloft",
    shed: "crafting",
    spots: [["craft", 28, 72, "🧵 Workbench"]],
    shedBox: [
      [79.5, 11, 21.12, 42],
      [79.5, 11, 21.19, 42],
      [79.5, 11, 21.25, 42],
      [79.5, 11, 21.24, 42],
    ],
    worker: [43, 22, 22.58, 62],
    feat: [
      [66.5, 61.92, 23, 33.08],
      [65, 58.78, 26, 36.22],
      [60, 57.15, 36, 37.85],
    ],
  },
};
for (const [sk, C] of Object.entries(SCENE3)) {
  const R = ROOMS[sk];
  R &&
    ((R.bg = C.dir + "bg.webp"),
    delete R.bg2,
    (R.spots = C.spots),
    (R.ar32 = 1),
    delete R.worker,
    (R.layers = () => {
      const out = [];
      let sh = -1;
      try {
        sh = acShed(C.shed) ?? -1;
      } catch (e) {}
      if (sh >= 0) {
        const t = Math.min(3, sh),
          k = Math.min(17, sh);
        out.push({ f: [k >= 4 ? `${C.dir}shed_t${k}.webp` : `${C.dir}shed${t + 1}.webp`], box: C.shedBox[t] });
      }
      out.push({ f: [`${C.dir}w1.webp`, `${C.dir}w2.webp`], box: C.worker });
      let fl = 0;
      try {
        fl = fhLvl(C.feature) || 0;
      } catch (e) {}
      const stg = fl >= 5 ? 3 : fl >= 3 ? 2 : fl >= 1 ? 1 : 0;
      return (stg && out.push({ f: [`${C.dir}feat${stg}.webp`], box: C.feat[stg - 1] }), out);
    }));
}
((fieldHTML = ((o) =>
  function (st) {
    const h = o.apply(this, arguments),
      R = ROOMS[FIELD[st]?.room];
    return R?.ar32 ? h.replace(/class="sfield room/, 'class="sfield room ar32') : h;
  })(fieldHTML)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "@media (max-width: 640px){.sfield.room.ar32:not(.painted){aspect-ratio:3/2!important}}\n@media (min-width:1000px) and (orientation:landscape){.sfield.room.ar32 .rm-stage{aspect-ratio:3/2!important}.fview:has(.ar32) .fbar{margin-top:8px!important}}\n.rm-lay.sc-t4 img{filter:hue-rotate(185deg) saturate(1.4)}.rm-lay.sc-t5 img{filter:sepia(.5) hue-rotate(-20deg)}.rm-lay.sc-t6 img{filter:hue-rotate(-40deg) saturate(1.8) brightness(.9)}.rm-lay.sc-t7 img{filter:brightness(.55) saturate(.6)}.rm-lay.sc-t8 img{filter:hue-rotate(-60deg) saturate(2) brightness(.8)}.rm-lay.sc-t9 img{filter:sepia(.6) saturate(2)}"),
      document.head.appendChild(s));
  })());
//# sourceURL=scenes.js
