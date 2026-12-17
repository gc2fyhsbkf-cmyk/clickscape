"use strict";
const RMA_ARROW = { bronze: 4, iron: 7, steel: 38, bluesteel: 46, ancientmetal: 67, volcanic: 84 },
  RMA_SPELL = { bronze: 2, iron: 8, gold: 15, steel: 22, bluesteel: 27, ancientmetal: 34, volcanic: 40 };
for (const T of RM_T) {
  const b = ITEMS[`rm_${T.m}_rbow`];
  b && (b.ammoCap = 9);
}
const rmaW = (k) => {
  const m = /^rm_([a-z]+)_(rbow|mstaff)$/.exec(S?.equip?.weapon || "");
  return m && m[2] === k ? m[1] : null;
};
((maxHit = ((o) =>
  function () {
    const m = rmaW("rbow"),
      a = m && ITEMS[S.combat?.ammo];
    if (!a) return o.apply(this, arguments);
    const am = /^([a-z]+)_arrow$/.exec(a.id)?.[1],
      own = "dragon" === am ? RMA_ARROW.volcanic : RMA_ARROW[am],
      keep = a.rstr;
    a.rstr = Math.min(own ?? keep ?? 0, RMA_ARROW[m] ?? keep);
    try {
      return o.apply(this, arguments);
    } finally {
      a.rstr = keep;
    }
  })(maxHit)),
  (spellFor = ((o) =>
    function () {
      const id = S?.combat?.spell,
        sc = id && SCROLLS.find((x) => `scroll_${x[3]}` === id);
      if (sc && have(id) && LV.magic >= sc[0]) {
        const sp = SPELLS.find((x) => x[1] === sc[1]);
        if (sp) return sp;
      }
      return o.apply(this, arguments);
    })(spellFor)),
  (spellFor = ((o) =>
    function () {
      const r = o.apply(this, arguments),
        m = rmaW("mstaff");
      return m && r && null != RMA_SPELL[m] && r[2] > RMA_SPELL[m] ? [r[0], r[1], RMA_SPELL[m]] : r;
    })(spellFor)),
  (itemDesc = ((o) =>
    function (e) {
      let s = o.apply(this, arguments);
      const mm = /^rm_([a-z]+)_(rbow|mstaff)$/.exec(e?.id || "");
      return (
        mm &&
          (s +=
            "rbow" === mm[2]
              ? `<br>🏹 Fires any arrow; hits no harder than ${RM_METAL(mm[1])} arrows.`
              : null != RMA_SPELL[mm[1]]
                ? `<br>🔮 Spells hit up to ${RMA_SPELL[mm[1]]} with this staff.`
                : "<br>🔮 Spells hit at full strength with this staff."),
        s
      );
    })(itemDesc)));
//# sourceURL=rmammo.js
