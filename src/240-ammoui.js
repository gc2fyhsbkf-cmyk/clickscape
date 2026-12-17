"use strict";
const amIsArrow = (it) => "arrow" === it?.ammo || "bolt" === it?.ammo,
  amIsScroll = (id) => "undefined" != typeof SCROLLS && SCROLLS.some((x) => `scroll_${x[3]}` === id);
((openItemModal = ((o) =>
  function (id) {
    const r = o.apply(this, arguments);
    try {
      const it = ITEMS[id],
        box = document.querySelector("#modal .item-modal");
      if (!it || !box) return r;
      let b = "";
      if (amIsArrow(it))
        b =
          S.combat.ammo === id
            ? '<button class="btn big" disabled>✓ Using these</button>'
            : `<button class="btn big" data-act="am-ammo" data-id="${id}">🏹 Use these ${it.ammo}s</button>`;
      else if (amIsScroll(id)) {
        const sc = SCROLLS.find((x) => `scroll_${x[3]}` === id),
          ok = LV.magic >= sc[0];
        b =
          S.combat.spell === id
            ? '<button class="btn big" data-act="am-spell" data-id="">✓ Casting this · tap for auto (best spell)</button>'
            : `<button class="btn big" data-act="am-spell" data-id="${id}" ${ok ? "" : "disabled"}>🔮 Cast this spell${ok ? "" : ` (Magic ${sc[0]})`}</button>`;
      }
      if (b) {
        const h = box.querySelector("h3");
        h ? h.insertAdjacentHTML("beforebegin", `<div class="am-row">${b}</div>`) : box.insertAdjacentHTML("beforeend", b);
      }
    } catch (e) {}
    return r;
  })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest?.('[data-act="am-ammo"],[data-act="am-spell"]');
      if (!t) return;
      e.stopImmediatePropagation();
      const id = t.dataset.id;
      "am-ammo" === t.dataset.act
        ? ((S.combat.ammo = id), toast(`${itemIcon(id)}<span>Now firing ${ITEMS[id].name}</span>`))
        : ((S.combat.spell = id || null),
          toast(
            id
              ? `${itemIcon(id)}<span>Now casting ${ITEMS[id].name.replace(/^Scroll of /, "")}</span>`
              : "Casting your best spell automatically",
          ));
      try {
        (recalc(), closeModal());
      } catch (x) {}
      ((UI.force = !0), render());
    },
    !0,
  ),
  (gearPreviewHTML = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const a = S.combat.ammo,
          sp = spellFor(),
          sid = `scroll_${SCROLLS.find((x) => x[1] === sp?.[1])?.[3]}`,
          best = (k) =>
            Object.keys(S.bank)
              .filter((x) => S.bank[x] > 0 && ("a" === k ? amIsArrow(ITEMS[x]) : amIsScroll(x)))
              .sort((x, y) => (ITEMS[y].tier || 0) - (ITEMS[x].tier || 0))[0],
          chip = (lab, id, txt, auto, k) => {
            const tgt = id && ITEMS[id] ? id : best(k);
            return `<button class="gp-am" ${tgt ? `data-act="item" data-id="${tgt}"` : ""}>`;
          },
          chipX = (lab, id, txt, auto, k) =>
            `${chip(lab, id, txt, auto, k)}<small class="muted">${lab}</small>${id && ITEMS[id] ? itemIcon(id) : '<span class="emo">—</span>'}<span>${txt}${auto ? ' <small class="muted">(auto)</small>' : ""}</span></button>`,
          row = `<div class="gp-acc gp-ammo">${chipX("🏹 Arrows", a, a && ITEMS[a] ? `${ITEMS[a].name} ×${fmt(have(a))}` : "none chosen · tap", !1, "a")}${chipX("🔮 Spell", ITEMS[sid] ? sid : null, sp ? `${sp[1]} · max ${sp[2]}` : "none", !S.combat.spell, "s")}</div>`;
        h = h.replace('<div class="gp-acc">', row + '<div class="gp-acc">');
      } catch (e) {}
      return h;
    })(gearPreviewHTML)));
{
  const st = document.createElement("style");
  ((st.textContent =
    ".gp-ammo{display:flex;gap:6px;flex-wrap:wrap}.gp-am{flex:1 1 45%;min-width:0;display:flex;align-items:center;gap:6px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:4px 8px;color:inherit;font:inherit;text-align:left}.gp-am .ico{width:28px;height:28px}.gp-am small{margin-right:2px}.am-row{margin:8px 0}"),
    document.head.appendChild(st));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ammoui.js
