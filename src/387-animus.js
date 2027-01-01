const DM_BOONS = [
    ["Whisper", 1, "bronze"],
    ["Murmur", 12, "iron"],
    ["Omen", 23, "gold"],
    ["Hex", 34, "steel"],
    ["Curse", 45, "bluesteel"],
    ["Blight", 56, "ancientmetal"],
    ["Doom", 67, "volcanic"],
    ["Abyss", 77, "dusksteel"],
    ["Void", 87, "dragon"],
    ["Oblivion", 95, "primal"],
  ],
  dmA = () => {
    const e = alS();
    return ((e.fresh ??= 0), (e.chg ??= 0), (e.made ||= {}), (e.tgt ??= null), e);
  },
  dmRet = () =>
    Math.min(
      0.95,
      0.8 +
        (0.12 * (Math.max(1, LV.darkmagic || 1) - 1)) / 98 +
        0.03 * Math.min(1, ("function" == typeof hxLvl ? hxLvl("lab") : 0) / Math.max(1, "number" == typeof HX_MAX ? HX_MAX : 1)),
    ),
  dmVal = (id) => Math.max(0, ITEMS[id]?.value || 0),
  dmFitXP = (v) => {
    const f = alFit();
    return 4 * f.c * Math.pow(Math.max(1, v), f.b) * alXpK();
  },
  DM_BASE = 1.5,
  dmMeltXP = (id) => 1.5 * alXpItem(id),
  DM_NOW = 0.4,
  DM_ITEMX = 1.25,
  dmBoonRaw = (i) => {
    const m = DM_BOONS[i][2];
    return dmVal(`set_melee_${m}`) || 8 * dmVal(`${m}_scimitar`) || 40 * dmVal(`${m}_bar`) || 10 * Math.pow(6, i);
  },
  dmBoonCost = (i) => {
    let c = 0;
    for (let j = 0; j <= i; j++) c = Math.max(Math.round(dmBoonRaw(j)), 2 * c, 10);
    return c;
  },
  dmBoonMult = (i) => 1.4 + 0.05 * i,
  dmChgPer = () => {
    const e = dmA();
    return e.fresh > 0 ? e.chg / e.fresh : 0;
  },
  dmBoonXP = (i) => dmBoonMult(i) * Math.min(dmA().fresh, dmBoonCost(i)) * dmChgPer(),
  dmBoonOpen = (i) => (LV.darkmagic || 1) >= DM_BOONS[i][1],
  dmTgtCost = (t) => (t ? ("boon" === t.k ? dmBoonCost(t.i) : dmVal(t.id)) : 0),
  dmTgtName = (t) => (t ? ("boon" === t.k ? `${DM_BOONS[t.i][0]} boon` : ITEMS[t.id]?.name || t.id) : "Nothing"),
  dmTgtIcon = (t) =>
    t
      ? "boon" === t.k
        ? `<span class="emo dm-bi">${"✦".repeat(1 + Math.floor(t.i / 3))}</span>`
        : itemIcon(t.id)
      : '<span class="emo">❔</span>',
  dmTgtOk = (t) => !!t && ("boon" === t.k ? !!DM_BOONS[t.i] && dmBoonOpen(t.i) : !!ITEMS[t.id] && alMakeable(t.id) && dmVal(t.id) > 0),
  dmFuelOk = (id) => !!ITEMS[id] && dmVal(id) > 0 && !ITEMS[id].untradeable && !S.locked?.[id] && have(id) > 0 && "coins" !== id;
function dmSpend() {
  const e = dmA(),
    t = e.tgt;
  if (!dmTgtOk(t)) return 0;
  const c = dmTgtCost(t);
  if (!(c > 0)) return 0;
  let xp = 0,
    n = 0;
  for (; e.pts >= c && n < 5e3;) {
    const f = Math.min(e.fresh, c),
      rel = e.fresh > 0 ? (e.chg * f) / e.fresh : 0;
    ((e.pts -= c),
      (e.fresh -= f),
      (e.chg = Math.max(0, e.chg - rel)),
      n++,
      "boon" === t.k ? (xp += dmBoonMult(t.i) * rel) : (add(t.id, 1), (e.made[t.id] = (e.made[t.id] || 0) + 1), (xp += 1.25 * rel)));
  }
  if (n && ((t.n = (t.n || 0) + n), "item" === t.k && !OFF))
    try {
      logItem(t.id, n);
    } catch (x) {}
  return (e.fresh > e.pts && ((e.chg *= e.pts / e.fresh), (e.fresh = Math.max(0, e.pts))), xp);
}
((alMake = function () {
  return dmSpend();
}),
  (doYield = ((o) =>
    function (st, a, l, i) {
      if ("fire" !== st || !a || a.hx) return o.apply(this, arguments);
      const { xp: xp, n: n } = dmWorkDone(l);
      return (xp > 0 && gainXP("darkmagic", xp * (i || 1)), n || 0);
    })(doYield)));
