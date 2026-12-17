const BL_TAP = 0.2,
  BL_CREW = 0.2,
  BL_XP = 0,
  BL_SHARE = 0.2,
  BL_GOODS = 30,
  BL_BONES = 10,
  BL_CAP = 36e5,
  blMin = () => 10,
  BL_DEF = [
    ["fletching", 1, "Bless the Workbench"],
    ["crafting", 1, "Bless the Loom"],
    ["hunter", 5, "Bless the Snares"],
    ["farming", 10, "Bless the Harvest"],
    ["brewing", 15, "Bless the Still"],
    ["woodcutting", 20, "Bless the Forest"],
    ["cooking", 25, "Bless the Hearth"],
    ["fishing", 30, "Bless the Waters"],
    ["construction", 35, "Bless the Sawmill"],
    ["spellcraft", 40, "Bless the Scribe's Desk"],
    ["thieving", 45, "Bless the Shadows"],
    ["darkmagic", 50, "Bless the Circle"],
    ["mining", 55, "Bless the Mine"],
    ["smithing", 60, "Bless the Kiln"],
  ],
  BLS = () => (S.bless ||= {}),
  blLeft = (sk) => Math.max(0, (BLS()[sk] || 0) - Date.now()),
  blClock = (ms) => {
    const m = Math.floor(ms / 6e4),
      s2 = Math.floor((ms % 6e4) / 1e3);
    return `${m}:${String(s2).padStart(2, "0")}`;
  },
  BL_ST = {};
for (const [sk] of BL_DEF) for (const st of SKILL_STATIONS[sk] || []) BL_ST[st] = sk;
function blGoods(sk) {
  const L = LV[sk] || 1;
  let best = null;
  for (const st of SKILL_STATIONS[sk] || [])
    for (const a of STATION_ACTIONS[st] || []) {
      if (!a || a.retired || a.hx || (a._s || 0) > 0 || (a._L ?? a.lvl) > L) continue;
      const id = a.spot ? a.spot[0][0] : 1 === Object.keys(a.out || {}).length ? Object.keys(a.out)[0] : null,
        it = id && ITEMS[id];
      !it ||
        it.slot ||
        /burnt|seed/.test(id) ||
        ((!best || (a._L ?? a.lvl) > best.lvl) && (best = { id: id, lvl: a._L ?? a.lvl, st: st, aid: a.id }));
    }
  return "darkmagic" === sk ? { id: null, alch: !0 } : "thieving" === sk ? { id: null, coins: !0 } : best;
}
function blBones() {
  const L = LV.prayer || 1;
  let best = null;
  for (const a of STATION_ACTIONS.altar || []) {
    if (!a || a.retired || (a._s || 0) > 0 || (a._L ?? a.lvl) > L) continue;
    const ks = Object.keys(a.inp || {});
    1 === ks.length && /bones/.test(ks[0]) && (!best || (a._L ?? a.lvl) > best.lvl) && (best = { id: ks[0], lvl: a._L ?? a.lvl });
  }
  return best || { id: "bones", lvl: 1 };
}
function blCost(sk) {
  const g = blGoods(sk),
    b = blBones(),
    L = LV[sk] || 1,
    c = [{ id: b.id, q: 10 }];
  return (
    g?.alch
      ? c.push({ alch: !0, q: 200 + 20 * L })
      : g?.coins
        ? c.push({ coins: !0, q: 500 + 100 * L })
        : g?.id && c.push({ id: g.id, q: 30, src: g }),
    c
  );
}
const blHas = (c) => (c.alch ? Math.floor(S.alch?.pts || 0) : c.coins ? Math.floor(S.coins) : have(c.id)),
  blName = (c) => (c.alch ? "🔮 Essence" : c.coins ? "🪙 Coins (an offering)" : ITEMS[c.id]?.name || c.id),
  blIcon = (c) => (c.alch ? '<span class="emo">🔮</span>' : c.coins ? '<span class="emo">🪙</span>' : itemIcon(c.id));
