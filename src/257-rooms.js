"use strict";
try {
  Object.assign(FIELD.thieve, { bg: "art/f/thieve/bg.webp", nodeW: 9 });
  const TS = [
    [22, 46],
    [41, 38],
    [62, 37],
    [83, 47],
    [17, 67],
    [34, 84],
    [81, 70],
    [58, 70],
    [70, 58],
    [28, 58],
    [48, 76],
    [90, 60],
    [12, 50],
    [66, 86],
    [50, 30],
  ];
  ((FIELD.thieve.layerSlots = FIELD.thieve.layerSlots.map((s) => TS.slice(0, s.length))),
    (FIELD.thieve.slots = FIELD.thieve.layerSlots[0]),
    (FIELD.thieve.actor = {
      frames: ["art/f/thieve/thief1.webp", "art/f/thieve/thief2.webp"],
      size: [
        [619, 560],
        [739, 560],
      ],
      h: 0.24,
    }),
    (FIELD.thieve.hit = [1.16, 0.5]),
    Object.assign(FIELD.hunt, { bg: "art/f/hunt/bg.webp", nodeW: 8.5 }));
  const HS = [
    [16, 56],
    [30, 70],
    [44, 58],
    [26, 86],
    [56, 76],
    [70, 62],
    [82, 78],
    [62, 46],
    [40, 42],
    [12, 72],
    [92, 62],
    [74, 88],
    [50, 90],
    [86, 48],
    [20, 42],
  ];
  ((FIELD.hunt.layerSlots = FIELD.hunt.layerSlots.map((s) => HS.slice(0, s.length))), (FIELD.hunt.slots = FIELD.hunt.layerSlots[0]));
} catch (e) {}
const ROOMS = {
    smithing: {
      bg: "art/f/smith/bg.webp",
      bg2: "art/f/smith/bg2.webp",
      desc: "Smelt ores at the furnace, then work the bars at the anvil.",
      spots: [
        ["furnace", 22, 40, "🔥 Furnace"],
        ["anvil", 88, 66, "⚒️ Anvil"],
      ],
      layers: (st) =>
        "anvil" === st
          ? [{ f: ["art/f/smith/smithA1.webp", "art/f/smith/smithA2.webp"], box: [56.54, 29.54, 28.69, 64.04] }]
          : [
              { f: ["art/f/smith/anvil.webp"], box: [56.54, 29.54, 28.69, 64.04] },
              { f: ["art/f/smith/smithF1.webp", "art/f/smith/smithF2.webp"], box: [32.69, 23.34, 25.14, 54.45] },
            ],
    },
    darkmagic: {
      bg: "art/f/alch/bg.webp",
      bg2: "art/f/alch/bg2.webp",
      desc: "Feed tributes to the cauldron; the circle gives back what it makes.",
      spots: [
        ["fire", 24, 50, "⚗️ Cauldron"],
        ["fire", 72, 70, "✨ Circle", 1],
      ],
      layers: () => [
        { f: ["art/f/alch/alchC1.webp", "art/f/alch/alchC2.webp"], box: [29, 18, 21.67, 56], cls: "rm-altA" },
        { f: ["art/f/alch/alchR1.webp", "art/f/alch/alchR2.webp"], box: [50, 31, 20.93, 54], cls: "rm-altB" },
      ],
    },
    farming: {
      bg: "art/f/farm/bg.webp",
      desc: "Choose what to grow in the fields and what to raise in the pen.",
      spots: [
        ["field", 8, 64, "🌱 Fields"],
        ["pasture", 67, 76, "🐄 Pen"],
      ],
      layers: () => farmLayers(),
    },
    cooking: {
      bg: "art/f/cook/bg.webp",
      bg2: "art/f/cook/bg2.webp",
      desc: "Cook what you catch and grow at the stove.",
      spots: [["range", 22, 58, "🍳 Stove"]],
      layers: () => [{ f: ["art/f/cook/cook1.webp", "art/f/cook/cook2.webp"], box: [32.71, 35, 14.59, 62] }],
    },
    fletching: {
      bg: "art/f/fletch/bg.webp",
      desc: "Whittle bows, staffs and arrows by the lake.",
      spots: [["fletch", 62, 70, "🪵 Whittle"]],
      worker: { f: ["art/f/fletch/fchair1.webp", "art/f/fletch/fchair2.webp"], x: 44.8, bottom: 78.9, h: 59.3, ax: 0.5, ar: "716/845" },
    },
    crafting: {
      bg: "art/f/craft/bg.webp",
      desc: "Leather, cloth and jewellery, made on your own doorstep.",
      spots: [["craft", 33, 74, "🧵 Workbench"]],
      layers: () => [{ f: ["art/f/craft/crafter1.webp", "art/f/craft/crafter2.webp"], box: [29.88, 19.95, 36.08, 63.47] }],
    },
    spellcraft: {
      bg: "art/f/glyph/bg.webp",
      desc: "Inscribe scrolls and enchant jewellery at the lectern.",
      spots: [["runealtar", 66, 74, "📖 Lectern"]],
      layers: () => [{ f: ["art/f/glyph/scribe1.webp", "art/f/glyph/scribe2.webp"], box: [41.43, 21.65, 22.55, 58.96] }],
    },
    brewing: {
      bg: "art/f/herb/bg.webp",
      bg2: "art/f/herb/bg2.webp",
      desc: "Brew potions in the cauldron.",
      spots: [["herb", 20, 52, "🧪 Cauldron"]],
      layers: () => [{ f: ["art/f/herb/herb1.webp", "art/f/herb/herb2.webp"], box: [30.24, 34, 18.53, 64] }],
    },
    construction: {
      bg: "art/f/carp/bg.webp",
      desc: "Saw planks and cut stone slabs for the village.",
      spots: [
        ["sawmill", 29, 72, "🪚 Saw bench", 0, "plank"],
        ["sawmill", 64, 70, "🪨 Stone table", 0, "slab"],
      ],
      layers: (st, cur) =>
        ROOM_FILT.slab(cur)
          ? [{ f: ["art/f/carp/mason1.webp", "art/f/carp/mason2.webp"], box: [68.77, 12.29, 31.23, 72.15] }]
          : [{ f: ["art/f/carp/saw1.webp", "art/f/carp/saw2.webp"], box: [1.52, 20.29, 32.41, 61.22] }],
    },
  },
  ROOM_FILT = { slab: (a) => !!a && /^sw_q_/.test(a.id), plank: (a) => !!a && !/^sw_q_/.test(a.id) },
  FARM_SHAPE = (id) =>
    /veg/.test(id) ? "root" : /squash/.test(id) ? "leafy" : /wheat|flax/.test(id) ? "grain" : /berr|apple/.test(id) ? "bush" : "herb",
  FARM_DIM = { root: [304, 245], leafy: [311, 227], grain: [290, 301], bush: [305, 257], herb: [319, 283] },
  FARM_PATCH = [
    [13, 41, 9],
    [24, 38, 9],
    [38, 33, 8],
    [50, 30, 8],
    [19, 57, 10],
    [33, 54, 10],
    [27, 74, 11],
    [41, 71, 11],
  ],
  PEN_OF = (id) => (/chicken|cow|sheep|goat/.test(id) ? 0 : /pig|bee|newt|silk/.test(id) ? 1 : 2);
