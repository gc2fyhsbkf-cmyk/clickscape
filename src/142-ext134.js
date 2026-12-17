"use strict";
const RES = { ph: {}, last: 0 },
  RES_CYCLE = 3,
  resAct = (t) => ACTIONS[S.target?.[t]],
  lerpHex = (t, e, a) => {
    const p = (t) => [1, 3, 5].map((e) => parseInt(t.slice(e, e + 2), 16)),
      r = p(t),
      i = p(e);
    return (
      "#" +
      r
        .map((t, e) =>
          Math.round(t + (i[e] - t) * a)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
    );
  },
  TREE_LOOK = [
    [/magic/, "#2fb4c8", "round", "#8a7a9a"],
    [/mapleleaf/, "#1e4a2a", "round", "#5a3a28"],
    [/maple/, "#d8642a", "round", "#6a4426"],
    [/willow/, "#6aa83a", "droop", "#6a5434"],
    [/oak/, "#2a5a2e", "cone", "#5a3a1e"],
    [/redwood|teak|mahogany/, "#3a6a2a", "round", "#7a3a24"],
    [/elder|ancient/, "#4a7a8a", "round", "#4a4038"],
  ];
function resTree(t, e) {
  const a = Object.keys(t.out || {})[0] || "logs",
    r = TREE_LOOK.find(([t]) => t.test(a)) || [0, "#3a7a2e", "round", "#6a4426"],
    [, i, s, c] = r,
    l = e > 0.82 ? (e - 0.82) / 0.18 : 0,
    o = 7 * Math.min(1, e / 0.82);
  return (
    `<ellipse cx="34" cy="61" rx="16" ry="2.4" fill="#000" opacity=".35"/><rect x="29" y="52" width="10" height="9" fill="${c}" stroke="#120d08" stroke-width="1.2"/><g style="transform-origin:34px 52px;transform:rotate(${84 * l}deg);opacity:${l > 0.85 ? 1 - (l - 0.85) / 0.15 : 1}"><rect x="29" y="30" width="10" height="23" fill="${c}" stroke="#120d08" stroke-width="1.2"/>${"cone" === s ? `<path d="M34 6 L50 34 L18 34 Z" fill="${i}" stroke="#120d08" stroke-width="1.2"/><path d="M34 0 L46 22 L22 22 Z" fill="${lerpHex(i, "#ffffff", 0.12)}" stroke="#120d08" stroke-width="1.2"/>` : "droop" === s ? `<ellipse cx="34" cy="20" rx="18" ry="14" fill="${i}" stroke="#120d08" stroke-width="1.2"/><path d="M20 22 Q18 36 22 40 M28 26 Q27 38 30 42 M40 26 Q41 38 38 42 M48 22 Q50 36 46 40" stroke="${lerpHex(i, "#000000", 0.2)}" stroke-width="2.4" fill="none"/>` : `<circle cx="27" cy="22" r="11" fill="${i}" stroke="#120d08" stroke-width="1.2"/><circle cx="41" cy="20" r="12" fill="${i}" stroke="#120d08" stroke-width="1.2"/><circle cx="34" cy="12" r="11" fill="${lerpHex(i, "#ffffff", 0.1)}" stroke="#120d08" stroke-width="1.2"/>${/magic/.test(a) ? '<circle cx="30" cy="16" r="1.4" fill="#e8ffff"/><circle cx="42" cy="24" r="1.2" fill="#e8ffff"/>' : ""}`}</g>` +
    (o > 0.4 && l < 0.2
      ? `<path d="M29 ${53 - o / 2} L${29 + o} 53 L29 ${53 + o / 3}" fill="#e8c890" stroke="#120d08" stroke-width=".8"/>`
      : "") +
    (e > 0.05 && 0 === l
      ? `<circle cx="${24 - ((37 * e) % 3)}" cy="${50 + ((53 * e) % 4)}" r=".9" fill="#e8c890"/><circle cx="${22 - ((71 * e) % 4)}" cy="${47 + ((29 * e) % 5)}" r=".7" fill="#e8c890"/>`
      : "")
  );
}
function resRock(t, e) {
  const a = Object.keys(t.out || {}).find((t) => "coal" !== t) || Object.keys(t.out || {})[0],
    r = ITEMS[a]?.tint || "#8a8a8a",
    i = 1 - 0.48 * Math.min(1, e / 0.9),
    c = 1 - (e > 0.9 ? (e - 0.9) / 0.1 : 0),
    chunk = (t, a, r) => (e > t ? "" : `<path d="M${a} ${r} l4 -3 l3 3 l-2 3 Z" fill="#6e6152" stroke="#120d08" stroke-width=".8"/>`),
    d = [0.2, 0.4, 0.6, 0.8]
      .map((t, a) => {
        const r = e - t;
        if (r < 0 || r > 0.12) return "";
        const i = r / 0.12;
        return `<path d="M0 0 l3 -2 l2 2 l-2 2 Z" fill="#6e6152" transform="translate(${34 + (a % 2 ? 1 : -1) * (6 + 16 * i)} ${40 - 10 * i + i * i * 22})" opacity="${1 - i}"/>`;
      })
      .join("");
  return `<ellipse cx="34" cy="61" rx="${18 * i + 2}" ry="2.4" fill="#000" opacity=".35"/><g style="transform-origin:34px 60px;transform:scale(${i});opacity:${c}"><path d="M14 60 L18 40 L30 30 L46 33 L54 46 L50 60 Z" fill="#6e6152" stroke="#120d08" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 40 L30 30 L46 33 L36 41 Z" fill="#8a7b69"/><circle cx="28" cy="47" r="3.6" fill="${r}" stroke="#120d08"/><circle cx="41" cy="50" r="3" fill="${r}" stroke="#120d08"/><circle cx="38" cy="38" r="2.4" fill="${r}" stroke="#120d08"/>${chunk(0.2, 48, 44)}${chunk(0.4, 16, 52)}${chunk(0.6, 42, 32)}</g>${d}`;
}
function resFish(t, e) {
  const a = t.spot?.[0]?.[0] || Object.keys(t.out || {})[0] || "raw_shrimp",
    r = performance.now() / 1e3,
    i = [0, 1, 2, 3]
      .map((t) => {
        const a = 50 - ((9 * r + 7 * t) % 16),
          i = 0.8 + 2 * e + 0.2 * t;
        return e < 0.8
          ? `<circle cx="${44 + 3 * Math.sin(2 * r + t)}" cy="${a}" r="${i.toFixed(1)}" fill="none" stroke="#cfefff" stroke-width=".8" opacity="${(0.4 + 0.6 * e).toFixed(2)}"/>`
          : "";
      })
      .join(""),
    s = e >= 0.8 ? (e - 0.8) / 0.2 : -1,
    c =
      s >= 0
        ? `<g transform="translate(${44 - 32 * s} ${50 - 26 * Math.sin(s * Math.PI) + 6 * s}) rotate(${120 * s - 40})" opacity="${s > 0.92 ? (1 - s) / 0.08 : 1}"><g transform="scale(.42) translate(-16 -16)">${itemIcon(a).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g></g>`
        : "";
  return `<ellipse cx="44" cy="54" rx="${8 + 6 * e}" ry="${2 + e}" fill="none" stroke="#bfeaff" stroke-width="1" opacity=".6"/>${i}<g transform="translate(4 44)"><path d="M0 6 Q8 0 16 6 L15 18 Q8 20 1 18 Z" fill="#a8783a" stroke="#120d08" stroke-width="1.2"/><path d="M3 6 Q8 2 13 6" fill="none" stroke="#5a3a1e" stroke-width="1.2"/></g>${c}`;
}
const icoInner = (t, e, a, r, i = "") =>
  `<g transform="translate(${e} ${a}) scale(${r}) translate(-16 -16)" ${i}>${itemIcon(t).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>`;
function resRange(t, e) {
  const a = Object.keys(t.inp || {})[0],
    r = Object.keys(t.out || {})[0];
  if (!a || !r) return "";
  const i = performance.now() / 1e3,
    s = [0, 1, 2]
      .map((t) => {
        const a = (0.6 * i + t / 3) % 1;
        return `<circle cx="${30 + 6 * t + 2 * Math.sin(i + t)}" cy="${34 - 22 * a}" r="${2 + 3 * a}" fill="#fff" opacity="${(0.35 * (1 - a) * (0.3 + e)).toFixed(2)}"/>`;
      })
      .join("");
  return (
    '<rect x="10" y="44" width="48" height="16" rx="2" fill="#3a3432" stroke="#120d08" stroke-width="1.4"/><path d="M14 44 L54 44" stroke="#8a8a92" stroke-width="2"/><path d="M14 40 L54 40 M18 40 L18 44 M50 40 L50 44" stroke="#5a5a62" stroke-width="1.6"/><ellipse cx="34" cy="50" rx="18" ry="5" fill="#ff7a1a" opacity=".35"/>' +
    icoInner(a, 34, 32, 0.75, `opacity="${(1 - e).toFixed(2)}"`) +
    icoInner(r, 34, 32, 0.75, `opacity="${e.toFixed(2)}"`) +
    s
  );
}
function resAltar(t, e) {
  const a = Object.keys(t.inp || {})[0];
  if (!a) return "";
  const r = 18 * Math.min(1, e / 0.85),
    i = e > 0.85 ? (e - 0.85) / 0.15 : 0;
  return (
    `<rect x="12" y="46" width="44" height="14" fill="#8a8478" stroke="#120d08" stroke-width="1.4"/><rect x="9" y="42" width="50" height="5" fill="#a8a294" stroke="#120d08"/><ellipse cx="34" cy="${36 - r}" rx="${10 + 8 * e}" ry="${6 + 6 * e}" fill="#fff4b0" opacity="${(0.15 + 0.45 * e) * (1 - i)}"/>` +
    icoInner(a, 34, 34 - r, 0.72 * (1 - 0.8 * i), `opacity="${(1 - i).toFixed(2)}"`) +
    (i ? `<circle cx="34" cy="16" r="${2 + 10 * i}" fill="none" stroke="#fff4b0" stroke-width="1.2" opacity="${1 - i}"/>` : "")
  );
}
function resFurnace(t, e) {
  const a = Object.keys(t.inp || {}),
    r = Object.keys(t.out || {})[0];
  if (!r) return "";
  return (
    `<path d="M8 60 L8 26 Q34 4 60 26 L60 60 Z" fill="#6a3a28" stroke="#120d08" stroke-width="1.6"/><path d="M8 34 L60 34 M8 46 L60 46 M20 26 L20 34 M48 26 L48 34 M14 34 L14 46 M34 34 L34 46 M54 34 L54 46" stroke="#3a1e14" stroke-width="1"/><path d="M20 60 L20 44 Q34 34 48 44 L48 60 Z" fill="#ffb02a"/><path d="M20 60 L20 44 Q34 34 48 44 L48 60 Z" fill="#fff0a0" opacity="${(0.35 + 0.4 * Math.sin(performance.now() / 260) * 0.5 + 0.3 * e).toFixed(2)}"/>` +
    (a[0] ? icoInner(a[0], 34, 52, 0.42, `opacity="${(1 - Math.min(1, e / 0.6)).toFixed(2)}"`) : "") +
    (e > 0.55 ? icoInner(r, 34 + 30 * (e - 0.55), 52, 0.48, `opacity="${Math.min(1, (e - 0.55) / 0.2).toFixed(2)}"`) : "")
  );
}
function resAnvil(t, e) {
  const a = Object.keys(t.inp || {})[0],
    r = Object.keys(t.out || {})[0];
  if (!r) return "";
  const i = (performance.now() / 420) % 1 < 0.18,
    s = Math.max(0, 1 - 1.1 * e);
  return (
    '<path d="M10 40 L56 40 L52 46 L40 48 L40 56 L48 60 L18 60 L26 56 L26 48 L16 46 Z" fill="#4a4a52" stroke="#120d08" stroke-width="1.6"/><path d="M10 40 L56 40" stroke="#8a8a92" stroke-width="1.4"/>' +
    (e < 0.7 && a
      ? icoInner(a, 33, 36, 0.5) + `<rect x="24" y="33" width="18" height="5" rx="1" fill="#ff8a2a" opacity="${(0.75 * s).toFixed(2)}"/>`
      : icoInner(r, 33, 30, 0.6, `opacity="${Math.min(1, (e - 0.7) / 0.15).toFixed(2)}"`)) +
    (i && e < 0.7
      ? '<circle cx="33" cy="34" r="6" fill="#ffd040" opacity=".5"/><path d="M27 30 l-3 -3 M39 30 l3 -3 M33 28 l0 -4" stroke="#ffd040" stroke-width="1.2"/>'
      : "")
  );
}
const RES_DRAW = { forest: resTree, mine: resRock, fish: resFish, range: resRange, altar: resAltar, furnace: resFurnace, anvil: resAnvil },
  resSVG = (t, e, a) => `<svg class="ico res-ico" viewBox="0 0 64 64" aria-hidden="true">${RES_DRAW[t](e, a) || ""}</svg>`;
function resStep() {
  const t = performance.now(),
    e = Math.min(0.5, (t - (RES.last || t)) / 1e3);
  if (((RES.last = t), "skill" !== UI.view)) return;
  const a = UI.curStation;
  if (!RES_DRAW[a]) return;
  const r = resAct(a),
    i = document.querySelector("#skscene .stage-icon");
  if (!r || !i) return;
  let s = !1;
  try {
    s = (M.rate?.[a] || 0) > 0 && !S.paused?.[a] && canMakeOne(r);
  } catch (t) {}
  const c = s ? Math.min(0.38, Math.max(0.06, M.rate[a] / Math.max(1, r.hp) / 3)) : 0;
  let l = (RES.ph[a] || 0) + c * e;
  (l >= 1 && (l -= 1),
    (RES.ph[a] = l),
    i.dataset.res !== r.id && ((i.dataset.res = r.id), i.classList.add("res-box")),
    (i.innerHTML = resSVG(a, r, l)));
}
((tapStation = ((t) =>
  function (e) {
    const a = t.apply(this, arguments);
    return (RES_DRAW[e] && (RES.ph[e] = Math.min(0.999, (RES.ph[e] || 0) + 0.07)), a);
  })(tapStation)),
  setInterval(() => {
    try {
      resStep();
    } catch (t) {}
  }, 110),
  (viewSkill = ((t) =>
    function () {
      const e = t(),
        a = UI.curStation,
        r = resAct(a);
      return RES_DRAW[a] && r
        ? e.replace(
            /<div class="stage-icon">[\s\S]*?<\/div><\/div>/,
            (t) => `<div class="stage-icon res-box" data-res="${r.id}">${resSVG(a, r, RES.ph[a] || 0)}</div></div>`,
          )
        : e;
    })(viewSkill)),
  Object.assign(SCENES, {
    mine: () =>
      '<rect x="0" y="0" width="400" height="120" fill="#2a2018"/><path d="M0 0 L150 30 L150 96 L0 120 Z" fill="#3a2e22"/><path d="M400 0 L250 30 L250 96 L400 120 Z" fill="#33281e"/><path d="M150 30 L250 30 L250 96 L150 96 Z" fill="#0c0906"/><path d="M150 30 L150 96 M250 30 L250 96 M150 30 L250 30" stroke="#6a4426" stroke-width="5"/><path d="M60 14 L60 110 M340 14 L340 110 M52 16 L348 16" stroke="#6a4426" stroke-width="6"/><path d="M120 120 L182 96 M280 120 L218 96 M140 112 L262 112 M160 104 L240 104" stroke="#7a6a5a" stroke-width="2"/>' +
      [
        [98, 46],
        [302, 46],
      ]
        .map(
          ([t, e]) =>
            `<circle class="sc-flick" cx="${t}" cy="${e}" r="26" fill="#ffc860" opacity=".25"/><rect x="${t - 4}" y="${e - 6}" width="8" height="11" rx="2" fill="#ffd27a" stroke="#120d08" stroke-width="1.2"/><path d="M${t} ${e - 6} L${t} ${e - 12}" stroke="#2a2018" stroke-width="1.4"/>`,
        )
        .join("") +
      [
        [30, 60, "#e8c040"],
        [120, 70, "#c8743a"],
        [370, 54, "#8ad8ff"],
        [280, 78, "#e8c040"],
      ]
        .map(([t, e, a], r) => `<circle class="sc-tw" style="animation-delay:-${0.6 * r}s" cx="${t}" cy="${e}" r="1.8" fill="${a}"/>`)
        .join(""),
    fish: () =>
      `<rect x="0" y="0" width="400" height="70" fill="#7ab8e0" opacity=".45"/>${scHills("#2a5a3a", "#1e4a30")}<rect x="0" y="74" width="400" height="46" fill="#1a5a86" opacity=".9"/><path class="sc-wave" d="M-40 86 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#8ad8ff" stroke-width="1.2" fill="none" opacity=".6"/><rect x="0" y="96" width="150" height="7" fill="#8a5a32" stroke="#120d08" stroke-width="1.2"/><path d="M0 99 L150 99" stroke="#5a3a1e" stroke-width=".8"/>` +
      [12, 60, 110, 146].map((t) => `<rect x="${t - 3}" y="100" width="6" height="22" fill="#5a3a1e" stroke="#120d08"/>`).join("") +
      '<path d="M380 120 Q382 90 378 76 M390 120 Q392 96 396 82" stroke="#3a6a2a" stroke-width="2.2" fill="none"/>',
    furnace: () =>
      '<rect x="0" y="0" width="400" height="120" fill="url(#scBrick)" opacity=".6"/><rect x="0" y="0" width="400" height="120" fill="#000" opacity=".25"/><circle class="sc-flick" cx="110" cy="80" r="80" fill="#ff8a2a" opacity=".22"/><ellipse cx="110" cy="104" rx="90" ry="10" fill="#ffb060" opacity=".25"/><rect x="300" y="0" width="26" height="60" fill="#4a281c" stroke="#120d08" stroke-width="2"/>' +
      [0, 1.3, 2.6]
        .map((t) => `<circle class="sc-smoke" style="animation-delay:-${t}s" cx="313" cy="0" r="8" fill="#8a8078" opacity=".5"/>`)
        .join(""),
    anvil: () =>
      `<rect x="0" y="0" width="400" height="120" fill="#1a1612"/><circle class="sc-flick" cx="330" cy="76" r="60" fill="#ff7a1a" opacity=".3"/><path d="M290 ${SC_G} L290 62 L370 62 L370 ${SC_G} Z" fill="#3a3432" stroke="#120d08" stroke-width="2"/><path d="M298 62 Q330 46 362 62" fill="#ff8a2a"/><path class="sc-flame" d="M318 62 Q320 48 326 44 Q330 52 334 44 Q340 50 342 62 Z" fill="#ffd040" opacity=".85"/><ellipse cx="110" cy="104" rx="90" ry="9" fill="#ff9a40" opacity=".18"/><path d="M190 22 L280 22" stroke="#5a3a1e" stroke-width="4"/><path d="M200 22 L200 52 M196 22 L204 22 M230 22 L230 50 M224 50 L236 50 M260 22 L262 54" stroke="#9a9aa2" stroke-width="3" stroke-linecap="round"/>` +
      [0, 0.5, 1.1, 1.6]
        .map(
          (t, e) =>
            `<circle class="sc-spark" style="animation-delay:-${t}s;--sx:${(e % 2 ? 1 : -1) * (8 + 5 * e)}px" cx="330" cy="58" r="1.6" fill="#ffd040"/>`,
        )
        .join(""),
    craft: () =>
      `<path d="M160 ${SC_G} L160 40 M380 ${SC_G} L380 40" stroke="#5a3a1e" stroke-width="5"/><path d="M150 42 L170 18 L370 18 L390 42 Z" fill="#a8302a" stroke="#120d08" stroke-width="1.6"/>` +
      [190, 230, 270, 310, 350].map((t) => `<path d="M${t} 18 L${t - 4} 42" stroke="#f0e8d0" stroke-width="10" opacity=".75"/>`).join("") +
      '<rect x="160" y="70" width="220" height="10" fill="#7a5a3a" stroke="#120d08" stroke-width="1.4"/><g transform="translate(205 70)"><circle cy="-12" r="11" fill="#9a9aa2" stroke="#120d08" stroke-width="1.4"/><circle cy="-12" r="3" fill="#5a5a62"/><path d="M-8 0 L-4 -10 M8 0 L4 -10" stroke="#5a3a1e" stroke-width="2.4"/></g><g transform="translate(320 46)"><path d="M-18 -4 L-18 24 M18 -4 L18 24 M-20 -4 L20 -4" stroke="#5a3a1e" stroke-width="3"/><path d="M-14 0 Q0 -2 14 0 L12 20 Q0 24 -12 20 Z" fill="#b8865a" stroke="#120d08" stroke-width="1.2"/></g>',
    fletch: () =>
      `<g transform="translate(340 58)"><circle r="24" fill="#f0e8d0" stroke="#120d08" stroke-width="1.6"/><circle r="17" fill="#c83a2a"/><circle r="11" fill="#f0e8d0"/><circle r="5" fill="#e8c040"/><path d="M-3 -2 L-26 -12 M4 5 L-20 15" stroke="#5a3a1e" stroke-width="1.6"/></g><path d="M340 82 L330 ${SC_G} M340 82 L350 ${SC_G}" stroke="#5a3a1e" stroke-width="3"/>` +
      [
        [170, 0],
        [182, 1],
        [194, 0],
        [176, -1],
        [188, -1],
      ]
        .map(
          ([t, e], a) =>
            `<circle cx="${t}" cy="${SC_G - 6 - (a > 2 ? 11 : 0)}" r="6" fill="#a8783a" stroke="#120d08" stroke-width="1.1"/><circle cx="${t}" cy="${SC_G - 6 - (a > 2 ? 11 : 0)}" r="2.4" fill="#d8b070"/>`,
        )
        .join("") +
      [240, 272]
        .map(
          (t) =>
            `<g transform="translate(${t} ${SC_G})"><path d="M-11 0 L-13 -24 L13 -24 L11 0 Z" fill="#6a4426" stroke="#120d08" stroke-width="1.3"/><path d="M-12 -16 L12 -16 M-11 -6 L11 -6" stroke="#3a2614" stroke-width="1.4"/>` +
            [-6, -2, 2, 6]
              .map(
                (t) =>
                  `<path d="M${t} -24 L${t + 1} -40" stroke="#c8a070" stroke-width="1.3"/><path d="M${t + 1} -40 l-2 -4 l4 0 Z" fill="#e8e0d0"/>`,
              )
              .join("") +
            "</g>",
        )
        .join(""),
    thieve: () =>
      [
        [210, "#c83a2a"],
        [330, "#3a6ac8"],
      ]
        .map(
          ([t, e]) =>
            `<path d="M${t - 40} ${SC_G} L${t - 40} 50 M${t + 40} ${SC_G} L${t + 40} 50" stroke="#5a3a1e" stroke-width="4"/><path d="M${t - 46} 50 L${t - 34} 30 L${t + 34} 30 L${t + 46} 50 Z" fill="${e}" stroke="#120d08" stroke-width="1.4"/><path d="M${t - 30} 30 L${t - 34} 50 M${t - 10} 30 L${t - 11} 50 M${t + 10} 30 L${t + 11} 50 M${t + 30} 30 L${t + 34} 50" stroke="#f0e8d0" stroke-width="5" opacity=".8"/><rect x="${t - 40}" y="70" width="80" height="10" fill="#7a5a3a" stroke="#120d08"/>`,
        )
        .join("") +
      [
        [152, "#3a7a3a"],
        [262, "#8a3a6a"],
        [384, "#c8a03a"],
        [292, "#3a5a9a"],
      ]
        .map(
          ([t, e], a) =>
            `<g class="sc-sway" style="animation-delay:-${0.6 * a}s"><path d="M${t - 3} ${SC_G} L${t - 2} ${SC_G - 9} M${t + 3} ${SC_G} L${t + 2} ${SC_G - 9}" stroke="#2a2018" stroke-width="2.6"/><rect x="${t - 5}" y="${SC_G - 22}" width="10" height="14" rx="3" fill="${e}" stroke="#120d08"/><circle cx="${t}" cy="${SC_G - 26}" r="4.2" fill="#e6b58c" stroke="#120d08"/></g>`,
        )
        .join("") +
      `<g transform="translate(372 ${SC_G})"><path d="M-3 0 L-2 -9 M3 0 L2 -9" stroke="#2a2018" stroke-width="2.6"/><rect x="-6" y="-24" width="12" height="16" rx="2" fill="#7a7a8a" stroke="#120d08"/><circle cy="-28" r="4.4" fill="#e6b58c" stroke="#120d08"/><path d="M-5 -30 Q0 -37 5 -30 Z" fill="#9a9aa2" stroke="#120d08" stroke-width=".8"/><path d="M8 -26 L8 -40" stroke="#9a9aa2" stroke-width="1.6"/></g>`,
    pasture: () =>
      `<rect x="0" y="0" width="400" height="60" fill="#6aa8d8" opacity=".35"/>${scCloud(220, 18, 0.9, 70)}${scHills("#4a7a2a", "#3a6a22")}<g transform="translate(330 ${SC_G})"><path d="M-30 0 L-30 -30 L0 -46 L30 -30 L30 0 Z" fill="#a8302a" stroke="#120d08" stroke-width="1.6"/><path d="M-10 0 L-10 -18 L10 -18 L10 0 Z M-10 -18 L10 0 M10 -18 L-10 0" stroke="#f0e8d0" stroke-width="1.6" fill="#7a2018"/></g>` +
      [
        [180, 0],
        [222, 1],
        [268, 0],
      ]
        .map(
          ([t, e], a) =>
            `<g class="sc-sway" style="animation-duration:${2.2 + 0.4 * a}s"><g transform="translate(${t} ${SC_G - 6})${e ? " scale(-1 1)" : ""}"><ellipse rx="10" ry="6.5" fill="#f2f0ea" stroke="#120d08" stroke-width="1.2"/><circle cx="-10" cy="-2" r="3.6" fill="#2a2420"/><path d="M-6 5 L-6 9 M6 5 L6 9" stroke="#2a2420" stroke-width="1.6"/></g></g>`,
        )
        .join("") +
      [
        [160, 1],
        [204, 0],
        [246, 1],
        [292, 0],
      ]
        .map(
          ([t, e], a) =>
            `<g class="sc-peck" style="animation-delay:-${0.5 * a}s"><g transform="translate(${t} ${SC_G - 3})${e ? " scale(-1 1)" : ""}"><ellipse rx="4.6" ry="3.6" fill="#f0e6d0" stroke="#120d08" stroke-width="1"/><circle cx="-4" cy="-3" r="2.2" fill="#f0e6d0" stroke="#120d08" stroke-width=".8"/><path d="M-6.2 -3 l-1.6 .6 l1.6 .6 Z" fill="#e8a020"/><path d="M-4 -5.6 l.8 -1.4 l.8 1.4" fill="#c83a2a"/></g></g>`,
        )
        .join(""),
    hunt: () =>
      `<rect x="0" y="0" width="400" height="60" fill="#8ac0d8" opacity=".35"/>${scHills("#4a6a2a", "#3a5a22")}` +
      [
        [180, 14],
        [260, 18],
        [370, 12],
      ]
        .map(([t, e]) => `<circle cx="${t}" cy="${SC_G - 0.6 * e}" r="${e}" fill="#2e4a1c"/>`)
        .join("") +
      [0, 4, 8]
        .map(
          (t) =>
            `<g class="sc-bird" style="animation-delay:-${t}s"><path d="M0 22 q6 -6 12 0 q6 -6 12 0" stroke="#141414" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`,
        )
        .join("") +
      [
        [230, "#ff6ab8"],
        [300, "#ffd040"],
        [345, "#7ad8ff"],
      ]
        .map(
          ([t, e], a) =>
            `<g class="sc-fly" style="animation-delay:-${1.1 * a}s"><g transform="translate(${t} 70)"><path d="M0 0 l-7 -5 l1 9 Z M0 0 l7 -5 l-1 9 Z" fill="${e}" stroke="#120d08" stroke-width=".8"/><path d="M0 -3 L0 4" stroke="#120d08" stroke-width="1.4"/></g></g>`,
        )
        .join(""),
    field: () =>
      `${scCloud(240, 20, 1, 60)}${scCloud(360, 34, 0.7, 80)}<circle cx="370" cy="20" r="10" fill="#fff4a0" opacity=".9"/>` +
      Array.from({ length: 5 }, (t, e) =>
        Array.from({ length: 11 }, (t, a) => {
          const r = 165 + 22 * a + (e % 2) * 11,
            i = 74 + 6 * e;
          return `<path d="M${r} ${i} q-3 -6 0 -9 q3 3 0 9 M${r} ${i} q3 -5 6 -6" stroke="#3a8a2a" stroke-width="1.6" fill="#5ab83a"/>`;
        }).join(""),
      ).join("") +
      `<g transform="translate(300 ${SC_G - 30})"><path d="M0 0 L0 30 M-12 8 L12 8" stroke="#6a4426" stroke-width="3"/><circle cy="-3" r="5" fill="#e8c890" stroke="#120d08"/><path d="M-7 -5 L7 -5 L4 -10 L-4 -10 Z" fill="#8a6a3a"/><path d="M-12 8 L-14 18 M12 8 L14 18" stroke="#c8a040" stroke-width="2"/></g>`,
    runealtar: () =>
      `<rect x="0" y="0" width="400" height="120" fill="#1a0e3a" opacity=".55"/>${scStars(18)}` +
      [
        [190, 44],
        [250, 56],
        [330, 48],
        [385, 58],
      ]
        .map(
          ([t, e]) =>
            `<path d="M${t - 10} ${SC_G} L${t - 8} ${SC_G - e} L${t + 8} ${SC_G - e - 4} L${t + 10} ${SC_G} Z" fill="#4e4a66" stroke="#120d08" stroke-width="1.4"/><circle class="sc-flick" cx="${t}" cy="${SC_G - e / 2}" r="12" fill="#b48aff" opacity=".3"/>`,
        )
        .join("") +
      ["ᚠ", "ᚱ", "ᛟ", "ᚨ"]
        .map(
          (t, e) =>
            `<text class="sc-glyph" style="animation-delay:-${0.9 * e}s" x="${215 + 45 * e}" y="${40 + (e % 2) * 12}" fill="#d8b8ff" font-size="18" font-weight="700" text-anchor="middle">${t}</text>`,
        )
        .join(""),
    sawmill: () =>
      `<rect x="220" y="80" width="170" height="12" fill="#6a4426" stroke="#120d08"/><g transform="translate(300 58)"><g class="sc-spin fast"><circle r="28" fill="#c8ccd4" stroke="#120d08" stroke-width="1.6"/>${Array.from(
        { length: 18 },
        (t, e) => {
          const a = (e * Math.PI) / 9;
          return `<path d="M${(28 * Math.cos(a)).toFixed(1)} ${(28 * Math.sin(a)).toFixed(1)} l${(6 * Math.cos(a + 0.6)).toFixed(1)} ${(6 * Math.sin(a + 0.6)).toFixed(1)}" stroke="#8a8e96" stroke-width="2.4"/>`;
        },
      ).join("")}<circle r="5" fill="#5a5e66"/></g></g><rect x="230" y="70" width="60" height="10" fill="#a8783a" stroke="#120d08"/>` +
      [0, 0.4, 0.8]
        .map(
          (t) => `<circle class="sc-spark" style="animation-delay:-${t}s;--sx:-${10 + 10 * t}px" cx="274" cy="74" r="1.6" fill="#e8c890"/>`,
        )
        .join("") +
      [0, 1, 2]
        .map(
          (t) =>
            `<circle cx="${180 + 4 * t}" cy="${SC_G - 7 - 9 * t}" r="8" fill="#a8783a" stroke="#120d08" stroke-width="1.2"/><circle cx="${180 + 4 * t}" cy="${SC_G - 7 - 9 * t}" r="3.4" fill="#d8b070"/>`,
        )
        .join(""),
  }));
const SC_OUT = new Set(["forest", "fish", "field", "pasture", "hunt", "thieve"]);
function scDaylight(t) {
  if (!SC_OUT.has(t)) return "";
  const e = new Date().getHours() + new Date().getMinutes() / 60;
  return e >= 5 && e < 8
    ? '<rect width="400" height="120" fill="#ffb070" opacity=".16"/>'
    : e >= 8 && e < 17
      ? "forest" === t
        ? '<rect width="400" height="70" fill="#cfe8ff" opacity=".22"/><path d="M40 0 L110 0 L190 120 L90 120 Z" fill="#fff6c0" opacity=".12"/>'
        : ""
      : e >= 17 && e < 20.5
        ? '<rect width="400" height="120" fill="#ff8040" opacity=".18"/>'
        : `<rect width="400" height="120" fill="#081030" opacity=".48"/>${scStars(12)}` +
          ("forest" === t
            ? `<g transform="translate(250 ${SC_G})"><circle class="sc-flick" cy="-10" r="40" fill="#ff9a40" opacity=".3"/><path d="M-12 0 L12 -5 M-12 -5 L12 0" stroke="#4a2c14" stroke-width="4.4" stroke-linecap="round"/><path class="sc-flame" d="M-8 -3 Q-9 -18 0 -28 Q9 -18 8 -3 Z" fill="#ff7a1a"/><path class="sc-flame f2" d="M-4 -3 Q-4 -12 0 -19 Q4 -12 4 -3 Z" fill="#ffd040"/></g>`
            : "");
}
{
  const t = sceneSVG;
  sceneSVG = function (e) {
    const a = t(e);
    return a ? a.replace('<rect x="150" y="0"', scDaylight(e) + '<rect x="150" y="0"') : a;
  };
}
viewSig = ((t) =>
  function () {
    return "skill" === UI.view ? t() + "|tod" + Math.floor((new Date().getHours() + 0.5) / 3) : t();
  })(viewSig);
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.res-box .res-ico{width:calc(64px - 22px * var(--cp, 0))!important;height:calc(64px - 22px * var(--cp, 0))!important;overflow:visible}\n.sk-sticky2 .sk-scene .stage-icon.res-box .res-ico{width:calc(64px - 22px * var(--cp))!important;height:calc(64px - 22px * var(--cp))!important}\n.sc-peck{transform-origin:50% 100%;animation:scPeck 1.8s ease-in-out infinite}@keyframes scPeck{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(-14deg)}90%{transform:rotate(0)}}"),
    document.head.appendChild(t));
}
try {
  ((UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext134.js
