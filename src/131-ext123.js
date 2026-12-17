"use strict";
Object.assign(AR_ST, {
  holy: { m: "regal", v: 8, base: "#e8e6f0", lite: "#ffffff", dark: "#6a6a84", acc: "#ffd24a", gem: "#3a6ae0" },
  antigod: { m: "demonic", v: 7, base: "#2a1418", lite: "#8a2a2a", dark: "#0a0405", acc: "#c8302a", glow: "#ff6a1a" },
  avian: { m: "regal", v: 8, base: "#f0ece0", lite: "#ffffff", dark: "#8a8470", acc: "#e8c040", gem: "#40c8e8" },
  goblin: { m: "forged", v: 1, base: "#6a5a3a", lite: "#a89060", dark: "#2a2214", acc: "#5a7a3a" },
  crypt_d: { m: "volcanic", v: 5, base: "#4a4440", lite: "#8a8078", dark: "#141210", acc: "#5a3a2a", glow: "#ff7a4a" },
  crypt_g: { m: "volcanic", v: 5, base: "#44483e", lite: "#888c78", dark: "#121410", acc: "#3a4a2a", glow: "#8aff5a" },
  crypt_t: { m: "volcanic", v: 5, base: "#40464c", lite: "#7a8690", dark: "#101418", acc: "#2a3a4a", glow: "#6ad8ff" },
  crypt_v: { m: "volcanic", v: 5, base: "#4a4638", lite: "#8a8468", dark: "#141208", acc: "#4a4a2a", glow: "#d8ff6a" },
  warlord: { m: "demonic", v: 7, base: "#3a3a44", lite: "#8a8a9a", dark: "#101014", acc: "#8a2a2a", glow: "#ff3a2a" },
  zealot: { m: "fluted", v: 3, base: "#c8ccd4", lite: "#ffffff", dark: "#545860", acc: "#a01a2a" },
  crystal: { m: "ethereal", v: 9, base: "#8ae8f0", lite: "#e8ffff", dark: "#2a7a88", acc: "#e8ffff", glow: "#bff8ff" },
  celestial: { m: "ethereal", v: 10, base: "#fff2c8", lite: "#ffffff", dark: "#a08850", acc: "#ffe28a", glow: "#ffd86a" },
});
const AR_NAMED = [
    [/^kaelth_/, "holy"],
    [/^zamorak/, "antigod"],
    [/^seraphae_/, "avian"],
    [/^orum_/, "goblin"],
    [/^dharoks_/, "crypt_d"],
    [/^guthans_/, "crypt_g"],
    [/^torags_/, "crypt_t"],
    [/^veracs_/, "crypt_v"],
    [/titan/, "warlord"],
    [/^(inquisitors_|arbiter_)/, "zealot"],
    [/^crystal_|faerdhinen|saeldor/, "crystal"],
    [/^celestial_/, "celestial"],
  ],
  CLOTH_KINDS = new Set(["robe", "robeskirt", "hat", "ghostrobe"]),
  LEATHER_KINDS = new Set(["dhidebody", "chaps", "coif"]),
  AR_W2 = new Set([
    "godsword",
    "battleaxe",
    "spear",
    "maul",
    "sword",
    "longbow",
    "shortbow",
    "crossbow",
    "staff",
    "wand",
    "whip",
    "trident",
  ]);
