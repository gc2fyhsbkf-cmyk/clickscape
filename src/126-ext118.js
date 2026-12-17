"use strict";
QUAL[4].c = "#ffcc33";
const AR_FAMS = [
    "primordial",
    "voidsteel",
    "voidforged",
    "starmetal",
    "godforged",
    "eternal",
    "divine",
    "exalted",
    "ascended",
    "void",
    "dusksteel",
    "ancientmetal",
    "bluesteel",
    "primal",
    "dragon",
    "bronze",
    "steel",
    "iron",
    "volcanic",
  ],
  AR_PIECES = new Set([
    "full_helm",
    "platebody",
    "platelegs",
    "kiteshield",
    "gauntlets",
    "sabatons",
    "scimitar",
    "dagger",
    "2h_sword",
    "warhammer",
    "defender",
    "boots",
  ]),
  AR_ST = {
    bronze: { m: "forged", v: 0, base: "#b5793f", lite: "#f0b878", dark: "#5a3416", acc: "#6a4426" },
    iron: { m: "forged", v: 1, base: "#6c6865", lite: "#aaa49e", dark: "#2a2624", acc: "#8a4a30" },
    steel: { m: "forged", v: 2, base: "#a9b2bc", lite: "#f2f6fa", dark: "#47505a", acc: "#6a7480" },
    bluesteel: { m: "fluted", v: 3, base: "#3a54c0", lite: "#9ab4ff", dark: "#141c58", acc: "#dfe6ff" },
    ancientmetal: { m: "ancient", v: 4, base: "#3f7a5c", lite: "#8ad0a8", dark: "#173828", acc: "#e0b84a", crest: "#b8302a" },
    volcanic: { m: "volcanic", v: 5, base: "#3a3332", lite: "#7a6c66", dark: "#120e0d", acc: "#5a4a44", glow: "#ff6a1a" },
    dusksteel: { m: "shadow", v: 6, base: "#2e2640", lite: "#6e5e92", dark: "#0c0914", acc: "#1c1626", glow: "#b48aff" },
    dragon: { m: "demonic", v: 7, base: "#2c1214", lite: "#8a2a2a", dark: "#0a0405", acc: "#e8dcc0", glow: "#ff3a26" },
    primal: { m: "regal", v: 8, base: "#d9b13b", lite: "#fff0a8", dark: "#7a5810", acc: "#f6f2ea", gem: "#2a6ae0" },
    void: { m: "ethereal", v: 9, base: "#2c2a4e", lite: "#8a86d0", dark: "#0e0c1e", acc: "#4a46a0", glow: "#8a6aff" },
    voidforged: { m: "ethereal", v: 9, base: "#2c2a4e", lite: "#8a86d0", dark: "#0e0c1e", acc: "#4a46a0", glow: "#8a6aff" },
    ascended: { m: "ethereal", v: 9, base: "#e6dfca", lite: "#ffffff", dark: "#8a8068", acc: "#c8b88a", glow: "#ffe28a" },
    exalted: { m: "ethereal", v: 10, base: "#9ccfe6", lite: "#f0fbff", dark: "#3a6a84", acc: "#e0f6ff", glow: "#7ad8ff" },
    divine: { m: "ethereal", v: 10, base: "#f4ead0", lite: "#ffffff", dark: "#a08850", acc: "#ffd24a", glow: "#ffd24a" },
    eternal: { m: "ethereal", v: 11, base: "#2fb4a6", lite: "#b8fff4", dark: "#0e4a44", acc: "#d8fff8", glow: "#9afff0" },
    godforged: { m: "ethereal", v: 12, base: "#d8622a", lite: "#ffc88a", dark: "#5a1e08", acc: "#ffe0a0", glow: "#ffb040" },
    starmetal: { m: "ethereal", v: 13, base: "#1c2258", lite: "#7a8ad8", dark: "#080a20", acc: "#d8e0ff", glow: "#c8d8ff", stars: 1 },
    voidsteel: { m: "ethereal", v: 14, base: "#16101f", lite: "#6a4a8a", dark: "#050308", acc: "#2a1a3a", glow: "#d040ff" },
    primordial: { m: "ethereal", v: 15, base: "#ece8ff", lite: "#ffffff", dark: "#8a84b0", acc: "#fff", glow: "#ff8af0", prism: 1 },
  };