let DM_WORK_BUSY = !1;
const dmWork = () => {
  if (DM_WORK_BUSY) return 5; // v15.02: anything this reads may ask a burn's work again (item values, rates): never re-enter
  DM_WORK_BUSY = !0;
  try {
    const f = dmA().cur.find((q) => q && ITEMS[q.id] && dmFuelLeft(q) > 0);
    return f ? Math.max(1, 1.6 * dmCx(f.id)) : 5;
  } finally {
    DM_WORK_BUSY = !1;
  }
};
function dmWorkDone(l) {
  const e = dmA(),
    r = dmRet();
  let xp = 0,
    n = 0;
  for (const f of e.cur) {
    if (n >= l) break;
    if (!f || !ITEMS[f.id]) continue;
    const v = dmVal(f.id);
    if (!(v > 0)) continue;
    const k = Math.min(dmFuelLeft(f), l - n);
    if (!k || !remove(f.id, k)) continue;
    const mk = Math.min(k, e.made[f.id] || 0);
    mk && (e.made[f.id] -= mk);
    const got = k * v * r,
      mx = (k - mk) * dmMeltXP(f.id);
    ((e.pts += got),
      (e.fresh += (k - mk) * v * r),
      (xp += 0.4 * mx),
      (e.chg += 0.6 * mx),
      (n += k),
      (f.used = (f.used || 0) + k),
      (S.lifetime.alchPts = (S.lifetime.alchPts || 0) + got));
  }
  return ((e.carry = 0), (xp += dmSpend()), { xp: xp, n: n });
}
const dmHpFix = () => {
  for (const a of STATION_ACTIONS.fire || []) {
    if (!a || a.hx || Object.getOwnPropertyDescriptor(a, "hp")?.get?._dm) continue;
    const g = () => dmWork();
    g._dm = 1;
    try {
      Object.defineProperty(a, "hp", { get: g, set() {}, configurable: !0, enumerable: !0 });
    } catch (x) {}
  }
};
for (const t of [700, 2e3, 5e3, 1e4, 13e3])
  setTimeout(() => {
    try {
      dmHpFix();
    } catch (x) {}
  }, t);
const DM_MAXSLOTS = 6,
  dmPct = () => {
    const e = dmA(),
      t = dmTgtOk(e.tgt) ? e.tgt : null,
      c = dmTgtCost(t);
    return c ? Math.min(100, (100 * e.pts) / c) : 0;
  },
  dmBatTxt = () => {
    const e = dmA(),
      t = dmTgtOk(e.tgt) ? e.tgt : null,
      c = dmTgtCost(t);
    return t
      ? `🟣 ${fmt(Math.floor(e.pts))} / ${fmt(c)} · ${dmPct().toFixed(0)}% to the next ${esc(dmTgtName(t))}`
      : `🟣 ${fmt(Math.floor(e.pts))} banked · no target`;
  };
function dmFuelLeft(f) {
  const keep = "keep1" === f.mode ? 1 : f.keep || 0;
  return Math.max(0, have(f.id) - keep);
}
function dmMain() {
  const e = dmA(),
    t = dmTgtOk(e.tgt) ? e.tgt : null,
    n = alSlots(),
    slots = Array.from({ length: 6 }, (_, i) => {
      const ang = (60 * i - 90) * (Math.PI / 180),
        x = 50 + 39 * Math.cos(ang),
        y = 50 + 39 * Math.sin(ang),
        f = e.cur[i],
        pos = `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%`;
      if (i >= n)
        return `<span class="dmx-slot lock" style="${pos}" title="Opens at Dark Magic ★${2 * i}"><span class="emo">🔒</span><small>★${2 * i}</small></span>`;
      if (!f || !ITEMS[f.id])
        return `<button class="dmx-slot" style="${pos}" data-act="dmx-slot" data-i="${i}"><span class="emo">➕</span><small>Fuel</small></button>`;
      const left = dmFuelLeft(f);
      return `<button class="dmx-slot full ${left ? "" : "out"}" style="${pos}" data-act="dmx-slot" data-i="${i}">${itemIcon(f.id)}<small>${qtyText(left)}</small></button>`;
    }).join(""),
    tgt = `<button class="dmx-tgt ${t ? "" : "empty"}" data-act="dmx-tgt">${t ? dmTgtIcon(t) : '<span class="emo">🎯</span>'}<small>${t ? esc(dmTgtName(t)) : "Choose a target"}</small></button>`,
    fuels = e.cur.filter((f) => f && ITEMS[f.id] && dmFuelLeft(f) > 0);
  return `<div class="item-modal dmx" data-v="main">\n    <h2>🔮 Transmutation circle</h2>\n    <div class="dmx-stats"><span><b id="dmx-a">${fmt(Math.floor(e.pts))}</b><small>🟣 Dark Animus</small></span><span><b>${(100 * dmRet()).toFixed(1)}%</b><small>♻️ melt return</small></span><span><b id="dmx-x">${fmt(Math.round(e.chg))}</b><small>✨ XP stored</small></span></div>\n    <div class="dmx-ring" id="dmx-ring"><div class="dmx-glyph"></div>${slots}${tgt}<div class="dmx-fx" id="dmx-fx"></div></div>\n    <div class="dm-bat" id="dmx-bat"><i style="width:${dmPct()}%"></i><span>${dmBatTxt()}</span></div>\n    <button class="dmx-work" id="dmx-work"><i class="dmx-orb"></i>Manipulate Animus</button>\n    <p class="dmx-hint">${fuels.length ? "" : "<b>Add fuel:</b> tap a ➕ slot and pick surplus items to melt. "}${t ? "" : "<b>Pick a target</b> in the middle: an item to make, or a boon for XP. "}<span id="dmx-rate">${dmRateTxt()}</span></p>\n    <details class="dmx-how"><summary>How it works</summary><p>Every item is worth its value in Dark Animus. Making one costs its full value; melting gives back ${(100 * dmRet()).toFixed(1)}% (up to 92% with level, plus up to 3% from the Dark Magic Tower; never more than 95%). Fuel melts top slot first. Each work melts one item: 40% of its XP at once, 60% stored in your animus. Making the target releases the stored XP ×1.25, a boon ×1.40 to ×1.85. Items the circle made give no XP when melted again.</p></details></div>`;
}
function dmTgtView() {
  const e = dmA(),
    tab = (UI.dmTab ||= "item"),
    cur = dmTgtOk(e.tgt) ? e.tgt : null;
  let body;
  if ("boon" === tab)
    body = `<div class="dm-boons">${DM_BOONS.map(([nm, lv], i) => {
      const ok = dmBoonOpen(i),
        c = dmBoonCost(i);
      return `<button class="dm-boon ${ok ? "" : "locked"} ${"boon" === cur?.k && cur.i === i ? "on" : ""}" ${ok ? `data-act="dmx-set" data-k="boon" data-i="${i}"` : "disabled"}><span class="dm-bi">${"✦".repeat(1 + Math.floor(i / 3))}</span><span><b>${nm} boon</b><small>${ok ? `costs 🟣${fmt(c)}` : `🔒 Dark Magic ${lv} · 🟣${fmt(c)}`}</small></span><em>×${dmBoonMult(i).toFixed(2)} XP</em></button>`;
    }).join("")}</div>`;
  else {
    const L = Object.keys(S.bank)
      .filter((id) => have(id) > 0 && alMakeable(id) && dmVal(id) > 0 && !/^totem_/.test(id))
      .sort((a, b) => dmVal(b) - dmVal(a));
    body = L.length
      ? `<div class="dm-grid">${L.map((id) => `<button class="tile ${"item" === cur?.k && cur.id === id ? "on" : ""}" data-act="dmx-set" data-k="item" data-id="${id}" title="${esc(ITEMS[id].name)}">${itemIcon(id)}<span class="al-v">🟣${fmt(dmVal(id))}</span></button>`).join("")}</div>`
      : '<p class="muted small">Nothing in your bank can be made.</p>';
  }
  return `<div class="item-modal dmx" data-v="tgt"><div class="dmx-top"><button class="btn small ghost" data-act="dmx-back">‹ Back</button><h2>🎯 Target</h2></div>\n    ${cur ? `<div class="dmx-cur">${dmTgtIcon(cur)}<span><small>Now making</small><b>${esc(dmTgtName(cur))}</b></span><button class="btn small ghost" data-act="dmx-set" data-k="none">Clear</button></div>` : ""}\n    <div class="dm-tabs"><button class="${"item" === tab ? "on" : ""}" data-act="dmx-tab" data-id="item">Items</button><button class="${"boon" === tab ? "on" : ""}" data-act="dmx-tab" data-id="boon">Animus boons</button></div>\n    <p class="small muted">${"boon" === tab ? "A boon burns its cost for Dark Magic XP alone, releasing your stored XP ×1.40 to ×1.85 by tier (an item ×1.25)." : "Tap an item to make it. Each costs its full value in animus."}</p>${body}</div>`;
}
const DM_SORTS = [
    ["val", "Most animus"],
    ["tot", "Most in total"],
    ["qty", "Most owned"],
    ["az", "A–Z"],
    ["type", "By type"],
  ],
  DMF_CAT = {
    ore: "Ores & bars",
    bar: "Ores & bars",
    log: "Logs & wood",
    wood: "Logs & wood",
    fish: "Fish & food",
    food: "Fish & food",
    herb: "Herbs & brews",
    craft: "Crafting materials",
    gem: "Gems & jewellery",
    jewel: "Gems & jewellery",
    misc: "Other",
    tool: "Tools",
    trophy: "Other",
    bones: "Bones & offerings",
    rune: "Scrolls & glyphs",
  },
  dmfCatOf = (id) => {
    const it = ITEMS[id] || {};
    return /^totem_/.test(id) ? "Totems" : it.slot ? "Gear" : /bones|ashes/.test(id) ? "Bones & offerings" : DMF_CAT[it.cat] || "Other";
  };
