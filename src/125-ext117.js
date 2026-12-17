"use strict";
const A3K = 'stroke="#000" stroke-width="1.2" stroke-linejoin="round"',
  a3cook = (a) => shade(mixHex(a, "#b8743a", 0.55), -0.05),
  GRILL = '<path d="M9 19 L15 13 M13 21 L19 15" stroke="#4a200c" stroke-width="1.3" stroke-linecap="round"/>';
function a3fish(a, t) {
  const e = t ? a3cook : (a) => a,
    l = t ? "" : '<circle cx="7" cy="15" r="1.3" fill="#000"/><circle cx="6.6" cy="14.6" r=".4" fill="#fff"/>';
  let r = "";
  switch (a) {
    case "tuna":
      r = `<path d="M24 16 L30 9 L28.5 16 L30 23 Z" fill="${e("#1e3a6a")}" ${A3K}/>\n        <path d="M3 16 C 7 9.5, 18 9, 24.5 16 C 18 23, 7 22.5, 3 16 Z" fill="${e("#c8d4dc")}" ${A3K}/>\n        <path d="M3.4 15.4 C 7 10, 18 9.4, 24.2 15.6 C 17 14, 9 14.4, 3.4 15.4 Z" fill="${e("#1e3a6a")}"/>\n        <path d="M14 10.6 L17 7.6 L18.6 11" fill="${e("#1e3a6a")}" ${A3K}/><path d="M19 11.8 l1 -1.6 l.8 1.8 M21 13 l1 -1.4 l.6 1.8 M19.4 20 l1 1.6 l.8 -1.8" stroke="${e("#f0c020")}" stroke-width="1.1" fill="${e("#f0c020")}"/>`;
      break;
    case "snapper":
      r = `<path d="M23 16 L30 10 L28 16 L30 22 Z" fill="${e("#b82e26")}" ${A3K}/>\n        <path d="M3 17 C 5 9, 17 6, 24 15 C 18 24, 7 24, 3 17 Z" fill="${e("#e0483c")}" ${A3K}/>\n        <path d="M5 19 C 10 22, 17 22, 22 17" fill="none" stroke="${e("#f6b0a0")}" stroke-width="2"/>\n        <path d="M9 9.6 L11 5.4 L13 8.6 L15 5 L16.6 8.8 L18.6 6.4 L19.4 10.4" fill="${e("#c8382e")}" ${A3K}/>`;
      break;
    case "ray":
      return (
        (r = `<path d="M16 21 C 18 25, 21 28, 26 30" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round"/><path d="M16 21 C 18 25, 21 28, 26 30" fill="none" stroke="${e("#6a6070")}" stroke-width="1.2" stroke-linecap="round"/>\n        <path d="M16 4 C 20 7, 26 11, 29 15 C 24 18, 19 20, 16 22 C 13 20, 8 18, 3 15 C 6 11, 12 7, 16 4 Z" fill="${e("#7a7484")}" ${A3K}/>\n        <path d="M16 6 C 18 10, 18 16, 16 21 C 14 16, 14 10, 16 6 Z" fill="${e("#5e5868")}"/>\n        ${t ? "" : '<circle cx="13.6" cy="9.6" r="1" fill="#000"/><circle cx="18.4" cy="9.6" r="1" fill="#000"/>'}<circle cx="10" cy="14" r=".9" fill="${e("#a8a2b0")}"/><circle cx="22" cy="14" r=".9" fill="${e("#a8a2b0")}"/>`),
        r + (t ? GRILL : "")
      );
    case "herring":
      r = `<path d="M23 16 L29 11.5 L27.6 16 L29 20.5 Z" fill="${e("#4a6a8a")}" ${A3K}/>\n        <path d="M3 16 C 8 11.5, 18 11.5, 24 16 C 18 20.5, 8 20.5, 3 16 Z" fill="${e("#dfe6ec")}" ${A3K}/>\n        <path d="M3.4 15.6 C 8 12, 18 12, 23.6 15.8 C 16 14.8, 9 15, 3.4 15.6 Z" fill="${e("#4a6a8a")}"/>\n        <path d="M8 17.4 C 12 18.4, 17 18.4, 21 17" stroke="${e("#9ab8d0")}" fill="none" stroke-width=".9"/>`;
      break;
    case "guppy":
      return (
        (r = `<path d="M15 16 C 19 9, 27 6, 30 9 C 28 13, 28 19, 30 23 C 27 26, 19 23, 15 16 Z" fill="${e("#ff8a2a")}" ${A3K}/>\n        <path d="M18 16 C 21 11, 26 9.4, 28.4 10.4 M18 16 C 22 16, 26 16, 28.4 16 M18 16 C 21 21, 26 22.6, 28.4 21.6" stroke="${e("#3a7aff")}" stroke-width="1.4" fill="none"/>\n        <path d="M5 16 C 7 12.4, 13 12.4, 17 16 C 13 19.6, 7 19.6, 5 16 Z" fill="${e("#9ab0a0")}" ${A3K}/>`),
        r + (t ? GRILL : '<circle cx="8" cy="15.4" r="1.1" fill="#000"/>')
      );
    case "rainbow":
      r = `<path d="M23 16 L30 10 L28.6 16 L30 22 Z" fill="${e("#6a7a3a")}" ${A3K}/>\n        <path d="M3 16 C 8 9.6, 19 9.6, 24 16 C 19 22.4, 8 22.4, 3 16 Z" fill="${e("#c8c890")}" ${A3K}/>\n        <path d="M3.6 15.2 C 8 10.4, 19 10.4, 23.6 15.4 C 16 13.6, 9 13.8, 3.6 15.2 Z" fill="${e("#6a7a3a")}"/>\n        <path d="M5 16.6 C 10 15.6, 17 15.6, 23 16.6" stroke="${e("#e8608a")}" stroke-width="2.2" fill="none" stroke-linecap="round"/>\n        <g fill="${e("#2a2a1a")}"><circle cx="12" cy="12.6" r=".7"/><circle cx="15.6" cy="12.2" r=".7"/><circle cx="19" cy="13" r=".7"/><circle cx="25.6" cy="13.6" r=".6"/><circle cx="26.4" cy="18" r=".6"/></g>`;
      break;
    case "marlin":
      return (
        (r = `<path d="M24 16 L30.5 9 L29 16 L30.5 23 Z" fill="${e("#1e4a9a")}" ${A3K}/>\n        <path d="M10 13 C 12 4, 20 4, 22 12" fill="${e("#2a5ab8")}" ${A3K}/>\n        <path d="M1 15.6 L8 15" stroke="#000" stroke-width="2.4" stroke-linecap="round"/><path d="M1 15.6 L8 15" stroke="${e("#2a3a5a")}" stroke-width="1.1" stroke-linecap="round"/>\n        <path d="M7 16 C 11 11, 19 10.6, 24.6 16 C 19 21.4, 11 21, 7 16 Z" fill="${e("#d0dae6")}" ${A3K}/>\n        <path d="M7.4 15.6 C 11 11.6, 19 11, 24.2 15.8 C 17 14.4, 12 14.6, 7.4 15.6 Z" fill="${e("#1e4a9a")}"/>\n        <path d="M12 17 L12 19 M15 17 L15 19.6 M18 17 L18 19.4" stroke="${e("#7aa0e0")}" stroke-width=".8"/>`),
        r + (t ? GRILL : '<circle cx="10" cy="15" r="1.1" fill="#000"/>')
      );
  }
  return r + (t ? GRILL : l);
}
const A3_FISH = {
  trout: "tuna",
  monkfish: "snapper",
  manta_ray: "ray",
  shrimp: "herring",
  sardine: "guppy",
  voidborn_eel: "rainbow",
  sailfish: "marlin",
};
for (const [a, t] of Object.entries(A3_FISH))
  ((SHAPES["a3f_" + t] = () => a3fish(t, !1)),
    (SHAPES["a3c_" + t] = () => a3fish(t, !0)),
    ITEMS["raw_" + a] && (ITEMS["raw_" + a].kind = "a3f_" + t),
    ITEMS[a] && (ITEMS[a].kind = "a3c_" + t));
