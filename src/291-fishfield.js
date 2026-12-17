try {
  const F = FIELD.fish;
  F.layers = FW_WATERS.map(([w, n]) => [n, (a) => a._water === w]).concat([["⭐ Far Waters", (a) => !a._water && !a._fwOld]]);
  const S6 = [
    [18, 46],
    [34, 52],
    [50, 44],
    [66, 50],
    [80, 42],
  ];
  ((F.layerSlots = F.layers.map((_, i) =>
    5 === i
      ? [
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
        ]
      : S6,
  )),
    (F.layerSlots[2] = [
      [42, 58],
      [64, 64],
      [82, 56],
      [26, 72],
    ]),
    (F.layerSlots[3] = [
      [44, 56],
      [64, 62],
      [56, 46],
      [78, 54],
    ]),
    (F.layerSlots[4] = [
      [58, 50],
      [76, 58],
      [90, 46],
      [50, 42],
    ]),
    (F.layerBg = [null, "art/f/fish/river.webp", "art/f/fish/lake.webp", "art/f/fish/cliffs.webp", "art/f/fish/ocean.webp", null]),
    (F.desc = "Fish the village pond, the river, the cold lake, the sea cliffs and the open ocean. Each spot is one fish."));
} catch (e) {
  console.warn("fishwaters", e);
}
const fwFix = () => {
  try {
    let t = S?.target?.fish;
    if (!t) return;
    "undefined" != typeof SPOT_OF && SPOT_OF[t] && (t = SPOT_OF[t]);
    const a = ACTIONS[t];
    if (a && !a.retired) return void (S.target.fish = t);
    const fish = a?.spot?.[0]?.[0] || Object.keys(a?.out || {})[0],
      id = fish && FW_ID(fish);
    S.target.fish = id && ACTIONS[id] ? id : "fs_herring";
  } catch (e) {}
};
recalc = ((o) =>
  function () {
    return (fwFix(), o.apply(this, arguments));
  })(recalc);
try {
  (fwFix(), recalc());
} catch (e) {}
let FW_SC = "";
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const sc = document.querySelector(".field-scroll");
      if (!sc || "fishing" !== UI.skill || sc.scrollWidth <= sc.clientWidth) return (sc || (FW_SC = ""), r);
      const k = String("function" == typeof fieldLayerOf ? fieldLayerOf("fish") : UI.fieldLayer?.fish);
      if (k === FW_SC) return r;
      const ns = [...sc.querySelectorAll(".fn")];
      if (!ns.length) return r;
      FW_SC = k;
      const on = sc.querySelector(".fn.on") || ns[0],
        last = ns[ns.length - 1],
        b = sc.getBoundingClientRect(),
        a1 = (sc.querySelector(".fn.on") ? on : ns[0]).getBoundingClientRect(),
        a2 = (sc.querySelector(".fn.on") ? on : last).getBoundingClientRect(),
        mid = (a1.left + a2.right) / 2;
      sc.scrollLeft += mid - (b.left + b.width / 2);
    } catch (e) {}
    return r;
  })(render);
//# sourceURL=fishfield.js
