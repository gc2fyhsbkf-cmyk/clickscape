"use strict";
const PZ_V = 1,
  PZ_ART = {
    bone_lord: { w: 444, h: 487, fy: 474, fx: 250, cloth: 1 },
    goblin_warchief: { w: 409, h: 471, fy: 457, fx: 298, cloth: 0.5 },
    swamp_hag: { w: 441, h: 464, fy: 447, fx: 261, cloth: 1 },
    rust_colossus: { w: 454, h: 495, fy: 474, fx: 268, cloth: 0.2, heavy: 1 },
  },
  PZ_IMG = {};
function pzImg(t) {
  let e = PZ_IMG[t];
  return e
    ? e.complete && e.naturalWidth
      ? e
      : null
    : ((e = PZ_IMG[t] = new Image()),
      (e.decoding = "async"),
      (e.onerror = () => {
        ((e.onerror = null), (e.src = artURL(`art/m/${t}.webp`) + "&r=" + Date.now()));
      }),
      (e.src = artURL(`art/m/${t}.webp`)),
      null);
}
const pzHTML = (t, e) => `<div class="bz pz" data-pz="${t}"${e ? ` data-tint="${e}"` : ""}><canvas class="pz-c"></canvas></div>`,
  PZ_ECHO = { echo_bloodhall_vexra: "vexra" },
  pzEcho = (t) => PZ_ECHO[t] || (t.startsWith("echo_") ? t.slice(5) : null);
baBossSVG = ((t) =>
  function (e) {
    if (e && PZ_ART[e.id]) return pzHTML(e.id);
    const a = e && pzEcho(e.id);
    return a && PZ_ART[a] ? pzHTML(a, "#8a5ad8") : t.apply(this, arguments);
  })(baBossSVG);
const PZ_FAM = [
  [/demon|fiend|plaguespawn/, "f_demon"],
  [/\bimp\b/, "f_imp"],
  [/dragon|wyvern|drake/, "f_dragon"],
  [/vexra/, "vexra"],
  [/\bork\b/, ["f_ork", "goblin_warchief"]],
  [/goblin/, ["f_goblin", "goblin_warchief"]],
  [/colossus|titan|forgemaster/, "rust_colossus"],
  [/golem|sentinel|warden|shrine/, ["f_golem", "rust_colossus"]],
  [/gargoyle/, "f_gargoyle"],
  [/druid|ysolde|witch|hag\b/, "swamp_hag"],
  [/scarecrow|pumpkin/, "f_scarecrow"],
  [/mage|zealot|shaman|akhenon|seraph|maiden|snow queen/, "f_mage"],
  [/troll/, "f_troll"],
  [/ogre/, "f_ogre"],
  [/cyclops/, "f_cyclops"],
  [/minotaur/, "f_minotaur"],
  [/giant(?! spider| frog)/, "f_giant"],
  [/spider|soulweaver|vexra/, "f_spider"],
  [/crab|creeper|nibbler/, "f_crab"],
  [/wasp|blightwing/, "f_wasp"],
  [/scarab/, "f_scarab"],
  [/wolf|hound|stalker/, "f_hound"],
  [/bear/, "f_bear"],
  [/boar|baboon|beast/, "f_boar"],
  [/\bcow\b/, "f_cow"],
  [/banshee|spectre|wraith|ghost/, "f_wraith"],
  [/portal/, "f_portal"],
  [/dust devil|gaseous/, "f_devil"],
  [/frog/, "f_frog"],
  [/slug/, "f_slug"],
  [/ooze|blob|bloat|bloodtongue/, "f_ooze"],
  [/crawling hand/, "f_hand"],
  [/basilisk|thornback|lizard/, "f_basilisk"],
  [/swampjaw|sobekar|croc/, "f_croc"],
  [/archer/, "f_archer"],
  [/guard|knight/, "f_knight"],
  [/harpy/, "f_harpy"],
  [/\bbat\b/, "f_bat"],
  [/chicken/, "f_chicken"],
  [/goose/, "f_goose"],
  [/cockatrice/, "f_cockatrice"],
  [/skeleton/, "f_skeleton"],
  [/tidebreaker|serpent|snake/, "f_serpent"],
];
function pzFor(t) {
  if (!t) return null;
  if (PZ_ART[t.id]) return { id: t.id };
  const e = ((t.name0 || t.name) + " " + t.id).toLowerCase().replace(/^echo /, "");
  for (const [t, a] of PZ_FAM)
    if (t.test(e)) {
      const t = [].concat(a).find((t) => PZ_ART[t]);
      if (!t) return null;
      const n = "undefined" != typeof MA_COL && MA_COL.find(([t]) => t.test(e));
      return { id: t, tint: n ? n[1][0] : null };
    }
  return null;
}
maSVG = ((t) =>
  function (e) {
    try {
      if (e && !isArenaBoss(e)) {
        const t = pzFor(e);
        if (t) return pzHTML(t.id, t.tint);
      }
    } catch (t) {}
    return t.apply(this, arguments);
  })(maSVG);
