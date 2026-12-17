"use strict";
const PD_V = 14,
  PD_W = 322,
  PD_H = 608,
  PD_LUM = 0.568,
  PD_ART_W = 342,
  PD_WARD_W = 364,
  PD_TIERS = {
    bronze: "bronze",
    iron: "ferrous",
    steel: "steel",
    gold: "gold",
    ancientmetal: "ancient",
    volcanic: "volcanic",
    bluesteel: "bluesteel",
  },
  PD_SLOTS = {
    head: { layer: "helmet", kinds: /full_helm|med_helm|helm/ },
    body: { layer: "body", kinds: /platebody|chainbody/ },
    legs: { layer: "legs", kinds: /platelegs|plateskirt/ },
    feet: { layer: "boots", kinds: /sabatons|boots/ },
    hands: { layer: "gloves", kinds: /gauntlets|gloves|vambraces|bracers/ },
    shield: { layer: "shield", kinds: /kiteshield|sq_shield|dfs|defender|shield/ },
    weapon: { layer: "sword", kinds: /scimitar|sword|longsword|godsword|blade|dagger/ },
  },
  PD_ORDER = ["legs", "boots", "body", "sword", "sword_g", "sword_gx", "hand", "gloves", "glove_far", "helmet", "shield"],
  pdURL = (n) => artURL(`art/p/${n}.webp`),
  pdLook = (s) => {
    try {
      return "function" == typeof lookOf ? lookOf(s) : S.equip[s];
    } catch (e) {
      return S?.equip?.[s];
    }
  };
function pdWorn() {
  const w = {};
  for (const [slot, d] of Object.entries(PD_SLOTS)) {
    const id = pdLook(slot),
      it = id && ITEMS[id];
    if (!it || /^rm_/.test(id) || !d.kinds.test(it.kind || "")) continue;
    const dir = PD_TIERS[id.split("_")[0]];
    w[d.layer] = dir ? { dir: dir, tint: "" } : { dir: "bronze", tint: it.tint || "#9a9aa2" };
    const wm = dir && "shield" === slot && /_(dfward|dbward)$/.exec(id);
    wm && "gold" !== dir && (w.shield.file = wm[1]);
  }
  if (w.sword && w.gloves) {
    (w.sword.dir === w.gloves.dir && w.sword.tint === w.gloves.tint ? (w.sword_g = w.sword) : ((w.sword_gx = w.sword), (w.hand = w.gloves)),
      (w.glove_far = w.gloves),
      delete w.sword,
      delete w.gloves);
  }
  return w;
}
function pdFilter(hex) {
  const c = hex.replace("#", ""),
    mix = (v) => 0.85 * v + 0.15,
    r = mix(parseInt(c.slice(0, 2), 16) / 255),
    g = mix(parseInt(c.slice(2, 4), 16) / 255),
    b = mix(parseInt(c.slice(4, 6), 16) / 255),
    k = 1 / 0.568,
    row = (v) => `${(v * k * 0.3).toFixed(3)} ${(v * k * 0.59).toFixed(3)} ${(v * k * 0.11).toFixed(3)} 0 0`;
  return `<filter id="pdt${c}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${row(r)} ${row(g)} ${row(b)} 0 0 0 1 0"/></filter>`;
}
function pdSVG(cls = "") {
  const w = pdWorn(),
    keys = Object.keys(w),
    tints = new Set(keys.map((k) => w[k].tint).filter(Boolean)),
    img = (n, f, wide) =>
      `<image href="${pdURL(n)}" width="${wide ? 117208 / 342 : 322}" height="608"${f ? ` filter="url(#pdt${f.replace("#", "")})"` : ""} onerror="artRetry(this)"/>`,
    mid =
      "pdm" +
      (keys
        .map((k) => k + w[k].dir + (w[k].file || ""))
        .sort()
        .join("_") || "bare");
  let s = `<svg class="pd-hero ${cls}" viewBox="0 0 322 608" xmlns="http://www.w3.org/2000/svg"><defs>${[...tints].map(pdFilter).join("")}`;
  (keys.length &&
    (s += `<mask id="${mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="322" height="608"><rect width="322" height="608" fill="#fff"/>${keys.map((k) => img(((k) => `${w[k].dir}/hide_${w[k].file || ("hand" === k || "sword_gx" === k ? "sword_g" : k)}`)(k), "", !!w[k].file)).join("")}</mask>`),
    (s += `</defs><g${keys.length ? ` mask="url(#${mid})"` : ""}>${img("base")}</g>`));
  for (const l of PD_ORDER) {
    if (!(l in w)) continue;
    const { dir: dir, tint: tint } = w[l];
    w[l].file
      ? (s += img(`${dir}/${w[l].file}`, "", !0))
      : (s += tint && "glove_far" !== l ? img(`${dir}/${l}_r`) + img(`${dir}/${l}_m`, tint) : img(`${dir}/${l}`));
  }
  return s + "</svg>";
}
((heroSVG = function () {
  return pdSVG("pd-side");
}),
  (dollSVG = function () {
    return pdSVG("pd-doll");
  }),
  setTimeout(() => {
    const w = pdWorn();
    for (const k in w) {
      new Image().src = pdURL(`${w[k].dir}/${w[k].file || k}`);
    }
  }, 2e3));
{
  const st = document.createElement("style");
  ((st.textContent =
    "\n.pd-hero{overflow:visible}\n.b-hero .pd-hero{height:100%;width:auto}\n.doll-wrap .pd-hero{width:100%;height:100%;max-height:330px}"),
    document.head.appendChild(st));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=paperdoll.js
