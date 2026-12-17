"use strict";
function lateRestore(e, t) {
  if (!e || !S?.bank) return [];
  let a;
  try {
    a = JSON.parse(e);
  } catch (e) {
    return [];
  }
  try {
    preTier(e);
  } catch (e) {}
  try {
    preQuality(e);
  } catch (e) {}
  const late = (e) => ITEMS[e] && !BOOT_ITEMS.has(e),
    r = new Set(Object.values(S.equip || {})),
    c = [];
  for (const [e, o] of Object.entries(a.bank || {}))
    !late(e) ||
      !(o > 0) ||
      (S.bank[e] || 0) > 0 ||
      (t && r.has(e)) ||
      ((S.bank[e] = o), c.push([e, o]), a.locked?.[e] && ((S.locked ||= {})[e] = a.locked[e]));
  for (const [e, o] of Object.entries(a.equip || {}))
    o &&
      late(o) &&
      !r.has(o) &&
      ((t && (S.bank[o] || 0) > 0 && !c.some((e) => e[0] === o)) ||
        (S.equip[e] ? (S.bank[o] = (S.bank[o] || 0) + 1) : (S.equip[e] = o), r.add(o), c.push([o, 1])));
  return c;
}
(setTimeout(() => {
  try {
    const e = lateRestore(BOOT_RAW, !1);
    let t = [],
      a = [];
    try {
      a = JSON.parse(localStorage.getItem(BAK_KEY) || "[]");
    } catch (e) {}
    const r = S.lifetime.firstSeen,
      gameOf = (e) => {
        try {
          return JSON.parse(e?.data || "{}").lifetime?.firstSeen;
        } catch (e) {
          return;
        }
      };
    if (1 === S.lifetime.lateFix && !S.lifetime.lateFix2) {
      let e = 0;
      for (const t of a) {
        if (!r || gameOf(t) === r) continue;
        let a;
        try {
          a = JSON.parse(t.data);
        } catch (e) {
          continue;
        }
        try {
          (preTier(t.data), preQuality(t.data));
        } catch (e) {}
        for (const [t, r] of Object.entries(a.bank || {}))
          !ITEMS[t] ||
            BOOT_ITEMS.has(t) ||
            (S.bank[t] || 0) !== r ||
            Object.values(S.equip).includes(t) ||
            (delete S.bank[t], S.locked && delete S.locked[t], e++);
        for (const t of Object.values(a.equip || {}))
          t && ITEMS[t] && !BOOT_ITEMS.has(t) && 1 === (S.bank[t] || 0) && (delete S.bank[t], e++);
      }
      if (((S.lifetime.lateFix2 = 1), e)) {
        try {
          (recalc(), save());
        } catch (e) {}
        (setTimeout(
          () =>
            toast(`🧹 Removed ${e} item${e > 1 ? "s" : ""} that a bug had copied from your previous game's backup into this one.`, "", 8e3),
          1800,
        ),
          (UI.force = !0),
          render());
      }
    }
    if (!S.lifetime.lateFix) {
      ((S.lifetime.lateFix = 2), (S.lifetime.lateFix2 = 1));
      for (const e of a) r && gameOf(e) === r && (t = t.concat(lateRestore(e?.data, !0)));
    }
    if (e.length || t.length) {
      try {
        (applyStars(), recalc(), save());
      } catch (e) {}
      (t.length &&
        setTimeout(
          () =>
            toast(
              `🛟 Recovered from your backup: ${t
                .slice(0, 6)
                .map(([e, t]) => `${t > 1 ? fmt(t) + "× " : ""}${ITEMS[e].name}`)
                .join(", ")}${t.length > 6 ? ` and ${t.length - 6} more` : ""}. Sorry, a loading bug had dropped them.`,
              "pet",
              9e3,
            ),
          1800,
        ),
        (UI.force = !0),
        render());
    }
  } catch (e) {
    console.warn("lateRestore", e);
  }
}, 0),
  (load = ((e) =>
    function () {
      let t = null;
      try {
        t = localStorage.getItem(SAVE_KEY);
      } catch (e) {}
      const a = e.apply(this, arguments);
      try {
        lateRestore(t, !1).length && recalc();
      } catch (e) {}
      return a;
    })(load)));
//# sourceURL=ext137.js