function dmFuelGrid(i) {
  const e = dmA(),
    f = e.cur[i],
    used = new Set(e.cur.filter(Boolean).map((x) => x.id)),
    r = dmRet(),
    sort = UI.dmSort || "val",
    q = (UI.dmQ || "").toLowerCase();
  let L = Object.keys(S.bank).filter(
    (id) => dmFuelOk(id) && (!used.has(id) || f?.id === id) && (!q || (ITEMS[id].name || "").toLowerCase().includes(q)),
  );
  const val = (id) => dmVal(id) * r,
    by = {
      val: (a, b) => val(b) - val(a),
      tot: (a, b) => val(b) * have(b) - val(a) * have(a),
      qty: (a, b) => have(b) - have(a),
      az: (a, b) => ITEMS[a].name.localeCompare(ITEMS[b].name),
      type: (a, b) => dmfCatOf(a).localeCompare(dmfCatOf(b)) || val(b) - val(a),
    };
  L.sort(by[sort] || by.val);
  const tile = (id) =>
    `<button class="tile ${f?.id === id ? "on" : ""}" data-act="dmx-fuel" data-i="${i}" data-id="${id}" title="${esc(ITEMS[id].name)}">${itemIcon(id)}<span class="qty">${qtyText(have(id))}</span><span class="al-v">🟣${fmtD(val(id))}</span></button>`;
  if (!L.length) return '<p class="muted small">Nothing to melt' + (q ? " matches that search" : "") + ".</p>";
  if ("type" !== sort) return `<div class="dm-grid">${L.map(tile).join("")}</div>`;
  const G = {};
  for (const id of L) (G[dmfCatOf(id)] ||= []).push(id);
  return Object.entries(G)
    .map(([k, ids]) => `<div class="dm-gh">${k} <small>${ids.length}</small></div><div class="dm-grid">${ids.map(tile).join("")}</div>`)
    .join("");
}
function dmFuelView(i) {
  const f = dmA().cur[i],
    mode = (UI.dmMode ||= "keep1"),
    sort = UI.dmSort || "val";
  return `<div class="item-modal dmx" data-v="fuel" data-i="${i}"><div class="dmx-top"><button class="btn small ghost" data-act="dmx-back">‹ Back</button><h2>⚗️ Fuel slot ${i + 1}</h2></div>\n    ${f && ITEMS[f.id] ? `<div class="dmx-cur">${itemIcon(f.id)}<span><small>Melting</small><b>${esc(ITEMS[f.id].name)}</b><small>${fmt(dmFuelLeft(f))} to go · ${(AL_FUEL_MODES.find((m) => m[0] === f.mode) || AL_FUEL_MODES[0])[1]}</small></span><button class="btn small ghost" data-act="dmx-unfuel" data-i="${i}">Remove</button></div>` : ""}\n    <div class="dmx-modes"><small>How much may melt:</small>${AL_FUEL_MODES.map(([m, txt]) => `<button class="chip ${m === mode ? "on" : ""}" data-act="dmx-mode" data-id="${m}">${txt}</button>`).join("")}</div>\n    <div class="dm-tools"><input class="dm-q" id="dm-q" placeholder="Search items…" value="${esc(UI.dmQ || "")}"><select class="dm-sort" id="dm-sort">${DM_SORTS.map(([k, t]) => `<option value="${k}" ${k === sort ? "selected" : ""}>${t}</option>`).join("")}</select></div>\n    <div class="dm-gridwrap" id="dm-gridwrap">${dmFuelGrid(i)}</div></div>`;
}
function dmOpen(v) {
  ((UI.dmView = v || "main"), "fire" !== UI.curStation && UI.station && (UI.station.darkmagic = "fire"));
  const html = "tgt" === UI.dmView ? dmTgtView() : UI.dmView.startsWith("fuel") ? dmFuelView(+UI.dmView.split(":")[1] || 0) : dmMain();
  openModal(html);
}
(document.addEventListener(
  "input",
  (ev) => {
    if ("dm-q" !== ev.target?.id) return;
    UI.dmQ = ev.target.value;
    const w = document.getElementById("dm-gridwrap"),
      m = document.querySelector('.dmx[data-v="fuel"]');
    w && m && (w.innerHTML = dmFuelGrid(+m.dataset.i));
  },
  !0,
),
  document.addEventListener(
    "change",
    (ev) => {
      if ("dm-sort" !== ev.target?.id) return;
      UI.dmSort = ev.target.value;
      const w = document.getElementById("dm-gridwrap"),
        m = document.querySelector('.dmx[data-v="fuel"]');
      w && m && (w.innerHTML = dmFuelGrid(+m.dataset.i));
    },
    !0,
  ),
  (alPanel = function () {
    return "";
  }),
  (alBankLine = function () {
    return "";
  }));