function farmLayers() {
  const out = [],
    f = ACTIONS[S.target?.field],
    pa = ACTIONS[S.target?.pasture];
  if (f) {
    const sh = FARM_SHAPE(f.id),
      [w0, h0] = FARM_DIM[sh],
      hi = /mherb_(\d)/.exec(f.id),
      filt = hi ? `hue-rotate(${40 * (+hi[1] - 1)}deg)` : /golden/.test(f.id) ? "saturate(1.6) brightness(1.1)" : "";
    FARM_PATCH.forEach(([x, b, w], i) => {
      const h = w * (h0 / w0) * 2;
      out.push({
        f: [0, 1, 2].map((k) => `art/f/farm/crop/${sh}${k}.webp`),
        box: [x - w / 2, b - h, w, h],
        cls: "rm-crop",
        dl: 2300 * -i,
        filt: filt,
      });
    });
  }
  if (pa) {
    const k = PEN_OF(pa.id),
      [w0, h0] = [
        [330, 289],
        [332, 288],
        [386, 285],
      ][k],
      w = 24,
      h = w * (h0 / w0) * 2;
    out.push({ f: [`art/f/farm/pen/pen${k}.webp`], box: [81 - w / 2, 74 - h, w, h] });
  }
  return out;
}
const ROOM_OF = {};
for (const [sk, R] of Object.entries(ROOMS))
  for (const [st] of R.spots)
    ((ROOM_OF[st] = sk),
      (FIELD[st] = {
        bg: R.bg,
        room: sk,
        ratio: 2,
        raw: 1,
        art: {},
        slots: [],
        layers: [["", () => !0]],
        actor: null,
        desc: R.desc,
        icon: (STATIONS[st], "🛠️"),
        verb: STATIONS[st]?.verb || "Make",
        noun: "recipe",
      }));
