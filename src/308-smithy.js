try {
  const R = ROOMS.smithing,
    B = {
      F: [14.97, 24.41, 43.62, 50.78],
      A: [54.69, 12.6, 36.46, 63.57],
      f1: [0, 66.41, 39.06, 33.59],
      f5: [1.69, 62.5, 37.37, 37.5],
      rack: [55.99, 7.81, 36.46, 22.46],
    },
    P = (n) => `art/f/smith2/${n}.webp`;
  ((R.bg = P("bg")),
    (R.bg2 = null),
    (R.painted = 1),
    (R.spots = [
      ["furnace", 30, 80, "🔥 Furnace"],
      ["anvil", 67, 85, "⚒️ Anvil"],
    ]),
    (R.layers = (st) => {
      const L = [],
        fx = "function" == typeof fhLvl ? fhLvl("flux") : 0;
      fx >= 5 ? L.push({ f: [P("flux5")], box: B.f5, cls: "flat" }) : fx >= 1 && L.push({ f: [P("flux1")], box: B.f1, cls: "flat" });
      let rk = -1;
      try {
        rk = acShed("smithing") ?? -1;
      } catch (e) {}
      return (
        rk >= 0 &&
          (L.push({ f: [P("rack")], box: B.rack, cls: "flat" }),
          L.push({ f: [P("rack_metal")], box: B.rack, cls: "flat", filt: shedTint(rk) })),
        L.push(
          "anvil" === st
            ? { f: [P("smithA1"), P("smithA2")], box: B.A, cls: "flat" }
            : { f: [P("smithF1"), P("smithF2")], box: B.F, cls: "flat" },
        ),
        L
      );
    }));
} catch (e) {
  console.warn("smithy", e);
}
fieldHTML = ((o) =>
  function (st) {
    const h = o.apply(this, arguments);
    try {
      const sk = STATIONS[st]?.skill;
      if (ROOMS[sk]?.painted) return h.replace('<div class="sfield room">', '<div class="sfield room painted">');
    } catch (e) {}
    return h;
  })(fieldHTML);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".sfield.room.painted,.fview .sfield.room.painted{aspect-ratio:3/2!important;height:auto!important;width:100%!important;max-width:100%!important;min-width:0!important}\n.sfield.room.painted .rm-stage{inset:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;background-size:100% 100%!important}\n.sfield.room.painted .rm-lay.flat img{filter:none!important}\n.sfield.room.painted .rm-spot{transform:translate(-50%,-50%) scale(.82)!important;transform-origin:50% 50%}\n@media (min-width:1000px) and (orientation:landscape){.sfield.room.painted{width:calc(100% - 290px)!important;max-width:900px!important}}"),
    document.head.appendChild(s));
}
//# sourceURL=smithy.js
