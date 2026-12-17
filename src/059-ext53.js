"use strict";
const AUTO_TABS = [
  ["metal", "⛏️ Ores & bars"],
  ["wood", "🌲 Logs & planks"],
  ["food", "🐟 Food & fish"],
  ["farm", "🌱 Farming & herbs"],
  ["potion", "🧪 Potions"],
  ["gear", "⚔️ Gear & ammo"],
  ["tool", "🛠️ Tools"],
  ["craft", "💎 Gems, runes & crafting"],
  ["drop", "🦴 Bones & drops"],
  ["arch", "♻️ Salvaging"],
  ["box", "📦 Boxes & clues"],
  ["look", "👗 Cosmetics"],
  ["other", "❔ Other"],
];
((bankCat = function (t) {
  if (!t) return "other";
  const a = t.cat,
    o = t.kind || "";
  return t.cosmetic || t.outfit
    ? "look"
    : "ore" === a || "bar" === a
      ? "metal"
      : "log" === a || "plank" === o || "furniture" === o
        ? "wood"
        : t.potion || "potion" === o || "potion" === a
          ? "potion"
          : "food" === a || "fish" === a
            ? "food"
            : "farm" === a || "herb" === a
              ? "farm"
              : "tool" === a || ["pickaxe", "hatchet", "rod", "mattock"].includes(t.slot)
                ? "tool"
                : "gear" === a || "ammo" === a || t.slot
                  ? "gear"
                  : "gem" === a || "craft" === a
                    ? "craft"
                    : "drop" === a
                      ? "drop"
                      : "arch" === a
                        ? "arch"
                        : t.clue || t.open || t.lamp || /casket|box|crate|cache|nest|jar|lamp/.test(t.id)
                          ? "box"
                          : "other";
}),
  (viewBank = ((t) =>
    function () {
      const a = {};
      for (const t in S.bank)
        if (have(t) && ITEMS[t]) {
          const o = bankCat(ITEMS[t]);
          a[o] = (a[o] || 0) + 1;
        }
      "all" === UI.bankFilter || a[UI.bankFilter] || (UI.bankFilter = "all");
      const o = `<div class="chips one-row auto-tabs"><button class="chip ${"all" === UI.bankFilter ? "on" : ""}" data-act="bankfilter" data-id="all">🏦 All <small>${Object.values(a).reduce((t, a) => t + a, 0)}</small></button>${AUTO_TABS.filter(
        ([t]) => a[t],
      )
        .map(
          ([t, o]) =>
            `<button class="chip ${UI.bankFilter === t ? "on" : ""}" data-act="bankfilter" data-id="${t}">${o} <small>${a[t]}</small></button>`,
        )
        .join("")}</div>`;
      let e = t().replace(/<button class="chip[^"]*" data-act="bankfilter"[^>]*>[^<]*<\/button>/g, "");
      return (
        (e = e.includes('<div class="chips one-row btabs">')
          ? e.replace('<div class="chips one-row btabs">', o + '<div class="chips one-row btabs">')
          : e.replace('<div class="bank-grid" id="bankgrid">', o + '<div class="bank-grid" id="bankgrid">')),
        (S.settings.bankTabs || []).length ||
          (e = e
            .replace(/<div class="chips one-row btabs">[\s\S]*?<\/div>/, "")
            .replace(
              '</div><div class="bank-grid"',
              '<button class="chip small-add" data-act="btab-new" title="Make your own tab">＋</button></div><div class="bank-grid"',
            )),
        e
      );
    })(viewBank)),
  (VIEWS.bank = ((t) =>
    function () {
      return rebrand(t());
    })(viewBank)));
let OUTFIT_MOVE = !1;
function moveOutfits() {
  const t = (S.costume ||= {});
  let a = 0;
  for (const o of Object.keys(S.bank))
    if (ITEMS[o]?.outfit && have(o)) {
      ((t[o] = (t[o] || 0) + have(o)), (OUTFIT_MOVE = !0));
      try {
        remove(o, have(o));
      } finally {
        OUTFIT_MOVE = !1;
      }
      a++;
    }
  a && recalc();
}
function boot53() {
  (boot52(), moveOutfits(), (UI.force = !0), render());
}
((add = ((t) =>
  function (a, o = 1) {
    const e = t.apply(this, arguments),
      n = ITEMS[a];
    if (o > 0 && n?.outfit && !OUTFIT_MOVE && S?.bank) {
      OUTFIT_MOVE = !0;
      try {
        const t = (S.costume ||= {}),
          o = have(a);
        o > 0 &&
          ((t[a] = (t[a] || 0) + o),
          remove(a, o),
          OFF ||
            toast(
              `👕 ${n.name} is in your Costume room: it works just by owning it, and your character wears it while skilling.`,
              "rare",
              5e3,
            ));
      } finally {
        OUTFIT_MOVE = !1;
      }
      recalc();
    }
    return e;
  })(add)),
  document.addEventListener(
    "click",
    (t) => {
      const a = t.target.closest('[data-act="costume-take"]');
      a &&
        ITEMS[a.dataset.id]?.outfit &&
        ((OUTFIT_MOVE = !0),
        setTimeout(() => {
          OUTFIT_MOVE = !1;
        }, 0));
    },
    !0,
  ));
//# sourceURL=ext53.js