const PZ_TINT = {};
function pzTinted(t, e, a) {
  const n = t + a;
  if (PZ_TINT[n]) return PZ_TINT[n];
  const o = document.createElement("canvas");
  ((o.width = e.naturalWidth), (o.height = e.naturalHeight));
  const i = o.getContext("2d");
  return (
    i.drawImage(e, 0, 0),
    (i.globalCompositeOperation = "color"),
    (i.globalAlpha = 0.42),
    (i.fillStyle = a),
    i.fillRect(0, 0, o.width, o.height),
    (i.globalAlpha = 1),
    (i.globalCompositeOperation = "destination-in"),
    i.drawImage(e, 0, 0),
    (PZ_TINT[n] = o)
  );
}
let PZ_HIT = 0;
splat = ((t) =>
  function (e, a) {
    return ("m" === e && a > 0 && (PZ_HIT = performance.now()), t.apply(this, arguments));
  })(splat);
const PZ_ST = new WeakMap(),
  pzWind = (t) =>
    t.contains("w-big")
      ? "big"
      : t.contains("w-melee")
        ? "melee"
        : t.contains("w-ranged")
          ? "ranged"
          : t.contains("w-magic")
            ? "magic"
            : null,
  pzAtk = (t) => (t.contains("a-melee") ? "melee" : t.contains("a-ranged") ? "ranged" : t.contains("a-magic") ? "magic" : null);
function pzDraw(t, e) {
  const a = t.parentElement,
    n = a?.dataset.pz,
    o = PZ_ART[n];
  if (!o) return;
  const i = pzImg(n);
  if (!i) return;
  const r = a.dataset.tint ? pzTinted(n, i, a.dataset.tint) : i,
    s = t.getBoundingClientRect();
  if (s.width < 4 || s.bottom < 0 || s.top > innerHeight) return;
  const c = Math.min(2, devicePixelRatio || 1),
    l = Math.round(s.width * c),
    p = Math.round(s.height * c);
  (t.width === l && t.height === p) || ((t.width = l), (t.height = p));
  let h = PZ_ST.get(t);
  h || PZ_ST.set(t, (h = { lean: 0, rise: 0, atk: null, atk0: -1e9, ph: 6 * Math.random() }));
  const d = a.classList,
    f = pzWind(d),
    g = pzAtk(d),
    _ = !!t.closest("#ba-boss, .b-mon");
  (g && g !== h.atk && (h.atk0 = e), (h.atk = g));
  const b = "melee" === f || "big" === f ? 1 : "ranged" === f ? 0.55 : 0,
    u = "magic" === f ? 1 : 0;
  ((h.lean += 0.12 * (b - h.lean)), (h.rise += 0.12 * (u - h.rise)));
  const m = (e - h.atk0) / 460,
    w = m >= 0 && m < 1 ? Math.sin(m * Math.PI) * ("melee" === h.atk ? 1 : 0.45) : 0,
    z = _ ? (e - PZ_HIT) / 260 : 9,
    y = z >= 0 && z < 1 ? 1 - z : 0,
    P = "big" === f ? Math.sin(e / 32) : 0,
    k = Math.min((0.94 * p) / o.h, (0.9 * l) / 1.7 / o.w),
    Z = 0.985 * p,
    A = 0.5 * l,
    T = t.getContext("2d");
  (T.setTransform(1, 0, 0, 1, 0, 0),
    T.clearRect(0, 0, l, p),
    (T.fillStyle = "rgba(0,0,0,.28)"),
    T.beginPath(),
    T.ellipse(A - w * o.w * 0.06 * k, Z - 2 * c, 0.3 * o.w * k, 0.025 * o.h * k, 0, 0, 7),
    T.fill());
  const M = e / 1e3 + h.ph,
    v = o.heavy ? 0.5 : 1,
    x = Math.sin((2 * M * Math.PI) / 3.4),
    I = Math.sin((2 * M * Math.PI) / 4.4 + 0.6),
    C = 1 + 0.016 * x * v - 0.035 * h.lean + 0.025 * h.rise + 0.04 * w,
    R = (0.22 * -w * o.w + 1.5 * P) * k,
    L = 0.03 * -h.rise * o.h * k;
  for (let t = 0; t < o.h; t += 3) {
    const e = Math.max(0, Math.min(1, (o.fy - t) / o.fy)),
      a = Math.pow(e, 1.5);
    let n =
      0.012 * I * o.h * a * v +
      0.006 * (o.cloth || 0) * o.h * Math.sin(4.2 * M + 0.045 * t) * e * e +
      0.07 * h.lean * o.h * Math.pow(e, 1.2) -
      0.06 * w * o.h * Math.pow(e, 1.1) +
      0.05 * y * o.h * a;
    const i = o.fy - (o.fy - t) * C,
      s = o.fy - (o.fy - t - 3) * C;
    T.drawImage(r, 0, t, o.w, Math.min(3, o.h - t), A - o.fx * k + n * k + R, Z - (o.fy - i) * k + L, o.w * k, (s - i) * k + 0.8);
  }
  y > 0 &&
    ((T.globalCompositeOperation = "source-atop"),
    (T.fillStyle = `rgba(255,255,255,${(0.55 * y).toFixed(3)})`),
    T.fillRect(0, 0, l, p),
    (T.globalCompositeOperation = "source-over"));
}
let PZ_RAF = 0,
  PZ_LAST = 0;
