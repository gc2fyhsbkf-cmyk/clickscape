"use strict";
const dhex2rgb = (t) => {
    3 === (t = String(t || "#888").replace("#", "")).length &&
      (t = t
        .split("")
        .map((t) => t + t)
        .join(""));
    const e = parseInt(t, 16);
    return [(e >> 16) & 255, (e >> 8) & 255, 255 & e];
  },
  dshade = (t, e) => {
    const [s, r, o] = dhex2rgb(t),
      f = (t) => Math.max(0, Math.min(255, Math.round(e >= 0 ? t + (255 - t) * e : t * (1 + e))));
    return `rgb(${f(s)},${f(r)},${f(o)})`;
  },
  OL = "#120d08";
let DOLL_N = 0;
function dollSVG() {
  const t = "d" + ++DOLL_N,
    L = (t) => {
      const e = lookOf(t);
      return e ? ITEMS[e] : null;
    },
    e = L("head"),
    s = L("body"),
    r = L("legs"),
    o = L("feet"),
    i = L("hands"),
    d = L("cape"),
    l = L("neck"),
    a = L("ring"),
    h = L("weapon"),
    c = L("shield"),
    n = "#e6b58c",
    p = "#c48d62",
    $ = "#5a3a1e",
    k = [],
    grad = (e, s, r) => {
      const o = `${t}${e}`;
      return (
        k.push(
          r
            ? `<linearGradient id="${o}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${dshade(s, -0.45)}"/><stop offset=".35" stop-color="${dshade(s, 0.35)}"/><stop offset=".55" stop-color="${dshade(s, 0.05)}"/><stop offset="1" stop-color="${dshade(s, -0.5)}"/></linearGradient>`
            : `<linearGradient id="${o}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${dshade(s, -0.3)}"/><stop offset=".45" stop-color="${dshade(s, 0.12)}"/><stop offset="1" stop-color="${dshade(s, -0.35)}"/></linearGradient>`,
        ),
        `url(#${o})`
      );
    },
    isMetal = (t) => t && ["platebody", "platelegs", "full_helm", "kiteshield", "chainbody", "defender"].includes(t.kind),
    trimOf = (t) => t?.trim || (t?.quality ? QUAL?.[t.quality]?.c : null),
    limb = (t, e, s, r = OL) =>
      `<path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${r}" stroke-width="${e + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${s}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,
    u = [],
    w = [e, s, r, o, i, d, l, a, h, c].filter(Boolean),
    M = Math.max(0, ...w.map((t) => t.quality || 0)),
    Q =
      M >= 3
        ? QUAL[M].c
        : w.some((t) => (t.value || 0) >= 1e8 || /third_age|celestial|godforged|primordial|starmetal|voidsteel/.test(t.id))
          ? "#ffd76a"
          : null;
  if (
    (Q &&
      (k.push(
        `<radialGradient id="${t}aura"><stop offset="0" stop-color="${Q}" stop-opacity=".55"/><stop offset=".6" stop-color="${Q}" stop-opacity=".12"/><stop offset="1" stop-color="${Q}" stop-opacity="0"/></radialGradient>`,
      ),
      u.push(`<ellipse class="doll-aura" cx="100" cy="135" rx="92" ry="118" fill="url(#${t}aura)"/>`)),
    u.push('<ellipse cx="100" cy="246" rx="58" ry="9" fill="#000" opacity=".4"/>'),
    d)
  ) {
    const t = d.tint || "#8a2a2a",
      e = grad("cape", t),
      s = trimOf(d),
      r = "batcape" === d.kind ? "L138 204 L126 218 L114 206 L100 220 L86 206 L74 218 L62 204 L50 214" : "Q100 228 50 214";
    (u.push(
      `<path d="M74 68 L126 68 Q142 140 150 214 ${r} Q58 140 74 68 Z" fill="${e}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`,
    ),
      u.push(
        `<path d="M88 80 Q84 150 80 214 M112 80 Q116 150 120 214 M100 78 L100 220" stroke="${dshade(t, -0.45)}" stroke-width="1.5" fill="none" opacity=".55"/>`,
      ),
      s && "batcape" !== d.kind && u.push(`<path d="M50 214 Q100 228 150 214" stroke="${s}" stroke-width="3" fill="none"/>`));
  }
  const y = r?.kind,
    O = r?.tint || "#5a4632",
    x = r ? grad("legs", O, isMetal(r)) : grad("legs", "#5a4632");
  "robeskirt" === y
    ? (u.push(
        limb(
          [
            [90, 196],
            [88, 228],
          ],
          14,
          p,
        ),
        limb(
          [
            [110, 196],
            [112, 228],
          ],
          14,
          p,
        ),
      ),
      u.push(
        `<path d="M78 146 L122 146 L136 228 Q100 236 64 228 Z" fill="${x}" stroke="${OL}" stroke-width="2"/><path d="M100 150 L100 230 M88 150 L80 230 M112 150 L120 230" stroke="${dshade(O, -0.4)}" stroke-width="1.3" opacity=".6"/>`,
      ),
      trimOf(r) && u.push(`<path d="M64 228 Q100 236 136 228" stroke="${trimOf(r)}" stroke-width="3" fill="none"/>`))
    : (u.push(
        limb(
          [
            [91, 148],
            [89, 192],
            [89, 228],
          ],
          19,
          x,
        ),
        limb(
          [
            [109, 148],
            [111, 192],
            [111, 228],
          ],
          19,
          x,
        ),
      ),
      "platelegs" === y
        ? (u.push(
            `<g stroke="${OL}" stroke-width="1.5">${[
              [89, 192],
              [111, 192],
            ]
              .map(
                ([t, e]) =>
                  `<ellipse cx="${t}" cy="${e}" rx="11" ry="7" fill="${dshade(O, 0.25)}"/><circle cx="${t}" cy="${e}" r="2.5" fill="${dshade(O, -0.5)}"/>`,
              )
              .join("")}</g>`,
          ),
          u.push(
            `<path d="M81 172 L99 172 M101 172 L119 172 M81 212 L98 212 M102 212 L120 212" stroke="${dshade(O, -0.5)}" stroke-width="1.5"/>`,
          ),
          u.push(`<path d="M78 146 L122 146 L124 162 L100 166 L76 162 Z" fill="${dshade(O, 0.1)}" stroke="${OL}" stroke-width="1.5"/>`))
        : "chaps" === y
          ? (u.push(
              `<path d="M83 160 L83 222 M97 160 L97 222 M103 160 L103 222 M117 160 L117 222" stroke="${dshade(O, 0.35)}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
            ),
            u.push(
              `<path d="M78 146 L122 146 L122 156 L78 156 Z" fill="${dshade(O, -0.35)}" stroke="${OL}" stroke-width="1.5"/><rect x="96" y="147" width="8" height="8" rx="1" fill="#d8b040" stroke="${OL}"/>`,
            ))
          : "bonelegs" === y
            ? u.push(
                '<path d="M83 165 L97 165 M83 180 L97 180 M83 205 L97 205 M103 165 L117 165 M103 180 L117 180 M103 205 L117 205" stroke="#f0ead8" stroke-width="4" stroke-linecap="round"/>',
              )
            : r || u.push(`<path d="M78 146 L122 146 L122 154 L78 154 Z" fill="#3a2a18" stroke="${OL}" stroke-width="1.5"/>`),
      trimOf(r) && r && u.push(`<path d="M80 226 L98 226 M102 226 L120 226" stroke="${trimOf(r)}" stroke-width="3"/>`));
  const g = o?.tint || "#3a2614",
    b = grad("feet", g, !1);
  for (const t of [87, 113]) {
    const e = t < 100 ? -1 : 1;
    (u.push(
      `<path d="M${t - 11} 226 L${t + 11} 226 L${t + 12 + 4 * e} 236 Q${t + 4 * e} 242 ${t - 12 + 4 * e} 238 Z" fill="${b}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`,
    ),
      o &&
        u.push(
          `<path d="M${t - 11} 226 L${t + 11} 226 L${t + 11} 220 L${t - 11} 220 Z" fill="${dshade(g, 0.2)}" stroke="${OL}" stroke-width="1.5"/>`,
        ),
      trimOf(o) && u.push(`<path d="M${t - 11} 221 L${t + 11} 221" stroke="${trimOf(o)}" stroke-width="2.5"/>`));
  }
  const Z = s?.kind,
    m = s?.tint || "#8a7a5a",
    v = s ? grad("body", m, isMetal(s)) : grad("body", "#9a8a62"),
    j = trimOf(s),
    S = "robe" === Z || "ghostrobe" === Z ? "robe" : isMetal(s) ? "plate" : "dhidebody" === Z ? "leather" : s ? "cloth" : "bare",
    q = "bare" === S || "leather" === S ? n : v,
    U = i ? grad("hands", i?.tint || n, !1) : n,
    I = [
      [72, 76],
      [62, 112],
      [58, 140],
    ],
    V = [
      [128, 76],
      [138, 112],
      [142, 140],
    ];
  "robe" === S
    ? (u.push(limb(I, 15, v), limb(V, 15, v)),
      u.push(
        `<path d="M50 128 L66 128 L68 146 L48 146 Z" fill="${v}" stroke="${OL}" stroke-width="2"/><path d="M134 128 L150 128 L152 146 L132 146 Z" fill="${v}" stroke="${OL}" stroke-width="2"/>`,
      ))
    : (u.push(limb(I, 14, q), limb(V, 14, q)),
      "leather" === S &&
        u.push(
          `<path d="M54 124 L66 124 M134 124 L146 124 M55 130 L65 130 M135 130 L145 130" stroke="${dshade(m, -0.2)}" stroke-width="5" stroke-linecap="round"/>`,
        ),
      "plate" === S &&
        u.push(
          limb(
            [
              [61, 118],
              [58, 136],
            ],
            15,
            dshade(m, 0.15),
          ),
          limb(
            [
              [139, 118],
              [142, 136],
            ],
            15,
            dshade(m, 0.15),
          ),
        ));
  for (const [t, e] of [
    [58, 146],
    [142, 146],
  ])
    u.push(`<circle cx="${t}" cy="${e}" r="8" fill="${U}" stroke="${OL}" stroke-width="2"/>`);
  (i && trimOf(i) && u.push(`<path d="M51 140 L65 140 M135 140 L149 140" stroke="${trimOf(i)}" stroke-width="2.5"/>`),
    a && u.push(`<circle cx="63" cy="149" r="2.6" fill="${a.tint || "#e0b030"}" stroke="#fff6c0" stroke-width="1"/>`));
  const _ = "robe" === S ? "M74 68 Q100 62 126 68 L130 150 Q100 158 70 150 Z" : "M72 68 Q100 62 128 68 L123 142 Q100 150 77 142 Z";
  if (
    (u.push(`<path d="${_}" fill="${v}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`),
    s ||
      u.push(
        `<path d="M92 68 L100 80 L108 68" stroke="${dshade("#9a8a62", -0.4)}" stroke-width="1.5" fill="none"/><path d="M77 132 L123 132 L123 140 L77 140 Z" fill="#4a3018" stroke="${OL}" stroke-width="1.2"/><rect x="96" y="131" width="8" height="10" rx="1" fill="#c8a040" stroke="${OL}"/>`,
      ),
    "platebody" === Z)
  ) {
    (u.push(
      `<path d="M80 92 Q90 104 100 96 Q110 104 120 92" stroke="${dshade(m, -0.5)}" stroke-width="1.8" fill="none"/><path d="M100 72 L100 136" stroke="${dshade(m, 0.5)}" stroke-width="1.2" opacity=".7"/>`,
    ),
      u.push(`<path d="M78 120 L122 120 M77 130 L123 130" stroke="${dshade(m, -0.45)}" stroke-width="1.5"/>`),
      u.push(`<path d="M76 140 L124 140 L120 154 L80 154 Z" fill="${dshade(m, -0.1)}" stroke="${OL}" stroke-width="1.5"/>`));
    for (const [t, e] of [
      [72, -1],
      [128, 1],
    ])
      u.push(
        `<path d="M${t - 4 * e} 66 Q${t + 18 * e} 62 ${t + 18 * e} 84 Q${t + 6 * e} 90 ${t - 6 * e} 84 Z" fill="${grad("pd" + t, m, !0)}" stroke="${OL}" stroke-width="2"/><path d="M${t + 2 * e} 76 Q${t + 12 * e} 74 ${t + 15 * e} 82" stroke="${dshade(m, -0.4)}" stroke-width="1.3" fill="none"/>`,
      );
  } else if ("chainbody" === Z) {
    (k.push(
      `<pattern id="${t}chain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.6" fill="none" stroke="${dshade(m, -0.45)}" stroke-width=".9"/></pattern>`,
    ),
      u.push(
        `<path d="${_}" fill="url(#${t}chain)" opacity=".85"/><path d="M76 138 L124 138 L124 146 L76 146 Z" fill="#4a3018" stroke="${OL}" stroke-width="1.2"/>`,
      ));
    for (const [t, e] of [
      [72, -1],
      [128, 1],
    ])
      u.push(
        `<path d="M${t - 2 * e} 67 Q${t + 12 * e} 64 ${t + 13 * e} 80 Q${t + 4 * e} 84 ${t - 4 * e} 80 Z" fill="${grad("cs" + t, m, !0)}" stroke="${OL}" stroke-width="1.8"/>`,
      );
  } else
    "dhidebody" === Z
      ? (k.push(
          `<pattern id="${t}scale" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 Q3.5 0 7 6" fill="none" stroke="${dshade(m, -0.45)}" stroke-width=".9"/></pattern>`,
        ),
        u.push(
          `<path d="${_}" fill="url(#${t}scale)" opacity=".8"/><path d="M78 70 L120 140 M122 70 L80 140" stroke="${dshade(m, -0.55)}" stroke-width="4" opacity=".75"/><circle cx="100" cy="104" r="4" fill="#c8a040" stroke="${OL}"/>`,
        ))
      : "robe" === Z || "ghostrobe" === Z
        ? (u.push(
            `<path d="M88 66 L100 96 L112 66" fill="${dshade(m, -0.35)}" stroke="${OL}" stroke-width="1.5"/><path d="M72 120 Q100 128 128 120 L129 130 Q100 138 71 130 Z" fill="${j || dshade(m, -0.45)}" stroke="${OL}" stroke-width="1.3"/>`,
          ),
          u.push(`<path d="M100 96 L100 150" stroke="${dshade(m, -0.4)}" stroke-width="1.4"/>`))
        : "ribcage" === Z &&
          u.push(
            '<path d="M82 84 Q100 92 118 84 M80 98 Q100 106 120 98 M80 112 Q100 120 120 112 M100 74 L100 132" stroke="#f0ead8" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
          );
  (j && s && "robe" !== Z && u.push(`<path d="${_}" fill="none" stroke="${j}" stroke-width="2.2" opacity=".9"/>`),
    u.push(`<path d="M92 54 L108 54 L107 68 L93 68 Z" fill="${p}" stroke="${OL}" stroke-width="1.5"/>`),
    l &&
      u.push(
        `<path d="M88 68 Q100 86 112 68" stroke="#d8b040" stroke-width="1.6" fill="none"/><path d="M100 80 L106 86 L100 94 L94 86 Z" fill="${l.tint || "#c03030"}" stroke="#ffe08a" stroke-width="1.5"/><circle cx="98" cy="85" r="1.5" fill="#fff" opacity=".8"/>`,
      ),
    u.push(`<circle cx="100" cy="40" r="17.5" fill="${n}" stroke="${OL}" stroke-width="2"/>`));
  const A = `<ellipse cx="94" cy="41" rx="1.9" ry="2.4" fill="${OL}"/><ellipse cx="106" cy="41" rx="1.9" ry="2.4" fill="${OL}"/><path d="M95 49 Q100 52 105 49" stroke="${OL}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M90 35 L97 34 M103 34 L110 35" stroke="${$}" stroke-width="2" stroke-linecap="round"/>`,
    C = e?.kind,
    N = e?.tint || "#777",
    E = trimOf(e),
    B = (e?.name || "").toLowerCase();
  if (e)
    if ("full_helm" === C) {
      const t = grad("helm", N, !0);
      (u.push(`<path d="M80 46 Q78 16 100 16 Q122 16 120 46 L120 56 Q100 62 80 56 Z" fill="${t}" stroke="${OL}" stroke-width="2.2"/>`),
        u.push(
          `<path d="M84 38 L116 38 L115 43 L85 43 Z" fill="#0c0805"/><path d="M100 18 L100 58" stroke="${dshade(N, 0.5)}" stroke-width="2" opacity=".6"/><path d="M90 48 L90 54 M95 48 L95 55 M105 48 L105 55 M110 48 L110 54" stroke="#0c0805" stroke-width="1.8"/>`,
        ),
        E && u.push(`<path d="M80 46 Q78 16 100 16 Q122 16 120 46" stroke="${E}" stroke-width="2.5" fill="none"/>`),
        ((e.value || 0) > 2e5 || e.quality >= 3) &&
          u.push(`<path d="M100 16 Q112 0 128 4 Q114 8 104 18 Z" fill="${E || "#c02020"}" stroke="${OL}" stroke-width="1.5"/>`));
    } else if ("coif" === C)
      u.push(
        A,
        `<path d="M80 52 Q76 14 100 14 Q124 14 120 52 L114 52 Q118 28 100 26 Q82 28 86 52 Z" fill="${grad("coif", N, !1)}" stroke="${OL}" stroke-width="2"/><path d="M80 52 Q100 66 120 52" stroke="${OL}" stroke-width="2" fill="${dshade(N, -0.2)}"/>`,
      );
    else if ("hweenmask" === C || "skullmask" === C || "pumpkinhead" === C) {
      const t = "pumpkinhead" === C ? "#e8781a" : "skullmask" === C ? "#f0ead8" : N;
      u.push(
        `<circle cx="100" cy="40" r="19" fill="${t}" stroke="${OL}" stroke-width="2"/><path d="M90 36 L96 40 L90 42 Z M110 36 L104 40 L110 42 Z" fill="${OL}"/><path d="M90 48 Q100 54 110 48" stroke="${OL}" stroke-width="2.5" fill="none"/>${"pumpkinhead" === C ? `<path d="M98 21 L100 14 L104 16 L102 22" fill="#3a7a2a" stroke="${OL}"/>` : ""}`,
      );
    } else {
      u.push(A, `<path d="M82 38 Q82 20 100 20 Q118 20 118 38 Z" fill="${$}" stroke="${OL}" stroke-width="1.5"/>`);
      const t = grad("hat", N, !1);
      /beret/.test(B)
        ? u.push(
            `<path d="M80 32 Q84 16 104 18 Q124 20 122 30 Q100 36 80 32 Z" fill="${t}" stroke="${OL}" stroke-width="2"/><circle cx="104" cy="17" r="2" fill="${dshade(N, -0.4)}"/>`,
          )
        : /headband|bandana/.test(B)
          ? u.push(
              `<path d="M82 32 L118 32 L118 38 L82 38 Z" fill="${t}" stroke="${OL}" stroke-width="1.8"/><path d="M118 34 L128 30 L126 40 Z" fill="${N}" stroke="${OL}" stroke-width="1.5"/>`,
            )
          : /crown|tiara|circlet|halo/.test(B)
            ? u.push(
                `<path d="M82 30 L86 16 L93 26 L100 12 L107 26 L114 16 L118 30 Z" fill="${grad("crown", N || "#e0b030", !0)}" stroke="${OL}" stroke-width="1.8"/><circle cx="100" cy="24" r="2.5" fill="#d02040"/>`,
              )
            : /hood|cowl/.test(B)
              ? u.push(
                  `<path d="M78 56 Q74 10 100 10 Q126 10 122 56 L114 56 Q118 26 100 24 Q82 26 86 56 Z" fill="${t}" stroke="${OL}" stroke-width="2"/>`,
                )
              : /mask/.test(B)
                ? u.push(
                    `<path d="M84 34 L116 34 L114 46 Q100 50 86 46 Z" fill="${t}" stroke="${OL}" stroke-width="1.8"/><ellipse cx="94" cy="40" rx="3" ry="2" fill="${OL}"/><ellipse cx="106" cy="40" rx="3" ry="2" fill="${OL}"/>`,
                  )
                : e.matk > 0 || /wizard|mystic|witch|infinity|mage|ahrim|ancestral/.test(B) || "witchhat" === C
                  ? u.push(
                      `<path d="M74 32 Q100 40 126 32 Q122 26 112 26 Q106 6 96 -2 Q94 14 88 26 Q78 26 74 32 Z" fill="${t}" stroke="${OL}" stroke-width="2"/>${E ? `<path d="M88 27 Q100 31 112 27" stroke="${E}" stroke-width="3" fill="none"/>` : `<path d="M88 27 Q100 31 112 27" stroke="${dshade(N, -0.45)}" stroke-width="3" fill="none"/>`}<path d="M98 8 L100 4 L102 8 L106 9 L102 11 L100 15 L98 11 L94 9 Z" fill="#ffe08a" opacity=".9"/>`,
                    )
                  : u.push(
                      `<path d="M78 34 Q100 40 122 34 Q118 28 112 28 Q110 14 100 14 Q90 14 88 28 Q82 28 78 34 Z" fill="${t}" stroke="${OL}" stroke-width="2"/>${/robin|ranger/.test(B) ? `<path d="M110 18 Q126 4 132 8 Q120 12 114 24 Z" fill="#c03030" stroke="${OL}" stroke-width="1.3"/>` : ""}`,
                    );
    }
  else
    u.push(
      A,
      `<path d="M82 38 Q82 18 100 18 Q120 18 118 38 Q114 28 106 30 Q100 24 92 30 Q86 28 82 38 Z" fill="${$}" stroke="${OL}" stroke-width="1.8"/>`,
    );
  if (c) {
    const t = c.tint || "#888",
      e = grad("shd", t, isMetal(c)),
      s = trimOf(c);
    "defender" === c.kind
      ? u.push(
          `<g transform="translate(142 146) rotate(28)"><path d="M-4 0 L4 0 L3 -30 L0 -36 L-3 -30 Z" fill="${e}" stroke="${OL}" stroke-width="1.6"/><path d="M-9 -2 L9 -2 L7 4 L-7 4 Z" fill="${dshade(t, -0.3)}" stroke="${OL}" stroke-width="1.4"/></g>`,
        )
      : "orb" === c.kind || "lantern" === c.kind
        ? u.push(
            `<circle cx="146" cy="134" r="11" fill="${t}" stroke="${OL}" stroke-width="2" opacity=".95"/><circle cx="142" cy="130" r="4" fill="#fff" opacity=".6"/><circle cx="146" cy="134" r="16" fill="${t}" opacity=".2"/>`,
          )
        : "dfs" === c.kind
          ? (u.push(
              `<path d="M126 104 Q148 97 170 104 Q172 141 148 168 Q124 141 126 104 Z" fill="${e}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`,
            ),
            u.push(
              `<path d="M131 108 Q148 102 165 108 Q166 139 148 161 Q130 139 131 108 Z" fill="${dshade(t, -0.4)}" stroke="${s || "#ff7a1a"}" stroke-width="2.4"/>`,
            ),
            u.push(
              `<path d="M136 118 Q141 112 148 116 Q155 112 160 118 L157 122 Q162 127 158 135 Q153 132 148 140 Q143 132 138 135 Q134 127 139 122 Z" fill="#e8501a" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>`,
            ),
            u.push(
              '<path d="M142 122 L144.5 124 M154 122 L151.5 124" stroke="#ffe08a" stroke-width="2.2" stroke-linecap="round"/><path d="M137 114 L133 108 M159 114 L163 108" stroke="#3a1a0a" stroke-width="2.4" stroke-linecap="round"/>',
            ),
            c.dragonbane &&
              u.push(
                '<path d="M148 168 Q140 174 144 182 Q148 176 152 182 Q156 174 148 168 Z" fill="#ffb02a" opacity=".9"/><circle cx="148" cy="135" r="28" fill="#ff7a1a" opacity=".12"/>',
              ))
          : (u.push(
              `<path d="M126 104 Q148 98 170 104 Q172 140 148 166 Q124 140 126 104 Z" fill="${e}" stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"/>`,
            ),
            u.push(
              `<path d="M131 108 Q148 103 165 108 Q166 138 148 159 Q130 138 131 108 Z" fill="none" stroke="${s || dshade(t, 0.45)}" stroke-width="${s ? 2.6 : 1.4}" opacity=".9"/>`,
            ),
            u.push(
              `<path d="M148 112 L148 150 M136 124 L160 124" stroke="${s || dshade(t, -0.5)}" stroke-width="3" stroke-linecap="round" opacity=".85"/>`,
            ));
  }
  return (
    h &&
      u.push(
        `<g transform="translate(58 146) rotate(${["longbow", "shortbow", "crossbow"].includes(h.kind) ? -8 : -28})">${weaponSVG(h, t, k)}</g>`,
      ),
    h &&
      !["longbow", "shortbow", "crossbow", "claws"].includes(h.kind) &&
      u.push(`<circle cx="58" cy="146" r="7.5" fill="${U}" stroke="${OL}" stroke-width="2"/>`),
    `<svg class="doll v2" viewBox="0 -6 200 262"><defs>${k.join("")}</defs>${u.join("")}</svg>`
  );
}
function weaponSVG(t, e, s) {
  const r = t.kind,
    o = t.tint || "#b8b8c0",
    i = t.trim || (t.quality ? QUAL[t.quality].c : null),
    d = `${e}w`;
  s.push(
    `<linearGradient id="${d}" x1="0" x2="1"><stop offset="0" stop-color="${dshade(o, -0.4)}"/><stop offset=".45" stop-color="${dshade(o, 0.45)}"/><stop offset="1" stop-color="${dshade(o, -0.35)}"/></linearGradient>`,
  );
  const l = `url(#${d})`,
    a = "#6a4426",
    h = "#3a2412",
    grip = (t = 16) => `<rect x="-2.6" y="-4" width="5.2" height="${t}" rx="2" fill="${h}" stroke="${OL}" stroke-width="1.3"/>`,
    guard = (t = 22) =>
      `<rect x="${-t / 2}" y="-7" width="${t}" height="5" rx="2" fill="${i || dshade(o, -0.25)}" stroke="${OL}" stroke-width="1.4"/>`,
    blade = (t, e, s = 0) =>
      s
        ? `<path d="M${-e / 2} -6 Q${-e / 2 - s} ${0.6 * -t} ${-e / 2 + 0.4 * s} ${-t} Q${e / 2 + 0.6 * s} ${0.7 * -t} ${e / 2} -6 Z" fill="${l}" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/>`
        : `<path d="M${-e / 2} -6 L${-e / 2} ${-t + e} L0 ${-t} L${e / 2} ${-t + e} L${e / 2} -6 Z" fill="${l}" stroke="${OL}" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -8 L0 ${-t + e}" stroke="${dshade(o, -0.35)}" stroke-width="1"/>`,
    haft = (t, e = a) => `<rect x="-2.4" y="${-t}" width="4.8" height="${t + 14}" rx="2" fill="${e}" stroke="${OL}" stroke-width="1.3"/>`;
  switch (r) {
    case "dagger":
      return grip(12) + guard(14) + blade(30, 8);
    case "scimitar":
      return grip() + guard(16) + blade(56, 10, 12);
    case "sword":
      return grip() + guard(22) + blade(62, 9);
    case "godsword":
      return (
        grip(20) +
        `<rect x="-14" y="-12" width="28" height="9" rx="2" fill="${i || "#c8a040"}" stroke="${OL}" stroke-width="1.6"/>` +
        blade(92, 15)
      );
    case "battleaxe":
      return (
        haft(58) +
        `<path d="M2 -58 Q24 -66 24 -46 Q24 -30 2 -36 Z M-2 -58 Q-24 -66 -24 -46 Q-24 -30 -2 -36 Z" fill="${l}" stroke="${OL}" stroke-width="1.6"/>`
      );
    case "maul":
      return (
        haft(60) +
        `<rect x="-16" y="-74" width="32" height="20" rx="3" fill="${l}" stroke="${OL}" stroke-width="1.8"/><path d="M-16 -64 L16 -64" stroke="${dshade(o, -0.4)}" stroke-width="1.5"/>`
      );
    case "spear":
      return (
        haft(70) +
        `<path d="M-5 -70 L0 -92 L5 -70 Z" fill="${l}" stroke="${OL}" stroke-width="1.5"/><rect x="-4" y="-71" width="8" height="4" fill="${i || "#c03030"}" stroke="${OL}"/>`
      );
    case "trident":
      return (
        haft(70, dshade(o, -0.3)) +
        `<path d="M-12 -70 L-12 -86 M0 -70 L0 -94 M12 -70 L12 -86 M-12 -70 L12 -70" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-12 -70 L-12 -86 M0 -70 L0 -94 M12 -70 L12 -86 M-12 -70 L12 -70" stroke="${dshade(o, 0.3)}" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-60" r="4" fill="#4ac8ff" stroke="${OL}"/>`
      );
    case "scythe":
    case "scythe2":
      return haft(80, "#3a2a3a") + `<path d="M0 -80 Q-40 -92 -54 -64 Q-36 -80 0 -72 Z" fill="${l}" stroke="${OL}" stroke-width="1.6"/>`;
    case "staff":
      return (
        haft(82) +
        `<circle cx="0" cy="-88" r="8" fill="${o}" stroke="${OL}" stroke-width="1.8"/><circle cx="-2.5" cy="-91" r="2.5" fill="#fff" opacity=".7"/><circle cx="0" cy="-88" r="14" fill="${o}" opacity=".18"/><path d="M-6 -80 Q0 -76 6 -80" stroke="${i || "#c8a040"}" stroke-width="2.5" fill="none"/>`
      );
    case "wand":
      return `<rect x="-2" y="-34" width="4" height="40" rx="2" fill="${h}" stroke="${OL}" stroke-width="1.2"/><circle cx="0" cy="-37" r="5" fill="${o}" stroke="${OL}" stroke-width="1.4"/><circle cx="0" cy="-37" r="10" fill="${o}" opacity=".25"/>`;
    case "whip":
      return (
        grip(14) +
        `<path d="M0 -4 Q-30 -20 -14 -44 Q4 -60 -22 -76" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M0 -4 Q-30 -20 -14 -44 Q4 -60 -22 -76" stroke="${o}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
      );
    case "claws":
      return `<g transform="rotate(28)">${[-6, 0, 6].map((t) => `<path d="M${t - 2} -2 Q${t - 4} -22 ${t + 4} -30 Q${t + 2} -18 ${t + 2} -2 Z" fill="${l}" stroke="${OL}" stroke-width="1.3"/>`).join("")}<circle cx="0" cy="0" r="8" fill="${dshade(o, -0.3)}" stroke="${OL}" stroke-width="1.8"/></g>`;
    case "blowpipe":
      return `<rect x="-3" y="-60" width="6" height="68" rx="3" fill="${l}" stroke="${OL}" stroke-width="1.4"/><rect x="-5" y="-30" width="10" height="8" rx="2" fill="#2a8a4a" stroke="${OL}"/>`;
    case "shortbow":
    case "longbow": {
      const t = "longbow" === r ? 62 : 44;
      return `<path d="M-4 ${t} Q-30 0 -4 ${-t}" stroke="${OL}" stroke-width="6.5" fill="none" stroke-linecap="round"/><path d="M-4 ${t} Q-30 0 -4 ${-t}" stroke="${o}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-4 ${t} L-4 ${-t}" stroke="#e8e0c8" stroke-width="1.1"/><rect x="-22" y="-6" width="8" height="12" rx="2" fill="${i || h}" stroke="${OL}"/>`;
    }
    case "crossbow":
      return `<g transform="rotate(80)"><rect x="-4" y="-46" width="8" height="54" rx="2" fill="${a}" stroke="${OL}" stroke-width="1.4"/><path d="M-26 -36 Q0 -48 26 -36" stroke="${OL}" stroke-width="6" fill="none"/><path d="M-26 -36 Q0 -48 26 -36" stroke="${o}" stroke-width="3.5" fill="none"/><path d="M-26 -36 L0 -24 L26 -36" stroke="#e8e0c8" stroke-width="1"/></g>`;
    default:
      return grip() + guard(18) + blade(54, 9);
  }
}
function boot45() {
  (boot44(), (UI.force = !0), render());
}
((viewCharacter = ((t) =>
  function () {
    const e = t(),
      slot = (t, e) => {
        const s = S.equip[t],
          r = S.cosmetic?.[t],
          o = s ? ITEMS[s] : null,
          i = o?.quality ? QUAL[o.quality].c : null;
        return `<button class="cslot ${s ? "" : "empty"}" data-act="${s ? "item-eq" : ""}" data-slot="${t}" ${i ? `style="--q:${i}"` : ""}>${s ? itemIcon(s) : `<span class="emo ph">${e}</span>`}${r ? '<i class="look">👁️</i>' : ""}<small>${t}</small></button>`;
      },
      o = `<div class="char-stage"><div class="cs-col">${[
        ["head", "⛑️"],
        ["neck", "📿"],
        ["body", "🦺"],
        ["legs", "👖"],
        ["feet", "👢"],
      ]
        .map(([t, e]) => slot(t, e))
        .join("")}</div><div class="doll-wrap v2">${dollSVG()}</div><div class="cs-col">${[
        ["cape", "🧣"],
        ["weapon", "🗡️"],
        ["shield", "🛡️"],
        ["hands", "🧤"],
        ["ring", "💍"],
      ]
        .map(([t, e]) => slot(t, e))
        .join("")}</div></div>`;
    return e.replace(/<div class="panel char"><div class="doll-wrap">[\s\S]*?<\/svg><\/div>/, `<div class="panel char v2">${o}`);
  })(viewCharacter)),
  (VIEWS.character = ((t) =>
    function () {
      return rebrand(t());
    })(viewCharacter)),
  (viewSig = ((t) =>
    function () {
      return "character" === UI.view ? t() + JSON.stringify(S.equip) + JSON.stringify(S.cosmetic || {}) : t();
    })(viewSig)));
//# sourceURL=ext45.js