function arInfo(e) {
  if (!e?.id) return null;
  const t = qBase(e.id),
    a = AR_FAMS.find((e) => t.startsWith(e + "_"));
  if (!a) return null;
  let l = t.slice(a.length + 1),
    r = null;
  const s = l.match(/^(.*)_(g|t)$/);
  if ((s && ((l = s[1]), (r = "g" === s[2] ? "#ffcc33" : "#e8eef6")), "boots" === l && (l = "sabatons"), !AR_PIECES.has(l))) return null;
  if ("void" === a && /knight|mage|melee|ranger/.test(l)) return null;
  const o = e.quality || 0;
  return { fam: a, st: AR_ST[a], piece: l, q: o, tr: o ? QUAL[o].c : r, gold: 4 === o || "#ffcc33" === r };
}
let AR_N = 0;
function arCtx(e, t) {
  const a = "ar" + ++AR_N,
    l = [],
    r = { ...e, uid: a, defs: l, icon: t, S: e.st };
  return (
    (r.g = (e, t, s = "h") => {
      const o = `${a}${e}`;
      r.S;
      return (
        l.push(
          `<linearGradient id="${o}" x1="0" y1="0" x2="${"h" === s ? 1 : 0}" y2="${"h" === s ? 0 : 1}"><stop offset="0" stop-color="${dshade(t, -0.45)}"/><stop offset=".32" stop-color="${dshade(t, 0.38)}"/><stop offset=".55" stop-color="${dshade(t, 0.06)}"/><stop offset="1" stop-color="${dshade(t, -0.5)}"/></linearGradient>`,
        ),
        `url(#${o})`
      );
    }),
    (r.blur = () => (
      r._bl ||
        (l.push(`<filter id="${a}gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter>`),
        (r._bl = 1)),
      `url(#${a}gl)`
    )),
    (r.glow = (e, t, a = 2) =>
      `<path d="${e}" stroke="${t}" stroke-width="${3 * a}" fill="none" opacity=".55" filter="${r.blur()}" stroke-linecap="round"/><path d="${e}" stroke="${t}" stroke-width="${a}" fill="none" stroke-linecap="round"/><path d="${e}" stroke="#fff" stroke-width="${0.35 * a}" fill="none" opacity=".8" stroke-linecap="round"/>`),
    (r.metal = r.g("m", r.S.base)),
    (r.metalV = r.g("mv", r.S.base, "v")),
    (r.trim = (e, t = 2.2) =>
      r.tr ? `<path d="${e}" stroke="${r.tr}" stroke-width="${t}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` : ""),
    r
  );
}
const AR_O = "#120d08",
  AR_K = (e = 2) => `stroke="${AR_O}" stroke-width="${e}" stroke-linejoin="round"`,
  arRivets = (e, t, a = 1.5) =>
    e.map(([e, l]) => `<circle cx="${e}" cy="${l}" r="${a}" fill="${dshade(t.S.base, 0.5)}" stroke="${AR_O}" stroke-width=".8"/>`).join(""),
  arSpark = (e, t, a, l) =>
    `<path d="M${e} ${t - 3 * a} L${e + 0.8 * a} ${t - 0.8 * a} L${e + 3 * a} ${t} L${e + 0.8 * a} ${t + 0.8 * a} L${e} ${t + 3 * a} L${e - 0.8 * a} ${t + 0.8 * a} L${e - 3 * a} ${t} L${e - 0.8 * a} ${t - 0.8 * a} Z" fill="${l}"/>`,
  arSmoke = (e, t, a, l) =>
    `<path d="M${e} ${t} C ${e - 6 * a} ${t - 6 * a}, ${e + 6 * a} ${t - 10 * a}, ${e} ${t - 16 * a} C ${e + 8 * a} ${t - 12 * a}, ${e + 2 * a} ${t - 6 * a}, ${e + 6 * a} ${t - 2 * a}" stroke="${l}" stroke-width="${2.2 * a}" fill="none" opacity=".5" stroke-linecap="round"/>`,
  arFil = (e, t, a, l) =>
    `<path d="M${e} ${t} c ${3 * a} ${-4 * a}, ${8 * a} ${-4 * a}, ${8 * a} 0 c 0 ${3 * a}, ${-4 * a} ${4 * a}, ${-5 * a} ${1.5 * a} M${e} ${t} c ${-3 * a} ${-4 * a}, ${-8 * a} ${-4 * a}, ${-8 * a} 0 c 0 ${3 * a}, ${4 * a} ${4 * a}, ${5 * a} ${1.5 * a}" stroke="${l}" stroke-width="${1.1 * a}" fill="none" stroke-linecap="round"/>`,
  arShards = (e, t, a = 3.4) =>
    t
      .map(
        ([t, l], r) =>
          `<path d="M${t} ${l - 1.6 * a} L${t + a} ${l} L${t} ${l + 1.6 * a} L${t - a} ${l} Z" fill="${e.S.glow}" opacity="${0.65 + (r % 2) * 0.25}" stroke="${dshade(e.S.glow, -0.4)}" stroke-width=".7"/>`,
      )
      .join(""),
  AR_FACE = (e) =>
    e
      ? '<ellipse cx="100" cy="41" rx="13" ry="12" fill="#1a120c"/>'
      : `<ellipse cx="94" cy="41" rx="1.9" ry="2.4" fill="${AR_O}"/><ellipse cx="106" cy="41" rx="1.9" ry="2.4" fill="${AR_O}"/><path d="M95 49 Q100 52 105 49" stroke="${AR_O}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
function arPlume(e) {
  if (e.q < 3 && (0 === e.q && e.gold && e.piece, 1)) return "";
  const t = e.tr;
  return `<path d="M101 14 Q106 -10 132 -8 Q126 -2 130 2 Q120 2 122 8 Q112 6 106 16 Z" fill="${t}" ${AR_K(1.6)}/><path d="M106 12 Q112 0 128 -6 M108 14 Q116 6 124 4" stroke="${dshade(t, -0.35)}" stroke-width="1.1" fill="none"/>`;
}
function arHelmFront(e) {
  const t = e.S,
    a = e.metal,
    l = [];
  switch (t.m) {
    case "forged":
      0 === t.v
        ? l.push(
            AR_FACE(e.icon),
            `<path d="M82 37 Q81 16 100 15 Q119 16 118 37 Z" fill="${a}" ${AR_K(2.2)}/><path d="M80 32 L120 32 L120 38 L80 38 Z" fill="${dshade(t.base, -0.25)}" ${AR_K(1.6)}/><path d="M97 37 L103 37 L102.4 52 L100 54 L97.6 52 Z" fill="${a}" ${AR_K(1.5)}/>`,
            `<path d="M100 16 L100 31" stroke="${dshade(t.base, 0.55)}" stroke-width="2" opacity=".7"/>`,
            arRivets(
              [
                [85, 35],
                [92, 35],
                [108, 35],
                [115, 35],
              ],
              e,
              1.3,
            ),
            `<circle cx="100" cy="15" r="2.4" fill="${dshade(t.base, 0.2)}" ${AR_K(1)}/>`,
            e.trim("M80 32 L120 32 M80 38 L120 38"),
          )
        : 1 === t.v
          ? l.push(
              AR_FACE(e.icon),
              `<path d="M81 38 Q80 15 100 14 Q120 15 119 38 Z" fill="${a}" ${AR_K(2.2)}/><path d="M100 14 L100 37 M89 17 L86 37 M111 17 L114 37" stroke="${dshade(t.base, -0.4)}" stroke-width="3.2"/><path d="M100 14 L100 37 M89 17 L86 37 M111 17 L114 37" stroke="${dshade(t.base, 0.25)}" stroke-width="1.6"/>`,
              `<path d="M80 34 L120 34 L120 39 L80 39 Z" fill="${dshade(t.base, -0.2)}" ${AR_K(1.5)}/><path d="M80 38 L89 38 L89 54 Q85 57 81 53 Z M120 38 L111 38 L111 54 Q115 57 119 53 Z" fill="${a}" ${AR_K(1.6)}/><path d="M97.6 39 L102.4 39 L102 50 L98 50 Z" fill="${a}" ${AR_K(1.3)}/>`,
              arRivets(
                [
                  [84, 36.5],
                  [92, 36.5],
                  [108, 36.5],
                  [116, 36.5],
                  [85, 45],
                  [115, 45],
                  [100, 20],
                  [100, 28],
                ],
                e,
                1.2,
              ),
              `<path d="M83 50 L87 49 M117 50 L113 49" stroke="${t.acc}" stroke-width="1.6" opacity=".7"/>`,
              e.trim("M80 34 L120 34 M80 38 L89 38 L89 54 M120 38 L111 38 L111 54"),
            )
          : l.push(
              `<path d="M80 50 Q78 15 100 14 Q122 15 120 50 L118 60 Q100 65 82 60 Z" fill="${a}" ${AR_K(2.3)}/><path d="M89 35 L111 35 L111 40 L103 40 L103 59 L97 59 L97 40 L89 40 Z" fill="#0b0705"/><path d="M100 15 L100 34" stroke="${dshade(t.base, 0.6)}" stroke-width="2.4" opacity=".8"/>`,
              '<path d="M84 22 Q90 17 96 16" stroke="#fff" stroke-width="1.6" opacity=".6" fill="none"/>',
              arRivets(
                [
                  [84, 44],
                  [116, 44],
                  [84, 52],
                  [116, 52],
                ],
                e,
                1.4,
              ),
              e.trim("M80 50 Q78 15 100 14 Q122 15 120 50 M89 35 L111 35"),
            );
      break;
    case "fluted":
      l.push(`<path d="M79 55 L79 27 Q80 13 100 12 Q120 13 121 27 L121 55 Q100 63 79 55 Z" fill="${a}" ${AR_K(2.3)}/>`);
      for (const e of [84, 90, 110, 116])
        l.push(
          `<path d="M${e} 16 L${e} 56" stroke="${dshade(t.base, -0.45)}" stroke-width="1.6"/><path d="M${e + 1.6} 16 L${e + 1.6} 56" stroke="${t.lite}" stroke-width="1" opacity=".8"/>`,
        );
      l.push(
        `<path d="M83 33 L98 33 L98 38 L83 38 Z M102 33 L117 33 L117 38 L102 38 Z" fill="#06070f"/><path d="M98 30 L102 30 L102 58 L98 58 Z" fill="${dshade(t.base, 0.35)}" ${AR_K(1.2)}/>`,
        [
          [106, 44],
          [110, 44],
          [114, 44],
          [106, 48],
          [110, 48],
          [114, 48],
          [108, 52],
          [112, 52],
        ]
          .map(([e, t]) => `<circle cx="${e}" cy="${t}" r=".9" fill="#06070f"/>`)
          .join(""),
        `<path d="M96 13 Q99 -2 109 2 Q105 7 104 13 Z" fill="${e.tr || t.acc}" ${AR_K(1.4)}/>`,
        e.trim("M79 55 L79 27 Q80 13 100 12 Q120 13 121 27 L121 55 M83 33 L117 33"),
      );
      break;
    case "ancient":
      l.push(
        `<path d="M95 13 Q90 -10 100 -14 Q112 -10 105 13 Z" fill="${t.crest}" ${AR_K(1.6)}/><path d="M97 10 Q95 -4 100 -11 M100 11 L100 -11 M103 10 Q105 -4 100 -11" stroke="${dshade(t.crest, -0.4)}" stroke-width="1" fill="none"/>`,
        `<path d="M80 52 Q76 13 100 11 Q124 13 120 52 L114 61 L107 57 L106 47 L94 47 L93 57 L86 61 Z" fill="${a}" ${AR_K(2.3)}/>`,
        `<path d="M86 34 Q92 29 97.5 35 Q92 39 86 36 Z M114 34 Q108 29 102.5 35 Q108 39 114 36 Z" fill="#070b08"/><path d="M98 34 L102 34 L101.6 47 L98.4 47 Z" fill="${dshade(t.base, 0.25)}" ${AR_K(1)}/>`,
        `<path d="M82 27 Q100 21 118 27" stroke="${t.acc}" stroke-width="2.4" fill="none"/><path d="M86 26.2 l2 -1.4 M91 24.6 l1.4 1.6 M96 23.8 l1.8 -1.2 M104 23.8 l1.8 1.2 M109 24.6 l1.4 -1.6 M114 26.2 l-2 -1.4" stroke="${dshade(t.acc, -0.45)}" stroke-width=".9"/>`,
        '<path d="M86 22 Q92 16 98 15" stroke="#fff" stroke-width="1.4" opacity=".45" fill="none"/>',
        e.trim("M80 52 Q76 13 100 11 Q124 13 120 52"),
      );
      break;
    case "volcanic":
      l.push(
        `<path d="M80 50 Q78 25 84 21 L87 9 L92 18 L96 4 L100 15 L104 4 L108 18 L113 9 L116 21 Q122 25 120 50 L118 60 Q100 65 82 60 Z" fill="${a}" ${AR_K(2.3)}/>`,
        `<path d="M85 22 L92 25 L98 22 L102 26 L109 22 L115 24" stroke="${dshade(t.base, -0.5)}" stroke-width="1.2" fill="none"/>`,
        e.glow("M86 37 L97 38.6 M114 37 L103 38.6", t.glow, 2.6),
        e.glow("M84 46 L88 50 L86 55 M116 45 L112 50 L115 56 M100 44 L99 50", t.glow, 1.1),
        e.trim("M80 50 Q78 25 84 21 M116 21 Q122 25 120 50"),
      );
      break;
    case "shadow":
      l.push(
        `<path d="M76 60 Q70 8 100 6 Q130 8 124 60 L115 62 Q118 27 100 25 Q82 27 85 62 Z" fill="${e.g("hood", t.acc)}" ${AR_K(2.2)}/><path d="M100 7 Q96 18 100 25" stroke="${dshade(t.acc, 0.4)}" stroke-width="1.2" fill="none" opacity=".7"/>`,
        `<path d="M86 33 Q86 25 100 25 Q114 25 114 33 L114 51 Q100 60 86 51 Z" fill="${a}" ${AR_K(1.8)}/>`,
        e.glow("M89 38 L97 40.4 M111 38 L103 40.4", t.glow, 2.2),
        `<path d="M93 50 Q100 53 107 50" stroke="${dshade(t.base, -0.5)}" stroke-width="1.2" fill="none"/>`,
        e.icon ? "" : arSmoke(78, 30, 0.9, t.lite) + arSmoke(123, 24, 0.7, t.lite),
        e.trim("M76 60 Q70 8 100 6 Q130 8 124 60"),
      );
      break;
    case "demonic":
      l.push(
        `<path d="M85 27 Q66 26 58 4 Q70 15 80 13 Q76 19 87 20 Z M115 27 Q134 26 142 4 Q130 15 120 13 Q124 19 113 20 Z" fill="${e.g("horn", t.acc)}" ${AR_K(1.8)}/><path d="M80 24 Q70 20 63 10 M120 24 Q130 20 137 10" stroke="${dshade(t.acc, -0.4)}" stroke-width="1" fill="none"/>`,
        `<path d="M80 52 Q78 17 100 15 Q122 17 120 52 L116 63 L109 58 L104 65 L100 60 L96 65 L91 58 L84 63 Z" fill="${a}" ${AR_K(2.3)}/>`,
        `<path d="M86 31 L96 35 L100 30 L104 35 L114 31" stroke="${dshade(t.base, 0.35)}" stroke-width="1.8" fill="none"/>`,
        '<path d="M86 37 L97 41 L96 44 L86 41 Z M114 37 L103 41 L104 44 L114 41 Z" fill="#000"/>',
        e.glow("M87.5 39 L95.5 42 M112.5 39 L104.5 42", t.glow, 2.2),
        e.glow("M100 19 L100 28 M90 50 L94 54 M110 50 L106 54", t.glow, 0.9),
        e.trim("M80 52 Q78 17 100 15 Q122 17 120 52"),
      );
      break;
    case "regal":
      l.push(
        `<path d="M82 34 Q64 30 56 12 Q66 17 70 15 Q64 9 66 3 Q74 12 78 13 Q75 6 78 2 Q84 14 86 24 Z M118 34 Q136 30 144 12 Q134 17 130 15 Q136 9 134 3 Q126 12 122 13 Q125 6 122 2 Q116 14 114 24 Z" fill="${e.g("wing", t.acc)}" ${AR_K(1.6)}/><path d="M80 28 Q70 22 64 13 M82 24 Q76 16 74 8 M120 28 Q130 22 136 13 M118 24 Q124 16 126 8" stroke="${dshade(t.acc, -0.3)}" stroke-width="1" fill="none"/>`,
        `<path d="M80 50 Q78 15 100 14 Q122 15 120 50 L118 59 Q100 65 82 59 Z" fill="${a}" ${AR_K(2.3)}/>`,
        `<path d="M88 20 L91 13 L95 18 L100 10 L105 18 L109 13 L112 20" fill="${a}" ${AR_K(1.4)}/>`,
        `<path d="M86 32 Q100 28 114 32 L114 52 Q100 60 86 52 Z" fill="${e.g("en", t.acc)}" ${AR_K(1.4)}/><path d="M89 38 L98 38 L98 41 L89 41 Z M102 38 L111 38 L111 41 L102 41 Z" fill="#100c06"/><path d="M100 44 L100 56 M95 47 L95 54 M105 47 L105 54" stroke="${dshade(t.base, -0.3)}" stroke-width="1.3"/>`,
        `<circle cx="100" cy="27" r="3" fill="${t.gem}" ${AR_K(1)}/><circle cx="99" cy="26" r="1" fill="#fff" opacity=".85"/>`,
        e.trim("M80 50 Q78 15 100 14 Q122 15 120 50"),
      );
      break;
    default:
      ("divine" === e.fam &&
        l.push(
          Array.from({ length: 11 }, (e, a) => {
            const l = Math.PI * (1.05 + 0.09 * a);
            return `<path d="M${(100 + 22 * Math.cos(l)).toFixed(1)} ${(30 + 22 * Math.sin(l)).toFixed(1)} L${(100 + Math.cos(l) * (a % 2 ? 30 : 36)).toFixed(1)} ${(30 + Math.sin(l) * (a % 2 ? 30 : 36)).toFixed(1)}" stroke="${t.glow}" stroke-width="${a % 2 ? 1.6 : 2.6}" stroke-linecap="round"/>`;
          }).join(""),
        ),
        t.v >= 10 &&
          !["divine", "voidsteel", "godforged"].includes(e.fam) &&
          l.push(
            `<ellipse cx="100" cy="4" rx="17" ry="4.4" fill="none" stroke="${t.glow}" stroke-width="5" opacity=".4" filter="${e.blur()}"/><ellipse cx="100" cy="4" rx="17" ry="4.4" fill="none" stroke="${t.glow}" stroke-width="1.8"/>`,
          ),
        l.push(
          `<path d="M81 50 Q79 17 100 15 Q121 17 119 50 L116 59 Q100 64 84 59 Z" fill="${a}" ${AR_K(2.2)}/><path d="M100 16 L100 30 M88 22 Q94 18 100 30 Q106 18 112 22" stroke="${dshade(t.base, -0.35)}" stroke-width="1.2" fill="none"/>`,
          `<path d="M84 35 Q100 40 116 35 L116 41 Q100 46 84 41 Z" fill="${t.glow}" opacity=".95"/>`,
          e.glow("M86 38 Q100 42.4 114 38", t.glow, 1.6),
          `<path d="M90 50 L100 55 L110 50" stroke="${t.glow}" stroke-width="1.2" fill="none" opacity=".8"/>`,
        ),
        l.push(arCrown(e)),
        t.v >= 11 &&
          l.push(
            arShards(
              e,
              [
                [72, 26],
                [128, 26],
              ],
              3,
            ),
          ),
        t.v >= 13 &&
          l.push(
            arShards(
              e,
              [
                [76, 10],
                [124, 10],
              ],
              2.4,
            ),
          ),
        t.stars && l.push(arSpark(88, 24, 0.7, "#fff") + arSpark(112, 48, 0.55, "#fff") + arSpark(94, 52, 0.45, "#fff")),
        l.push(e.trim("M81 50 Q79 17 100 15 Q121 17 119 50")));
  }
  return (l.push(arPlume(e)), e.gold && l.push(arFil(100, 22, 0.7, "#ffcc33")), l.join(""));
}
function arArms(e) {
  const t = e.S,
    a = e.metal,
    l = [],
    limb = (e, t, a) =>
      `<path d="M${e.map((e) => e.join(" ")).join(" L")}" fill="none" stroke="${AR_O}" stroke-width="${t + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e.map((e) => e.join(" ")).join(" L")}" fill="none" stroke="${a}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,
    r = "shadow" === t.m ? dshade(t.acc, 0.1) : a;
  return (
    l.push(
      limb(
        [
          [72, 76],
          [62, 112],
          [59, 136],
        ],
        14,
        r,
      ),
      limb(
        [
          [128, 76],
          [138, 112],
          [141, 136],
        ],
        14,
        r,
      ),
    ),
    l.push(
      limb(
        [
          [61.5, 116],
          [59, 134],
        ],
        16,
        dshade(t.base, 0.12),
      ),
      limb(
        [
          [138.5, 116],
          [141, 134],
        ],
        16,
        dshade(t.base, 0.12),
      ),
    ),
    l.push(`<path d="M54 120 L68 122 M132 122 L146 120" stroke="${dshade(t.base, -0.45)}" stroke-width="1.3"/>`),
    "volcanic" === t.m && l.push(e.glow("M57 124 L61 130 M143 124 L139 130", t.glow, 1)),
    "demonic" === t.m &&
      l.push(`<path d="M53 118 L46 112 L55 116 M147 118 L154 112 L145 116" fill="${t.acc}" stroke="${AR_O}" stroke-width="1"/>`),
    "ethereal" === t.m && l.push(e.glow("M60 120 L58 132 M140 120 L142 132", t.glow, 1)),
    e.tr && l.push(`<path d="M52 133 L66 135 M134 135 L148 133" stroke="${e.tr}" stroke-width="2.2"/>`),
    l.join("")
  );
}
function arPauldrons(e) {
  const t = e.S,
    a = e.g("pd", t.base),
    l = [];
  for (const r of [-1, 1]) {
    const s = r < 0 ? 72 : 128;
    switch (t.m) {
      case "forged":
        for (let e = t.v + 1 - 1; e >= 0; e--)
          l.push(
            `<path d="M${s - 5 * r} ${66 + 6 * e} Q${s + 18 * r} ${61 + 6 * e} ${s + 19 * r} ${82 + 5 * e} Q${s + 7 * r} ${88 + 5 * e} ${s - 6 * r} ${83 + 5 * e} Z" fill="${a}" ${AR_K(1.8)}/>`,
          );
        (l.push(arRivets([[s + 10 * r, 72]], e, 1.4)),
          e.tr && l.push(`<path d="M${s - 6 * r} 83 Q${s + 7 * r} 88 ${s + 19 * r} 82" stroke="${e.tr}" stroke-width="2" fill="none"/>`));
        break;
      case "fluted":
        for (let e = 2; e >= 0; e--)
          l.push(
            `<path d="M${s - 6 * r} ${64 + 7 * e} Q${s + 20 * r} ${58 + 7 * e} ${s + 21 * r} ${80 + 6 * e} Q${s + 8 * r} ${87 + 6 * e} ${s - 7 * r} ${82 + 6 * e} Z" fill="${a}" ${AR_K(1.8)}/><path d="M${s - 2 * r} ${70 + 7 * e} Q${s + 10 * r} ${67 + 7 * e} ${s + 17 * r} ${78 + 6 * e}" stroke="${t.lite}" stroke-width="1" fill="none"/>`,
          );
        l.push(e.trim(`M${s - 7 * r} 94 Q${s + 8 * r} 99 ${s + 21 * r} 92`));
        break;
      case "ancient":
        l.push(
          `<path d="M${s - 6 * r} 64 Q${s + 20 * r} 58 ${s + 22 * r} 84 Q${s + 9 * r} 92 ${s - 7 * r} 86 Z" fill="${a}" ${AR_K(1.9)}/><path d="M${s - 6 * r} 86 Q${s + 9 * r} 92 ${s + 22 * r} 84" stroke="${t.acc}" stroke-width="2.4" fill="none"/><circle cx="${s + 9 * r}" cy="74" r="3" fill="${t.acc}" ${AR_K(1)}/>`,
        );
        break;
      case "volcanic":
        l.push(
          `<path d="M${s - 6 * r} 64 L${s + 4 * r} 50 L${s + 8 * r} 62 L${s + 16 * r} 52 L${s + 17 * r} 66 L${s + 26 * r} 62 Q${s + 22 * r} 80 ${s + 20 * r} 86 Q${s + 8 * r} 92 ${s - 7 * r} 86 Z" fill="${a}" ${AR_K(1.9)}/>`,
          e.glow(`M${s + 2 * r} 72 L${s + 9 * r} 76 L${s + 14 * r} 72 L${s + 18 * r} 80`, t.glow, 1.1),
        );
        break;
      case "shadow":
        break;
      case "demonic":
        l.push(
          `<path d="M${s + 6 * r} 66 Q${s + 2 * r} 44 ${s - 8 * r} 38 Q${s + 12 * r} 42 ${s + 16 * r} 62 Z M${s + 15 * r} 68 Q${s + 18 * r} 50 ${s + 12 * r} 42 Q${s + 26 * r} 52 ${s + 24 * r} 70 Z" fill="${e.g("sp", t.acc)}" ${AR_K(1.5)}/>`,
          `<path d="M${s - 6 * r} 64 Q${s + 20 * r} 58 ${s + 22 * r} 84 Q${s + 9 * r} 92 ${s - 7 * r} 86 Z" fill="${a}" ${AR_K(1.9)}/>`,
          e.glow(`M${s} 78 Q${s + 9 * r} 82 ${s + 18 * r} 78`, t.glow, 1),
        );
        break;
      case "regal":
        l.push(
          `<path d="M${s + 4 * r} 66 Q${s + 26 * r} 50 ${s + 34 * r} 58 Q${s + 26 * r} 60 ${s + 30 * r} 66 Q${s + 22 * r} 66 ${s + 24 * r} 72 Q${s + 16 * r} 70 ${s + 14 * r} 74 Z" fill="${e.g("wg", t.acc)}" ${AR_K(1.4)}/>`,
          `<path d="M${s - 6 * r} 64 Q${s + 20 * r} 58 ${s + 22 * r} 84 Q${s + 9 * r} 92 ${s - 7 * r} 86 Z" fill="${a}" ${AR_K(1.9)}/>`,
          arFil(s + 8 * r, 76, 0.7, dshade(t.base, -0.4)),
          `<circle cx="${s + 9 * r}" cy="72" r="2.2" fill="${t.gem}" ${AR_K(0.8)}/>`,
        );
        break;
      default:
        (l.push(
          `<path d="M${s - 6 * r} 64 Q${s + 20 * r} 58 ${s + 22 * r} 84 Q${s + 9 * r} 92 ${s - 7 * r} 86 Z" fill="${a}" ${AR_K(1.9)}/>`,
          e.glow(`M${s - 3 * r} 82 Q${s + 9 * r} 87 ${s + 19 * r} 82`, t.glow, 1.1),
        ),
          t.v >= 10 && l.push(arShards(e, [[s + 18 * r, 52]], 3)),
          t.v >= 12 && l.push(arShards(e, [[s + 28 * r, 64]], 2.4)));
    }
  }
  return (
    "shadow" === t.m &&
      l.push(
        `<path d="M64 66 Q100 52 136 66 L134 86 Q120 80 100 84 Q80 80 66 86 Z" fill="${e.g("mant", t.acc)}" ${AR_K(2)}/><path d="M72 76 Q86 72 92 82 M128 76 Q114 72 108 82" stroke="${dshade(t.acc, 0.35)}" stroke-width="1" fill="none"/>`,
        e.icon ? "" : arSmoke(66, 66, 0.8, t.lite) + arSmoke(134, 62, 0.7, t.lite),
        e.trim("M66 86 Q80 80 100 84 Q120 80 134 86"),
      ),
    l.join("")
  );
}
const AR_TORSO = "M72 68 Q100 62 128 68 L123 142 Q100 150 77 142 Z";
function arBodyFront(e) {
  const t = e.S,
    a = e.metal,
    l = [];
  switch ((e.icon || l.push(arArms(e)), l.push(`<path d="${AR_TORSO}" fill="${a}" ${AR_K(2.3)}/>`), t.m)) {
    case "forged":
      if (0 === t.v)
        l.push(
          `<path d="M82 86 Q90 95 99 88 M101 88 Q110 95 118 86" stroke="${dshade(t.base, -0.45)}" stroke-width="1.8" fill="none"/><path d="M92 102 Q96 105 99 102 M101 102 Q104 105 108 102 M92 114 Q96 117 99 114 M101 114 Q104 117 108 114 M93 126 Q96 129 99 126 M101 126 Q104 129 107 126" stroke="${dshade(t.base, -0.4)}" stroke-width="1.4" fill="none"/><circle cx="100" cy="133" r="1.4" fill="${dshade(t.base, -0.5)}"/><path d="M84 80 Q92 76 98 78" stroke="#fff" stroke-width="1.4" opacity=".4" fill="none"/>`,
        );
      else if (1 === t.v) {
        for (const e of [86, 98, 110, 122, 134])
          l.push(
            `<path d="M${75 + 0.04 * (e - 86)} ${e} Q100 ${e + 5} ${125 - 0.04 * (e - 86)} ${e}" stroke="${dshade(t.base, -0.5)}" stroke-width="1.6" fill="none"/><path d="M76 ${e + 2} Q100 ${e + 7} 124 ${e + 2}" stroke="${dshade(t.base, 0.35)}" stroke-width=".9" fill="none"/>`,
          );
        l.push(
          arRivets(
            [
              [79, 92],
              [121, 92],
              [79, 104],
              [121, 104],
              [79, 116],
              [121, 116],
              [80, 128],
              [120, 128],
            ],
            e,
            1.3,
          ),
        );
      } else
        l.push(
          `<path d="M100 70 L100 138" stroke="${dshade(t.base, 0.6)}" stroke-width="2.2" opacity=".85"/><path d="M80 112 Q100 104 120 112 L121 140 Q100 147 79 140 Z" fill="${e.g("pk", t.base)}" ${AR_K(1.5)}/><path d="M82 82 Q90 76 98 76" stroke="#fff" stroke-width="1.6" opacity=".5" fill="none"/>`,
          arRivets(
            [
              [83, 116],
              [117, 116],
            ],
            e,
            1.4,
          ),
        );
      break;
    case "fluted":
      for (const e of [82, 88, 94, 106, 112, 118])
        l.push(
          `<path d="M100 72 L${e} 140" stroke="${dshade(t.base, -0.45)}" stroke-width="1.3"/><path d="M100.8 72 L${e + 1.4} 140" stroke="${t.lite}" stroke-width=".8" opacity=".7"/>`,
        );
      l.push(`<path d="M84 66 Q100 58 116 66 L114 74 Q100 68 86 74 Z" fill="${e.g("gor", t.base)}" ${AR_K(1.5)}/>`);
      break;
    case "ancient":
      l.push(
        `<circle cx="100" cy="100" r="11" fill="${e.g("sun", t.acc)}" ${AR_K(1.4)}/>`,
        Array.from({ length: 12 }, (e, a) => {
          const l = (a * Math.PI) / 6;
          return `<path d="M${(100 + 13 * Math.cos(l)).toFixed(1)} ${(100 + 13 * Math.sin(l)).toFixed(1)} L${(100 + 18 * Math.cos(l)).toFixed(1)} ${(100 + 18 * Math.sin(l)).toFixed(1)}" stroke="${t.acc}" stroke-width="2" stroke-linecap="round"/>`;
        }).join(""),
        `<circle cx="100" cy="100" r="4" fill="${dshade(t.acc, -0.35)}"/><path d="M80 74 Q100 68 120 74" stroke="${t.acc}" stroke-width="2" fill="none"/><path d="M86 72.4 l1.6 -1.6 M92 70.8 l1 1.6 M98 70.2 l1.6 -1.2 M104 70.4 l1 1.4 M110 71.2 l1.4 -1.4 M115 72.6 l-1.4 -1.2" stroke="${dshade(t.acc, -0.5)}" stroke-width=".9"/>`,
        `<path d="M84 126 Q100 132 116 126" stroke="${dshade(t.base, -0.45)}" stroke-width="1.6" fill="none"/>`,
      );
      break;
    case "volcanic":
      l.push(
        `<path d="M76 92 L90 86 L100 94 L112 86 L124 92 M78 118 L92 112 L100 120 L110 112 L122 118" stroke="${dshade(t.base, -0.6)}" stroke-width="1.6" fill="none"/>`,
        e.glow("M90 86 L94 98 L88 108 L92 120 M112 86 L106 100 L112 110 L108 122 M100 94 L100 112", t.glow, 1.3),
        e.glow("M82 132 L88 136 M118 132 L112 136", t.glow, 1),
      );
      break;
    case "shadow":
      l.push(
        `<path d="M78 72 L122 138" stroke="${t.acc}" stroke-width="7"/><path d="M78 72 L122 138" stroke="${dshade(t.acc, 0.3)}" stroke-width="1" />`,
        e.glow("M100 86 L100 130 M94 96 L100 100 L106 96 M94 116 L100 120 L106 116", t.glow, 1.1),
      );
      break;
    case "demonic":
      l.push(
        `<circle cx="100" cy="98" r="9" fill="${t.glow}" opacity=".35" filter="${e.blur()}"/>`,
        [88, 100, 112, 124]
          .map(
            (e, a) =>
              `<path d="M${80 + a} ${e} Q90 ${e - 6} 98 ${e - 2} M${120 - a} ${e} Q110 ${e - 6} 102 ${e - 2}" stroke="${t.acc}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${80 + a} ${e} Q90 ${e - 6} 98 ${e - 2} M${120 - a} ${e} Q110 ${e - 6} 102 ${e - 2}" stroke="${dshade(t.acc, -0.45)}" stroke-width="1" fill="none"/>`,
          )
          .join(""),
        `<path d="M100 88 L106 98 L100 110 L94 98 Z" fill="${t.glow}" ${AR_K(1)}/>`,
        e.glow("M100 72 L100 86 M100 112 L100 136", t.glow, 1),
      );
      break;
    case "regal":
      l.push(
        `<path d="M86 72 Q100 66 114 72 L112 128 Q100 136 88 128 Z" fill="${e.g("pn", t.acc)}" ${AR_K(1.4)}/>`,
        Array.from({ length: 8 }, (e, a) => {
          const l = (a * Math.PI) / 4;
          return `<path d="M100 98 L${(100 + 14 * Math.cos(l)).toFixed(1)} ${(98 + 14 * Math.sin(l)).toFixed(1)}" stroke="${t.base}" stroke-width="2.2"/>`;
        }).join(""),
        `<circle cx="100" cy="98" r="5" fill="${t.gem}" ${AR_K(1.2)}/><circle cx="98.4" cy="96.4" r="1.6" fill="#fff" opacity=".85"/>`,
        arFil(100, 122, 1, dshade(t.base, -0.35)),
        arFil(100, 80, 0.8, dshade(t.base, -0.35)),
      );
      break;
    default:
      l.push(
        arEmblem(e) ||
          `<path d="M100 84 L110 98 L100 114 L90 98 Z" fill="${t.glow}" opacity=".5" filter="${e.blur()}"/><path d="M100 86 L108 98 L100 111 L92 98 Z" fill="${t.glow}" ${AR_K(1.1)}/>`,
        e.glow("M100 72 L100 84 M100 120 L100 140", t.glow, 1),
        t.stars ? arSpark(86, 82, 0.6, "#fff") + arSpark(114, 124, 0.5, "#fff") + arSpark(84, 128, 0.4, "#fff") : "",
      );
  }
  return (
    ("forged" !== t.m || t.v > 0) && l.push(`<path d="M76 138 L124 138 L121 152 L79 152 Z" fill="${e.g("fd", t.base)}" ${AR_K(1.6)}/>`),
    "forged" === t.m &&
      0 === t.v &&
      l.push(
        `<path d="M77 138 L123 138 L123 144 L77 144 Z" fill="${t.acc}" ${AR_K(1.4)}/>` +
          [80, 86, 92, 98, 104, 110, 116]
            .map((e) => `<rect x="${e}" y="144" width="5" height="16" rx="1" fill="${dshade(t.acc, 0.1)}" ${AR_K(1)}/>`)
            .join(""),
      ),
    "ancient" === t.m &&
      l.push(
        [80, 88, 96, 104, 112]
          .map((a) => `<path d="M${a} 152 Q${a + 4} 162 ${a + 8} 152" fill="${e.metal}" stroke="${t.acc}" stroke-width="1.6"/>`)
          .join(""),
      ),
    "demonic" === t.m &&
      l.push(
        `<circle cx="100" cy="145" r="5" fill="${t.acc}" ${AR_K(1.2)}/><circle cx="98" cy="144" r="1" fill="#000"/><circle cx="102" cy="144" r="1" fill="#000"/><path d="M98 148 L102 148" stroke="#000" stroke-width=".8"/>`,
      ),
    l.push(e.trim(AR_TORSO, 2.4)),
    e.gold && l.push(arFil(86, 92, 0.9, "#ffcc33") + arFil(114, 92, 0.9, "#ffcc33") + arFil(100, 134, 0.9, "#ffcc33")),
    l.push(arPauldrons(e)),
    l.join("")
  );
}
function arLegsFront(e) {
  const t = e.S,
    a = e.metal,
    l = [],
    limb = (e, t, a) =>
      `<path d="M${e.map((e) => e.join(" ")).join(" L")}" fill="none" stroke="${AR_O}" stroke-width="${t + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e.map((e) => e.join(" ")).join(" L")}" fill="none" stroke="${a}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`;
  (l.push(
    limb(
      [
        [91, 148],
        [89, 192],
        [89, 226],
      ],
      19,
      a,
    ),
    limb(
      [
        [109, 148],
        [111, 192],
        [111, 226],
      ],
      19,
      a,
    ),
  ),
    l.push(
      `<path d="M81 172 L99 172 M101 172 L119 172 M81 212 L98 212 M102 212 L120 212" stroke="${dshade(t.base, -0.5)}" stroke-width="1.5"/>`,
    ));
  for (const r of [89, 111]) {
    const s = r < 100 ? -1 : 1;
    ("demonic" === t.m && l.push(`<path d="M${r - 3} 186 L${r + 9 * s} 176 L${r + 4 * s} 190 Z" fill="${t.acc}" ${AR_K(1.2)}/>`),
      "volcanic" === t.m && l.push(`<path d="M${r - 4} 186 L${r} 176 L${r + 4} 186 Z" fill="${a}" ${AR_K(1.2)}/>`),
      l.push(`<ellipse cx="${r}" cy="192" rx="11" ry="7.5" fill="${e.g("k" + r, t.base)}" ${AR_K(1.5)}/>`),
      "fluted" === t.m
        ? l.push(
            `<path d="M${r - 6} 188 L${r - 6} 196 M${r} 186 L${r} 198 M${r + 6} 188 L${r + 6} 196" stroke="${t.lite}" stroke-width="1"/>`,
          )
        : "ancient" === t.m
          ? l.push(`<circle cx="${r}" cy="192" r="3.4" fill="${t.acc}" ${AR_K(0.8)}/>`)
          : "volcanic" === t.m || "demonic" === t.m || "shadow" === t.m || "ethereal" === t.m
            ? l.push(
                `<circle cx="${r}" cy="192" r="2.6" fill="${t.glow}"/><circle cx="${r}" cy="192" r="5" fill="${t.glow}" opacity=".4" filter="${e.blur()}"/>`,
              )
            : "regal" === t.m
              ? l.push(`<circle cx="${r}" cy="192" r="2.6" fill="${t.gem}" ${AR_K(0.8)}/>`)
              : l.push(`<circle cx="${r}" cy="192" r="2.2" fill="${dshade(t.base, -0.5)}"/>`),
      "volcanic" === t.m && l.push(e.glow(`M${r - 4} 204 L${r + 2} 210 L${r - 2} 218`, t.glow, 1)),
      "ethereal" === t.m && l.push(e.glow(`M${r} 202 L${r} 220`, t.glow, 1)));
  }
  return (
    l.push(`<path d="M78 146 L122 146 L124 164 L100 168 L76 164 Z" fill="${e.g("ts", t.base)}" ${AR_K(1.6)}/>`),
    "regal" === t.m && l.push(`<path d="M86 150 L100 164 L114 150" stroke="${t.acc}" stroke-width="3" fill="none"/>`),
    "ancient" === t.m && l.push(`<path d="M78 148 L122 148" stroke="${t.acc}" stroke-width="2"/>`),
    e.tr &&
      l.push(`<path d="M80 224 L98 224 M102 224 L120 224 M76 164 L100 168 L124 164" stroke="${e.tr}" stroke-width="2.4" fill="none"/>`),
    e.gold && l.push(arFil(89, 206, 0.6, "#ffcc33") + arFil(111, 206, 0.6, "#ffcc33")),
    l.join("")
  );
}
function arFeetFront(e) {
  const t = e.S,
    a = [];
  for (const l of [87, 113]) {
    const r = l < 100 ? -1 : 1;
    (a.push(
      `<path d="M${l - 11} 224 L${l + 11} 224 L${l + 12 + 4 * r} 236 Q${l + 4 * r} 243 ${l - 12 + 4 * r} 238 Z" fill="${e.g("f" + l, t.base)}" ${AR_K(2)}/><path d="M${l - 11} 224 L${l + 11} 224 L${l + 11} 218 L${l - 11} 218 Z" fill="${dshade(t.base, 0.2)}" ${AR_K(1.5)}/><path d="M${l - 9} 231 L${l + 10} 231" stroke="${dshade(t.base, -0.45)}" stroke-width="1.2"/>`,
    ),
      "demonic" === t.m && a.push(`<path d="M${l + 10 * r} 236 L${l + 18 * r} 238 L${l + 11 * r} 240 Z" fill="${t.acc}" ${AR_K(1)}/>`),
      ["volcanic", "shadow", "ethereal"].includes(t.m) && a.push(e.glow(`M${l - 8} 228 L${l + 8} 228`, t.glow, 0.9)),
      ("regal" !== t.m && "ancient" !== t.m) || a.push(`<path d="M${l - 11} 219 L${l + 11} 219" stroke="${t.acc}" stroke-width="2"/>`),
      e.tr && a.push(`<path d="M${l - 11} 219 L${l + 11} 219" stroke="${e.tr}" stroke-width="2.4"/>`));
  }
  return a.join("");
}
function arHandsFront(e) {
  const t = e.S,
    a = [];
  for (const [l, r] of [
    [58, 146],
    [142, 146],
  ])
    (a.push(
      `<path d="M${l - 8} ${r - 9} L${l + 8} ${r - 9} L${l + 9} ${r - 3} L${l - 9} ${r - 3} Z" fill="${dshade(t.base, 0.15)}" ${AR_K(1.4)}/><circle cx="${l}" cy="${r}" r="8" fill="${e.g("h" + l, t.base)}" ${AR_K(2)}/><path d="M${l - 5} ${r + 1} L${l + 5} ${r + 1} M${l - 4.4} ${r + 4} L${l + 4.4} ${r + 4}" stroke="${dshade(t.base, -0.45)}" stroke-width="1"/>`,
    ),
      "demonic" === t.m &&
        a.push(
          `<path d="M${l - 5} ${r + 6} L${l - 6} ${r + 12} L${l - 3} ${r + 7} M${l} ${r + 7} L${l} ${r + 13} L${l + 2} ${r + 7} M${l + 5} ${r + 6} L${l + 6} ${r + 12} L${l + 3} ${r + 7}" fill="${t.acc}" stroke="${AR_O}" stroke-width=".8"/>`,
        ),
      ["volcanic", "shadow", "ethereal"].includes(t.m) && a.push(`<circle cx="${l}" cy="${r - 1}" r="1.8" fill="${t.glow}"/>`),
      "regal" === t.m && a.push(`<circle cx="${l}" cy="${r - 1}" r="1.8" fill="${t.gem}"/>`),
      e.tr && a.push(`<path d="M${l - 9} ${r - 3} L${l + 9} ${r - 3}" stroke="${e.tr}" stroke-width="2.2"/>`));
  return a.join("");
}
const AR_KITE = "M126 104 Q148 98 170 104 Q172 140 148 166 Q124 140 126 104 Z",
  AR_KITE_IN = "M131 108 Q148 103 165 108 Q166 138 148 159 Q130 138 131 108 Z";
