"use strict";
const HR = { skin: "#e8b48a", skinL: "#f6cfa8", skinD: "#b9805a", hair: "#3a2416", hairL: "#6a4428", O: "#120d08" };
let HR_N = 0;
function hrDefs(r) {
  return `<linearGradient id="${r}sk" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${HR.skinL}"/><stop offset=".55" stop-color="${HR.skin}"/><stop offset="1" stop-color="${HR.skinD}"/></linearGradient><linearGradient id="${r}hr" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${HR.hairL}"/><stop offset=".6" stop-color="${HR.hair}"/><stop offset="1" stop-color="#1e120a"/></linearGradient><filter id="${r}fx" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2.2" stdDeviation="1.6" flood-color="#000" flood-opacity=".55"/></filter><radialGradient id="${r}spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd890" stop-opacity=".28"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>`;
}
const HR_FACE_OLD = `<ellipse cx="94" cy="41" rx="1.9" ry="2.4" fill="${OL}"/><ellipse cx="106" cy="41" rx="1.9" ry="2.4" fill="${OL}"/><path d="M95 49 Q100 52 105 49" stroke="${OL}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M90 35 L97 34 M103 34 L110 35" stroke="#5a3a1e" stroke-width="2" stroke-linecap="round"/>`,
  HR_HEAD_OLD = `<circle cx="100" cy="40" r="17.5" fill="#e6b58c" stroke="${OL}" stroke-width="2"/>`,
  HR_HAIR_OLD = `<path d="M82 38 Q82 18 100 18 Q120 18 118 38 Q114 28 106 30 Q100 24 92 30 Q86 28 82 38 Z" fill="#5a3a1e" stroke="${OL}" stroke-width="1.8"/>`,
  HR_HAIR_HAT_OLD = `<path d="M82 38 Q82 20 100 20 Q118 20 118 38 Z" fill="#5a3a1e" stroke="${OL}" stroke-width="1.5"/>`,
  hrHeadFront = (r) =>
    `<g class="hr-head"><path d="M81 40 Q78 36 80 33 Q83 32 84 36 Z M119 40 Q122 36 120 33 Q117 32 116 36 Z" fill="${HR.skinD}" stroke="${OL}" stroke-width="1.6"/><path d="M83 34 Q83 19 100 19 Q117 19 117 34 L117 42 Q116 52 108 57 Q100 61 92 57 Q84 52 83 42 Z" fill="url(#${r}sk)" stroke="${OL}" stroke-width="2.1" stroke-linejoin="round"/><path d="M88 50 Q92 58 100 59 Q108 58 112 50 Q110 56 100 57 Q90 56 88 50 Z" fill="#2a1a10" opacity=".22"/><path d="M108 36 Q113 42 111 52 Q115 46 115 38 Z" fill="${HR.skinD}" opacity=".45"/></g>`,
  hrFaceFront = () =>
    `<g class="hr-face"><g class="hr-eyes"><path d="M89.5 40 Q93.5 37.6 97.5 40 Q93.5 42.4 89.5 40 Z M102.5 40 Q106.5 37.6 110.5 40 Q106.5 42.4 102.5 40 Z" fill="#fff8ec" stroke="${OL}" stroke-width="1"/><circle cx="94.2" cy="40" r="1.6" fill="#2c6a8a"/><circle cx="106.8" cy="40" r="1.6" fill="#2c6a8a"/><circle cx="94.2" cy="40" r=".8" fill="${OL}"/><circle cx="106.8" cy="40" r=".8" fill="${OL}"/><circle cx="94.8" cy="39.4" r=".45" fill="#fff"/><circle cx="107.4" cy="39.4" r=".45" fill="#fff"/></g><path d="M88.5 36.2 L97.5 37.4 M102.5 37.4 L111.5 35.6" stroke="${HR.hair}" stroke-width="2.4" stroke-linecap="round"/><path d="M109 31.5 L106.5 36" stroke="#c87a62" stroke-width="1" stroke-linecap="round"/><path d="M100 41 L98.6 47.2 Q100 48.2 101.6 47.4" stroke="${HR.skinD}" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M95.5 51.6 Q100 53.2 105.2 50.4" stroke="${OL}" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`,
  hrHairFront = (r) =>
    `<path d="M82 37 Q79 20 92 15 Q100 11 110 15 Q121 20 118 37 Q116 29 112 26 Q113 31 110 33 Q108 25 100 24 Q101 28 97 30 Q95 25 90 27 Q87 31 82 37 Z" fill="url(#${r}hr)" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/><path d="M93 17 Q101 14 109 18" stroke="${HR.hairL}" stroke-width="1.4" fill="none" opacity=".8"/>`,
  hrHairHat = (r) =>
    `<path d="M83 37 Q83 25 92 22 Q100 20 108 22 Q117 25 117 37 Q113 30 107 31 Q100 27 93 31 Q87 30 83 37 Z" fill="url(#${r}hr)" stroke="${OL}" stroke-width="1.5"/>`,
  HR_TUNIC_OLD = `<path d="M92 68 L100 80 L108 68" stroke="${dshade("#9a8a62", -0.4)}" stroke-width="1.5" fill="none"/><path d="M77 132 L123 132 L123 140 L77 140 Z" fill="#4a3018" stroke="${OL}" stroke-width="1.2"/><rect x="96" y="131" width="8" height="10" rx="1" fill="#c8a040" stroke="${OL}"/>`,
  hrTunic = () =>
    `<path d="M80 70 L120 128 M120 70 L80 128" stroke="#5a3418" stroke-width="5" stroke-linecap="round"/><path d="M80 70 L120 128 M120 70 L80 128" stroke="#8a5a2e" stroke-width="2.6" stroke-linecap="round"/><circle cx="100" cy="99" r="3.6" fill="#d8b04a" stroke="${OL}" stroke-width="1.2"/><path d="M84 66 Q100 76 116 66 L114 74 Q100 82 86 74 Z" fill="#a8302a" stroke="${OL}" stroke-width="1.5"/><path d="M110 74 L116 92 L108 90 Z" fill="#8a2420" stroke="${OL}" stroke-width="1.3"/><path d="M76 130 L124 130 L123 140 L77 140 Z" fill="#3e2614" stroke="${OL}" stroke-width="1.3"/><rect x="95.5" y="129.5" width="9" height="11" rx="1.6" fill="#d8b04a" stroke="${OL}" stroke-width="1.2"/><rect x="98" y="132" width="4" height="6" fill="#3e2614"/><path d="M108 138 L120 138 L119 150 Q114 153 109 150 Z" fill="#6a4426" stroke="${OL}" stroke-width="1.3"/><path d="M109 142 L119 142" stroke="#3e2614" stroke-width="1.2"/>`;
