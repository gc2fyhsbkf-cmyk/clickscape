"use strict";
const ART = {},
  GI = (e) => `<i class="gi gi-${e}"></i>`;
let O = "#1b120b";
const outlineFor = (e) => mixHex(shade(e, -0.55), "#1a0e08", 0.3),
  SW = (e) => `stroke="${O}" stroke-width="${(0.6 * e).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`,
  sh = (e, t) => shade(e, t),
  rg = (e, t, l = 0.38, r = -0.38) =>
    `<radialGradient id="${e}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${sh(t, l)}"/><stop offset=".55" stop-color="${t}"/><stop offset="1" stop-color="${sh(t, r)}"/></radialGradient>`,
  lg = (e, t, l = 0.35, r = -0.35) =>
    `<linearGradient id="${e}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sh(t, l)}"/><stop offset=".5" stop-color="${t}"/><stop offset="1" stop-color="${sh(t, r)}"/></linearGradient>`,
  glowG = (e, t) =>
    `<radialGradient id="${e}"><stop offset="0" stop-color="${t}" stop-opacity=".85"/><stop offset=".5" stop-color="${t}" stop-opacity=".35"/><stop offset="1" stop-color="${t}" stop-opacity="0"/></radialGradient>`;
let EYE_IRIS = "#6a4a2a",
  FIERCE = !1,
  COOL = !1;
