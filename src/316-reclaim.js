const RL_PLOTS = [
    ["mine", "⛰️ Hillside Dig", "East ridge", "goblin", 50],
    ["mine", "🏚️ Old Shaft", "Collapsed gallery", "hill_giant", 100],
    ["mine", "💎 Gem Caverns", "Deep chamber", "ogre", 150],
    ["forest", "🌳 Woodland Edge", "Bramble glade", "boar", 50],
    ["forest", "🌲 Old Forest", "Witch's hollow", "forest_witch", 100],
    ["hunt", "🌾 Meadow", "Frog marsh", "giant_frog", 50],
    ["hunt", "🌲 Wildwood", "Spider thicket", "giant_spider", 100],
    ["fish", "🦆 Village Pond", "Far bank", "scarecrow", 50],
    ["fish", "🏞️ River", "Old ford", "skeleton", 75],
    ["fish", "❄️ Cold Lake", "Frozen shore", "ice_wolf", 150],
    ["fish", "🪨 Sea Cliffs", "Cliff caves", "cyclops", 150],
    ["fish", "🌊 Open Ocean", "Wreck island", "moss_giant", 150],
  ]
    .filter((p) => MONSTER_BY_ID[p[3]])
    .map(([st, area, name, mon, n], i) => ({ id: `rl${i}`, st: st, area: area, name: name, mon: mon, n: n })),
  RL_CH = {
    rich: ["🌱 Rich ground", (p) => `${STATIONS[p.st]?.name || p.st} crew +10%`],
    home: ["🏡 Homestead", (p) => `+1 worker at ${STATIONS[p.st]?.name || p.st}`],
    outpost: ["🏰 Outpost", () => "+1 soldier and +1 archer in the garrison"],
  },
  rlS = () => (S.reclaim ||= {}),
  rlCount = (ch, st) => Object.entries(rlS()).filter(([id, c]) => c === ch && (!st || RL_PLOTS.find((p) => p.id === id)?.st === st)).length,
  rlMetal = (p) => {
    try {
      return metalAt(mTierD(MONSTER_BY_ID[p.mon]));
    } catch (e) {
      return "bronze";
    }
  };
function rlCost(p) {
  const m = rlMetal(p),
    i = Math.max(0, ["bronze", "iron", "gold"].indexOf(m));
  return {
    [`${["bronze", "iron", "gold"][i]}_bar`]: [40, 60, 80][i],
    [["plank", "oak_plank", "ash_plank"][i]]: [80, 100, 120][i],
    [["limestone_slab", "sandstone_slab", "granite_slab"][i]]: [40, 50, 60][i],
  };
}
const rlCan = (p) => Object.entries(rlCost(p)).every(([k, v]) => !ITEMS[k] || have(k) >= v),
  rlKills = (p) => lifeKills(p.mon);
function rlCard(p) {
  const got = rlS()[p.id],
    m = MONSTER_BY_ID[p.mon],
    k = rlKills(p);
  if (got)
    return `<div class="rl-card won"><b>🏳️ ${p.name}: reclaimed</b><small>${RL_CH[got][0]}: ${RL_CH[got][1](p)}</small><button class="btn small ghost" data-act="rl-pick" data-id="${p.id}">Change (🪙5,000)</button></div>`;
  const cost = rlCost(p),
    ready = k >= p.n;
  return `<div class="rl-card"><b>🏴 ${p.name}: held by a ${m.name} camp</b>\n    <small>${ready ? "✅" : "⚔️"} Beat ${m.name} ×${p.n} (lvl ${m.lvl}) <b>${fmt(Math.min(k, p.n))}/${p.n}</b> · in person or on expeditions</small>\n    <small>🏗️ Claim: ${Object.entries(
    cost,
  )
    .map(([id, v]) => `${fmt(v)} ${ITEMS[id]?.name || id} (${fmt(have(id))})`)
    .join(
      " · ",
    )}</small>\n    <button class="btn small" data-act="rl-claim" data-id="${p.id}" ${ready && rlCan(p) ? "" : "disabled"}>Build the claim</button></div>`;
}
function rlPick(p) {
  openModal(
    `<div class="item-modal rl-m"><h2>🏳️ ${p.name}</h2><p class="muted small">What should this land give? You can change it later for 5,000 coins.</p>\n    ${Object.entries(
      RL_CH,
    )
      .map(
        ([k, [n, f]]) =>
          `<button class="btn" style="width:100%;margin:4px 0" data-act="rl-set" data-id="${p.id}" data-ch="${k}">${n}<br><small>${f(p)}</small></button>`,
      )
      .join("")}</div>`,
  );
}
const rlLine = () =>
  `<div class="panel rl-line">🏳️ <b>Reclaimed land ${Object.keys(rlS()).length}/${RL_PLOTS.length}</b> <small class="muted">Each painted area has a monster camp to clear: see the area's screen.</small></div>`;