function pzLoop(t) {
  PZ_RAF = 0;
  const e = document.querySelectorAll("canvas.pz-c");
  if (e.length) {
    if (!document.hidden && t - PZ_LAST > 24) {
      PZ_LAST = t;
      for (const a of e)
        try {
          pzDraw(a, t);
        } catch (t) {}
    }
    PZ_RAF = requestAnimationFrame(pzLoop);
  }
}
const pzKick = () => {
  !PZ_RAF && document.querySelector("canvas.pz-c") && (PZ_RAF = requestAnimationFrame(pzLoop));
};
((render = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      pzKick();
    } catch (t) {}
    return e;
  })(render)),
  (liveUpdate = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        pzKick();
      } catch (t) {}
      return e;
    })(liveUpdate)),
  document.addEventListener("visibilitychange", () => {
    document.hidden || pzKick();
  }),
  setTimeout(() => {
    for (const t in PZ_ART) pzImg(t);
  }, 3e3));
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.bz.pz{position:relative;width:100%;height:100%;overflow:visible}\n.bz.pz .pz-c{position:absolute;top:0;bottom:0;left:-35%;width:170%;height:100%;pointer-events:none;filter:drop-shadow(0 0 0 rgba(0,0,0,0)) drop-shadow(0 0 0 rgba(0,0,0,0));transition:filter .3s,opacity .8s,transform .8s;transform-origin:50% 96%}\n.bz.pz.w-melee .pz-c,.bz.pz.w-big .pz-c{filter:drop-shadow(0 0 6px #ff3a2a) drop-shadow(0 0 14px rgba(255,40,30,.6))}\n.bz.pz.w-ranged .pz-c{filter:drop-shadow(0 0 6px #5ae05a) drop-shadow(0 0 14px rgba(60,220,60,.5))}\n.bz.pz.w-magic .pz-c{filter:drop-shadow(0 0 6px #5a9aff) drop-shadow(0 0 16px rgba(80,140,255,.6))}\n.bz.pz.dead .pz-c{transform:translateY(6%) rotate(7deg) scale(.96);opacity:.3}\n.ma .bz.pz{width:100%;height:100%}\n.mon:has(.bz.pz){filter:none!important}\n.b-pet .bz.pz,.ba-pet .bz.pz{width:100%;height:100%}"),
    document.head.appendChild(t));
}
try {
  for (const t in PZ_ART) delete BA_CACHE[t];
  for (const t in BA_CACHE) t.startsWith("m_") && delete BA_CACHE[t];
  ((UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext142zzv.js
