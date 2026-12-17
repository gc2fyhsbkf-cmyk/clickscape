"use strict";
const CREW_COL = ["#d8c8a8", "#6ac86a", "#5aa8e8", "#b07ae8", "#e8b040", "#e85a5a", "#f4f4ff", "#40d8c8", "#ff8ad0", "#c8e84a"],
  crewN = (t) => {
    try {
      return Math.max(0, Math.min(S.workers?.[t] || 0, "function" == typeof extraOf ? extraOf(t) : 1e9));
    } catch (e) {
      return S.workers?.[t] || 0;
    }
  },
  CREW_TOOL = {
    mine: "pick",
    dig: "pick",
    forest: "axe",
    fish: "rod",
    anvil: "ham",
    workbench: "ham",
    furnace: "shovel",
    fire: "shovel",
    range: "pan",
    hunt: "net",
    field: "hoe",
    fletch: "knife",
    craft: "knife",
    herb: "pestle",
    sawmill: "push",
    altar: "pray",
    runealtar: "pray",
    pasture: "reach",
    thieve: "reach",
    rooftop_course: "run",
  };
function crewFig(t, e, r, a) {
  const o = 6 + 14 * t,
    n = (0.13 * t).toFixed(2),
    s =
      {
        pick: "M0 0 L0 -9 M-3 -8 Q0 -11 3 -8",
        axe: "M0 0 L0 -9 M0 -9 L3 -8 L3 -6 L0 -6",
        ham: "M0 0 L0 -7 M-2 -8 L2 -8",
        shovel: "M0 0 L0 -8 M-1.5 -8 L1.5 -8 L1 -11 L-1 -11 Z",
        rod: "M0 0 L0 -12",
        pan: "M0 0 L0 -3 M-3 -4 L3 -4",
        net: "M0 0 L0 -8 M0 -11 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0",
        hoe: "M0 0 L0 -9 L3 -9",
        knife: "M0 0 L0 -4",
        pestle: "M0 0 L0 -4",
      }[r] || "";
  return `<g transform="translate(${o} 17)"><circle cy="-13" r="2.3" fill="${e}" stroke="#120d08" stroke-width=".7"/><path d="M0 -10.5 L0 -5 M0 -5 L-2 0 M0 -5 L2 0" stroke="${e}" stroke-width="1.6" stroke-linecap="round"/><g class="cw-arm ${a ? "on" : ""} cw-${r}" style="animation-delay:-${n}s"><path d="M0 -9 L3.5 -7" stroke="${e}" stroke-width="1.4" stroke-linecap="round"/>${s ? `<path transform="translate(3.5 -7) rotate(60) scale(.72)" d="${s}" stroke="#c8b8a0" stroke-width="1" fill="none" stroke-linecap="round"/>` : ""}</g></g>`;
}
function crewStrip(t) {
  const e = crewN(t);
  if (!e) return "";
  const r = (M.rate?.[t] || 0) > 0 && !S.paused?.[t],
    a = Math.min(10, e),
    i = Math.floor((e - 1) / 10),
    o = ((e - 1) % 10) + 1,
    n = CREW_TOOL[t] || "reach",
    s = Array.from({ length: a }, (t, a) =>
      crewFig(a, CREW_COL[Math.min(CREW_COL.length - 1, e <= 10 ? 0 : a < o ? i : i - 1)], n, r),
    ).join("");
  return `<div class="crew-strip" title="${fmt(e)} ${STATIONS[t]?.worker || "worker"}${1 === e ? "" : "s"}"><svg viewBox="0 0 ${14 * a + 4} 18" width="${14 * a + 4}" height="18" aria-hidden="true">${s}</svg>${e > 10 ? `<small>×${fmt(e)}</small>` : ""}</div>`;
}
((VIEWS.skill = ((t) =>
  function () {
    const e = t(),
      r = UI.curStation;
    if (!r || !crewN(r)) return e;
    const a = document.createElement("template");
    a.innerHTML = e;
    const i = a.content.querySelector(`.stage[data-tap="${r}"]`) || a.content.querySelector(".stage");
    if (!i) return e;
    const o = i.querySelectorAll(".stage-sub"),
      n = o[o.length - 1];
    return n ? (n.insertAdjacentHTML("afterend", crewStrip(r)), a.innerHTML) : e;
  })(VIEWS.skill)),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view ? t() + "|cw" + crewN(UI.curStation) : t();
    })(viewSig)));
