"use strict";
((viewSkills = ((l) =>
  function () {
    return l().replace(
      /(<button class="skill-cell[^"]*" data-act="skill" data-id="([a-z_]+)">(?:(?!<\/button>)[\s\S])*?<span class="sc-lvl"><span)>/g,
      '$1 data-lvl="$2">',
    );
  })(viewSkills)),
  (VIEWS.skills = ((l) =>
    function () {
      return rebrand(l());
    })(viewSkills)));
let lvlSeen = {};
liveUpdate = ((l) =>
  function () {
    (l(),
      document.querySelectorAll("[data-lvl]").forEach((l) => {
        const t = l.dataset.lvl,
          o = String(LV[t]);
        l.textContent !== o && ((l.textContent = o), l.classList.remove("lvl-pop"), l.offsetWidth, l.classList.add("lvl-pop"));
      }));
  })(liveUpdate);
const shopFloor = (l) => Math.ceil(1.15 * sellPrice(l));
function applyShopFloor() {
  for (const l in SHOP) for (const t of SHOP[l]) ITEMS[t.id] && ((t.base ??= t.price), (t.price = Math.max(t.base, shopFloor(t.id))));
}
function boot35() {
  (boot34(), applyShopFloor(), (UI.force = !0), render());
}
((recalc4 = ((l) =>
  function () {
    (l(), S?.asc && applyShopFloor());
  })(recalc4)),
  (buy = ((l) =>
    function (t, o, e) {
      const a = Object.values(SHOP)
        .flat()
        .find((l) => l.id === t);
      return l(t, o, a ? Math.max(e || 0, a.price) : Math.max(e || 0, shopFloor(t)));
    })(buy)));
//# sourceURL=ext35.js
