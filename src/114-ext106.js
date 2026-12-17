"use strict";
const SVG = (f, e, a, s = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f} ${e}" preserveAspectRatio="none" ${s}>${a}</svg>`,
  st = (f, e) => `<path d="${f}" fill="none" stroke="#fff" stroke-width="${e}" stroke-linecap="round"/>`,
  DECO = {
    tendrils: SVG(
      400,
      120,
      [
        st("M0 120 C 14 104, 4 90, 20 82 S 44 70, 36 56", 5),
        st("M0 120 C 18 110, 32 116, 44 104 S 64 92, 76 100", 3.5),
        st("M6 120 C 10 108, 24 106, 28 96", 2),
        st("M400 0 C 386 16, 396 30, 380 38 S 356 50, 364 64", 5),
        st("M400 0 C 382 10, 368 4, 356 16 S 336 28, 324 20", 3.5),
        st("M394 0 C 390 12, 376 14, 372 24", 2),
        '<circle cx="36" cy="56" r="3.5" fill="#fff"/><circle cx="364" cy="64" r="3.5" fill="#fff"/>',
      ].join(""),
    ),
    vines: SVG(
      400,
      120,
      [
        st("M0 6 C 60 26, 110 0, 170 14 S 260 30, 300 8 S 370 0, 400 16", 4),
        st("M0 114 C 70 96, 130 120, 200 104 S 330 92, 400 112", 4),
        ...[30, 90, 150, 230, 310, 370].map(
          (f, e) =>
            `<ellipse cx="${f}" cy="${e % 2 ? 22 : 12}" rx="9" ry="5" fill="#fff" transform="rotate(${e % 2 ? 30 : -30} ${f} ${e % 2 ? 22 : 12})"/>`,
        ),
        ...[50, 140, 250, 340].map(
          (f, e) =>
            `<ellipse cx="${f}" cy="${e % 2 ? 100 : 108}" rx="9" ry="5" fill="#fff" transform="rotate(${e % 2 ? -25 : 25} ${f} ${e % 2 ? 100 : 108})"/>`,
        ),
      ].join(""),
    ),
    icicles: SVG(
      400,
      120,
      '<path d="M0 0 H400 V6 ' +
        Array.from({ length: 20 }, (f, e) => {
          const a = 400 - 20 * e;
          return `L${a - 6} 6 L${a - 10} ${10 + ((37 * e) % 26)} L${a - 14} 6`;
        }).join(" ") +
        ' L0 6 Z" fill="#fff"/>',
    ),
    filigree: SVG(
      400,
      120,
      [
        "M4 40 C 4 14, 14 4, 40 4",
        "M4 28 C 12 22, 18 14, 22 4",
        "M396 80 C 396 106, 386 116, 360 116",
        "M396 92 C 388 98, 382 106, 378 116",
        "M396 40 C 396 14, 386 4, 360 4",
        "M4 80 C 4 106, 14 116, 40 116",
      ]
        .map((f) => st(f, 3))
        .join("") +
        '<circle cx="40" cy="4" r="4" fill="#fff"/><circle cx="360" cy="116" r="4" fill="#fff"/><circle cx="360" cy="4" r="4" fill="#fff"/><circle cx="40" cy="116" r="4" fill="#fff"/><path d="M200 0 l8 8 -8 8 -8 -8z M200 104 l8 8 -8 8 -8 -8z" fill="#fff"/>',
    ),
    rivets: SVG(
      400,
      120,
      Array.from(
        { length: 12 },
        (f, e) => `<circle cx="${18 + 33 * e}" cy="7" r="3.2" fill="#fff"/><circle cx="${18 + 33 * e}" cy="113" r="3.2" fill="#fff"/>`,
      ).join("") + '<rect x="0" y="0" width="400" height="2.5" fill="#fff"/><rect x="0" y="117.5" width="400" height="2.5" fill="#fff"/>',
    ),
    crystals: SVG(
      400,
      120,
      [
        [20, 30],
        [44, 46],
        [70, 26],
        [330, 34],
        [356, 50],
        [382, 28],
      ]
        .map(([f, e]) => `<path d="M${f - 9} 120 L${f - 4} ${120 - e} L${f} ${116 - e} L${f + 5} ${120 - e} L${f + 9} 120Z" fill="#fff"/>`)
        .join(""),
    ),
    stars: SVG(
      400,
      120,
      st("M30 20 L80 40 L120 18 L170 34", 1.5) +
        st("M250 96 L300 80 L340 102 L380 84", 1.5) +
        [
          [30, 20],
          [80, 40],
          [120, 18],
          [170, 34],
          [250, 96],
          [300, 80],
          [340, 102],
          [380, 84],
        ]
          .map(
            ([f, e]) =>
              `<path d="M${f} ${e - 5} L${f + 1.6} ${e - 1.6} L${f + 5} ${e} L${f + 1.6} ${e + 1.6} L${f} ${e + 5} L${f - 1.6} ${e + 1.6} L${f - 5} ${e} L${f - 1.6} ${e - 1.6}Z" fill="#fff"/>`,
          )
          .join(""),
    ),
    runes: SVG(
      400,
      120,
      [
        '<circle cx="34" cy="34" r="24" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="366" cy="86" r="24" fill="none" stroke="#fff" stroke-width="2.5"/>',
        st("M24 24 L44 44 M44 24 L24 44 M34 18 V50", 2.5),
        st("M356 76 L376 96 M366 70 V102 M354 92 L378 80", 2.5),
        '<circle cx="34" cy="34" r="30" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="4 5"/><circle cx="366" cy="86" r="30" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="4 5"/>',
      ].join(""),
    ),
    thorns: SVG(
      400,
      120,
      st("M0 10 C 80 30, 160 -4, 240 16 S 360 24, 400 6", 3.5) +
        st("M0 112 C 90 92, 200 120, 300 102 S 380 100, 400 114", 3.5) +
        [40, 110, 180, 260, 330].map((f) => `<path d="M${f} 16 l6 -12 l2 13z M${f + 20} 106 l6 12 l2 -13z" fill="#fff"/>`).join(""),
    ),
    cracks: SVG(
      400,
      120,
      st("M0 70 L30 64 L44 80 L70 74 L84 96 L110 120", 2.5) +
        st("M44 80 L40 104", 1.5) +
        st("M400 30 L372 40 L360 22 L330 30 L316 8 L300 0", 2.5) +
        st("M360 22 L366 0", 1.5) +
        st("M150 0 L160 18 L182 22", 1.8) +
        st("M240 120 L246 100 L270 96", 1.8),
    ),
    branch: SVG(
      400,
      120,
      st("M400 0 C 360 20, 330 14, 300 34 S 250 44, 230 40", 4.5) +
        st("M330 16 C 326 30, 316 36, 312 44", 2.5) +
        [
          [300, 34],
          [270, 42],
          [236, 40],
          [318, 44],
          [350, 18],
          [282, 30],
        ]
          .map(([f, e]) =>
            [0, 72, 144, 216, 288]
              .map(
                (a) =>
                  `<ellipse cx="${f + 5 * Math.cos((a * Math.PI) / 180)}" cy="${e + 5 * Math.sin((a * Math.PI) / 180)}" rx="4" ry="3" fill="#fff"/>`,
              )
              .join(""),
          )
          .join(""),
    ),
    twigs: SVG(
      400,
      120,
      st("M0 0 C 30 20, 60 10, 90 28", 3.5) +
        st("M50 14 C 54 26, 66 30, 70 40", 2) +
        st("M400 120 C 370 100, 340 110, 310 92", 3.5) +
        [
          [90, 28],
          [70, 40],
          [36, 10],
          [310, 92],
          [340, 106],
          [366, 96],
        ]
          .map(([f, e], a) => `<path d="M${f} ${e} q8 -10 16 -2 q-6 10 -16 2z" fill="#fff" transform="rotate(${50 * a} ${f} ${e})"/>`)
          .join(""),
    ),
    swords: SVG(
      400,
      120,
      st("M342 106 L376 72", 3.5) +
        st("M342 72 L376 106", 3.5) +
        st("M370 78 L378 86 M348 78 L340 86", 2.5) +
        st("M386 14 L352 48", 3.5) +
        st("M386 48 L352 14", 3.5) +
        st("M358 42 L350 34 M380 42 L388 34", 2.5),
    ),
    flames: SVG(
      400,
      120,
      Array.from({ length: 14 }, (f, e) => {
        const a = 14 + 29 * e,
          s = 14 + ((53 * e) % 18);
        return `<path d="M${a - 10} 120 C ${a - 10} ${120 - 0.6 * s}, ${a - 2} ${120 - 0.7 * s}, ${a} ${120 - s} C ${a + 3} ${120 - 0.6 * s}, ${a + 10} ${120 - 0.5 * s}, ${a + 10} 120Z" fill="#fff"/>`;
      }).join(""),
    ),
    waves: SVG(
      400,
      120,
      st("M0 112 Q 25 100 50 112 T 100 112 T 150 112 T 200 112 T 250 112 T 300 112 T 350 112 T 400 112", 3) +
        st("M0 8 Q 25 20 50 8 T 100 8 T 150 8 T 200 8 T 250 8 T 300 8 T 350 8 T 400 8", 3),
    ),
    tubes: SVG(400, 120, st("M6 40 V6 H60", 4) + st("M394 80 V114 H340", 4) + st("M340 6 H394 V40", 4) + st("M60 114 H6 V80", 4)),
  },
  SKINFX = {
    bronze: { deco: "rivets", c: "#d89050", tap: { n: 10, shape: "spark", cols: ["#ffb060", "#d88030"] } },
    iron: { deco: "rivets", c: "#b8b8c0", tap: { n: 10, shape: "spark", cols: ["#e0e0e8", "#9a9aa8"] } },
    silver: { deco: "filigree", c: "#e8ecf4", tap: { n: 12, shape: "star", cols: ["#ffffff", "#c8d0e0"] } },
    gold: { deco: "filigree", c: "#ffd040", tap: { n: 12, shape: "coin", cols: ["#ffd040", "#ffe890"] } },
    crystal: { deco: "crystals", c: "#9af0ff", anim: "shimmer", tap: { n: 12, shape: "shard", cols: ["#bff6ff", "#7ae8ff", "#ffffff"] } },
    void: { deco: "runes", c: "#b07aff", anim: "spin", tap: { n: 1, shape: "implode", cols: ["#b07aff"] } },
    celestial: { deco: "stars", c: "#fff2b0", anim: "twinkle", tap: { n: 14, shape: "star", cols: ["#fff6c8", "#ffe27a", "#ffffff"] } },
    primordial: { deco: "runes", c: "#ff7a3a", anim: "pulse", tap: { n: 14, shape: "ember", cols: ["#ff7a3a", "#ffc040"] } },
    royal: { deco: "filigree", c: "#ffd040", anim: "pulse", tap: { n: 10, shape: "crown", cols: ["#ffd040", "#c890ff"] } },
    obsidian: { deco: "cracks", c: "#ff5a20", anim: "pulse", tap: { n: 12, shape: "shard", cols: ["#2a1a1a", "#ff5a20", "#ffa040"] } },
    sakura: { deco: "branch", c: "#ffb8d8", anim: "sway", tap: { n: 12, shape: "petal", cols: ["#ffc0dc", "#ff8ac0", "#fff0f6"] } },
    aurora: { deco: "waves", c: "#7affc8", anim: "hue", tap: { n: 3, shape: "ribbon", cols: ["#40e8a0", "#5aa0ff", "#b070ff"] } },
    frost: { deco: "icicles", c: "#dff6ff", anim: "shimmer", tap: { n: 12, shape: "flake", cols: ["#ffffff", "#bfe8ff"] } },
    neon: { deco: "tubes", c: "#ff2ad4", anim: "buzz", tap: { n: 2, shape: "ring", cols: ["#ff2ad4", "#2affff"] } },
    hazard: { deco: "cracks", c: "#9aff4a", anim: "pulse", tap: { n: 10, shape: "splat", cols: ["#9aff4a", "#4ad81a"] } },
    lava: { deco: "flames", c: "#ff7a20", anim: "flicker", tap: { n: 14, shape: "ember", cols: ["#ffd060", "#ff5a1a", "#ff8a2a"] } },
    lightning: { deco: "cracks", c: "#cfefff", anim: "buzz", tap: { n: 8, shape: "spark", cols: ["#ffffff", "#9adfff"] } },
    glitter: {
      deco: "stars",
      c: "#ffffff",
      anim: "hue",
      tap: { n: 18, shape: "star", cols: ["#ff7ad8", "#7ae8ff", "#ffe27a", "#7aff9a"] },
    },
    gilded: { deco: "filigree", c: "#ffd040", tap: { n: 12, shape: "coin", cols: ["#ffd040", "#fff2a0"] } },
    bloodmoon: { deco: "thorns", c: "#e01a2a", anim: "pulse", tap: { n: 3, shape: "slash", cols: ["#ff3a3a", "#8a0a14"] } },
    autumn: { deco: "twigs", c: "#e8803a", anim: "sway", tap: { n: 10, shape: "leaf", cols: ["#e8803a", "#c8501a", "#f0b040"] } },
    arcane: { deco: "runes", c: "#a08aff", anim: "spin", tap: { n: 1, shape: "glyph", cols: ["#b8a0ff"] } },
    midas: { deco: "filigree", c: "#fff0a0", anim: "pulse", tap: { n: 16, shape: "coin", cols: ["#ffe680", "#ffd040", "#fff6c8"] } },
    verdant: { deco: "vines", c: "#7ae07a", anim: "sway", tap: { n: 10, shape: "leaf", cols: ["#7ae07a", "#4ab84a", "#c8ff8a"] } },
    warbanner: { deco: "swords", c: "#d8d8e0", tap: { n: 10, shape: "spark", cols: ["#ffffff", "#ff7a3a", "#c8c8c8"] } },
    voidborn: { deco: "tendrils", c: "#7a5aff", anim: "writhe", tap: { n: 6, shape: "tendril", cols: ["#7a5aff", "#2a1a6a", "#b8a0ff"] } },
  },
  decoUrl = (f) => `url("data:image/svg+xml;utf8,${encodeURIComponent(DECO[f])}")`;