function unify(e, t, l = 2.4, r = 1.5, i = 0.3) {
  const a = [],
    o = [],
    isO = (e) => {
      const l = /stroke="([^"]+)"/.exec(e);
      return l && l[1].toLowerCase() === t.toLowerCase();
    },
    w = (e) => +(/stroke-width="([\d.]+)"/.exec(e)?.[1] || 1),
    conv = (e, a) => {
      if (!isO(e)) return ["", e];
      if ("none" === (/\bfill="([^"]+)"/.exec(e)?.[1] ?? a)) return w(e) >= l ? [e, ""] : ["", e];
      const s = e
        .replace(/\bfill="[^"]*"/, `fill="${t}"`)
        .replace(/stroke-width="[\d.]+"/, `stroke-width="${(w(e) + r).toFixed(2)}"`)
        .replace(/ (?:fill-)?opacity="[^"]*"/g, "")
        .replace(/ filter="[^"]*"/, "");
      return [
        /\bfill=/.test(s) ? s : s.replace(/^<(\w+)/, `<$1 fill="${t}"`),
        e.replace(/stroke-width="[\d.]+"/, `stroke-width=".75" stroke-opacity="${i}"`),
      ];
    },
    s = /<g\b([^>]*)>([\s\S]*?)<\/g>|<(?:path|ellipse|circle|rect|polygon)\b[^>]*\/>|<text\b[\s\S]*?<\/text>/g;
  let c;
  for (; (c = s.exec(e));) {
    if (void 0 === c[1]) {
      const [e, t] = conv(c[0]);
      (e && a.push(e), t && o.push(t));
      continue;
    }
    const e = c[1],
      t = /\bfill="([^"]+)"/.exec(e)?.[1];
    if (isO("<g" + e)) {
      const [t, l] = conv("<g" + e + ">");
      (a.push(t + c[2].replace(/ (?:fill-)?opacity="[^"]*"/g, "") + "</g>"), o.push(l + c[2] + "</g>"));
      continue;
    }
    const l = [],
      r = [];
    let i;
    const s = /<(?:path|ellipse|circle|rect|polygon)\b[^>]*\/>/g;
    for (; (i = s.exec(c[2]));) {
      const [e, a] = conv(i[0], t);
      (e && l.push(e), a && r.push(a));
    }
    (l.length && a.push(`<g${e.replace(/ filter="[^"]*"/, "").replace(/ (?:fill-)?opacity="[^"]*"/g, "")}>${l.join("")}</g>`),
      o.push(`<g${e}>${r.join("")}</g>`));
  }
  return `<g>${a.join("")}</g>${o.join("")}`;
}
function eyes(e, t = 3.2, l = {}) {
  return e
    .map(
      ([r, i], a) =>
        (l.glow
          ? `<ellipse cx="${r}" cy="${i}" rx="${1.05 * t}" ry="${0.8 * t}" fill="${l.glow}" stroke="${O}" stroke-width="1.2"/><ellipse cx="${r}" cy="${i}" rx="${0.45 * t}" ry="${0.35 * t}" fill="#fff" opacity=".85"/>`
          : `<ellipse cx="${r}" cy="${i}" rx="${0.86 * t}" ry="${t}" fill="#160c06"/><ellipse cx="${r}" cy="${i + 0.38 * t}" rx="${0.6 * t}" ry="${0.46 * t}" fill="${l.iris || EYE_IRIS}" opacity=".95"/><ellipse cx="${r}" cy="${i + 0.1 * t}" rx="${0.34 * t}" ry="${0.42 * t}" fill="#0a0503"/><ellipse cx="${r - 0.28 * t}" cy="${i - 0.38 * t}" rx="${0.36 * t}" ry="${0.42 * t}" fill="#fff"/><circle cx="${r + 0.34 * t}" cy="${i + 0.42 * t}" r="${0.15 * t}" fill="#fff" opacity=".85"/>`) +
        ((e, l, r) =>
          FIERCE
            ? `<path d="M${e - 1.15 * t} ${l - t * (r ? 0.35 : 1.05)} L${e + 1.15 * t} ${l - t * (r ? 1.05 : 0.35)} L${e + 1.1 * t} ${l - t * (r ? 1.6 : 0.9)} L${e - 1.1 * t} ${l - t * (r ? 0.9 : 1.6)} Z" fill="${O}"/>`
            : "")(r, i, e.length > 1 ? a : 0),
    )
    .join("");
}
const HL = (e, t, l, r, i = -25, a = 0.42) =>
    `<ellipse cx="${e}" cy="${t}" rx="${l}" ry="${r}" transform="rotate(${i} ${e} ${t})" fill="#fff" opacity="${a}" filter="url(#hb)"/>`,
  blush = (e) => (COOL ? "" : e.map(([e, t]) => `<ellipse cx="${e}" cy="${t}" rx="2.6" ry="1.5" fill="#ff7a8a" opacity=".45"/>`).join("")),
  GLOSS = (e, t, l, r) =>
    `<filter id="gl" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${e}" result="b"/><feSpecularLighting in="b" surfaceScale="${t}" specularConstant=".85" specularExponent="30" lighting-color="#fff" result="sp"><feDistantLight azimuth="225" elevation="50"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k1="0" k2="1" k3="${l}" k4="0" result="lit"/><feGaussianBlur in="SourceAlpha" stdDeviation="${r}" result="s"/><feOffset in="s" dy="${1.2 * r}" result="so"/><feFlood flood-color="#000" flood-opacity=".42"/><feComposite in2="so" operator="in" result="sc"/><feMerge><feMergeNode in="sc"/><feMergeNode in="lit"/></feMerge></filter>`,
  splitShadow = (e) => {
    const t = /^(<ellipse cx="[\d.]+" cy="(?:5[6-9]|60)" [^>]*opacity="\.2\d?"\/>)/.exec(e);
    return t ? [t[1], e.slice(t[1].length)] : ["", e];
  },
  svg64 = (e, t = "") => {
    const [l, r] = splitShadow(e);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>${t}${GLOSS(1.5, 2.4, 0.38, 1.4)}<filter id="hb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter><filter id="ao" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter></defs>${l}<g filter="url(#gl)">${unify(r, O)}</g></svg>`;
  },
  FUR = (e, t, l = 0.5) =>
    `<path d="${e
      .map(([e, t, l = 0, r = 3]) => {
        const i = (l * Math.PI) / 180;
        return `M${e} ${t} q ${(Math.cos(i) * r * 0.5 - 0.9 * Math.sin(i)).toFixed(1)} ${(Math.sin(i) * r * 0.5 + 0.9 * Math.cos(i)).toFixed(1)} ${(Math.cos(i) * r).toFixed(1)} ${(Math.sin(i) * r).toFixed(1)}`;
      })
      .join(" ")}" stroke="${t}" stroke-width=".85" fill="none" stroke-linecap="round" opacity="${l}"/>`,
  SCAL = (e, t, l, r, i, a = 1, o = 3, s = 0.45) => {
    let c = "";
    for (let i = 0; i < a; i++) {
      const a = e + ((i % 2) * r) / 2;
      for (let e = 0; e < l; e++)
        c += `M${(a + e * r).toFixed(1)} ${(t + i * o).toFixed(1)} q ${(r / 2).toFixed(1)} ${(0.55 * r).toFixed(1)} ${r.toFixed(1)} 0 `;
    }
    return `<path d="${c}" stroke="${i}" stroke-width=".8" fill="none" opacity="${s}"/>`;
  },
  AO = (e, t, l, r, i = 0.3) => `<ellipse cx="${e}" cy="${t}" rx="${l}" ry="${r}" fill="#000" opacity="${i}" filter="url(#ao)"/>`,
  svg32 = (e, t = "") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs>${t}${GLOSS(0.8, 1.4, 0.36, 0.8)}<filter id="hb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".6"/></filter></defs><g filter="url(#gl)">${e}</g></svg>`,
  PA = {
    quad: (e) => {
      const t = e.c,
        l = e.b || sh(t, 0.45),
        r = sh(t, -0.3);
      let i = "",
        a = "",
        o = "",
        s = "";
      ("flat" === e.tail &&
        (i = `<ellipse cx="53" cy="47" rx="7" ry="11" transform="rotate(35 53 47)" fill="${sh(t, -0.25)}" ${SW(2)}/><path d="M49 41 L57 50 M51 38 L59 46" stroke="${sh(t, -0.45)}" stroke-width="1.2"/>`),
        "bushy" === e.tail &&
          (i = `<path d="M46 46 C 60 46, 62 28, 54 18 C 50 14, 44 18, 48 24 C 52 30, 50 38, 44 40 Z" fill="url(#tl)" ${SW(2)}/><path d="M53 22 C 56 28, 55 36, 49 41" stroke="${sh(t, 0.5)}" stroke-width="1.4" fill="none"/>`),
        "ringed" === e.tail &&
          (i = `<path d="M46 44 C 58 44, 62 30, 56 22" stroke="${O}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M46 44 C 58 44, 62 30, 56 22" stroke="${t}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M52 43 L55 39 M57 37 L60 33 M58 29 L61 26" stroke="#2a2420" stroke-width="3"/>`),
        "thin" === e.tail &&
          (i = `<path d="M48 44 C 58 44, 60 34, 56 28" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M48 44 C 58 44, 60 34, 56 28" stroke="${e.tc || sh(t, 0.1)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
        "stub" === e.tail && (i = `<circle cx="51" cy="40" r="4" fill="${l}" ${SW(2)}/>`),
        "flame" === e.tail &&
          (i = `<path d="M47 44 C 56 44, 60 36, 56 26 C 62 30, 63 38, 60 44 C 58 48, 52 50, 47 48 Z" fill="#ffb02a" ${SW(2)}/><path d="M50 45 C 56 44, 58 38, 57 32" stroke="#fff3a0" stroke-width="2" fill="none"/>`));
      const c = e.ear || "round";
      ("round" === c &&
        (a = `<circle cx="12" cy="17" r="5.5" fill="url(#bd)" ${SW(2)}/><circle cx="12" cy="17" r="2.6" fill="${e.ei || "#e8a0a0"}"/><circle cx="30" cy="15" r="5.5" fill="url(#bd)" ${SW(2)}/><circle cx="30" cy="15" r="2.6" fill="${e.ei || "#e8a0a0"}"/>`),
        "point" === c &&
          (a = `<path d="M9 22 L10 6 L19 16 Z" fill="url(#bd)" ${SW(2)}/><path d="M11 18 L11.5 10 L16 15 Z" fill="${e.ei || "#e8a0a0"}"/><path d="M26 15 L34 4 L35 19 Z" fill="url(#bd)" ${SW(2)}/><path d="M28.5 14 L33 8 L33.5 16 Z" fill="${e.ei || "#e8a0a0"}"/>`),
        "long" === c &&
          (a = `<ellipse cx="14" cy="9" rx="4" ry="11" transform="rotate(-14 14 9)" fill="url(#bd)" ${SW(2)}/><ellipse cx="14" cy="10" rx="1.8" ry="7" transform="rotate(-14 14 10)" fill="${e.ei || "#f0b0c0"}"/><ellipse cx="27" cy="8" rx="4" ry="11" transform="rotate(12 27 8)" fill="url(#bd)" ${SW(2)}/><ellipse cx="27" cy="9" rx="1.8" ry="7" transform="rotate(12 27 9)" fill="${e.ei || "#f0b0c0"}"/>`),
        "flop" === c &&
          (a = `<path d="M10 18 C 2 20, 2 34, 8 36 C 12 34, 13 26, 13 20 Z" fill="${r}" ${SW(2)}/><path d="M31 16 C 39 18, 40 32, 34 34 C 30 32, 29 24, 29 18 Z" fill="${r}" ${SW(2)}/>`),
        "tiny" === c &&
          (a = `<circle cx="13" cy="18" r="3.4" fill="url(#bd)" ${SW(1.8)}/><circle cx="30" cy="16" r="3.4" fill="url(#bd)" ${SW(1.8)}/>`),
        e.mane &&
          (s += `<g fill="${e.mane}" ${SW(2)}>${Array.from({ length: 12 }, (e, t) => {
            const l = (t / 12) * Math.PI * 2,
              r = 22 + 15 * Math.cos(l),
              i = 28 + 15 * Math.sin(l);
            return `<circle cx="${r.toFixed(1)}" cy="${i.toFixed(1)}" r="6"/>`;
          }).join("")}</g><circle cx="22" cy="28" r="15" fill="${e.mane}"/>`),
        e.spikes &&
          (s += `<path d="M24 40 L22 26 L30 33 L31 21 L37 31 L41 20 L44 31 L50 24 L50 36 L56 34 L52 44 Z" fill="${e.spikes}" ${SW(2)}/>`));
      const d = [
          [22, 49],
          [29, 50],
          [41, 49],
          [47, 48],
        ]
          .map(
            ([e, l], i) => `<rect x="${e - 3.5}" y="${l - 2}" width="7" height="10" rx="3.5" fill="${i % 2 ? r : sh(t, -0.15)}" ${SW(2)}/>`,
          )
          .join(""),
        n =
          "long" === e.snout
            ? `<ellipse cx="11" cy="33" rx="9" ry="5.5" fill="${l}" ${SW(2)}/><ellipse cx="4.5" cy="31.5" rx="2.6" ry="2.2" fill="#2a1a14"/>`
            : "pig" === e.snout
              ? `<ellipse cx="12" cy="33" rx="7" ry="5.5" fill="${sh(t, 0.25)}" ${SW(2)}/><ellipse cx="10" cy="33" rx="1.2" ry="1.8" fill="${O}"/><ellipse cx="14" cy="33" rx="1.2" ry="1.8" fill="${O}"/>`
              : `<ellipse cx="15" cy="33" rx="7" ry="5" fill="${l}" ${SW(1.8)}/><ellipse cx="10.5" cy="31.5" rx="2.3" ry="1.8" fill="${e.nose || "#2a1a14"}"/><path d="M12 35 Q 14 37, 16 35" stroke="${O}" stroke-width="1.2" fill="none"/>`;
      (e.teeth &&
        (o += `<rect x="12" y="36" width="5" height="4.5" rx="1" fill="#fff" ${SW(1.2)}/><path d="M14.5 36 L14.5 40.5" stroke="${O}" stroke-width=".8"/>`),
        e.tusks &&
          (o += `<path d="M8 36 C 4 36, 3 31, 5 29 C 6 32, 8 33, 10 34 Z M17 37 C 18 33, 21 32, 22 33 C 21 35, 19 37, 17 38 Z" fill="#fff6dc" ${SW(1.4)}/>`));
      const h = e.mask
        ? '<path d="M8 24 C 12 20, 19 23, 22 25 C 25 23, 31 20, 35 24 C 34 30, 27 31, 22 29 C 18 31, 10 30, 8 24 Z" fill="#2a2420"/>'
        : "";
      (e.horns &&
        (o += `<path d="M14 15 C 10 6, 4 6, 3 9 C 7 9, 10 12, 11 17 Z M29 13 C 33 4, 39 4, 40 7 C 36 7, 33 10, 32 15 Z" fill="${e.horns}" ${SW(1.6)}/>`),
        e.flame &&
          (o += `<path d="M18 14 C 16 6, 22 4, 21 0 C 27 4, 28 10, 25 15 Z" fill="#ff8a2a" ${SW(1.6)}/><path d="M20 13 C 20 9, 23 7, 23 5 C 25 8, 25 11, 23 14 Z" fill="#ffe36a"/>`),
        e.collar &&
          (o += `<path d="M14 40 C 20 44, 28 44, 33 40" stroke="${O}" stroke-width="4.4" fill="none"/><path d="M14 40 C 20 44, 28 44, 33 40" stroke="${e.collar}" stroke-width="2.6" fill="none"/><circle cx="23" cy="43.5" r="2.2" fill="#ffd84a" ${SW(1.2)}/>`),
        e.gem && (o += `<path d="M22 13 L25 16 L22 20 L19 16 Z" fill="${e.gem}" ${SW(1.2)}/>`),
        e.sparkle &&
          (o += `<path d="M50 10 L51.5 14 L55.5 15.5 L51.5 17 L50 21 L48.5 17 L44.5 15.5 L48.5 14 Z" fill="${e.sparkle}" ${SW(1)}/>`));
      const $ = `<ellipse cx="36" cy="42" rx="17" ry="12" fill="url(#bd)" ${SW(2.2)}/><ellipse cx="34" cy="47" rx="10" ry="5.5" fill="${l}" opacity=".9"/>`,
        p = `<circle cx="22" cy="28" r="14" fill="url(#bd)" ${SW(2.2)}/><path d="M9.5 30 L5.6 32.6 L9.8 33.4 L7 36 L11.6 35.4 Z M34.4 29 L38.6 31.4 L34.6 32.4 L37.2 35 L32.8 34.2 Z M18 14.6 L20.6 10.4 L22.4 14 L25 10.2 L26 14.8 Z" fill="url(#bd)" ${SW(1.6)}/>`,
        M =
          (SW(1.4),
          FUR(
            [
              [40, 33, -20, 3.4],
              [45, 35, -10, 3],
              [49, 39, 10, 3],
              [38, 37, -15, 3],
              [43, 40, -5, 3.2],
              [30, 34, -25, 2.6],
              [12, 21, -60, 2.4],
              [28, 18, -30, 2.4],
              [32, 24, 10, 2.2],
            ],
            sh(t, -0.42),
            0.55,
          ) +
            FUR(
              [
                [33, 46, 0, 2.6],
                [37, 48, 0, 2.6],
                [41, 46, 5, 2.4],
              ],
              sh(l, -0.25),
              0.5,
            )),
        y = [
          [22, 57],
          [29, 58],
          [41, 57],
          [47, 56],
        ]
          .map(
            ([e, l]) =>
              `<path d="M${e - 1.2} ${l - 1.6} L${e - 1.2} ${l} M${e + 1.2} ${l - 1.6} L${e + 1.2} ${l}" stroke="${sh(t, -0.5)}" stroke-width=".7" opacity=".7"/>`,
          )
          .join(""),
        g = e.spots
          ? e.spots.map(([t, l, i]) => `<circle cx="${t}" cy="${l}" r="${i}" fill="${e.spotc || r}" opacity=".85"/>`).join("")
          : "";
      return svg64(
        `<ellipse cx="34" cy="58" rx="22" ry="3.5" fill="#000" opacity=".25"/>${i}${d}${y}${$}${g}${M}${AO(28, 40, 10, 4.5)}${s}${a}${p}${HL(31, 35, 8, 3, -18, 0.3)}${HL(16, 19, 6.5, 3.4)}${h}${eyes(
          [
            [16, 26],
            [27, 26],
          ],
          3.3,
        )}${blush([
          [11, 30],
          [31, 30],
        ])}${n}${o}`,
        rg("bd", t) + rg("tl", e.tc || t),
      );
    },
    bird: (e) => {
      const t = e.c,
        l = e.b || sh(t, 0.5),
        r = e.w || sh(t, -0.2),
        i =
          "long" === e.legs
            ? `<path d="M30 46 L28 60 M38 46 L39 60" stroke="${O}" stroke-width="3.4" stroke-linecap="round"/><path d="M30 46 L28 60 M38 46 L39 60" stroke="${e.lc || "#e8a040"}" stroke-width="1.8" stroke-linecap="round"/><path d="M24 60 L32 60 M35 60 L43 60" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`
            : `<path d="M29 50 L28 57 M37 50 L38 57" stroke="${O}" stroke-width="3.4" stroke-linecap="round"/><path d="M29 50 L28 57 M37 50 L38 57" stroke="${e.lc || "#e8a040"}" stroke-width="1.8" stroke-linecap="round"/>`,
        a = "long" === e.legs ? 34 : 38,
        o = e.flame
          ? `<path d="M44 ${a + 4} C 56 ${a}, 62 ${a - 14}, 58 ${a - 24} C 64 ${a - 18}, 64 ${a - 4}, 60 ${a + 6} C 56 ${a + 12}, 48 ${a + 12}, 44 ${a + 8} Z" fill="url(#fl)" ${SW(2)}/><path d="M48 ${a + 6} C 56 ${a + 4}, 60 ${a - 6}, 58 ${a - 14}" stroke="#fff3a0" stroke-width="2" fill="none"/>`
          : `<path d="M44 ${a + 2} L60 ${a + 10} L58 ${a + 14} L54 ${a + 13} L52 ${a + 16} L44 ${a + 10} Z" fill="${e.tc || r}" ${SW(2)}/>`,
        s =
          "long" === e.beak
            ? `<path d="M18 ${a - 15} L1 ${a - 10} L18 ${a - 10} Z" fill="${e.bc || "#e8a040"}" ${SW(1.8)}/><path d="M3 ${a - 10.5} L18 ${a - 12}" stroke="${O}" stroke-width=".9"/>`
            : "hook" === e.beak
              ? `<path d="M17 ${a - 17} C 9 ${a - 18}, 7 ${a - 10}, 10 ${a - 7} C 12 ${a - 10}, 15 ${a - 11}, 18 ${a - 10} Z" fill="${e.bc || "#f0c040"}" ${SW(1.8)}/>`
              : `<path d="M17 ${a - 16} L8 ${a - 12} L17 ${a - 9} Z" fill="${e.bc || "#f0a030"}" ${SW(1.8)}/>`,
        c = e.crest
          ? `<path d="M24 ${a - 25} C 22 ${a - 34}, 30 ${a - 36}, 32 ${a - 32} C 30 ${a - 30}, 29 ${a - 27}, 29 ${a - 24} Z" fill="${e.crest}" ${SW(1.8)}/><path d="M28 ${a - 25} C 30 ${a - 32}, 36 ${a - 32}, 37 ${a - 28} C 34 ${a - 27}, 33 ${a - 25}, 32 ${a - 22} Z" fill="${e.crest}" ${SW(1.8)}/>`
          : "",
        d = e.halo
          ? `<ellipse cx="25" cy="${a - 28}" rx="8" ry="2.6" fill="none" stroke="${O}" stroke-width="3.6"/><ellipse cx="25" cy="${a - 28}" rx="8" ry="2.6" fill="none" stroke="#ffe680" stroke-width="2"/>`
          : "";
      return svg64(
        `<ellipse cx="34" cy="60" rx="18" ry="3" fill="#000" opacity=".25"/>${i}${o}<ellipse cx="34" cy="${a}" rx="15" ry="13.5" fill="url(#bd)" ${SW(2.2)}/><ellipse cx="30" cy="${a + 4}" rx="9" ry="8" fill="${l}" opacity=".9"/>\n    <path d="M34 ${a - 6} C 48 ${a - 8}, 52 ${a + 4}, 46 ${a + 10} C 40 ${a + 10}, 34 ${a + 4}, 34 ${a - 6} Z" fill="url(#wg)" ${SW(2)}/><path d="M38 ${a} C 42 ${a + 1}, 45 ${a + 4}, 45 ${a + 7} M37 ${a + 3} C 40 ${a + 4}, 42 ${a + 6}, 42 ${a + 8}" stroke="${sh(r, -0.35)}" stroke-width="1.1" fill="none"/>\n    ${SCAL(38, a + 2, 3, 3, sh(r, -0.45), 2, 3)}${FUR(
          [
            [26, a + 2, 60, 2],
            [30, a + 6, 70, 2],
            [27, a + 8, 80, 2],
            [33, a + 9, 70, 2],
            [24, a + 5, 70, 1.8],
          ],
          sh(l, -0.3),
          0.5,
        )}${AO(27, a - 3, 8, 3.5)}\n    <path d="M30 ${a - 21} L35 ${a - 22} L32.6 ${a - 18.6} L36.4 ${a - 17.6} L32 ${a - 15.4} Z" fill="url(#bd)" ${SW(1.4)}/>${c}${HL(28, a - 7, 7, 3, -20, 0.3)}<circle cx="25" cy="${a - 13}" r="10.5" fill="url(#bd)" ${SW(2.2)}/>${HL(21, a - 19, 5, 2.6)}${e.mask ? `<path d="M18 ${a - 16} C 22 ${a - 19}, 30 ${a - 18}, 33 ${a - 14} C 28 ${a - 12}, 22 ${a - 11}, 18 ${a - 13} Z" fill="${e.mask}"/>` : ""}${s}${eyes([[23, a - 15]], 3)}${blush([[27, a - 9]])}${d}`,
        rg("bd", t) +
          rg("wg", r) +
          '<linearGradient id="fl" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff4a1a"/><stop offset=".6" stop-color="#ff9a2a"/><stop offset="1" stop-color="#ffe36a"/></linearGradient>',
      );
    },
    dragon: (e) => {
      const t = e.c,
        l = e.b || "#f0d890",
        r = e.w || sh(t, -0.25),
        i = e.ice ? '<path d="M10 14 L13 8 L15 14 M48 50 L52 46 L53 52" stroke="#e8f8ff" stroke-width="1.6" fill="none"/>' : "";
      return svg64(
        `<ellipse cx="32" cy="59" rx="20" ry="3.4" fill="#000" opacity=".25"/>\n    <path d="M44 50 C 58 52, 62 42, 56 36 C 60 44, 52 46, 46 44 Z" fill="url(#bd)" ${SW(2)}/><path d="M56 36 L62 33 L59 40 Z" fill="${e.sp || sh(t, -0.35)}" ${SW(1.4)}/>\n    <path d="M38 30 C 46 16, 58 14, 62 20 C 58 22, 56 26, 56 30 C 52 28, 48 30, 46 34 Z" fill="url(#wg)" ${SW(2)}/><path d="M45 30 L56 20 M48 32 L58 25" stroke="${sh(r, -0.4)}" stroke-width="1.1"/>\n    <path d="M24 32 C 16 18, 4 16, 1 22 C 5 24, 6 28, 6 32 C 10 30, 14 32, 16 36 Z" fill="url(#wg)" ${SW(2)}/>\n    <ellipse cx="32" cy="45" rx="14" ry="12.5" fill="url(#bd)" ${SW(2.2)}/><ellipse cx="30" cy="48" rx="8" ry="8" fill="${l}" ${SW(1.4)}/><path d="M23 45 L37 45 M23.5 49 L36.5 49 M25 53 L35 53" stroke="${sh(l, -0.3)}" stroke-width="1.1"/>\n    ${SCAL(37, 38, 3, 3, sh(t, -0.45), 3, 3)}${SCAL(18, 40, 1, 3, sh(t, -0.45), 2, 3)}<path d="M45 37 L48 34 L48 39 L51 37 L50 42 Z" fill="${e.sp || sh(t, -0.35)}" ${SW(1.3)}/>\n    <rect x="21" y="53" width="7" height="6" rx="3" fill="${sh(t, -0.2)}" ${SW(1.8)}/><rect x="34" y="53" width="7" height="6" rx="3" fill="${sh(t, -0.2)}" ${SW(1.8)}/><path d="M21.6 58.6 l.8 1.6 l.8 -1.6 M24 58.6 l.8 1.6 l.8 -1.6 M34.6 58.6 l.8 1.6 l.8 -1.6 M37 58.6 l.8 1.6 l.8 -1.6" fill="#f4ecd8" stroke="${O}" stroke-width=".5"/>${AO(31, 36, 10, 3.6)}\n    <path d="M22 16 C 18 8, 14 6, 11 7 C 14 10, 16 14, 17 19 Z M36 14 C 38 6, 42 3, 46 4 C 43 7, 41 11, 41 17 Z" fill="${e.horn || "#f0e0b0"}" ${SW(1.6)}/>\n    <ellipse cx="30" cy="25" rx="14" ry="12.5" fill="url(#bd)" ${SW(2.2)}/><ellipse cx="21" cy="31" rx="8.5" ry="6" fill="url(#bd)" ${SW(2)}/><circle cx="16.5" cy="29.5" r="1.1" fill="${O}"/><circle cx="20" cy="28.5" r="1.1" fill="${O}"/>\n    ${HL(24, 17, 6.5, 3.2)}${HL(27, 38, 5, 2.4, -20, 0.3)}<path d="M27 13 L29 8 L32 12.5 L35 8.5 L36 13.5" fill="${e.sp || sh(t, -0.35)}" ${SW(1.4)}/>\n    ${eyes(
          [
            [25, 22],
            [35, 22],
          ],
          3.2,
          e.eyeGlow ? { glow: e.eyeGlow } : {},
        )}${blush([
          [18, 26],
          [39, 27],
        ])}${e.fire ? `<path d="M12 33 C 6 32, 3 35, 1 33 C 3 38, 8 38, 12 36 Z" fill="#ff8a2a" ${SW(1.2)}/>` : ""}${i}`,
        rg("bd", t) + rg("wg", r),
      );
    },
    serpent: (e) => {
      const t = e.c,
        l = e.b || sh(t, 0.45),
        head = (t, r, i = 1) =>
          `<g transform="translate(${t} ${r}) scale(${i})"><ellipse cx="0" cy="0" rx="10" ry="8" fill="url(#bd)" ${SW(2.2 / i)}/><ellipse cx="-3" cy="3" rx="6" ry="3.5" fill="${l}" opacity=".8"/>${eyes(
            [
              [-4, -2],
              [4, -2],
            ],
            2.6,
          )}<path d="M-1 7 L-1 11 L-3 13 M-1 11 L1 13" stroke="#e8304a" stroke-width="1.4" fill="none" stroke-linecap="round"/>${(e.hood, "")}</g>`,
        neck = (e, l, r, i) =>
          `<path d="M${e} ${l} C ${e} ${(l + i) / 2}, ${r} ${(l + i) / 2 + 6}, ${r} ${i}" stroke="${O}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${e} ${l} C ${e} ${(l + i) / 2}, ${r} ${(l + i) / 2 + 6}, ${r} ${i}" stroke="${t}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
        r =
          3 === e.heads
            ? neck(32, 46, 14, 22) +
              neck(32, 46, 50, 22) +
              neck(32, 46, 32, 16) +
              head(14, 20, 0.8) +
              head(50, 20, 0.8) +
              head(32, 14, 0.95)
            : neck(32, 46, 30, 22) + head(30, 20, 1.05);
      return svg64(
        `<ellipse cx="32" cy="59" rx="22" ry="3.4" fill="#000" opacity=".25"/>\n    <ellipse cx="32" cy="52" rx="21" ry="7" fill="url(#bd)" ${SW(2.2)}/><path d="M14 52 C 22 56, 42 56, 50 52" stroke="${l}" stroke-width="2" fill="none"/>\n    ${SCAL(16, 50, 7, 4, sh(t, -0.45), 1)}<ellipse cx="33" cy="45" rx="15" ry="6" fill="url(#bd)" ${SW(2.2)}/>${SCAL(22, 43, 5, 4, sh(t, -0.45), 1)}${e.pattern ? `<path d="M20 51 L24 49 L28 51 L32 49 L36 51 L40 49 L44 51" stroke="${e.pattern}" stroke-width="1.6" fill="none"/>` : ""}${r}`,
        rg("bd", t),
      );
    },
    golem: (e) => {
      const t = e.c,
        l = e.crack || sh(t, -0.45),
        r = e.eye || "#7af0ff",
        i = "robot" === e.kind,
        a = i
          ? [
              [20, 32],
              [44, 32],
              [20, 48],
              [44, 48],
            ]
              .map(([e, l]) => `<circle cx="${e}" cy="${l}" r="1.4" fill="${sh(t, 0.45)}" ${SW(0.8)}/>`)
              .join("")
          : "",
        o = i
          ? `<rect x="26" y="36" width="12" height="8" rx="2" fill="${sh(t, -0.4)}" ${SW(1.2)}/><path d="M28 40 L36 40" stroke="${r}" stroke-width="1.6"/>`
          : `<path d="M22 34 L27 39 L25 44 M40 30 L37 36 L41 41 M30 48 L33 52" stroke="${l}" stroke-width="${"lava" === e.kind ? 2.2 : 1.4}" fill="none" stroke-linecap="round"/>`,
        s = i
          ? `<path d="M32 9 L32 3" stroke="${O}" stroke-width="2.4"/><circle cx="32" cy="3" r="2.4" fill="#ff5a4a" ${SW(1.2)}/>`
          : "lava" === e.kind
            ? `<path d="M24 10 C 26 4, 30 6, 31 2 C 34 6, 38 5, 40 10" fill="#ff8a2a" ${SW(1.4)}/>`
            : `<path d="M22 12 L26 8 L31 10" stroke="${sh(t, 0.45)}" stroke-width="1.4" fill="none"/>`,
        c = e.leaf ? `<path d="M38 9 C 40 3, 46 3, 47 5 C 45 9, 41 10, 38 9 Z" fill="#5ab84a" ${SW(1.2)}/>` : "";
      return svg64(
        `<ellipse cx="32" cy="59" rx="20" ry="3.4" fill="#000" opacity=".25"/>\n    <rect x="20" y="50" width="9" height="8" rx="2.5" fill="${sh(t, -0.25)}" ${SW(2)}/><rect x="35" y="50" width="9" height="8" rx="2.5" fill="${sh(t, -0.25)}" ${SW(2)}/>\n    <rect x="6" y="30" width="10" height="17" rx="4" fill="url(#bd)" ${SW(2)}/><rect x="48" y="30" width="10" height="17" rx="4" fill="url(#bd)" ${SW(2)}/>\n    <path d="M15 28 L49 28 L47 53 L17 53 Z" fill="url(#bd)" ${SW(2.2)}/>${o}${a}\n    ${
          i
            ? `<path d="M17 38 L47 38 M24 28 L24 53 M40 28 L40 53" stroke="${sh(t, -0.4)}" stroke-width=".8" opacity=".7"/><path d="M20 49 L26 49 M20 51 L26 51 M38 49 L44 49 M38 51 L44 51" stroke="${sh(t, -0.5)}" stroke-width=".8"/>`
            : [
                [20, 33, 1.2],
                [44, 36, 1],
                [36, 48, 1.4],
                [23, 46, 1],
                [42, 45, 0.8],
                [30, 31, 0.8],
                [9, 36, 1],
                [53, 40, 1.1],
              ]
                .map(([e, l, r]) => `<circle cx="${e}" cy="${l}" r="${r}" fill="${sh(t, (e + l) % 2 ? -0.3 : 0.3)}" opacity=".7"/>`)
                .join("")
        }${e.leaf ? '<path d="M15 30 C 18 27, 24 27, 26 29 C 22 30, 19 32, 15 33 Z M44 50 C 46 47, 50 47, 52 49 C 49 50, 47 51, 44 52 Z" fill="#5a9a3a" opacity=".85"/>' : ""}${AO(32, 31, 14, 3)}\n    <rect x="17" y="8" width="30" height="22" rx="${i ? 5 : 8}" fill="url(#bd)" ${SW(2.2)}/>${
          i
            ? ""
            : [
                [22, 13, 0.9],
                [42, 15, 1.1],
                [39, 26, 0.8],
                [20, 25, 0.9],
              ]
                .map(([e, l, r]) => `<circle cx="${e}" cy="${l}" r="${r}" fill="${sh(t, -0.3)}" opacity=".7"/>`)
                .join("")
        }${HL(26, 12.5, 7, 2.2, -8)}${HL(24, 33, 6, 2.2, -10, 0.3)}${s}${c}\n    ${eyes(
          [
            [26, 19],
            [38, 19],
          ],
          3,
          { glow: r },
        )}${"lava" === e.kind ? '<path d="M25 25 Q 32 28, 39 25" stroke="#ffb02a" stroke-width="1.6" fill="none"/>' : `<path d="M28 25 L36 25" stroke="${O}" stroke-width="1.4"/>`}\n    ${"lava" === e.kind ? '<g opacity=".5"><path d="M22 34 L27 39 L25 44 M40 30 L37 36 L41 41" stroke="#ffe36a" stroke-width="1" fill="none"/></g>' : ""}`,
        rg("bd", t, 0.3, -0.4),
      );
    },
    imp: (e) => {
      const t = e.c,
        l = e.robe || sh(t, -0.2),
        r =
          "angel" === e.wings
            ? `<path d="M22 34 C 10 26, 2 30, 3 38 C 8 36, 12 40, 14 44 C 16 40, 20 40, 22 40 Z M42 34 C 54 26, 62 30, 61 38 C 56 36, 52 40, 50 44 C 48 40, 44 40, 42 40 Z" fill="#fff" ${SW(2)}/><path d="M8 34 C 12 34, 16 37, 18 40 M56 34 C 52 34, 48 37, 46 40" stroke="#c8d8e8" stroke-width="1.2" fill="none"/>`
            : "bat" === e.wings
              ? `<path d="M22 34 C 12 24, 2 26, 1 34 C 5 33, 7 37, 7 41 C 10 38, 13 39, 15 43 C 17 39, 20 39, 22 40 Z M42 34 C 52 24, 62 26, 63 34 C 59 33, 57 37, 57 41 C 54 38, 51 39, 49 43 C 47 39, 44 39, 42 40 Z" fill="${e.wc || "#5a1a2a"}" ${SW(2)}/>`
              : "",
        i = e.horns
          ? `<path d="M22 14 C 18 6, 14 5, 12 7 C 15 9, 17 13, 18 18 Z M42 14 C 46 6, 50 5, 52 7 C 49 9, 47 13, 46 18 Z" fill="${e.horns}" ${SW(1.6)}/>`
          : "",
        a = e.halo
          ? `<ellipse cx="32" cy="6" rx="10" ry="3" fill="none" stroke="${O}" stroke-width="4"/><ellipse cx="32" cy="6" rx="10" ry="3" fill="none" stroke="#ffe680" stroke-width="2.2"/>`
          : "",
        o = e.hood
          ? `<path d="M15 26 C 14 10, 24 4, 32 4 C 40 4, 50 10, 49 26 C 46 22, 40 20, 32 20 C 24 20, 18 22, 15 26 Z" fill="${e.hood}" ${SW(2)}/>`
          : "",
        s = e.hair
          ? `<path d="M18 18 C 18 8, 26 6, 32 6 C 38 6, 46 8, 46 18 C 42 14, 36 13, 32 15 C 28 13, 22 14, 18 18 Z" fill="${e.hair}" ${SW(1.8)}/>`
          : "",
        c = e.tentacles
          ? `<path d="M20 22 C 14 22, 12 28, 14 32 M24 14 C 18 10, 14 14, 15 18 M44 22 C 50 22, 52 28, 50 32 M40 14 C 46 10, 50 14, 49 18" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 22 C 14 22, 12 28, 14 32 M24 14 C 18 10, 14 14, 15 18 M44 22 C 50 22, 52 28, 50 32 M40 14 C 46 10, 50 14, 49 18" stroke="${sh(t, -0.15)}" stroke-width="3" fill="none" stroke-linecap="round"/>`
          : "",
        d = e.tail
          ? `<path d="M40 50 C 50 54, 56 48, 54 42" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 50 C 50 54, 56 48, 54 42" stroke="${t}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M54 42 L51 38 L58 39 Z" fill="${t}" ${SW(1.4)}/>`
          : "";
      return svg64(
        `<ellipse cx="32" cy="59" rx="16" ry="3.2" fill="#000" opacity=".25"/>${r}${d}\n    <path d="M20 56 C 20 42, 24 36, 32 36 C 40 36, 44 42, 44 56 Z" fill="url(#rb)" ${SW(2.2)}/>${e.belt ? `<path d="M21 47 L43 47" stroke="${e.belt}" stroke-width="2.6"/>` : ""}\n    <ellipse cx="20" cy="46" rx="3.6" ry="4.4" fill="url(#bd)" ${SW(1.8)}/><ellipse cx="44" cy="46" rx="3.6" ry="4.4" fill="url(#bd)" ${SW(1.8)}/>\n    <path d="M27 40 C 26 46, 25 50, 24 56 M37 40 C 38 46, 39 50, 40 56 M32 44 L32 56" stroke="${sh(l, -0.45)}" stroke-width=".9" fill="none" opacity=".6"/>${AO(32, 37, 9, 3)}\n    ${c}${i}<circle cx="32" cy="23" r="14" fill="url(#bd)" ${SW(2.2)}/>${HL(26, 15, 6, 3)}${HL(27, 42, 4, 2, -20, 0.3)}${o}${s}${eyes(
          [
            [26.5, 24],
            [37.5, 24],
          ],
          3.2,
          e.eyeGlow ? { glow: e.eyeGlow } : {},
        )}${blush([
          [23, 29],
          [41, 29],
        ])}\n    <path d="M29 31 Q 32 ${e.grin ? 34.5 : 33}, 35 31" stroke="${O}" stroke-width="1.4" fill="${e.grin ? "#fff" : "none"}"/>${a}${e.gem ? `<path d="M32 12 L34.5 15 L32 18 L29.5 15 Z" fill="${e.gem}" ${SW(1.2)}/>` : ""}`,
        rg("bd", t) + lg("rb", l),
      );
    },
    orb: (e) => {
      const t = e.c,
        l = e.g || t;
      let r = "";
      const face = (t = 32, l) =>
        `${eyes(
          [
            [26, t],
            [38, t],
          ],
          3.2,
          l ? { glow: l } : {},
        )}${
          e.noBlush
            ? ""
            : blush([
                [22, t + 5],
                [42, t + 5],
              ])
        }<path d="M29.5 ${t + 6} Q 32 ${t + 8}, 34.5 ${t + 6}" stroke="${O}" stroke-width="1.4" fill="none"/>`;
      switch (e.kind) {
        case "star":
          r = `<path d="M32 6 L38.5 22 L56 23 L42.5 34 L47 51 L32 41.5 L17 51 L21.5 34 L8 23 L25.5 22 Z" fill="url(#bd)" ${SW(2.2)}/>${face(30)}`;
          break;
        case "sun":
          r = `<g stroke="${O}" stroke-width="2" fill="#ffb02a">${Array.from({ length: 10 }, (e, t) => {
            const l = (t / 10) * Math.PI * 2,
              r = 32 + 17 * Math.cos(l),
              i = 31 + 17 * Math.sin(l),
              a = 32 + 25 * Math.cos(l + 0.16),
              o = 31 + 25 * Math.sin(l + 0.16),
              s = 32 + 17 * Math.cos(l + 0.32),
              c = 31 + 17 * Math.sin(l + 0.32);
            return `<path d="M${r.toFixed(1)} ${i.toFixed(1)} L${a.toFixed(1)} ${o.toFixed(1)} L${s.toFixed(1)} ${c.toFixed(1)} Z"/>`;
          }).join("")}</g><circle cx="32" cy="31" r="17" fill="url(#bd)" ${SW(2.2)}/>${face(30)}`;
          break;
        case "swirl":
          r = `<circle cx="32" cy="31" r="18" fill="url(#bd)" ${SW(2.2)}/><path d="M32 31 C 32 27, 38 27, 38 32 C 38 38, 28 38, 27 31 C 26 23, 40 21, 43 30 C 46 40, 34 47, 25 43" stroke="${sh(t, 0.55)}" stroke-width="2.4" fill="none" opacity=".75"/>${eyes(
            [
              [25, 27],
              [39, 27],
            ],
            2.8,
          )}`;
          break;
        case "eye":
          r = `<path d="M6 31 C 16 14, 48 14, 58 31 C 48 48, 16 48, 6 31 Z" fill="#f4f0e8" ${SW(2.2)}/><circle cx="32" cy="31" r="11" fill="url(#bd)" ${SW(1.8)}/><circle cx="32" cy="31" r="5" fill="${O}"/><circle cx="28.5" cy="27.5" r="2.6" fill="#fff"/><path d="M14 20 L10 14 M24 15 L22 9 M40 15 L42 9 M50 20 L54 14" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/>`;
          break;
        case "smoke":
          r = `<g fill="url(#bd)" ${SW(2.2)}><circle cx="20" cy="34" r="10"/><circle cx="44" cy="34" r="10"/><circle cx="32" cy="24" r="13"/><circle cx="32" cy="38" r="12"/></g><g fill="url(#bd)"><circle cx="20" cy="34" r="8.6"/><circle cx="44" cy="34" r="8.6"/><circle cx="32" cy="24" r="11.6"/><circle cx="32" cy="38" r="10.6"/></g>${face(30)}`;
          break;
        case "storm":
          r = `<g fill="url(#bd)" ${SW(2.2)}><circle cx="20" cy="28" r="9"/><circle cx="44" cy="28" r="9"/><circle cx="32" cy="21" r="12"/><rect x="14" y="26" width="36" height="12" rx="6"/></g><g fill="url(#bd)"><circle cx="20" cy="28" r="7.6"/><circle cx="44" cy="28" r="7.6"/><circle cx="32" cy="21" r="10.6"/><rect x="15.4" y="27.4" width="33.2" height="9.2" rx="4.6"/></g><path d="M30 38 L25 48 L31 48 L27 58 L39 44 L33 44 L37 38 Z" fill="#ffe36a" ${SW(1.8)}/>${eyes(
            [
              [26, 28],
              [38, 28],
            ],
            2.8,
          )}`;
          break;
        case "fairy":
          r = `<path d="M30 30 C 18 16, 6 20, 10 30 C 14 34, 22 34, 30 32 Z M34 30 C 46 16, 58 20, 54 30 C 50 34, 42 34, 34 32 Z" fill="#c8f0ff" opacity=".85" ${SW(1.6)}/><path d="M28 50 C 28 40, 30 36, 32 36 C 34 36, 36 40, 36 50 Z" fill="#5ab84a" ${SW(1.8)}/><circle cx="32" cy="27" r="10" fill="url(#bd)" ${SW(2)}/><path d="M23 24 C 24 16, 40 16, 41 24 C 37 21, 27 21, 23 24 Z" fill="#ffd84a" ${SW(1.4)}/>${eyes(
            [
              [28.5, 28],
              [35.5, 28],
            ],
            2.4,
          )}<circle cx="47" cy="44" r="5" fill="#f0c040" ${SW(1.4)}/><path d="M47 40 L47 48 M43 44 L51 44" stroke="${O}" stroke-width="1"/><path d="M47 40.5 L48.5 44 L47 44 Z" fill="#e8304a"/>`;
          break;
        case "core":
          r = `<circle cx="32" cy="31" r="18" fill="url(#bd)" ${SW(2.2)}/><path d="M18 26 C 24 30, 26 24, 32 28 C 38 32, 40 24, 46 28 M20 38 C 26 34, 30 40, 36 36 C 40 34, 42 38, 45 36" stroke="${l}" stroke-width="1.8" fill="none" opacity=".9"/>${eyes(
            [
              [26, 30],
              [38, 30],
            ],
            3,
            { glow: l },
          )}`;
          break;
        case "pumpkin":
          r = `<path d="M31 12 C 30 8, 33 5, 36 6" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M31 12 C 30 8, 33 5, 36 6" stroke="#4a8a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/><g fill="url(#bd)" ${SW(2.2)}><ellipse cx="22" cy="33" rx="12" ry="18"/><ellipse cx="42" cy="33" rx="12" ry="18"/><ellipse cx="32" cy="33" rx="12" ry="19"/></g><path d="M23 27 L27 22 L30 28 Z M34 28 L37 22 L41 27 Z" fill="#ffe36a" ${SW(1.2)}/><path d="M22 37 C 26 44, 38 44, 42 37 L38 38 L36 41 L33 38 L30 41 L27 38 Z" fill="#ffe36a" ${SW(1.2)}/>`;
          break;
        case "snowman":
          r = `<circle cx="32" cy="45" r="14" fill="url(#bd)" ${SW(2.2)}/><circle cx="32" cy="22" r="11" fill="url(#bd)" ${SW(2.2)}/><path d="M20 30 C 26 34, 38 34, 44 30 L45 34 C 38 37, 26 37, 19 34 Z" fill="#e8304a" ${SW(1.6)}/><path d="M38 33 L41 42 L45 41 L42 33" fill="#e8304a" ${SW(1.4)}/><path d="M22 12 L42 12 L40 2 L24 2 Z" fill="#2a2a34" ${SW(1.8)}/><rect x="18" y="11" width="28" height="3.4" rx="1.4" fill="#2a2a34" ${SW(1.6)}/>${eyes(
            [
              [28, 20],
              [36, 20],
            ],
            2.2,
          )}<path d="M32 23 L39 25 L32 26 Z" fill="#ff8a2a" ${SW(1)}/><circle cx="32" cy="42" r="1.6" fill="${O}"/><circle cx="32" cy="49" r="1.6" fill="${O}"/>`;
          break;
        case "ghost":
          r = `<path d="M14 56 L14 30 C 14 16, 22 8, 32 8 C 42 8, 50 16, 50 30 L50 56 L45 51 L40 56 L35 51 L30 56 L25 51 L20 56 Z" fill="url(#bd)" ${SW(2.2)}/>${eyes(
            [
              [26, 28],
              [38, 28],
            ],
            3.6,
          )}${blush([
            [22, 34],
            [42, 34],
          ])}<ellipse cx="32" cy="37" rx="3" ry="3.6" fill="${O}"/>`;
          break;
        case "void":
          r = `<circle cx="32" cy="31" r="18" fill="url(#bd)" ${SW(2.2)}/><circle cx="32" cy="31" r="18" fill="none" stroke="${l}" stroke-width="1.4" opacity=".8"/><path d="M22 20 l1 2.4 l2.4 1 l-2.4 1 l-1 2.4 l-1 -2.4 l-2.4 -1 l2.4 -1 Z M42 40 l.8 2 l2 .8 l-2 .8 l-.8 2 l-.8 -2 l-2 -.8 l2 -.8 Z" fill="#fff" opacity=".85"/>${eyes(
            [
              [26, 31],
              [38, 31],
            ],
            3,
            { glow: l },
          )}`;
          break;
        case "crystal":
          r = `<path d="M32 4 L46 20 L40 52 L24 52 L18 20 Z" fill="url(#bd)" ${SW(2.2)}/><path d="M18 20 L46 20 M32 4 L28 20 L32 52 L36 20 Z" stroke="${sh(t, 0.5)}" stroke-width="1.2" fill="none" opacity=".8"/>${eyes(
            [
              [27, 30],
              [37, 30],
            ],
            2.8,
          )}`;
          break;
        default:
          r = `<circle cx="32" cy="31" r="18" fill="url(#bd)" ${SW(2.2)}/>${face(30)}`;
      }
      const i = e.noGlow ? "" : '<circle cx="32" cy="31" r="30" fill="url(#gw)"/>',
        a = e.wisp
          ? `<path d="M26 47 C 24 54, 30 56, 32 62 C 34 56, 40 54, 38 47 Z" fill="url(#bd)" ${SW(1.8)}/>`
          : '<ellipse cx="32" cy="60" rx="12" ry="2.6" fill="#000" opacity=".22"/>';
      return (
        ["eye", "fairy", "snowman", "pumpkin"].includes(e.kind) || (r += HL(25, 21, 6.5, 3.6, -30, 0.45)),
        "pumpkin" === e.kind && (r += HL(20, 22, 4, 7, 20, 0.35)),
        svg64(`${i}${a}${r}`, rg("bd", t, 0.45, -0.4) + glowG("gw", l))
      );
    },
    bug: (e) => {
      const t = e.c;
      e.b || sh(t, 0.3);
      if ("beetle" === e.kind)
        return svg64(
          `<ellipse cx="32" cy="59" rx="20" ry="3.2" fill="#000" opacity=".25"/>\n    <path d="M18 30 L8 24 M18 40 L6 42 M20 48 L10 56 M46 30 L56 24 M46 40 L58 42 M44 48 L54 56" stroke="${O}" stroke-width="3" stroke-linecap="round"/>\n    <path d="M26 12 C 22 6, 18 4, 15 5 M38 12 C 42 6, 46 4, 49 5" stroke="${O}" stroke-width="2" fill="none" stroke-linecap="round"/>\n    <ellipse cx="32" cy="40" rx="16" ry="17" fill="url(#bd)" ${SW(2.2)}/><path d="M32 24 L32 57" stroke="${O}" stroke-width="1.6"/>${HL(25, 32, 4, 8, 15, 0.38)}<path d="M24 30 C 22 36, 22 44, 24 50" stroke="${sh(t, 0.55)}" stroke-width="2" fill="none" opacity=".8"/>\n    ${e.crown ? `<path d="M24 8 L26 2 L29 6 L32 1 L35 6 L38 2 L40 8 Z" fill="#ffd84a" ${SW(1.4)}/>` : ""}<ellipse cx="32" cy="18" rx="10" ry="8" fill="url(#hd)" ${SW(2.2)}/>${eyes(
            [
              [28, 17],
              [36, 17],
            ],
            2.6,
          )}${blush([
            [25, 21],
            [39, 21],
          ])}`,
          rg("bd", t) + rg("hd", sh(t, -0.2)),
        );
      if ("scorpion" === e.kind)
        return svg64(
          `<ellipse cx="32" cy="59" rx="22" ry="3.2" fill="#000" opacity=".25"/>\n    <path d="M40 46 C 54 46, 58 32, 52 22 C 48 16, 42 18, 44 24" stroke="${O}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M40 46 C 54 46, 58 32, 52 22 C 48 16, 42 18, 44 24" stroke="${t}" stroke-width="5.4" fill="none" stroke-linecap="round" stroke-dasharray="5 1.2"/>\n    <path d="M44 24 L40 20 L46 19 Z" fill="${e.st || "#e8304a"}" ${SW(1.4)}/>\n    <path d="M22 46 L14 54 M28 50 L24 58 M36 50 L38 58 M42 48 L48 56" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>\n    <path d="M20 40 C 12 38, 8 32, 10 28 M16 40 C 10 44, 6 44, 4 40" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 28 C 4 26, 4 20, 8 19 C 8 22, 10 24, 13 24 Z M4 40 C 0 36, 2 32, 5 33 C 5 35, 7 37, 9 37 Z" fill="url(#bd)" ${SW(1.6)}/>\n    <ellipse cx="32" cy="44" rx="13" ry="9" fill="url(#bd)" ${SW(2.2)}/><path d="M26 38 L26 50 M32 36 L32 52 M38 38 L38 50" stroke="${sh(t, -0.4)}" stroke-width="1.1"/>\n    <ellipse cx="21" cy="40" rx="8" ry="7" fill="url(#bd)" ${SW(2)}/>${eyes(
            [
              [18, 38],
              [24, 38],
            ],
            2.4,
          )}`,
          rg("bd", t),
        );
      const r = [
        [-1, 30, 20],
        [-1, 36, 34],
        [-1, 42, 46],
        [-1, 46, 56],
      ]
        .flatMap(([e, t, l], r) => [
          `M24 ${t} C ${14 - 2 * r} ${t - 8}, ${6 - r} ${l - 10}, ${4 + 2 * r} ${l}`,
          `M40 ${t} C ${50 + 2 * r} ${t - 8}, ${58 + r} ${l - 10}, ${60 - 2 * r} ${l}`,
        ])
        .join(" ");
      return svg64(
        `<ellipse cx="32" cy="59" rx="22" ry="3.2" fill="#000" opacity=".25"/>\n    <path d="${r}" stroke="${O}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="${r}" stroke="${e.lc || sh(t, -0.1)}" stroke-width="2.2" fill="none" stroke-linecap="round"/>\n    <ellipse cx="32" cy="44" rx="15" ry="13" fill="url(#bd)" ${SW(2.2)}/>${SCAL(22, 47, 4, 5, sh(t, -0.45), 2, 4, 0.35)}${FUR(
          [
            [18, 40, 200, 2],
            [17, 46, 180, 2],
            [46, 40, -20, 2],
            [47, 46, 0, 2],
          ],
          sh(t, -0.5),
          0.6,
        )}${HL(26, 37, 5, 2.6)}${AO(32, 33, 9, 2.6)}${e.mark ? `<path d="M28 40 L36 40 L32 47 Z M30 49 L34 49 L32 53 Z" fill="${e.mark}"/>` : ""}\n    <ellipse cx="32" cy="26" rx="11" ry="9.5" fill="url(#hd)" ${SW(2.2)}/>${eyes(
          [
            [27.5, 25],
            [36.5, 25],
          ],
          2.8,
          e.eyeGlow ? { glow: e.eyeGlow } : {},
        )}<circle cx="30" cy="19.5" r="1.2" fill="${e.eyeGlow || O}"/><circle cx="34" cy="19.5" r="1.2" fill="${e.eyeGlow || O}"/>\n    <path d="M29 33 L28 36 M35 33 L36 36" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/>${blush(
          [
            [24, 29],
            [40, 29],
          ],
        )}`,
        rg("bd", t) + rg("hd", sh(t, 0.1)),
      );
    },
    squid: (e) =>
      svg64(
        `<ellipse cx="32" cy="60" rx="18" ry="3" fill="#000" opacity=".22"/>\n  <path d="M20 40 C 14 48, 10 52, 8 58 M26 42 C 24 50, 22 54, 22 60 M32 42 L32 60 M38 42 C 40 50, 42 54, 42 60 M44 40 C 50 48, 54 52, 56 58" stroke="${O}" stroke-width="6.4" fill="none" stroke-linecap="round"/>\n  <path d="M20 40 C 14 48, 10 52, 8 58 M26 42 C 24 50, 22 54, 22 60 M32 42 L32 60 M38 42 C 40 50, 42 54, 42 60 M44 40 C 50 48, 54 52, 56 58" stroke="${sh(e.c, -0.1)}" stroke-width="4" fill="none" stroke-linecap="round"/>\n  <path d="M14 36 C 12 18, 22 4, 32 4 C 42 4, 52 18, 50 36 C 46 42, 18 42, 14 36 Z" fill="url(#bd)" ${SW(2.2)}/><g fill="${sh(e.c, 0.5)}" opacity=".8"><circle cx="13" cy="51" r=".9"/><circle cx="11" cy="54" r=".9"/><circle cx="23.4" cy="51" r=".9"/><circle cx="22.6" cy="55" r=".9"/><circle cx="32" cy="50" r=".9"/><circle cx="32" cy="54" r=".9"/><circle cx="40.6" cy="51" r=".9"/><circle cx="41.4" cy="55" r=".9"/><circle cx="51" cy="51" r=".9"/><circle cx="53" cy="54" r=".9"/></g>${HL(23, 13, 6, 3.4, -30, 0.45)}<circle cx="24" cy="16" r="2.2" fill="${sh(e.c, 0.45)}"/><circle cx="34" cy="10" r="1.4" fill="${sh(e.c, 0.45)}"/><circle cx="44" cy="22" r="1.8" fill="${sh(e.c, -0.25)}"/><circle cx="40" cy="14" r="1.6" fill="${sh(e.c, 0.45)}"/>\n  ${eyes(
          [
            [25, 28],
            [39, 28],
          ],
          3.6,
        )}${blush([
          [20, 34],
          [44, 34],
        ])}`,
        rg("bd", e.c),
      ),
    fish: (e) =>
      svg64(
        `<ellipse cx="32" cy="60" rx="18" ry="3" fill="#000" opacity=".22"/>\n  <path d="M44 32 L60 20 L58 32 L60 44 Z" fill="url(#bd)" ${SW(2.2)}/><path d="M28 18 C 32 8, 40 10, 42 18 Z" fill="${sh(e.c, -0.2)}" ${SW(2)}/>\n  <ellipse cx="28" cy="32" rx="20" ry="15" fill="url(#bd)" ${SW(2.2)}/>${SCAL(30, 27, 4, 3.6, sh(e.c, -0.4), 4, 3.4)}<path d="M50 26 L58 22 M51 32 L59 32 M50 38 L58 42" stroke="${sh(e.c, -0.45)}" stroke-width=".8" opacity=".6"/>${HL(22, 24, 8, 3, -18)}<path d="M30 22 C 34 28, 34 36, 30 42" stroke="${sh(e.c, -0.35)}" stroke-width="1.4" fill="none"/>${e.stripe ? `<path d="M38 20 C 41 28, 41 36, 38 44" stroke="${e.stripe}" stroke-width="3" fill="none"/>` : ""}\n  ${eyes([[18, 29]], 4)}${blush([[16, 36]])}<path d="M8 34 Q 10 36, 12 34" stroke="${O}" stroke-width="1.4" fill="none"/>${e.bolt ? `<path d="M50 4 L46 12 L50 12 L47 20 L55 10 L51 10 L54 4 Z" fill="#ffe36a" ${SW(1.4)}/>` : ""}`,
        rg("bd", e.c),
      ),
    snail: (e) =>
      svg64(
        `<ellipse cx="32" cy="59" rx="24" ry="3" fill="#000" opacity=".25"/>\n  <path d="M6 56 C 6 48, 12 44, 20 44 L52 46 C 58 48, 60 54, 56 56 Z" fill="url(#bd)" ${SW(2.2)}/><path d="M14 44 C 12 36, 14 28, 16 24 M22 44 C 22 36, 22 30, 24 26" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M14 44 C 12 36, 14 28, 16 24 M22 44 C 22 36, 22 30, 24 26" stroke="${e.c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>\n  <circle cx="16" cy="23" r="3.6" fill="${e.c}" ${SW(1.6)}/><circle cx="24" cy="25" r="3.6" fill="${e.c}" ${SW(1.6)}/><circle cx="16" cy="23" r="1.6" fill="${O}"/><circle cx="24" cy="25" r="1.6" fill="${O}"/>\n  <circle cx="40" cy="34" r="15" fill="url(#sl)" ${SW(2.2)}/>${HL(34, 25, 6, 3, -30, 0.4)}<path d="M40 34 C 40 30, 46 30, 46 35 C 46 41, 36 41, 35 34 C 34 26, 48 24, 51 33 C 54 43, 42 50, 33 46" stroke="${sh(e.s, -0.4)}" stroke-width="2" fill="none"/>\n  ${e.leaf ? `<path d="M40 19 C 40 12, 46 9, 50 10 C 49 16, 45 19, 40 19 Z" fill="#5ab84a" ${SW(1.4)}/><path d="M40 19 L46 13" stroke="#2a6a2a" stroke-width="1"/>` : ""}<path d="M10 50 Q 13 52, 16 50" stroke="${O}" stroke-width="1.4" fill="none"/>${blush([[19, 50]])}`,
        rg("bd", e.c) + rg("sl", e.s),
      ),
    lizard: (e) =>
      svg64(
        `<ellipse cx="32" cy="58" rx="24" ry="3" fill="#000" opacity=".25"/>\n  <path d="M40 44 C 54 46, 62 40, 60 30 C 58 38, 50 40, 42 38 Z" fill="url(#bd)" ${SW(2)}/>\n  <path d="M18 48 L12 56 M26 50 L24 57 M38 48 L40 56 M44 46 L50 54" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M18 48 L12 56 M26 50 L24 57 M38 48 L40 56 M44 46 L50 54" stroke="${sh(e.c, -0.2)}" stroke-width="3" stroke-linecap="round"/>\n  <ellipse cx="30" cy="42" rx="16" ry="9" fill="url(#bd)" ${SW(2.2)}/>${(e.spots || []).map(([t, l, r]) => `<circle cx="${t}" cy="${l}" r="${r}" fill="${e.spotc || "#ffe36a"}" opacity=".9"/>`).join("")}\n  <path d="M22 34 L24 31 L26 34 L28 31 L30 34 L32 31 L34 34 L36 31.4 L38 34.4 L40 32.4 L41 35" fill="${sh(e.c, -0.3)}" stroke="${O}" stroke-width=".6" opacity=".9"/>${SCAL(22, 42, 4, 4, sh(e.c, -0.45), 2, 3, 0.35)}\n  ${e.frill ? `<path d="M10 22 L4 14 L12 16 L12 8 L18 14 L22 6 L24 16 Z" fill="${e.frill}" ${SW(1.6)}/>` : ""}${HL(26, 36, 7, 2.4, -10, 0.3)}<ellipse cx="17" cy="30" rx="12" ry="9.5" fill="url(#bd)" ${SW(2.2)}/>${HL(13, 24, 5, 2.4)}${eyes(
          [
            [13, 28],
            [21, 27],
          ],
          2.8,
        )}${blush([
          [10, 33],
          [24, 32],
        ])}<path d="M8 33 Q 11 35, 14 34" stroke="${O}" stroke-width="1.3" fill="none"/>\n  ${e.flame ? `<path d="M30 33 C 28 26, 34 24, 33 20 C 38 24, 39 28, 36 33 Z M40 34 C 39 29, 43 28, 42 25 C 46 28, 46 31, 44 35 Z" fill="#ff8a2a" ${SW(1.4)}/>` : ""}${e.crown ? `<path d="M10 22 L11 16 L14 19 L17 14 L20 19 L23 16 L24 22 Z" fill="#ffd84a" ${SW(1.4)}/>` : ""}`,
        rg("bd", e.c),
      ),
    dino: (e) =>
      svg64(
        `<ellipse cx="32" cy="59" rx="20" ry="3.2" fill="#000" opacity=".25"/>\n  <path d="M40 46 C 52 48, 60 44, 62 36 C 56 42, 48 42, 42 40 Z" fill="url(#bd)" ${SW(2)}/>\n  <rect x="24" y="48" width="8" height="10" rx="3" fill="${sh(e.c, -0.2)}" ${SW(2)}/><rect x="36" y="48" width="8" height="10" rx="3" fill="${sh(e.c, -0.2)}" ${SW(2)}/>\n  <ellipse cx="34" cy="42" rx="13" ry="11" fill="url(#bd)" ${SW(2.2)}/><ellipse cx="32" cy="45" rx="7" ry="6" fill="${sh(e.c, 0.45)}"/><path d="M40 33 L43 36 M44 36 L46 40 M43 44 L46 47" stroke="${sh(e.c, -0.45)}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>${AO(32, 33, 8, 3)}\n  <path d="M24 40 L19 42 M25 44 L20 46" stroke="${O}" stroke-width="3" stroke-linecap="round"/>\n  <path d="M10 20 C 10 10, 18 6, 28 6 C 38 6, 42 12, 42 20 C 42 28, 36 32, 26 32 L12 32 C 8 32, 8 26, 10 24 Z" fill="url(#bd)" ${SW(2.2)}/>${HL(20, 11, 7, 2.6, -12)}<path d="M10 26 L40 26" stroke="${O}" stroke-width="1.4"/><path d="M14 26 L15 29 L17 26 L19 29 L21 26" fill="#fff" stroke="${O}" stroke-width=".8"/>\n  ${eyes([[30, 15]], 3.4)}<path d="M36 6 L38 2 L40 7 M42 10 L46 7 L45 13" fill="${sh(e.c, -0.35)}" ${SW(1.4)}/>${blush([[34, 21]])}`,
        rg("bd", e.c),
      ),
    hammer: (e) =>
      svg64(
        '<ellipse cx="32" cy="59" rx="16" ry="3" fill="#000" opacity=".25"/>\n  ' +
          (e.anvil
            ? `<path d="M8 22 L56 22 L54 28 L44 30 L42 38 L48 40 L48 46 L16 46 L16 40 L22 38 L20 30 L12 28 Z" fill="url(#bd)" ${SW(2.2)}/><path d="M10 23 L54 23" stroke="${sh(e.c, 0.55)}" stroke-width="1.4"/>${eyes(
                [
                  [26, 32],
                  [38, 32],
                ],
                3,
                { glow: "#ff9a3a" },
              )}<path d="M18 46 L16 54 L48 54 L46 46" fill="${sh(e.c, -0.3)}" ${SW(2)}/><path d="M28 6 L36 6 L36 18 L28 18 Z" fill="#8a5a2a" ${SW(1.8)}/><path d="M20 4 L44 4 L44 10 L20 10 Z" fill="${sh(e.c, 0.2)}" ${SW(1.8)}/>`
            : `<rect x="28" y="30" width="8" height="26" rx="3" fill="#8a5a2a" ${SW(2)}/><rect x="12" y="10" width="40" height="22" rx="4" fill="url(#bd)" ${SW(2.2)}/><path d="M14 14 L50 14" stroke="${sh(e.c, 0.5)}" stroke-width="1.4"/>${eyes(
                [
                  [25, 21],
                  [39, 21],
                ],
                3.2,
              )}${blush([
                [20, 26],
                [44, 26],
              ])}<path d="M29.5 26 Q 32 28, 34.5 26" stroke="${O}" stroke-width="1.4" fill="none"/>`),
        lg("bd", e.c, 0.3, -0.4),
      ),
  },
  PET_ART = {
    rock_golem: ["golem", { c: "#8a8278", eye: "#9af0ff", leaf: 1 }],
    beaver: ["quad", { c: "#9a6232", tail: "flat", ear: "tiny", teeth: 1, b: "#d8a878" }],
    heron: ["bird", { c: "#9ab0c8", legs: "long", beak: "long", crest: "#3a4a6a", b: "#eef2f6", w: "#7a90a8" }],
    mole: ["bird", { c: "#2a2a34", b: "#f4f4f0", w: "#3a4a8a", beak: "short", bc: "#2a2a2a", tc: "#2a3a7a" }],
    salamander: [
      "lizard",
      {
        c: "#e8602a",
        spots: [
          [26, 39, 2.4],
          [34, 44, 2],
          [38, 38, 1.8],
        ],
        flame: 1,
      },
    ],
    golem: ["golem", { c: "#a88a4a", kind: "robot", eye: "#7af0ff" }],
    phoenix: ["bird", { c: "#ff6a2a", b: "#ffd060", w: "#e83a1a", flame: 1, crest: "#ffb02a", beak: "hook" }],
    kitchen_rat: ["quad", { c: "#a8a0a0", ear: "round", tail: "thin", tc: "#e8a0a0", b: "#e8e4e4", extraHat: 1 }],
    snail: ["snail", { c: "#c8b878", s: "#5ab84a", leaf: 1 }],
    wyrmling: ["dragon", { c: "#4ab84a", w: "#2a8a5a" }],
    spirit_dove: ["bird", { c: "#f4f6fa", b: "#ffffff", w: "#d8e0ec", halo: 1, beak: "short", bc: "#f0b0a0" }],
    grukk_jr: ["quad", { cool: 1, c: "#7a5a3a", ear: "point", snout: "pig", tusks: 1, spikes: "#5a3a22", b: "#a8805a" }],
    kreearra_jr: ["bird", { cool: 1, c: "#8a6a3a", b: "#f0e8d0", w: "#6a4a2a", beak: "hook", crest: "#f0e8d0" }],
    lyra_jr: ["imp", { c: "#f0d0b0", robe: "#e8e8f4", wings: "angel", halo: 1, hair: "#f0e080", belt: "#c8a040" }],
    krazh_jr: ["imp", { cool: 1, c: "#d83a2a", robe: "#5a1a1a", wings: "bat", horns: "#2a1a14", tail: 1, grin: 1 }],
    nexling: ["imp", { cool: 1, c: "#b8a0d8", robe: "#4a2a6a", hood: "#3a1a5a", eyeGlow: "#e080ff", gem: "#e080ff" }],
    rex_jr: ["dino", { cool: 1, c: "#4a8a6a" }],
    hellpup: [
      "quad",
      { cool: 1, c: "#4a2a2a", ear: "point", tail: "flame", snout: "long", flame: 1, ei: "#ff6a2a", b: "#7a3a2a", nose: "#ff3a1a" },
    ],
    pet_brinemaw: ["squid", { c: "#c84a7a" }],
    little_hydra: ["serpent", { cool: 1, c: "#4a9a6a", heads: 3, pattern: "#2a5a3a" }],
    dark_core: ["orb", { kind: "core", c: "#3a2a3a", g: "#ff3a4a" }],
    emberling_magmor: ["golem", { c: "#5a3a2a", kind: "lava", crack: "#ff7a2a", eye: "#ffb02a" }],
    pyre_whelp: ["orb", { kind: "core", c: "#a83a1a", g: "#ffd060" }],
    rocky: ["quad", { c: "#8a8a90", ear: "point", tail: "ringed", mask: 1, b: "#d8d8dc" }],
    giant_squirrel: ["quad", { c: "#c8783a", ear: "point", tail: "bushy", b: "#f0d0a8" }],
    herbling: ["quad", { c: "#8a6a4a", ear: "tiny", spikes: "#4a8a3a", snout: "long", b: "#d8c0a0" }],
    phoenix_eggling: ["bird", { c: "#3ab84a", b: "#f0e04a", w: "#e8402a", crest: "#e8402a", beak: "hook", tc: "#3a6ae8" }],
    tangle: ["bug", { c: "#8a7aa8", lc: "#6a5a88", mark: "#f0e8ff" }],
    prince_black_dragon: ["dragon", { cool: 1, c: "#3a3a44", w: "#5a2a3a", horn: "#d8c8a0", sp: "#8a1a2a", fire: 1, eyeGlow: "#ff6a3a" }],
    hive_princess: ["bug", { kind: "beetle", c: "#6a8a3a", crown: 1 }],
    golem_pebble: ["quad", { c: "#4a3a32", ear: "tiny", snout: "long", nose: "#ff8aa0", b: "#6a5448" }],
    chaos_elemental_jr: ["orb", { kind: "swirl", c: "#8a3ac8", g: "#ff5a8a" }],
    sraracha: ["bug", { cool: 1, c: "#5a4a3a", mark: "#e8b03a", lc: "#4a3a2a" }],
    rimewhelp: ["dragon", { c: "#8ab8d8", w: "#5a80a8", b: "#e8f4ff", ice: 1, horn: "#e8f8ff", sp: "#5a80a8" }],
    serpentling: ["serpent", { c: "#5ab84a", pattern: "#2a7a2a" }],
    olmlet: [
      "lizard",
      {
        c: "#6a8aa8",
        frill: "#a8d0e8",
        spots: [
          [28, 38, 2],
          [36, 42, 2],
        ],
        spotc: "#d8f0ff",
      },
    ],
    wolfbeast: ["quad", { cool: 1, c: "#a85a3a", ear: "flop", snout: "long", collar: "#3a6ae8", b: "#d8a080" }],
    ascendling: ["orb", { kind: "star", c: "#ffe066", g: "#fff4a0" }],
    voidling: ["orb", { kind: "void", c: "#2a1a4a", g: "#a86aff" }],
    jack: ["orb", { kind: "pumpkin", c: "#f08a2a", g: "#ffb02a", noGlow: 1 }],
    rift_guardian: ["orb", { kind: "swirl", c: "#3a6ae8", g: "#7ad8ff", wisp: 1 }],
    beaver2: ["quad", { c: "#7a4a28", tail: "flat", ear: "tiny", teeth: 1, b: "#c89868", gem: "#5ab84a" }],
    baby_chin: ["quad", { c: "#b8b0a8", ear: "round", tail: "stub", b: "#f0ece8", ei: "#f0b0b0" }],
    tiny_tempor: ["fish", { c: "#4a8ac8", stripe: "#d8f0ff", bolt: 1 }],
    lavaling: ["golem", { c: "#4a3a3a", kind: "lava", crack: "#ff6a2a", eye: "#ffd060" }],
    ursa_cub: ["quad", { c: "#7a5232", ear: "round", tail: "stub", b: "#b88a62", ei: "#5a3a22" }],
    venomira_spiderling: ["bug", { cool: 1, c: "#6a3a8a", mark: "#8af04a", eyeGlow: "#8af04a" }],
    vethor_jr: ["imp", { cool: 1, c: "#ece6d6", robe: "#3a2a4a", hood: "#2a1a3a", eyeGlow: "#8af0a0", belt: "#c8a040" }],
    scorpias_offspring: ["bug", { cool: 1, kind: "scorpion", c: "#5a4a6a", st: "#e8304a" }],
    lil_zik: ["bug", { cool: 1, c: "#8a2a3a", mark: "#ffd060", eyeGlow: "#ff6a6a" }],
    voidborn_orphan: ["imp", { cool: 1, c: "#6a3a6a", robe: "#3a1a3a", tentacles: 1, eyeGlow: "#ff8aff" }],
    pet_smoke_devil: ["orb", { kind: "smoke", c: "#8a8a94", g: "#c8c8d0" }],
    noon: ["golem", { c: "#b8a88a", eye: "#ffe36a", crack: "#7a6a4a" }],
    snowy: ["orb", { kind: "snowman", c: "#f4f8ff", g: "#c8e8ff", noGlow: 1 }],
    tumekens_guardian: [
      "quad",
      { cool: 1, c: "#3a3a40", ear: "point", tail: "thin", b: "#5a5a60", ei: "#d8b040", gem: "#3ac8f0", collar: "#d8b040" },
    ],
    crystalling: ["quad", { c: "#a8d8f0", ear: "long", tail: "stub", b: "#e8f8ff", ei: "#f0b0e0", sparkle: "#c8f0ff" }],
    little_nightmare: ["orb", { kind: "ghost", c: "#d8c8f0", g: "#a88ad8", noGlow: 0 }],
    voidborn_protector: ["orb", { kind: "eye", c: "#3ac870", g: "#8aff9a" }],
    kovac: ["hammer", { c: "#8a8a94" }],
    seagull: ["bird", { c: "#f0f0f4", b: "#ffffff", w: "#9aa0b0", beak: "short", bc: "#f0c040", tc: "#2a2a34" }],
    aurelion_pet: ["quad", { cool: 1, c: "#e8b84a", ear: "round", tail: "thin", mane: "#c8782a", b: "#f8e0a0", ei: "#c8782a" }],
    maelstrom_pet: ["orb", { kind: "storm", c: "#5a6a8a", g: "#7ad8ff" }],
    solarch_pet: ["orb", { kind: "sun", c: "#ffd04a", g: "#ffb02a" }],
    umbra_pet: ["orb", { kind: "void", c: "#141420", g: "#ff4a6a" }],
    primeval_pet: ["hammer", { c: "#6a5a4a", anvil: 1 }],
    explorer: ["orb", { kind: "fairy", c: "#f8d8b8", g: "#c8f0ff" }],
  };
function petArtFor(e) {
  const t = PET_ART[e];
  if (t) return t;
  const l = petHue(e),
    i = (() => {
      const k = (e) => (e + l / 30) % 12,
        r = 0.5 * Math.min(0.5, 0.5),
        f = (e) => 0.5 - r * Math.max(-1, Math.min(k(e) - 3, 9 - k(e), 1));
      return (
        "#" +
        [f(0), f(8), f(4)]
          .map((e) =>
            Math.round(255 * e)
              .toString(16)
              .padStart(2, "0"),
          )
          .join("")
      );
    })();
  return ["orb", { c: i, g: sh(i, 0.4) }];
}
const remyHat = `<path d="M10 14 C 6 14, 6 6, 12 6 C 13 1, 22 1, 23 5 C 29 3, 32 10, 28 13 Z" fill="#fff" ${SW(1.8)}/><rect x="11" y="12" width="17" height="5" rx="1.5" fill="#fff" ${SW(1.8)}/>`;
function petSVG(e) {
  const [t, l] = petArtFor(e);
  ((O = outlineFor(l.c)), (EYE_IRIS = l.iris || mixHex(shade(l.c, -0.2), "#5a3a1a", 0.35)), (FIERCE = !!l.cool), (COOL = !!l.cool));
  let r = (PA[t] || PA.orb)(l);
  return ((O = "#1b120b"), (EYE_IRIS = "#6a4a2a"), (FIERCE = COOL = !1), l.extraHat && (r = r.replace("</svg>", remyHat + "</svg>")), r);
}
const W2 = SW(1.4),
  SKILL_ART = {
    attack: () =>
      svg32(
        `<path d="M25 3 L29 3 L29 7 L13 23 L9 19 Z" fill="url(#m)" ${W2}/><path d="M27 4.5 L11 20.5" stroke="#fff" stroke-width=".9" opacity=".8"/><path d="M6 17 L15 26" stroke="${O}" stroke-width="4.6" stroke-linecap="round"/><path d="M6 17 L15 26" stroke="#e8b830" stroke-width="2.8" stroke-linecap="round"/><path d="M10 22 L4 28" stroke="${O}" stroke-width="4.4" stroke-linecap="round"/><path d="M10 22 L4 28" stroke="#7a3a1a" stroke-width="2.6" stroke-linecap="round"/><circle cx="3.6" cy="28.4" r="2" fill="#e8b830" ${SW(1.1)}/>`,
        lg("m", "#c8d0dc", 0.4, -0.3),
      ),
    health: () =>
      svg32(
        `<path d="M16 28 C 6 21, 2 15, 3 10 C 4 5, 10 3, 13 6 C 14.5 7.3, 15.4 8.4, 16 9.5 C 16.6 8.4, 17.5 7.3, 19 6 C 22 3, 28 5, 29 10 C 30 15, 26 21, 16 28 Z" fill="url(#h)" ${SW(1.5)}/><path d="M7 9 C 8 7, 10 6.5, 11.5 7.4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/>`,
        rg("h", "#e8303a", 0.35, -0.35),
      ),
    mining: () =>
      svg32(
        `<path d="M8 29 L21 10" stroke="${O}" stroke-width="4.2" stroke-linecap="round"/><path d="M8 29 L21 10" stroke="#8a5a2a" stroke-width="2.6" stroke-linecap="round"/><path d="M4 11 C 10 3, 23 2, 30 9 C 25 7, 13 7, 4 11 Z" fill="url(#m)" ${W2}/><path d="M8 9.5 C 13 6, 21 5.5, 26 7.5" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/><circle cx="25" cy="25" r="3.2" fill="#4ac8e8" ${SW(1.1)}/><path d="M24 24 L25 23" stroke="#fff" stroke-width="1"/>`,
        lg("m", "#9aa8b8"),
      ),
    strength: () =>
      svg32(
        `<rect x="8" y="23" width="16" height="6.5" rx="1.6" fill="#c83a2a" ${SW(1.8)}/><path d="M9 25.4 L23 25.4" stroke="#ff8a6a" stroke-width=".9" opacity=".7"/>\n    <path d="M7 13 C 7 10.4, 9 9.4, 10.6 10 C 11 7.4, 14 7, 15.4 8.6 C 16.4 6.8, 19.6 6.8, 20.4 9 C 22 8, 25 9, 25 11.6 L25 19 C 25 22.6, 22.4 24, 19 24 L12.6 24 C 9.4 24, 7 22, 7 19 Z" fill="url(#s)" ${SW(1.8)}/>\n    <path d="M10.8 10.2 L11 14.4 M15.4 8.8 L15.6 13.8 M20.4 9.2 L20.4 14" stroke="${sh("#e8a878", -0.42)}" stroke-width="1" stroke-linecap="round"/>\n    <path d="M7.4 15.4 C 9.4 14.2, 13 14.6, 16.6 16.2 C 19 17.2, 19.6 19.4, 18 20.4 C 15.6 21.6, 11.4 20.6, 8.4 19.6" fill="url(#s)" ${SW(1.6)}/><path d="M9.6 10.6 C 10 10, 10.8 9.8, 11.4 10.2" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/>`,
        rg("s", "#e8a878"),
      ),
    rooftop: () =>
      svg32(
        `<path d="M8 6 L16 6 L16 18 L26 20 C 30 21, 30 27, 27 27 L8 27 Z" fill="url(#b)" ${W2}/><path d="M8 23 L29 23" stroke="${O}" stroke-width="1"/><path d="M8 27 L29 27" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/><path d="M8 10 C 3 8, 1 12, 2 14 C 4 13, 6 14, 8 15 Z M8 15 C 3 14, 2 18, 3 20 C 5 19, 7 19, 8 20 Z" fill="#fff" ${SW(1.2)}/>`,
        lg("b", "#3ab8b8"),
      ),
    smithing: () =>
      svg32(
        `<path d="M3 21 L29 21 L27 24 L21 25 L20 29 L12 29 L11 25 L5 24 Z" fill="url(#a)" ${W2}/><path d="M5 21.8 L27 21.8" stroke="#fff" stroke-width=".9" opacity=".6"/><path d="M19 4 L28 13" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M19 4 L28 13" stroke="#8a5a2a" stroke-width="2.4" stroke-linecap="round"/><path d="M7 9 L14 2 L19 7 L12 14 Z" fill="url(#m)" ${W2}/><path d="M22 17 l1 -3 M25 18 l2 -2 M19 17 l-1 -3" stroke="#ffb02a" stroke-width="1.4" stroke-linecap="round"/>`,
        lg("a", "#5a5a64", 0.3, -0.4) + lg("m", "#b8c0cc"),
      ),
    defence: () =>
      svg32(
        `<path d="M16 2 L28 6 C 28 17, 24 25, 16 30 C 8 25, 4 17, 4 6 Z" fill="url(#d)" ${SW(1.5)}/><path d="M16 5.5 L25 8.5 C 25 16, 22 22, 16 26 C 10 22, 7 16, 7 8.5 Z" fill="#3a6ae8" ${SW(1)}/><path d="M16 9 L16 22 M11 14 L21 14" stroke="#ffd84a" stroke-width="2"/><path d="M8 8 C 8 12, 9 15, 10 17" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>`,
        lg("d", "#c8d0dc"),
      ),
    brewing: () =>
      svg32(
        `<path d="M12 3 L20 3 L20 6 L19 6 L19 12 C 25 14, 27 20, 25 25 C 23 29, 9 29, 7 25 C 5 20, 7 14, 13 12 L13 6 L12 6 Z" fill="#dff0f8" fill-opacity=".55" ${W2}/><path d="M7.6 20 C 12 18, 20 22, 24.6 19 C 25.6 22, 25 25, 24 26 C 21 28.5, 11 28.5, 8 26 C 7 25, 7 22, 7.6 20 Z" fill="url(#p)"/><rect x="11.5" y="1.5" width="9" height="3.4" rx="1.2" fill="#a8743a" ${SW(1.1)}/><circle cx="12" cy="23" r="1.4" fill="#fff" opacity=".7"/><circle cx="18" cy="21.5" r=".9" fill="#fff" opacity=".7"/><path d="M10 15 C 9 17, 9 18, 9 19" stroke="#fff" stroke-width="1.2" opacity=".8" fill="none"/>`,
        rg("p", "#4ac85a"),
      ),
    fishing: () =>
      svg32(
        `<path d="M4 29 L26 4" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M4 29 L26 4" stroke="#a8743a" stroke-width="1.6" stroke-linecap="round"/><path d="M26 4 C 29 8, 29 13, 27 16" stroke="#e8e8e8" stroke-width=".9" fill="none"/><path d="M10 21 C 14 15, 22 15, 26 21 C 22 27, 14 27, 10 21 Z" fill="url(#f)" ${W2}/><path d="M25 21 L30 17 L30 25 Z" fill="${sh("#4a9ad8", -0.2)}" ${W2}/><circle cx="14" cy="20" r="1.2" fill="${O}"/><path d="M13 18 C 16 16.5, 20 16.5, 22 18" stroke="#fff" stroke-width=".9" fill="none" opacity=".8"/>`,
        lg("f", "#4a9ad8"),
      ),
    ranged: () =>
      svg32(
        `<path d="M7 3 C 20 6, 26 12, 29 25" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M7 3 C 20 6, 26 12, 29 25" fill="none" stroke="#a8743a" stroke-width="2.4" stroke-linecap="round"/><path d="M7 3 L29 25" stroke="#e8e8e8" stroke-width=".9"/><path d="M3 29 L21 11" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/><path d="M3 29 L21 11" stroke="#d8c8a0" stroke-width="1.2"/><path d="M21 11 L24 6 L26 8 Z M19 13 L24 6" fill="#c8d0dc" ${SW(1.1)}/><path d="M3 29 L2 25 L5 26 Z M3 29 L7 30 L6 27 Z" fill="#e8304a" ${SW(0.9)}/>`,
      ),
    thieving: () =>
      svg32(
        `<path d="M8 12 C 6 8, 10 6, 12 8 L16 10 L20 8 C 22 6, 26 8, 24 12 Z" fill="#a8743a" ${W2}/><path d="M7 14 C 4 20, 6 29, 16 29 C 26 29, 28 20, 25 14 C 22 11, 10 11, 7 14 Z" fill="url(#b)" ${W2}/><path d="M12 10.5 L20 10.5" stroke="#e8b830" stroke-width="2.2"/><text x="16" y="25" font-size="10" font-weight="900" text-anchor="middle" fill="#ffd84a" stroke="${O}" stroke-width=".6" font-family="Georgia,serif">$</text>`,
        rg("b", "#8a6a3a"),
      ),
    cooking: () =>
      svg32(
        `<path d="M3 15 L29 15 L27 26 C 26 29, 6 29, 5 26 Z" fill="url(#p)" ${W2}/><rect x="2" y="13" width="28" height="3.4" rx="1.6" fill="#5a5a64" ${SW(1.2)}/><path d="M8 18 C 10 22, 12 24, 14 25" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/><path d="M11 10 C 9 8, 13 6, 11 3 M16 10 C 14 8, 18 6, 16 3 M21 10 C 19 8, 23 6, 21 3" stroke="#d8d8e0" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
        lg("p", "#3a3a44", 0.4, -0.4),
      ),
    prayer: () =>
      svg32(
        `<circle cx="16" cy="16" r="14" fill="url(#g)"/><path d="M16 3 L18.6 12.4 L28 16 L18.6 19.6 L16 29 L13.4 19.6 L4 16 L13.4 12.4 Z" fill="url(#s)" ${SW(1.3)}/><circle cx="16" cy="16" r="3" fill="#fff"/>`,
        glowG("g", "#fff4a0") + rg("s", "#ffe066", 0.5, -0.25),
      ),
    crafting: () =>
      svg32(
        `<ellipse cx="13" cy="18" rx="9" ry="10" fill="url(#y)" ${W2}/><path d="M6 14 C 10 16, 16 16, 20 14 M5 19 C 10 21, 16 21, 21 19 M6 24 C 10 26, 16 26, 20 24" stroke="${sh("#c84a7a", -0.35)}" stroke-width="1.1" fill="none"/><rect x="6" y="6" width="14" height="3" rx="1" fill="#a8743a" ${SW(1.1)}/><rect x="6" y="27" width="14" height="3" rx="1" fill="#a8743a" ${SW(1.1)}/><path d="M18 30 L30 4" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/><path d="M18 30 L30 4" stroke="#d8dce4" stroke-width="1.1" stroke-linecap="round"/><path d="M20 22 C 26 22, 24 14, 29 8" stroke="#c84a7a" stroke-width="1.1" fill="none"/>`,
        rg("y", "#c84a7a"),
      ),
    darkmagic: () =>
      svg32(
        `<path d="M4 26 L26 20 L28 25 L6 31 Z" fill="#8a5a2a" ${W2}/><path d="M6 20 L28 26 L26 31 L4 25 Z" fill="#a8743a" ${W2}/><path d="M16 23 C 7 21, 8 12, 13 8 C 13 12, 15 13, 16 13 C 15 9, 18 4, 21 2 C 21 7, 26 10, 25 16 C 24 21, 20 23, 16 23 Z" fill="url(#f)" ${SW(1.3)}/><path d="M16 21 C 12 20, 12 16, 14.5 13.5 C 15 16, 17 16.5, 17.5 14 C 20 16, 20 20, 16 21 Z" fill="#ffe36a"/>`,
        '<linearGradient id="f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8301a"/><stop offset=".6" stop-color="#ff8a2a"/><stop offset="1" stop-color="#ffc84a"/></linearGradient>',
      ),
    magic: () =>
      svg32(
        `<path d="M6 30 L19 13" stroke="${O}" stroke-width="3.6" stroke-linecap="round"/><path d="M6 30 L19 13" stroke="#6a3a1a" stroke-width="2" stroke-linecap="round"/><circle cx="22" cy="10" r="10" fill="url(#g)"/><circle cx="22" cy="10" r="5.6" fill="url(#o)" ${SW(1.3)}/><circle cx="20" cy="8" r="1.6" fill="#fff" opacity=".9"/><path d="M8 6 l.8 2 l2 .8 l-2 .8 l-.8 2 l-.8 -2 l-2 -.8 l2 -.8 Z M28 24 l.6 1.5 l1.5 .6 l-1.5 .6 l-.6 1.5 l-.6 -1.5 l-1.5 -.6 l1.5 -.6 Z" fill="#c8a0ff"/>`,
        glowG("g", "#b46af0") + rg("o", "#8a5af0", 0.5, -0.3),
      ),
    fletching: () =>
      svg32(
        `<path d="M5 27 L25 7" stroke="${O}" stroke-width="2.8" stroke-linecap="round"/><path d="M5 27 L25 7" stroke="#d8c8a0" stroke-width="1.3" stroke-linecap="round"/><path d="M25 7 L29 3 L27 9 Z M23 5 L29 3" fill="#c8d0dc" ${SW(1.1)}/><path d="M9 23 C 4 22, 2 25, 2 27 C 5 27, 7 26, 8 25 Z M9 23 C 10 28, 7 30, 5 30 C 5 27, 6 25, 7 24 Z M12 20 C 7 19, 5 22, 5 24 C 8 24, 10 23, 11 22 Z M12 20 C 13 25, 10 27, 8 27 C 8 24, 9 22, 10 21 Z" fill="#e8304a" ${SW(1)}/>`,
      ),
    woodcutting: () =>
      svg32(
        `<path d="M3 24 C 3 21, 8 20, 14 20 C 20 20, 25 21, 25 24 L25 29 C 25 31, 3 31, 3 29 Z" fill="#a8743a" ${W2}/><ellipse cx="14" cy="23.5" rx="10.5" ry="3" fill="#e8c88a" ${SW(1.2)}/><ellipse cx="14" cy="23.5" rx="5" ry="1.4" fill="none" stroke="#a8743a" stroke-width=".9"/><path d="M14 22 L24 4" stroke="${O}" stroke-width="3.8" stroke-linecap="round"/><path d="M14 22 L24 4" stroke="#8a5a2a" stroke-width="2.2" stroke-linecap="round"/><path d="M21 6 L29 3 C 32 8, 31 14, 28 16 L21 12 Z" fill="url(#m)" ${W2}/><path d="M28 5 C 30 8, 30 12, 28 14" stroke="#fff" stroke-width=".9" fill="none" opacity=".8"/>`,
        lg("m", "#b8c0cc"),
      ),
    archaeology: () =>
      svg32(
        `<circle cx="21" cy="21" r="7.5" fill="url(#g)" ${W2}/>${Array.from({ length: 8 }, (e, t) => {
          const l = (t / 8) * Math.PI * 2;
          return `<rect x="19.6" y="11" width="2.8" height="4" rx=".6" fill="#8a96a8" ${SW(1)} transform="rotate(${((180 * l) / Math.PI).toFixed(0)} 21 21)"/>`;
        }).join(
          "",
        )}<circle cx="21" cy="21" r="7.5" fill="url(#g)" ${SW(1.2)}/><circle cx="21" cy="21" r="2.6" fill="#3a3a44" ${SW(1)}/><path d="M4 28 L15 7 C 16 4, 19 4, 20 6" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 28 L15 7 C 16 4, 19 4, 20 6" stroke="#c83a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
        lg("g", "#a8b4c4"),
      ),
    bosshunter: () =>
      svg32(
        `<path d="M16 3 C 8 3, 4 9, 4 15 C 4 19, 6 21, 8 22 L8 27 L12 27 L12 29 L20 29 L20 27 L24 27 L24 22 C 26 21, 28 19, 28 15 C 28 9, 24 3, 16 3 Z" fill="url(#s)" ${SW(1.5)}/><ellipse cx="11" cy="15" rx="3.2" ry="3.6" fill="#2a1a14"/><ellipse cx="21" cy="15" rx="3.2" ry="3.6" fill="#2a1a14"/><circle cx="11" cy="15" r="1.2" fill="#ff4a3a"/><circle cx="21" cy="15" r="1.2" fill="#ff4a3a"/><path d="M16 18 L14.5 22 L17.5 22 Z" fill="#2a1a14"/><path d="M12 27 L12 24 M16 29 L16 24 M20 27 L20 24" stroke="${O}" stroke-width="1"/>`,
        rg("s", "#ece6d6", 0.3, -0.3),
      ),
    farming: () =>
      svg32(
        `<path d="M3 26 C 6 22, 26 22, 29 26 L28 30 L4 30 Z" fill="#7a4a22" ${W2}/><path d="M16 25 L16 13" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M16 25 L16 13" stroke="#3a8a2a" stroke-width="1.6" stroke-linecap="round"/><path d="M16 15 C 8 16, 4 10, 5 5 C 11 5, 16 9, 16 15 Z" fill="url(#l)" ${W2}/><path d="M16 13 C 22 13, 27 8, 26 3 C 20 3, 16 7, 16 13 Z" fill="url(#l)" ${W2}/><path d="M7 7 C 10 9, 13 11, 15 14 M24 5 C 21 7, 18 9, 17 12" stroke="#2a6a2a" stroke-width=".9" fill="none"/>`,
        lg("l", "#5ac84a"),
      ),
    spellcraft: () =>
      svg32(
        `<path d="M5 9 L16 3 L27 9 L27 23 L16 29 L5 23 Z" fill="url(#r)" ${SW(1.5)}/><path d="M5 9 L16 15 L27 9 M16 15 L16 29" stroke="${sh("#7a8aa0", -0.35)}" stroke-width="1" fill="none"/><path d="M11 13 L11 21 L14 19 M19 12 L22 14 L19 18 L22 21" stroke="#7af0ff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="16" r="15" fill="url(#g)" opacity=".5"/>`,
        lg("r", "#7a8aa0") + glowG("g", "#7af0ff"),
      ),
    construction: () =>
      svg32(
        `<path d="M2 22 L24 22 L24 28 L2 28 Z" fill="url(#w)" ${W2}/><path d="M4 25 L22 25" stroke="${sh("#c8945a", -0.35)}" stroke-width=".9"/><path d="M8 20 L28 6 L30 9 L10 23 Z" fill="url(#m)" ${W2}/><path d="M12 19.5 l1 2 M15 17.4 l1 2 M18 15.3 l1 2 M21 13.2 l1 2 M24 11.1 l1 2" stroke="${O}" stroke-width=".9"/><path d="M27 4 L31 9 L29 11 L25 6 Z" fill="#a8743a" ${SW(1.1)}/>`,
        lg("w", "#c8945a") + lg("m", "#c8d0dc"),
      ),
    hunter: () =>
      svg32(
        `<ellipse cx="16" cy="21" rx="7" ry="6.4" fill="url(#p)" ${W2}/><ellipse cx="7.5" cy="13" rx="3" ry="3.8" transform="rotate(-20 7.5 13)" fill="url(#p)" ${W2}/><ellipse cx="13" cy="8" rx="3" ry="3.8" transform="rotate(-6 13 8)" fill="url(#p)" ${W2}/><ellipse cx="19.5" cy="8" rx="3" ry="3.8" transform="rotate(8 19.5 8)" fill="url(#p)" ${W2}/><ellipse cx="25" cy="13" rx="3" ry="3.8" transform="rotate(22 25 13)" fill="url(#p)" ${W2}/>`,
        rg("p", "#c8783a"),
      ),
    sailing: () =>
      svg32(
        `<path d="M3 21 L29 21 L25 28 L7 28 Z" fill="url(#h)" ${W2}/><path d="M5 24 L27 24" stroke="${sh("#a8743a", -0.35)}" stroke-width=".9"/><path d="M16 21 L16 3" stroke="${O}" stroke-width="2.4"/><path d="M17 4 C 24 8, 26 14, 24 19 L17 19 Z" fill="#f4f0e4" ${W2}/><path d="M15 6 C 10 10, 8 14, 9 19 L15 19 Z" fill="#e8e0cc" ${W2}/><path d="M16 3 L22 4 L16 6 Z" fill="#e8304a" ${SW(1)}/><path d="M2 30 C 6 28, 9 32, 13 30 C 17 28, 20 32, 24 30 C 27 28.5, 29 30, 30 30" stroke="#4a9ad8" stroke-width="1.6" fill="none"/>`,
        lg("h", "#a8743a"),
      ),
  },
  uri = (e) => `url("data:image/svg+xml,${encodeURIComponent(e)}")`;
let giCSS = ".gi{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.25em;background:center/contain no-repeat;flex:none}\n";
const SKILL_TILE = {
    attack: "#b8402a",
    health: "#b83050",
    mining: "#4a6a8a",
    strength: "#a8502a",
    rooftop: "#2a8a8a",
    smithing: "#6a5a4a",
    defence: "#3a5aa8",
    brewing: "#3a8a4a",
    fishing: "#2a6aa8",
    ranged: "#4a7a2a",
    thieving: "#5a4a6a",
    cooking: "#8a5a2a",
    prayer: "#a8902a",
    crafting: "#8a3a6a",
    darkmagic: "#b85a1a",
    magic: "#5a3aa8",
    fletching: "#6a7a3a",
    woodcutting: "#4a6a2a",
    archaeology: "#7a6a5a",
    bosshunter: "#4a2a2a",
    farming: "#3a7a3a",
    spellcraft: "#2a5a7a",
    construction: "#7a5a3a",
    hunter: "#6a4a2a",
    sailing: "#2a5a8a",
  },
  skillTile = (e, t) => {
    const l = SKILL_TILE[e] || "#5a4a3a";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(l, 0.28)}"/><stop offset=".55" stop-color="${l}"/><stop offset="1" stop-color="${shade(l, -0.5)}"/></linearGradient><radialGradient id="tr" cx=".3" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>\n  <rect x="1" y="1.5" width="30" height="30" rx="8" fill="#000" opacity=".35"/><rect x="1" y="1" width="30" height="29.5" rx="8" fill="url(#tg)" stroke="${shade(l, -0.62)}" stroke-width=".9"/><rect x="1" y="1" width="30" height="29.5" rx="8" fill="url(#tr)"/><path d="M5 2.4 L27 2.4" stroke="#fff" stroke-opacity=".35" stroke-width=".8" stroke-linecap="round"/>\n  ${t.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">', '<svg x="3.5" y="3.2" width="25" height="25" viewBox="0 0 32 32">')}</svg>`;
  },
  lum = (e) => {
    const t = /^#([0-9a-f]{6})$/i.exec(e);
    if (!t) return 0.7;
    const l = parseInt(t[1], 16);
    return (0.299 * ((l >> 16) & 255) + 0.587 * ((l >> 8) & 255) + 0.114 * (255 & l)) / 255;
  };
function monoGlyph(e, t) {
  const l = "#fff6e8",
    r = shade(t, -0.42);
  let i = e.replace(/<filter[\s\S]*?<\/filter>/g, "").replace(/ filter="url\(#gl\)"/g, "");
  i = i.replace(/<(?:circle|ellipse|path|rect)\b[^>]*fill="url\(#(?:g|gw)\)"[^>]*\/>/g, "");
  const a = new Set();
  return (
    i.replace(/<path\b([^>]*?)\/>/g, (e, t) => {
      const l = /\bstroke="([^"]+)"/.exec(t)?.[1],
        r = /\bd="([^"]+)"/.exec(t)?.[1];
      return (l && r && l.toLowerCase() === O.toLowerCase() && a.add(r), e);
    }),
    (i = i.replace(/<(path|ellipse|circle|rect|text)\b([^>]*?)(\/?)>/g, (e, t, i, o) => {
      i = (i = i.replace(/ (?:fill-)?opacity="[^"]*"/g, "")).replace(/\bfill="([^"]+)"/, (e, i) =>
        "none" === i ? e : `fill="${"text" === t || ("#" === i[0] && lum(i) < 0.2) ? r : l}"`,
      );
      const s = +(/stroke-width="([\d.]+)"/.exec(i)?.[1] || 1);
      return (
        (i = i.replace(/\bstroke="([^"]+)"/, (e, t) =>
          t.toLowerCase() === O.toLowerCase() ? 'stroke="none"' : `stroke="${s <= 2.05 && !a.has(/\bd="([^"]+)"/.exec(i)?.[1]) ? r : l}"`,
        )),
        `<${t}${i}${o}>`
      );
    })),
    i
  );
}
const skillTile2 = (e, t) => {
    const l = SKILL_TILE[e] || "#5a4a3a",
      r = monoGlyph(t, l).replace(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
        '<svg x="5" y="4.6" width="22" height="22" viewBox="0 0 32 32">',
      );
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(l, 0.22)}"/><stop offset="1" stop-color="${shade(l, -0.3)}"/></linearGradient><filter id="gs" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".9" stdDeviation=".5" flood-color="#000" flood-opacity=".35"/></filter></defs>\n  <rect x="1" y="1.6" width="30" height="29.6" rx="7.5" fill="#000" opacity=".3"/><rect x="1" y="1" width="30" height="29.6" rx="7.5" fill="url(#tg)"/><rect x="1.6" y="1.6" width="28.8" height="28.4" rx="7" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/><g filter="url(#gs)">${r}</g></svg>`;
  },
  gpath = (e, t) => (GICON[e] || []).map((e) => `<path d="${e}" ${t}/>`).join(""),
  skillTileG = (e) => {
    const t = SKILL_TILE[e] || "#5a4a3a";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(t, 0.22)}"/><stop offset="1" stop-color="${shade(t, -0.3)}"/></linearGradient><filter id="gs" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".8" stdDeviation=".45" flood-color="#000" flood-opacity=".4"/></filter></defs>\n  <rect x="1" y="1.6" width="30" height="29.6" rx="7.5" fill="#000" opacity=".3"/><rect x="1" y="1" width="30" height="29.6" rx="7.5" fill="url(#tg)"/><rect x="1.6" y="1.6" width="28.8" height="28.4" rx="7" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/>\n  <g filter="url(#gs)"><svg x="5.2" y="4.8" width="21.6" height="21.6" viewBox="0 0 512 512">${gpath(GICON_SKILL[e], 'fill="#fff6e8"')}</svg></g></svg>`;
  };