function a3log(a, t, e = "", l) {
  return `<path d="M5 12 L23 6 L28 20 L10 26 Z" fill="${a}" ${A3K}/>\n    ${l ?? `<path d="M12 13 L24 9 M14 20 L26 16" stroke="${shade(a, -0.35)}" stroke-width="1"/>`}\n    <ellipse cx="7.5" cy="19" rx="3.2" ry="7" transform="rotate(-18 7.5 19)" fill="${t}" ${A3K}/>\n    <ellipse cx="7.5" cy="19" rx="1.4" ry="3.2" transform="rotate(-18 7.5 19)" fill="none" stroke="${shade(t, -0.28)}" stroke-width="1"/>${e}`;
}
const SPARK = (a, t, e = 1, l = "#fff") =>
    `<path d="M${a} ${t - 2.4 * e} L${a + 0.6 * e} ${t - 0.6 * e} L${a + 2.4 * e} ${t} L${a + 0.6 * e} ${t + 0.6 * e} L${a} ${t + 2.4 * e} L${a - 0.6 * e} ${t + 0.6 * e} L${a - 2.4 * e} ${t} L${a - 0.6 * e} ${t - 0.6 * e} Z" fill="${l}"/>`,
  A3_LOGS = {
    oak_logs: () =>
      a3log(
        "#6a4a2e",
        "#e2c79a",
        '<path d="M19 6.6 L21 2.6 M20 4.8 L22.6 3.6 M20 4.8 L18 3.4 M19.6 6 L22.4 5.4" stroke="#2e6a32" stroke-width="1.3" stroke-linecap="round"/>',
      ),
    willow_logs: () =>
      a3log("#8a5a34", "#f0d9a8", `<path d="M18 11 C 17 13, 17 14.4, 18 15 C 19 14.4, 19 13, 18 11 Z" fill="#f0a020" ${A3K}/>`),
    maple_logs: () =>
      a3log(
        "#f0ede4",
        "#f3e3c0",
        "",
        '<path d="M12 11 L15 10 M18 9 L21 8 M14 17 L17 16 M20 15 L24 14 M13 22 L15 21.4 M19 20.4 L22 19.6" stroke="#2a2a2a" stroke-width="1.3" stroke-linecap="round"/>',
      ),
    mapleleaf_logs: () =>
      a3log(
        "#7a4a2a",
        "#e8c890",
        `<path d="M22 3 L23 5 L25 4.4 L24.4 6.4 L26.4 7 L24.6 8 L25 10 L23 9 L22 10.8 L21 9 L19 10 L19.6 8 L17.6 7 L19.6 6.4 L19 4.4 L21 5 Z" fill="#d8402a" ${A3K}/>`,
      ),
    magic_logs: () =>
      a3log(
        "#3a2a6a",
        "#c8b4ff",
        `<path d="M13 13 l2 -1 l-1 2 l2 -1 M19 11 l1.6 1 l.4 -2 M16 19 l2 -1 l-.6 2" stroke="#9ad8ff" stroke-width="1" fill="none"/>${SPARK(25, 6, 0.8, "#bfe8ff")}`,
      ),
    elder_logs: () =>
      a3log(
        "#2a2420",
        "#6a8a3a",
        `<path d="M14 21 C 14 23, 13.4 24, 14 25 C 15 24, 14.6 23, 14 21 Z M21 18 C 21 20.4, 20.4 21.4, 21 22.6 C 22 21.4, 21.6 20.4, 21 18 Z" fill="#7aff5a" ${A3K}/>`,
      ),
    starwood_logs: () => a3log("#d8d0f0", "#ffffff", `${SPARK(18, 12, 0.9, "#fff8c0")}${SPARK(24, 16, 0.6, "#fff")}`),
    ancient_starwood_logs: () =>
      a3log("#e8d8a0", "#fff6dc", `${SPARK(18, 12, 1, "#fff")}${SPARK(24, 16, 0.7, "#fff8c0")}${SPARK(25, 5, 0.6, "#fff")}`),
    emagic_logs: () =>
      a3log(
        "#1e5a6a",
        "#9af0f0",
        `<path d="M13 13 l2 -1 l-1 2 l2 -1 M19 11 l1.6 1 l.4 -2 M16 19 l2 -1 l-.6 2" stroke="#d0ffff" stroke-width="1" fill="none"/>${SPARK(25, 6, 0.8, "#d0ffff")}`,
      ),
  };