const roomOut = (a) => Object.keys(a?.out || {})[0] || a?.icon,
  roomIn = (a) => Object.keys(a?.inp || {})[0];
fieldHTML = ((o) =>
  function (st) {
    const F = FIELD[st];
    if (!F?.room) return o.apply(this, arguments);
    const R = ROOMS[F.room],
      spots = R.spots
        .map(([sst, x, y, label, out, flt]) => {
          const cur0 = ACTIONS[S.target?.[sst]],
            mine = !flt || ROOM_FILT[flt](cur0),
            cur = mine ? cur0 : null,
            on = sst === st && mine,
            i = roomIn(cur),
            op = roomOut(cur);
          return `<button class="rm-spot ${on ? "on" : ""}" style="left:${x}%;top:${y}%" data-act="room-pick" data-st="${sst}" data-f="${flt || ""}">${cur ? (out || !i ? `<span class="rm-work">${itemIcon(op)}</span>` : `<span class="rm-work rm-swap"><b>${itemIcon(i)}</b><b>${itemIcon(op)}</b></span>`) : ""}<span class="fn-lab"><b>${label}</b><small>${cur ? fName(cur) : "Tap to choose"}</small></span></button>`;
        })
        .join(""),
      W = R.worker,
      d = -Date.now() % 1200,
      wk = W
        ? `${W.shadow ? `<span class="rm-sh" style="left:${W.x}%;top:${W.bottom}%"></span>` : ""}<span class="rm-wk" style="aspect-ratio:${W.ar || "395/560"};left:${W.x}%;top:${W.bottom}%;height:${W.h}%;transform:translate(-${100 * W.ax}%,-100%)"><img class="rw1" src="${artURL(W.f[0])}" style="animation-delay:${d}ms" alt=""><img class="rw2" src="${artURL(W.f[1])}" style="animation-delay:${d}ms" alt=""></span>${W.front ? `<img class="rm-front" src="${artURL(W.front[0])}" style="left:${W.front[1]}%;top:${W.front[2]}%;width:${W.front[3]}%;height:${W.front[4]}%" alt="">` : ""}`
        : "",
      lay = (R.layers ? R.layers(st, ACTIONS[S.target?.[st]]) : [])
        .map(
          (L) =>
            `<span class="rm-lay ${L.cls || ""}" style="left:${L.box[0]}%;top:${L.box[1]}%;width:${L.box[2]}%;height:${L.box[3]}%">${L.f.map((src, i) => `<img class="${L.f.length > 1 ? "rw" + (i + 1) : ""}" src="${artURL(src)}" style="animation-delay:${d + (L.dl || 0)}ms;${L.filt ? `filter:${L.filt}` : ""}" alt="">`).join("")}</span>`,
        )
        .join(""),
      fl = R.bg2 ? `<span class="rm-flick" style="background-image:url(${artURL(R.bg2)})"></span>` : "";
    return `<div class="f-main"><div class="field-scroll"><div class="sfield room"><div class="rm-stage" style="background-image:url(${artURL(R.bg)})">${fl}${lay}${wk}${spots}</div></div></div></div>`;
  })(fieldHTML);