dollSVG = ((r) =>
  function () {
    let e = r.apply(this, arguments);
    try {
      const r = "hr" + ++HR_N;
      ((e = e
        .split("M72 68 Q100 62 128 68 L123 142 Q100 150 77 142 Z")
        .join("M66 69 Q100 58 134 69 Q131 92 125 108 Q122 128 121 142 Q100 151 79 142 Q78 128 75 108 Q69 92 66 69 Z")),
        (e = e.replace(
          /(d="M(?:72 76 L62 112 L58 140|128 76 L138 112 L142 140)" fill="none" stroke="[^"]+" stroke-width=")([\d.]+)"/g,
          (r, e, t) => `${e}${+t + 6}"`,
        )),
        (e = e.replace(
          /(d="M(?:91 148 L89 192 L89 228|109 148 L111 192 L111 228)" fill="none" stroke="[^"]+" stroke-width=")([\d.]+)"/g,
          (r, e, t) => `${e}${+t + 4}"`,
        )),
        (e = e
          .replace(HR_HEAD_OLD, hrHeadFront(r))
          .split(HR_FACE_OLD)
          .join(hrFaceFront())
          .replace(HR_HAIR_OLD, hrHairFront(r))
          .replace(HR_HAIR_HAT_OLD, hrHairHat(r))
          .replace(HR_TUNIC_OLD, hrTunic())),
        (e = e
          .replace(/<defs>/, `<defs>${hrDefs(r)}`)
          .replace(
            /(<svg[^>]*>)(<defs>[\s\S]*?<\/defs>)/,
            `$1$2<ellipse cx="100" cy="244" rx="78" ry="16" fill="url(#${r}spot)"/><g class="hr-all" filter="url(#${r}fx)">`,
          )
          .replace(/<\/svg>$/, "</g></svg>")));
    } catch (r) {}
    return e;
  })(dollSVG);