(document.addEventListener(
  "click",
  (ev) => {
    const b = ev.target.closest?.('[data-act^="rl-"]');
    if (!b) return;
    ev.stopImmediatePropagation();
    const a = b.dataset.act,
      p = RL_PLOTS.find((x) => x.id === b.dataset.id);
    if (p)
      if ("rl-claim" !== a) {
        if ("rl-pick" === a) return S.coins >= 5e3 ? rlPick(p) : toast("Changing a plot costs 5,000 coins.", "warn");
        if ("rl-set" === a) {
          const F = (S.reclaimSet ||= {}),
            was = rlS()[p.id],
            ch = b.dataset.ch;
          if (F[p.id] && was !== ch) {
            if (S.coins < 5e3) return toast("Changing a plot costs 5,000 coins.", "warn");
            S.coins -= 5e3;
          }
          ((rlS()[p.id] = ch), (F[p.id] = 1), closeModal(), recalc(), (UI.force = !0), render());
        }
      } else if (rlKills(p) >= p.n && rlCan(p) && !rlS()[p.id]) {
        for (const [k, v] of Object.entries(rlCost(p))) ITEMS[k] && remove(k, v);
        rlS()[p.id] = "rich";
        try {
          toast(`🏳️ ${p.name} reclaimed! Choose what it gives.`, "rare", 4e3);
        } catch (e) {}
        (rlPick(p), recalc());
      }
  },
  !0,
),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        for (const p of RL_PLOTS) "rich" === rlS()[p.id] && null != M.rate?.[p.st] && (M.rate[p.st] *= 1.1);
      } catch (e) {}
      return r;
    })(recalc)),
  (workerCap = ((o) =>
    function (st) {
      const n = o.apply(this, arguments);
      try {
        return n + rlCount("home", st);
      } catch (e) {
        return n;
      }
    })(workerCap)),
  (VIEWS.skill = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const st = (SKILL_STATIONS[UI.skill] || []).find((x) => FIELD[x]?.painted);
        if (!st) return h;
        const li = fieldLayerOf(st),
          A = FIELD[st].paintArea?.[li];
        if (!FIELD[st].painted[li] || !A) return h;
        const p = RL_PLOTS.find((x) => x.st === st && x.area === A.name);
        if (!p) return h;
        const m = h.match(/<div class="fbar panel"|<div class="rc">/);
        m && (h = h.replace(m[0], rlCard(p) + m[0]));
      } catch (e) {}
      return h;
    })(VIEWS.skill)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".rl-card{display:flex;flex-direction:column;gap:3px;margin:6px 0;padding:8px 10px;border-radius:10px;border:1px dashed #b5655a;background:rgba(181,101,90,.12)}.rl-card small{color:var(--muted)}.rl-card .btn{align-self:flex-start}.rl-card.won{border:1px solid #7be07b;background:rgba(123,224,123,.08)}.rl-line{margin-bottom:8px}"),
    document.head.appendChild(s));
}
//# sourceURL=reclaim.js