try {
  alRoomModal = function () {
    dmOpen();
  };
} catch (e) {}
(window.addEventListener(
  "click",
  (ev) => {
    const b = ev.target.closest?.('[data-act^="dmx-"],[data-act="dm-open"]');
    if (!b) return;
    ev.stopImmediatePropagation();
    const a = b.dataset.act,
      e = dmA();
    if ("dm-open" === a) return dmOpen();
    if ("dmx-back" === a) return dmOpen();
    if ("dmx-tgt" === a) return dmOpen("tgt");
    if ("dmx-slot" === a) return dmOpen("fuel:" + b.dataset.i);
    if ("dmx-tab" === a) return ((UI.dmTab = b.dataset.id), dmOpen("tgt"));
    if ("dmx-mode" === a) return ((UI.dmMode = b.dataset.id), dmOpen(UI.dmView));
    if ("dmx-set" === a) {
      const k = b.dataset.k;
      ((e.tgt = "none" === k ? null : "boon" === k ? { k: "boon", i: +b.dataset.i, n: 0 } : { k: "item", id: b.dataset.id, n: 0 }),
        e.tgt && toast(`🎯 Now making: ${dmTgtName(e.tgt)}.`, "info", 2e3),
        dmOpen("none" === k ? "tgt" : "main"));
    } else if ("dmx-fuel" === a) {
      const i = +b.dataset.i,
        id = b.dataset.id,
        m = AL_FUEL_MODES.find((x) => x[0] === (UI.dmMode || "keep1")) || AL_FUEL_MODES[0];
      e.cur[i] = { id: id, mode: m[0], keep: m[2] > 0 ? Math.floor(have(id) * m[2]) : 0, used: 0 };
      for (let j = 0; j < e.cur.length; j++) j !== i && e.cur[j]?.id === id && (e.cur[j] = null);
      dmOpen();
    } else "dmx-unfuel" === a && ((e.cur[+b.dataset.i] = null), dmOpen());
    UI.force = !0;
    try {
      render();
    } catch (x) {}
  },
  !0,
),
  document.addEventListener(
    "pointerdown",
    (ev) => {
      const w = ev.target.closest?.("#dmx-work");
      if (w)
        if ((ev.preventDefault(), dmA().cur.some((f) => f && ITEMS[f.id] && dmFuelLeft(f) > 0))) {
          try {
            tapStation("fire", ev.clientX, ev.clientY);
          } catch (x) {}
          dmLive();
        } else
          try {
            floater(ev.clientX, ev.clientY, "Add fuel first", "bad");
          } catch (x) {}
    },
    { passive: !1 },
  ));
