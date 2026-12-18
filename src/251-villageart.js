"use strict";
for (const [id] of HX_STONES) ((ITEM_ART[`${id}_block`] = { v: 1 }), (ITEM_ART[`${id}_slab`] = { v: 1 }));
for (const p of [
  "pine",
  "emagic",
  "starwood",
  "ancient_starwood",
  "ascended",
  "exalted",
  "divine",
  "eternal",
  "godforged",
  "starmetal",
  "voidsteel",
  "primordial",
])
  ITEM_ART[`${p}_plank`] = { v: 1 };
for (const [h] of HX_HOUSES)
  for (let s = 0; s <= 17; s++) {
    const [fin, raw] = hxTrophy(h, s);
    ((ITEM_ART[raw] = { as: `hx_raw_${h}` }), (ITEM_ART[fin] = { as: `hx_fin_${h}` }));
  }
try {
  for (const [id] of HX_STONES) FIELD.mine.art[`m_q_${id}`] = [`q_${id}`];
} catch (e) {}
try {
  ((FIELD.fish.slots = [
    [11, 49],
    [19, 59],
    [27, 48],
    [35, 58],
    [43, 46],
    [51, 57],
    [59, 45],
    [67, 56],
    [73, 41],
  ]),
    (FIELD.fish.layerSlots = [
      null,
      [
        [10, 49],
        [17, 59],
        [24, 47],
        [31, 58],
        [38, 46],
        [45, 57],
        [52, 45],
        [59, 56],
        [65, 44],
        [70, 54],
        [75, 38],
      ],
    ]));
} catch (e) {}
fieldHTML = ((o) =>
  function () {
    const h = o.apply(this, arguments),
      d = -Date.now() % 900;
    return h.replace(/(<img class="fa[12]" src="[^"]*" style=")/g, `$1animation-delay:${d}ms;`);
  })(fieldHTML);
const VA_PLOTS = {
    forge: [28, 33, 10],
    lodge: [53, 37, 10],
    dock: [83, 30, 10],
    farm: [19, 49, 12],
    works: [83, 49, 12],
    den: [18, 72, 13],
    sanct: [81, 72, 13],
    lab: [40, 21, 8],
  },
  VA_ART = new Set(["forge", "lodge", "dock", "farm", "works", "den", "lab", "sanct"]),
  vaLook = (L) => (L <= 3 ? 0 : L <= 15 ? 1 : L <= 33 ? 2 : 3);
