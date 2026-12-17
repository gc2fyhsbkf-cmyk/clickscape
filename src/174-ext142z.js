"use strict";
function ocReserved(e) {
  let t = 0;
  try {
    for (const [o, c] of S.tribute?.items || []) o === e && (t += c);
  } catch (e) {}
  try {
    for (const o of Object.values(S.lifetime?.contracts || {})) for (const [c, a, s] of o?.items || []) c === e && s < a && (t += a - s);
  } catch (e) {}
  try {
    Object.values(S.loadouts || {}).some((t) => Object.values(t?.equip || {}).includes(e)) && (t += 1);
  } catch (e) {}
  return t;
}
const ocFree = (e) => Math.max(0, ("function" == typeof freeToSell ? freeToSell(e) : have(e)) - ocReserved(e));
function ocList() {
  const e = new Map();
  for (const t of outclassed()) ocFree(t) > 0 && e.set(t, ocFree(t));
  const t = {};
  for (const e of new Set([...Object.keys(S.bank).filter((e) => have(e)), ...Object.values(S.equip).filter(Boolean)])) {
    const o = ITEMS[e];
    if (!o?.slot || o.cosmetic || !reqOk(o.req)) continue;
    const c = o.slot + ":" + ocStyle(o) + (o.dragonward ? ":af" : "");
    t[c] = Math.max(t[c] ?? -1, ocScore(e, ocStyle(o)));
  }
  for (const o of Object.keys(S.bank)) {
    if (e.has(o) || !ocReserved(o)) continue;
    const c = ITEMS[o];
    if (
      !c?.slot ||
      !have(o) ||
      Object.values(S.equip).includes(o) ||
      S.locked[o] ||
      S.fav?.[o] ||
      c.cosmetic ||
      c.outfit ||
      c.perk ||
      "tool" === c.cat ||
      (c.untradeable && !c.quality) ||
      (c.rare && !c.quality)
    )
      continue;
    if (["pickaxe", "hatchet", "rod", "ammo", "mattock"].includes(c.slot)) continue;
    const a = c.slot + ":" + ocStyle(c) + (c.dragonward ? ":af" : "");
    void 0 !== t[a] && ocScore(o, ocStyle(c)) < t[a] - 0.01 && ocFree(o) > 0 && e.set(o, ocFree(o));
  }
  return e;
}
const ocValue = (e, t) => {
  try {
    return "function" == typeof mktQuote ? mktQuote(e, t, sellPrice(e)) : sellPrice(e) * t;
  } catch (o) {
    return sellPrice(e) * t;
  }
};
((ocModal = function () {
  const e = ocList(),
    t = (UI.ocSkip ||= {});
  if (!e.size) return (closeModal(), toast("Nothing outclassed to sell."));
  const o = [...e.keys()],
    c = o.filter((e) => !t[e]),
    a = c.reduce((t, o) => t + e.get(o), 0),
    n =
      (c.reduce((t, o) => t + ocValue(o, e.get(o)), 0),
      ["melee", "ranged", "magic"].map((e) => [e, o.filter((t) => ocStyle(ITEMS[t]) === e)]).filter(([, e]) => e.length));
  openModal(
    `<div class="item-modal oc-modal"><h2>🧹 Clear out outclassed gear?</h2><p class="small muted">Each item below is weaker than something you already own for the same slot and combat style. Tap an item to keep it. Locked and favourite items are never sold; copies a tribute, contract or loadout needs are kept. Prices allow for big stacks lowering the market.</p>\n    ${n
      .map(
        ([o, c]) =>
          `<h3>${{ melee: "⚔️ Melee", ranged: "🎯 Ranged", magic: "🔮 Magic" }[o]}</h3><div class="oc-list">${c
            .map((o) => {
              const c = e.get(o),
                a = have(o) - c;
              return `<button class="oc-row ${t[o] ? "kept" : ""}" data-act="oc-toggle" data-id="${o}">${itemIcon(o)}<span><b>${c > 1 ? fmt(c) + " × " : ""}${ITEMS[o].name}</b><small>🪙${fmt(ocValue(o, c))}${a > 0 ? ` · keeping ${fmt(a)}` : ""}</small></span><i>${t[o] ? "keep" : "✓"}</i></button>`;
            })
            .join("")}</div>`,
      )
      .join(
        "",
      )}\n    <label class="oc-same"><input type="checkbox" data-act="oc-same" ${!1 !== S.settings?.ocSame ? "checked" : ""}> Also sell spare copies of gear you're wearing (same item & tier, jewellery included)</label>\n    <div class="row-btns"><button class="btn big danger ${a ? "" : "disabled"}" data-act="oc-confirm2">📦 Move ${fmt(a)} item${1 === a ? "" : "s"} to the caravan chest</button><button class="btn" data-act="close">Cancel</button></div></div>`,
  );
}),
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest('[data-act="oc-confirm2"]')) return;
      e.stopImmediatePropagation();
      const o = ocList();
      S.coins;
      let a = 0;
      const s = toast;
      toast = () => {};
      try {
        for (const [e, t] of o) {
          if ((UI.ocSkip || {})[e]) continue;
          const o = have(e);
          (sell(e, t), (a += o - have(e)));
        }
      } finally {
        toast = s;
      }
      (closeModal(),
        toast(`🧹 ${fmt(a)} outclassed gear item${1 === a ? "" : "s"} moved to the caravan chest.`),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (VIEWS.bank = ((e) =>
    function () {
      let t = e();
      try {
        const e = ocList();
        if (e.size) {
          const o = [...e].reduce((e, [t, o]) => e + ocValue(t, o), 0);
          t = t.replace(
            /(outclassed gear item[^<]*<\/b><br><small class="muted">You own something better for that slot and style · about 🪙)[^<]*/,
            `$1${fmt(o)}`,
          );
        }
      } catch (e) {}
      return t;
    })(VIEWS.bank)),
  (cbhApply = function () {
    cbhRaf = 0;
    const e = document.querySelector(".cb-sticky");
    if (!e) return void (HDR.cb.on = !1);
    ((HDR.cb.on = !0),
      "1" !== e.style.getPropertyValue("--cp") && ((e.style.transition = "none"), e.style.setProperty("--cp", "1")),
      (e.dataset.init = "1"));
    const t = document.querySelector("main");
    t && !document.querySelector(".sk-sticky2") && t.style.setProperty("--foldpad", "0px");
  }),
  window.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="ctab"], [data-act="area"], [data-act="cb-area"], [data-act="region"], [data-act="reg"]') &&
        setTimeout(() => {
          const e = document.querySelector("main");
          e && (e.scrollTop = 0);
          try {
            cbhApply();
          } catch (e) {}
        }, 60);
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent = ".cb-sticky{transition:none!important;--cp:1}"), document.head.appendChild(e));
}
function foodsRebuild() {
  const e = Object.values(ITEMS)
    .filter((e) => e && e.heal > 0 && !e.id.includes("__q"))
    .sort((e, t) => t.heal - e.heal)
    .map((e) => e.id);
  ((FOODS.length = 0), FOODS.push(...e));
}
try {
  foodsRebuild();
} catch (e) {}
//# sourceURL=ext142z.js
