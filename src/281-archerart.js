"use strict";
const PDA_T = {
    bronze: "bronze",
    iron: "ferrous",
    steel: "steel",
    gold: "gold",
    bluesteel: "bluesteel",
    ancientmetal: "ancient",
    volcanic: "volcanic",
  },
  PDA_ORDER = [
    ["legs", "legs", /_r_chaps$/],
    ["feet", "boots", /_r_boots$/],
    ["body", "body", /_r_body$/],
    ["head", "helmet", /_r_coif$/],
    ["hands", "gloves", /_r_vambs$/],
    ["shield", "shield", /_armguard(_[dh])?$/],
    ["weapon", "weapon", /_rbow$/],
  ];
pdSVG = ((orig) =>
  function (cls = "") {
    if ("archer" !== pdPose()) return orig.apply(this, arguments);
    const k = 0.9613,
      sx = PD_W / 760,
      sy = PD_H / 1358,
      X = -134 * sx + (27 / k) * sx,
      Y = -3 * sy - (11 / k) * sy,
      W = (1024 * sx) / k,
      H = (1536 * sy) / k,
      f = (v) => v.toFixed(2),
      px = (n) => X + (n * W) / 1024,
      py = (n) => Y + (n * H) / 1536,
      img = (n) =>
        `<image href="${pdURL("archer2/" + n)}" x="${f(X)}" y="${f(Y)}" width="${f(W)}" height="${f(H)}" onerror="artRetry(this)"/>`,
      eq = {};
    for (const [slot, layer, re] of PDA_ORDER) {
      let id = pdLook(slot);
      if (((id && re.test(id)) || (id = S.equip?.[slot]), !id || !re.test(id))) continue;
      const t = PDA_T[/^rm_([a-z]+)_/.exec(id)?.[1]];
      t && (eq[layer] = t);
    }
    let s =
      `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg">` +
      img(eq.body ? "skin" : "skin_naked");
    for (const [, l] of PDA_ORDER)
      ((s += img(`${eq[l] || "naked"}/${l}`)),
        "body" === l &&
          eq.weapon &&
          (eq.body ||
            (s += `<line x1="${f(px(452))}" y1="${f(py(414))}" x2="${f(px(692))}" y2="${f(py(726))}" stroke="#7a6a52" stroke-width="${f((2.4 * W) / 1024)}" stroke-linecap="round"/>`),
          (s += img(`${eq.weapon}/rig`))));
    return s + "</svg>";
  })(pdSVG);
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=archerart.js