function skinDecoSync() {
  const f = "function" == typeof skinNow ? skinNow() : null,
    e = SKINFX[f];
  document.querySelectorAll(".stage").forEach((a) => {
    let s = a.querySelector(":scope > .skin-deco");
    e
      ? (s || ((s = document.createElement("div")), a.appendChild(s)),
        s.dataset.k !== f &&
          ((s.dataset.k = f),
          (s.className = `skin-deco anim-${e.anim || "none"}`),
          s.style.setProperty("--dc", e.c),
          (s.style.webkitMaskImage = s.style.maskImage = decoUrl(e.deco))))
      : s?.remove();
  });
}
((liveUpdate = ((f) =>
  function () {
    (f(), skinDecoSync());
  })(liveUpdate)),
  (render = ((f) =>
    function () {
      const e = f.apply(this, arguments);
      try {
        skinDecoSync();
      } catch (f) {}
      return e;
    })(render)),
  window.addEventListener(
    "pointerdown",
    (f) => {
      const e = f.target.closest?.(".stage[data-tap],.wd-prev");
      if (!e) return;
      const a = "function" == typeof skinNow ? skinNow() : null,
        s = SKINFX[a]?.tap;
      if (!s) return;
      const t = e.getBoundingClientRect(),
        c = document.createElement("div");
      ((c.className = `tapfx tf-${s.shape}`), (c.style.left = f.clientX - t.left + "px"), (c.style.top = f.clientY - t.top + "px"));
      let n = "";
      for (let f = 0; f < s.n; f++) {
        const e = (360 / s.n) * f + Math.random() * (360 / s.n),
          a = 26 + 30 * Math.random(),
          t = s.cols[f % s.cols.length];
        n += `<i style="--a:${e.toFixed(0)}deg;--d:${a.toFixed(0)}px;--c:${t};--r:${(360 * Math.random()).toFixed(0)}deg;animation-delay:${(60 * Math.random()).toFixed(0)}ms"></i>`;
      }
      ((c.innerHTML = n), e.appendChild(c), setTimeout(() => c.remove(), 900));
    },
    !0,
  ));
//# sourceURL=ext106.js