const HR_SIDE_HEAD_RE =
    /<rect x="54" y="42" width="9" height="9" fill="[^"]*"\/><circle cx="59" cy="34" r="12" fill="#e6b58c" stroke="#120d08" stroke-width="1.8"\/><circle cx="65" cy="33" r="1.6" fill="#120d08"\/><path d="M70 36 L72 38 L70 39" stroke="#120d08" stroke-width="1.2" fill="none"\/>/,
  HR_SIDE_HAIR =
    '<path d="M47 33 Q47 20 59 21 Q70 21 70 29 Q62 26 56 30 Q52 36 50 40 Z" fill="#5a3a1e" stroke="#120d08" stroke-width="1.4"/>',
  hrHeadSide = (r) =>
    `<path d="M54 42 L63 42 L62 51 L55 51 Z" fill="${HR.skinD}" stroke="#120d08" stroke-width="1.2"/><path d="M48 34 Q48 22 60 22 Q70 22 71 31 L74 35 L71 37 Q71 42 68 45 Q64 48 58 47 Q50 46 48 38 Z" fill="url(#${r}sk)" stroke="#120d08" stroke-width="1.8" stroke-linejoin="round"/><path d="M53 36 Q50 33 52 31 Q55 31 55 35 Z" fill="${HR.skinD}" stroke="#120d08" stroke-width="1"/><path d="M62 41 Q66 46 70 42" fill="#2a1a10" opacity=".25"/><g class="hr-eyes"><path d="M63 31.6 Q66 30.2 68.4 31.8 Q66 33.4 63 31.6 Z" fill="#fff8ec" stroke="#120d08" stroke-width=".8"/><circle cx="66.6" cy="31.8" r="1" fill="#2c6a8a"/></g><path d="M62 28.6 L69 29.6" stroke="${HR.hair}" stroke-width="2" stroke-linecap="round"/><path d="M66 40.6 Q68.4 41.4 70.2 40" stroke="#120d08" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
  hrHairSide = (r) =>
    `<path d="M46 34 Q44 22 54 18 Q64 15 71 22 Q66 21 64 24 Q60 22 58 26 Q55 25 53 30 Q51 36 49 40 Z" fill="url(#${r}hr)" stroke="#120d08" stroke-width="1.4" stroke-linejoin="round"/><path d="M52 20 Q60 17 67 20" stroke="${HR.hairL}" stroke-width="1.1" fill="none" opacity=".8"/>`;
heroSVG = ((r) =>
  function () {
    let e = r.apply(this, arguments);
    try {
      const r = "hs" + ++HR_N;
      ((e = e.split("M47 52 Q58 48 68 54 L67 96 Q57 99 46 95 Z").join("M44 53 Q57 45 71 53 Q72 72 67 96 Q57 99 47 95 Q43 74 44 53 Z")),
        (e = e
          .replace(
            /(d="M(?:56 58 L64 76 L72 84|58 58 L66 74 L78 78|58 58 L72 66 L84 66|58 58 L70 70 L80 62)" stroke="#120d08" stroke-width=")([\d.]+)"/g,
            (r, e, t) => `${e}${+t + 2}"`,
          )
          .replace(
            /(d="M(?:56 58 L64 76 L72 84|58 58 L66 74 L78 78|58 58 L72 66 L84 66|58 58 L70 70 L80 62)" stroke="(?!#120d08)[^"]+" stroke-width=")([\d.]+)"/g,
            (r, e, t) => `${e}${+t + 2}"`,
          )),
        (e = e.replace(
          /(d="M(?:54 94 L48 112 L44 128|60 94 L66 112 L70 128)" stroke="[^"]+" stroke-width=")([\d.]+)"/g,
          (r, e, t) => `${e}${+t + 2}"`,
        )),
        (e = e.replace(HR_SIDE_HEAD_RE, hrHeadSide(r)).replace(HR_SIDE_HAIR, hrHairSide(r))),
        (e = e
          .replace(/<defs>/, `<defs>${hrDefs(r)}`)
          .replace(/(<svg[^>]*>)(<defs>[\s\S]*?<\/defs>)/, `$1$2<g class="hr-all" filter="url(#${r}fx)">`)
          .replace(/<\/svg>$/, "</g></svg>")));
    } catch (r) {}
    return e;
  })(heroSVG);
{
  const r = document.createElement("style");
  ((r.textContent =
    "\n@keyframes hrBreath{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-1.2px) scaleY(1.008)}}\n@keyframes hrBlink{0%,93%,100%{transform:scaleY(1)}95%,97%{transform:scaleY(.1)}}\nsvg.doll .hr-all,svg.hero-svg .hr-all{animation:hrBreath 3.6s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}\nsvg.doll .hr-eyes,svg.hero-svg .hr-eyes{animation:hrBlink 5.5s infinite;transform-origin:center;transform-box:fill-box}\n.doll-wrap{background:radial-gradient(ellipse at 50% 35%,rgba(255,215,140,.10),transparent 65%)}\n@media (prefers-reduced-motion:reduce){svg.doll .hr-all,svg.hero-svg .hr-all,svg.doll .hr-eyes,svg.hero-svg .hr-eyes{animation:none}}\n"),
    document.head.appendChild(r));
}
try {
  ((UI.force = !0), render());
} catch (r) {}
//# sourceURL=ext142zj.js
