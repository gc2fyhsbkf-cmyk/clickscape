const PA_ST = {
    mine: {
      m_copper_ore: [10, 38],
      m_tin_ore: [41, 30],
      m_silver_ore: [72, 37],
      m_q_limestone: [19, 71],
      m_essence: [59, 70],
      m_coal: [9, 37],
      m_iron_ore: [40, 32],
      m_gold_ore: [70, 38],
      m_q_sandstone: [17, 70],
      m_q_marble: [56, 70],
      m_gem_rock: [9, 36],
      m_ruby_vein: [40, 30],
      m_diamond_vein: [71, 37],
      m_q_slate: [17, 65],
      m_alch_stone: [57, 64],
    },
    forest: {
      w_logs: [10, 35],
      w_oak_logs: [44, 33],
      w_ash_logs: [76, 36],
      w_willow_logs: [23, 64],
      w_elm_logs: [60, 65],
      w_cedar_logs: [10, 38],
      w_ironwood_logs: [43, 35],
      w_redwood_logs: [76, 38],
      w_maple_logs: [23, 70],
      w_mapleleaf_logs: [61, 71],
    },
    hunt: {
      h_swift: [9, 37],
      h_baby_imp: [42, 36],
      h_wagtail: [72, 37],
      h_hare: [37, 70, 1],
      h_heron: [54, 73],
      h_otter: [31, 38, 1],
      h_fox: [41, 35],
      h_wolf: [66, 38],
      h_bear: [51, 76, 1],
      h_eclectic_imp: [73, 70, 1],
    },
  },
  PA_LOOK = {
    mine: { h: 25, fx: ["#b9a58a", "#6f6458", "#d9c9a8"], reach: 0.42, ry: 0.12 },
    forest: { h: 24, fx: ["#c99a5b", "#8a5a2b", "#e2c08a"], reach: 0.4, ry: 0.42 },
    hunt: { h: 22, fx: ["#a9c56a", "#7a9a3a", "#c9b37a"], reach: 0.45, ry: 0.06 },
  },
  PA_ART = {
    mine: { frames: ["art/f/mine/pa0.webp", "art/f/mine/pa1.webp", "art/f/mine/pa2.webp"], ar: 0.8806, feet: 0.5409 },
    forest: { frames: ["art/f/forest/pa0.webp", "art/f/forest/pa1.webp", "art/f/forest/pa2.webp"], ar: 1.0871, feet: 0.6229 },
    hunt: { frames: ["art/f/hunt/pa0.webp", "art/f/hunt/pa1.webp", "art/f/hunt/pa2.webp"], ar: 0.9393, feet: 0.42 },
  },
  paFrames = (st) => {
    const A = PA_ART[st];
    if (A) return A;
    const F = FIELD[st]?.actor;
    if (!F) return null;
    const [[w1, h1], [w2, h2]] = F.size;
    return { frames: [F.frames[0], F.frames[0], F.frames[1]], ar: Math.max(w1 / h1, w2 / h2), hk: [1, 1, h2 / h1], feet: 0.5 };
  },
  PA_SW = {};
