"use strict";
gainXP = ((t) =>
  function (n, e) {
    try {
      !(e > 0) || tcount() || rankOf(n) || ("undefined" != typeof PACE_CB && PACE_CB.has(n)) || COMBAT_SKILLS.includes(n) || (e /= 0.9);
    } catch (t) {}
    return t.call(this, n, e, ...[].slice.call(arguments, 2));
  })(gainXP);
const genieOn = () => (S?.buffs?.genie || 0) > Date.now();
((claimEvent = ((t) =>
  function (n) {
    const e = t.apply(this, arguments);
    try {
      "Genie" === n?.name &&
        ((S.buffs ||= {}),
        (S.buffs.genie = Date.now() + 6e5),
        recalc(),
        setTimeout(() => {
          try {
            (recalc(), (UI.force = !0));
          } catch (t) {}
        }, 600500),
        setTimeout(() => toast("🧞 The Genie's blessing: <b>+10% XP</b> for 10 minutes.", "pet", 5e3), 1200));
    } catch (t) {}
    return e;
  })(claimEvent)),
  (recalc4 = ((t) =>
    function () {
      t.apply(this, arguments);
      try {
        genieOn() && M && (M.xp *= 1.1);
      } catch (t) {}
    })(recalc4)),
  (load = ((t) =>
    function () {
      const n = t.apply(this, arguments);
      try {
        genieOn() &&
          setTimeout(
            () => {
              try {
                recalc();
              } catch (t) {}
            },
            S.buffs.genie - Date.now() + 500,
          );
      } catch (t) {}
      return n;
    })(load)),
  (rollCasket = ((t) =>
    function (n) {
      const e = t.apply(this, arguments);
      try {
        if (!tcount()) {
          const t = CLUE_COMMON[n];
          if (t?.length) {
            const [n, e, c] = t[randInt(0, t.length - 1)];
            if ("coins" === n) gainCoins(randInt(e, c));
            else if (ITEMS[n]) {
              const t = randInt(e, c);
              (add(n, t), logItem(n, t));
            }
          }
        }
      } catch (t) {}
      return e;
    })(rollCasket)));
//# sourceURL=ext142zs.js
