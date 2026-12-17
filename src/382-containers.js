"use strict";
(item("riddle_key", "Riddle Key", 500, { cat: "misc", desc: "Opens any Riddle Box on the spot: no riddle, straight to the reward." }),
  (ITEM_ART.riddle_key = { v: 1 }));
const CT_SWAP = { mystery_box: "clue_medium", casket: "clue_easy" },
  CT_CRATES = ["supply_crate", "tool_crate", "foundry_crate", "magmatitan_cache", "riftguard_pouch"];
add = ((o) =>
  function (id, n) {
    return CT_SWAP[id] ? o.call(this, CT_SWAP[id], n) : o.apply(this, arguments);
  })(add);
try {
  for (const t of Object.keys(CLUE_COMMON)) CLUE_COMMON[t] = CLUE_COMMON[t].filter((x) => !/^(clue_|casket|mystery_box)/.test(x[0]));
} catch (e) {}
function ctKeyOpen(id) {
  const t = /^clue_([a-z]+)$/.exec(id)?.[1];
  if (t && have(id) && have("riddle_key")) {
    (remove(id, 1),
      remove("riddle_key", 1),
      add("casket_" + t, 1),
      toast(`🗝️ The key turns. Your ${ITEMS[id].name} is open: <b>${ITEMS["casket_" + t]?.name}</b> is in your bank.`, "rare", 4e3));
    try {
      openItem("casket_" + t, 1);
    } catch (e) {}
    UI.force = !0;
  }
}
function ctMig() {
  if (!S || S.ctV1) return;
  S.ctV1 = 1;
  const B = S.bank || {},
    msg = [];
  for (const [from, to] of Object.entries(CT_SWAP)) {
    const n = B[from] || 0;
    n > 0 && (delete B[from], (B[to] = (B[to] || 0) + n), msg.push(`${fmt(n)} ${ITEMS[from]?.name || from} → ${ITEMS[to].name}`));
  }
  let g = 0;
  for (const c of CT_CRATES) {
    const n = B[c] || 0;
    n > 0 && ((g += n * Math.max(500, 50 * (ITEMS[c]?.value || 1))), delete B[c]);
  }
  (g && ((S.coins += g), msg.push(`old crates sold for 🪙${fmt(g)}`)),
    msg.length &&
      setTimeout(() => {
        try {
          toast(`📦 Containers tidied: ${msg.join(" · ")}`, "pet", 8e3);
        } catch (e) {}
      }, 3500));
}
((() => {
  for (const m of MONSTERS) {
    const d = m.drops;
    if (!Array.isArray(d)) continue;
    for (let i = d.length - 1; i >= 0; i--) ("casket" !== d[i]?.[0] && "mystery_box" !== d[i]?.[0]) || d.splice(i, 1);
    const c = d.find((x) => /^clue_/.test(x?.[0] || ""));
    c && !d.some((x) => "riddle_key" === x[0]) && d.push(["riddle_key", c[1] / 10, 1, 1]);
  }
  (SOURCES.riddle_key ||= []).push("Monsters that drop Riddle Boxes (1/10 as often)");
  for (const k of Object.keys(SOURCES))
    Array.isArray(SOURCES[k]) && (SOURCES[k] = SOURCES[k].filter((s) => !/Star shop|stardust|shooting star/i.test(s)));
  try {
    STAR_SHOP.length = 0;
  } catch (e) {}
})(),
  (openDailyChest = function () {
    const e = [],
      t = curEvent(),
      n = Math.round(40 * Math.max(50, totalLevel()) * (1 + 0.25 * tcount()));
    (gainCoins(n), e.push(`🪙${fmt(n)}`));
    const s = pickWeighted([
      [["xp_lamp", 1], 3],
      [["clue_" + clueTierFor(1.4 * combatLevel()), 1], 3],
      [["seed_pack", 1 + Math.floor(LV.farming / 40)], 2],
    ]);
    ITEMS[s[0]] && (add(s[0], s[1]), logItem(s[0], s[1]), e.push(`${s[1]} × ${ITEMS[s[0]].name}`));
    let a = null;
    if (!ownsSkin(t.skin) && rnd() < 1 / 6) a = t.skin;
    else if (rnd() < 1 / 40) {
      const k = Object.keys(EV_SKINS).filter((x) => !ownsSkin(x));
      k.length && (a = k[Math.floor(rnd() * k.length)]);
    }
    return (a && (grantSkin(a, "from a daily chest"), e.push(`🎨 ${EV_SKINS[a]} skin!`), (S.lifetime.chestLucky = 1)), e);
  }),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        if (/^clue_[a-z]+$/.test(id) && have("riddle_key")) {
          const m = document.querySelector("#modal .item-modal, #modal > div");
          if (m && !m.querySelector(".ct-key")) {
            const b = document.createElement("div");
            ((b.className = "ct-key"),
              (b.innerHTML = `<button class="btn big" data-act="ct-key" data-id="${id}">🗝️ Use a Riddle Key: open it now (${fmt(have("riddle_key"))} keys)</button>`),
              m.prepend(b));
          }
        }
      } catch (e) {}
      return r;
    })(openItemModal)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="ct-key"]');
      if (b) {
        (e.stopImmediatePropagation(), ctKeyOpen(b.dataset.id));
        try {
          closeModal();
        } catch (x) {}
        render();
      }
    },
    !0,
  ),
  (load = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        ctMig();
      } catch (e) {}
      return r;
    })(load)));
try {
  ctMig();
} catch (e) {}
//# sourceURL=containers.js
