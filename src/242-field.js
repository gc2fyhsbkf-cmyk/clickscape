"use strict";
const FIELD = {
  mine: {
    bg: "art/f/mine/bg.webp",
    ratio: 2,
    icon: "⛏️",
    noun: "rock",
    slots: [
      [11, 52],
      [17, 30],
      [21, 73],
      [29, 47],
      [33, 21],
      [37, 70],
      [45, 30],
      [53, 15],
      [64, 34],
      [69, 18],
      [71, 66],
      [78, 48],
      [85, 25],
      [88, 72],
    ],
    layerBg: [null, "art/f/mine/deep.webp"],
    layerSlots: [
      null,
      [
        [22, 46],
        [30, 32],
        [40, 26],
        [48, 40],
        [42, 60],
        [40, 75],
        [56, 56],
        [60, 40],
        [66, 30],
        [70, 52],
        [64, 72],
        [54, 78],
      ],
    ],
    desc: "Extract valuable ores and resources from the earth.",
    verb: "Mine",
    art: {
      m_copper_ore: ["copper"],
      m_tin_ore: ["tin"],
      m_essence: ["essence"],
      m_iron_ore: ["iron"],
      m_silver_ore: ["silver"],
      m_coal: ["coal"],
      m_gold_ore: ["gold"],
      m_gem_rock: ["gem"],
      m_bluesteel_ore: ["silver", "saturate(3) brightness(1.05)"],
      m_ancientmetal_ore: ["ancient"],
      m_volcanic_ore: ["volcanic"],
      m_magmatitan: ["volcanic", "brightness(1.25) saturate(1.3)"],
      m_alch_stone: ["alch"],
      m_dusk_ore: ["shadow"],
      m_primal_ore: ["goldsteel"],
      m_void_ore: ["void"],
      m_rift_crystal: ["rift"],
      m_ascended_ore: ["ascended"],
      m_exalted_ore: ["exalted"],
      m_divine_ore: ["divine"],
      m_eternal_ore: ["eternal"],
      m_godforged_ore: ["godforged"],
      m_starmetal_ore: ["starmetal"],
      m_voidsteel_ore: ["voidsteel"],
      m_primordial_ore: ["primordial"],
    },
    deepArt: ["coal", "iron", "silver", "essence", "gold", "tin", "copper", "gem"],
    actor: {
      frames: ["art/f/mine/miner1.webp", "art/f/mine/miner2.webp"],
      size: [
        [432, 833],
        [732, 600],
      ],
      h: 0.3,
    },
    layers: [
      ["⛏️ Upper mine", (a) => (a._s ?? 0) <= 4 && (a._L ?? 0) <= 99],
      ["🕳️ Deep mine", (a) => !((a._s ?? 0) <= 4 && (a._L ?? 0) <= 99)],
    ],
  },
  forest: {
    bg: "art/f/forest/bg.webp",
    ratio: 2,
    raw: 1,
    nodeW: 11,
    icon: "🪓",
    noun: "tree",
    slots: [
      [18, 35],
      [31, 34],
      [44, 36],
      [57, 34],
      [70, 36],
      [25, 57],
      [38, 56],
      [51, 58],
      [64, 56],
      [31, 79],
      [44, 80],
      [57, 79],
      [70, 78],
    ],
    desc: "Fell trees for logs, from humble oaks to legendary timber.",
    verb: "Chop",
    art: {
      w_logs: ["oak"],
      w_oak_logs: ["spruce"],
      w_ash_logs: ["ash"],
      w_elm_logs: ["elm"],
      w_cedar_logs: ["cedar"],
      w_ironwood_logs: ["ironwood"],
      w_redwood_logs: ["redwood"],
      w_willow_logs: ["pine"],
      w_maple_logs: ["birch"],
      w_mapleleaf_logs: ["maple"],
      w_magic_logs: ["magic"],
      w_elder_logs: ["elder"],
      w_emagic_logs: ["magic", "hue-rotate(60deg) brightness(1.15)"],
      w_starwood_logs: ["magic", "hue-rotate(70deg) saturate(1.3)"],
      w_ancient_starwood: ["elder", "hue-rotate(220deg) saturate(1.3)"],
      w_ascended_logs: ["birch", "sepia(.5) saturate(1.6) brightness(1.15)"],
      w_exalted_logs: ["maple", "hue-rotate(250deg) saturate(1.3)"],
      w_divine_logs: ["birch", "sepia(.9) saturate(2.2) brightness(1.2)"],
      w_eternal_logs: ["spruce", "hue-rotate(110deg) saturate(1.3) brightness(1.15)"],
      w_godforged_logs: ["maple", "saturate(1.8) brightness(.85) contrast(1.2)"],
      w_starmetal_logs: ["magic", "hue-rotate(40deg) brightness(.75) saturate(1.4)"],
      w_voidsteel_logs: ["ironwood", "hue-rotate(200deg) saturate(2) brightness(.75)"],
      w_primordial_logs: ["elder", "saturate(1.8) hue-rotate(-20deg)"],
    },
    deepArt: ["oak", "ash", "elm", "cedar"],
    actor: {
      frames: ["art/f/forest/jack1.webp", "art/f/forest/jack2.webp"],
      size: [
        [714, 620],
        [714, 620],
      ],
      h: 0.26,
      off: [1.5, 1],
    },
    layers: [
      ["🌳 Woodland", (a) => (a._s ?? 0) <= 4 && (a._L ?? 0) <= 99],
      ["🌲 Deep forest", (a) => !((a._s ?? 0) <= 4 && (a._L ?? 0) <= 99)],
    ],
  },
  fish: {
    bg: "art/f/fish/bg.webp",
    ratio: 2,
    raw: 1,
    ripple: 1,
    icon: "🎣",
    noun: "spot",
    slots: [
      [12, 52],
      [20, 44],
      [28, 52],
      [36, 45],
      [44, 41],
      [52, 46],
      [60, 40],
      [66, 32],
      [70, 42],
    ],
    layerSlots: [
      null,
      [
        [10, 50],
        [17, 44],
        [24, 40],
        [29, 52],
        [36, 45],
        [44, 41],
        [51, 46],
        [57, 41],
        [63, 35],
        [68, 28],
        [71, 42],
      ],
    ],
    desc: "Cast your line from the village pond out to the stormy sea.",
    verb: "Fish",
    art: {},
    actor: {
      frames: ["art/f/fish/fisher1.webp", "art/f/fish/fisher2.webp"],
      size: [
        [745, 620],
        [745, 620],
      ],
      h: 0.3,
      off: [2, 26],
    },
    layers: [
      ["🏞️ Shores", (a) => (a._s ?? 0) <= 4 && (a._L ?? 0) <= 99],
      ["🌊 Open sea", (a) => !((a._s ?? 0) <= 4 && (a._L ?? 0) <= 99)],
    ],
  },
};
UI.fieldLayer ||= {};
const fieldRoot = (a) => (a && (ACTIONS[VAR_OF?.[a.id]] || ACTIONS[a.variantOf])) || a,
  fieldNodes = (st) =>
    (STATION_ACTIONS[st] || []).filter(
      (a) => a && !a.retired && !a.star && !a.crate && !VAR_OF?.[a.id] && !a.variantOf && !a.fill && !a.pad,
    );