let ARM_UNTIL = 0;
resStep = function () {
  const t = performance.now(),
    e = Math.min(0.5, (t - (RES.last || t)) / 1e3);
  if (((RES.last = t), "skill" !== UI.view)) return;
  const r = UI.curStation;
  if (!RES_DRAW[r]) return;
  const a = resAct(r),
    i = document.querySelector("#skscene .stage-icon");
  if (!a || !i) return;
  let o = !1;
  try {
    o = (M.rate?.[r] || 0) > 0 && !S.paused?.[r] && canMakeOne(a);
  } catch (t) {}
  const n = o ? Math.min(0.38, Math.max(0.06, M.rate[r] / Math.max(1, a.hp) / RES_CYCLE)) : 0;
  let s = (RES.ph[r] || 0) + n * e;
  if ((s >= 1 && (s -= 1), (RES.ph[r] = s), LAYOUT[r] && i.classList.contains("res2box"))) {
    const e = LAYOUT[r].k,
      o = Math.floor(s * e);
    if (RES_STEP[r] !== o) {
      const e = void 0 === RES_STEP[r];
      RES_STEP[r] = o;
      const a = document.querySelector("#skhero .h-arm");
      !e &&
        a &&
        t >= ARM_UNTIL &&
        (a.classList.remove("act"),
        a.getBoundingClientRect(),
        a.classList.add("act"),
        (ARM_UNTIL = t + 1e3 * (parseFloat(getComputedStyle(a).animationDuration) || 0.4) + 60));
    }
    if ("thieve" === r) return;
    (i.dataset.res !== a.id && (i.dataset.res = a.id), (i.innerHTML = resSVG2(r, a, s)));
  } else i.innerHTML = resSVG(r, a, s);
};
const isHarpoon = () => /harpoon/i.test(ITEMS[S.equip?.rod]?.name || S.equip?.rod || "");
((toolSVG = ((t) =>
  function (e, r) {
    if ("harpoon" === e) {
      const t = RO_;
      return `<rect x="-1.6" y="-44" width="3.2" height="52" rx="1.5" fill="#6a4426" stroke="${t}" stroke-width="1"/><path d="M0 -44 L-4 -50 L0 -60 L4 -50 Z" fill="${r || "#9a9aa2"}" stroke="${t}" stroke-width="1.2"/><path d="M-4 -50 L-7 -46 M4 -50 L7 -46" stroke="${t}" stroke-width="1.4"/>`;
    }
    return t(e, r);
  })(toolSVG)),
  Object.defineProperty(POSE2, "fish", {
    configurable: !0,
    enumerable: !0,
    get: () =>
      isHarpoon() ? { tool: "harpoon", hand: [84, 78], tr: 128, a: "thrust" } : { tool: "rod", hand: [82, 66], tr: 40, a: "reel" },
  }),
  (viewSig = ((t) =>
    function () {
      return "skill" === UI.view && "fish" === UI.curStation ? t() + "|hp" + isHarpoon() : t();
    })(viewSig)),
  (LAYOUT.fish = { hero: [0, 56], res: [0, 0, 136, 46], k: 4 }),
  (DRAW2.fish = function (t, e, r, a) {
    const i = t.spot?.[0]?.[0] || outId(t) || "raw_shrimp",
      o = performance.now() / 1e3,
      n = LAYOUT.fish.k,
      s = stepq(e, n),
      c = e > (n - 1) / n ? (e - (n - 1) / n) * n : -1,
      l = isHarpoon(),
      h = l ? 62 : 100,
      d = a - 7,
      p = `<rect x="-2" y="${a - 4}" width="44" height="5" fill="#8a5a32" ${RK_(1.1)}/><path d="M8 ${a - 4} L8 ${a + 1} M22 ${a - 4} L22 ${a + 1} M36 ${a - 4} L36 ${a + 1}" stroke="#5a3a1e" stroke-width="1"/><path d="M38 ${a + 1} L38 ${a + 8} M26 ${a + 1} L26 ${a + 8}" stroke="#5a3a1e" stroke-width="2.4"/>`,
      $ = `<path d="M44 ${a - 1} q8 -2 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9adcff" stroke-width=".9" fill="none" opacity=".55"/>`,
      m =
        c < 0
          ? [0, 1, 2]
              .map(
                (t) =>
                  `<circle cx="${(h + 4 * Math.sin(2 * o + 2 * t)).toFixed(1)}" cy="${(d - ((8 * o + 5 * t) % 12)).toFixed(1)}" r="${(0.8 + 2 * s).toFixed(1)}" fill="none" stroke="#cfefff" stroke-width=".9" opacity="${(0.4 + 0.6 * s).toFixed(2)}"/>`,
              )
              .join("")
          : "",
      k =
        !l && c < 0
          ? `<path d="M37 4 Q${(37 + h) / 2} ${0.45 * a} ${h} ${d}" stroke="#e8e0d0" stroke-width=".7" fill="none" opacity=".85"/><circle cx="${h}" cy="${d - 1}" r="1.6" fill="#e84a3a"/>`
          : "",
      w = c >= 0 ? h - c * (h - 14) : 0,
      u = c >= 0 ? d - 24 * Math.sin(c * Math.PI) : 0;
    return (
      `${p}${$}<ellipse cx="${h}" cy="${d + 2}" rx="${6 + 6 * s}" ry="${1.6 + s}" fill="none" stroke="#bfeaff" stroke-width="1" opacity=".7"/>${m}${k}<g transform="translate(16 ${a - 15})"><path d="M0 4 Q6 -1 12 4 L11 11 Q6 12 1 11 Z" fill="#a8783a" ${RK_(1.1)}/><path d="M2 4 Q6 1 10 4" fill="none" stroke="#5a3a1e" stroke-width="1"/></g>` +
      (c >= 0 ? RIC(i, w, u, 12, c > 0.9 ? 10 * (1 - c) : 1) : "")
    );
  }),
  (RES_DRAW.fish = DRAW2.fish),
  (SCENES.fish = () =>
    `<rect x="0" y="0" width="400" height="70" fill="#7ab8e0" opacity=".45"/>${scHills("#2a5a3a", "#1e4a30")}<rect x="0" y="74" width="400" height="46" fill="#1a5a86" opacity=".9"/><path class="sc-wave" d="M-40 86 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#8ad8ff" stroke-width="1.2" fill="none" opacity=".6"/><path class="sc-wave s2" d="M-40 102 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#bfeaff" stroke-width="1" fill="none" opacity=".45"/><path d="M380 120 Q382 90 378 76 M390 120 Q392 96 396 82" stroke="#3a6a2a" stroke-width="2.2" fill="none"/>`),
  (DRAW2.fletch = function (t, e, r, a) {
    const i = inId(t),
      o = outId(t),
      n = LAYOUT.fletch.k,
      s = stepq(e, n),
      c = e > (n - 1) / n,
      l = 1.1 * s,
      h = Array.from(
        { length: Math.round(7 * s) },
        (t, e) =>
          `<path d="M${22 + ((37 * e) % 17) - 4} ${(a - 2 - (4 * l * ((53 * e) % 10)) / 10).toFixed(1)} q2 -2 3 0 q-1 2 -3 1" stroke="#f0d8a0" stroke-width=".9" fill="none"/>`,
      ).join("");
    return (
      `<rect x="4" y="${a - 16}" width="52" height="5" fill="#8a5a32" ${RK_(1.2)}/><path d="M10 ${a - 11} L10 ${a} M50 ${a - 11} L50 ${a}" stroke="#6a4426" stroke-width="3"/>` +
      (l > 0
        ? `<path d="M${22 - 9 * l} ${a} Q24 ${(a - 7 * l).toFixed(1)} ${26 + 9 * l} ${a} Z" fill="#d8b070" stroke="#8a6234" stroke-width=".7"/>${h}`
        : "") +
      (c ? RIC(o, 30, a - 22, 14) : RIC(i, 30, a - 22, 16 * (1 - 0.4 * s)))
    );
  }),
  (RES_DRAW.fletch = DRAW2.fletch));