function arPalette(t, e) {
  const a = /^#[0-9a-f]{6}$/i.test(t || "") ? t : "#7a6a5a";
  return { base: a, lite: mixHex(a, "#ffffff", 0.55), dark: mixHex(a, "#000000", 0.6), acc: e || mixHex(a, "#ffd84a", 0.55) };
}
const SLOT_PIECE = { head: "full_helm", body: "platebody", legs: "platelegs", shield: "kiteshield", hands: "gauntlets", feet: "sabatons" };
arInfo = ((t) =>
  function (e) {
    const a = t(e);
    if (a || !e?.id || (e.cosmetic && !e.slot)) return a;
    const r = qBase(e.id),
      o = e.quality || 0,
      s = o ? QUAL[o].c : null,
      l = e.slot;
    if (!l || ["pickaxe", "hatchet", "rod", "mattock", "ammo", "ring", "neck", "cape"].includes(l)) return null;
    const i = (AR_NAMED.find(([t]) => t.test(r)) || [])[1],
      mk = (t, e, a = {}) => ({ fam: i || "own", st: t, piece: e, q: o, tr: s || a.tr || null, gold: 4 === o, ...a });
    if ("weapon" === l) {
      if (!AR_W2.has(e.kind) && !i) return null;
      return mk(i ? AR_ST[i] : { m: "forged", v: 2, own: 1, ...arPalette(e.tint, e.trim) }, AR_W2.has(e.kind) ? e.kind : "scimitar", {
        wk: e.kind,
      });
    }
    if (/^ahrims_/.test(r))
      return mk({ m: "shadow", v: 6, ...arPalette("#2e3448", "#8ab0d8"), glow: "#8ab0ff" }, SLOT_PIECE[l], {
        cloth: 1,
        hood: "head" === l,
      });
    if (/^karils_/.test(r)) return mk({ m: "shadow", v: 6, ...arPalette("#3a3a2e", "#b8a060") }, SLOT_PIECE[l], { leather: 1 });
    if (i && SLOT_PIECE[l])
      return mk(AR_ST[i], SLOT_PIECE[l], "dhidebody" === e.kind || "chaps" === e.kind || "coif" === e.kind ? { leather: 1 } : {});
    if (
      CLOTH_KINDS.has(e.kind) ||
      ("head" === l && "hat" === e.kind) ||
      ("feet" === l && /robe|mystic|wizard|boots/.test(r) && "boots" === e.kind && (e.matk || 0) > 0)
    ) {
      const t = (e.name || "").toLowerCase();
      return mk({ m: "shadow", v: 1, ...arPalette(e.tint, e.trim) }, SLOT_PIECE[l] || "platebody", {
        cloth: 1,
        hood: /hood|cowl/.test(t),
        mask: /mask/.test(t),
        cap: /helm|cap|bandana|beret/.test(t),
      });
    }
    if (LEATHER_KINDS.has(e.kind) || ("hands" === l && /vambrace|gloves/.test(r)) || ("feet" === l && "boots" === e.kind)) {
      const t = /dhide|dragon|d'hide|skin/i.test(r + " " + (e.name || ""));
      return mk({ m: "shadow", v: 2, ...arPalette(e.tint, e.trim) }, SLOT_PIECE[l] || "platebody", { leather: 1, scales: t });
    }
    return null;
  })(arInfo);
