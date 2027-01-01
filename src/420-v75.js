"use strict";
// v14.87: the garrison, combat expeditions, linked buildings and reclaim plots are deleted (Daniel, 23 Dec).
//# sourceURL=v75.js
// v14.77: Worn equipment always uses the style tabs layout (Melee / Archery / Spellcasting, armour/weapon/shield cards).
// Tapping the heading used to switch to an older 10-slot paper-doll layout; that switch is gone.
VIEWS.bank = ((o) =>
  function () {
    try {
      S.settings && (S.settings.eqOpen = 0);
    } catch (e) {}
    return o.apply(this, arguments);
  })(VIEWS.bank);
{
  const s = document.createElement("style");
  s.textContent = ".eq-head::after{content:none!important}.eq-head{cursor:default!important}";
  document.head.appendChild(s);
}
