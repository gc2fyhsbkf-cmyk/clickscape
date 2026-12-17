const stPieces = (I) => Object.keys(ACTIONS[`bind_${I.style}_${I.metal}`]?.inp || {}).filter((p) => !/_bar$/.test(p));
((rmImpRows = function (st) {
  const rows = [],
    sk = STATIONS[st]?.skill,
    lv = LV[sk] || 1;
  let next = null;
  for (const m of ST_LADDER)
    for (const style of ["melee", "ranged", "magic"]) {
      const base = `set_${style}_${m}`,
        I = SETS[base];
      if (!I || ST_STATION[style] !== st) continue;
      const B = ACTIONS[`bind_${style}_${m}`];
      if (!B || B._lock) continue;
      let top = -1;
      for (let k = 0; k <= ST_MAX; k++) rmOwned(k ? `${base}_w${k}` : base) && (top = k);
      const pieces = stPieces(I),
        got = pieces.filter((p) => rmOwned(p)).length;
      top < 0 && B.lvl > lv
        ? (!next || B.lvl < next.lvl) && (next = { kind: "next", base: base, lvl: B.lvl, sk: sk, name: ITEMS[base].name })
        : rows.push({ kind: "set", base: base, top: top, got: got, need: pieces.length, name: ITEMS[base].name, icon: base });
    }
  for (const base of new Set(Object.values(WORKS).map((w) => w.base))) {
    const a = ACTIONS[`work_${base}_w1`];
    if (!a || a.st !== st || a._lock) continue;
    let top = rmOwned(base) ? 0 : -1;
    for (let k = 1; k <= ST_MAX; k++) rmOwned(`${base}_w${k}`) && (top = k);
    top < 0 || rows.push({ kind: "item", base: base, top: top, name: ITEMS[base].name, icon: base });
  }
  return (next && rows.push(next), rows);
}),
  (rmImpHTML = function (st) {
    const rows = rmImpRows(st);
    if (!rows.length)
      return '<p class="muted rm-empty">Nothing to improve yet. Make all 5 pieces of a set to bind it, or make a weapon or offhand to work it up to +5.</p>';
    const card = (r) => {
        if ("next" === r.kind)
          return `<div class="imp-row imp-next"><span class="imp-ic">${itemIcon(r.base)}</span><span class="imp-m"><b>${esc(r.name)}</b><small>Unlocks at ${SKILLS[r.sk].name} ${r.lvl}</small></span><span class="imp-go">🔒</span></div>`;
        const sub =
            "set" === r.kind && r.top < 0
              ? r.got >= r.need
                ? "All pieces made · ready to bind"
                : `${r.got}/${r.need} pieces · bind when complete`
              : r.top >= ST_MAX
                ? "Fully worked"
                : `+${r.top} · next: +${r.top + 1}`,
          icon = r.top > 0 ? `${r.base}_w${r.top}` : r.base;
        return `<button class="imp-row" data-act="imp-open" data-st="${st}" data-id="${r.base}"><span class="imp-ic">${itemIcon(icon)}</span><span class="imp-m"><b>${esc(r.name)}</b><small>${sub}</small></span><span class="imp-go">›</span></button>`;
      },
      sets = rows.filter((r) => "set" === r.kind),
      its = rows.filter((r) => "item" === r.kind),
      nx = rows.filter((r) => "next" === r.kind);
    return `${sets.length ? `<h4>Armour sets</h4>${sets.map(card).join("")}` : ""}${its.length ? `<h4>Weapons &amp; offhands</h4>${its.map(card).join("")}` : ""}${nx.length ? `<h4>Next to unlock</h4>${nx.map(card).join("")}` : ""}`;
  }),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".imp-next{opacity:.55;cursor:default}\n@keyframes impPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,210,90,0)}50%{box-shadow:0 0 0 6px rgba(255,210,90,.55)}}.imp-pulse{animation:impPulse .9s ease-in-out 3}"),
      document.head.appendChild(s));
  })(),
  (trkOpen = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if ("set" !== S.track?.k) return r;
        const I = SETS[S.track.id],
          st = I && ST_STATION[I.style],
          b = document.querySelector('#modal [data-act="trk-build"]');
        if (!b || !st) return r;
        const N = trkNeeds(),
          miss = N ? N.rows.findIndex((x) => x.have < x.need) : -1;
        miss < 0
          ? ((b.dataset.act = "stg-imp"),
            (b.dataset.st = st),
            (b.dataset.id = I.base || S.track.id),
            (b.innerHTML = `${itemIcon("gt_hammer_1")} Bind now`))
          : ((b.dataset.act = "trk-go"), (b.dataset.i = miss), (b.textContent = `Go to ${STATIONS[st].name}`));
      } catch (e) {}
      return r;
    })(trkOpen)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="trk-gonext"]');
      if (!b || "set" !== S.track?.k) return;
      const I = SETS[S.track.id],
        N = trkNeeds();
      I && N && !N.rows.some((x) => x.have < x.need) && (e.stopImmediatePropagation(), stGoImp(ST_STATION[I.style], S.track.id));
    },
    !0,
  ),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="imp-do"]');
      if (!b) return;
      const A = ACTIONS[b.dataset.a];
      A &&
        setTimeout(() => {
          try {
            const btn = [...document.querySelectorAll("button")].find(
              (x) => x.offsetParent && x.textContent.includes(A.name) && x.getBoundingClientRect().height > 40,
            );
            (btn && (btn.scrollIntoView({ block: "center", behavior: "smooth" }), btn.classList.add("imp-pulse")),
              toast(`${itemIcon(Object.keys(A.out)[0])}<span>${A.name}: tap the button (or let your crew) to start</span>`));
          } catch (x) {}
        }, 250);
    },
    !0,
  ));
//# sourceURL=fixes9.js