let FIELD_PREVIEW = 0;
const fieldOpen = (a, sk) => FIELD_PREVIEW || (!a._lock && a.lvl <= (LV[sk] || 1)),
  fName = (a) => (a?.name || "").replace(/^\p{Extended_Pictographic}️?\s*/u, "");
function fieldLayerOf(st) {
  const F = FIELD[st],
    cur = fieldRoot(ACTIONS[S.target?.[st]]);
  return (
    UI.fieldLayer[st] ??
    (cur
      ? Math.max(
          0,
          F.layers.findIndex(([, f]) => f(cur)),
        )
      : 0)
  );
}
function fieldShown(st, li) {
  const F = FIELD[st],
    sk = STATIONS[st].skill,
    L = fieldNodes(st).filter(F.layers[li][1]),
    key = (a) => [fieldOpen(a, sk) ? 0 : 1, a._lock ? (a._s ?? 0) : 0, a._L ?? 0];
  return (
    L.sort((a, b) => {
      const x = key(a),
        y = key(b);
      return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    }),
    L.slice(0, (F.layerSlots?.[li] || F.slots).length)
  );
}
function fieldHTML(st) {
  const F = FIELD[st],
    sk = STATIONS[st].skill,
    li = fieldLayerOf(st),
    shown = fieldShown(st, li),
    raw = F.layerSlots?.[li],
    slots = (raw || F.slots)
      .slice()
      .sort((a, b) => a[0] - b[0])
      .map(([x, y]) => (raw || F.raw ? [x, y] : [Math.round(10 * (6 + 0.82 * x)) / 10, Math.round(9 + 0.9 * y)])),
    curRoot = fieldRoot(ACTIONS[S.target?.[st]]);
  let nodes = "",
    actor = "",
    fogX = 101,
    lastOpen = 0;
  (shown.forEach((a, i) => {
    const [x, y] = slots[i],
      open = fieldOpen(a, sk),
      on = curRoot?.id === a.id;
    open ? (lastOpen = Math.max(lastOpen, x + 6)) : (fogX = Math.min(fogX, x - 7));
    const [img, filt] =
        F.art[a.id] || (F.deepArt ? [F.deepArt[i % F.deepArt.length], `hue-rotate(${(47 * i) % 360}deg) saturate(1.4)`] : []),
      lvTxt = a._lock ? `★${a._s}` : /^hx_[gf]_/.test(a.id) ? "House trophy" : `Lv ${a.lvl}`,
      pic = F.ripple
        ? `<span class="frip">${itemIcon(Object.keys(a.out || {})[0] || a.icon)}</span>`
        : `<img src="${artURL(`art/f/${st}/${img}.webp`)}" style="${filt ? `filter:${filt}` : ""}" alt="">`;
    if (
      ((nodes += open
        ? `<button class="fn ${F.ripple ? "rip" : ""} ${on ? "on" : ""}" style="left:${x}%;top:${y}%;${F.nodeW ? `width:${F.nodeW}%` : ""}" data-act="target" data-st="${st}" data-id="${a.id}">${pic}<span class="fn-lab"><b>${F.ripple ? fName(a).replace(/ Eel Spot$/, " Eels") : fName(a)}</b><small>${lvTxt}</small></span></button>`
        : `<div class="fn fog" style="left:${x}%;top:${y}%"><i class="fn-lock">🔒</i><span class="fn-lab"><small>${lvTxt}</small></span></div>`),
      on && F.actor)
    ) {
      const A = F.actor,
        [w1, h1] = A.size[0],
        [, h2] = A.size[1],
        [ox, oy] = A.off || [-3, -1];
      actor = `<div class="fa" style="left:${x + ox}%;top:${y + oy}%;height:${100 * A.h}%;aspect-ratio:${w1}/${h1}"><img class="fa1" src="${artURL(A.frames[0])}" style="height:100%" alt=""><img class="fa2" src="${artURL(A.frames[1])}" style="height:${(h2 / h1) * 100}%" alt=""></div>`;
    }
  }),
    (fogX = Math.max(fogX, lastOpen)));
  const fog = fogX < 100 ? `<div class="ffog" style="left:${Math.max(0, fogX)}%"><i></i><i></i><i></i></div>` : "";
  return `<div class="f-main">${F.layers.length > 1 ? `<div class="f-tabs">${F.layers.map(([l], i) => `<button class="chip ${i === li ? "on" : ""}" data-act="f-layer" data-st="${st}" data-id="${i}">${l}</button>`).join("")}</div>` : ""}<div class="field-scroll"><div class="sfield ${li && !F.layerBg?.[li] ? "deep" : ""}" style="background-image:url(${artURL(F.layerBg?.[li] || F.bg)})">${fog}${actor}${nodes}</div></div></div>`;
}
function fieldStock(st) {
  const sk = STATIONS[st].skill,
    seen = new Set();
  let h = "";
  for (const a of fieldNodes(st).filter((a) => fieldOpen(a, sk)))
    for (const o of [...Object.keys(a.out || {}), ...(a.spot || []).map((x) => x[0]), ...(a.thieve?.loot || []).map((x) => x[0])])
      !seen.has(o) &&
        ITEMS[o] &&
        (seen.add(o),
        (h += `<button class="fr-row" data-act="item" data-id="${o}">${itemIcon(o)}<span>${ITEMS[o].name}</span><b data-count="${o}">${fmt(have(o))}</b></button>`));
  return `<div class="fres panel"><h3>💰 Resources</h3><div class="fr-list">${h}</div></div>`;
}
((VIEWS.skill = ((orig) =>
  function () {
    const h = orig.apply(this, arguments),
      st = UI.curStation,
      F = FIELD[st];
    if (!F) return h;
    try {
      const t = document.createElement("template");
      t.innerHTML = h;
      const c = t.content,
        sk = STATIONS[st].skill,
        cur = ACTIONS[S.target?.[st]],
        root = fieldRoot(cur),
        head = c.querySelector(".skill-head"),
        stage = c.querySelector(".stage"),
        list = c.querySelector(".list"),
        hh = head
          ? `<div class="fhead panel">${head.querySelector(".back")?.outerHTML || ""}${head.querySelector(".sh-icon")?.outerHTML || ""}\n      <div class="fh-t"><h1>${SKILLS[sk].name}</h1><small>${F.desc || ""}</small></div>\n      <div class="fh-lv">Lv <b data-lvl="${sk}">${LV[sk]}</b>${head.querySelector(".rk")?.outerHTML || ""}</div>\n      <div class="fh-xp">${head.querySelector(".xpbar")?.outerHTML || ""}${head.querySelector(".next-unlock")?.outerHTML || ""}</div>\n      ${head.querySelector(".pin-btn")?.outerHTML || ""}${head.querySelector(".guide-btn")?.outerHTML || ""}</div>`
          : "",
        tier = (list?.querySelector(`.act-row[data-id="${root?.id}"]`) || list?.querySelector(`.act-row[data-id="${cur?.id}"]`), ""),
        sub = stage?.querySelector(".stage-sub")?.outerHTML || "",
        outId = Object.keys(cur?.out || {})[0],
        wt = (
          c.querySelector(".worker-row small, .worker-row .muted")?.textContent ||
          c.querySelector(".worker-row")?.textContent ||
          ""
        ).replace(/\s+/g, " "),
        g = (re) => (wt.match(re) || [])[1] || "–",
        stats = `<div class="fb-stats"><span>${F.icon} <b>${fmtD(M.rate?.[st] || 0)}</b> power/s</span><span>⏱️ <b>${g(/(~?[\d.,]+[KMB]?) xp\/min/)}</b> XP/min</span><span>⌛ <b>${g(/(~[^·]*?) to level/)}</b> to 99 with this crew</span><span>🪙 <b>${g(/wages\s*\S*?\s*([\d.,]+[KMB]?\/h)/)}</b> wages</span></div>`,
        bar = cur
          ? `<div class="fbar panel" data-tap="${st}">\n      <div class="fb-ico">${itemIcon(outId || cur.icon)}</div>\n      <div class="fb-info"><h2>${fName(cur)}</h2>${tier}<small>Lv ${cur.lvl} · ${(() => {
              try {
                let x = cur.xp * profXpMul(cur);
                return ("function" == typeof hrMult && (x *= hrMult(sk)), xpShow(sk, x));
              } catch (e) {
                return fmtD(cur.xp);
              }
            })()} XP per action</small></div>\n      ${stats}<div class="fb-prog"><div class="bar big"><i data-prog="${st}"></i></div>${sub}</div>\n      <button class="fb-go">${F.icon} ${/^(Bind|Work) /.test(fName(cur)) || (F.verb && fName(cur).startsWith(F.verb + " ")) ? "" : F.verb + " "}${fName(cur).replace(/ ×\d+$/, "")}</button></div>`
          : `<div class="fbar panel muted">Tap a ${F.noun} to start.</div>`;
      (head?.remove(),
        stage?.remove(),
        list?.remove(),
        c.querySelector(".quick-st")?.remove(),
        c.querySelectorAll(".ltabs").forEach((e) => e.remove()));
      const sticky = c.querySelector(".sk-sticky"),
        wrap = `<div class="fview">${hh}<div class="f-body">${fieldHTML(st)}${fieldStock(st)}</div>${bar}</div>`;
      return (
        sticky
          ? (sticky.insertAdjacentHTML("beforebegin", wrap),
            sticky.classList.remove("sk-sticky", "sk-sticky2"),
            sticky.classList.add("f-rest"))
          : c.prepend(document.createRange().createContextualFragment(wrap)),
        t.innerHTML
      );
    } catch (e) {
      return (console.warn("field", e), h);
    }
  })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="f-layer"]');
      b && (e.stopImmediatePropagation(), (UI.fieldLayer[b.dataset.st] = +b.dataset.id), (UI.force = !0), render());
    },
    !0,
  ));
