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