for (const e in SKILL_ART)
  ((ART["sk-" + e] = GICON_SKILL[e] ? skillTileG(e) : skillTile2(e, SKILL_ART[e]())),
    (giCSS += `.gi-sk-${e}{background-image:${uri(ART["sk-" + e])}}\n`));
const SKILL_EMOJI = {};
function registerPetArt() {
  let e = "";
  for (const t in PETS)
    if (!ART["pet-" + t]) {
      try {
        ((ART["pet-" + t] = petSVG(t)), (e += `.gi-pet-${t}{background-image:${uri(ART["pet-" + t])}}\n`));
      } catch (e) {
        console.warn("pet art", t, e);
      }
      PETS[t].icon = GI("pet-" + t);
    }
  if (e) {
    const t = document.createElement("style");
    ((t.textContent = e), document.head.appendChild(t));
  }
}
{
  const e = document.createElement("style");
  ((e.textContent =
    giCSS +
    ".ppic .pp-emo .gi,.pp-emo.gi{width:1.3em;height:1.3em}.emo .gi{width:1em;height:1em;vertical-align:-.12em}.b-pet .gi{width:1.2em;height:1.2em}\n.skill-cell .gi,.sk-icon .gi{width:1.35em;height:1.35em}"),
    document.head.appendChild(e));
}
for (const e in SKILLS) SKILL_ART[e] && ((SKILL_EMOJI[e] = SKILLS[e].icon), (SKILLS[e].icon = GI("sk-" + e)));
for (const e of UPGRADES) {
  const t = /^([a-z_]+)_tap\d$/.exec(e.id || ""),
    l = t && STATIONS[t[1]]?.skill;
  l && SKILLS[l] && (e.icon = SKILLS[l].icon);
}
registerPetArt();
const _boot94 = () => {
  registerPetArt();
  for (const e in _iconCache) delete _iconCache[e];
  UI.force = !0;
  try {
    render();
  } catch (e) {}
};
setTimeout(_boot94, 0);
const KO = 'stroke="#000" stroke-width="1.2" stroke-linejoin="round"',
  GOLD = "#e8b830",
  GOLDD = "#a87a18",
  LEATH = "#6a3a1e",
  line = (e, t, l) =>
    `<path d="${e}" stroke="#000" stroke-width="${t + 1.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" stroke="${l}" stroke-width="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  grip = (e, t, l, r, i = 2.6) => {
    const o = [line(`M${e} ${t} L${l} ${r}`, i, LEATH)];
    for (let i = 1; i <= 3; i++) {
      const a = i / 4,
        s = e + (l - e) * a,
        c = t + (r - t) * a;
      o.push(
        `<path d="M${(s - 1.2).toFixed(1)} ${(c - 1.2).toFixed(1)} L${(s + 1.2).toFixed(1)} ${(c + 1.2).toFixed(1)}" stroke="#2a160a" stroke-width=".8"/>`,
      );
    }
    return o.join("");
  },
  pommel = (e, t, l = 1.9, r) =>
    `<circle cx="${e}" cy="${t}" r="${l}" fill="${GOLD}" ${KO}/>${r ? `<circle cx="${e}" cy="${t}" r="${0.5 * l}" fill="${r}"/>` : `<circle cx="${e - 0.3 * l}" cy="${t - 0.3 * l}" r="${0.35 * l}" fill="#fff6c0"/>`}`,
  guard = (e, t, l, r) =>
    line(`M${e} ${t} L${l} ${r}`, 2.6, GOLD) +
    `<path d="M${e} ${t} L${l} ${r}" stroke="#fff6c0" stroke-width=".7" opacity=".7" transform="translate(-.5 -.5)"/>`,
  rivet = (e, t, l) => `<circle cx="${e}" cy="${t}" r=".9" fill="${shade(l, 0.5)}" stroke="#000" stroke-width=".5"/>`,
  sparkle = (e, t, l = 1) =>
    `<path d="M${e} ${t - 2.6 * l} L${e + 0.7 * l} ${t - 0.7 * l} L${e + 2.6 * l} ${t} L${e + 0.7 * l} ${t + 0.7 * l} L${e} ${t + 2.6 * l} L${e - 0.7 * l} ${t + 0.7 * l} L${e - 2.6 * l} ${t} L${e - 0.7 * l} ${t - 0.7 * l} Z" fill="#fff" opacity=".9"/>`;
Object.assign(SHAPES, {
  dagger: (e) =>
    `<path d="M11.4 16.6 L23.4 5.4 L29.2 2.8 L26.6 8.6 L15.4 20.6 Z" fill="${e}" ${KO}/><path d="M13.4 18.6 L28 4" stroke="${shade(e, -0.38)}" stroke-width=".9"/><path d="M12.6 17 L24 6.2 L28.4 3.6" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/>${line("M9 14.6 Q 13 17.4 17.4 23", 2.4, GOLD)}<circle cx="8.8" cy="14.4" r="1.2" fill="${GOLD}" ${KO}/><circle cx="17.6" cy="23.2" r="1.2" fill="${GOLD}" ${KO}/>${grip(12, 21, 6.6, 26.4)}${pommel(5.4, 27.6, 1.9)}`,
  scimitar: (e) =>
    `<path d="M11.8 20.4 C 12.4 12.4, 18.6 5, 30 2.4 C 28.6 8, 25.4 12.4, 21.6 15.8 C 19 18.2, 16.6 20.4, 14.6 23.2 Z" fill="${e}" ${KO}/><path d="M13.6 19.6 C 14.6 13, 19.4 7.2, 27 4" stroke="${shade(e, -0.36)}" stroke-width="1" fill="none"/><path d="M15.4 22 C 17.6 19.2, 20.4 17, 22.6 14.8 C 25.6 11.8, 27.8 8.4, 29 4.6" stroke="#fff" stroke-width=".9" fill="none" opacity=".85"/><path d="M12.8 19.4 C 13.4 13.4, 17.6 8, 23 5" stroke="#fff" stroke-width=".7" fill="none" opacity=".45"/>\n    ${line("M8.8 19.2 Q 12.6 21.6 15.6 26", 2.4, GOLD)}<circle cx="8.6" cy="19" r="1.3" fill="${GOLD}" ${KO}/><circle cx="15.8" cy="26.2" r="1.3" fill="${GOLD}" ${KO}/>${grip(11.2, 23.6, 6.4, 28.4)}${pommel(5.2, 29.6, 1.9, e)}`,
  sword: (e) =>
    `<path d="M11.6 16.6 L26 2.4 L29.6 2.4 L29.6 6 L15.4 20.4 Z" fill="${e}" ${KO}/><path d="M13.8 18.4 L28 4.2" stroke="${shade(e, -0.38)}" stroke-width="1.1"/><path d="M12.6 17 L26.4 3.2" stroke="#fff" stroke-width=".8" opacity=".7"/>${guard(7, 14.6, 17.4, 25)}${grip(11.2, 21, 5.6, 26.6)}${pommel(4.4, 27.8, 2, "#e8304a")}`,
  godsword: (e) =>
    `<path d="M10.5 15.5 L25.6 1.4 L30.6 1.4 L30.6 6.4 L16.5 21.5 Z" fill="#dfe3ec" ${KO}/><path d="M13.4 18.4 L28.4 3.6" stroke="#8a90a0" stroke-width="1.4"/><path d="M11.8 16 L26.4 2.2" stroke="#fff" stroke-width=".9"/>\n    <path d="M3 15 C 6 12.5, 9.5 15.5, 8.6 17.6 L14.4 23.4 C 16.5 22.5, 19.5 26, 17 29 C 13 27, 10 24, 8 22 C 6 20, 4 18, 3 15 Z" fill="${e}" ${KO}/><path d="M5 15.5 C 7 15, 8 16.2, 7.8 17.2" stroke="${shade(e, 0.5)}" stroke-width=".9" fill="none"/>\n    ${grip(9.6, 22.4, 4.4, 27.6, 3)}<circle cx="11.4" cy="20.6" r="2.4" fill="${shade(e, 0.25)}" ${KO}/><circle cx="11" cy="20.2" r=".9" fill="#fff" opacity=".8"/>${pommel(3.4, 28.6, 2.2, e)}`,
  spear: (e) =>
    `${line("M4 30 L21 13", 2.4, "#5a3a1e")}<path d="M19 13 L30.5 1.5 L25 16 Z" fill="${e}" ${KO}/><path d="M21 13.2 L29.4 2.6" stroke="#fff" stroke-width=".8" opacity=".7"/>${line("M17.5 15.5 L20.5 18.5", 1.4, GOLD)}${line("M15.5 17.5 L18.5 20.5", 1.4, GOLD)}<path d="M18 13 L22 9 L20.5 15 Z" fill="${shade(e, -0.25)}" ${KO}/>`,
  battleaxe: (e) =>
    `${line("M7 30 L22 5", 2.6, "#6a3a1e")}<path d="M18.4 6 C 22 0.6, 30 2, 31 9.6 C 31 14, 27.6 16.8, 23.6 16.4 C 25 13, 24.6 10, 21 9 Z" fill="${e}" ${KO}/><path d="M29.6 6.6 C 30.4 9.6, 29.6 12.6, 27 14.6" stroke="#fff" stroke-width=".9" fill="none" opacity=".8"/>\n    <path d="M19 9.8 C 15 6.6, 9.6 8, 8.6 13.6 C 11.6 15.4, 16 15.2, 18.2 13 Z" fill="${shade(e, -0.12)}" ${KO}/><path d="M10 12.8 C 10.8 10.4, 13 9.2, 15.4 9.4" stroke="#fff" stroke-width=".8" fill="none" opacity=".6"/>${line("M17.4 13.4 L20.6 8.2", 1.6, GOLD)}${rivet(19.6, 9.8, e)}`,
  maul: (e) =>
    `${line("M7 30 L18 13", 2.6, "#4a4a50")}${line("M9.5 26 L12 22", 2.8, LEATH)}<path d="M10 9.4 L21.4 2.6 L29.6 14.4 L18.2 21.2 Z" fill="${e}" ${KO}/><path d="M10 9.4 L21.4 2.6 L22.8 4.6 L11.4 11.4 Z" fill="${shade(e, 0.4)}"/><path d="M14 14.6 L25.4 7.8 M16.2 17.8 L27.6 11" stroke="${shade(e, -0.4)}" stroke-width="1"/>${line("M13.2 12.6 L24.6 5.8", 0.01, e)}${rivet(15, 10.4, e)}${rivet(24.6, 15.6, e)}`,
  claws: (e) =>
    `<path d="M7 26 C 4 18, 7 10, 12 5 L14.6 7.4 C 11 12, 9.4 18, 11 26 Z" fill="${e}" ${KO}/><path d="M13 26 C 11.6 17, 15 9, 21 4 L23.4 6.6 C 18.8 11.4, 16.6 18, 17.4 26 Z" fill="${e}" ${KO}/><path d="M19 26 C 19 19, 22 13, 28 9.6 L29.6 12.4 C 25.6 15.4, 23.4 20, 23.4 26 Z" fill="${e}" ${KO}/>\n    <path d="M9 22 C 8 16, 9.6 11, 12.6 7 M15 22 C 14.6 15, 17 10, 21 6 M21 22 C 21.4 17, 24 13, 28 11" stroke="#fff" stroke-width=".7" fill="none" opacity=".7"/><rect x="5" y="24.6" width="21" height="5.6" rx="1.6" fill="#4a3a30" ${KO}/><path d="M7 27.4 L24 27.4" stroke="${GOLD}" stroke-width="1.2"/>`,
  full_helm: (e) =>
    `<path d="M5.5 25 C 4.5 12, 9.5 4, 16 4 C 22.5 4, 27.5 12, 26.5 25 L22 27.5 L10 27.5 Z" fill="${e}" ${KO}/>\n    <path d="M16 4 L16 13.5" stroke="${shade(e, -0.4)}" stroke-width="2.2"/><path d="M15.4 4.6 L15.4 13" stroke="${shade(e, 0.45)}" stroke-width=".7"/>\n    <path d="M8.6 13.6 L23.4 13.6 L22.6 17.4 L9.4 17.4 Z" fill="#0c0a08"/><path d="M13 20 L13 24 M16 20 L16 25 M19 20 L19 24" stroke="#0c0a08" stroke-width="1.3" stroke-linecap="round"/>\n    <path d="M8 12 C 8.6 8.4, 11.4 6, 14 5.4" stroke="#fff" stroke-width="1" fill="none" opacity=".75"/>${rivet(8, 21, e)}${rivet(24, 21, e)}<path d="M5.5 25 L10 27.5 L22 27.5 L26.5 25" stroke="${shade(e, -0.45)}" stroke-width="1.1" fill="none"/>`,
  platebody: (e) =>
    `<path d="M10 6 L13 4.6 C 14 7.6, 18 7.6, 19 4.6 L22 6 L23 28 L9 28 Z" fill="${e}" ${KO}/>\n    <path d="M3 10.6 C 4 6, 9 4.6, 12 6.4 L11 14 C 8 14.4, 5 13.6, 3 10.6 Z M29 10.6 C 28 6, 23 4.6, 20 6.4 L21 14 C 24 14.4, 27 13.6, 29 10.6 Z" fill="${shade(e, 0.08)}" ${KO}/>\n    <path d="M4.6 9.6 C 6 7.4, 8.4 6.6, 10.6 7.4 M27.4 9.6 C 26 7.4, 23.6 6.6, 21.4 7.4" stroke="#fff" stroke-width=".9" fill="none" opacity=".7"/>\n    <path d="M16 8.4 L16 22" stroke="${shade(e, -0.4)}" stroke-width="1.3"/><path d="M11.4 12 C 13 14.6, 19 14.6, 20.6 12" stroke="${shade(e, 0.5)}" stroke-width="1" fill="none"/>\n    <path d="M11 17.4 L21 17.4 M11.2 20.6 L20.8 20.6" stroke="${shade(e, -0.38)}" stroke-width=".9"/><rect x="9" y="23" width="14" height="2.8" rx=".8" fill="${LEATH}" ${KO}/><rect x="14.6" y="22.8" width="2.8" height="3.2" rx=".5" fill="${GOLD}" ${KO}/>${rivet(6.6, 10.4, e)}${rivet(25.4, 10.4, e)}`,
  platelegs: (e) =>
    `<path d="M7.6 4 L24.4 4 L25.4 29 L18.6 29 L16 14 L13.4 29 L6.6 29 Z" fill="${e}" ${KO}/><rect x="7.2" y="3.4" width="17.6" height="3.4" rx=".8" fill="${LEATH}" ${KO}/><rect x="14.6" y="3.2" width="2.8" height="3.8" rx=".5" fill="${GOLD}" ${KO}/>\n    <path d="M8 10 L15.6 10 M16.4 10 L24 10" stroke="${shade(e, -0.38)}" stroke-width=".9"/><circle cx="10.2" cy="18" r="2.5" fill="${shade(e, 0.15)}" ${KO}/><circle cx="21.8" cy="18" r="2.5" fill="${shade(e, 0.15)}" ${KO}/>\n    <path d="M9 8.6 L9 13 M23 8.6 L23 13" stroke="#fff" stroke-width=".8" opacity=".6"/><path d="M8 24 L13.6 24 M18.4 24 L24.4 24" stroke="${shade(e, -0.38)}" stroke-width=".9"/>`,
  kiteshield: (e) =>
    `<path d="M16 2 L28 6.4 C 28 17.6, 23.6 25, 16 30.6 C 8.4 25, 4 17.6, 4 6.4 Z" fill="${shade(e, -0.25)}" ${KO}/>\n    <path d="M16 4.8 L25.4 8.4 C 25.4 17, 21.8 23.4, 16 27.8 C 10.2 23.4, 6.6 17, 6.6 8.4 Z" fill="${e}"/>\n    <path d="M16 6 L16 26.4 M8.4 12.6 L23.6 12.6" stroke="${GOLD}" stroke-width="2"/><path d="M16 6 L16 26.4 M8.4 12.6 L23.6 12.6" stroke="#000" stroke-width="3.2" opacity=".3"/><path d="M16 6 L16 26.4 M8.4 12.6 L23.6 12.6" stroke="${GOLD}" stroke-width="1.8"/>\n    <circle cx="16" cy="12.6" r="2.4" fill="${GOLD}" ${KO}/><path d="M8 9 C 8.4 13, 9.6 17, 11.6 20.4" stroke="#fff" stroke-width=".9" fill="none" opacity=".6"/>${rivet(6.4, 8, e)}${rivet(25.6, 8, e)}${rivet(16, 28.6, e)}`,
  defender: (e) =>
    `<path d="M7.6 6 L24.4 6 L26.4 14 C 26.4 22, 20.4 27.4, 16 29.6 C 11.6 27.4, 5.6 22, 5.6 14 Z" fill="${e}" ${KO}/><path d="M10.8 9.6 L21.2 9.6 L22.4 15 C 22.4 20.4, 19.2 23.6, 16 24.8 C 12.8 23.6, 9.6 20.4, 9.6 15 Z" fill="${shade(e, 0.2)}"/>\n    <path d="M16 2 L16 10 M11.4 3.2 L13.6 9.4 M20.6 3.2 L18.4 9.4" stroke="#000" stroke-width="3" stroke-linecap="round"/><path d="M16 2 L16 10 M11.4 3.2 L13.6 9.4 M20.6 3.2 L18.4 9.4" stroke="${shade(e, 0.45)}" stroke-width="1.6" stroke-linecap="round"/>\n    <rect x="13.6" y="13" width="4.8" height="6.4" rx="1" fill="${LEATH}" ${KO}/><path d="M8 14 C 8.4 18, 10.4 21.6, 13 23.6" stroke="#fff" stroke-width=".8" fill="none" opacity=".6"/>`,
  pickaxe: (e) =>
    `${line("M7.5 29 L21.5 9", 2.6, "#7a4a22")}${line("M9.5 26 L12.5 21.6", 2.8, LEATH)}<path d="M3.5 11 C 9 3, 23 1.6, 30.5 9.4 C 25 7, 13 7, 3.5 11 Z" fill="${e}" ${KO}/><path d="M7.6 9.2 C 12.6 5.6, 21 5, 26.6 7.4" stroke="#fff" stroke-width=".9" fill="none" opacity=".8"/>\n    <path d="M17 5.6 L22.4 7.2 L21.4 10.4 L16.2 9 Z" fill="${shade(e, -0.25)}" ${KO}/>${rivet(19.2, 7.8, e)}`,
  hatchet: (e) =>
    `${line("M9 29.5 L20 5", 2.6, "#7a4a22")}${line("M10.6 26 L12.6 21.6", 2.8, LEATH)}<path d="M16.4 6.4 L27 3.6 C 31 9.6, 30.2 16.4, 25.4 18.6 L16.6 14.2 Z" fill="${e}" ${KO}/><path d="M27.4 5.4 C 29.6 9.4, 29.4 14, 26 16.6" stroke="#fff" stroke-width="1" fill="none" opacity=".85"/>\n    <path d="M16.4 6.4 L20.6 5.2 L20.8 15.6 L16.6 14.2 Z" fill="${shade(e, -0.28)}" ${KO}/>${rivet(18.6, 10.2, e)}`,
  harpoon: (e) =>
    `${line("M5 29 L22 8", 2.2, "#7a4a22")}${line("M7 26.4 L9.4 23.4", 2.4, LEATH)}<path d="M20.6 6 L30 1.6 L26 11.6 Z" fill="${e}" ${KO}/><path d="M22 6.6 L28.6 3" stroke="#fff" stroke-width=".8" opacity=".75"/><path d="M21 10.6 L16.6 9.6 L19.6 13.6 Z M24.6 6.6 L23.6 2 L27.4 5.2 Z" fill="${shade(e, -0.15)}" ${KO}/>`,
  staff: (e) =>
    `<circle cx="23" cy="6.4" r="7.6" fill="${e}" opacity=".28"/>${line("M7 30.5 L21 8.4", 2.4, "#6a3a1a")}<path d="M10 25.4 C 11.6 25, 12 23.6, 13 22.6 M14 19 C 15.6 18.6, 16 17.2, 17 16.2" stroke="#a8743a" stroke-width="1" fill="none"/>\n    <path d="M18.6 11.4 C 16.6 8, 18 3.4, 21.4 2.4 M27.6 8.6 C 26.6 12, 23 13.2, 20.6 12" stroke="#000" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M18.6 11.4 C 16.6 8, 18 3.4, 21.4 2.4 M27.6 8.6 C 26.6 12, 23 13.2, 20.6 12" stroke="${GOLD}" stroke-width="1.3" fill="none" stroke-linecap="round"/>\n    <circle cx="23" cy="6.6" r="4.2" fill="${e}" ${KO}/><circle cx="21.6" cy="5.2" r="1.5" fill="#fff" opacity=".85"/>`,
  shortbow: (e) =>
    `<path d="M9 3.5 C 26 7, 26 25, 9 28.5" fill="none" stroke="#000" stroke-width="4.4" stroke-linecap="round"/><path d="M9 3.5 C 26 7, 26 25, 9 28.5" fill="none" stroke="${e}" stroke-width="2.8" stroke-linecap="round"/><path d="M10.6 4.4 C 24 8, 24.2 13, 22.6 15" stroke="#fff" stroke-width=".7" fill="none" opacity=".55"/>\n    <path d="M9 3.5 L9 28.5" stroke="#ece6d6" stroke-width=".9"/><rect x="19.4" y="13.4" width="3.6" height="5.2" rx="1" fill="${LEATH}" ${KO}/><path d="M19.6 15 L23 15 M19.6 17 L23 17" stroke="#2a160a" stroke-width=".6"/>`,
  longbow: (e) =>
    `<path d="M6.5 1.6 C 30 5.6, 30 26.4, 6.5 30.4" fill="none" stroke="#000" stroke-width="4.4" stroke-linecap="round"/><path d="M6.5 1.6 C 30 5.6, 30 26.4, 6.5 30.4" fill="none" stroke="${e}" stroke-width="2.8" stroke-linecap="round"/><path d="M8.4 2.6 C 26 6.6, 27.6 12, 26.4 14.6" stroke="#fff" stroke-width=".7" fill="none" opacity=".55"/>\n    <path d="M6.5 1.6 L6.5 30.4" stroke="#ece6d6" stroke-width=".9"/><rect x="22.6" y="13" width="3.8" height="6" rx="1" fill="${LEATH}" ${KO}/><path d="M22.8 15 L26.2 15 M22.8 17 L26.2 17" stroke="#2a160a" stroke-width=".6"/>${line("M5.6 1.4 L7.6 1.8", 0.8, GOLD)}${line("M5.6 30.6 L7.6 30.2", 0.8, GOLD)}`,
  crossbow: (e) =>
    `${line("M16 30 L16 9", 3, "#6a4a2a")}<path d="M14.6 25 L17.4 25 L17.4 29.6 L14.6 29.6 Z" fill="${LEATH}" ${KO}/><path d="M3.5 13 C 9.5 7.4, 22.5 7.4, 28.5 13" fill="none" stroke="#000" stroke-width="4"/><path d="M3.5 13 C 9.5 7.4, 22.5 7.4, 28.5 13" fill="none" stroke="${e}" stroke-width="2.4"/>\n    <path d="M3.5 13 L16 16.4 L28.5 13" stroke="#ece6d6" stroke-width=".8" fill="none"/><path d="M16 4 L18 8 L14 8 Z" fill="#c8d0dc" ${KO}/>${rivet(16, 11, e)}`,
  wand: (e) =>
    `<circle cx="23" cy="8" r="7" fill="${e}" opacity=".25"/>${line("M7.5 28.5 L21.5 9", 2.2, shade(e, -0.35))}${line("M9 26.4 L11.4 23", 2.4, GOLD)}<path d="M23 2.6 L25 6.6 L29.4 7 L26 10 L27.2 14.4 L23 12 L18.8 14.4 L20 10 L16.6 7 L21 6.6 Z" fill="${e}" ${KO}/><circle cx="22.6" cy="8.4" r="1.3" fill="#fff" opacity=".9"/>`,
});
const sheenDef = (e) => {
    const t = e.replace("#", "");
    return [
      `gq${t}`,
      `<linearGradient id="gq${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(e, 0.5)}"/><stop offset=".45" stop-color="${e}"/><stop offset="1" stop-color="${shade(e, -0.42)}"/></linearGradient>`,
    ];
  },
  GEARISH = (e) => e && !e.emoji && (e.slot || "tool" === e.cat || "gear" === e.cat);
