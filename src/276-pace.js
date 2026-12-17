const cbRate = (n) => {
  try {
    return (cbxTier({ lvl: XPC_ELL(n) }) * XPC.perMin0(n)) / cbxR(XPC_ELL(n));
  } catch (e) {
    return 0;
  }
};
gainXP = ((o) =>
  function (sk, amt) {
    try {
      if (CBX_HIT && CBX_SK.has(sk) && XPC_ON && XPC.perMin0) {
        const m = curMon(),
          me = Math.min(XPC_TOPN - 1, LV[sk] || 1),
          ml = Math.max(1, Math.round("function" == typeof effLvl ? effLvl(m) : m?.lvl || 1)),
          cap = Math.min(XPC_TOPN - 1, ml + 10);
        if (m && cap < me) {
          const a = cbRate(cap),
            b = cbRate(me);
          a > 0 && b > 0 && (amt *= a / b);
        }
      }
    } catch (e) {}
    return o.call(this, sk, amt);
  })(gainXP);
const PB_SRC = new Set(["sawmill", "stonecut"]);
function pbFix() {
  for (const a of STATION_ACTIONS.workbench || [])
    if (a && !a.retired) {
      if (null == a._pbHp) {
        let hp = 0;
        for (const [k, q] of Object.entries(a.inp || {})) {
          const r = Object.values(ACTIONS).find((x) => x && !x.retired && PB_SRC.has(x.st) && x.out?.[k] && !x.variantOf);
          r && (hp += (q / (r.out[k] || 1)) * (r._hpB || r.hp));
        }
        if (!(hp > 0)) continue;
        ((a._pbHp = Math.max(10, Math.round(hp))), (a._pbXp = Math.round(spLine(a._s || 0, Math.min(99, a.lvl || 1)) * a._pbHp * 10) / 10));
      }
      if (a._pbHp && (a.hp !== a._pbHp || a.xp !== a._pbXp)) {
        try {
          delete PROF_K[a.id];
        } catch (e) {}
        ((a.hp = a._pbHp), (a.xp = a._pbXp), (a._xpS = a._xpSet = a._pbXp), delete a._k);
      }
    }
}
if (
  ((recalc = ((o) =>
    function () {
      try {
        pbFix();
      } catch (e) {}
      const r = o.apply(this, arguments);
      try {
        pbFix();
      } catch (e) {}
      try {
        if (S?.sheds && M?.rate)
          for (const [sk, slot] of AC_SHEDS)
            if (!(null == acShed(sk) || acShed(sk) >= 0))
              for (const st of acStationsOf(sk, slot)) {
                const pm = toolMult(st);
                pm > 0 && M.rate[st] && (M.rate[st] *= 0.25 / pm);
              }
      } catch (e) {}
      return r;
    })(recalc)),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const sk = UI.skill;
        if (!AC_SLOT[sk] || !h.includes("cb-chips")) return h;
        const n = acShed(sk),
          t = null != n && n >= 0 ? acShedTool(sk) : null,
          k = ITEMS[S.shedKeep?.[sk]],
          tool = t || (null == n && k ? k : null),
          mult = tool ? ("function" == typeof wpShed ? wpShed(sk) : acWorkerMult(sk)) : 1,
          chip = tool
            ? `<button class="skc cb-chip pc-wtool" data-act="pc-village" title="Your workers use ${tool.name} from the ${AC_SHEDS.find((x) => x[0] === sk)[3]}: ×${fmtD(mult)} speed">🧰${itemIcon(tool.id)}<small>×${fmtD(mult)}</small></button>`
            : `<button class="skc cb-chip pc-wtool cb-red" data-act="pc-village" title="No tool shed yet: your workers work bare-handed (×1). A ${AC_SHEDS.find((x) => x[0] === sk)[3]} in the Village gives them tools: +10% per tool tier.">🧰 no tools <small>×1</small></button>`;
        h = h.replace('<div class="cb-chips">', `<div class="cb-chips">${chip}`);
      } catch (e) {}
      return h;
    })(VIEWS.skill)),
  ITEMS.dragon_bones)
) {
  ITEMS.dragon_bones.name = "Mythical Beast Bones";
  for (const a of Object.values(ACTIONS))
    "altar" === a?.st &&
      a.inp?.dragon_bones &&
      1 === Object.keys(a.inp).length &&
      (a.name = a.name.replace(/Offer .*?(?=( · |$))/, "Offer Mythical Beast Bones"));
}
const DEAD_DROPS = new Set(["fire_orb"]);
for (const m of MONSTERS) m?.d0 && (m.d0 = m.d0.filter((d) => !DEAD_DROPS.has(d[0])));
try {
  mtRemap(!0);
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent = ".pc-wtool svg,.pc-wtool img{width:18px;height:18px;vertical-align:middle}.pc-wtool.cb-red{color:#ff8a7a}"),
    document.head.appendChild(s));
}
document.addEventListener(
  "click",
  (e) => {
    e.target.closest?.('[data-act="pc-village"]') && (e.stopImmediatePropagation(), go("village"));
  },
  !0,
);
//# sourceURL=pace.js