const clothG = (t) => t.g("cl", t.S.base);
function clothBody(t) {
  const e = t.S,
    a = clothG(t),
    r = t.tr || e.acc,
    o = [],
    limb = (t, e, a) =>
      `<path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${AR_O}" stroke-width="${e + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${a}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (
    t.icon ||
      o.push(
        limb(
          [
            [72, 74],
            [62, 110],
            [58, 128],
          ],
          15,
          a,
        ),
        limb(
          [
            [128, 74],
            [138, 110],
            [142, 128],
          ],
          15,
          a,
        ),
        `<path d="M48 124 L68 124 L70 144 L46 144 Z M132 124 L152 124 L154 144 L130 144 Z" fill="${a}" ${AR_K(2)}/><path d="M47 140 L69 140 M131 140 L153 140" stroke="${r}" stroke-width="2.4"/>`,
      ),
    o.push(`<path d="M72 66 Q100 58 128 66 L134 150 Q100 160 66 150 Z" fill="${a}" ${AR_K(2.3)}/>`),
    o.push(
      `<path d="M86 64 L100 98 L114 64" fill="${dshade(e.base, -0.35)}" ${AR_K(1.4)}/><path d="M86 64 L100 98 L114 64" fill="none" stroke="${r}" stroke-width="2.2"/>`,
    ),
    o.push(
      `<path d="M100 98 L100 152" stroke="${r}" stroke-width="3"/><path d="M92 104 L92 150 M108 104 L108 150" stroke="${dshade(e.base, -0.4)}" stroke-width="1.2" opacity=".7"/>`,
    ),
    o.push(
      `<path d="M70 120 Q100 128 130 120 L131 130 Q100 138 69 130 Z" fill="${r}" ${AR_K(1.3)}/><circle cx="100" cy="128" r="3.2" fill="${e.glow || dshade(r, -0.3)}" ${AR_K(0.8)}/>`,
    ),
    e.glow
      ? o.push(t.glow("M96 108 l4 -4 l4 4 M96 116 l4 -4 l4 4", e.glow, 0.8))
      : o.push(arSpark(84, 86, 0.5, r) + arSpark(116, 92, 0.45, r) + arSpark(90, 140, 0.4, r)),
    t.gold && o.push(arFil(100, 112, 0.8, "#ffcc33")),
    o.join("")
  );
}
function clothLegs(t) {
  const e = t.S,
    a = clothG(t),
    r = t.tr || e.acc;
  return `<path d="M78 144 L122 144 L136 228 Q100 236 64 228 Z" fill="${a}" ${AR_K(2)}/><path d="M100 150 L100 230 M88 150 L80 230 M112 150 L120 230" stroke="${dshade(e.base, -0.4)}" stroke-width="1.3" opacity=".6"/><path d="M64 228 Q100 236 136 228" stroke="${r}" stroke-width="3" fill="none"/><path d="M66 220 Q100 228 134 220" stroke="${r}" stroke-width="1.2" fill="none" opacity=".7"/>${t.gold ? arFil(100, 200, 0.8, "#ffcc33") : ""}`;
}
function clothHead(t) {
  const e = t.S,
    a = clothG(t),
    r = t.tr || e.acc,
    o = AR_FACE(t.icon);
  return t.hood
    ? `${o}<path d="M78 58 Q72 10 100 8 Q128 10 122 58 L114 58 Q118 26 100 24 Q82 26 86 58 Z" fill="${a}" ${AR_K(2)}/><path d="M86 56 Q82 28 100 24 Q118 28 114 56" fill="none" stroke="${r}" stroke-width="1.6"/>${e.glow ? '<rect x="86" y="26" width="28" height="30" fill="#05060a" opacity=".85"/>' + t.glow("M91 39 L97 40 M109 39 L103 40", e.glow, 1.8) : ""}`
    : t.mask
      ? `${o}<path d="M82 38 Q82 20 100 20 Q118 20 118 38 Z" fill="#5a3a1e" ${AR_K(1.5)}/><path d="M84 34 L116 34 L114 46 Q100 50 86 46 Z" fill="${a}" ${AR_K(1.8)}/><ellipse cx="94" cy="40" rx="3" ry="2" fill="${AR_O}"/><ellipse cx="106" cy="40" rx="3" ry="2" fill="${AR_O}"/>`
      : t.cap
        ? `${o}<path d="M80 36 Q80 16 100 16 Q120 16 120 36 L124 38 L76 38 Z" fill="${a}" ${AR_K(2)}/><path d="M78 36 L122 36" stroke="${r}" stroke-width="2.4"/><circle cx="100" cy="17" r="2.4" fill="${r}" ${AR_K(0.8)}/>`
        : `${o}<path d="M82 38 Q82 20 100 20 Q118 20 118 38 Z" fill="#5a3a1e" ${AR_K(1.5)}/><path d="M72 33 Q100 41 128 33 Q122 27 112 27 Q108 10 100 -4 Q96 6 90 18 Q86 24 88 27 Q78 27 72 33 Z" fill="${a}" ${AR_K(2)}/><path d="M86 28 Q100 32 114 28" stroke="${r}" stroke-width="3" fill="none"/>${arSpark(102, 14, 0.6, r)}${arSpark(94, 22, 0.4, r)}`;
}
function leatherBody(t) {
  const e = t.S,
    a = t.g("lt", e.base),
    r = [],
    o = dshade(e.base, 0.35),
    limb = (t, e, a) =>
      `<path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${AR_O}" stroke-width="${e + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${a}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (
    (t.icon ||
      r.push(
        limb(
          [
            [72, 76],
            [62, 112],
            [59, 134],
          ],
          13,
          "#e6b58c",
        ),
        `<path d="M54 120 L66 122 M134 122 L146 120 M55 127 L65 129 M135 129 L145 127" stroke="${dshade(e.base, -0.15)}" stroke-width="5" stroke-linecap="round"/>`,
        limb(
          [
            [128, 76],
            [138, 112],
            [141, 134],
          ],
          13,
          "#e6b58c",
        ),
      ),
    r.push(`<path d="${AR_TORSO}" fill="${a}" ${AR_K(2.3)}/>`),
    t.scales)
  ) {
    const a = t.uid + "sc";
    (t.defs.push(
      `<pattern id="${a}" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M0 6 Q3.5 0 7 6" fill="none" stroke="${dshade(e.base, -0.45)}" stroke-width=".9"/></pattern>`,
    ),
      r.push(`<path d="${AR_TORSO}" fill="url(#${a})" opacity=".85"/>`));
  }
  (r.push(
    `<path d="M80 72 L80 140 M120 72 L120 140" stroke="${o}" stroke-width="1" stroke-dasharray="2.4 2.4"/><path d="M76 70 L122 138" stroke="${dshade(e.base, -0.5)}" stroke-width="6"/><path d="M76 70 L122 138" stroke="${dshade(e.base, -0.2)}" stroke-width="1.2" stroke-dasharray="2 3"/>`,
  ),
    r.push(
      `<rect x="94" y="96" width="12" height="9" rx="2" fill="${t.tr || "#c8a040"}" ${AR_K(1.1)}/><path d="M77 132 L123 132 L123 140 L77 140 Z" fill="${dshade(e.base, -0.45)}" ${AR_K(1.3)}/><rect x="96" y="131" width="8" height="10" rx="1.4" fill="${t.tr || "#c8a040"}" ${AR_K(1)}/>`,
    ));
  for (const a of [-1, 1]) {
    const s = a < 0 ? 72 : 128;
    r.push(
      `<path d="M${s - 4 * a} 66 Q${s + 16 * a} 62 ${s + 17 * a} 80 Q${s + 6 * a} 85 ${s - 5 * a} 81 Z" fill="${t.g("sp" + s, e.base)}" ${AR_K(1.7)}/><path d="M${s} 72 Q${s + 9 * a} 70 ${s + 13 * a} 78" stroke="${o}" stroke-width=".9" stroke-dasharray="2 2" fill="none"/>`,
    );
  }
  return (t.tr && r.push(t.trim(AR_TORSO, 2.2)), t.gold && r.push(arFil(100, 118, 0.8, "#ffcc33")), r.join(""));
}
function leatherLegs(t) {
  const e = t.S,
    a = t.g("lc", e.base),
    r = [],
    limb = (t, e, a) =>
      `<path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${AR_O}" stroke-width="${e + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${t.map((t) => t.join(" ")).join(" L")}" fill="none" stroke="${a}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (
    r.push(
      limb(
        [
          [91, 148],
          [89, 192],
          [89, 226],
        ],
        18,
        a,
      ),
      limb(
        [
          [109, 148],
          [111, 192],
          [111, 226],
        ],
        18,
        a,
      ),
    ),
    r.push(
      `<path d="M83 160 L83 222 M97 160 L97 222 M103 160 L103 222 M117 160 L117 222" stroke="${dshade(e.base, 0.35)}" stroke-width="1" stroke-dasharray="3 3"/><path d="M80 196 L98 196 M102 196 L120 196" stroke="${dshade(e.base, -0.45)}" stroke-width="4"/>`,
    ),
    r.push(
      `<path d="M78 146 L122 146 L122 156 L78 156 Z" fill="${dshade(e.base, -0.35)}" ${AR_K(1.5)}/><rect x="96" y="147" width="8" height="8" rx="1" fill="${t.tr || "#d8b040"}" ${AR_K(1)}/>`,
    ),
    t.tr && r.push(`<path d="M80 224 L98 224 M102 224 L120 224" stroke="${t.tr}" stroke-width="2.4"/>`),
    r.join("")
  );
}
function leatherHead(t) {
  const e = t.S,
    a = t.g("lh", e.base);
  return `${AR_FACE(t.icon)}<path d="M80 54 Q76 14 100 14 Q124 14 120 54 L114 54 Q118 28 100 26 Q82 28 86 54 Z" fill="${a}" ${AR_K(2)}/><path d="M80 54 Q100 68 120 54" stroke="${AR_O}" stroke-width="2" fill="${dshade(e.base, -0.2)}"/><path d="M100 15 L100 25 M88 18 Q86 30 86 50 M112 18 Q114 30 114 50" stroke="${dshade(e.base, 0.35)}" stroke-width=".9" stroke-dasharray="2 2" fill="none"/>${t.tr ? `<path d="M86 54 Q82 28 100 26 Q118 28 114 54" stroke="${t.tr}" stroke-width="1.6" fill="none"/>` : ""}`;
}
function softHands(t) {
  const e = t.S,
    a = [];
  for (const [r, o] of [
    [58, 146],
    [142, 146],
  ])
    a.push(
      `<path d="M${r - 7} ${o - 16} L${r + 7} ${o - 16} L${r + 8} ${o - 4} L${r - 8} ${o - 4} Z" fill="${t.g("v" + r, e.base)}" ${AR_K(1.3)}/><path d="M${r - 6} ${o - 12} L${r + 6} ${o - 12} M${r - 6} ${o - 8} L${r + 6} ${o - 8}" stroke="${dshade(e.base, -0.4)}" stroke-width="1"/><circle cx="${r}" cy="${o}" r="7.5" fill="${dshade(e.base, 0.05)}" ${AR_K(1.8)}/>${t.tr ? `<path d="M${r - 8} ${o - 4} L${r + 8} ${o - 4}" stroke="${t.tr}" stroke-width="2"/>` : ""}`,
    );
  return a.join("");
}
function softFeet(t) {
  const e = t.S,
    a = [];
  for (const r of [87, 113]) {
    const o = r < 100 ? -1 : 1;
    a.push(
      `<path d="M${r - 10} 214 L${r + 10} 214 L${r + 11} 226 L${r + 12 + 4 * o} 236 Q${r + 4 * o} 242 ${r - 12 + 4 * o} 238 L${r - 11} 226 Z" fill="${t.g("b" + r, e.base)}" ${AR_K(2)}/><path d="M${r - 10} 218 L${r + 10} 218" stroke="${t.tr || dshade(e.base, -0.4)}" stroke-width="${t.tr ? 2.2 : 1.4}"/>`,
    );
  }
  return a.join("");
}
((arBodyFront = ((t) =>
  function (e) {
    return e.cloth ? clothBody(e) : e.leather ? leatherBody(e) : t(e);
  })(arBodyFront)),
  (arLegsFront = ((t) =>
    function (e) {
      return e.cloth ? clothLegs(e) : e.leather ? leatherLegs(e) : t(e);
    })(arLegsFront)),
  (arHelmFront = ((t) =>
    function (e) {
      return e.cloth ? clothHead(e) : e.leather ? leatherHead(e) : t(e);
    })(arHelmFront)),
  (arHandsFront = ((t) =>
    function (e) {
      return e.cloth || e.leather ? softHands(e) : t(e);
    })(arHandsFront)),
  (arFeetFront = ((t) =>
    function (e) {
      return e.cloth || e.leather ? softFeet(e) : t(e);
    })(arFeetFront)),
  (arGauntletIcon = ((t) =>
    function (e) {
      if (!e.cloth && !e.leather) return t(e);
      const a = e.S;
      return `<path d="M9 2 L23 2 L24 18 L8 18 Z" fill="${e.g("gv", a.base)}" ${AR_K(1.2)}/><path d="M9 7 L23 7 M9 12 L23 12" stroke="${dshade(a.base, -0.4)}" stroke-width="1"/><path d="M8 18 Q6 26 10 30 L22 30 Q26 26 24 18 Z" fill="${dshade(a.base, 0.05)}" ${AR_K(1.2)}/>${e.tr ? `<path d="M8 18 L24 18" stroke="${e.tr}" stroke-width="1.6"/>` : ""}`;
    })(arGauntletIcon)),
  (arBootIcon = ((t) =>
    function (e) {
      if (!e.cloth && !e.leather) return t(e);
      const a = e.S;
      return `<path d="M10 4 L19 4 L19 18 L27 21 Q30 23 29 27 L8 27 Z" fill="${e.g("bt", a.base)}" ${AR_K(1.3)}/><path d="M10 8 L19 8" stroke="${e.tr || dshade(a.base, -0.4)}" stroke-width="1.4"/><path d="M8 27 L29 27 L29 29 L8 29 Z" fill="${dshade(a.base, -0.5)}" ${AR_K(1)}/>`;
    })(arBootIcon)),
  (arBodySide = ((t) =>
    function (e) {
      if (!e.cloth && !e.leather) return t(e);
      const a = e.S,
        r = e.cloth ? clothG(e) : e.g("ls", a.base);
      return `<path d="M47 52 Q58 48 68 54 L${e.cloth ? 70 : 67} 96 Q57 100 ${e.cloth ? 44 : 46} 95 Z" fill="${r}" ${AR_K(2)}/>${e.cloth ? `<path d="M52 54 L60 74 L66 55" stroke="${e.tr || a.acc}" stroke-width="1.6" fill="none"/><path d="M46 84 L69 84 L69 89 L46 89 Z" fill="${e.tr || a.acc}" ${AR_K(0.9)}/>` : `<path d="M50 54 L66 92" stroke="${dshade(a.base, -0.5)}" stroke-width="3.4"/><rect x="55" y="70" width="6" height="5" rx="1" fill="${e.tr || "#c8a040"}"/>`}`;
    })(arBodySide)),
  (arLegsSide = ((t) =>
    function (e) {
      return e.cloth
        ? `<path d="M46 92 L68 92 L76 128 L40 128 Z" fill="${clothG(e)}" ${AR_K(1.8)}/><path d="M40 127 L76 127" stroke="${e.tr || e.S.acc}" stroke-width="2"/>`
        : t(e);
    })(arLegsSide)),
  (arHelmSide = ((t) =>
    function (e) {
      if (!e.cloth && !e.leather) return t(e);
      const a = e.S,
        r = e.cloth ? clothG(e) : e.g("lh2", a.base);
      return e.leather || e.hood
        ? `<path d="M45 46 Q42 18 60 18 Q74 18 72 30 L66 30 Q64 24 58 25 Q50 27 52 46 Z" fill="${r}" ${AR_K(1.7)}/>${a.glow ? e.glow("M64 32 L69 33", a.glow, 1.2) : ""}`
        : e.cap || e.mask
          ? `<path d="M46 30 Q47 18 59 18 Q71 18 72 28 L76 30 L46 31 Z" fill="${r}" ${AR_K(1.6)}/>`
          : `<path d="M42 28 Q58 32 76 27 Q70 24 66 24 Q60 6 48 -2 Q52 12 50 24 Q44 25 42 28 Z" fill="${r}" ${AR_K(1.7)}/><path d="M48 26 Q58 29 70 25" stroke="${e.tr || a.acc}" stroke-width="2" fill="none"/>`;
    })(arHelmSide)),
  (arWeapon = ((t) =>
    function (e) {
      const a = e.piece,
        r = e.S;
      if (!AR_W2.has(a)) return t(e);
      const o = e.g("wb", r.base),
        s = e.tr,
        l = r.own ? "#6a4426" : dshade(r.base, -0.35),
        i = s || r.acc,
        d = r.glow ? (t, a) => `<circle cx="${t}" cy="${a}" r="6" fill="${r.glow}" opacity=".5" filter="${e.blur()}"/>` : () => "",
        haft = (t, e = l) =>
          `<rect x="-2.6" y="${-t}" width="5.2" height="${t + 14}" rx="2" fill="${e}" ${AR_K(1.3)}/><path d="M-2.6 6 L2.6 8 M-2.6 10 L2.6 12" stroke="${dshade(e, 0.35)}" stroke-width=".8"/>`;
      switch (a) {
        case "longbow":
        case "shortbow": {
          const t = "longbow" === a ? 60 : 44,
            o = r.base;
          return `<path d="M-2 ${t} Q-30 ${0.5 * t} -26 0 Q-30 ${0.5 * -t} -2 ${-t}" stroke="${AR_O}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-2 ${t} Q-30 ${0.5 * t} -26 0 Q-30 ${0.5 * -t} -2 ${-t}" stroke="${e.g("bw", o)}" stroke-width="4.4" fill="none" stroke-linecap="round"/>\n        <path d="M-2 ${t} L-2 ${-t}" stroke="#ece4cc" stroke-width="1.1"/><rect x="-29" y="-7" width="7" height="14" rx="2" fill="${i}" ${AR_K(1.1)}/><path d="M-29 -3 L-22 -3 M-29 1 L-22 1" stroke="${dshade(i, -0.4)}" stroke-width=".8"/>\n        <circle cx="-2" cy="${t}" r="2.4" fill="${i}" ${AR_K(0.8)}/><circle cx="-2" cy="${-t}" r="2.4" fill="${i}" ${AR_K(0.8)}/>${r.glow ? e.glow(`M-24 ${0.4 * -t} Q-27 0 -24 ${0.4 * t}`, r.glow, 1) : ""}`;
        }
        case "crossbow":
          return `<g transform="rotate(80)"><rect x="-4" y="-46" width="8" height="54" rx="2" fill="${l}" ${AR_K(1.4)}/><path d="M-27 -36 Q0 -50 27 -36" stroke="${AR_O}" stroke-width="6.4" fill="none"/><path d="M-27 -36 Q0 -50 27 -36" stroke="${o}" stroke-width="3.8" fill="none"/><path d="M-27 -36 L0 -30 L27 -36" stroke="#ece4cc" stroke-width="1"/><path d="M-1.4 -50 L0 -58 L1.4 -50 Z" fill="${dshade(r.base, 0.3)}" ${AR_K(1)}/><rect x="-6" y="-12" width="12" height="6" rx="1.6" fill="${i}" ${AR_K(1)}/></g>`;
        case "staff":
          return `${d(0, -88)}${haft(80)}<path d="M-6 -78 Q-12 -90 -4 -98 M6 -78 Q12 -90 4 -98" stroke="${AR_O}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-6 -78 Q-12 -90 -4 -98 M6 -78 Q12 -90 4 -98" stroke="${i}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="0" cy="-88" r="7" fill="${r.glow || r.base}" ${AR_K(1.6)}/><circle cx="-2.4" cy="-90.4" r="2.2" fill="#fff" opacity=".8"/><path d="M-5 -74 L5 -74" stroke="${i}" stroke-width="3"/>`;
        case "wand":
          return `${d(0, -38)}<rect x="-2" y="-34" width="4" height="42" rx="2" fill="${l}" ${AR_K(1.2)}/><path d="M0 -44 L4 -36 L0 -30 L-4 -36 Z" fill="${r.glow || r.base}" ${AR_K(1.2)}/><path d="M-3 -26 L3 -26 M-3 -20 L3 -20" stroke="${i}" stroke-width="1.6"/>`;
        case "godsword": {
          const t = 96;
          return `<rect x="-3" y="-4" width="6" height="22" rx="2" fill="#3a2412" ${AR_K(1.3)}/><circle cx="0" cy="18" r="4.2" fill="${i}" ${AR_K(1.2)}/><path d="M-8 -12 L-8 ${14 - t} L0 ${-t} L8 ${14 - t} L8 -12 Z" fill="${o}" ${AR_K(1.8)}/><path d="M0 -14 L0 ${14 - t}" stroke="${dshade(r.base, -0.35)}" stroke-width="1.6"/>${r.glow ? e.glow("M0 -16 L0 " + (16 - t), r.glow, 1.2) : ""}<path d="M-16 -16 L16 -16 L13 -6 L-13 -6 Z" fill="${i}" ${AR_K(1.6)}/><path d="M-16 -16 Q-22 -24 -20 -30 M16 -16 Q22 -24 20 -30" stroke="${i}" stroke-width="3" fill="none"/><circle cx="0" cy="-11" r="3" fill="${r.gem || r.glow || "#c03030"}" ${AR_K(0.8)}/>`;
        }
        case "battleaxe":
          return `${haft(60)}<path d="M2 -60 Q28 -70 28 -46 Q28 -28 2 -34 Z" fill="${o}" ${AR_K(1.7)}/><path d="M-2 -58 Q-18 -62 -20 -50 Q-18 -40 -2 -40 Z" fill="${o}" ${AR_K(1.5)}/><path d="M24 -60 Q30 -46 24 -32" stroke="${dshade(r.base, 0.5)}" stroke-width="1.4" fill="none"/>${r.glow ? e.glow("M24 -58 Q30 -46 24 -34", r.glow, 1) : ""}<rect x="-4" y="-62" width="8" height="26" rx="1.6" fill="${i}" ${AR_K(1.1)}/>`;
        case "spear":
          return `${haft(72)}<path d="M-6 -70 L0 -96 L6 -70 Q0 -64 -6 -70 Z" fill="${o}" ${AR_K(1.5)}/><path d="M0 -92 L0 -72" stroke="${dshade(r.base, -0.35)}" stroke-width="1"/><rect x="-4.4" y="-72" width="8.8" height="5" fill="${i}" ${AR_K(1)}/><path d="M-4 -66 Q-10 -60 -8 -52 M4 -66 Q10 -60 8 -52" stroke="${e.tr || "#a02020"}" stroke-width="2" fill="none"/>`;
        case "maul": {
          const t = (e.wk || "") + " " + (ITEMS[e.id]?.name || "");
          return "crypt_v" === e.fam || /flail/.test(t)
            ? `${haft(46)}<path d="M0 -46 Q6 -54 4 -62" stroke="#777" stroke-width="2" fill="none" stroke-dasharray="2 1.4"/><circle cx="5" cy="-70" r="9" fill="${o}" ${AR_K(1.6)}/>${[
                0, 60, 120, 180, 240, 300,
              ]
                .map((t) => {
                  const e = (t * Math.PI) / 180;
                  return `<path d="M${(5 + 8 * Math.cos(e)).toFixed(1)} ${(8 * Math.sin(e) - 70).toFixed(1)} L${(5 + 13 * Math.cos(e)).toFixed(1)} ${(13 * Math.sin(e) - 70).toFixed(1)}" stroke="${AR_O}" stroke-width="2.4" stroke-linecap="round"/>`;
                })
                .join("")}${r.glow ? `<circle cx="5" cy="-70" r="3" fill="${r.glow}"/>` : ""}`
            : `${haft(58)}<path d="M-16 -74 L16 -74 L18 -70 L18 -56 L16 -52 L-16 -52 L-18 -56 L-18 -70 Z" fill="${o}" ${AR_K(1.8)}/><path d="M-16 -63 L16 -63" stroke="${dshade(r.base, -0.45)}" stroke-width="1.4"/>${r.glow ? e.glow("M-12 -70 L-6 -64 L-12 -56 M12 -70 L6 -64 L12 -56", r.glow, 1) : ""}<rect x="-4" y="-52" width="8" height="5" fill="${i}" ${AR_K(1)}/>`;
        }
        case "sword":
          return t(e);
        case "whip":
          return `<rect x="-2.6" y="-4" width="5.2" height="14" rx="2" fill="#2a1a2a" ${AR_K(1.2)}/><path d="M0 -4 Q-30 -20 -14 -44 Q4 -60 -22 -78" stroke="${AR_O}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M0 -4 Q-30 -20 -14 -44 Q4 -60 -22 -78" stroke="${o}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
        case "trident":
          return `${haft(70, dshade(r.base, -0.3))}<path d="M-12 -70 L-12 -88 M0 -70 L0 -96 M12 -70 L12 -88 M-12 -70 L12 -70" stroke="${AR_O}" stroke-width="5" stroke-linecap="round"/><path d="M-12 -70 L-12 -88 M0 -70 L0 -96 M12 -70 L12 -88 M-12 -70 L12 -70" stroke="${dshade(r.base, 0.3)}" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-74" r="3.4" fill="${r.glow || i}" ${AR_K(1)}/>`;
        default:
          return t({ ...e, piece: "scimitar" });
      }
    })(arWeapon)),
  (arInfo = ((t) =>
    function (e) {
      const a = t(e);
      return (a && (a.id = e.id), a);
    })(arInfo)),
  (heroSVG = ((t) =>
    function () {
      const e = t.apply(this, arguments),
        a = HERO_LOOK ? HERO_LOOK("weapon") : lookOf("weapon"),
        r = a && ITEMS[a],
        o = r && arInfo(r);
      if (!o || !["longbow", "shortbow", "crossbow", "staff", "wand"].includes(o.piece)) return e;
      const s = arCtx(o, !1),
        l = `<g transform="scale(.8)">${arWeapon(s)}</g>`;
      return ["longbow", "shortbow"].includes(o.piece)
        ? e
            .replace(
              /<g transform="translate\(86 66\) scale\(-1 1\)"><\/g>/,
              `<g transform="translate(65.6 66) scale(-.8 .8)">${arWeapon(s)}</g>`,
            )
            .replace(/<defs>/, `<defs>${s.defs.join("")}`)
        : e
            .replace(/(<g transform="translate\(86 66\) (?:rotate\(10\)|scale\(-1 1\))">)(<\/g>)/, `$1${l}$2`)
            .replace(/<defs>/, `<defs>${s.defs.join("")}`);
    })(heroSVG)));
for (const t in _iconCache) delete _iconCache[t];
try {
  ((UI.force = !0), render());
} catch (t) {}
//# sourceURL=ext123.js