function blBless(sk) {
  const d = BL_DEF.find((x) => x[0] === sk);
  if (!d) return;
  if ((LV.prayer || 1) < d[1]) return toast(`Needs Spiritualism ${d[1]}.`, "warn");
  const cost = blCost(sk),
    miss = cost.find((c) => blHas(c) < c.q);
  if (miss) return toast(`🙏 Still need ${fmt(miss.q - blHas(miss))} ${blName(miss)}.`, "warn", 3500);
  for (const c of cost) c.alch ? (S.alch.pts -= c.q) : c.coins ? (S.coins -= c.q) : remove(c.id, c.q);
  if (blLeft(sk) >= 354e4) return toast("🙏 That blessing is already stacked to the full hour.", "warn");
  BLS()[sk] = Date.now() + Math.min(BL_CAP, blLeft(sk) + 6e4 * blMin(d[1]));
  const bx = (STATION_ACTIONS.altar || []).find((a) => a.inp && a.inp[cost[0].id]);
  (bx && gainXP("prayer", (bx.xp / bx.inp[cost[0].id]) * cost[0].q),
    toast(`🙏 <b>${d[2]}</b>: ${SKILLS[sk].name} taps +20%, crew +20%, Spiritualism gets 20% of its XP, for ${blClock(blLeft(sk))}.`, "rare", 4500));
  try {
    SFX.play("rare");
  } catch (e) {}
  try {
    recalc();
  } catch (e) {}
  ((UI.force = !0), render());
}
function blPanel() {
  const L = LV.prayer || 1;
  return `<div class="panel bl-panel"><h3>🙏 Blessings</h3><p class="muted small">Bless a skill with its own goods + bones. While it lasts: your taps and your crew there work 20% faster, and Spiritualism earns a copy of 20% of that skill's XP. The skill's own XP per action is unchanged. Each blessing adds 10 min, stacking to 1 hour. Go and work it while it's on!</p>${BL_DEF.map(
    ([sk, lv, name]) => {
      const lock = L < lv,
        left = blLeft(sk);
      if (lock)
        return `<div class="bl-row lock"><i class="gi gi-sk-${sk}"></i><div><b>${name}</b><small>🔒 Spiritualism ${lv}</small></div></div>`;
      const cost = blCost(sk),
        ok = cost.every((c) => blHas(c) >= c.q);
      return `<div class="bl-row ${left ? "on" : ""}"><i class="gi gi-sk-${sk}"></i><div class="bl-m"><b>${name}</b> <small>${SKILLS[sk].name}· ${blMin()} min each${left ? ` · <span class="bl-left">🙏 ${blClock(left)} left</span>` : ""}</small>\n      <div class="hx-needs">${cost.map((c) => `<span class="hx-need ${blHas(c) >= c.q ? "ok" : ""}">${blIcon(c)}<b>${stk(blHas(c), c.q)}/${fmt(c.q)}</b><small>${blName(c)}${c.src ? ` · ${SKILLS[sk].name} Lv ${c.src.lvl}` : c.coins || c.alch ? "" : " · drops in Combat"}</small></span>`).join("")}</div></div>\n      <button class="btn small ${ok ? "vg-ok" : "vg-no"}" data-act="bl-go" data-id="${sk}">🙏 Bless</button></div>`;
    },
  ).join("")}</div>`;
}
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (S?.bless)
        for (const [sk] of BL_DEF)
          if (blLeft(sk) > 0)
            for (const st of SKILL_STATIONS[sk] || [])
              (void 0 !== M.rate[st] && (M.rate[st] *= 1.2), void 0 !== M.tap[st] && (M.tap[st] *= 1.2));
    } catch (e) {}
    return r;
  })(recalc)),
  setInterval(() => {
    try {
      if (!S?.bless) return;
      let ch = !1;
      for (const sk of Object.keys(S.bless))
        blLeft(sk) <= 0 &&
          (delete S.bless[sk], (ch = !0), OFF || toast(`🙏 The blessing on ${SKILLS[sk]?.name || sk} has faded.`, "", 3500));
      ch && (recalc(), (UI.force = !0), render());
      const el = document.querySelector(".bl-on [data-bl]");
      el && (el.textContent = blClock(blLeft(el.dataset.bl)));
    } catch (e) {}
  }, 1e3),
  (gainXP = ((o) =>
    function (sk, amt) {
      if (amt > 0 && "prayer" !== sk && blLeft(sk) > 0) {
        try {
          o.call(this, "prayer", 0.2 * amt);
        } catch (e) {}
      }
      return o.call(this, sk, amt, ...[].slice.call(arguments, 2));
    })(gainXP)),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        if ("prayer" === UI.skill) return h + blPanel();
        const left = blLeft(UI.skill);
        if (left > 0) {
          const m = h.match(/<div class="fbar panel"|<div class="rc">/),
            tag = `<div class="bl-on">🙏 <b>Blessed</b> · taps &amp; crew +20%, Spiritualism +20% share · <b data-bl="${UI.skill}">${blClock(left)}</b> left</div>`;
          m && (h = h.replace(m[0], tag + m[0]));
        }
      } catch (e) {}
      return h;
    })(VIEWS.skill)),
  (VIEWS.skills = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        for (const [sk] of BL_DEF)
          blLeft(sk) > 0 &&
            (h = h.replace(
              new RegExp(`(data-id="${sk}"[^>]*>)`),
              `$1<span class="bl-badge" title="Blessed: ${blClock(blLeft(sk))} left">🙏</span>`,
            ));
      } catch (e) {}
      return h;
    })(VIEWS.skills)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="bl-go"]');
      b && (e.stopImmediatePropagation(), blBless(b.dataset.id));
    },
    !0,
  ));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".bl-row{display:flex;gap:8px;align-items:center;padding:8px 0;border-top:1px solid rgba(255,255,255,.07)}.bl-row>.gi{width:30px;height:30px;flex:none}.bl-row small{display:block;color:var(--muted)}.bl-m{flex:1;min-width:0}.bl-row.lock{opacity:.5}.bl-row.on .bl-left{color:#ffe7a0}\n.bl-on{margin:0 0 8px;padding:6px 10px;border-radius:10px;border:1px solid rgba(255,231,160,.6);background:linear-gradient(90deg,rgba(255,231,160,.18),rgba(255,231,160,.04));color:#ffe7a0;font-size:.85rem}\n.bl-badge{position:absolute;top:4px;right:6px;font-size:.9rem;filter:drop-shadow(0 0 4px rgba(255,231,160,.9))}"),
    document.head.appendChild(s));
}
//# sourceURL=bless.js
