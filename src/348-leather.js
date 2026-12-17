const LTH_PIECES = [
    ["leather_coif", 1],
    ["leather_gloves", 1],
    ["leather_boots", 2],
    ["leather_chaps", 2],
    ["leather_body", 3],
  ],
  LTH_F = [0.5, 0.65, 0.8],
  LTH_STY = [
    ["melee", "Melee"],
    ["ranged", "Archery"],
    ["magic", "Spellcasting"],
  ],
  lthId = (k) => "set_leather" + (k ? `_w${k}` : ""),
  lthVar = (st, k) => `set_${st}_leather${k ? `_w${k}` : ""}`,
  lthIsGen = (id) => /^set_leather(_w[12])?$/.test(id || ""),
  lthIsVar = (id) => /^set_(melee|ranged|magic)_leather(_w[12])?$/.test(id || ""),
  lthK = (id) => +((/_w(\d)$/.exec(id || "") || [])[1] || 0);
{
  const T0 = ACTIONS.cr_leather;
  var lthMk = (o) => {
    const A = { ...T0, ...o, _s: 0, _s0: 0, _E: 1, _finXp: o.xp, _xpS: o.xp, _xpSet: o.xp, xpOld: o.xp, hp: o.hp || 9, _finHp: o.hp || 9 };
    for (const k of ["_supK", "_supWas", "_supSlow", "_xpr"]) delete A[k];
    for (const k of ["lvl", "_L"]) Object.defineProperty(A, k, { get: () => o.lvl, set() {}, configurable: !0 });
    (Object.defineProperty(A, "_lock", { get: () => !1, set() {}, configurable: !0 }), (ACTIONS[A.id] = A));
    const L = STATION_ACTIONS.craft;
    return (L && !L.includes(A) && L.push(A), A);
  };
  for (const [id, L] of LTH_PIECES) {
    const it = ITEMS[id];
    it &&
      ("leather_coif" === id && (it.name = "Leather Coif"),
      (it.desc = "One piece of Leather Armour. Make all 5 at the crafting table, then bind them (Improve tab)."),
      (it.ltPiece = 1),
      lthMk({ id: `lt_${id}`, name: it.name, lvl: L, inp: { leather: 2 }, out: { [id]: 1 }, xp: 30 + 6 * L, icon: id }));
  }
  const pieceXp = LTH_PIECES.reduce((s, [id, L]) => s + 30 + 6 * L, 0);
  for (let k = 0; k <= 2; k++) {
    const id = lthId(k),
      nm = "Leather Armour" + (k ? ` +${k}` : "");
    ITEMS[id] = {
      id: id,
      name: nm,
      cat: "gear",
      slot: "body",
      kind: "leatherbody",
      tint: "#8a5a32",
      work: k,
      value: 20 * (1 + k),
      ltAny: 1,
      req: {},
      _req: {},
      desc: `Starter armour for any style. Wear it and pick Melee, Archery or Spellcasting. ${Math.round(100 * LTH_F[k])}% of a Bronze set's stats.${k < 2 ? " Work it to +" + (k + 1) + " at the crafting table." : ""}`,
    };
    try {
      ITEM_ORDER[id] = (ITEM_ORDER.leather_body || 0) + k / 100;
    } catch (e) {}
    for (const [st] of LTH_STY) {
      const B = ITEMS[`set_${st}_bronze`];
      if (!B) continue;
      const v = lthVar(st, k),
        stats = {};
      for (const s of ["def", "atk", "str", "ratk", "rstr", "matk", "mdmg", "prayer"])
        B[s] && (stats[s] = Math.round(B[s] * LTH_F[k] * 10) / 10);
      ((ITEMS[v] = { ...ITEMS[id], id: v, ...stats, setStyle: st, setMetal: "leather", hideBank: 1, ltAny: 0, ltGen: id }),
        (SETS[v] = { style: st, metal: "leather", k: k, base: lthVar(st, 0) }));
    }
    Object.assign(ITEMS[id], { def: ITEMS[lthVar("melee", k)]?.def || 0 });
  }
  const mk = lthMk;
  (mk({
    id: "bind_leather",
    name: "Bind Leather Armour",
    st: "craft",
    lvl: 1,
    inp: { ...Object.fromEntries(LTH_PIECES.map(([p]) => [p, 1])), leather: 2 },
    out: { [lthId(0)]: 1 },
    xp: Math.round(pieceXp),
    icon: lthId(0),
  }),
    mk({
      id: "work_set_leather_w1",
      name: "Work Leather Armour to +1",
      st: "craft",
      lvl: 8,
      inp: { [lthId(0)]: 1, leather: 10 },
      out: { [lthId(1)]: 1 },
      xp: Math.round(pieceXp),
      icon: lthId(1),
    }),
    mk({
      id: "work_set_leather_w2",
      name: "Work Leather Armour to +2",
      st: "craft",
      lvl: 12,
      inp: { [lthId(1)]: 1, leather: 20 },
      out: { [lthId(2)]: 1 },
      xp: Math.round(2 * pieceXp),
      icon: lthId(2),
    }));
  try {
    for (let k = 0; k <= 2; k++)
      (SOURCES[lthId(k)] ||= []).unshift(
        k
          ? `Craft: work Leather Armour at the crafting table (Crafting ${[3, 8, 12][k]})`
          : "Craft: bind 5 leather pieces at the crafting table (Crafting 3)",
      );
  } catch (e) {}
}
itemIcon = ((o) =>
  function (id) {
    if ("string" == typeof id && (lthIsGen(id) || lthIsVar(id))) {
      const k = lthK(id),
        h = o.call(this, "leather");
      return k ? `<span class="wkb wk${k}">${h}</span>` : h;
    }
    return o.apply(this, arguments);
  })(itemIcon);
