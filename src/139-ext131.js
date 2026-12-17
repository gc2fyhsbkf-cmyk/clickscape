"use strict";
const SC_W = 400,
  SC_H = 120,
  SC_G = 100,
  scWorkerCol = {
    mine: "#e8c040",
    forest: "#4a8a3a",
    fish: "#3a7ab8",
    furnace: "#c84a2a",
    anvil: "#7a7a8a",
    range: "#f0f0f0",
    fire: "#c8642a",
    altar: "#e8e0c8",
    craft: "#8a5a3a",
    fletch: "#4a7a3a",
    herb: "#6a3a8a",
    thieve: "#3a3a3a",
    runealtar: "#5a4ac8",
    field: "#c8a040",
    pasture: "#a87a3a",
    sawmill: "#a8783a",
    workbench: "#6a4426",
    hunt: "#5a6a2a",
  };
function scWorker(t, a, e, s, i) {
  const r = (0.17 * s).toFixed(2);
  return `<g class="scw ${i ? "on" : ""}" style="animation-delay:-${r}s" transform="translate(${t} 100) scale(${a})"><ellipse cx="0" cy="0" rx="7" ry="1.6" fill="#000" opacity=".35"/><path d="M-3 0 L-2 -9 M3 0 L2 -9" stroke="#2a2018" stroke-width="2.4" stroke-linecap="round"/><rect x="-4" y="-19" width="8" height="11" rx="3" fill="${e}" stroke="#120d08" stroke-width="1"/><circle cx="0" cy="-23" r="3.6" fill="#e6b58c" stroke="#120d08" stroke-width="1"/><path d="M-4 -24 Q0 -29 4 -24 Z" fill="${dshade(e, -0.25)}"/><g class="scw-arm" style="animation-delay:-${r}s"><path d="M2 -17 L7 -11" stroke="#e6b58c" stroke-width="2.2" stroke-linecap="round"/><path d="M7 -11 L10 -20" stroke="#5a4a3a" stroke-width="1.6" stroke-linecap="round"/></g></g>`;
}
const scStars = (t) =>
    Array.from(
      { length: t },
      (t, a) =>
        `<circle class="sc-tw" style="animation-delay:-${(0.7 * a) % 3}s" cx="${(97 * a) % 400}" cy="${8 + ((37 * a) % 50)}" r="${a % 3 ? 0.8 : 1.2}" fill="#fff"/>`,
    ).join(""),
  scHills = (t, a) =>
    `<path d="M0 78 Q60 58 130 72 T260 66 T400 70 L400 120 L0 120 Z" fill="${t}"/><path d="M0 92 Q80 78 170 88 T330 84 T400 88 L400 120 L0 120 Z" fill="${a}"/>`,
  scCloud = (t, a, e, s) =>
    `<g class="sc-cloud" style="animation-duration:${s}s;animation-delay:-${0.4 * s}s"><g transform="translate(${t} ${a}) scale(${e})"><ellipse cx="0" cy="0" rx="18" ry="7" fill="#fff" opacity=".75"/><ellipse cx="12" cy="-4" rx="12" ry="7" fill="#fff" opacity=".75"/><ellipse cx="-10" cy="-2" rx="9" ry="5" fill="#fff" opacity=".7"/></g></g>`,
  scTree = (t, a, e) =>
    `<path d="M${t} 100 L${t} ${100 - 0.3 * a}" stroke="#3a2614" stroke-width="${0.08 * a}"/><path d="M${t} ${100 - a} L${t + 0.32 * a} ${100 - 0.3 * a} L${t - 0.32 * a} ${100 - 0.3 * a} Z" fill="${e}"/><path d="M${t} ${100 - 1.12 * a} L${t + 0.24 * a} ${100 - 0.62 * a} L${t - 0.24 * a} ${100 - 0.62 * a} Z" fill="${dshade(e, 0.12)}"/>`,
  SCENES = {
    mine: () =>
      '<path d="M0 0 L400 0 L400 22 Q360 34 330 20 Q290 36 250 18 Q210 32 170 16 Q130 30 90 14 Q50 30 0 18 Z" fill="#14100b" opacity=".85"/><path d="M170 100 L170 34 M236 100 L236 34 M162 36 L244 36" stroke="#4a3018" stroke-width="7" stroke-linecap="round"/><path d="M170 100 L170 34 M236 100 L236 34 M162 36 L244 36" stroke="#6a4426" stroke-width="4" stroke-linecap="round"/><path d="M203 36 L203 46" stroke="#2a2018" stroke-width="1.2"/><circle class="sc-flick" cx="203" cy="50" r="14" fill="#ffc860" opacity=".22"/><rect x="199" y="45" width="8" height="10" rx="2" fill="#ffd27a" stroke="#2a2018" stroke-width="1.2"/><path d="M250 98 L400 98 M250 103 L400 103" stroke="#5a5048" stroke-width="2"/><g transform="translate(300 96)"><path d="M-22 -16 L22 -16 L18 0 L-18 0 Z" fill="#4a4440" stroke="#120d08" stroke-width="1.4"/><path d="M-18 -18 Q-6 -26 4 -18 Q14 -24 20 -18" fill="#7a5a3a"/><circle cx="-11" cy="2" r="4" fill="#2a2420" stroke="#120d08"/><circle cx="11" cy="2" r="4" fill="#2a2420" stroke="#120d08"/></g>' +
      [
        [30, 40, "#e8c040"],
        [120, 28, "#c8743a"],
        [350, 44, "#8ad8ff"],
        [270, 26, "#e8c040"],
        [380, 70, "#c8743a"],
      ]
        .map(([t, a, e], s) => `<circle class="sc-tw" style="animation-delay:-${0.6 * s}s" cx="${t}" cy="${a}" r="1.8" fill="${e}"/>`)
        .join(""),
    forest: () =>
      [
        [20, 70, "#1e3a18"],
        [90, 82, "#1a3414"],
        [160, 64, "#1e3a18"],
        [250, 86, "#1a3414"],
        [330, 72, "#1e3a18"],
        [390, 80, "#1a3414"],
      ]
        .map(([t, a, e]) => scTree(t, a, e))
        .join("") +
      [
        [60, 50, "#2e5a24"],
        [210, 58, "#2a5220"],
        [300, 52, "#2e5a24"],
      ]
        .map(([t, a, e]) => scTree(t, a, e))
        .join("") +
      '<path d="M0 0 L60 0 L140 120 L40 120 Z" fill="#fff6c0" opacity=".05"/>' +
      [
        [80, 0],
        [200, 2.4],
        [320, 4.4],
      ]
        .map(([t, a]) => `<path class="sc-leaf" style="animation-delay:-${a}s" d="M${t} 10 q4 -4 8 0 q-4 4 -8 0 Z" fill="#a8d84a"/>`)
        .join(""),
    fish: () =>
      `<path d="M0 0 L400 0 L400 60 L0 60 Z" fill="#6aa8d0" opacity=".25"/>${scHills("#1e4a3a", "#183c30")}<rect x="0" y="74" width="400" height="46" fill="#1a5a86" opacity=".85"/><path class="sc-wave" d="M-40 84 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#8ad8ff" stroke-width="1.2" fill="none" opacity=".6"/><path class="sc-wave s2" d="M-40 98 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#bfeaff" stroke-width="1" fill="none" opacity=".45"/><path d="M8 120 Q10 92 6 76 M16 120 Q18 96 22 80 M24 120 Q22 100 28 88" stroke="#3a6a2a" stroke-width="2.2" fill="none"/><path d="M340 74 L340 112 M372 74 L372 112 M330 74 L392 74" stroke="#5a3a1e" stroke-width="5"/><g class="sc-jump"><path d="M0 0 q6 -4 12 0 q-6 4 -12 0 Z M12 0 l4 -3 l0 6 Z" fill="#c8d8e8" transform="translate(250 84)"/></g>`,
    furnace: () =>
      '<rect x="0" y="0" width="400" height="120" fill="url(#scBrick)" opacity=".35"/><path d="M220 100 L220 40 Q260 14 300 40 L300 100 Z" fill="#5a3022" stroke="#120d08" stroke-width="2"/><rect x="250" y="0" width="22" height="30" fill="#4a281c" stroke="#120d08" stroke-width="2"/><path d="M242 100 L242 70 Q260 56 278 70 L278 100 Z" fill="#ffb02a"/><path class="sc-flick" d="M242 100 L242 70 Q260 56 278 70 L278 100 Z" fill="#fff0a0" opacity=".5"/><circle class="sc-flick" cx="260" cy="84" r="40" fill="#ff7a1a" opacity=".18"/>' +
      [0, 1.3, 2.6]
        .map((t) => `<circle class="sc-smoke" style="animation-delay:-${t}s" cx="261" cy="0" r="7" fill="#8a8078" opacity=".5"/>`)
        .join(""),
    anvil: () =>
      '<rect x="0" y="0" width="400" height="120" fill="#000" opacity=".2"/><circle class="sc-flick" cx="330" cy="70" r="46" fill="#ff7a1a" opacity=".2"/><path d="M296 100 L296 66 L364 66 L364 100 Z" fill="#3a3432" stroke="#120d08" stroke-width="2"/><path d="M304 66 Q330 54 356 66" fill="#ff8a2a"/><path d="M200 22 L200 52 M196 22 L204 22 M230 20 L230 50 M224 50 L236 50 M260 22 L262 54" stroke="#8a8a92" stroke-width="3" stroke-linecap="round"/><path d="M190 18 L280 18" stroke="#5a3a1e" stroke-width="4"/>' +
      [0, 0.5, 1.1, 1.6]
        .map(
          (t, a) =>
            `<circle class="sc-spark" style="animation-delay:-${t}s;--sx:${(a % 2 ? 1 : -1) * (8 + 5 * a)}px" cx="330" cy="62" r="1.4" fill="#ffd040"/>`,
        )
        .join(""),
    range: () =>
      '<rect x="0" y="0" width="400" height="80" fill="url(#scTile)" opacity=".3"/><path d="M180 34 L380 34" stroke="#5a3a1e" stroke-width="4"/><g fill="#7a7a82" stroke="#120d08" stroke-width="1.2"><rect x="196" y="20" width="16" height="14" rx="2"/><rect x="226" y="16" width="20" height="18" rx="3"/><rect x="330" y="22" width="14" height="12" rx="2"/></g><rect x="250" y="70" width="110" height="30" fill="#3a3432" stroke="#120d08" stroke-width="2"/><path d="M276 70 L276 58 L306 58 L306 70 Z" fill="#5a5a62" stroke="#120d08" stroke-width="1.4"/><circle class="sc-flick" cx="291" cy="86" r="18" fill="#ff7a1a" opacity=".2"/>' +
      [0, 1, 2]
        .map((t) => `<circle class="sc-steam" style="animation-delay:-${t}s" cx="291" cy="54" r="5" fill="#fff" opacity=".4"/>`)
        .join(""),
    fire: () =>
      `<rect x="0" y="0" width="400" height="120" fill="#0a0c24" opacity=".55"/>${scStars(18)}${scHills("#141a1a", "#0e1212")}<g transform="translate(320 100)"><path d="M-14 0 L14 -6 M-14 -6 L14 0" stroke="#4a2c14" stroke-width="5" stroke-linecap="round"/><path class="sc-flame" d="M-9 -4 Q-10 -20 0 -32 Q10 -20 9 -4 Z" fill="#ff7a1a"/><path class="sc-flame f2" d="M-5 -4 Q-5 -14 0 -22 Q5 -14 5 -4 Z" fill="#ffd040"/><circle class="sc-flick" cx="0" cy="-12" r="34" fill="#ff8a2a" opacity=".2"/></g>` +
      [0, 0.9, 1.8]
        .map(
          (t, a) =>
            `<circle class="sc-ember" style="animation-delay:-${t}s;--sx:${9 * (a - 1)}px" cx="320" cy="76" r="1.3" fill="#ffb02a"/>`,
        )
        .join(""),
    altar: () =>
      '<path d="M140 0 L190 120 L230 120 L180 0 Z" fill="#fff6d0" opacity=".08"/>' +
      [170, 230, 330, 390]
        .map(
          (t) =>
            `<rect x="${t - 7}" y="18" width="14" height="82" fill="#8a8478" stroke="#120d08" stroke-width="1.4"/><rect x="${t - 10}" y="14" width="20" height="6" fill="#a8a294" stroke="#120d08"/>`,
        )
        .join("") +
      '<rect x="250" y="74" width="60" height="26" fill="#6a6458" stroke="#120d08" stroke-width="1.6"/>' +
      [262, 298]
        .map(
          (t) =>
            `<rect x="${t - 2}" y="62" width="4" height="12" fill="#f0e8d0"/><path class="sc-flame" d="M${t} 62 q-3 -5 0 -9 q3 4 0 9 Z" fill="#ffd040"/><circle class="sc-flick" cx="${t}" cy="56" r="7" fill="#ffd27a" opacity=".3"/>`,
        )
        .join(""),
    craft: () =>
      '<path d="M170 30 L380 30 M170 56 L380 56" stroke="#5a3a1e" stroke-width="4"/><g fill="#a8784a" stroke="#120d08" stroke-width="1"><rect x="186" y="16" width="18" height="14"/><rect x="214" y="20" width="12" height="10"/><rect x="340" y="42" width="24" height="14"/></g><g transform="translate(290 76)"><circle r="20" fill="none" stroke="#6a4426" stroke-width="3"/><g class="sc-spin"><path d="M-20 0 L20 0 M0 -20 L0 20 M-14 -14 L14 14 M14 -14 L-14 14" stroke="#8a5a32" stroke-width="1.6"/></g><path d="M0 0 L-6 24 M0 0 L10 24" stroke="#5a3a1e" stroke-width="3"/></g>',
    fletch: () =>
      '<g transform="translate(330 60)"><circle r="26" fill="#f0e8d0" stroke="#120d08" stroke-width="1.6"/><circle r="19" fill="#c83a2a"/><circle r="12" fill="#f0e8d0"/><circle r="6" fill="#e8c040"/><path d="M-4 -2 L-30 -14" stroke="#5a3a1e" stroke-width="1.6"/><path d="M4 6 L-22 16" stroke="#5a3a1e" stroke-width="1.6"/></g><path d="M330 86 L320 100 M330 86 L340 100" stroke="#5a3a1e" stroke-width="3"/><g transform="translate(220 100)"><path d="M-12 0 L-14 -26 L14 -26 L12 0 Z" fill="#6a4426" stroke="#120d08" stroke-width="1.4"/>' +
      [-8, -3, 2, 7]
        .map(
          (t) =>
            `<path d="M${t} -26 L${t + 1} -44" stroke="#a8784a" stroke-width="1.4"/><path d="M${t + 1} -44 l-2 -4 l4 0 Z" fill="#e8e0d0"/>`,
        )
        .join("") +
      "</g>",
    herb: () =>
      '<path d="M170 28 L390 28 M170 54 L390 54" stroke="#5a3a1e" stroke-width="4"/>' +
      [
        [184, "#5ad85a"],
        [206, "#c84a8a"],
        [228, "#4a8ae8"],
        [330, "#e8c040"],
        [356, "#8a4ae8"],
        [200, "#e8743a", 54],
        [350, "#3ac8a8", 54],
      ]
        .map(
          ([t, a, e = 28]) =>
            `<path d="M${t - 5} ${e} L${t - 5} ${e - 10} Q${t} ${e - 16} ${t + 5} ${e - 10} L${t + 5} ${e} Z" fill="${a}" stroke="#120d08" stroke-width="1"/>`,
        )
        .join("") +
      '<g transform="translate(280 100)"><path d="M-22 -24 Q-24 0 0 0 Q24 0 22 -24 Z" fill="#2a2a2e" stroke="#120d08" stroke-width="1.6"/><ellipse cx="0" cy="-24" rx="22" ry="5" fill="#5ad85a"/>' +
      [0, 0.8, 1.6]
        .map((t, a) => `<circle class="sc-bub" style="animation-delay:-${t}s" cx="${8 * (a - 1)}" cy="-26" r="2.4" fill="#9aff8a"/>`)
        .join("") +
      "</g>",
    thieve: () =>
      [
        [210, "#c83a2a"],
        [320, "#3a6ac8"],
      ]
        .map(
          ([t, a]) =>
            `<path d="M${t - 40} 100 L${t - 40} 50 M${t + 40} 100 L${t + 40} 50" stroke="#5a3a1e" stroke-width="4"/><path d="M${t - 46} 50 L${t - 34} 30 L${t + 34} 30 L${t + 46} 50 Z" fill="${a}" stroke="#120d08" stroke-width="1.4"/><path d="M${t - 30} 30 L${t - 34} 50 M${t - 10} 30 L${t - 11} 50 M${t + 10} 30 L${t + 11} 50 M${t + 30} 30 L${t + 34} 50" stroke="#f0e8d0" stroke-width="5" opacity=".8"/><rect x="${t - 40}" y="70" width="80" height="10" fill="#7a5a3a" stroke="#120d08"/>`,
        )
        .join("") +
      [150, 262, 372]
        .map(
          (t, a) =>
            `<g class="sc-sway" style="animation-delay:-${0.6 * a}s"><path d="M${t} 100 L${t} 76 M${t} 70 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0" stroke="#0e0c0a" stroke-width="7" opacity=".55" stroke-linecap="round"/></g>`,
        )
        .join(""),
    runealtar: () =>
      `<rect x="0" y="0" width="400" height="120" fill="#1a0e3a" opacity=".45"/>${scStars(14)}` +
      [
        [190, 40],
        [250, 52],
        [330, 44],
        [385, 56],
      ]
        .map(
          ([t, a]) =>
            `<path d="M${t - 9} 100 L${t - 7} ${100 - a} L${t + 7} ${100 - a - 4} L${t + 9} 100 Z" fill="#4a4658" stroke="#120d08" stroke-width="1.4"/>`,
        )
        .join("") +
      ["ᚠ", "ᚱ", "ᛟ", "ᚨ"]
        .map(
          (t, a) =>
            `<text class="sc-glyph" style="animation-delay:-${0.9 * a}s" x="${215 + 45 * a}" y="${40 + (a % 2) * 12}" fill="#b48aff" font-size="14" text-anchor="middle">${t}</text>`,
        )
        .join(""),
    field: () =>
      `${scCloud(240, 20, 1, 60)}${scCloud(360, 34, 0.7, 80)}<circle cx="370" cy="20" r="10" fill="#fff4a0" opacity=".85"/>` +
      Array.from(
        { length: 10 },
        (t, a) =>
          `<path d="M${160 + 24 * a} 100 L${160 + 24 * a} 92 M${156 + 24 * a} 94 L${164 + 24 * a} 94" stroke="#7a5a3a" stroke-width="2"/>`,
      ).join("") +
      '<path d="M156 94 L400 94" stroke="#8a6a4a" stroke-width="1.6"/>',
    pasture: () =>
      `<rect x="0" y="0" width="400" height="60" fill="#6aa8d8" opacity=".3"/>${scCloud(220, 18, 0.9, 70)}${scHills("#4a7a2a", "#3a6a22")}<g transform="translate(320 100)"><path d="M-30 0 L-30 -30 L0 -46 L30 -30 L30 0 Z" fill="#a8302a" stroke="#120d08" stroke-width="1.6"/><path d="M-10 0 L-10 -18 L10 -18 L10 0 Z M-10 -18 L10 0 M10 -18 L-10 0" stroke="#f0e8d0" stroke-width="1.6" fill="#7a2018"/></g>` +
      Array.from({ length: 6 }, (t, a) => `<path d="M${150 + 22 * a} 100 L${150 + 22 * a} 90" stroke="#7a5a3a" stroke-width="2"/>`).join(
        "",
      ) +
      '<path d="M146 92 L266 92 M146 97 L266 97" stroke="#8a6a4a" stroke-width="1.4"/>',
    sawmill: () =>
      `<g transform="translate(300 64)"><g class="sc-spin fast"><circle r="22" fill="#b8bcc4" stroke="#120d08" stroke-width="1.4"/>${Array.from(
        { length: 16 },
        (t, a) => {
          const e = (a * Math.PI) / 8;
          return `<path d="M${(22 * Math.cos(e)).toFixed(1)} ${(22 * Math.sin(e)).toFixed(1)} l${(5 * Math.cos(e + 0.6)).toFixed(1)} ${(5 * Math.sin(e + 0.6)).toFixed(1)}" stroke="#8a8e96" stroke-width="2"/>`;
        },
      ).join("")}<circle r="4" fill="#5a5e66"/></g></g><rect x="230" y="84" width="140" height="10" fill="#6a4426" stroke="#120d08"/>` +
      [0, 1, 2]
        .map(
          (t) =>
            `<circle cx="${190 + 4 * t}" cy="${94 - 8 * t}" r="7" fill="#a8783a" stroke="#120d08" stroke-width="1.2"/><circle cx="${190 + 4 * t}" cy="${94 - 8 * t}" r="3" fill="#d8b070"/>`,
        )
        .join(""),
    workbench: () =>
      '<rect x="160" y="0" width="240" height="80" fill="url(#scPlank)" opacity=".3"/><g stroke="#8a8a92" stroke-width="3" stroke-linecap="round"><path d="M210 18 L210 40 M204 18 L216 18"/><path d="M250 16 L262 44"/><path d="M300 18 L300 44 M296 44 L304 44"/></g><rect x="230" y="72" width="130" height="8" fill="#8a5a32" stroke="#120d08" stroke-width="1.4"/><path d="M240 80 L240 100 M350 80 L350 100" stroke="#6a4426" stroke-width="5"/>',
    hunt: () =>
      `<rect x="0" y="0" width="400" height="60" fill="#8ac0d8" opacity=".25"/>${scHills("#4a6a2a", "#3a5a22")}` +
      [
        [180, 14],
        [260, 18],
        [370, 12],
      ]
        .map(([t, a]) => `<circle cx="${t}" cy="${100 - 0.6 * a}" r="${a}" fill="#2e4a1c"/>`)
        .join("") +
      [0, 4]
        .map(
          (t) =>
            `<path class="sc-bird" style="animation-delay:-${t}s" d="M0 20 q4 -4 8 0 q4 -4 8 0" stroke="#1a1a1a" stroke-width="1.4" fill="none"/>`,
        )
        .join("") +
      [0, 1.5]
        .map(
          (t, a) =>
            `<g class="sc-fly" style="animation-delay:-${t}s"><path d="M${230 + 90 * a} 74 l-4 -3 l0 6 Z M${230 + 90 * a} 74 l4 -3 l0 6 Z" fill="${a ? "#e8c040" : "#e86aa8"}"/></g>`,
        )
        .join(""),
  },
  SC_DEFS =
    '<defs><linearGradient id="scRead" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".4" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient><pattern id="scBrick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#5a2a1a"/><path d="M0 0 L24 0 M0 6 L24 6 M6 0 L6 6 M18 6 L18 12" stroke="#2a120a" stroke-width="1"/></pattern><pattern id="scTile" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#d8d0c0"/><path d="M0 0 L16 0 L16 16" stroke="#8a8478" stroke-width="1" fill="none"/></pattern><pattern id="scPlank" width="400" height="14" patternUnits="userSpaceOnUse"><rect width="400" height="14" fill="#8a5a32"/><path d="M0 13 L400 13" stroke="#4a2c14" stroke-width="1.4"/></pattern></defs>';
