for (const [id, I] of Object.entries(SETS))
  if (!I.k) {
    const b = ACTIONS[`bind_${I.style}_${I.metal}`],
      bar = stBar(I.metal);
    b && bar && !b.inp[bar] && (b.inp = { ...b.inp, [bar]: 5 });
  }
(window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="imp-do"]');
    if (!b) return;
    (e.stopImmediatePropagation(), e.preventDefault());
    const A = ACTIONS[b.dataset.a];
    if (!A) return;
    const st = A.st,
      out = Object.keys(A.out)[0];
    for (const id of Object.keys(A.inp))
      for (const s of Object.keys(S.equip))
        S.equip[s] !== id || have(id)
          ? S.equip[s] && ITEMS[S.equip[s]]?.ltGen === id && !have(id) && ((S.equip[s] = null), add(id, 1))
          : ((S.equip[s] = null), add(id, 1), (S.rewear = { want: out, slot: s }));
    ((UI.station ||= {}),
      (UI.station[STATIONS[st].skill] = st),
      (UI.skill = STATIONS[st].skill),
      (S.target[st] = A.id),
      S.prog && (S.prog[st] = 0));
    try {
      recalc();
    } catch (er) {}
    UI.impWork = { st: st, a: A.id, out: out, n0: have(out), worn0: Object.values(S.equip || {}).includes(out), base: b.dataset.id };
    const tb = /^bind/.test(A.id) ? "bind" : "w" + ((/_w(\d)$/.exec(A.id) || [])[1] || 1);
    openModal(rmImpPage(st, b.dataset.id, tb));
  },
  !0,
),
  (add = ((o) =>
    function (id, n) {
      const r = o.apply(this, arguments);
      try {
        const W = S?.rewear;
        W && W.want === id && have(id) > 0 && !S.equip[W.slot] && ((S.rewear = null), equip(id));
      } catch (e) {}
      return r;
    })(add)));
const stBestIdx = (style) => {
  let b = -1;
  return (
    ST_LADDER.forEach((m, i) => {
      const base = `set_${style}_${m}`;
      [0, 1, 2, 3, 4, 5].some((k) => rmOwned(k ? `${base}_w${k}` : base)) && (b = i);
    }),
    b
  );
};
{
  const nextSet = (style) => {
    const sk = "melee" === style ? "smithing" : "crafting";
    for (let i = stBestIdx(style) + 1; i < ST_LADDER.length; i++) {
      const m = ST_LADDER[i],
        b = ACTIONS[`bind_${style}_${m}`];
      return b && ITEMS[`set_${style}_${m}`] && !b._lock && (LV[sk] || 1) >= b.lvl ? `set_${style}_${m}` : null;
    }
    return null;
  };
  try {
    if ("set" === S?.track?.k) {
      const st = SETS[S.track.id]?.style;
      st && nextSet(st) !== S.track.id && (S.track = null);
    }
  } catch (e) {}
  trkNeeds = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (r && "set" === S.track?.k && (r.title = `Next armour: ${r.title}`), r);
    })(trkNeeds);
}
pdSVG = ((o) =>
  function (cls = "") {
    const SS = SETS[S?.equip?.body];
    return "magic" === SS?.style
      ? `<svg class="pd-hero ${cls}" viewBox="0 0 460 691" xmlns="http://www.w3.org/2000/svg"><image href="${pdURL(`full/mage_${SS.metal}`)}" width="460" height="691" onerror="artRetry(this)"/></svg>`
      : o.apply(this, arguments);
  })(pdSVG);
for (const [id, I] of Object.entries(SETS)) {
  const body = stRecipe(stPid(I.style, I.metal, "body"));
  if (!body) continue;
  const A = I.k ? ACTIONS[`work_${id}`] : ACTIONS[`bind_${I.style}_${I.metal}`];
  A && Object.defineProperty(A, "_lock", { get: () => body._lock, set() {}, configurable: !0 });
}
for (const [id, W] of Object.entries(WORKS)) {
  const base = stRecipe(W.base),
    A = ACTIONS[`work_${id}`];
  base && A && Object.defineProperty(A, "_lock", { get: () => base._lock, set() {}, configurable: !0 });
}
const stLocked = (base) => {
  const I = SETS[base];
  return !!ACTIONS[`bind_${I.style}_${I.metal}`]?._lock;
};
rmImpRows = ((o) =>
  function () {
    return o.apply(this, arguments).filter((r) => !("set" === r.kind && stLocked(r.base)));
  })(rmImpRows);
try {
  "set" === S?.track?.k && stLocked(S.track.id) && (S.track = null);
} catch (e) {}
(setTimeout(() => {
  try {
    "set" === S?.track?.k && stLocked(S.track.id) && ((S.track = null), trkDraw());
  } catch (e) {}
}, 2e3),
  (trkNeeds = ((o) =>
    function () {
      return "set" === S.track?.k && stLocked(S.track.id) ? ((S.track = null), null) : o.apply(this, arguments);
    })(trkNeeds)),
  (pdSVG = ((o) =>
    function (cls = "") {
      const SS = SETS[S?.equip?.body];
      return "ranged" === SS?.style
        ? `<svg class="pd-hero ${cls}" viewBox="40 60 600 830" xmlns="http://www.w3.org/2000/svg"><image href="${pdURL(`full/ranged_${SS.metal}`)}" width="680" height="1020" onerror="artRetry(this)"/></svg>`
        : o.apply(this, arguments);
    })(pdSVG)));
//# sourceURL=setfix2.js