itemIcon = ((e) =>
  function (t) {
    const l = _iconCache[t];
    if (l) return l;
    let r = e(t);
    const i = ITEMS[t];
    if (GEARISH(i) && i.tint && /^#[0-9a-f]{6}$/i.test(i.tint) && r.startsWith("<svg")) {
      const [e, l] = sheenDef(i.tint),
        a = new RegExp(`fill="${i.tint}"`, "gi");
      let o = "";
      const s = "function" == typeof famOf ? famOf(String(t).replace(/__.*$/, "")) : null,
        c = "metal" === s?.fam ? s.lv : 0;
      (c >= 150 && (o += sparkle(26.5, 5.5, 0.9)), c >= 300 && (o += sparkle(5.5, 9, 0.6)));
      const d = mixHex(shade(i.tint, -0.62), "#120a06", 0.35);
      ((r = r
        .replace(a, `fill="url(#${e})"`)
        .replace(/stroke="#000"/g, `stroke="${d}"`)
        .replace(/^(<svg[^>]*>)([\s\S]*)(<\/svg>)$/, (e, t, l, r) => t + unify(l, d, 1.8, 1.3, 0.32) + r)
        .replace(
          /<g opacity="\.85">([\s\S]*?)<\/g>/,
          (e, t) => `<g opacity=".9">${t.replace(/stroke-width="32"/g, 'stroke-width="13"')}</g>`,
        )
        .replace(
          /^<svg([^>]*)>/,
          (e, t) =>
            `<svg${t.replace('class="ico"', `class="ico${c >= 250 ? " gear-glow" : ""}"`)}${c >= 250 ? ` style="--gl:${i.tint}"` : ""}><defs>${l}</defs>`,
        )
        .replace(/<\/svg>$/, o + "</svg>")),
        (_iconCache[t] = r));
    }
    return r;
  })(itemIcon);
{
  const e = document.createElement("style");
  ((e.textContent =
    ".ico{filter:drop-shadow(0 1.5px 1.4px rgba(0,0,0,.55))}.ico.gear-glow{filter:drop-shadow(0 0 1.6px var(--gl)) drop-shadow(0 1.5px 1.4px rgba(0,0,0,.5))}"),
    document.head.appendChild(e));
}
for (const e in _iconCache) delete _iconCache[e];
for (const [e, t] of Object.entries(GICON_GEAR))
  GICON[t] &&
    (SHAPES[e] = (e) =>
      gpath(t, `transform="translate(1.3 1.3) scale(.0574)" fill="${e}" stroke="#000" stroke-width="32" stroke-linejoin="round"`));
for (const e in _iconCache) delete _iconCache[e];
const GI_NAMES = {
  lorc: "Lorc",
  delapouite: "Delapouite",
  "carl-olsen": "Carl Olsen",
  irongamer: "Irongamer",
  willdabeast: "Willdabeast",
  lucasms: "Lucas",
  zeromancer: "Zeromancer",
};
VIEWS.settings = ((e) =>
  function () {
    return (
      e() +
      `<div class="panel small muted">🎨 Skill and equipment icons from <b>game-icons.net</b> by ${GICON_AUTHORS.map((e) => GI_NAMES[e] || e).join(", ")}, used under CC BY 3.0.</div>`
    );
  })(VIEWS.settings);
//# sourceURL=ext94.js