for (const [a, t] of Object.entries(A3_LOGS)) ITEMS[a] && ((SHAPES["a3l_" + a] = t), (ITEMS[a].kind = "a3l_" + a));
const A3_TINT = { oak_plank: "#cfa76e", birch_plank: "#c0603a", redmaple_plank: "#b0702e" },
  STEM = (a, t = "#2e5a22", e = 1.6) =>
    `<path d="${a}" stroke="#000" stroke-width="${e + 1.4}" fill="none" stroke-linecap="round"/><path d="${a}" stroke="${t}" stroke-width="${e}" fill="none" stroke-linecap="round"/>`,
  LEAF = (a, t, e, l, r, o) => `<ellipse cx="${a}" cy="${t}" rx="${e}" ry="${l}" transform="rotate(${r} ${a} ${t})" fill="${o}" ${A3K}/>`,
  A3_HERBS = {
    ghostsage: () =>
      STEM("M16 29 L16 10") +
      LEAF(11, 13, 5, 3, -30, "#8aa88a") +
      LEAF(21, 11, 5, 3, 30, "#9ab89a") +
      LEAF(11.4, 21, 4.6, 2.8, -20, "#7a987a") +
      LEAF(20.6, 19, 4.6, 2.8, 20, "#8aa88a") +
      '<path d="M8 14.6 L14 11.4 M18 9.4 L24 12.6" stroke="#d8e8d0" stroke-width=".7"/>',
    embercress: () =>
      STEM("M16 30 L16 4") +
      [6, 9, 12, 15, 18, 21, 24]
        .map(
          (a) =>
            `<path d="M16 ${a} L11 ${a - 2.6} M16 ${a} L21 ${a - 2.6}" stroke="#000" stroke-width="2.6" stroke-linecap="round"/><path d="M16 ${a} L11 ${a - 2.6} M16 ${a} L21 ${a - 2.6}" stroke="#3a6a3a" stroke-width="1.3" stroke-linecap="round"/>`,
        )
        .join("") +
      '<circle cx="13" cy="5" r="1.2" fill="#7aa0e8" stroke="#000" stroke-width=".6"/><circle cx="19.4" cy="8.4" r="1.2" fill="#7aa0e8" stroke="#000" stroke-width=".6"/>',
    frostmint: () =>
      STEM("M16 29 L16 14") +
      `<path d="M16 15 C 9 15, 5 9, 7 4 L9 6 L10 3.4 L12 6 L13 3.6 L14.4 7 C 16 9, 16.6 12, 16 15 Z" fill="#3ac85a" ${A3K}/><path d="M16 17 C 23 17, 27 11, 25 6 L23 8 L22 5.4 L20 8 L19 5.6 L17.6 9 C 16 11, 15.4 14, 16 17 Z" fill="#4ad86a" ${A3K}/><path d="M15.6 14 L9 6 M16.4 16 L23 8" stroke="#1e8a3a" stroke-width=".8"/>`,
    halowort: () =>
      STEM("M11 30 L12 9") +
      STEM("M16 30 L16 6") +
      STEM("M21 30 L20 9") +
      [
        [12, 9],
        [16, 6],
        [20, 9],
      ]
        .map(
          ([a, t]) =>
            `<path d="M${a - 2} ${t + 7} C ${a - 2.4} ${t + 2}, ${a - 1} ${t - 3}, ${a} ${t - 4} C ${a + 1} ${t - 3}, ${a + 2.4} ${t + 2}, ${a + 2} ${t + 7} Z" fill="#9a6ad8" ${A3K}/><path d="M${a - 1.4} ${t + 4} L${a + 1.4} ${t + 3} M${a - 1.4} ${t + 1} L${a + 1.4} ${t}" stroke="#c8a8f8" stroke-width=".8"/>`,
        )
        .join(""),
    mendleaf: () =>
      STEM("M16 30 L16 12") +
      STEM("M16 20 L10 13") +
      STEM("M16 18 L22 12") +
      [
        [16, 9, 5],
        [9, 11, 3.4],
        [23, 10, 3.4],
      ]
        .map(
          ([a, t, e]) =>
            `<ellipse cx="${a}" cy="${t}" rx="${e}" ry="${0.55 * e}" fill="#f4f0e4" ${A3K}/><circle cx="${a - 0.4 * e}" cy="${t - 0.4}" r=".7" fill="#d8d0b8"/><circle cx="${a + 0.4 * e}" cy="${t}" r=".7" fill="#d8d0b8"/>`,
        )
        .join(""),
    sunfennel: () =>
      STEM("M16 30 L16 14", "#6a9a3a") +
      [
        [-1, 0],
        [1, 0],
        [-1, 1],
        [1, 1],
      ]
        .map(
          ([a, t]) =>
            `<path d="M16 ${16 + 6 * t} C ${16 + 4 * a} ${12 + 6 * t}, ${16 + 8 * a} ${8 + 6 * t}, ${16 + 10 * a} ${5 + 6 * t} M${16 + 3 * a} ${13.6 + 6 * t} L${16 + 4 * a} ${10 + 6 * t} M${16 + 6 * a} ${11 + 6 * t} L${16 + 8 * a} ${8.6 + 6 * t} M${16 + 6 * a} ${11 + 6 * t} L${16 + 9.6 * a} ${10.6 + 6 * t}" stroke="#9ad06a" stroke-width="1.3" fill="none" stroke-linecap="round"/>`,
        )
        .join(""),
    dozebloom: () =>
      STEM("M16 30 L16 16") +
      LEAF(12, 23, 4, 1.8, -30, "#4a9a4a") +
      Array.from({ length: 10 }, (a, t) => {
        const e = (36 * t * Math.PI) / 180;
        return `<ellipse cx="${(16 + 6 * Math.cos(e)).toFixed(1)}" cy="${(11 + 6 * Math.sin(e)).toFixed(1)}" rx="3.4" ry="1.5" transform="rotate(${36 * t} ${(16 + 6 * Math.cos(e)).toFixed(1)} ${(11 + 6 * Math.sin(e)).toFixed(1)})" fill="#ffffff" ${A3K}/>`;
      }).join("") +
      `<circle cx="16" cy="11" r="3.2" fill="#f0c020" ${A3K}/>`,
    ironroot: () =>
      STEM("M16 30 L16 12") +
      LEAF(11.6, 22, 4.4, 2, -25, "#4a8a3a") +
      [
        [16, 8],
        [12, 10],
        [20, 10],
        [14, 12.6],
        [18, 12.6],
        [16, 5.4],
      ]
        .map(([a, t]) => `<circle cx="${a}" cy="${t}" r="2.4" fill="#f4c0d8" ${A3K}/><circle cx="${a}" cy="${t}" r=".8" fill="#d870a0"/>`)
        .join(""),
    briarrose: () =>
      STEM("M16 30 L16 14") +
      LEAF(11.6, 22, 4.6, 2.2, -30, "#2e7a3a") +
      LEAF(20.4, 20, 4.6, 2.2, 30, "#2e7a3a") +
      `<path d="M16 15 C 9 14, 8 7, 12 5 C 13 3, 19 3, 20 5 C 24 7, 23 14, 16 15 Z" fill="#d8303a" ${A3K}/><path d="M12 6 C 14 8, 18 8, 20 6 M13 10 C 15 12, 18 11, 19 9 M16 5 C 15 7, 16 9, 17 9" stroke="#8a1018" stroke-width="1" fill="none"/>`,
    rockroot: () =>
      '<path d="M16 14 C 12 18, 11 22, 9 29 M16 14 C 17 19, 16 24, 17 30 M16 14 C 20 18, 22 22, 24 28" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 14 C 12 18, 11 22, 9 29 M16 14 C 17 19, 16 24, 17 30 M16 14 C 20 18, 22 22, 24 28" stroke="#b08a5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      LEAF(11, 8, 5, 2.4, -40, "#3a7a3a") +
      LEAF(21, 8, 5, 2.4, 40, "#3a7a3a") +
      LEAF(16, 6, 5, 2.2, 90, "#4a8a3a") +
      '<circle cx="14.4" cy="18" r=".8" fill="#000"/><circle cx="17.6" cy="18" r=".8" fill="#000"/><path d="M14.6 20.6 C 15.6 21.4, 16.6 21.4, 17.4 20.6" stroke="#000" stroke-width=".8" fill="none"/>',
    fangbane: () =>
      STEM("M16 30 L16 6") +
      LEAF(12, 24, 4.4, 2, -30, "#3a6a3a") +
      [
        [16, 6],
        [13.4, 11],
        [18.6, 13],
        [14.6, 17],
      ]
        .map(
          ([a, t]) =>
            `<path d="M${a - 2.4} ${t + 2} C ${a - 3} ${t - 2}, ${a - 1} ${t - 4}, ${a} ${t - 4} C ${a + 2} ${t - 4}, ${a + 3.4} ${t - 1}, ${a + 2.4} ${t + 2} Z" fill="#4a50d8" ${A3K}/><path d="M${a - 1} ${t - 2.4} C ${a} ${t - 3}, ${a + 1} ${t - 2.6}, ${a + 1.4} ${t - 1.6}" stroke="#a8b0ff" stroke-width=".8" fill="none"/>`,
        )
        .join(""),
    duskbell: () =>
      STEM("M16 30 L16 12") +
      LEAF(10.6, 15, 5, 2.6, -25, "#3a6a3a") +
      LEAF(21.4, 15, 5, 2.6, 25, "#3a6a3a") +
      [
        [14, 21],
        [18, 21.6],
        [16, 24.6],
        [12.6, 24.4],
        [19.6, 25],
      ]
        .map(
          ([a, t]) =>
            `<circle cx="${a}" cy="${t}" r="2.1" fill="#2a1a3a" ${A3K}/><circle cx="${a - 0.7}" cy="${t - 0.7}" r=".55" fill="#c8b0f0"/>`,
        )
        .join(""),
    kingsroot: () =>
      '<path d="M16 13 C 15 18, 12 21, 9 28 M16 13 C 17 18, 20 21, 23 28" stroke="#000" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 13 C 15 18, 12 21, 9 28 M16 13 C 17 18, 20 21, 23 28" stroke="#e8d8a8" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      STEM("M16 14 L16 6") +
      LEAF(12, 8, 4, 1.8, -35, "#3a8a3a") +
      LEAF(20, 8, 4, 1.8, 35, "#3a8a3a") +
      [
        [16, 4],
        [14.6, 5.4],
        [17.4, 5.4],
      ]
        .map(([a, t]) => `<circle cx="${a}" cy="${t}" r="1.5" fill="#e0302a" ${A3K}/>`)
        .join(""),
    limpwurt_root: () =>
      `<path d="M12 6 C 13 14, 15 20, 18 29" stroke="#000" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 6 C 13 14, 15 20, 18 29" stroke="#8a5a2a" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M13 12 L15 12.6 M14 18 L16 18.4 M15.6 23 L17.6 23.4" stroke="#5a3a1a" stroke-width=".9"/><circle cx="20" cy="9" r="5" fill="#9a4ab8" ${A3K}/>` +
      Array.from({ length: 10 }, (a, t) => {
        const e = (36 * t * Math.PI) / 180;
        return `<path d="M${(20 + 4.4 * Math.cos(e)).toFixed(1)} ${(9 + 4.4 * Math.sin(e)).toFixed(1)} l${(2 * Math.cos(e)).toFixed(1)} ${(2 * Math.sin(e)).toFixed(1)}" stroke="#5a2a7a" stroke-width="1" stroke-linecap="round"/>`;
      }).join(""),
  };