const dmRateTxt = () => {
  try {
    const r = M.rate?.fire || 0;
    return r > 0
      ? `Your apprentices manipulate it too: about ${fmt(Math.round((60 * r) / dmWork()))} items melted a minute, online and offline.`
      : "Hire apprentices on the Dark Magic page to keep it going while you are away.";
  } catch (e) {
    return "";
  }
};
let DM_LAST = null;
function dmPop(txt, cls) {
  const fx = document.getElementById("dmx-fx");
  if (!fx) return;
  const el = document.createElement("span");
  ((el.className = "dmx-pop " + (cls || "")),
    (el.innerHTML = txt),
    (el.style.left = 38 + 24 * Math.random() + "%"),
    fx.appendChild(el),
    setTimeout(() => el.remove(), 1400));
}
function dmLive() {
  const e0 = dmA(),
    now = { pts: e0.pts, n: e0.tgt?.n || 0, chg: e0.chg };
  if (DM_LAST && document.querySelector('.dmx[data-v="main"]')) {
    const dn = now.n - DM_LAST.n,
      dp = now.pts - DM_LAST.pts;
    if (dn > 0) {
      dmPop(`${dmTgtIcon(e0.tgt)} +${dn}`, "made");
      const T = document.querySelector(".dmx-tgt");
      T && (T.classList.remove("flash"), T.offsetWidth, T.classList.add("flash"));
    } else dp > 0.05 && dmPop(`+${fmtD(dp)} 🟣`, "");
    if (dn > 0 || dp > 0.05) {
      const R = document.getElementById("dmx-ring");
      R && (R.classList.remove("pulse"), R.offsetWidth, R.classList.add("pulse"));
    }
  }
  DM_LAST = now;
  const m = document.querySelector('.dmx[data-v="main"]');
  if (!m) return;
  const e = dmA(),
    A = m.querySelector("#dmx-a"),
    X = m.querySelector("#dmx-x"),
    B = m.querySelector("#dmx-bat");
  (A && (A.textContent = fmt(Math.floor(e.pts))),
    X && (X.textContent = fmt(Math.round(e.chg))),
    B && ((B.querySelector("i").style.width = dmPct() + "%"), (B.querySelector("span").innerHTML = dmBatTxt())),
    m.querySelectorAll(".dmx-slot.full").forEach((s) => {
      const f = e.cur[+s.dataset.i];
      if (f) {
        const q = s.querySelector("small");
        (q && (q.textContent = qtyText(dmFuelLeft(f))), s.classList.toggle("out", !dmFuelLeft(f)));
      }
    }));
}
(setInterval(() => {
  try {
    dmLive();
    const b = document.querySelector(".dm-strip");
    b && ((b.querySelector("i").style.width = dmPct() + "%"), (b.querySelector("span").innerHTML = dmBatTxt()));
  } catch (x) {}
}, 500),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      if ("darkmagic" !== UI.skill) return h;
      try {
        const t = document.createElement("template");
        ((t.innerHTML = h),
          t.content.querySelectorAll(".al-panel,.al-bank,.dm-panel").forEach((x) => x.remove()),
          t.content.querySelectorAll(".panel,button,div").forEach((x) => {
            /Recipe Book/.test(x.textContent) && x.textContent.length < 80 && /Brewing/.test(x.textContent) && x.remove();
          }),
          t.content.querySelectorAll(".fres").forEach((x) => {
            const q = x.querySelector(".fr-pane");
            q && /^Nothing\s*yet$/.test(q.textContent.trim()) && x.remove();
          }));
        const head = t.content.querySelector(".fhead"),
          strip = `<button class="dm-strip" data-act="dm-open"><i style="width:${dmPct()}%"></i><span>${dmBatTxt()}</span></button>`;
        (head && head.insertAdjacentHTML("afterend", strip), (h = t.innerHTML));
      } catch (e) {
        console.warn("animus", e);
      }
      return h;
    })(VIEWS.skill)),
  (viewSig = ((o) =>
    function () {
      const s = o.apply(this, arguments);
      if ("skill" !== UI.view || "darkmagic" !== UI.skill) return s;
      const e = dmA();
      return s + "|dm" + JSON.stringify(e.tgt) + JSON.stringify(e.cur.map((f) => f && f.id)) + (LV.darkmagic || 1);
    })(viewSig)));
