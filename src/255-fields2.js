"use strict";
const F2_BANDS = [
    ["🌱 First run", 0, 0],
    ["⭐ ★1–4", 1, 4],
    ["🌟 ★5–10", 5, 10],
    ["✴️ ★11+", 11, 99],
  ],
  f2Slots = (n) => {
    const out = [],
      rows = Math.max(1, Math.ceil(n / 5));
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / 5),
        c = i % 5;
      out.push([12 + 13 * c + (r % 2) * 6, 30 + (rows > 1 ? (52 * r) / (rows - 1) : 25)]);
    }
    return out;
  },
  F2_DEF = {
    field: { bg: "art/v/bg.webp", icon: "🌾", noun: "crop", verb: "Farm", desc: "Grow crops and herbs on your plots." },
    pasture: { bg: "art/v/bg.webp", icon: "🐄", noun: "pen", verb: "Tend", desc: "Raise animals for their produce." },
    hunt: { bg: "art/f/forest/bg.webp", icon: "🪤", noun: "trap", verb: "Hunt", desc: "Track and trap creatures of the wilds." },
    thieve: { bg: "art/f/fish/bg.webp", icon: "🦹", noun: "mark", verb: "Steal", desc: "Lift goods from stalls and pockets." },
  };
for (const [st, d] of Object.entries(F2_DEF)) {
  const N = fieldNodes(st),
    layers = [],
    slots = [];
  for (const [name, lo, hi] of F2_BANDS) {
    const n = N.filter((a) => {
      const s = a._s0 ?? a._s ?? 0;
      return s >= lo && s <= hi;
    }).length;
    n &&
      (layers.push([
        name,
        (a) => {
          const s = a._s0 ?? a._s ?? 0;
          return s >= lo && s <= hi;
        },
      ]),
      slots.push(f2Slots(Math.min(n, 15))));
  }
  FIELD[st] = {
    ...d,
    ratio: 2,
    raw: 1,
    ripple: 1,
    ped: 1,
    art: {},
    slots: slots[0] || f2Slots(5),
    layerSlots: slots,
    layers: layers,
    actor: null,
  };
}
fieldHTML = ((o) =>
  function (st) {
    const h = o.apply(this, arguments);
    return FIELD[st]?.ped ? h.replace(/class="frip"/g, 'class="frip ped"').replace('class="sfield', 'class="sfield f2') : h;
  })(fieldHTML);
{
  const s = document.createElement("style");
  ((s.textContent =
    '.sfield.f2::before{content:"";position:absolute;inset:0;background:rgba(10,14,22,.35);pointer-events:none}\n.frip.ped{aspect-ratio:1;background:radial-gradient(closest-side,rgba(255,236,170,.45),rgba(255,210,120,.15) 65%,transparent)!important}\n.frip.ped::before,.frip.ped::after{display:none}.frip.ped .ico{width:70%!important;animation:none!important;filter:drop-shadow(0 4px 4px rgba(0,0,0,.6))}\n.fn.on .frip.ped{background:radial-gradient(closest-side,rgba(255,220,100,.75),rgba(255,190,60,.25) 65%,transparent)!important}\n.fr-list{align-content:start;grid-auto-rows:min-content}'),
    document.head.appendChild(s));
}
//# sourceURL=fields2.js
