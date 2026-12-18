"use strict";
// v14.75: the garrison is switched off (Daniel: "too convoluted, I just don't see myself touching it, at least currently").
// No raids happen, so no station is ever stopped by one; the panel is hidden. The code and S.gar stay, to switch it back on later.
const GAR_OFF = !0;
GAR_OFF &&
  ((garRaidNew = function () {
    return null;
  }),
  (garFight = function () {
    try {
      garS().raid = null;
    } catch (e) {}
  }),
  (garPanel = function () {
    return "";
  }));
try {
  GAR_OFF && S?.gar && (S.gar.raid = null);
} catch (e) {}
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