try {
  ((ROOMS.darkmagic.spots = [["fire", 71, 68, "🔮 Transmutation circle", 1, "al_out"]]),
    (ROOMS.darkmagic.desc = "Melt surplus items into Dark Animus and turn it into what you choose."));
} catch (e) {}
fieldHTML = ((o) =>
  function (st) {
    let h = o.apply(this, arguments);
    if ("darkmagic" !== FIELD[st]?.room) return h;
    try {
      const e = dmA(),
        t = dmTgtOk(e.tgt) ? e.tgt : null;
      h = h
        .replace(
          /(data-act="room-pick" data-st="fire" data-f="al_out">)(?:<span class="rm-work[\s\S]*?<\/span>)?(<span class="fn-lab">)/,
          `$1<span class="rm-work">${t ? dmTgtIcon(t) : '<span class="emo">🔮</span>'}</span>$2`,
        )
        .replace(/(data-f="al_out">[\s\S]*?<small>)[^<]*(<\/small>)/, `$1${t ? esc(dmTgtName(t)) : "Tap to open"}$2`);
    } catch (x) {}
    return h;
  })(fieldHTML);
const DM_TOTEMS = [];
try {
  for (const w of STATION_ACTIONS.forest || []) {
    if (!w || w.retired) continue;
    const log = Object.keys(w.out || {})[0],
      sh = ACTIONS[`fl_shafts_${log}`];
    if (!log || !ITEMS[log] || !sh || sh.retired) continue;
    const id = `totem_${log}`,
      wood = "logs" === log ? "Wooden" : ITEMS[log].name.replace(/ Logs?$/i, "");
    if (DM_TOTEMS.includes(id)) continue;
    (item(id, `${wood} Totem`, Math.max(2, Math.round(1.6 * dmVal(log))), {
      cat: "misc",
      desc: `A ${wood.toLowerCase()} totem, carved for one purpose: to be melted into Dark Animus. Worth more animus than the log it came from.`,
    }),
      (ITEMS[id].blurb = ITEMS[id].desc),
      Object.defineProperty(ITEMS[id], "value", {
        get: () => Math.max(2, Math.round(1.6 * Math.max(0, ITEMS[log]?.value || 0))),
        set() {},
        configurable: !0,
        enumerable: !0,
      }),
      (ITEM_ART[id] = { v: 1 }),
      act3({
        id: `fl_totem_${log}`,
        st: "fletch",
        name: `Carve ${wood} Totem`,
        lvl: sh.lvl,
        xp: sh.xp,
        hp: sh.hp,
        inp: { [log]: 1 },
        out: { [id]: 1 },
        icon: id,
        _s: sh._s,
        _s0: sh._s0 ?? sh._s,
        _L: sh._L,
        _E: sh._E,
      }));
    const A = ACTIONS[`fl_totem_${log}`],
      SH = () => ACTIONS[`fl_shafts_${log}`] || sh;
    for (const k of ["lvl", "xp", "hp", "_s", "_s0", "_L", "_E"])
      Object.defineProperty(A, k, {
        get: () => ("_s0" === k ? (SH()._s0 ?? SH()._s) : SH()[k]),
        set() {},
        configurable: !0,
        enumerable: !0,
      });
    DM_TOTEMS.push(id);
  }
  AL_SRC = null;
  const T = SM_TABS.fletch,
    ai = T.findIndex((t) => "arrows" === t[0]);
  T.splice(ai < 0 ? T.length - 1 : ai, 0, [
    "totems",
    "Totems",
    DM_TOTEMS[0] || "logs",
    (a) => /^fl_totem_/.test(a.id),
    "Carve a totem from one log: Dark Magic fodder that melts for 1.6× the animus of the log.",
    null,
  ]);
} catch (e) {
  console.warn("animus totems", e);
}
try {
  ((ITEMS.alch_essence.name = "Dark Animus"), (ITEMS.alch_essence.emoji = "🟣"));
  for (const a of STATION_ACTIONS.fire || []) a && (a.name = "Animus");
  ((ROOMS.darkmagic.desc = "Feed items into the cauldron as Dark Animus; the circle turns animus into an item or a boon."),
    Object.assign(STATIONS.fire, { worker: "Apprentice warlock", upg: "Warlock's", verb: "Manipulate" }),
    FIELD.fire && ((FIELD.fire.verb = "Manipulate"), (FIELD.fire.icon = "🔮")),
    ITEMS.alchemical_stone &&
      ((ITEMS.alchemical_stone.desc = "A purple stone that hums. Worth a lot of Dark Animus in the circle."),
      (ITEMS.alchemical_stone.blurb = ITEMS.alchemical_stone.desc)));
} catch (e) {}
function dmMigrate() {
  if (!S) return;
  const e = dmA();
  if (37 === e.v14) return;
  e.v14 = 37;
  const R = (e.refs || []).filter((r) => r && ITEMS[r.id]);
  for (const r of R) add(r.id, 1);
  (!e.tgt && R[0] && (e.tgt = { k: "item", id: R[0].id, n: 0 }), (e.refs = []), (e.fresh = 0), (e.chg = 0), (e.keep = 0));
}
ipAlchRatio = function (id) {
  try {
    return dmMeltXP(id) / Math.max(1, sellPrice(id));
  } catch (e) {
    return 0;
  }
};
try {
  dmMigrate();
} catch (e) {}
((load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      dmMigrate();
    } catch (e) {}
    return r;
  })(load)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.dm-strip{position:relative;display:block;width:100%;height:26px;margin:6px 0;border-radius:13px;background:rgba(20,10,40,.85);border:1px solid #6a4aa8;overflow:hidden;padding:0;color:#fff;cursor:pointer}\n.dm-strip i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#5a2aa8,#b98aff);box-shadow:0 0 10px #a870ff;transition:width .4s}\n.dm-strip span{position:relative;display:block;font-size:.74rem;font-weight:700;line-height:26px;text-align:center;text-shadow:0 1px 2px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}\n.dmx{background:linear-gradient(180deg,#24143e,#120a20)!important;border-color:#6a4aa8!important}.dmx h2{color:#d8b8ff}\n.dmx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:rgba(0,0,0,.35);border-radius:12px;padding:6px 2px;margin-bottom:8px}\n.dmx-stats span{display:flex;flex-direction:column;align-items:center}.dmx-stats b{font-size:1.15rem;color:#e8d0ff}.dmx-stats small{font-size:.62rem;opacity:.8}\n.dmx-ring{position:relative;width:min(300px,78vw);aspect-ratio:1;margin:6px auto 10px}\n.dmx-glyph{position:absolute;inset:6%;border-radius:50%;border:2px solid rgba(185,138,255,.55);box-shadow:0 0 24px rgba(150,90,255,.35),inset 0 0 30px rgba(150,90,255,.25);background:radial-gradient(circle,rgba(120,60,220,.25),transparent 65%)}\n.dmx-glyph::before{content:'';position:absolute;inset:14%;border-radius:50%;border:1px dashed rgba(185,138,255,.5);animation:dmspin 40s linear infinite}\n@keyframes dmspin{to{transform:rotate(360deg)}}\n.dmx-slot{position:absolute;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,5,20,.85);border:2px solid #6a4aa8;color:#eee;padding:0}\n.dmx-slot .ico{width:34px;height:34px}.dmx-slot small{font-size:.6rem;line-height:1}.dmx-slot .emo{font-size:1.1rem}.dmx-slot.full{border-color:#b98aff;box-shadow:0 0 10px rgba(185,138,255,.5)}.dmx-slot.out{opacity:.5}\n.dmx-slot.lock{opacity:.35;font-size:.9rem;border-style:dashed}\n.dmx-tgt{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:104px;height:104px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:radial-gradient(circle,#4a2a88,#1a0e30);border:3px solid #d8b8ff;box-shadow:0 0 22px #a870ff;color:#fff;padding:4px}\n.dmx-tgt .ico{width:52px;height:52px}.dmx-tgt .emo{font-size:2rem}.dmx-tgt small{font-size:.62rem;line-height:1.1;text-align:center;max-width:90px}.dmx-tgt.empty{border-style:dashed}\n.dmx-work{width:100%;min-height:52px;margin-top:10px;border-radius:14px;font-weight:800;font-size:1.1rem;background:linear-gradient(180deg,#b98aff,#6a3ac8);color:#fff;border:2px solid #3a1a78;touch-action:manipulation;user-select:none}\n.dmx-work{display:flex;align-items:center;justify-content:center;gap:10px}.dmx-work:active{transform:translateY(1px)}\n.dmx-orb{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f0e0ff,#b98aff 45%,#4a1a8a);box-shadow:0 0 10px #d8b8ff;flex:none}\n.dmx-lock small,.dmx-slot.lock small{font-size:.6rem;opacity:.9}\n.dmx-fx{position:absolute;inset:0;pointer-events:none;overflow:visible}\n.dmx-pop{position:absolute;top:44%;transform:translateX(-50%);font-weight:800;font-size:.9rem;color:#e8d0ff;text-shadow:0 0 6px #a870ff,0 1px 2px #000;animation:dmpop 1.4s ease-out forwards;white-space:nowrap;display:flex;align-items:center;gap:3px}\n.dmx-pop .ico{width:22px;height:22px}.dmx-pop.made{color:#ffe08a;font-size:1.05rem}\n@keyframes dmpop{0%{opacity:0;transform:translate(-50%,10px) scale(.8)}15%{opacity:1;transform:translate(-50%,0) scale(1.1)}100%{opacity:0;transform:translate(-50%,-70px) scale(1)}}\n.dmx-ring.pulse .dmx-glyph{animation:dmglow .5s ease-out}@keyframes dmglow{0%{box-shadow:0 0 50px rgba(200,140,255,.9),inset 0 0 40px rgba(200,140,255,.6)}100%{box-shadow:0 0 24px rgba(150,90,255,.35),inset 0 0 30px rgba(150,90,255,.25)}}\n.dmx-tgt.flash{animation:dmflash .7s ease-out}@keyframes dmflash{0%{box-shadow:0 0 50px #ffe08a;transform:translate(-50%,-50%) scale(1.12)}100%{box-shadow:0 0 22px #a870ff;transform:translate(-50%,-50%) scale(1)}}\n.dmx-hint{font-size:.7rem;opacity:.85;margin:8px 0 0;text-align:center}.dmx-how{font-size:.68rem;opacity:.8;margin-top:6px}.dmx-how summary{cursor:pointer}\n.dmx-top{display:flex;align-items:center;gap:8px}.dmx-top h2{margin:0}\n.dmx-cur{display:flex;align-items:center;gap:8px;background:rgba(185,138,255,.15);border:1px solid #b98aff;border-radius:12px;padding:6px 8px;margin:8px 0}.dmx-cur .ico{width:38px;height:38px}.dmx-cur>span:nth-child(2){flex:1;display:flex;flex-direction:column}.dmx-cur small{font-size:.66rem;opacity:.8}\n.dmx-modes{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:6px 0}.dmx-modes small{font-size:.7rem;margin-right:4px}.dmx-modes .chip.on{background:linear-gradient(#b98aff,#6a3ac8);color:#fff}\n.dm-tools{display:flex;gap:6px;margin:6px 0}.dm-q{flex:1;min-width:0;padding:7px 10px;border-radius:10px;border:1px solid #6a4aa8;background:rgba(0,0,0,.4);color:#fff}.dm-sort{flex:none;border-radius:10px;border:1px solid #6a4aa8;background:rgba(0,0,0,.4);color:#e8d0ff;font-weight:700;padding:0 6px}\n.dm-gridwrap{max-height:52vh;overflow-y:auto}.dm-gridwrap .dm-grid{max-height:none;overflow:visible}.dm-gh{font-size:.74rem;font-weight:700;color:#d8b8ff;margin:10px 0 4px;text-align:left;border-bottom:1px solid rgba(185,138,255,.25);padding-bottom:2px}.dm-gh small{opacity:.6;font-weight:400}\n.dm-grid .tile{background:rgba(0,0,0,.35)!important;border:1px solid rgba(185,138,255,.25)!important;border-radius:10px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:4px 2px!important;min-height:72px;position:relative}.dm-grid .tile .ico{width:38px;height:38px}.dm-grid .tile .al-v{font-size:.62rem;font-weight:700;color:#e8d0ff;white-space:nowrap}.dm-grid .tile .qty{position:absolute;top:2px;right:4px;font-size:.6rem}.dm-grid .tile.on{box-shadow:0 0 0 2px #d8b8ff;border-color:#d8b8ff}.dm-boon.on{box-shadow:0 0 0 2px #d8b8ff}\n.dm-panel{border:2px solid #6a4aa8;border-radius:16px;background:linear-gradient(180deg,rgba(60,30,110,.35),rgba(10,8,20,.6))}\n.dm-head{display:flex;align-items:center;gap:12px}.dm-orb{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-size:2rem;background:radial-gradient(circle at 40% 35%,#b98aff,#4a1a8a 70%);box-shadow:0 0 18px rgba(170,110,255,.6)}\n.dm-head>div:last-child{display:flex;flex-direction:column}.dm-head b{font-size:1.5rem;color:#d8b8ff;line-height:1.1}.dm-head small{font-size:.72rem}.dm-head small b{font-size:inherit!important;color:#d8b8ff}.dm-chg{color:#ffd76a}\n.dm-panel h4{margin:12px 0 6px;font-size:.85rem;color:#d8b8ff}.dm-panel h4 small{font-weight:400;opacity:.7;color:#ccc}\n.dm-tgt{display:flex;align-items:center;gap:10px}.dm-ti .ico,.dm-ti img{width:44px;height:44px}.dm-ti .emo{font-size:1.8rem}.dm-tt{display:flex;flex-direction:column;min-width:0}.dm-tt small{font-size:.7rem;opacity:.85}\n.dm-bat{position:relative;height:22px;border-radius:11px;background:rgba(0,0,0,.5);border:1px solid #6a4aa8;overflow:hidden;margin-top:8px}.dm-bat i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#5a2aa8,#b98aff);box-shadow:0 0 10px #a870ff}\n.dm-bat span{position:relative;display:block;text-align:center;font-size:.72rem;line-height:22px;font-weight:700;text-shadow:0 1px 2px #000}\n.dm-pick{width:100%;margin-top:8px}.dm-fuels{display:flex;flex-direction:column;gap:4px}\n.dm-fuel{display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.3);border-radius:10px;padding:4px 6px}.dm-fuel .ico{width:30px;height:30px;flex:none}.dm-fuel>span{flex:1;min-width:0;display:flex;flex-direction:column}.dm-fuel small{font-size:.66rem;opacity:.8}.dm-fuel.out{opacity:.5}\n.dm-note{font-size:.66rem;opacity:.7;margin:10px 0 0;line-height:1.35}\n.dm-tabs{display:flex;gap:6px;margin-bottom:6px}.dm-tabs button{flex:1;padding:7px;border-radius:10px;border:1px solid #6a4aa8;background:rgba(0,0,0,.3);color:inherit;font-weight:700}.dm-tabs button.on{background:linear-gradient(#b98aff,#6a3ac8);color:#fff}\n.dm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;max-height:50vh;overflow-y:auto}.dm-grid .tile{position:relative}\n.dm-boons{display:flex;flex-direction:column;gap:5px}.dm-boon{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:12px;border:1px solid #6a4aa8;background:rgba(60,30,110,.3);color:inherit;text-align:left}.dm-boon.locked{opacity:.5}\n.dm-boon>span:nth-child(2){flex:1;display:flex;flex-direction:column}.dm-boon small{font-size:.7rem;opacity:.85}.dm-boon em{font-style:normal;font-size:.65rem;color:#d8b8ff}\n.dm-bi{color:#d8b8ff;font-size:1rem;letter-spacing:-2px;min-width:30px;text-align:center;text-shadow:0 0 6px #a870ff}"),
      document.head.appendChild(s));
  })());