for (const [a, t] of Object.entries(A3_HERBS)) ITEMS[a] && ((SHAPES["a3h_" + a] = t), (ITEMS[a].kind = "a3h_" + a));
const A3_METAL = { primal: "#d9b13b", dusk: "#2e2640", dusksteel: "#2e2640", granite: "#2b2633" };
for (const a in ITEMS) {
  const t = ITEMS[a],
    e = a.match(/^(primal|dusksteel|dusk|granite)_/);
  e && t.tint && (t.tint = "primal_ore" === a ? "#e8c050" : "dusk_ore" === a ? "#6a5a90" : A3_METAL[e[1]]);
}
for (const a in A3_TINT) ITEMS[a] && (ITEMS[a].tint = A3_TINT[a]);
((SHAPES.a3_bloodstone = () =>
  SHAPES.gem("#2e6b45") +
  '<circle cx="14" cy="13" r="1" fill="#d8202a"/><circle cx="18.6" cy="15.6" r=".8" fill="#d8202a"/><circle cx="15.6" cy="19" r=".7" fill="#d8202a"/>'),
  (SHAPES.a3_shadowgem = () => SHAPES.gem("#3a2a58") + '<path d="M18 8 L21 11" stroke="#b890ff" stroke-width="1" opacity=".9"/>'));
for (const [a, t] of [
  ["cut_bloodstone", "a3_bloodstone"],
  ["cut_shadowgem", "a3_shadowgem"],
])
  ITEMS[a] && (ITEMS[a].kind = t);
for (const [a, t] of [
  ["bloodstone", "#2e6b45"],
  ["shadowgem", "#3a2a58"],
])
  ITEMS[a] && (ITEMS[a].tint = t);
for (const a in _iconCache) delete _iconCache[a];
try {
  ((UI.force = !0), render());
} catch (a) {}
//# sourceURL=ext117.js
