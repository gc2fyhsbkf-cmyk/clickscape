const RM_TOOL_SLOTS = new Set([
    "pickaxe",
    "hatchet",
    "rod",
    "mattock",
    "symbol",
    "hammer",
    "pan",
    "hoe",
    "pestle",
    "lockpick",
    "needle",
    "knife",
    "binoculars",
    "chisel",
    "saw",
    "crucible",
  ]),
  rmIsImp = (a) => a && /^(bind_|work_)/.test(a.id),
  rmCat = (a) => {
    const id = Object.keys(a.out || {})[0],
      it = ITEMS[id];
    return /^rm_[a-z]+_(limbs|staffhead)$/.test(id || "")
      ? "weapons"
      : /^gb_pick_\d$/.test(id || "")
        ? "tools"
        : it
          ? "weapon" === it.slot || "shield" === it.slot || "ammo" === it.slot || /arrow|bolt|dart/.test(id)
            ? "weapons"
            : ["head", "body", "legs", "hands", "feet"].includes(it.slot)
              ? "armour"
              : RM_TOOL_SLOTS.has(it.slot) || ("function" == typeof roomToolSk && roomToolSk(id))
                ? "tools"
                : "other"
          : "other";
  },
  RM_CATS = [
    ["weapons", "iron_scimitar", "Weapons"],
    ["armour", "iron_platebody", "Armour"],
    ["tools", "iron_pickaxe", "Tools"],
    ["other", "iron_bar", "Other"],
    ["imp", "gt_hammer_1", "Improve"],
  ];
UI.rmCat = UI.rmCat || {};
const rmOwned = (id) =>
  have(id) +
  Object.values(S.equip || {}).filter((x) => x === id).length +
  Object.values(S.kit || {}).reduce((t, k) => t + Object.values(k || {}).filter((x) => x === id).length, 0);
