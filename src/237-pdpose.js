"use strict";
const PDP_TINT = { iron: "#70727a", steel: "#c4c8d0", bluesteel: "#4a84e0", ancientmetal: "#6a9a5a", volcanic: "#b0401a" },
  PDP_SLOTS = {
    archer: [
      ["legs", "legs", /_r_chaps$/],
      ["feet", "boots", /_r_boots$/],
      ["body", "body", /_r_body$/],
      ["hands", "gloves", /_r_vambs$/],
      ["head", "helmet", /_r_coif$/],
      ["weapon", "weapon", /_rbow$/],
      ["shield", "shield", /_armguard(_[dh])?$/],
    ],
    caster: [
      ["feet", "boots", /_m_boots$/],
      ["legs", "legs", /_m_skirt$/],
      ["body", "body", /_m_robe$/],
      ["hands", "gloves", /_m_gloves$/],
      ["head", "helmet", /_m_hat$/],
      ["shield", "shield", /_tome(_[dh])?$/],
      ["weapon", "weapon", /_mstaff$/],
    ],
  };
function pdPose() {
  const w = ITEMS[S?.equip?.weapon];
  return w
    ? "magic" === w.wclass || ["staff", "wand", "trident"].includes(w.kind)
      ? "caster"
      : ["longbow", "shortbow"].includes(w.kind)
        ? "archer"
        : null
    : null;
}
pdSVG = ((orig) =>
  function (cls = "") {
    const pose = pdPose();
    if (!pose) return orig.apply(this, arguments);
    const sx = PD_W / 760,
      sy = PD_H / 1358,
      X = -134 * sx,
      Y = -3 * sy,
      W = 1024 * sx,
      H = 1536 * sy,
      img = (n, f) =>
        `<image href="${pdURL(n)}" x="${X.toFixed(2)}" y="${Y.toFixed(2)}" width="${W.toFixed(2)}" height="${H.toFixed(2)}"${f ? ` filter="url(#pdt${f.replace("#", "")})"` : ""} onerror="artRetry(this)"/>`,
      L = [];
    for (const [slot, layer, re] of PDP_SLOTS[pose]) {
      let id = pdLook(slot);
      if (((id && re.test(id)) || (id = S.equip?.[slot]), !id || !re.test(id))) continue;
      const m = /^rm_([a-z]+)_/.exec(id)?.[1];
      m && L.push([layer, "bronze" === m ? "" : PDP_TINT[m] || ITEMS[`${m}_bar`]?.tint || "#9a9aa2"]);
    }
    const tints = new Set(L.map((l) => l[1]).filter(Boolean)),
      mid = "pdp" + pose + L.map((l) => l[0]).join("");
    let s = `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg"><defs>${[...tints].map(pdFilter).join("")}`;
    (L.length &&
      (s += `<mask id="${mid}" maskUnits="userSpaceOnUse" x="${X}" y="${Y}" width="${W}" height="${H}"><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#fff"/>${L.map(([l]) => img(`${pose}/bronze/hide_${l}`)).join("")}</mask>`),
      (s += `</defs><g${L.length ? ` mask="url(#${mid})"` : ""}>${img(`${pose}/base`)}</g>`));
    for (const [l, t] of L) s += t ? img(`${pose}/bronze/${l}_r`) + img(`${pose}/bronze/${l}_m`, t) : img(`${pose}/bronze/${l}`);
    return s + "</svg>";
  })(pdSVG);
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=pdpose.js