((VIEWS.village = ((o) =>
  function () {
    const h = o.apply(this, arguments),
      order = HX_HOUSES.slice().sort((a, b) => VA_PLOTS[a[0]][1] - VA_PLOTS[b[0]][1]);
    let houses = "",
      labels = "";
    for (const [id, name, emo] of order) {
      const [x, y, w] = VA_PLOTS[id],
        L = hxLvl(id),
        look = vaLook(L);
      ((houses += `<button class="va-h" style="left:${x}%;top:${y}%;width:${w}%" data-act="va-go" data-id="${id}">${VA_ART.has(id) ? `<img src="${artURL(`art/v/${id}_${look}.webp`)}" alt="">` : `<span class="va-emo">${emo}</span>`}</button>`),
        (labels += `<button class="va-lab" style="left:${x}%;top:${y - 1}%" data-act="va-go" data-id="${id}"><b>${name}</b><small>${HX_CAP[L]} workers</small></button>`));
    }
    houses += labels;
    const scene = `<div class="va-scroll"><div class="va-scene" style="background-image:url(${artURL("art/v/bg.webp")})">${houses}</div></div>`;
    return h.replace('<div class="hx-grid">', `${scene}<div class="hx-grid">`);
  })(VIEWS.village)),
  (VIEWS.village = ((o) =>
    function () {
      let i = 0;
      return o
        .apply(this, arguments)
        .replace(/<div class="panel hx-card">/g, () => `<div class="panel hx-card" id="hx-${HX_HOUSES[i++]?.[0]}">`);
    })(VIEWS.village)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="va-go"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const c = document.getElementById("hx-" + b.dataset.id);
      c &&
        (c.scrollIntoView({ behavior: "smooth", block: "center" }),
        c.classList.remove("va-flash"),
        c.offsetWidth,
        c.classList.add("va-flash"));
    },
    !0,
  ),
  (VIEWS.village = ((o) =>
    function () {
      return o
        .apply(this, arguments)
        .replace(/<div class="panel hx-card" id="hx-([a-z]+)"><div class="hx-head"><span class="hx-emo">[^<]*<\/span>/g, (m, id) =>
          VA_ART.has(id)
            ? m.replace(
                /<span class="hx-emo">[^<]*<\/span>/,
                `<img class="hx-pic" src="${artURL(`art/v/${id}_${vaLook(hxLvl(id))}.webp`)}" alt="">`,
              )
            : m,
        );
    })(VIEWS.village)));
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.va-scroll{overflow-x:auto;border-radius:12px;border:2px solid var(--edge-light);box-shadow:0 0 0 1px #000,0 6px 18px rgba(0,0,0,.5);margin-bottom:10px}\n.va-scene{position:relative;width:100%;min-width:760px;aspect-ratio:2/1;background-size:cover;background-position:center}\n.va-h{position:absolute;transform:translate(-50%,-100%);padding:0;border:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center}\n.va-h img{width:100%;display:block;filter:drop-shadow(0 6px 6px rgba(0,0,0,.55));transition:transform .15s}.va-h:hover img{transform:scale(1.05)}\n.va-h:hover{z-index:3}.va-emo{font-size:clamp(28px,5vw,64px);filter:drop-shadow(0 4px 4px #000)}\n.va-lab{position:absolute;transform:translateX(-50%);z-index:20;cursor:pointer;font-family:inherit;background:rgba(12,14,20,.88);border:1px solid #c89a3a;border-radius:7px;padding:1px 8px;color:#f4e6c8;font-size:clamp(9px,1vw,12px);line-height:1.2;white-space:nowrap;display:flex;flex-direction:column;align-items:center}\n.va-lab b{font-family:Cinzel,Georgia,serif}.va-lab small{color:#ffd86a}\n.hx-pic{width:64px;height:64px;object-fit:contain;flex:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}\n.hx-card.va-flash{animation:vaflash 1.2s ease-out}@keyframes vaflash{0%{box-shadow:0 0 0 3px #ffd86a}100%{box-shadow:none}}\n.fa{z-index:5!important}.fn.on{z-index:4}\n@media (max-width:999px),(orientation:portrait){\n #nav{display:flex!important;flex-wrap:nowrap!important;grid-template-columns:none!important}\n #nav>button{flex:1 1 0!important;min-width:0!important;padding-left:1px!important;padding-right:1px!important}\n #nav>button small{font-size:.55rem!important;letter-spacing:0!important;white-space:nowrap;overflow:hidden;text-overflow:clip}\n #nav>button>span .gi-nv{width:22px!important;height:22px!important}\n #feed{bottom:calc(var(--navh,74px) + 8px + var(--safe-b,0px))!important;pointer-events:none}#feed>*{pointer-events:auto}\n}"),
    document.head.appendChild(s));
}
// v14.67: measured once per nav element and again only when it resizes (it used to force a layout after every render)
const vaNavH = () => {
  const n = document.getElementById("nav");
  if (!n || (n === vaNavH.el && !vaNavH.dirty)) return;
  ((vaNavH.el = n), (vaNavH.dirty = 0));
  "fixed" === getComputedStyle(n).position && document.documentElement.style.setProperty("--navh", n.offsetHeight + "px");
  try {
    (vaNavH.ro ||= new ResizeObserver(() => {
      const m = vaNavH.el;
      m && "fixed" === getComputedStyle(m).position && document.documentElement.style.setProperty("--navh", m.offsetHeight + "px");
    })),
      vaNavH.ro.disconnect(),
      vaNavH.ro.observe(n);
  } catch (e) {}
};
(window.addEventListener("resize", () => ((vaNavH.dirty = 1), vaNavH())),
  setTimeout(vaNavH, 300),
  (render = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (vaNavH(), r);
    })(render)));
try {
  ((FIELD.mine.hit = [0.815, 0.017]), (FIELD.mine.actor.h = 0.34), (FIELD.forest.hit = [1.12, 0.22]));
} catch (e) {}
fieldHTML = ((o) =>
  function (st) {
    let h = o.apply(this, arguments);
    const F = FIELD[st];
    if (!F?.hit) return h;
    const m = h.match(/<div class="fa"[\s\S]*?<\/div>/);
    if (!m) return h;
    h = h.replace(m[0], "");
    const A = F.actor,
      [w1, h1] = A.size[0],
      [, h2] = A.size[1],
      nw = (F.nodeW || 9) / 100,
      H = A.h / (2 * nw),
      [cx, cy] = F.hit,
      d = -Date.now() % 900,
      box = `<span class="fa-box"><span class="fa fa-in" style="left:${(100 * (0.5 - cx * H)).toFixed(1)}%;top:${(100 * (0.55 + cy * H - H)).toFixed(1)}%;height:${(100 * H).toFixed(1)}%;aspect-ratio:${w1}/${h1}"><img class="fa1" src="${artURL(A.frames[0])}" style="animation-delay:${d}ms;height:100%" alt=""><img class="fa2" src="${artURL(A.frames[1])}" style="animation-delay:${d}ms;height:${(h2 / h1) * 100}%" alt=""></span></span>`;
    return h.replace(/(<button class="fn[^"]* on"[^>]*>[\s\S]*?)(<span class="fn-lab">)/, `$1${box}$2`);
  })(fieldHTML);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".fn img{position:relative;z-index:1}.fa-box{position:absolute;left:0;top:0;width:100%;aspect-ratio:1;z-index:2;pointer-events:none}\n.fa.fa-in{position:absolute;transform:none;z-index:auto}.fn .fn-lab{position:relative;z-index:3}.fn .fa-in img{position:absolute;z-index:auto;width:auto}"),
    document.head.appendChild(s));
}
//# sourceURL=villageart.js