const fTree = (t, e, r, a, i) =>
    `<path d="M${t} ${e} L${t} ${e - 0.32 * r}" stroke="${i}" stroke-width="${(0.09 * r).toFixed(1)}"/><path d="M${t} ${e - r} L${t + 0.3 * r} ${e - 0.45 * r} L${t + 0.22 * r} ${e - 0.45 * r} L${t + 0.36 * r} ${e - 0.22 * r} L${t - 0.36 * r} ${e - 0.22 * r} L${t - 0.22 * r} ${e - 0.45 * r} L${t - 0.3 * r} ${e - 0.45 * r} Z" fill="${a}"/>`,
  fRound = (t, e, r, a, i) =>
    `<path d="M${t} ${e} L${t} ${e - 0.45 * r}" stroke="${i}" stroke-width="${(0.1 * r).toFixed(1)}"/><circle cx="${t - 0.16 * r}" cy="${e - 0.6 * r}" r="${0.24 * r}" fill="${a}"/><circle cx="${t + 0.17 * r}" cy="${e - 0.62 * r}" r="${0.25 * r}" fill="${a}"/><circle cx="${t}" cy="${e - 0.82 * r}" r="${0.25 * r}" fill="${a}"/>`;
((SCENES.forest = () =>
  `<rect width="400" height="120" fill="#5a7a62" opacity=".55"/>${Array.from({ length: 16 }, (t, e) => fTree(27 * e - 6, 74, 30 + ((7 * e) % 12), "#4a6a52", "#3a4a3a")).join("")}<rect width="400" height="80" fill="#cfe0d0" opacity=".18"/>${Array.from({ length: 11 }, (t, e) => (e % 3 ? fTree : fRound)(40 * e + 12, 86, 46 + ((11 * e) % 16), "#2e5230", "#3a2a18")).join("")}<rect y="60" width="400" height="60" fill="#1a2a14" opacity=".12"/><ellipse cx="200" cy="112" rx="190" ry="16" fill="#5a7a3a" opacity=".55"/><ellipse cx="190" cy="114" rx="120" ry="9" fill="#7a9a4a" opacity=".45"/><path d="M90 0 L140 0 L210 116 L140 116 Z" fill="#fff6c0" opacity=".07"/>${[
    [-6, 120, 128],
    [26, 124, 96],
    [372, 122, 120],
    [404, 126, 136],
  ]
    .map(([t, e, r], a) => (a % 2 ? fRound : fTree)(t, e, r, "#16301a", "#24180e"))
    .join("")}` +
  [
    [110, 0],
    [240, 2.4],
    [330, 4.4],
  ]
    .map(([t, e]) => `<path class="sc-leaf" style="animation-delay:-${e}s" d="M${t} 10 q4 -4 8 0 q-4 4 -8 0 Z" fill="#a8d84a"/>`)
    .join("")),
  (SCENES.fire = () =>
    '<rect width="400" height="120" fill="url(#scBrick)" opacity=".5"/><rect width="400" height="120" fill="#0e0a08" opacity=".45"/><path d="M0 22 L400 22" stroke="#3a3a42" stroke-width="7"/><path d="M0 22 L400 22" stroke="#ff8a2a" stroke-width="2" opacity=".35" stroke-dasharray="6 8"/><path d="M0 34 L400 34" stroke="#4a4a52" stroke-width="4"/><g transform="translate(300 100)"><rect x="-44" y="-62" width="88" height="62" rx="18" fill="#5a5a62" stroke="#120d08" stroke-width="2"/><path d="M-44 -40 L44 -40 M-44 -18 L44 -18" stroke="#3a3a42" stroke-width="2"/>' +
    [-30, -10, 10, 30].map((t) => `<circle cx="${t}" cy="-51" r="1.6" fill="#8a8a92"/>`).join("") +
    '<rect x="-10" y="-78" width="20" height="18" fill="#4a4a52" stroke="#120d08" stroke-width="1.4"/><path d="M0 -78 L0 -56" stroke="#3a3a42" stroke-width="3"/><g transform="translate(-28 -30)"><circle r="9" fill="#f0e8d0" stroke="#120d08" stroke-width="1.4"/><path class="sc-gauge" d="M0 0 L5 -5" stroke="#c83a2a" stroke-width="1.6" stroke-linecap="round"/></g><circle class="sc-flick" cx="18" cy="-26" r="10" fill="#ff8a2a" opacity=".5"/><rect x="8" y="-34" width="20" height="16" rx="2" fill="#2a1a12" stroke="#120d08" stroke-width="1.4"/></g><g transform="translate(190 76)"><g class="sc-spin"><circle r="22" fill="none" stroke="#6a6a72" stroke-width="5"/><path d="M-22 0 L22 0 M0 -22 L0 22 M-15 -15 L15 15 M15 -15 L-15 15" stroke="#6a6a72" stroke-width="2.4"/></g><circle r="4" fill="#3a3a42" stroke="#120d08"/></g><path d="M212 76 L256 76" stroke="#5a5a62" stroke-width="3"/>' +
    [0, 1.2, 2.4]
      .map((t) => `<circle class="sc-steam" style="animation-delay:-${t}s" cx="300" cy="20" r="6" fill="#ddd" opacity=".35"/>`)
      .join("") +
    [
      [360, 0],
      [372, 1],
      [384, 0],
      [366, -1],
      [378, -1],
    ]
      .map(
        ([t], e) =>
          `<circle cx="${t}" cy="${SC_G - 5 - (e > 2 ? 9 : 0)}" r="5" fill="#8a5a32" stroke="#120d08" stroke-width="1"/><circle cx="${t}" cy="${SC_G - 5 - (e > 2 ? 9 : 0)}" r="2" fill="#c89a5a"/>`,
      )
      .join("")));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.st-scene .scw{display:none}\n.crew-strip{display:flex;align-items:center;gap:4px;margin-top:2px;height:18px;overflow:hidden}\n.crew-strip svg{flex:none;display:block}\n.crew-strip small{font-size:.7rem;opacity:.75}\n.cw-arm{transform-origin:0px -9px;transform-box:view-box}\n.cw-arm.on{animation:cwSwing .8s ease-in-out infinite}\n.cw-arm.on.cw-rod,.cw-arm.on.cw-pray{animation:cwBob 1.6s ease-in-out infinite}\n.cw-arm.on.cw-pan,.cw-arm.on.cw-push,.cw-arm.on.cw-knife,.cw-arm.on.cw-pestle{animation:cwSaw .6s ease-in-out infinite}\n@keyframes cwSwing{0%,100%{transform:rotate(-60deg)}45%{transform:rotate(25deg)}}\n@keyframes cwBob{50%{transform:rotate(-15deg)}}\n@keyframes cwSaw{50%{transform:translateX(1.5px)}}\n.sc-gauge{transform-origin:0 0;transform-box:view-box;animation:scGauge 3s ease-in-out infinite}\n@keyframes scGauge{50%{transform:rotate(40deg)}}\n.h-arm.act.p-ham{animation:pHam2 .44s cubic-bezier(.5,0,.3,1)} @keyframes pHam2{0%{transform:none}48%{transform:rotate(-110deg)}74%{transform:rotate(6deg)}86%{transform:rotate(-4deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-ham) .h-body{animation:bHam2 .44s ease} @keyframes bHam2{48%{transform:rotate(-4deg)}74%{transform:rotate(4deg) translateY(1px)}}\n.h-arm.act.p-thrust{animation:pThrust .42s cubic-bezier(.5,0,.3,1)} @keyframes pThrust{0%{transform:none}40%{transform:translate(-5px,-5px) rotate(-14deg)}70%{transform:translate(5px,4px) rotate(6deg)}100%{transform:none}}\n.hero-svg:has(.h-arm.act.p-thrust) .h-body{animation:bThrust .42s ease} @keyframes bThrust{40%{transform:rotate(-4deg)}70%{transform:rotate(7deg)}}\n@media (prefers-reduced-motion: reduce){.cw-arm.on,.sc-gauge{animation:none}}"),
    document.head.appendChild(t));
}
try {
  ((UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext140.js