const dmCx = (id) => Math.max(0.5, (alXpItem(id) || 4) / 4),
  dmTgtCx = () => {
    const t = dmA().tgt;
    return dmTgtOk(t) ? dmCx("boon" === t.k ? `set_melee_${DM_BOONS[t.i][2]}` : t.id) : null;
  };
function dmTapMelt(budget) {
  const e = dmA(),
    r = dmRet();
  let xp = 0,
    n = 0;
  budget += e.tapCarry || 0;
  for (const f of e.cur) {
    if (!f || !ITEMS[f.id] || budget <= 0) continue;
    const v = dmVal(f.id);
    if (!(v > 0)) continue;
    const per = dmMeltXP(f.id);
    if (!(per > 0)) continue;
    const k = Math.min(dmFuelLeft(f), Math.floor(budget / per));
    if (k < 1) {
      if (dmFuelLeft(f) > 0) break;
      continue;
    }
    if (!remove(f.id, k)) continue;
    const mk = Math.min(k, e.made[f.id] || 0);
    mk && (e.made[f.id] -= mk);
    const got = k * v * r,
      mx = (k - mk) * per;
    ((e.pts += got),
      (e.fresh += (k - mk) * v * r),
      (xp += mx / 2),
      (e.chg += mx / 2),
      (budget -= k * per),
      (n += k),
      (f.used = (f.used || 0) + k),
      (S.lifetime.alchPts = (S.lifetime.alchPts || 0) + got));
  }
  return ((e.tapCarry = Math.max(0, Math.min(budget, 1e9))), (xp += dmSpend()), xp > 0 && gainXP("darkmagic", xp), { xp: xp, n: n });
}
tapStation = ((o) =>
  function (st, x, y) {
    if ("fire" !== st) return o.apply(this, arguments);
    const f = dmA().cur.find((q) => q && ITEMS[q.id] && dmFuelLeft(q) > 0);
    if (!f) {
      try {
        floater(x, y, "Add fuel first", "bad");
      } catch (e) {}
      return;
    }
    try {
      dmHpFix();
      const c = ACTIONS[S.target?.fire];
      (!c || c.hx || (LV.darkmagic || 1) < c.lvl) && ((S.target ||= {}).fire = "f_logs");
    } catch (e) {}
    (S.stats.taps++, S.lifetime.taps++);
    try {
      SFX.play("click");
    } catch (e) {}
    const nm = ITEMS[f.id].name,
      n = produce("fire", (M.tap?.fire || 0.33) * ("function" == typeof frenzy ? frenzy() : 1));
    try {
      floater(x, y, n > 0 ? `🟣 −${n} ${nm}` : "🟣", "tap");
    } catch (e) {}
    try {
      dmLive();
    } catch (e) {}
  })(tapStation);
//# sourceURL=animus.js
