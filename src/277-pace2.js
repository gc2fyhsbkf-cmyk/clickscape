((UL.m_iron_ore = 35),
  (UL.s_iron = 40),
  setTimeout(() => {
    try {
      for (const a of STATION_ACTIONS.anvil || [])
        a &&
          !a.retired &&
          !a.variantOf &&
          0 === (a._s0 ?? a._s ?? 0) &&
          a.inp?.iron_bar &&
          a.lvl < 200 &&
          !UL[a.id] &&
          (UL[a.id] = Math.round(40 + 0.718 * (Math.max(25, a.lvl) - 25)));
      (ulApply(), recalc(), (UI.force = !0));
    } catch (e) {}
  }, 0));
const PC_CUT = [];
for (const a of Object.values(ACTIONS)) a && !a.retired && (a._s0 ?? a._s);
function pcCut() {
  for (const [a, f] of PC_CUT) a.xp !== a._pcXp && ((a._pcBase = a.xp), (a._pcXp = Math.round(a.xp * f * 10) / 10), (a.xp = a._pcXp));
}
const shedTools = (n) => 20 + 10 * Math.max(0, n);
acNeeds = ((o) =>
  function (a) {
    const r = o.apply(this, arguments);
    try {
      if ("shed" === a?.acK && r?.inp) {
        const t = AC_TIERS[a.acSk]?.[a.acN];
        t && r.inp[t.id] && (r.inp = { ...r.inp, [t.id]: shedTools(a.acN) });
      }
    } catch (e) {}
    return r;
  })(acNeeds);
for (const a of STATION_ACTIONS.workbench || []) {
  if (!a?.acK || "shed" !== a.acK || !a.inp) continue;
  const t = AC_TIERS[a.acSk]?.[a.acN];
  t && a.inp[t.id] && (a.inp[t.id] = shedTools(a.acN));
}
acNeeds = ((o) =>
  function (a) {
    const r = o.apply(this, arguments);
    try {
      if ("shed" === a?.acK && a.acN > 0 && r?.inp) {
        const old = Object.keys(r.inp).find((k) => HX_PLANKS.some((p) => p[1] === k));
        if (old) {
          const P = HX_PLANKS.filter((p) => ITEMS[p[1]] && p[3] <= (r.s || 0) && p[4] <= Math.max(1, (r.lvl || 1) - 25)).sort(
            (x, y) => y[3] - x[3] || y[4] - x[4],
          )[0];
          if (P && P[1] !== old) {
            const q = r.inp[old],
              inp = { ...r.inp };
            (delete inp[old], (inp[P[1]] = q), (r.inp = inp));
          }
        }
      }
    } catch (e) {}
    return r;
  })(acNeeds);
for (const st of Object.values(STATIONS)) st?.wbase && !st._pcW && ((st.wbase *= 1.5), (st._pcW = 1));
const PC_WPOW = 0.55;
let PC_DEPTH = 0;
((recalc = ((o) =>
  function () {
    if (PC_DEPTH > 0) return o.apply(this, arguments);
    PC_DEPTH++;
    try {
      const r = o.apply(this, arguments);
      try {
        pcCut();
      } catch (e) {}
      try {
        if (M?.rate) for (const st in M.rate) M.rate[st] > 0 && (M.rate[st] *= 0.55);
      } catch (e) {}
      return r;
    } finally {
      PC_DEPTH--;
    }
  })(recalc)),
  (simulateOffline = ((o) =>
    function () {
      const f = S?.combat?.fighting;
      f && (S.combat.fighting = !1);
      try {
        return o.apply(this, arguments);
      } finally {
        f && S?.combat && (S.combat.fighting = f);
      }
    })(simulateOffline)));
try {
  recalc();
} catch (e) {}
//# sourceURL=pace2.js
