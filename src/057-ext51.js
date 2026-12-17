"use strict";
function toolSVG(e, t) {
  const r = t || "#9a9aa2",
    s = "#120d08",
    o = "#6a4426",
    haft = (e, t = o) => `<rect x="-2" y="${-e}" width="4" height="${e + 8}" rx="2" fill="${t}" stroke="${s}" stroke-width="1.2"/>`;
  switch (e) {
    case "pickaxe":
      return haft(34) + `<path d="M-18 -30 Q0 -42 18 -30 L16 -27 Q0 -36 -16 -27 Z" fill="${r}" stroke="${s}" stroke-width="1.4"/>`;
    case "hatchet":
      return haft(32) + `<path d="M2 -32 Q16 -36 16 -24 Q16 -16 2 -20 Z" fill="${r}" stroke="${s}" stroke-width="1.4"/>`;
    case "mattock": {
      const e = "M2 8 L1 -28 Q1 -40 -8 -40 Q-14 -40 -14 -34";
      return `<path d="${e}" fill="none" stroke="${s}" stroke-width="6.4" stroke-linecap="round"/><path d="${e}" fill="none" stroke="${r}" stroke-width="3.6" stroke-linecap="round"/><path d="M2 8 L6 12" stroke="${s}" stroke-width="6.4" stroke-linecap="round"/><path d="M2 8 L6 12" stroke="${r}" stroke-width="3.6" stroke-linecap="round"/>`;
    }
    case "rod":
      return `<path d="M0 6 L0 -46" stroke="${s}" stroke-width="4" stroke-linecap="round"/><path d="M0 6 L0 -46" stroke="${"#9a9aa2" === r ? "#8a6a3a" : r}" stroke-width="2.4" stroke-linecap="round"/><path class="sk-line" d="M0 -46 Q14 -30 22 12" stroke="#e8e0c8" stroke-width=".9" fill="none"/>`;
    case "hammer":
      return haft(24) + `<rect x="-9" y="-30" width="18" height="10" rx="2" fill="#7a7a82" stroke="${s}" stroke-width="1.4"/>`;
    case "shovel":
      return haft(28) + `<path d="M-6 -28 L6 -28 L5 -38 Q0 -42 -5 -38 Z" fill="#7a7a82" stroke="${s}" stroke-width="1.3"/>`;
    case "pan":
      return `<rect x="-2" y="-14" width="4" height="18" rx="2" fill="#3a2a1a" stroke="${s}"/><ellipse cx="0" cy="-20" rx="12" ry="5" fill="#3a3a40" stroke="${s}" stroke-width="1.3"/>`;
    case "pestle":
      return `<rect x="-2.5" y="-20" width="5" height="24" rx="2.5" fill="#d8d0c0" stroke="${s}" stroke-width="1.2"/>`;
    case "knife":
      return `<rect x="-2" y="-4" width="4" height="10" rx="1.5" fill="#3a2a1a" stroke="${s}"/><path d="M-2 -4 L-2 -18 L2 -22 L2 -4 Z" fill="#c8c8d0" stroke="${s}" stroke-width="1.1"/>`;
    case "needle":
      return '<path d="M0 4 L0 -18" stroke="#c8c8d0" stroke-width="1.6"/><circle cx="0" cy="-18" r="1.4" fill="none" stroke="#c8c8d0"/>';
    case "saw":
      return `<rect x="-3" y="-4" width="6" height="10" rx="2" fill="${o}" stroke="${s}"/><path d="M-3 -4 L-3 -34 L5 -34 L5 -4 Z" fill="#b8b8c0" stroke="${s}" stroke-width="1.1"/><path d="M-3 -10 L-6 -12 L-3 -14 L-6 -16 L-3 -18 L-6 -20 L-3 -22 L-6 -24 L-3 -26 L-6 -28 L-3 -30" stroke="${s}" stroke-width=".8" fill="none"/>`;
    case "net":
      return (
        haft(26) +
        `<ellipse cx="0" cy="-34" rx="10" ry="8" fill="none" stroke="${s}" stroke-width="1.8"/><path d="M-8 -38 L8 -30 M-8 -30 L8 -38 M0 -42 L0 -26" stroke="#e8e0c8" stroke-width=".7"/>`
      );
    case "brush":
      return `<rect x="-2" y="-12" width="4" height="16" rx="2" fill="${o}" stroke="${s}"/><rect x="-4" y="-20" width="8" height="8" rx="2" fill="#d8b878" stroke="${s}"/>`;
    case "tinder":
      return `<rect x="-5" y="-8" width="10" height="8" rx="1.5" fill="#7a5a3a" stroke="${s}" stroke-width="1.2"/>`;
    case "volcanic":
      return `<circle cx="0" cy="-8" r="6" fill="#8ac8ff" stroke="${s}" stroke-width="1.2"/><circle cx="0" cy="-8" r="10" fill="#8ac8ff" opacity=".25"/>`;
    default:
      return "";
  }
}
const SK_POSE = {
  mine: ["pickaxe", "chop", "chips"],
  forest: ["hatchet", "chop", "wood"],
  dig: ["mattock", "chop", "chips"],
  fish: ["rod", "cast", "splash"],
  anvil: ["hammer", "chop", "sparks"],
  furnace: ["shovel", "stoke", "embers"],
  range: ["pan", "stir", "steam"],
  herb: ["pestle", "grind", "herbs"],
  craft: ["needle", "tap", "sparkle"],
  fletch: ["knife", "whittle", "wood"],
  fire: ["tinder", "strike", "embers"],
  runealtar: ["volcanic", "raise", "glow"],
  sawmill: ["saw", "saw", "wood"],
  workbench: ["hammer", "chop", "wood"],
  hunt: ["net", "swing", "leaf"],
  restore: ["brush", "tap", "dust"],
  altar: ["hand", "pray", "glow"],
  thieve: ["hand", "reach", "coin"],
  rooftop_course: ["hand", "run", "dust"],
  harbour: ["hand", "pray", "splash"],
};
function skillHeroSVG(e) {
  const [t, r] = SK_POSE[e] || ["hand", "tap"],
    s = STATIONS[e]?.tool && ITEMS[S.equip[STATIONS[e].tool]],
    o = toolSVG(t, s?.tint),
    a = "#e6b58c",
    i = a,
    l = "#120d08",
    n = Object.keys(OUTFITS).find((t) => OUTFITS[t][0] === STATIONS[e]?.skill),
    d = (
      "function" == typeof skillLookFor
        ? ITEMS[skillLookFor(STATIONS[e]?.skill, "body")]
        : n && (have(`${n}_top`) || S.costume?.[`${n}_top`]) && ITEMS[`${n}_top`]
    )
      ? "url(#hb)"
      : a,
    lim = (e) =>
      `<path d="${e}" stroke="${l}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" stroke="${d}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    h =
      "pray" === r
        ? `${lim("M58 58 L68 66 L70 54")}<circle cx="70" cy="52" r="4.5" fill="${i}" stroke="${l}" stroke-width="1.5"/>`
        : "raise" === r
          ? `${lim("M58 58 L70 48 L76 34")}<g transform="translate(76 34)">${o}</g><circle cx="76" cy="34" r="4.5" fill="${i}" stroke="${l}" stroke-width="1.5"/>`
          : "cast" === r
            ? `${lim("M58 58 L70 66 L80 62")}<g transform="translate(80 62) rotate(35)">${o}</g><circle cx="80" cy="62" r="4.5" fill="${i}" stroke="${l}" stroke-width="1.5"/>`
            : `${lim("M58 58 L66 74 L78 76")}<g transform="translate(78 76) rotate(${"chop" === r ? 20 : "saw" === r ? 90 : 60})">${o}</g><circle cx="78" cy="76" r="4.5" fill="${i}" stroke="${l}" stroke-width="1.5"/>`,
    k = Object.keys(OUTFITS).find((t) => OUTFITS[t][0] === STATIONS[e]?.skill);
  let f;
  HERO_LOOK = (t) => {
    if ("function" == typeof skillLookFor) return ["head", "body", "legs", "feet"].includes(t) ? skillLookFor(STATIONS[e]?.skill, t) : null;
    if (!k) return null;
    const r = OUTFIT_PIECES.find(([, e]) => e === t),
      s = r && `${k}_${r[0]}`;
    return s && ITEMS[s] && ((e) => have(e) > 0 || (S.costume?.[e] || 0) > 0 || Object.values(S.equip).includes(e))(s) ? s : null;
  };
  try {
    f = heroSVG();
  } finally {
    HERO_LOOK = null;
  }
  return f.replace(/<g class="h-arm[\s\S]*<\/g><\/svg>$/, `<g class="h-arm sk-${r}" style="transform-origin:58px 58px">${h}</g></svg>`);
}
((viewSkill = ((e) =>
  function () {
    const t = e(),
      r = UI.curStation;
    if (!r || SK_SKIP() || !STATIONS[r]) return t;
    const s = (M.rate?.[r] || 0) > 0;
    return t.replace(
      /<div class="stage-icon">([\s\S]*?)<\/div>/,
      (e, t) =>
        `<div class="sk-scene ${s ? "busy" : ""}" id="skscene"><div class="sk-hero" id="skhero">${skillHeroSVG(r)}${petHTML()}</div><div class="stage-icon">${t}</div></div>`,
    );
  })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view ? e() + "|sh" + ((M.rate?.[UI.curStation] || 0) > 0) + (S.follow?.id || "") : e();
    })(viewSig)));
const PART = {
  chips: ["#8a7a6a", "#5a4a3a"],
  wood: ["#a8783a", "#6a4426"],
  dirt: ["#7a5a3a", "#4a3420"],
  splash: ["#8ad8ff", "#ffffff"],
  sparks: ["#ffd040", "#ff8a1a"],
  embers: ["#ffb02a", "#ff4a0a"],
  steam: ["rgba(255,255,255,.7)", "rgba(220,220,220,.5)"],
  herbs: ["#5ad85a", "#2a8a3a"],
  sparkle: ["#fff6a0", "#ffffff"],
  glow: ["#8ac8ff", "#c080ff"],
  leaf: ["#5ac85a", "#a8d84a"],
  dust: ["#d8c8a0", "#a89878"],
  coin: ["#ffd040", "#e0b030"],
};
let skAnimT = 0;
function boot51() {
  (boot50(), (UI.force = !0), render());
}
tapStation = ((e) =>
  function (t, r, s) {
    const o = e.apply(this, arguments);
    try {
      if ("skill" !== UI.view) return o;
      const e = performance.now();
      if (e - skAnimT < 110) return o;
      skAnimT = e;
      const r = $("#skhero"),
        s = r?.querySelector(".h-arm"),
        a = $("#skscene .stage-icon"),
        i = $(".stage");
      if ((s && (s.classList.remove("act"), s.getBoundingClientRect(), s.classList.add("act")), a && i)) {
        const e = i.getBoundingClientRect(),
          r = a.getBoundingClientRect(),
          s = r.left - e.left + 0.4 * r.width,
          o = r.top - e.top + 0.5 * r.height,
          l = (SK_POSE[t] || [])[2],
          n = PART[l] || PART.dust,
          c = ["steam", "embers", "glow", "sparkle"].includes(l);
        for (let e = 0; e < 6; e++) {
          const t = document.createElement("i");
          ((t.className = "sk-p " + l),
            (t.style.left = s + "px"),
            (t.style.top = o + "px"),
            (t.style.background = n[e % 2]),
            t.style.setProperty("--dx", 50 * (Math.random() - 0.3) + "px"),
            t.style.setProperty("--dy", (c ? -20 - 30 * Math.random() : 40 * (Math.random() - 0.7)) + "px"),
            i.appendChild(t),
            setTimeout(() => t.remove(), 650));
        }
      }
    } catch (e) {}
    return o;
  })(tapStation);
//# sourceURL=ext51.js
