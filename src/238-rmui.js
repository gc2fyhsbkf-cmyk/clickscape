"use strict";
const RMU_OLD =
    /^(shortbow|longbow|(oak|willow|maple|mapleleaf|magic)_(short|long)bow|(ash|elm|cedar|ironwood|redwood)_bow|leather_(body|chaps|vambraces|coif|boots|gloves)|studded_(body|chaps)|(green|blue|red|black)_dhide_(body|chaps|vambraces)|mystic_(robe_top|robe_bottom|hat|gloves|boots)|wizard_(hat|robe|skirt))$/,
  rmuOut = (a) => Object.keys(a?.out || {})[0] || "",
  rmuRoot = (a) => ACTIONS[VAR_OF?.[a.id]] || ACTIONS[a.variantOf] || a,
  rmuHidden = (a) => !a.rmg && ["craft", "fletch"].includes(a.st) && RMU_OLD.test(rmuOut(rmuRoot(a)));
function rmuCat(a) {
  if (!a.rmg) return "other";
  const o = rmuOut(a);
  return /^rm_[a-z]+_(r_|armguard|rbow|stave|limbs)/.test(o) || "hardened_leather" === o
    ? "ranged"
    : (["linen", "wool_bolt", "silk_bolt", "blessed_silk", "sacred_silk", "hellfire_silk"].includes(o), "magic");
}
VIEWS.skill = ((orig) =>
  function () {
    const sk = UI.skill,
      sts = SKILL_STATIONS?.[sk] || [],
      st = sts.includes(UI.station?.[sk]) ? UI.station[sk] : sts[0],
      list = STATION_ACTIONS[st];
    if (!list) return orig.apply(this, arguments);
    const keep = list.slice();
    try {
      const shown = list.filter((a) => !rmuHidden(a));
      ((list.length = 0), list.push(...shown));
    } catch (e) {}
    try {
      return orig.apply(this, arguments);
    } finally {
      ((list.length = 0), list.push(...keep));
    }
  })(VIEWS.skill);
try {
  const rmo = (t) => rmuOut(t);
  ((LTABS.fletch = [
    ["Shafts", (t) => /shafts/.test(t.id)],
    ["Arrows", (t) => /_arrow$/.test(t.id)],
    ["Bows", (t) => (/bow/.test(t.id) && !t.rmg) || /^rm_[a-z]+_(rbow|stave)$/.test(rmo(t))],
    ["Staffs", (t) => /^rm_[a-z]+_(mstaff|shaft)$/.test(rmo(t))],
  ]),
    (LTABS.craft = [
      [
        "Ranged armour",
        (t) =>
          /^rm_[a-z]+_r_/.test(rmo(t)) ||
          ["hardened_leather"].includes(rmo(t)) ||
          (!t.rmg && /leather|dhide|coif|bowstring|boots/.test(t.id)),
      ],
      [
        "Robes & cloth",
        (t) =>
          /^rm_[a-z]+_(m_|tome)/.test(rmo(t)) ||
          ["linen", "wool_bolt", "silk_bolt", "blessed_silk", "sacred_silk", "hellfire_silk"].includes(rmo(t)) ||
          (!t.rmg && /mystic|robe|silk|hat|wool/.test(t.id)),
      ],
      ["Gems & jewellery", (t) => !t.rmg && /cut_|amulet|ring|necklace|bracelet|zenyte/.test(t.id)],
    ]));
} catch (e) {}
//# sourceURL=rmui.js
