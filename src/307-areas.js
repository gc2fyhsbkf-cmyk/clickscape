const PA_MINE = [
    {
      name: "⛰️ Hillside Dig",
      bg: "art/f/mine/area_hillside.webp",
      spots: { m_copper_ore: [18, 30], m_tin_ore: [50, 23], m_silver_ore: [80, 30], m_q_limestone: [28, 62], m_essence: [67, 62] },
      ov: [],
    },
    {
      name: "🏚️ Old Shaft",
      bg: "art/f/mine/area_oldshaft.webp",
      spots: { m_coal: [17, 30], m_iron_ore: [50, 24], m_gold_ore: [81, 30], m_q_sandstone: [28, 62], m_q_marble: [67, 62] },
      ov: [
        ["rails", 1, "art/f/mine/ov_oldshaft_rails1.webp"],
        ["rails", 3, "art/f/mine/ov_oldshaft_cart1.webp"],
        ["rails", 5, "art/f/mine/ov_oldshaft_cart2.webp"],
        ["@shed", 1, "art/f/mine/ov_oldshaft_shed.webp"],
      ],
    },
    {
      name: "💎 Gem Caverns",
      bg: "art/f/mine/area_gemcaverns.webp",
      spots: { m_gem_rock: [17, 26], m_ruby_vein: [49, 22], m_diamond_vein: [80, 28], m_q_slate: [27, 55], m_alch_stone: [66, 56] },
      ov: [
        ["rails", 1, "art/f/mine/ov_gem_rails1.webp"],
        ["rails", 3, "art/f/mine/ov_gem_cart1.webp"],
        ["rails", 5, "art/f/mine/ov_gem_cart2.webp"],
        ["@shed", 1, "art/f/mine/ov_gem_shed.webp"],
      ],
    },
  ],
  SHED_TINT = [
    "sepia(1) saturate(2.2) hue-rotate(-12deg) brightness(.95)",
    "brightness(.85)",
    "sepia(1) saturate(4) hue-rotate(5deg) brightness(1.25)",
    "brightness(1.25) contrast(1.1)",
    "sepia(1) saturate(4) hue-rotate(175deg) brightness(1.05)",
    "sepia(1) saturate(3) hue-rotate(80deg)",
    "sepia(1) saturate(5) hue-rotate(-30deg) brightness(.95)",
    "sepia(1) saturate(3) hue-rotate(230deg) brightness(.7)",
    "sepia(1) saturate(6) hue-rotate(-45deg) brightness(.6)",
    "sepia(1) saturate(4) hue-rotate(10deg) brightness(1.4) contrast(1.2)",
  ],
  shedTint = (n) => SHED_TINT[Math.max(0, Math.min(SHED_TINT.length - 1, 0 | n))],
  PA_FOREST = [
    {
      name: "🌳 Woodland Edge",
      bg: "art/f/forest/area_woodland.webp",
      shed: "woodcutting",
      spots: { w_logs: [16, 22], w_oak_logs: [50, 18], w_ash_logs: [82, 22], w_willow_logs: [29, 51], w_elm_logs: [67, 51] },
      ov: [],
    },
    {
      name: "🌲 Old Forest",
      bg: "art/f/forest/area_oldforest.webp",
      shed: "woodcutting",
      spots: {
        w_cedar_logs: [16, 23],
        w_ironwood_logs: [50, 20],
        w_redwood_logs: [83, 22],
        w_maple_logs: [29, 55],
        w_mapleleaf_logs: [67, 55],
      },
      ov: [
        ["handles", 1, "art/f/forest/ov_of_handles1.webp"],
        ["handles", 5, "art/f/forest/ov_of_handles5.webp"],
        ["@shed", 1, "art/f/forest/ov_of_shed.webp"],
      ],
    },
  ],
  PA_HUNT = [
    {
      name: "🌾 Meadow",
      bg: "art/f/hunt/area_meadow.webp",
      shed: "hunter",
      spots: { h_swift: [18, 30], h_baby_imp: [50, 30], h_wagtail: [80, 24], h_hare: [20, 66], h_heron: [70, 63] },
      ov: [],
    },
    {
      name: "🌲 Wildwood",
      bg: "art/f/hunt/area_wildwood.webp",
      shed: "hunter",
      spots: { h_otter: [17, 30], h_fox: [53, 24], h_wolf: [82, 30], h_bear: [27, 64], h_eclectic_imp: [66, 60] },
      ov: [
        ["bait", 1, "art/f/hunt/ov_ww_bait1.webp"],
        ["bait", 5, "art/f/hunt/ov_ww_bait5.webp"],
        ["@shed", 1, "art/f/hunt/ov_ww_shed.webp"],
      ],
    },
  ];