let ROOM_TOOLSK = null;
function roomToolSk(id) {
  if (!ROOM_TOOLSK) {
    ROOM_TOOLSK = {};
    try {
      for (const [sk, T] of Object.entries(AC_TIERS || {})) for (const t of T || []) t?.id && (ROOM_TOOLSK[t.id] = sk);
    } catch (e) {}
    for (const id of Object.keys(ITEMS))
      /_pickaxe$/.test(id)
        ? (ROOM_TOOLSK[id] ||= "mining")
        : /_hatchet$/.test(id)
          ? (ROOM_TOOLSK[id] ||= "woodcutting")
          : /_harpoon$/.test(id) && (ROOM_TOOLSK[id] ||= "fishing");
  }
  return ROOM_TOOLSK[id] || null;
}
function roomList(st) {
  const sk = STATIONS[st].skill,
    lv = LV[sk] || 1,
    ff = ROOM_FILT[UI.roomF],
    all = (STATION_ACTIONS[st] || []).filter((a) => a && !a.retired && !profIsVar(a) && !a.star && !a.crate && a.hp > 0 && (!ff || ff(a))),
    open = all.filter((a) => !a._lock && a.lvl <= lv),
    next = all
      .filter((a) => !open.includes(a) && a.lvl < 9999)
      .sort((a, b) => a.lvl - b.lvl)
      .slice(0, 3),
    groups = {};
  for (const a of open) {
    const g = a.hx ? "🏠 Village" : a.metal ? ITEMS[`${a.metal}_bar`]?.name.replace(/ bar$/i, "") || a.metal : `★${a._s0 ?? a._s ?? 0}`;
    (groups[g] ||= []).push(a);
  }
  const card = (a, lock) => {
      const inp = Object.entries(a.inp || {})
        .slice(0, 3)
        .map(([id, q]) => `<span class="${have(id) >= q ? "" : "cb-red"}">${itemIcon(id)}${q}</span>`)
        .join("");
      return `<button class="rm-card ${lock ? "locked" : ""} ${S.target?.[st] === a.id ? "on" : ""}" ${lock ? `disabled data-lockid="${a.id}"` : `data-act="room-set" data-st="${st}" data-id="${a.id}"`}>\n      <span class="rm-ci">${itemIcon(roomOut(a))}</span><b>${fName(a)}</b><small>Lv ${a.lvl}${profLvl(a) ? ` · P${profLvl(a)}` : ""}</small>${(() => {
        const sk = roomToolSk(roomOut(a));
        return sk ? `<small class="rm-tool">🛠 ${SKILLS[sk]?.name || sk} tool</small>` : "";
      })()}<span class="rm-in">${inp}</span></button>`;
    },
    gMax = (g) => Math.max(...groups[g].map((a) => a.lvl || 0)),
    body = Object.keys(groups)
      .sort((x, y) => gMax(y) - gMax(x))
      .map(
        (g, gi) =>
          `<details ${0 === gi || groups[g].some((a) => a.id === S.target?.[st]) ? "open" : ""}><summary>${g} <small>(${groups[g].length})</small></summary><div class="rm-grid">${groups[g].map((a) => card(a)).join("")}</div></details>`,
      )
      .join("");
  return `<h2>${STATIONS[st].name}</h2><div class="rm-list">${body}${next.length ? `<h4>Next unlocks</h4><div class="rm-grid">${next.map((a) => card(a, 1)).join("")}</div>` : ""}</div>`;
}
document.addEventListener(
  "click",
  (e) => {
    const p = e.target.closest?.('[data-act="room-pick"]');
    if (p) {
      e.stopImmediatePropagation();
      const st = p.dataset.st;
      return (
        (UI.roomF = p.dataset.f || ""),
        UI.curStation !== st && ((UI.station[UI.skill] = st), (UI.force = !0), render()),
        void openModal(roomList(st))
      );
    }
    const s = e.target.closest?.('[data-act="room-set"]');
    if (s) {
      e.stopImmediatePropagation();
      const st = s.dataset.st,
        id = s.dataset.id;
      ((S.target[st] = id), S.prog && (S.prog[st] = 0));
      try {
        recalc();
      } catch (er) {}
      (closeModal(), (UI.force = !0), render());
    }
  },
  !0,
);
{
  const s = document.createElement("style");
  ((s.textContent =
    '\n.sfield.room{cursor:default;background:#0c1018}.rm-stage{position:absolute;inset:0;background-size:cover;background-position:center}\n@media (min-width:1000px) and (orientation:landscape){.rm-stage{right:auto;bottom:auto;width:calc(100% - 290px);aspect-ratio:2/1}.sfield.room{aspect-ratio:auto!important;height:calc((100vw - 290px - 290px) / 2 + 70px);max-height:none}}\n.rm-spot{position:absolute;transform:translate(-50%,-50%);border:0;background:none;cursor:pointer;display:flex;flex-direction:column;align-items:center;z-index:3;padding:0}\n.rm-spot::before{content:"";position:absolute;inset:-30% -40%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,220,120,.22),transparent);pointer-events:none;animation:rmpulse 2.4s ease-in-out infinite}\n.rm-spot.on::before{background:radial-gradient(closest-side,rgba(255,210,90,.45),transparent)}\n@keyframes rmpulse{50%{opacity:.4;transform:scale(.9)}}\n.rm-work{position:relative;width:clamp(44px,6vw,80px);height:clamp(44px,6vw,80px);display:grid;place-items:center;border-radius:50%;background:rgba(10,14,22,.55);border:2px solid #c89a3a;box-shadow:0 0 12px rgba(255,200,80,.5)}\n.rm-work .ico{width:76%;height:76%;filter:drop-shadow(0 2px 2px #000)}\n.rm-swap b{position:absolute;inset:0;display:grid;place-items:center}.rm-swap b:first-child{animation:rmA 2.6s ease-in-out infinite}.rm-swap b:last-child{animation:rmB 2.6s ease-in-out infinite}\n@keyframes rmA{0%,40%{opacity:1;transform:scale(1)}55%,95%{opacity:0;transform:scale(.6)}100%{opacity:1}}\n@keyframes rmB{0%,40%{opacity:0;transform:scale(1.2)}55%,95%{opacity:1;transform:scale(1)}100%{opacity:0}}\n.rm-spot .fn-lab{margin-top:4px}\n.rm-lay{position:absolute;pointer-events:none;z-index:2}\n.rm-lay.rm-crop img{filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}.rm-lay.rm-crop .rw1{animation:cg1 21s steps(1) infinite}.rm-lay.rm-crop .rw2{animation:cg2 21s steps(1) infinite}.rm-lay.rm-crop .rw3{animation:cg3 21s steps(1) infinite}\n@keyframes cg1{0%{opacity:1}33%,100%{opacity:0}}@keyframes cg2{0%,33%{opacity:0}34%,66%{opacity:1}67%,100%{opacity:0}}@keyframes cg3{0%,66%{opacity:0}67%,100%{opacity:1}}\n.rm-altA{animation:rmAltA 12s infinite}.rm-altB{animation:rmAltB 12s infinite}\n@keyframes rmAltA{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}@keyframes rmAltB{0%,45%{opacity:0}50%,95%{opacity:1}100%{opacity:0}}.rm-lay img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 3px rgba(0,0,0,.4))}\n.rm-lay .rw1{animation:rw1 1.2s steps(1) infinite}.rm-lay .rw2{animation:rw2 1.2s steps(1) infinite}\n.rm-flick{position:absolute;inset:0;background-size:cover;background-position:center;pointer-events:none;z-index:1;animation:rmflick 3.7s infinite}\n@keyframes rmflick{0%{opacity:0}9%{opacity:.7}14%{opacity:.25}22%{opacity:.9}31%{opacity:.4}38%{opacity:.6}47%{opacity:.1}55%{opacity:.8}63%{opacity:.35}71%{opacity:1}78%{opacity:.45}86%{opacity:.7}93%{opacity:.2}100%{opacity:0}}\n.rm-sh{position:absolute;width:26%;height:7%;transform:translate(-50%,-60%);border-radius:50%;background:radial-gradient(closest-side,rgba(30,40,10,.55),rgba(30,40,10,.25) 60%,transparent);z-index:1;pointer-events:none}.rm-front{position:absolute;z-index:2;pointer-events:none}.rm-wk{position:absolute;pointer-events:none;z-index:2;aspect-ratio:395/560}.rm-wk img{position:absolute;inset:0;height:100%;width:auto;filter:drop-shadow(0 4px 3px rgba(0,0,0,.45))}\n.rm-wk .rw1{animation:rw1 1.2s steps(1) infinite}.rm-wk .rw2{animation:rw2 1.2s steps(1) infinite}@keyframes rw1{0%{opacity:1}50%{opacity:0}}@keyframes rw2{0%{opacity:0}50%{opacity:1}}\n.rm-list details{margin:6px 0}.rm-list summary{cursor:pointer;font-weight:700;color:#e8c070}\n.rm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px;margin-top:6px}\n.rm-tool{display:block;font-size:.62rem;color:#9fd0ff;margin-top:1px}\n.rm-card{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:8px;border:1px solid rgba(232,192,96,.25);background:rgba(0,0,0,.25);color:var(--text);font:inherit;cursor:pointer;text-align:center}\n.rm-card.on{border-color:#ffd86a;box-shadow:0 0 8px rgba(255,216,106,.6)}.rm-card.locked{opacity:.45;cursor:default}\n.rm-ci .ico{width:40px;height:40px}.rm-card b{font-size:.78rem;line-height:1.15}.rm-card small{font-size:.66rem;color:var(--muted)}\n.rm-in{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 6px;font-size:.66rem;color:var(--muted)}.rm-in>span{display:inline-flex;align-items:center;gap:1px}.rm-in .ico{width:14px;height:14px}\n.modal-card:has(.rm-list){max-width:min(860px,94vw)!important;width:94vw}'),
    document.head.appendChild(s));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    if (!FIELD[UI.curStation]?.room) return h;
    try {
      const t = document.createElement("template");
      ((t.innerHTML = h),
        t.content.querySelectorAll('[data-act="metal"]').forEach((b) => {
          const p = b.parentElement;
          p && p.querySelectorAll('[data-act="metal"]').length === p.children.length ? p.remove() : b.remove();
        }),
        (h = t.innerHTML));
    } catch (e) {}
    return FIELD[UI.curStation]?.room ? h.replace(/<div class="tabs">(?:(?!<\/div>)[\s\S])*?data-act="station"[\s\S]*?<\/div>/, "") : h;
  })(VIEWS.skill);
//# sourceURL=rooms.js
