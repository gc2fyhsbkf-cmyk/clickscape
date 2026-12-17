"use strict";
const CMP_KEYS = [
    ["atk", "⚔️"],
    ["str", "💪"],
    ["def", "🛡️"],
    ["ratk", "🏹"],
    ["rstr", "🎯"],
    ["matk", "🔮"],
    ["mdmg", "✨"],
  ],
  CMP_SLOTS = new Set(["weapon", "head", "body", "legs", "shield", "hands", "feet", "cape", "neck", "ring", "pickaxe", "hatchet", "rod"]);
function cmpGear(e) {
  const t = ITEMS[e];
  if (!t?.slot || t.cosmetic || t.outfit || !CMP_SLOTS.has(t.slot)) return null;
  const n = S.equip?.[t.slot],
    o = ITEMS[n];
  if (n === e) return { k: "worn" };
  if (t.req && !reqOk(t.req)) return { k: "lock" };
  if (!o) return { k: "up", none: !0 };
  if (t.mult || o.mult) {
    const e = t.mult || 0,
      c = o.mult || 0;
    return { k: e > c + 1e-9 ? "up" : e < c - 1e-9 ? "down" : "eq", w: n, tool: !0, d: e - c };
  }
  const c = ocStyle(t);
  if (ocStyle(o) !== c) return null;
  const r = ocScore(e, c),
    a = ocScore(n, c);
  return { k: r > a + 0.01 ? "up" : r < a - 0.01 ? "down" : "eq", w: n };
}
const CMP_MARK = { up: ["▲", "cmp-up"], down: ["▼", "cmp-down"], eq: ["=", "cmp-eq"], lock: ["🔒", "cmp-lock"] };
function cmpDecorate(e) {
  if (!e || !S?.equip) return;
  const t = {};
  e.querySelectorAll('.tile[data-act="item"][data-id]').forEach((e) => {
    if (e.querySelector(".cmp")) return;
    const n = e.dataset.id,
      o = n in t ? t[n] : (t[n] = cmpGear(n)),
      c = o && CMP_MARK[o.k];
    c && e.insertAdjacentHTML("beforeend", `<span class="cmp ${c[1]}">${c[0]}</span>`);
  });
}
render = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      cmpDecorate(document.getElementById("view"));
    } catch (e) {}
    return t;
  })(render);
try {
  const e = document.getElementById("view");
  e &&
    new MutationObserver(() => {
      try {
        cmpDecorate(e);
      } catch (e) {}
    }).observe(e, { childList: !0, subtree: !0 });
} catch (e) {}
try {
  const e = document.getElementById("modal");
  e &&
    new MutationObserver(() => {
      try {
        cmpDecorate(e);
      } catch (e) {}
    }).observe(e, { childList: !0, subtree: !0 });
} catch (e) {}
openItemModal = ((e) =>
  function (t) {
    const n = e.apply(this, arguments);
    try {
      const e = cmpGear(t),
        o = document.querySelector("#modal .item-modal");
      if (!e || !o || o.querySelector(".cmp-line")) return n;
      let c = "";
      if ("worn" === e.k) c = '<span class="cmp-eq">You\'re wearing this.</span>';
      else if ("lock" === e.k) c = '<span class="cmp-lock">🔒 You can\'t wear this yet.</span>';
      else if (e.none) c = '<span class="cmp-up">▲ Nothing worn in this slot: an upgrade.</span>';
      else {
        const n = ITEMS[t],
          o = ITEMS[e.w],
          r = { up: "▲ Better than", down: "▼ Worse than", eq: "= Same as" }[e.k],
          a = e.tool
            ? [`power ${e.d >= 0 ? "+" : ""}${fmtD ? fmtD(e.d) : e.d.toFixed(2)}`]
            : CMP_KEYS.map(([e, t]) => {
                const c = Math.round(10 * ((n[e] || 0) - (o[e] || 0))) / 10;
                return c ? `${t} ${c > 0 ? "+" : ""}${c}` : "";
              }).filter(Boolean);
        c = `<span class="${CMP_MARK[e.k][1]}">${r} your ${o.name}</span>${a.length ? `<small>${a.join(" · ")}</small>` : ""}`;
      }
      (o.querySelector(".im-grid") || o.querySelector("h2"))?.insertAdjacentHTML("beforebegin", `<p class="cmp-line">${c}</p>`);
    } catch (e) {}
    return n;
  })(openItemModal);
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.tile{position:relative}.tile .cmp{position:absolute;top:2px;right:3px;font-size:.62rem;font-weight:900;line-height:1;text-shadow:0 1px 2px #000;pointer-events:none}\n.cmp-up{color:#5ee05a}.cmp-down{color:#ff6a5a}.cmp-eq{color:#d8d0b8}.cmp-lock{filter:grayscale(.2);opacity:.85}\n.tile .cmp.cmp-lock{font-size:.58rem}\n.cmp-line{margin:4px 0 6px;font-weight:700;font-size:.86rem;display:flex;flex-direction:column;gap:2px}.cmp-line small{font-weight:600;color:var(--text);opacity:.9}"),
    document.head.appendChild(e));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext129.js