let LTH_HOLD = !1;
((add = ((o) =>
  function (id, n) {
    if (lthIsVar(id) && !LTH_HOLD) {
      const g = ITEMS[id].ltGen;
      return o.call(this, g, n);
    }
    return o.apply(this, arguments);
  })(add)),
  (equip = ((o) =>
    function (id) {
      if (!lthIsGen(id)) return o.apply(this, arguments);
      setTimeout(
        () =>
          openModal(
            `<div class="item-modal lt-pick"><h2>${itemIcon(id)} ${esc(ITEMS[id].name)}</h2><p class="muted">Leather fits any style. Which set should it go in?</p>\n    <div class="lt-sty">${LTH_STY.map(([s, n]) => `<button class="btn big" data-act="lt-style" data-s="${s}" data-id="${id}">${n}</button>`).join("")}</div></div>`,
          ),
        30,
      );
    })(equip)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="lt-style"]');
      if (!b) return;
      (e.stopImmediatePropagation(), e.preventDefault());
      const id = b.dataset.id,
        st = b.dataset.s,
        k = lthK(id),
        v = lthVar(st, k);
      if (!have(id)) return closeModal();
      try {
        "function" == typeof kitActive && kitActive() !== st && "function" == typeof kitSwitch && kitSwitch(st);
      } catch (x) {}
      (remove(id, 1), (LTH_HOLD = !0));
      try {
        add(v, 1);
      } finally {
        LTH_HOLD = !1;
      }
      (equip(v), S.equip.body !== v ? (remove(v, 1), add(id, 1)) : ((S.tut ||= {}), (S.tut.ltWorn = 1)), closeModal());
      try {
        recalc();
      } catch (x) {}
      ((UI.force = !0), render());
    },
    !0,
  ),
  (pdSVG = ((o) =>
    function () {
      const e = S?.equip;
      if (!e || !lthIsVar(e.body)) return o.apply(this, arguments);
      const keep = e.body;
      e.body = null;
      try {
        return o.apply(this, arguments);
      } finally {
        e.body = keep;
      }
    })(pdSVG)),
  (rmImpRows = ((o) =>
    function (st) {
      const rows = o.apply(this, arguments);
      if ("craft" !== st) return rows;
      let top = -1;
      for (let k = 0; k <= 2; k++) (rmOwned(lthId(k)) || LTH_STY.some(([s]) => rmOwned(lthVar(s, k)))) && (top = k);
      const got = LTH_PIECES.filter(([p]) => rmOwned(p)).length;
      return (
        (top >= 0 || got) &&
          rows.unshift({ kind: "set", base: lthId(0), top: top, got: got, need: 5, name: "Leather Armour", icon: lthId(0), lt: 1 }),
        rows
      );
    })(rmImpRows)),
  (rmImpHTML = ((o) =>
    function (st) {
      return o
        .apply(this, arguments)
        .replace(
          /(<button class="imp-row" data-act="imp-open" data-st="craft" data-id="set_leather">[\s\S]*?<small>)\+2 · next: \+3/,
          "$1Fully worked",
        );
    })(rmImpHTML)),
  (rmImpPage = ((o) =>
    function (st, base, tab) {
      if (base !== lthId(0)) return o.apply(this, arguments);
      const steps = [
        ["bind", "Bind", ACTIONS.bind_leather],
        ["w1", "+1", ACTIONS.work_set_leather_w1],
        ["w2", "+2", ACTIONS.work_set_leather_w2],
      ];
      let top = -1;
      for (let k = 0; k <= 2; k++) rmOwned(lthId(k)) && (top = k);
      const nextKey = top < 0 ? "bind" : top < 2 ? `w${top + 1}` : "w2";
      tab = tab || nextKey;
      const [, label, A] = steps.find((s) => s[0] === tab) || steps[0],
        lvOk = (LV.crafting || 1) >= A.lvl,
        out = Object.keys(A.out)[0],
        reqs =
          (lthVar("melee", lthK(out)),
          Object.entries(A.inp)
            .map(([id, n]) => {
              const h = rmOwned(id);
              return `<div class="imp-req ${h >= n ? "ok" : ""}">${itemIcon(id)}<span>${esc(ITEMS[id]?.name || id)}</span><b>${stk(h, n)}/${fmt(n)}</b></div>`;
            })
            .join("")),
        can = lvOk && Object.entries(A.inp).every(([id, n]) => rmOwned(id) >= n),
        tabsH = `<div class="imp-tabs">${steps.map(([k, n]) => `<button class="imp-t ${k === tab ? "on" : ""} ${k === nextKey ? "nx" : ""}" data-act="imp-tab" data-st="${st}" data-id="${base}" data-k="${k}">${n}</button>`).join("")}</div>`,
        stat = LTH_STY.map(([s, n]) => {
          const v = ITEMS[lthVar(s, lthK(out))];
          return `${n}: ${EQ_STAT.filter(([k]) => v?.[k] >= 0.05)
            .map(([k, e]) => `${eqSk(e)} ${fmt(Math.round(10 * v[k]))}`)
            .join(" ")}`;
        }).join("<br>");
      return `<div class="imp-page"><h2>${itemIcon(top > 0 ? lthId(top) : base)} Leather Armour</h2><p class="muted small">${top < 0 ? "Not bound yet." : `You have it at +${top}.`} Starter armour for any style; each stage needs the previous one plus leather.</p>${tabsH}\n    <div class="imp-body"><div class="imp-out">${itemIcon(out)}<span><b>${esc(ITEMS[out].name)}</b><small>${stat}</small></span></div>\n    <h4>Needs</h4>${reqs}<div class="imp-meta"><span class="${lvOk ? "" : "cb-red"}">Crafting ${A.lvl}</span><span>+${fmt(A.xp)} XP</span></div>\n    <button class="btn big imp-do" data-act="imp-do" data-st="${st}" data-id="${base}" data-a="${A.id}" ${can ? "" : "disabled"}>${itemIcon("bind" === tab ? base : "gt_hammer_1")}${"bind" === tab ? "Bind the set" : `Work to ${label}`}</button></div>\n    <button class="btn ghost" data-act="room-pick" data-st="${st}">‹ Back</button></div>`;
    })(rmImpPage)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="imp-do"]');
      if (!b || !/^work_set_leather/.test(b.dataset.a || "")) return;
      const A = ACTIONS[b.dataset.a],
        need = Object.keys(A.inp).find(lthIsGen);
      if (need && !have(need) && lthIsVar(S.equip.body) && ITEMS[S.equip.body].ltGen === need) {
        S.equip.body;
        ((S.equip.body = null), add(need, 1), (S.rewear = null));
        try {
          recalc();
        } catch (x) {}
      }
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent = ".lt-sty{display:flex;flex-direction:column;gap:8px;margin-top:10px}"), document.head.appendChild(s));
  })());
{
  const i = TUTS.findIndex((s) => /Armour is worn as a full set/.test(s.t || "")),
    q = (s) => (document.querySelector(s) ? s : null),
    tImp = (id) =>
      q(`[data-act="imp-do"][data-a="${id}"]`) ||
      q('#modal [data-act="imp-open"][data-id="set_leather"]') ||
      q('#modal [data-act="rm-cat"][data-id="imp"]') ||
      q('#modal [data-act="sm-tab"][data-id="imp"]') ||
      (tModal() ? '#modal [data-act="close"]' : tOnSkill("crafting") ? '[data-act="room-pick"][data-st="craft"]' : tGoSkill("crafting")),
    piece = ([id], n) => ({
      t: `Make the ${ITEMS[id].name} (${n}/5).`,
      sel: () => ((UI.rmCat.craft = "armour"), tRoom("craft", `lt_${id}`)),
      done: () => have(id) >= 1,
    });
  i >= 0 &&
    TUTS.splice(
      i + 1,
      0,
      {
        enter: () => {
          S.tut.ltHides || ((S.tut.ltHides = 1), add("cowhide", 12));
        },
        t: "Before Bronze, there is Leather. Cows drop cowhide: here are 12 to start. Open Crafting.",
        sel: () => tGoSkill("crafting"),
        done: () => tOnSkill("crafting"),
      },
      {
        t: "Tap the Crafting Table, then Tan Leather.",
        sel: () => tRoom("craft", "cr_leather"),
        done: () => "craft" === UI.curStation && "cr_leather" === S.target.craft && !tModal(),
      },
      {
        t: "Tan leather:",
        n: tCount("leather", 12),
        sel: () => tTap("crafting", "craft"),
        done: () => have("leather") >= 12 || LTH_PIECES.some(([p]) => have(p)),
      },
      ...LTH_PIECES.map((p, j) => piece(p, j + 1)),
      {
        t: "All 5 pieces! Bind them into Leather Armour: Improve tab, then Leather Armour.",
        sel: () => tImp("bind_leather"),
        done: () => "bind_leather" === S.target.craft && !tModal(),
      },
      { t: "Tap to bind the set.", sel: () => tTap("crafting", "craft"), done: () => have(lthId(0)) >= 1 || lthIsVar(S.equip.body) },
      {
        t: "Leather fits any style. Open your Bank, tap the Leather Armour and pick Melee.",
        sel: () =>
          document.querySelector('#modal [data-act="lt-style"]')
            ? '#modal [data-act="lt-style"][data-s="melee"]'
            : tBankItem(lthId(0), "equip"),
        done: () => lthIsVar(S.equip.body),
      },
      {
        t: "Some armour fits any style: you choose when you wear it. You could make two more for Archery and Spellcasting. Bronze armour (Smithing 19) is far better, so this is just to get you started.",
        next: 1,
      },
    );
}
itemBlurb = ((o) =>
  function (e) {
    return e && (e.ltAny || e.ltPiece || e.ltGen) && e.desc ? e.desc : o.apply(this, arguments);
  })(itemBlurb);
//# sourceURL=leather.js