function sceneSVG(t) {
  const a = SCENES[t];
  if (!a) return "";
  const e = Math.min(6, S.workers?.[t] || 0),
    s = (M.rate?.[t] || 0) > 0 && !S.paused?.[t],
    i = scWorkerCol[t] || "#8a7a6a",
    r = Array.from({ length: e }, (t, a) => scWorker(62 + 16 * a, 1.05 - (a % 2) * 0.12, i, a, s)).join("");
  return `<svg class="st-scene" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SC_DEFS}${a()}${r}<rect x="150" y="0" width="250" height="120" fill="url(#scRead)"/></svg>`;
}
((viewSkill = ((t) =>
  function () {
    const a = t(),
      e = UI.curStation;
    return e && SCENES[e]
      ? a.replace(new RegExp(`<div class="stage-bg ${e}"></div>`), `<div class="stage-bg ${e}">${sceneSVG(e)}</div>`)
      : a;
  })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      const a = t(),
        e = UI.curStation;
      return e && SCENES[e] && !a.includes('class="st-scene"')
        ? a.replace(new RegExp(`<div class="stage-bg ${e}"></div>`), `<div class="stage-bg ${e}">${sceneSVG(e)}</div>`)
        : a;
    })(VIEWS.skill)),
  (viewSig = ((t) =>
    function () {
      if ("skill" !== UI.view) return t();
      const a = UI.curStation;
      return t() + "|sc" + Math.min(6, S.workers?.[a] || 0) + ((M.rate?.[a] || 0) > 0 && !S.paused?.[a] ? "b" : "i");
    })(viewSig)));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.stage-bg .st-scene{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}\n.st-scene *{transform-box:fill-box}\n.scw.on{animation:scBob .7s ease-in-out infinite alternate}.scw.on .scw-arm{transform-origin:0% 100%;animation:scSwing .7s ease-in-out infinite alternate}\n@keyframes scBob{to{transform:translateY(-1px)}}\n@keyframes scSwing{from{transform:rotate(-30deg)}to{transform:rotate(25deg)}}\n.sc-tw{animation:scTw 3s ease-in-out infinite}@keyframes scTw{0%,100%{opacity:.15}50%{opacity:1}}\n.sc-flick{animation:scFlick 1.6s ease-in-out infinite alternate}@keyframes scFlick{0%{opacity:.12}40%{opacity:.3}70%{opacity:.18}100%{opacity:.34}}\n.sc-leaf{animation:scLeaf 6s linear infinite}@keyframes scLeaf{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translate(-40px,100px) rotate(320deg);opacity:0}}\n.sc-wave{animation:scWave 4s linear infinite}.sc-wave.s2{animation-duration:6s;animation-direction:reverse}@keyframes scWave{to{transform:translateX(40px)}}\n.sc-jump{animation:scJump 7s ease-in-out infinite;opacity:0}@keyframes scJump{0%,80%{opacity:0;transform:translate(0,0) rotate(0)}84%{opacity:1;transform:translate(10px,-18px) rotate(-30deg)}90%{opacity:1;transform:translate(22px,-10px) rotate(30deg)}94%,100%{opacity:0;transform:translate(28px,4px) rotate(50deg)}}\n.sc-smoke,.sc-steam{animation:scSmoke 4s ease-out infinite}@keyframes scSmoke{0%{transform:translate(0,30px) scale(.6);opacity:0}20%{opacity:.5}100%{transform:translate(14px,-24px) scale(1.8);opacity:0}}\n.sc-steam{animation-duration:3s}\n.sc-spark{animation:scSpark 1.4s ease-out infinite}@keyframes scSpark{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--sx),-22px);opacity:0}}\n.sc-flame{transform-origin:50% 100%;animation:scFlame .45s ease-in-out infinite alternate}.sc-flame.f2{animation-duration:.33s}@keyframes scFlame{from{transform:scale(1,1)}to{transform:scale(.88,1.12)}}\n.sc-ember{animation:scEmber 2.4s ease-out infinite}@keyframes scEmber{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--sx),-60px);opacity:0}}\n.sc-spin{transform-origin:50% 50%;animation:scSpin 6s linear infinite}.sc-spin.fast{animation-duration:1.2s}@keyframes scSpin{to{transform:rotate(360deg)}}\n.sc-bub{animation:scBub 1.8s ease-out infinite}@keyframes scBub{0%{transform:translate(0,0) scale(.5);opacity:0}30%{opacity:1}100%{transform:translate(0,-18px) scale(1.2);opacity:0}}\n.sc-sway{transform-origin:50% 100%;animation:scSway 2.6s ease-in-out infinite alternate}@keyframes scSway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}\n.sc-glyph{animation:scGlyph 3.6s ease-in-out infinite}@keyframes scGlyph{0%,100%{transform:translateY(0);opacity:.35}50%{transform:translateY(-6px);opacity:1}}\n.sc-cloud{animation:scCloud linear infinite}@keyframes scCloud{from{transform:translateX(60px)}to{transform:translateX(-420px)}}\n.sc-bird{animation:scBird 12s linear infinite}@keyframes scBird{from{transform:translate(420px,8px)}to{transform:translate(-40px,0)}}\n.sc-fly{animation:scFly 3s ease-in-out infinite alternate}@keyframes scFly{from{transform:translate(0,0)}to{transform:translate(14px,-10px)}}\n@media (prefers-reduced-motion: reduce){.st-scene *{animation:none!important}}\n"),
    document.head.appendChild(t));
}
try {
  ((UI.force = !0), render());
} catch (t) {}
function scTier(t) {
  const a = STATIONS[t]?.skill,
    e = LV[a] || 1,
    s = rankOf(a) || 0;
  let r = "";
  return (
    (e >= 40 || s > 0) &&
      (r += `<g class="sc-sway" style="animation-duration:3.4s"><path d="M136 100 L136 52" stroke="#3a2614" stroke-width="2"/><path d="M137 53 L156 58 L137 64 Z" fill="${scWorkerCol[t] || "#c8a040"}" stroke="#120d08" stroke-width="1"/>${s ? `<text x="143" y="61" font-size="6" fill="#fff6c0" text-anchor="middle">★${s}</text>` : ""}</g>`),
    (e >= 80 || s >= 3) &&
      (r += Array.from(
        { length: 7 },
        (t, a) =>
          `<circle class="sc-tw" style="animation-delay:-${0.5 * a}s" cx="${20 + 55 * a}" cy="${30 + ((23 * a) % 50)}" r="1.3" fill="#ffd84a"/>`,
      ).join("")),
    r
  );
}
const sceneSVG0 = sceneSVG;
sceneSVG = function (t) {
  const a = sceneSVG0(t);
  return a ? a.replace('<rect x="150" y="0"', scTier(t) + '<rect x="150" y="0"') : a;
};
let SC_POP = 0;
doYield = ((t) =>
  function (a, e, s) {
    const i = t.apply(this, arguments);
    try {
      if (i > 0 && !OFF && "skill" === UI.view && UI.curStation === a && SCENES[a]) {
        const t = performance.now();
        if (t - SC_POP < 650) return i;
        SC_POP = t;
        const a = Object.keys(e?.out || {})[0],
          s = document.querySelector(".stage");
        if (!a || !ITEMS[a] || !s) return i;
        const r = document.createElement("div");
        ((r.className = "sc-pop"),
          (r.innerHTML = itemIcon(a) + (i > 1 ? `<b>×${i}</b>` : "")),
          (r.style.left = 18 + 14 * Math.random() + "%"),
          s.appendChild(r),
          setTimeout(() => r.remove(), 1200));
      }
    } catch (t) {}
    return i;
  })(doYield);
{
  const t = document.createElement("style");
  ((t.textContent =
    ".stage .sc-pop{position:absolute;bottom:14%;z-index:3;width:22px;height:22px;pointer-events:none;animation:scPop 1.15s ease-out forwards;filter:drop-shadow(0 1px 2px #000)}\n.stage .sc-pop .ico{width:22px;height:22px}.stage .sc-pop b{position:absolute;left:18px;top:-4px;font-size:.62rem;color:#ffd84a;text-shadow:0 1px 2px #000}\n@keyframes scPop{0%{transform:translateY(6px) scale(.4);opacity:0}20%{transform:translateY(-6px) scale(1.1);opacity:1}100%{transform:translateY(-34px) scale(.9);opacity:0}}\n@media (prefers-reduced-motion: reduce){.stage .sc-pop{animation-duration:.01s}}"),
    document.head.appendChild(t));
}
//# sourceURL=ext131.js