let FIELD_SC = "";
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      document.body.classList.toggle("in-field", !!document.querySelector(".fview"));
      const sc = document.querySelector(".field-scroll"),
        on = sc?.querySelector(".fn.on"),
        k = UI.curStation + "|" + (S.target?.[UI.curStation] || "");
      sc &&
        on &&
        k !== FIELD_SC &&
        sc.scrollWidth > sc.clientWidth &&
        ((FIELD_SC = k), (sc.scrollLeft = on.offsetLeft - sc.clientWidth / 2));
    } catch (e) {}
    return r;
  })(render);
{
  const s = document.createElement("style");
  ((s.textContent =
    '\n.fview{display:grid;gap:8px;margin-bottom:8px}\n.fhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0}\n.fhead .sh-icon{width:52px;height:52px;display:grid;place-items:center;border:1px solid var(--edge-light);border-radius:8px;background:var(--stone-dark)}\n.fh-t{flex:1 1 180px;min-width:0}.fh-t h1{margin:0;font:700 1.7rem Georgia,serif;color:#f4e6c8;text-shadow:2px 2px 0 #000}.fh-t small{color:var(--muted)}\n.fh-lv{font:700 1.3rem Georgia,serif;color:var(--yellow);border:1px solid var(--edge-light);border-radius:8px;padding:4px 12px;background:var(--stone-dark)}\n.fh-xp{flex:1 1 260px;min-width:0}.fh-xp .next-unlock{font-size:.75rem;color:var(--muted)}\n.f-body{display:grid;grid-template-columns:1fr;gap:8px}\n@media (min-width:1000px){.f-body{grid-template-columns:minmax(0,1fr) 280px}.fres{max-height:calc((100vw - 260px - 280px) / 2 + 40px)}}\n.f-main{min-width:0}\n.field-scroll{overflow-x:auto;border-radius:12px;border:2px solid var(--edge-light);box-shadow:0 0 0 1px #000,0 6px 18px rgba(0,0,0,.5)}\n.sfield{position:relative;width:100%;min-width:760px;aspect-ratio:2/1;background-size:cover;background-position:center;overflow:hidden}\n.sfield.deep{filter:saturate(.75) brightness(.8) hue-rotate(-12deg)}\n.fn{position:absolute;transform:translate(-50%,-100%);width:9%;padding:0;border:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;z-index:2}\n.fn img{width:100%;display:block;filter:drop-shadow(0 4px 3px rgba(0,0,0,.55));transition:transform .15s}\n.fn:hover img{transform:scale(1.06)}\n.fn.on img{filter:drop-shadow(0 0 8px #ffcf4a) drop-shadow(0 0 3px #ffcf4a)}\n.fn-lab{margin-top:-4px;background:rgba(12,14,20,.86);border:1px solid #c89a3a;border-radius:7px;padding:1px 7px;color:#f4e6c8;font-size:clamp(9px,1.05vw,13px);line-height:1.15;white-space:nowrap;text-align:center;display:flex;flex-direction:column}\n.fn-lab small{color:#e8c070}.fn.on .fn-lab{border-color:#ffcf4a;box-shadow:0 0 6px #ffcf4a}.fn.on{z-index:4}\n.fn.fog{cursor:default;z-index:6;width:auto}.fn.fog .fn-lab{background:rgba(30,32,40,.9);border-color:#777}.fn-lock{font-style:normal;font-size:clamp(14px,1.8vw,24px);filter:drop-shadow(0 1px 2px #000)}\n.ffog{position:absolute;top:0;bottom:0;right:0;z-index:5;pointer-events:none;-webkit-mask-image:linear-gradient(to right,transparent,#000 22%);mask-image:linear-gradient(to right,transparent,#000 22%)}\n.ffog i{position:absolute;inset:-10% -20%;background:\n radial-gradient(28% 22% at 30% 25%,rgba(150,150,160,.9),transparent 70%),radial-gradient(30% 26% at 70% 35%,rgba(120,120,132,.95),transparent 70%),\n radial-gradient(32% 26% at 40% 70%,rgba(140,140,150,.9),transparent 70%),radial-gradient(30% 24% at 80% 80%,rgba(110,110,122,.95),transparent 70%),\n radial-gradient(40% 40% at 60% 55%,rgba(90,90,100,.95),transparent 75%),rgba(70,70,80,.55);animation:fogb 14s ease-in-out infinite alternate}\n.ffog i:nth-child(2){animation-duration:19s;animation-direction:alternate-reverse;opacity:.7;transform:scale(1.2)}\n.ffog i:nth-child(3){animation-duration:25s;opacity:.5;filter:blur(6px)}\n@keyframes fogb{from{transform:translateX(-4%) scale(1.05)}to{transform:translateX(4%) scale(1.12)}}\n.fa{position:absolute;transform:translate(-100%,-100%);pointer-events:none;z-index:3}\n.fa img{position:absolute;left:0;bottom:0;width:auto;filter:drop-shadow(0 4px 3px rgba(0,0,0,.5))}\n.fa .fa1{animation:fa1 .9s steps(1) infinite}.fa .fa2{animation:fa2 .9s steps(1) infinite}\n@keyframes fa1{0%{opacity:1}50%{opacity:0}}@keyframes fa2{0%{opacity:0}50%{opacity:1}}\n.f-tabs{display:flex;gap:6px;margin-bottom:6px}\n.fn.rip{width:8.5%}.frip{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:2/1;border-radius:50%;background:radial-gradient(closest-side,rgba(200,240,255,.35),rgba(120,200,255,.12) 60%,transparent);margin-bottom:2px}\n.frip::before,.frip::after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid rgba(235,250,255,.9);box-shadow:0 0 6px rgba(160,220,255,.6);animation:frip 2.2s ease-out infinite}\n.frip::after{animation-delay:1.1s}.frip .ico{width:46%;height:auto;aspect-ratio:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.6));animation:fbob 2.2s ease-in-out infinite}\n.fn.on .frip{background:radial-gradient(closest-side,rgba(255,220,120,.5),rgba(255,200,80,.15) 60%,transparent)}.fn.on .frip::before,.fn.on .frip::after{border-color:#ffd86a}\n@keyframes frip{from{transform:scale(.35);opacity:1}to{transform:scale(1.15);opacity:0}}@keyframes fbob{50%{transform:translateY(-12%)}}\n.fres{margin:0;display:flex;flex-direction:column;min-height:0}.fres h3{margin:0 0 6px}\n.fr-list{display:grid;grid-template-columns:1fr;gap:3px;overflow:auto}\n@media (max-width:999px){.fr-list{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}}\n.fr-row{display:flex;align-items:center;gap:8px;padding:4px 6px;border:1px solid rgba(232,192,96,.18);border-radius:6px;background:rgba(0,0,0,.2);color:var(--text);font:inherit;text-align:left}\n.fr-row .ico{width:30px;height:30px;flex:none}.fr-row span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fr-row b{color:var(--yellow);flex:none;margin-left:4px}\n.fbar{margin:0;display:flex;align-items:center;gap:12px;flex-wrap:wrap;border:2px solid var(--edge-light);cursor:pointer}\n.fb-ico .ico{width:64px;height:64px}.fb-info{flex:1 1 200px}.fb-info h2{margin:0;font:700 1.35rem Georgia,serif}.fb-info small{display:block;color:var(--muted)}\n.fb-prog{flex:2 1 260px;min-width:0}.fb-prog .stage-sub{font-size:.8rem;color:var(--muted)}\n.fb-go{font:700 1.15rem Georgia,serif;color:#2a1a04;padding:12px 22px;border-radius:10px;border:2px solid #7a5010;background:linear-gradient(#ffd86a,#e8a020);box-shadow:inset 0 1px 0 #fff4c0,0 3px 8px rgba(0,0,0,.5);cursor:pointer}\n.fb-go:active{transform:translateY(1px)}\n.f-rest .stage{display:none}\n.fhead{background:none!important;box-shadow:none!important;border:0!important;padding:4px 2px!important}\n.fh-lv{background:linear-gradient(#1c2434,#0e141e)!important;border:1px solid #c89a3a!important}\n.fh-xp{background:rgba(8,12,20,.6);border:1px solid rgba(160,122,48,.6);border-radius:8px;padding:5px 8px}\n.fh-xp .xpbar{height:16px}.fh-xp .xpbar i{background:linear-gradient(#7af08a,#2aa040)!important}\n.fb-stats{display:grid;grid-template-columns:auto auto;gap:4px 18px;padding:0 14px;border-left:1px solid rgba(160,122,48,.4);border-right:1px solid rgba(160,122,48,.4);font-size:.85rem;color:var(--muted)}\n.fb-stats b{color:var(--yellow)}\n.fbar{position:relative}.fb-prog{position:absolute;left:12px;right:12px;bottom:4px;flex:none}.fb-prog .bar{height:5px!important;margin:0}.fb-prog .stage-sub{display:none}\n.fbar{padding-bottom:16px!important}\n@media (min-width:1000px) and (orientation:landscape){\n .f-body{position:relative;display:block!important}\n .f-tabs{position:absolute;top:10px;left:12px;z-index:8;margin:0}\n .sfield{min-width:0!important}\n .fres{position:absolute!important;top:10px;right:10px;bottom:10px;width:270px;z-index:8;background:rgba(14,19,29,.88)!important;backdrop-filter:blur(2px)}\n .fbar{margin-top:-84px!important;margin-left:24px!important;margin-right:24px!important;z-index:9;background:linear-gradient(rgba(26,33,48,.96),rgba(14,19,29,.97))!important;border:2px solid #c89a3a!important}\n}\n@media (max-width:999px){.fhead{gap:6px}.fhead .sh-icon{width:40px;height:40px}.fh-t small{display:none}.fh-t{flex:1 1 auto}.fh-t h1{font-size:1.35rem}.fh-lv{font-size:1rem;padding:2px 8px}.fh-xp{order:9;flex-basis:100%}.fb-go{flex:1 1 100%}}'),
    document.head.appendChild(s));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=field.js
