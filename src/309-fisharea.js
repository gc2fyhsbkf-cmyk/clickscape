const PA_FISH = [
  {
    name: "🦆 Village Pond",
    bg: "art/f/fish/area_pond.webp",
    spots: { fs_herring: [48.2, 43], fs_sardine: [56.6, 77] },
    stand: { fs_herring: [27.5, 38], fs_sardine: [33, 71.5] },
  },
  {
    name: "🏞️ River",
    bg: "art/f/fish/area_river.webp",
    fh: 19,
    spots: { fs_trout: [16.6, 54.7], fs_salmon: [40, 53.2], fs_pike: [65.1, 53.2], fs_eel: [85.3, 50.8] },
    stand: { fs_trout: [8.5, 41], fs_salmon: [31.5, 40], fs_pike: [54, 39], fs_eel: [76.5, 37] },
  },
  {
    name: "❄️ Cold Lake",
    bg: "art/f/fish/area_lake.webp",
    spots: { fs_carp: [45.6, 42], fs_perch: [54, 68.4] },
    stand: { fs_carp: [22, 40], fs_perch: [29.5, 64] },
  },
  {
    name: "🪨 Sea Cliffs",
    bg: "art/f/fish/area_cliffs.webp",
    spots: { fs_mackerel: [61.2, 36.6], fs_bass: [66.4, 73.7] },
    stand: { fs_mackerel: [41, 31], fs_bass: [43.5, 67] },
  },
  {
    name: "🌊 Open Ocean",
    bg: "art/f/fish/area_ocean.webp",
    spots: { fs_halibut: [31.9, 44], fs_marlin: [66.4, 43], fs_grouper: [46.2, 80] },
    stand: { fs_halibut: [14, 36], fs_marlin: [48.5, 36], fs_grouper: [25.5, 73] },
  },
];
PA_FISH.forEach((A) => {
  const w = A.bg.match(/area_(\w+)/)[1];
  ((A.shed = "fishing"),
    (A.ov = [
      ["lure", 1, `art/f/fish/ov_${w}_lure1.webp`],
      ["lure", 5, `art/f/fish/ov_${w}_lure5.webp`],
      ["@shed", 1, `art/f/fish/ov_${w}_shed.webp`],
    ]));
});
try {
  const F = FIELD.fish,
    far = F.layers.length - 1;
  ((F.layers = [F.layers[far]]),
    (F.layerSlots = [F.layerSlots?.[far] || null]),
    (F.layerBg = [F.layerBg?.[far] || null]),
    paInstall("fish", PA_FISH));
} catch (e) {
  console.warn("fisharea", e);
}
fieldHTML = ((o) =>
  function (st) {
    const h = o.apply(this, arguments);
    try {
      if ("fish" !== st) return h;
      const F = FIELD.fish,
        li = fieldLayerOf("fish");
      if (!F.painted?.[li]) return h;
      const A = F.paintArea[li],
        cur = fieldRoot(ACTIONS[S.target?.fish])?.id,
        p = A.stand[cur];
      if (!p) return h;
      const fr = F.actor.frames,
        H = A.fh || 22,
        act = `<div class="pa-fisher" style="left:${p[0]}%;top:${p[1]}%;height:${H}%"><img class="fa1" src="${artURL(fr[0])}" alt=""><img class="fa2" src="${artURL(fr[1])}" alt=""></div>`;
      return h.replace(/(<div class="sfield painted[^>]*>)/, `$1${act}`);
    } catch (e) {
      return h;
    }
  })(fieldHTML);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".sfield.painted .fa:not(.pa-fisher){display:none!important}\n.sfield.painted .pa-fisher{position:absolute;aspect-ratio:745/620;transform:translate(-34%,-100%);pointer-events:none;z-index:2}\n.sfield.painted .pa-fisher img{position:absolute;left:0;top:0;width:100%;height:100%;filter:drop-shadow(0 4px 3px rgba(0,0,0,.45))}\n.sfield.painted .pa-fisher .fa1{animation:fa1 .9s steps(1) infinite}.sfield.painted .pa-fisher .fa2{animation:fa2 .9s steps(1) infinite}"),
    document.head.appendChild(s));
}
//# sourceURL=fisharea.js