function paStrike(st) {
  const a = document.querySelector(`.pa-actor[data-pa="${st}"]`);
  if (!a) return;
  (a.classList.remove("sw"),
    a.offsetWidth,
    a.classList.add("sw"),
    clearTimeout(a._t),
    (a._t = setTimeout(() => a.classList.remove("sw"), 420)));
  const L = PA_LOOK[st],
    box = a.parentElement;
  box &&
    L &&
    setTimeout(() => {
      const r = a.getBoundingClientRect(),
        b = box.getBoundingClientRect(),
        flip = a.classList.contains("flip"),
        fx = r.left + r.width / 2 + (flip ? -1 : 1) * r.height * L.reach,
        fy = r.bottom - r.height * L.ry;
      for (let i = 0; i < 6; i++) {
        const c = document.createElement("i");
        ((c.className = "pa-chip"),
          (c.style.cssText = `left:${fx - b.left}px;top:${fy - b.top}px;background:${L.fx[i % L.fx.length]};--dx:${(flip ? -1 : 1) * (8 + 26 * Math.random())}px;--dy:${-(10 + 26 * Math.random())}px`),
          box.appendChild(c),
          setTimeout(() => c.remove(), 600));
      }
    }, 170);
}
((fieldHTML = ((o) =>
  function (st) {
    const h = o.apply(this, arguments);
    try {
      const F = FIELD[st],
        li = fieldLayerOf(st),
        P = PA_ST[st],
        L = PA_LOOK[st];
      if (!P || !F?.painted?.[li]) return h;
      const cur = fieldRoot(ACTIONS[S.target?.[st]])?.id,
        sp = P[cur],
        A = paFrames(st);
      if (!sp || !A) return h;
      const [x, y, flip] = sp,
        k = 0.75 + (0.5 * y) / 100,
        H = L.h * k,
        crew = (S.workers?.[st] || 0) > 0 && !S.paused,
        img = (i) => `<img class="pf pf${i}" src="${artURL(A.frames[i])}" style="height:${100 * (A.hk?.[i] || 1)}%" alt="">`,
        act = `<div class="pa-shadow" style="left:${x}%;top:${y}%;width:${(H * A.ar * 0.7 * 2) / 3}%"></div><div class="pa-actor ${flip ? "flip" : ""} ${crew ? "crew" : ""}" data-pa="${st}" style="left:${x}%;top:${y}%;height:${H}%;aspect-ratio:${A.ar};--fx:${A.feet}">${img(0)}${img(1)}${img(2)}</div>`;
      return h.replace(/(<div class="sfield painted[^>]*>)/, `$1${act}`);
    } catch (e) {
      return h;
    }
  })(fieldHTML)),
  (tapStation = ((o) =>
    function (st) {
      const r = o.apply(this, arguments);
      try {
        PA_ST[st] && requestAnimationFrame(() => paStrike(st));
      } catch (e) {}
      return r;
    })(tapStation)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".sfield.painted .pa-actor{position:absolute;transform:translate(calc(var(--fx) * -100%),-100%);pointer-events:none;z-index:2}\n.sfield.painted .pa-actor.flip{transform:translate(calc((1 - var(--fx)) * -100%),-100%) scaleX(-1)}\n.sfield.painted .pa-actor .pf{position:absolute;left:0;bottom:0;width:auto;opacity:0;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}\n.sfield.painted .pa-actor .pf0{opacity:1}\n.sfield.painted .pa-actor.crew .pf0{animation:paA 1.4s steps(1) infinite}.sfield.painted .pa-actor.crew .pf1{animation:paB 1.4s steps(1) infinite}.sfield.painted .pa-actor.crew .pf2{animation:paC 1.4s steps(1) infinite}\n@keyframes paA{0%{opacity:1}35%{opacity:0}75%{opacity:1}}@keyframes paB{0%{opacity:0}35%{opacity:1}55%{opacity:0}}@keyframes paC{0%{opacity:0}55%{opacity:1}75%{opacity:0}}\n.sfield.painted .pa-actor.sw .pf{animation:none!important;opacity:0}.sfield.painted .pa-actor.sw .pf1{animation:paSw1 .42s steps(1) forwards!important}.sfield.painted .pa-actor.sw .pf2{animation:paSw2 .42s steps(1) forwards!important}\n@keyframes paSw1{0%{opacity:1}40%{opacity:0}}@keyframes paSw2{0%{opacity:0}40%{opacity:1}}\n.sfield.painted .pa-shadow{position:absolute;aspect-ratio:3/1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(rgba(20,12,4,.55),rgba(20,12,4,0) 70%);pointer-events:none;z-index:1}\n.sfield.painted .fn{z-index:3}\n.sfield.painted .pa-chip{position:absolute;width:5px;height:5px;border-radius:1px;z-index:3;pointer-events:none;animation:paChip .6s ease-out forwards}\n@keyframes paChip{from{transform:translate(0,0)}60%{transform:translate(var(--dx),var(--dy))}to{transform:translate(calc(var(--dx) * 1.4),calc(var(--dy) * -0.2));opacity:0}}"),
    document.head.appendChild(s));
}
//# sourceURL=paactor.js