function rmImpRows(st) {
  const rows = [];
  for (const base of Object.keys(SETS)) {
    const I = SETS[base];
    if (I.k || ST_STATION[I.style] !== st) continue;
    let top = -1;
    for (let k = 0; k <= ST_MAX; k++) rmOwned(k ? `${base}_w${k}` : base) && (top = k);
    const pieces = Object.keys(ACTIONS[`bind_${I.style}_${I.metal}`]?.inp || {}),
      got = pieces.filter((p) => rmOwned(p)).length;
    (top < 0 && !got) ||
      rows.push({ kind: "set", base: base, top: top, got: got, need: pieces.length, name: ITEMS[base].name, icon: base });
  }
  for (const base of new Set(Object.values(WORKS).map((w) => w.base))) {
    const a = ACTIONS[`work_${base}_w1`];
    if (!a || a.st !== st) continue;
    let top = rmOwned(base) ? 0 : -1;
    for (let k = 1; k <= ST_MAX; k++) rmOwned(`${base}_w${k}`) && (top = k);
    top < 0 || rows.push({ kind: "item", base: base, top: top, name: ITEMS[base].name, icon: base });
  }
  return rows;
}
function rmImpHTML(st) {
  const rows = rmImpRows(st);
  if (!rows.length)
    return '<p class="muted rm-empty">Nothing to improve yet. Make all 5 pieces of a set to bind it, or make a weapon or offhand to work it up to +5.</p>';
  const card = (r) => {
      const sub =
          "set" === r.kind && r.top < 0
            ? `${r.got}/${r.need} pieces · bind when complete`
            : r.top >= ST_MAX
              ? "Fully worked"
              : `+${r.top} · next: +${r.top + 1}`,
        icon = r.top > 0 ? `${r.base}_w${r.top}` : r.base;
      return `<button class="imp-row" data-act="imp-open" data-st="${st}" data-id="${r.base}"><span class="imp-ic">${itemIcon(icon)}</span><span class="imp-m"><b>${esc(r.name)}</b><small>${sub}</small></span><span class="imp-go">›</span></button>`;
    },
    sets = rows.filter((r) => "set" === r.kind),
    its = rows.filter((r) => "item" === r.kind);
  return `${sets.length ? `<h4>Armour sets</h4>${sets.map(card).join("")}` : ""}${its.length ? `<h4>Weapons &amp; offhands</h4>${its.map(card).join("")}` : ""}`;
}
function rmImpPage(st, base, tab) {
  const isSet = !!SETS[base],
    I = SETS[base],
    steps = [];
  isSet && steps.push(["bind", "Bind", ACTIONS[`bind_${I.style}_${I.metal}`]]);
  for (let k = 1; k <= ST_MAX; k++) steps.push([`w${k}`, `+${k}`, ACTIONS[`work_${base}_w${k}`]]);
  let top = isSet ? -1 : 0;
  rmOwned(base) && (top = 0);
  for (let k = 1; k <= ST_MAX; k++) rmOwned(`${base}_w${k}`) && (top = k);
  const nextKey = top < 0 ? "bind" : top < ST_MAX ? `w${top + 1}` : `w${ST_MAX}`;
  tab = tab || nextKey;
  const [, label, A] = steps.find((s) => s[0] === tab) || steps[0],
    sk = STATIONS[st].skill,
    lvOk = (LV[sk] || 1) >= (A?.lvl || 1),
    reqs = Object.entries(A?.inp || {})
      .map(([id, n]) => {
        const h = rmOwned(id);
        return `<div class="imp-req ${h >= n ? "ok" : ""}">${itemIcon(id)}<span>${esc(ITEMS[id]?.name || id)}</span><b>${stk(h, n)}/${fmt(n)}</b></div>`;
      })
      .join(""),
    can = A && lvOk && Object.entries(A.inp).every(([id, n]) => rmOwned(id) >= n),
    out = Object.keys(A?.out || {})[0],
    oi = ITEMS[out],
    tabsH = `<div class="imp-tabs">${steps.map(([k, n]) => `<button class="imp-t ${k === tab ? "on" : ""} ${k === nextKey ? "nx" : ""}" data-act="imp-tab" data-st="${st}" data-id="${base}" data-k="${k}">${n}</button>`).join("")}</div>`;
  return `<div class="imp-page"><h2>${itemIcon(top > 0 ? `${base}_w${top}` : base)} ${esc(ITEMS[base].name)}</h2><p class="muted small">${top < 0 ? "Not bound yet." : `You have it at +${top}.`} Each stage needs the previous one plus bars.</p>${tabsH}\n    <div class="imp-body"><div class="imp-out">${itemIcon(out)}<span><b>${esc(oi?.name || "")}</b><small>${EQ_STAT.filter(
    ([k]) => oi?.[k] >= 0.05,
  )
    .map(([k, e]) => `${eqSk(e)} ${fmt(Math.round(10 * oi[k]))}`)
    .join(
      " · ",
    )}</small></span></div>\n    <h4>Needs</h4>${reqs}<div class="imp-meta"><span class="${lvOk ? "" : "cb-red"}">${SKILLS[sk].name} ${A?.lvl || 1}</span><span>+${fmt(A?.xp || 0)} XP</span></div>\n    <button class="btn big imp-do" data-act="imp-do" data-st="${st}" data-id="${base}" data-a="${A?.id}" ${can ? "" : "disabled"}>${itemIcon("bind" === tab ? base : "gt_hammer_1")}${"bind" === tab ? "Bind the set" : `Work to ${label}`}</button></div>\n    <button class="btn ghost" data-act="room-pick" data-st="${st}">‹ Back</button></div>`;
}
function rmImpDo(aid) {
  const A = ACTIONS[aid];
  if (!A) return !1;
  const sk = STATIONS[A.st].skill;
  if ((LV[sk] || 1) < A.lvl) return !1;
  if (!Object.entries(A.inp).every(([id, n]) => rmOwned(id) >= n)) return !1;
  const out = Object.keys(A.out)[0];
  let slot = null,
    kslot = null;
  for (const [id, n] of Object.entries(A.inp)) {
    let left = n;
    const hb = Math.min(have(id), left);
    if ((hb && (remove(id, hb), (left -= hb)), left > 0))
      for (const s of Object.keys(S.equip)) left > 0 && S.equip[s] === id && ((S.equip[s] = null), (slot = s), left--);
    if (left > 0)
      for (const k of Object.values(S.kit || {}))
        for (const s of Object.keys(k || {})) left > 0 && k[s] === id && ((k[s] = null), (kslot = [k, s]), left--);
  }
  return (
    slot ? (S.equip[slot] = out) : kslot ? (kslot[0][kslot[1]] = out) : add(out, A.out[out]),
    gainXP(sk, A.xp || 0),
    recalc(),
    toast(`${itemIcon(out)}<span>${ITEMS[out].name}${slot ? " (still worn)" : ""}</span>`),
    !0
  );
}
((roomList = ((o) =>
  function (st) {
    if (globalThis.RM_RAW) return o.apply(this, arguments);
    const L0 = STATION_ACTIONS[st] || [],
      hasImp =
        L0.some(rmIsImp) || Object.values(ACTIONS).some((a) => a && a.st === st && /^(bind_|work_)/.test(a.id) && !a._lock && a.lvl < 9999),
      base = L0.filter((a) => !rmIsImp(a)),
      cats = RM_CATS.filter(([k]) => ("imp" === k ? hasImp : base.some((a) => a && rmCat(a) === k)));
    if (cats.length <= 1 && !hasImp) {
      STATION_ACTIONS[st] = base;
      try {
        return o.apply(this, arguments);
      } finally {
        STATION_ACTIONS[st] = L0;
      }
    }
    try {
      if (tutOn()) {
        const src = String(tutStep()?.sel) + String(tutStep()?.done),
          A = base.find((x) => x && (src.includes(`'${x.id}'`) || src.includes(`"${x.id}"`)));
        A && (UI.rmCat[st] = rmCat(A));
      }
    } catch (e) {}
    let cur = UI.rmCat[st];
    cats.some((c) => c[0] === cur) || (cur = cats.find((c) => "imp" !== c[0])?.[0] || cats[0][0]);
    const tabs = `<div class="rm-tabs">${cats.map(([k, e, n]) => `<button class="rm-tab ${k === cur ? "on" : ""}" data-act="rm-cat" data-st="${st}" data-id="${k}"><span>${itemIcon(e)}</span>${n}</button>`).join("")}</div>`;
    if ("imp" === cur) return `<h2>${STATIONS[st].name}</h2>${tabs}<div class="rm-list">${rmImpHTML(st)}</div>`;
    let h;
    STATION_ACTIONS[st] = base.filter((a) => a && rmCat(a) === cur);
    try {
      h = o.apply(this, arguments);
    } finally {
      STATION_ACTIONS[st] = L0;
    }
    return h.replace(/(<h2>[^<]*<\/h2>)/, `$1${tabs}`);
  })(roomList)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="rm-cat"],[data-act="imp-open"],[data-act="imp-tab"]');
      if (!b) return;
      (e.stopImmediatePropagation(), e.preventDefault());
      const st = b.dataset.st,
        a = b.dataset.act;
      if ("rm-cat" === a) return ((UI.rmCat[st] = b.dataset.id), void openModal(roomList(st)));
      "imp-open" !== a
        ? "imp-tab" !== a
          ? "imp-do" === a && rmImpDo(b.dataset.a) && ((UI.force = !0), render(), openModal(rmImpPage(st, b.dataset.id)))
          : openModal(rmImpPage(st, b.dataset.id, b.dataset.k))
        : openModal(rmImpPage(st, b.dataset.id));
    },
    !0,
  ),
  (gearPreviewHTML = ((o) =>
    function () {
      return o.apply(this, arguments).replace(/<span class="eqc-m">/g, '<span class="eqc-m" data-eqm="1">');
    })(gearPreviewHTML)),
  window.addEventListener(
    "click",
    (e) => {
      const m = e.target.closest?.("[data-eqm]");
      if (!m) return;
      const ic = m.parentNode.querySelector(".eqc-ic[data-act]");
      ic && (e.stopImmediatePropagation(), ic.click());
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.rm-tabs{display:flex;gap:4px;margin:4px 0 10px;overflow-x:auto}\n.rm-tab{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 4px;border-radius:10px;border:1px solid rgba(255,216,106,.25);background:rgba(255,255,255,.03);color:var(--text);font:inherit;font-size:.75rem;font-weight:700;cursor:pointer}\n.rm-tab span{width:26px;height:26px;display:inline-flex}.rm-tab span .ico{width:100%;height:100%}.rm-tab.on{background:linear-gradient(rgba(255,216,106,.25),rgba(255,216,106,.07));border-color:#ffd86a}\n.rm-empty{padding:16px 6px;text-align:center}\n.imp-row{display:flex;align-items:center;gap:10px;width:100%;padding:8px;margin-bottom:6px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(0,0,0,.25);color:var(--text);font:inherit;text-align:left;cursor:pointer}\n.imp-ic{width:46px;height:46px;flex:none}.imp-ic .ico,.imp-ic .wkb,.imp-ic svg{width:100%!important;height:100%!important}\n.imp-m{flex:1;display:flex;flex-direction:column}.imp-m small{color:var(--muted)}.imp-go{font-size:1.4rem;color:#ffd86a}\n.imp-page h2 .ico,.imp-page h2 .wkb{width:34px;height:34px;vertical-align:middle}\n.imp-tabs{display:flex;gap:4px;margin:8px 0}.imp-t{flex:1;padding:7px 2px;border-radius:9px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:var(--text);font:inherit;font-weight:800;cursor:pointer}\n.imp-t.on{background:#ffd86a;color:#2a1d10;border-color:#ffd86a}.imp-t.nx:not(.on){border-color:#3fbf4f;color:#8fe39a}\n.imp-body{padding:10px;border-radius:12px;background:rgba(0,0,0,.25);margin-bottom:8px}\n.imp-out{display:flex;align-items:center;gap:10px;margin-bottom:6px}.imp-out .ico,.imp-out .wkb{width:52px;height:52px}.imp-out span{display:flex;flex-direction:column}.imp-out small{color:var(--muted)}\n.imp-req{display:flex;align-items:center;gap:8px;padding:4px 0;border-top:1px solid rgba(255,255,255,.06)}.imp-req .ico,.imp-req .wkb{width:28px;height:28px}.imp-req span{flex:1}.imp-req b{color:#ff7a6a}.imp-req.ok b{color:#7ad070}\n.imp-meta{display:flex;justify-content:space-between;margin:8px 0;font-size:.8rem;color:var(--muted)}\n.imp-do{width:100%;display:flex;align-items:center;justify-content:center;gap:8px}.imp-do .ico,.imp-do .wkb{width:30px;height:30px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=anvil.js