function paInstall(st, AREAS) {
  const F = FIELD[st],
    painted = new Set(AREAS.flatMap((a) => Object.keys(a.spots))),
    old = F.layers.map(([n, f]) => [n, (a) => !painted.has(a.id) && f(a)]),
    oldSlots = F.layerSlots ? F.layerSlots.slice() : old.map(() => null),
    oldBg = F.layerBg ? F.layerBg.slice() : old.map(() => null);
  for (
    F.layers = AREAS.map((A) => [A.name, (a) => (a.id in A.spots)]).concat(old),
      F.layerSlots = AREAS.map((A) => Object.values(A.spots)).concat(oldSlots.length ? oldSlots : old.map(() => null));
    F.layerSlots.length < F.layers.length;
  )
    F.layerSlots.push(null);
  ((F.layerBg = AREAS.map((A) => A.bg).concat(old.map((_, i) => oldBg[i] || null))),
    (F.painted = AREAS.map(() => !0).concat(old.map(() => !1))),
    (F.paintArea = AREAS));
}
PA_MINE.forEach((a) => (a.shed = "mining"));
try {
  paInstall("mine", PA_MINE);
} catch (e) {
  console.warn("areas", e);
}
try {
  paInstall("forest", PA_FOREST);
} catch (e) {
  console.warn("areas", e);
}
try {
  paInstall("hunt", PA_HUNT);
} catch (e) {
  console.warn("areas", e);
}
((fieldShown = ((o) =>
  function (st, li) {
    const F = FIELD[st];
    if (!F?.painted?.[li]) return o.apply(this, arguments);
    const A = F.paintArea[li];
    return Object.entries(A.spots)
      .sort((a, b) => a[1][0] - b[1][0])
      .map(([id]) => ACTIONS[id])
      .filter(Boolean);
  })(fieldShown)),
  (fieldHTML = ((o) =>
    function (st) {
      const h = o.apply(this, arguments);
      try {
        const F = FIELD[st],
          li = fieldLayerOf(st);
        if (!F?.painted?.[li]) return h;
        const A = F.paintArea[li],
          ov = (A.ov || [])
            .filter(
              ([f, lv]) =>
                ("@shed" === f
                  ? "function" == typeof acShed
                    ? (acShed(A.shed || "mining") ?? -1) + 1
                    : 0
                  : "function" == typeof fhLvl
                    ? fhLvl(f)
                    : 0) >= lv,
            )
            .map(
              ([f, , src]) =>
                `<img class="pa-ov" src="${artURL(src)}" alt="">` +
                ("@shed" === f
                  ? `<img class="pa-ov" src="${artURL(src.replace(".webp", "_metal.webp"))}" style="filter:${shedTint(acShed(A.shed || "mining"))}" alt="">`
                  : ""),
            )
            .join("");
        return h.replace('<div class="sfield ', '<div class="sfield painted ').replace(/(<div class="sfield painted[^>]*>)/, `$1${ov}`);
      } catch (e) {
        return h;
      }
    })(fieldHTML)));
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.sfield.painted,.fview .sfield.painted{aspect-ratio:3/2!important;background-size:100% 100%!important;min-width:0!important;max-width:100%!important;width:100%!important;height:auto!important}\n.sfield.painted .ffog{display:none}\n.sfield.painted .pa-ov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}\n.sfield.painted .fn{width:15%!important;height:auto;aspect-ratio:1;transform:translate(-50%,-50%);z-index:3}\n.sfield.painted .fn:not(.fog){background:none!important;box-shadow:none!important}\n.sfield.painted .fn:not(.fog)::after{display:none!important}\n.sfield.painted .fn img,.sfield.painted .fn svg,.sfield.painted .fn .gi,.sfield.painted .fn .emo,.sfield.painted .fn>.fn-ic{opacity:0!important}\n.sfield.painted .fn .fn-lab{position:absolute;left:50%;top:calc(100% + 1%);transform:translateX(-50%);white-space:nowrap}\n.sfield.painted .fn.on .fn-lab{border-color:#ffd86a!important;box-shadow:0 0 8px rgba(255,216,106,.6)}\n.sfield.painted .fn.on::before,.sfield.painted .fn.on::after{display:none!important}\n.sfield.painted .fn.fog{width:15%!important;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(10,12,20,.75) 40%,rgba(10,12,20,0) 72%)}\n.sfield.painted .fn.fog .fn-lock{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-size:1.3em}"),
    document.head.appendChild(s));
}
{
  const s2 = document.createElement("style");
  ((s2.textContent = ".sfield.painted .fa-box,.sfield.painted .factor,.sfield.painted .frip{display:none!important}"),
    document.head.appendChild(s2));
}
//# sourceURL=areas.js