function arShieldFront(e) {
  const t = e.S,
    a = e.metal,
    l = [];
  if ("defender" === e.piece)
    return (
      l.push(
        `<g transform="translate(142 146) rotate(28)"><path d="M-5 0 L5 0 L4 -32 L0 -40 L-4 -32 Z" fill="${a}" ${AR_K(1.6)}/><path d="M-10 -2 L10 -2 L8 5 L-8 5 Z" fill="${dshade(t.base, -0.3)}" ${AR_K(1.4)}/>${t.glow ? e.glow("M0 -6 L0 -30", t.glow, 1) : ""}${e.tr ? `<path d="M-10 -2 L10 -2" stroke="${e.tr}" stroke-width="2"/>` : ""}</g>`,
      ),
      l.join("")
    );
  switch ((l.push(`<path d="${AR_KITE}" fill="${a}" ${AR_K(2.4)}/>`), t.m)) {
    case "forged":
      0 === t.v
        ? l.push(
            `<circle cx="148" cy="124" r="8" fill="${e.g("boss", t.base)}" ${AR_K(1.6)}/><circle cx="146" cy="122" r="2.4" fill="#fff" opacity=".5"/>`,
            arRivets(
              [
                [134, 110],
                [162, 110],
                [138, 140],
                [158, 140],
                [148, 156],
              ],
              e,
              1.4,
            ),
          )
        : 1 === t.v
          ? l.push(
              `<path d="M128 116 L168 116 M129 128 L167 128" stroke="${dshade(t.base, -0.5)}" stroke-width="2.6"/>`,
              arRivets(
                [
                  [132, 116],
                  [164, 116],
                  [132, 128],
                  [164, 128],
                  [148, 116],
                  [148, 128],
                ],
                e,
                1.3,
              ),
              `<path d="M148 104 L148 160" stroke="${t.acc}" stroke-width="3" opacity=".7"/>`,
            )
          : l.push(
              `<path d="${AR_KITE_IN}" fill="none" stroke="${t.lite}" stroke-width="1.6"/><path d="M148 110 L148 152 M136 122 L160 122" stroke="${dshade(t.base, -0.5)}" stroke-width="3.4" stroke-linecap="round"/>`,
            );
      break;
    case "fluted":
      l.push(
        `<path d="${AR_KITE_IN}" fill="none" stroke="${t.acc}" stroke-width="2"/><path d="M134 120 L148 130 L162 120 M136 132 L148 142 L160 132" stroke="${t.acc}" stroke-width="2.6" fill="none"/>`,
      );
      break;
    case "ancient":
      l.push(
        `<path d="${AR_KITE_IN}" fill="none" stroke="${t.acc}" stroke-width="2.4"/><circle cx="148" cy="126" r="8" fill="${t.acc}" ${AR_K(1.2)}/>`,
        Array.from({ length: 10 }, (e, a) => {
          const l = (a * Math.PI) / 5;
          return `<path d="M${(148 + 10 * Math.cos(l)).toFixed(1)} ${(126 + 10 * Math.sin(l)).toFixed(1)} L${(148 + 14 * Math.cos(l)).toFixed(1)} ${(126 + 14 * Math.sin(l)).toFixed(1)}" stroke="${t.acc}" stroke-width="1.8"/>`;
        }).join(""),
        `<circle cx="148" cy="126" r="3" fill="${dshade(t.acc, -0.4)}"/>`,
      );
      break;
    case "volcanic":
      l.push(
        `<path d="M134 110 L144 116 L152 108 L162 114 M132 132 L142 126 L150 134 L160 128" stroke="${dshade(t.base, -0.6)}" stroke-width="1.4" fill="none"/>`,
        e.glow("M144 116 L146 126 L140 136 L148 146 L148 156 M152 108 L154 120 L160 130", t.glow, 1.3),
      );
      break;
    case "shadow":
      l.push(
        `<path d="${AR_KITE_IN}" fill="none" stroke="${t.lite}" stroke-width="1"/><path d="M134 126 Q148 114 162 126 Q148 138 134 126 Z" fill="#05030a" ${AR_K(1)}/>`,
        `<circle cx="148" cy="126" r="5" fill="${t.glow}" opacity=".6" filter="${e.blur()}"/><circle cx="148" cy="126" r="3" fill="${t.glow}"/><path d="M148 123 L148 129" stroke="#05030a" stroke-width="1.4"/>`,
      );
      break;
    case "demonic":
      l.push(
        `<path d="M138 112 Q132 102 128 100 Q138 102 142 110 Z M158 112 Q164 102 168 100 Q158 102 154 110 Z" fill="${t.acc}" ${AR_K(1)}/><path d="M138 114 Q148 108 158 114 L156 132 L152 138 L148 134 L144 138 L140 132 Z" fill="${t.acc}" ${AR_K(1.4)}/>`,
        '<path d="M141 120 L146 123 L141 125 Z M155 120 L150 123 L155 125 Z" fill="#000"/>',
        e.glow("M142 122 L145 123 M154 122 L151 123", t.glow, 1.4),
        e.glow("M148 140 L148 158", t.glow, 1),
      );
      break;
    case "regal":
      l.push(
        `<path d="${AR_KITE_IN}" fill="${e.g("sen", t.acc)}" ${AR_K(1.4)}/><path d="M148 116 Q138 110 132 116 Q138 118 136 122 Q142 120 144 126 Z M148 116 Q158 110 164 116 Q158 118 160 122 Q154 120 152 126 Z" fill="${t.base}" ${AR_K(1)}/>`,
        `<circle cx="148" cy="128" r="5" fill="${t.gem}" ${AR_K(1.2)}/><circle cx="146.6" cy="126.6" r="1.6" fill="#fff" opacity=".85"/>`,
        arFil(148, 146, 0.9, t.base),
      );
      break;
    default: {
      const a = arEmblem(e);
      l.push(
        `<path d="${AR_KITE_IN}" fill="none" stroke="${t.glow}" stroke-width="1.2" opacity=".8"/>`,
        a
          ? `<g transform="translate(148 126) scale(.78) translate(-100 -100)">${a}</g>`
          : `<path d="M148 112 L156 126 L148 142 L140 126 Z" fill="${t.glow}" opacity=".5" filter="${e.blur()}"/><path d="M148 114 L155 126 L148 140 L141 126 Z" fill="${t.glow}" ${AR_K(1)}/>`,
        e.glow("M148 144 L148 156 M136 126 L140 126 M156 126 L160 126", t.glow, 1),
        t.stars ? arSpark(136, 112, 0.6, "#fff") + arSpark(160, 140, 0.5, "#fff") : "",
        t.v >= 12
          ? arShards(
              e,
              [
                [174, 112],
                [122, 112],
              ],
              2.6,
            )
          : "",
      );
    }
  }
  return (
    e.tr && l.push(`<path d="${AR_KITE}" fill="none" stroke="${e.tr}" stroke-width="2.6"/>`),
    e.gold && l.push(arFil(148, 150, 0.8, "#ffcc33")),
    l.join("")
  );
}
function arWeapon(e) {
  const t = e.S,
    a = [],
    l = e.piece,
    r = e.tr,
    s = "dagger" === l ? 32 : "2h_sword" === l ? 90 : "warhammer" === l ? 64 : 58,
    o = e.g("bl", (t.m, t.base)),
    i = "regal" === t.m ? "#f6f2ea" : "demonic" === t.m ? "#3a1414" : "ethereal" === t.m ? dshade(t.base, -0.4) : "#3a2412";
  if ("warhammer" === l)
    return (
      a.push(
        `<rect x="-2.6" y="-60" width="5.2" height="74" rx="2" fill="${i}" ${AR_K(1.3)}/>`,
        `<path d="M-20 -72 L14 -72 L18 -66 L18 -54 L14 -48 L-20 -48 Z" fill="${o}" ${AR_K(1.8)}/><path d="M18 -66 L26 -60 L18 -54" fill="${o}" ${AR_K(1.4)}/><path d="M-20 -72 L-28 -78 L-24 -60 L-28 -42 L-20 -48" fill="${t.acc || o}" ${AR_K(1.4)}/>`,
      ),
      t.glow && a.push(e.glow("M-14 -66 L10 -66 M-14 -54 L10 -54", t.glow, 1)),
      r && a.push(`<path d="M-20 -72 L14 -72 M-20 -48 L14 -48" stroke="${r}" stroke-width="2"/>`),
      a.join("")
    );
  let $,
    c = "",
    d = "";
  switch (t.m) {
    case "forged":
      (($ =
        "scimitar" === l ? `M-4 -6 Q-8 ${0.55 * -s} -1 ${-s} Q8 ${0.72 * -s} 5 -6 Z` : `M-4 -6 L-4 ${7 - s} L0 ${-s} L4 ${7 - s} L4 -6 Z`),
        (c = `<rect x="${-(9 + 2 * t.v)}" y="-8" width="${18 + 4 * t.v}" height="4.4" rx="2" fill="${r || dshade(t.base, -0.2)}" ${AR_K(1.3)}/>`),
        t.v >= 2 &&
          (d = `<path d="M0 -10 L${"scimitar" === l ? -1.4 : 0} ${0.75 * -s}" stroke="${dshade(t.base, -0.4)}" stroke-width="1.3"/>`));
      break;
    case "fluted":
      (($ =
        "scimitar" === l
          ? `M-3.4 -6 Q-10 ${0.5 * -s} -4 ${-s} Q8 ${0.66 * -s} 4.6 -6 Z`
          : `M-3.4 -6 L-3 ${6 - s} L0 ${-s} L3 ${6 - s} L3.4 -6 Z`),
        (c = `<path d="M-10 -8 Q0 -2 10 -8 L10 -4 Q0 2 -10 -4 Z" fill="${t.acc}" ${AR_K(1.2)}/><path d="M6 -6 Q14 0 10 10" stroke="${t.acc}" stroke-width="1.8" fill="none"/>`),
        (d = `<path d="M-0.6 -10 Q${"scimitar" === l ? -4 : 0} ${0.5 * -s} ${"scimitar" === l ? -3 : 0} ${0.8 * -s}" stroke="${t.lite}" stroke-width="1.2" fill="none"/><path d="M9 10 L11 22 M10 10 L8 22" stroke="#2a3aa8" stroke-width="2" stroke-linecap="round"/>`));
      break;
    case "ancient":
      (($ =
        "scimitar" === l
          ? `M-3 -6 L-3 ${0.42 * -s} Q-4 ${0.82 * -s} 10 ${-s} Q2 ${0.9 * -s} 3 ${0.62 * -s} Q4 ${0.52 * -s} 3 -6 Z`
          : `M-4 -6 L-6 ${0.5 * -s} L0 ${-s} L6 ${0.5 * -s} L4 -6 Z`),
        (c = `<path d="M-11 -9 L11 -9 L8 -4 L-8 -4 Z" fill="${t.acc}" ${AR_K(1.3)}/>`),
        (d = `<path d="M0 -12 l-1.4 -3 l2.6 -2 l-1.6 -3 M0 -26 l1.4 -2 l-2.4 -2 l1.2 -3" stroke="${t.acc}" stroke-width="1" fill="none"/>`));
      break;
    case "volcanic": {
      const a = Math.round(s / 9),
        l = Array.from({ length: a }, (e, t) => {
          const l = -8 - (t * (s - 12)) / a;
          return `L5 ${l.toFixed(1)} L8 ${(l - 3).toFixed(1)}`;
        }).join(" ");
      (($ = `M-4 -6 L-4.6 ${0.8 * -s} L0 ${-s} ${l.replace(/^L/, "L")} L4.6 -6 Z`.replace(`L0 ${-s} `, `L0 ${-s} L5 ${8 - s} `)),
        ($ = `M-4 -6 L-4.6 ${0.8 * -s} L0 ${-s} L6 ${8 - s} L4 -6 Z`),
        (c = `<path d="M-12 -10 L-6 -4 L0 -8 L6 -4 L12 -10 L10 -2 L-10 -2 Z" fill="${t.acc}" ${AR_K(1.2)}/>`),
        (d = e.glow(`M5 -8 L6 ${9 - s} L0 ${1 - s}`, t.glow, 1.4) + e.glow("M-1 -14 L1 -24 L-1 -34", t.glow, 0.9)));
      break;
    }
    case "shadow":
      (($ =
        "scimitar" === l
          ? `M-2.4 -6 Q-14 ${0.6 * -s} -6 ${-s - 6} Q6 ${0.7 * -s} 3 -6 Z`
          : `M-2.6 -6 L-2 ${8 - s} L0 ${-s - 2} L2 ${8 - s} L2.6 -6 Z`),
        (c = `<path d="M-9 -4 Q0 -12 9 -4 Q0 -8 -9 -4 Z" fill="${t.acc}" ${AR_K(1.2)}/>`),
        (d =
          e.glow("scimitar" === l ? `M2 -10 Q4 ${0.66 * -s} -6 ${-s - 4}` : "M2 -10 L1.4 " + (6 - s), t.glow, 1) +
          (e.icon ? "" : arSmoke(-6, -20, 0.5, t.lite))));
      break;
    case "demonic":
      (($ =
        "scimitar" === l || "2h_sword" === l
          ? `M-5 -6 L-7 ${0.3 * -s} L-3 ${0.34 * -s} L-8 ${0.58 * -s} L-3 ${0.62 * -s} L-4 ${0.86 * -s} L2 ${-s} L5 ${0.66 * -s} L9 ${0.62 * -s} L5 ${0.48 * -s} L8 ${0.3 * -s} L5 -6 Z`
          : `M-4.4 -6 L-6 ${0.5 * -s} L-2 ${0.52 * -s} L0 ${-s} L2 ${0.52 * -s} L6 ${0.5 * -s} L4.4 -6 Z`),
        (c = `<path d="M-4 -6 Q-16 -6 -18 -18 Q-12 -10 -4 -10 Z M4 -6 Q16 -6 18 -18 Q12 -10 4 -10 Z" fill="${t.acc}" ${AR_K(1.2)}/><rect x="-6" y="-9" width="12" height="5" rx="1.4" fill="${t.base}" ${AR_K(1.2)}/>`),
        (d = e.glow("M0 -10 L0 " + 0.85 * -s, t.glow, 1.3)));
      break;
    case "regal":
      (($ =
        "scimitar" === l ? `M-5 -6 Q-9 ${0.55 * -s} -2 ${-s} Q9 ${0.72 * -s} 6 -6 Z` : `M-5 -6 L-5 ${8 - s} L0 ${-s} L5 ${8 - s} L5 -6 Z`),
        (c = `<path d="M-2 -8 Q-12 -14 -18 -8 Q-12 -8 -14 -4 Q-8 -6 -6 -2 Z M2 -8 Q12 -14 18 -8 Q12 -8 14 -4 Q8 -6 6 -2 Z" fill="${t.acc}" ${AR_K(1.1)}/><rect x="-5" y="-9" width="10" height="6" rx="2" fill="${t.base}" ${AR_K(1.2)}/><circle cx="0" cy="-6" r="1.8" fill="${t.gem}"/>`),
        (d =
          `<path d="M0 -12 L${"scimitar" === l ? -1 : 0} ${0.8 * -s}" stroke="${dshade(t.base, -0.35)}" stroke-width="1.2"/>` +
          arFil(0, -18, 0.5, dshade(t.base, -0.45))));
      break;
    default:
      (($ =
        "scimitar" === l
          ? `M-4 -6 Q-9 ${0.55 * -s} -1 ${-s - 2} Q9 ${0.72 * -s} 5 -6 Z`
          : `M-4 -6 L-3 ${8 - s} L0 ${-s - 2} L3 ${8 - s} L4 -6 Z`),
        (c = `<ellipse cx="0" cy="-6" rx="10" ry="3.6" fill="none" stroke="${t.glow}" stroke-width="2"/><rect x="-5" y="-8.4" width="10" height="4.8" rx="2" fill="${t.base}" ${AR_K(1.1)}/>`),
        (d =
          e.glow(`M0 -10 L${"scimitar" === l ? -1 : 0} ${0.85 * -s}`, t.glow, 1.2) +
          (t.v >= 11
            ? arShards(
                e,
                [
                  [10, 0.5 * -s],
                  [-11, 0.7 * -s],
                ],
                2,
              )
            : "") +
          (t.stars ? arSpark(-3, 0.4 * -s, 0.5, "#fff") : "")));
  }
  const h = "ethereal" === t.m ? e.g("ebl", t.glow) : o;
  return (
    a.push(
      ((e = 16) =>
        `<rect x="-2.8" y="-4" width="5.6" height="${e}" rx="2" fill="${i}" ${AR_K(1.3)}/><path d="M-2.8 0 L2.8 2 M-2.8 4 L2.8 6 M-2.8 8 L2.8 10" stroke="${dshade(i, 0.3)}" stroke-width=".8"/>`)(
        "2h_sword" === l ? 22 : "dagger" === l ? 12 : 16,
      ),
      ((e) =>
        "demonic" === t.m
          ? `<circle cx="0" cy="${e - 1}" r="4.2" fill="${t.acc}" ${AR_K(1.2)}/><circle cx="-1.4" cy="${e - 1.6}" r=".8" fill="#000"/><circle cx="1.4" cy="${e - 1.6}" r=".8" fill="#000"/>`
          : `<circle cx="0" cy="${e - 1}" r="3.6" fill="${"regal" === t.m ? t.gem : "ancient" === t.m ? "#2a8a5a" : t.glow || dshade(t.base, -0.2)}" ${AR_K(1.2)}/>`)(
        "2h_sword" === l ? 18 : "dagger" === l ? 8 : 12,
      ),
    ),
    "ethereal" === t.m && a.push(`<path d="${$}" fill="${t.glow}" opacity=".35" filter="${e.blur()}"/>`),
    a.push(`<path d="${$}" fill="${h}" ${AR_K(1.6)} ${"ethereal" === t.m ? 'fill-opacity=".9"' : ""}/>`, d, c),
    r && a.push(`<path d="${$}" fill="none" stroke="${r}" stroke-width="1.1" opacity=".9"/>`),
    e.gold && a.push(arFil(0, -14, 0.45, "#ffcc33")),
    a.join("")
  );
}
function arHelmSide(e) {
  const t = e.S,
    a = e.metal,
    l = [],
    r = "M46 36 Q45 19 59 19 Q73 19 72 36 L72 44 L46 44 Z";
  switch (t.m) {
    case "forged":
      0 === t.v
        ? l.push(
            `<path d="M46 32 Q45 19 59 19 Q73 19 72 32 Z" fill="${a}" ${AR_K(1.8)}/><path d="M45 30 L73 30 L73 33 L45 33 Z" fill="${dshade(t.base, -0.25)}" ${AR_K(1.2)}/><path d="M69 33 L72 33 L71.4 42 L69.6 42 Z" fill="${a}" ${AR_K(1)}/>`,
          )
        : 1 === t.v
          ? l.push(
              `<path d="M46 34 Q45 18 59 18 Q73 18 72 34 Z" fill="${a}" ${AR_K(1.8)}/><path d="M59 18 L59 33 M52 20 L50 33 M66 20 L68 33" stroke="${dshade(t.base, -0.4)}" stroke-width="2"/><path d="M60 33 L67 33 L67 44 Q63 46 60 43 Z" fill="${a}" ${AR_K(1.2)}/>`,
            )
          : l.push(
              `<path d="${r}" fill="${a}" ${AR_K(1.9)}/><path d="M64 30 L73 30 L73 34 L64 34 Z M68 34 L72 34 L72 43 L68 43 Z" fill="#0c0805"/>`,
            );
      break;
    case "fluted":
      l.push(
        `<path d="M46 44 L46 28 Q46 18 59 18 Q72 18 73 28 L73 44 Z" fill="${a}" ${AR_K(1.9)}/><path d="M50 20 L50 44 M55 18.6 L55 44" stroke="${dshade(t.base, -0.45)}" stroke-width="1.2"/><path d="M63 29 L73 29 L73 33 L63 33 Z" fill="#06070f"/><path d="M54 19 Q52 8 44 9 Q48 13 50 20 Z" fill="${e.tr || t.acc}" ${AR_K(1.2)}/>`,
      );
      break;
    case "ancient":
      l.push(
        `<path d="M42 30 Q38 6 60 9 Q76 12 72 22 Q62 12 46 22 Z" fill="${t.crest}" ${AR_K(1.4)}/>`,
        `<path d="M46 40 Q44 19 59 18 Q74 19 73 36 L70 44 L66 40 L66 34 L62 34 L62 44 L48 44 Z" fill="${a}" ${AR_K(1.9)}/><path d="M63 28 Q68 26 72 29 Q68 32 63 30 Z" fill="#070b08"/><path d="M48 25 Q59 20 71 24" stroke="${t.acc}" stroke-width="1.8" fill="none"/>`,
      );
      break;
    case "volcanic":
      l.push(
        `<path d="M46 36 Q45 24 48 21 L46 12 L53 18 L55 8 L60 17 L64 9 L66 19 L71 16 Q73 24 72 36 L72 44 L46 44 Z" fill="${a}" ${AR_K(1.9)}/>`,
        e.glow("M64 31 L72 32", t.glow, 2),
        e.glow("M50 36 L54 40 L52 43", t.glow, 0.9),
      );
      break;
    case "shadow":
      l.push(
        `<path d="M44 48 Q40 14 60 14 Q76 14 74 30 L68 30 Q66 22 58 24 Q50 26 52 48 Z" fill="${e.g("sh", t.acc)}" ${AR_K(1.7)}/><path d="M60 26 Q71 26 72 34 L72 42 Q66 46 60 44 Z" fill="${a}" ${AR_K(1.3)}/>`,
        e.glow("M65 32 L71 33", t.glow, 1.8),
        e.icon ? "" : arSmoke(46, 22, 0.6, t.lite),
      );
      break;
    case "demonic":
      l.push(
        `<path d="M52 22 Q40 18 34 2 Q44 10 50 10 Q48 14 56 18 Z" fill="${e.g("hn", t.acc)}" ${AR_K(1.4)}/>`,
        `<path d="M46 38 Q45 19 59 19 Q73 19 72 36 L73 46 L68 42 L64 47 L60 42 L46 44 Z" fill="${a}" ${AR_K(1.9)}/><path d="M63 30 L72 33 L72 35 L63 33 Z" fill="#000"/>`,
        e.glow("M64 31.6 L70.6 33.6", t.glow, 1.6),
      );
      break;
    case "regal":
      l.push(
        `<path d="M50 30 Q38 26 30 12 Q38 15 42 14 Q38 8 40 3 Q46 11 49 12 Q47 6 50 3 Q55 14 56 24 Z" fill="${e.g("wg", t.acc)}" ${AR_K(1.3)}/>`,
        `<path d="${r}" fill="${a}" ${AR_K(1.9)}/><path d="M62 28 L73 28 L73 42 L64 42 Z" fill="${e.g("en", t.acc)}" ${AR_K(1.1)}/><path d="M66 32 L73 32 L73 34 L66 34 Z" fill="#100c06"/><circle cx="60" cy="24" r="1.8" fill="${t.gem}"/>`,
      );
      break;
    default:
      t.v >= 10 && l.push(`<ellipse cx="58" cy="11" rx="10" ry="2.8" fill="none" stroke="${t.glow}" stroke-width="1.6"/>`);
      {
        const t = arCrown(e);
        t && l.push(`<g transform="translate(59 34) scale(.69) translate(-100 -40)">${t}</g>`);
      }
      l.push(
        `<path d="${r}" fill="${a}" ${AR_K(1.9)}/><path d="M62 30 Q68 31 73 30 L73 35 Q68 36 62 35 Z" fill="${t.glow}"/>`,
        e.glow("M63 32.4 L72 32.4", t.glow, 1.2),
        t.v >= 11 ? arShards(e, [[40, 26]], 2.4) : "",
      );
  }
  return (
    e.q >= 3
      ? l.push(`<path d="M56 19 Q48 2 32 6 Q36 9 34 13 Q42 12 44 16 Q50 14 52 22 Z" fill="${e.tr}" ${AR_K(1.3)}/>`)
      : e.tr && l.push(`<path d="M46 36 Q45 19 59 19 Q73 19 72 36" stroke="${e.tr}" stroke-width="1.8" fill="none"/>`),
    l.join("")
  );
}
function arBodySide(e) {
  const t = e.S,
    a = e.metal,
    l = [],
    r = "M47 52 Q58 48 68 54 L67 96 Q57 99 46 95 Z";
  return (
    l.push(`<path d="${r}" fill="${a}" ${AR_K(2)}/>`),
    "forged" === t.m
      ? l.push(
          1 === t.v
            ? `<path d="M48 64 L67 64 M48 72 L67 72 M48 80 L67 80 M48 88 L67 88" stroke="${dshade(t.base, -0.45)}" stroke-width="1.2"/>`
            : `<path d="M50 72 Q58 76 66 72 M49 84 L67 84" stroke="${dshade(t.base, -0.5)}" stroke-width="1.3" fill="none"/>`,
        )
      : "fluted" === t.m
        ? l.push(`<path d="M52 56 L50 94 M57 54 L57 96 M62 55 L64 95" stroke="${t.lite}" stroke-width="1" opacity=".8"/>`)
        : "ancient" === t.m
          ? l.push(
              `<circle cx="60" cy="72" r="5" fill="${t.acc}" ${AR_K(1)}/><path d="M48 92 Q57 96 66 92" stroke="${t.acc}" stroke-width="2" fill="none"/>`,
            )
          : "volcanic" === t.m
            ? l.push(e.glow("M56 58 L60 68 L55 78 L59 90", t.glow, 1.1))
            : "shadow" === t.m
              ? l.push(
                  `<path d="M44 52 Q58 44 72 54 L70 66 Q58 60 46 66 Z" fill="${e.g("mt", t.acc)}" ${AR_K(1.4)}/>`,
                  e.glow("M60 70 L60 90", t.glow, 1),
                )
              : "demonic" === t.m
                ? l.push(
                    `<path d="M50 64 Q58 60 66 64 M50 72 Q58 68 66 72 M50 80 Q58 76 66 80" stroke="${t.acc}" stroke-width="2" fill="none"/>`,
                    e.glow("M62 60 L63 90", t.glow, 1),
                  )
                : "regal" === t.m
                  ? l.push(
                      `<path d="M56 56 L66 56 L66 92 L58 94 Z" fill="${e.g("pn", t.acc)}" ${AR_K(1)}/><circle cx="62" cy="70" r="2.6" fill="${t.gem}" ${AR_K(0.7)}/>`,
                    )
                  : l.push(`<path d="M62 64 L66 72 L62 80 L58 72 Z" fill="${t.glow}" ${AR_K(0.8)}/>`, e.glow("M62 82 L62 94", t.glow, 0.9)),
    "demonic" === t.m && l.push(`<path d="M54 54 Q50 40 42 36 Q56 40 60 52 Z" fill="${t.acc}" ${AR_K(1.1)}/>`),
    "regal" === t.m && l.push(`<path d="M52 54 Q40 42 32 46 Q38 48 36 52 Q44 50 46 56 Z" fill="${e.g("w2", t.acc)}" ${AR_K(1)}/>`),
    "volcanic" === t.m && l.push(`<path d="M50 54 L52 44 L56 52 L60 44 L62 54 Z" fill="${a}" ${AR_K(1)}/>`),
    "shadow" !== t.m && l.push(`<ellipse cx="58" cy="56" rx="11" ry="7" fill="${e.g("pd", t.base)}" ${AR_K(1.6)}/>`),
    "ethereal" === t.m && t.v >= 10 && l.push(arShards(e, [[46, 44]], 2.4)),
    e.tr && l.push(`<path d="${r}" fill="none" stroke="${e.tr}" stroke-width="1.6"/>`),
    l.join("")
  );
}
function arLegsSide(e) {
  const t = e.S,
    a = e.metal,
    l = [],
    limb = (e, t, a) =>
      `<path d="${e}" stroke="${AR_O}" stroke-width="${t + 3}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" stroke="${a}" stroke-width="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  l.push(limb("M54 94 L48 112 L44 127", 11, a), limb("M60 94 L66 112 L70 127", 11, a));
  for (const [a, r] of [
    [48, 112],
    [66, 112],
  ])
    ("demonic" === t.m && l.push(`<path d="M${a} ${r - 2} L${a + 7} ${r - 8} L${a + 3} ${r + 2} Z" fill="${t.acc}" ${AR_K(0.8)}/>`),
      l.push(`<circle cx="${a}" cy="${r}" r="4.4" fill="${e.g("k" + a, t.base)}" ${AR_K(1.1)}/>`),
      t.glow
        ? l.push(`<circle cx="${a}" cy="${r}" r="1.5" fill="${t.glow}"/>`)
        : ("ancient" !== t.m && "regal" !== t.m) || l.push(`<circle cx="${a}" cy="${r}" r="1.6" fill="${t.gem || t.acc}"/>`));
  return (e.tr && l.push(`<path d="M40 124 L48 124 M64 124 L72 124" stroke="${e.tr}" stroke-width="1.6"/>`), l.join(""));
}
function arFeetSide(e) {
  const t = e.S,
    a = e.g("ft", t.base),
    l = [
      `<path d="M37 125 L50 125 L51 133 L36 133 Z" fill="${a}" ${AR_K(1.4)}/><path d="M64 125 L77 125 L80 133 L64 133 Z" fill="${a}" ${AR_K(1.4)}/>`,
    ];
  return (
    "demonic" === t.m && l.push(`<path d="M79 130 L85 132 L79 133 Z" fill="${t.acc}" ${AR_K(0.8)}/>`),
    t.glow && l.push(`<path d="M66 128 L77 128 M39 128 L49 128" stroke="${t.glow}" stroke-width="1"/>`),
    e.tr && l.push(`<path d="M37 126 L50 126 M64 126 L77 126" stroke="${e.tr}" stroke-width="1.6"/>`),
    l.join("")
  );
}
function arShieldSide(e) {
  const t = e.S,
    a = e.metal;
  if ("defender" === e.piece) return `<path d="M70 86 L73 68 L76 86 Z" fill="${a}" ${AR_K(1.3)}/>`;
  const l = "M66 66 Q74 63 82 66 Q83 84 74 96 Q65 84 66 66 Z",
    r = [`<path d="${l}" fill="${a}" ${AR_K(1.9)}/>`],
    s = {
      forged: `<circle cx="74" cy="76" r="3" fill="${dshade(t.base, 0.25)}" ${AR_K(1)}/>`,
      fluted: `<path d="M68 74 L74 79 L80 74 M69 81 L74 86 L79 81" stroke="${t.acc}" stroke-width="1.6" fill="none"/>`,
      ancient: `<circle cx="74" cy="77" r="4" fill="${t.acc}" ${AR_K(0.8)}/>`,
      volcanic: e.glow("M72 70 L75 78 L71 86", t.glow, 1),
      shadow: `<circle cx="74" cy="77" r="2.4" fill="${t.glow}"/>`,
      demonic: `<path d="M70 72 L78 72 L77 80 L74 83 L71 80 Z" fill="${t.acc}" ${AR_K(0.8)}/><circle cx="72.4" cy="76" r=".8" fill="${t.glow}"/><circle cx="75.6" cy="76" r=".8" fill="${t.glow}"/>`,
      regal: `<circle cx="74" cy="77" r="3" fill="${t.gem}" ${AR_K(0.8)}/>`,
      ethereal: `<path d="M74 70 L78 78 L74 86 L70 78 Z" fill="${t.glow}" ${AR_K(0.7)}/>`,
    };
  return (r.push(s[t.m] || ""), e.tr && r.push(`<path d="${l}" fill="none" stroke="${e.tr}" stroke-width="1.7"/>`), r.join(""));
}
function arCrown(e) {
  const t = e.S,
    a = t.glow,
    l = AR_K(1.2);
  switch (e.fam) {
    case "ascended":
      return `<path d="M82 30 Q70 24 66 12 Q74 16 78 15 Q74 10 76 5 Q82 13 86 22 Z M118 30 Q130 24 134 12 Q126 16 122 15 Q126 10 124 5 Q118 13 114 22 Z" fill="#fffdf4" ${l}/><path d="M80 25 Q74 20 70 14 M120 25 Q126 20 130 14" stroke="${t.dark}" stroke-width=".8" fill="none"/>`;
    case "exalted":
      return `<path d="M98 16 Q96 2 110 -6 Q106 4 108 8 Q114 2 120 2 Q110 10 104 17 Z" fill="${t.acc}" ${l}/><path d="M101 14 Q104 4 112 -1" stroke="${a}" stroke-width="1" fill="none"/>`;
    case "eternal":
      return `<path d="M94 16 L96 2 L100 14 Z M98 15 L100 -6 L103 15 Z M103 14 L106 0 L108 16 Z" fill="${t.lite}" ${l}/><path d="M100 -4 L100 12" stroke="${a}" stroke-width="1"/>`;
    case "godforged":
      return (
        `<path d="M86 22 Q80 8 70 6 Q80 14 82 26 Z M114 22 Q120 8 130 6 Q120 14 118 26 Z" fill="${t.dark}" ${l}/><path d="M86 20 Q100 12 114 20" stroke="${a}" stroke-width="3" fill="none"/>` +
        e.glow("M86 20 Q100 12 114 20", a, 1.4) +
        arSpark(78, 8, 0.5, "#ffe0a0") +
        arSpark(124, 4, 0.4, "#ffe0a0")
      );
    case "starmetal":
      return (
        `<path d="M86 20 L88 10 L92 17 L96 6 L100 15 L104 6 L108 17 L112 10 L114 20 Z" fill="${t.base}" ${l}/>` +
        [
          [88, 9],
          [96, 5],
          [104, 5],
          [112, 9],
        ]
          .map(([e, t]) => arSpark(e, t, 0.55, "#fff"))
          .join("") +
        '<path d="M84 46 L90 50 L88 56 M116 46 L110 52" stroke="#fff" stroke-width=".6" opacity=".7" fill="none"/>'
      );
    case "voidsteel":
      return (
        `<path d="M84 22 L80 4 L90 16 L94 0 L100 14 L106 0 L110 16 L120 4 L116 22 Z" fill="${t.dark}" ${l}/>` +
        e.glow("M90 16 L94 4 M110 16 L106 4", a, 0.9) +
        `<ellipse cx="100" cy="-6" rx="6" ry="3.4" fill="#000" stroke="${a}" stroke-width="1.2"/><circle cx="100" cy="-6" r="1.8" fill="${a}"/>`
      );
    case "primordial": {
      const t = e.uid + "pr";
      return (
        e.defs.push(
          `<linearGradient id="${t}" x1="0" x2="1"><stop offset="0" stop-color="#ff6a8a"/><stop offset=".25" stop-color="#ffd24a"/><stop offset=".5" stop-color="#6aff9a"/><stop offset=".75" stop-color="#6ac8ff"/><stop offset="1" stop-color="#c06aff"/></linearGradient>`,
        ),
        `<path d="M84 22 L86 8 L92 16 L96 2 L100 12 L104 2 L108 16 L114 8 L116 22 Z" fill="url(#${t})" ${l}/><path d="M100 4 L104 10 L100 16 L96 10 Z" fill="#fff" ${AR_K(0.8)}/>`
      );
    }
    default:
      return "";
  }
}
function arEmblem(e) {
  const t = e.S,
    a = t.glow,
    l = AR_K(1.1);
  switch (e.fam) {
    case "ascended":
      return `<path d="M100 84 Q112 96 104 116 Q100 104 96 116 Q88 96 100 84 Z" fill="#fffdf4" ${l}/><path d="M100 88 L100 114" stroke="${a}" stroke-width="1.2"/>`;
    case "exalted":
      return `<path d="M100 104 Q88 88 76 92 Q86 96 84 102 Q92 100 94 108 Z M100 104 Q112 88 124 92 Q114 96 116 102 Q108 100 106 108 Z" fill="${t.acc}" ${l}/><circle cx="100" cy="104" r="4" fill="${a}" ${l}/>`;
    case "divine":
      return (
        `<circle cx="100" cy="100" r="7" fill="${a}" ${l}/>` +
        Array.from({ length: 12 }, (e, t) => {
          const l = (t * Math.PI) / 6;
          return `<path d="M${(100 + 9 * Math.cos(l)).toFixed(1)} ${(100 + 9 * Math.sin(l)).toFixed(1)} L${(100 + Math.cos(l) * (t % 2 ? 13 : 17)).toFixed(1)} ${(100 + Math.sin(l) * (t % 2 ? 13 : 17)).toFixed(1)}" stroke="${a}" stroke-width="2" stroke-linecap="round"/>`;
        }).join("")
      );
    case "eternal":
      return e.glow(
        "M88 100 C 88 92, 98 92, 100 100 C 102 108, 112 108, 112 100 C 112 92, 102 92, 100 100 C 98 108, 88 108, 88 100 Z",
        a,
        1.6,
      );
    case "godforged":
      return (
        `<path d="M88 96 L112 96 L108 102 L104 102 L104 112 L110 116 L90 116 L96 112 L96 102 L92 102 Z" fill="${t.dark}" ${l}/>` +
        e.glow("M90 96 L110 96 M96 116 L104 116", a, 1.2)
      );
    case "starmetal":
      return (
        `<path d="M100 86 L103.5 96 L114 96.4 L105.6 102.6 L108.6 113 L100 106.8 L91.4 113 L94.4 102.6 L86 96.4 L96.5 96 Z" fill="${a}" ${l}/><path d="M84 84 L92 90 M116 84 L108 90 M84 124 L94 114" stroke="#fff" stroke-width=".6" opacity=".7"/>` +
        arSpark(84, 84, 0.5, "#fff") +
        arSpark(116, 84, 0.45, "#fff") +
        arSpark(84, 124, 0.4, "#fff")
      );
    case "voidsteel":
      return `<path d="M84 100 Q100 86 116 100 Q100 114 84 100 Z" fill="#000" stroke="${a}" stroke-width="1.4"/><circle cx="100" cy="100" r="5" fill="${a}" opacity=".5" filter="${e.blur()}"/><circle cx="100" cy="100" r="3.6" fill="${a}"/><path d="M100 96.6 L100 103.4" stroke="#000" stroke-width="1.6"/>`;
    case "primordial": {
      const t = e.uid + "pe";
      return (
        e.defs.push(
          `<linearGradient id="${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a8a"/><stop offset=".33" stop-color="#ffd24a"/><stop offset=".66" stop-color="#6ac8ff"/><stop offset="1" stop-color="#c06aff"/></linearGradient>`,
        ),
        `<path d="M100 86 L114 112 L86 112 Z" fill="url(#${t})" ${l}/><path d="M100 86 L100 112 M100 98 L114 112 M100 98 L86 112" stroke="#fff" stroke-width=".8" opacity=".8"/>`
      );
    }
    default:
      return "";
  }
}
function arGauntletIcon(e) {
  const t = e.S,
    a = e.g("gi", t.base),
    l = [];
  (l.push(`<path d="M8 20 L20 20 L22 30 L6 30 Z" fill="${dshade(t.base, 0.1)}" ${AR_K(1.2)}/>`),
    l.push(`<path d="M8 21 Q6 12 10 8 L22 8 Q26 12 24 21 Z" fill="${a}" ${AR_K(1.3)}/>`));
  for (const [e, r] of [
    [10.4, 7],
    [14.6, 9],
    [18.8, 8.4],
    [22.6, 6],
  ])
    l.push(
      `<rect x="${e - 1.9}" y="${8 - r}" width="3.8" height="${r + 2}" rx="1.6" fill="${a}" ${AR_K(1)}/><path d="M${e - 1.6} ${8 - 0.45 * r} L${e + 1.6} ${8 - 0.45 * r}" stroke="${dshade(t.base, -0.45)}" stroke-width=".7"/>`,
    );
  return (
    l.push(`<path d="M8 16 Q2 14 3 9 Q6 9 9 12" fill="${a}" ${AR_K(1)}/>`),
    l.push(`<path d="M10 14 L22 14" stroke="${dshade(t.base, -0.45)}" stroke-width=".9"/>`),
    "demonic" === t.m &&
      l.push(
        `<path d="M9 1 L10.4 -3 L11.6 1 M13.2 -1 L14.6 -5 L16 -1 M17.4 -.6 L18.8 -4.4 L20.2 -.6" fill="${t.acc}" stroke="${AR_O}" stroke-width=".6"/>`,
      ),
    t.glow &&
      l.push(
        `<circle cx="16" cy="17" r="3" fill="${t.glow}" opacity=".45" filter="${e.blur()}"/><circle cx="16" cy="17" r="1.5" fill="${t.glow}"/>`,
      ),
    ("regal" !== t.m && "ancient" !== t.m) || l.push(`<circle cx="16" cy="17" r="1.6" fill="${t.gem || t.acc}" ${AR_K(0.5)}/>`),
    "regal" === t.m && l.push(arFil(16, 26, 0.4, dshade(t.base, -0.4))),
    e.tr && l.push(`<path d="M8 21 L24 21 M7 29 L21 29" stroke="${e.tr}" stroke-width="1.4"/>`),
    `<g transform="translate(0 2)">${l.join("")}</g>`
  );
}
function arBootIcon(e) {
  const t = e.S,
    a = e.g("bi", t.base),
    l = [];
  return (
    l.push(`<path d="M9 3 L19 3 L19 18 L27 21 Q30 23 29 27 L7 27 Z" fill="${a}" ${AR_K(1.3)}/>`),
    l.push(
      `<path d="M8 8 L19 8 M8 13 L19 13 M18 20 Q22 21 24 25" stroke="${dshade(t.base, -0.45)}" stroke-width=".9" fill="none"/><path d="M7 27 L29 27 L29 29 L7 29 Z" fill="${dshade(t.base, -0.4)}" ${AR_K(1)}/>`,
    ),
    l.push(`<path d="M10 4 Q12 10 11 16" stroke="${dshade(t.base, 0.5)}" stroke-width="1" opacity=".7" fill="none"/>`),
    "demonic" === t.m && l.push(`<path d="M28 24 L32 22 L29 27 Z M19 9 L23 6 L19 12 Z" fill="${t.acc}" ${AR_K(0.7)}/>`),
    "volcanic" === t.m && l.push(e.glow("M12 6 L14 12 L12 18 M22 22 L25 25", t.glow, 0.8)),
    ("shadow" !== t.m && "ethereal" !== t.m) || l.push(e.glow("M9 22 L26 24", t.glow, 0.8)),
    ("regal" !== t.m && "ancient" !== t.m) || l.push(`<path d="M9 4 L19 4" stroke="${t.acc}" stroke-width="1.6"/>`),
    "regal" === t.m && l.push(`<circle cx="14" cy="10" r="1.5" fill="${t.gem}"/>`),
    e.tr && l.push(`<path d="M9 3.6 L19 3.6 M7 26.6 L29 26.6" stroke="${e.tr}" stroke-width="1.3"/>`),
    l.join("")
  );
}
const AR_SLOTS = ["head", "body", "legs", "feet", "hands", "shield", "weapon"];
function arWorn(e) {
  const t = {};
  for (const a of AR_SLOTS) {
    const l = e(a),
      r = l && ITEMS[l],
      s = r && arInfo(r);
    s && (t[a] = s);
  }
  return t;
}
function arMask(e, t) {
  const a = {};
  for (const t of e) ((a[t] = [S.equip[t], S.cosmetic?.[t]]), (S.equip[t] = null), S.cosmetic && delete S.cosmetic[t]);
  try {
    return t();
  } finally {
    for (const t of e) ((S.equip[t] = a[t][0]), S.cosmetic && void 0 !== a[t][1] && (S.cosmetic[t] = a[t][1]));
  }
}
((dollSVG = ((e) =>
  function () {
    if (!S?.equip) return e.apply(this, arguments);
    const t = arWorn(lookOf),
      a = Object.keys(t);
    if (!a.length) return e.apply(this, arguments);
    const l = arMask(a, () => e.apply(this, arguments)),
      r = [],
      s = [],
      add = (e, a) => {
        if (!t[e]) return;
        const l = arCtx(t[e], !1);
        (s.push(a(l)), r.push(...l.defs));
      };
    if (
      (add("legs", arLegsFront),
      add("feet", arFeetFront),
      add("body", arBodyFront),
      add("hands", arHandsFront),
      add("head", arHelmFront),
      t.shield)
    ) {
      const e = arCtx(t.shield, !1);
      (s.push(`<g transform="translate(150 132) scale(1.3) translate(-150 -132)">${arShieldFront(e)}</g>`), r.push(...e.defs));
    }
    const o = t.weapon && ["longbow", "shortbow"].includes(t.weapon.piece);
    if (t.weapon) {
      const e = arCtx(t.weapon, !1);
      (s.push(
        o
          ? `<g transform="translate(87.325 146) rotate(-6) scale(1.15)">${arWeapon(e)}</g>`
          : `<g transform="translate(58 146) rotate(-28) scale(1.3)">${arWeapon(e)}</g>`,
        `<circle cx="58" cy="146" r="7.5" fill="${t.hands ? dshade(t.hands.st.base, 0.1) : "#e6b58c"}" stroke="${AR_O}" stroke-width="2"/>`,
      ),
        r.push(...e.defs));
    }
    return l.replace(/<defs>/, `<defs>${r.join("")}`).replace(/<\/svg>$/, s.join("") + "</svg>");
  })(dollSVG)),
  (heroSVG = ((e) =>
    function () {
      if (!S?.equip) return e.apply(this, arguments);
      const a = arWorn((e) => (HERO_LOOK ? HERO_LOOK(e) : lookOf(e))),
        l = Object.keys(a);
      if (!l.length) return e.apply(this, arguments);
      const r = HERO_LOOK;
      let s;
      r && (HERO_LOOK = (e) => (a[e] ? null : r(e)));
      try {
        s = arMask(l, () => e.apply(this, arguments));
      } finally {
        HERO_LOOK = r;
      }
      const o = [],
        mk = (e, t) => {
          if (!a[e]) return "";
          const l = arCtx(a[e], !1),
            r = t(l);
          return (o.push(...l.defs), r);
        },
        i =
          mk("legs", arLegsSide) +
          mk("feet", arFeetSide) +
          mk("body", arBodySide) +
          mk("head", arHelmSide) +
          (a.shield ? `<g transform="translate(74 82) scale(1.3) translate(-74 -82)">${mk("shield", arShieldSide)}</g>` : "");
      let $ = "";
      if (a.weapon) {
        const e = arCtx(a.weapon, !1);
        (($ = `<g transform="scale(.82)">${arWeapon(e)}</g>`), o.push(...e.defs));
      }
      return (
        (s = s.replace(/<g class="h-arm/, i + '<g class="h-arm')),
        $ &&
          (s = s
            .replace(/(<g transform="translate\(78 78\) rotate\(55\)">)(<\/g>)/, `$1${$}$2`)
            .replace(/(<g transform="translate\(80 62\) rotate\(8\)">)(<\/g>)/, `$1${$}$2`)),
        a.body &&
          (s = s.replace(
            /stroke="#e6b58c" stroke-width="9"/g,
            `stroke="${"shadow" === a.body.st.m ? dshade(a.body.st.acc, 0.1) : dshade(a.body.st.base, 0.05)}" stroke-width="9"`,
          )),
        a.hands && (s = s.replace(/(<circle cx="\d+" cy="\d+" r="4.5" fill=")#e6b58c"/g, `$1${dshade(a.hands.st.base, 0.1)}"`)),
        s.replace(/<defs>/, `<defs>${o.join("")}`)
      );
    })(heroSVG)));
const AR_VB = {
  full_helm: "62 -16 76 82",
  platebody: "46 32 108 128",
  platelegs: "66 138 68 106",
  kiteshield: "108 82 80 102",
  defender: "98 88 80 80",
  gauntlets: "44 130 30 30",
  sabatons: "70 214 34 32",
};
itemIcon = ((e) =>
  function (t) {
    const a = ITEMS[t],
      l = a && arInfo(a);
    if (!l) return e(t);
    const r = "ar|" + t;
    if (_iconCache[r]) return _iconCache[r];
    const s = arCtx(l, !0);
    let o,
      i = AR_VB[l.piece];
    switch (l.piece) {
      case "full_helm": {
        o = '<circle cx="100" cy="40" r="17" fill="#1a120c"/>' + arHelmFront(s);
        const e = l.st.m;
        ((i = {
          forged: "75 7 50 56",
          fluted: "73 -3 54 66",
          ancient: "71 -16 58 80",
          volcanic: "73 1 54 64",
          shadow: "70 2 60 62",
          demonic: "54 -2 92 68",
          regal: "52 -2 96 68",
          ethereal: l.st.v >= 10 ? "68 -4 64 70" : "74 10 52 56",
        }[e]),
          l.q >= 3 && (i = "68 -14 68 80"));
        break;
      }
      case "platebody":
        o = arBodyFront(s);
        break;
      case "platelegs":
        o = arLegsFront(s);
        break;
      case "kiteshield":
      case "defender":
        o = arShieldFront(s);
        break;
      case "gauntlets":
        ((o = arGauntletIcon(s)), (i = "0 0 32 32"));
        break;
      case "sabatons":
        ((o = arBootIcon(s)), (i = "0 0 32 32"));
        break;
      default: {
        const e = l.piece,
          a =
            {
              dagger: 32,
              "2h_sword": 90,
              godsword: 104,
              staff: 100,
              spear: 100,
              trident: 100,
              battleaxe: 74,
              maul: 80,
              warhammer: 76,
              whip: 82,
              wand: 48,
              crossbow: 64,
            }[e] || 60;
        if ("longbow" === e || "shortbow" === e) {
          const t = "longbow" === e ? 62 : 46;
          o = `<g transform="rotate(45) translate(14 0)">${arWeapon(s)}</g>`;
          const a = 1.02 * t;
          i = `${-a} ${-a} ${2 * a} ${2 * a}`;
          break;
        }
        if ("crossbow" === e) {
          ((o = `<g transform="rotate(-10) translate(-20 0)">${arWeapon(s)}</g>`), (i = "-36 -36 72 72"));
          break;
        }
        o = `<g transform="rotate(45) translate(0 ${0.42 * a})">${arWeapon(s)}</g>`;
        const r = 0.6 * Math.max(a, 70);
        i = `${-r} ${-r} ${2 * r} ${2 * r}`;
      }
    }
    const $ = `<svg viewBox="${i}" class="ico" aria-hidden="true"><defs>${s.defs.join("")}</defs>${o}</svg>`;
    return (_iconCache[r] = $);
  })(itemIcon);
for (const e in _iconCache) delete _iconCache[e];
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext118.js
