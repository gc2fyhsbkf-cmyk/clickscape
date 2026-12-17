"use strict";
(["field", "pasture"].forEach((n) => {
  BOON_FAM.gather.sts.includes(n) || BOON_FAM.gather.sts.push(n);
}),
  EDICT_BY.mastery && (EDICT_BY.mastery.desc = "Ascension perk offers show 4 cards instead of 3"),
  (rollAscOffer = ((n) =>
    function () {
      if ((n.apply(this, arguments), edictOn("mastery") && S.ascOffer && S.ascOffer.length < 4)) {
        const n = ASC_PERKS.filter((n) => apLvl(n.id) < n.max && !isAutoKeep(n.id) && !S.ascOffer.includes(n.id));
        n.length && S.ascOffer.push(n[Math.floor(Math.random() * n.length)].id);
      }
    })(rollAscOffer)));
const ROAD = [
    [1, "🔁", "Auto-ascend & supply line", "Ascends for you when ready, and stations top up cheap ingredients", { autoasc: 1, supply: 1 }],
    [2, "👷", "Foreman", "Hires workers for you", { foreman: 1 }],
    [3, "⚖️", "First covenant", "Choose a run rule with a big upside and a catch"],
    [4, "📦", "Quartermaster", "Buys upgrades for you", { quartermaster: 1 }],
    [5, "🏠", "Eternal estate", "Your house, guild shares & training grounds survive Transcendence", { estate: 1 }],
    [6, "⚖️", "Second covenant", "Run two covenants at once"],
    [7, "⏳", "Timeless I", "+12h offline progress", { timeless: 1 }],
    [8, "🎲", "Wider choice", "Transcendence rewards offer 4 cards instead of 3"],
    [10, "⚖️", "Third covenant", "Run three covenants at once"],
    [12, "⏳", "Timeless II", "+24h offline progress", { timeless: 2 }],
    [15, "✨", "Double blessing", "Every Transcendence gives two rewards to choose"],
  ],
  ROAD_PERKS = new Set(ROAD.flatMap((n) => Object.keys(n[4] || {})));
function grantRoad() {
  if (!S?.trans) return;
  const n = S.trans,
    s = tcount();
  n.perks ||= {};
  for (const [t, , , , a] of ROAD) if (s >= t && a) for (const s in a) n.perks[s] = Math.max(n.perks[s] || 0, a[s]);
}
const covSlots = () => (tcount() >= 10 ? 3 : tcount() >= 6 ? 2 : tcount() >= 3 ? 1 : 0);
((rollTdOffer = function () {
  const n = shuffle(EDICTS.filter((n) => !edictOn(n.id)).map((n) => "e:" + n.id)),
    s = shuffle(TRANS_PERKS.filter((n) => tperk(n.id) < n.max && !ROAD_PERKS.has(n.id)).map((n) => "p:" + n.id)),
    t = tcount() >= 8 ? 4 : 3,
    a = [];
  n.length && a.push(n.shift());
  const e = shuffle(n.concat(s));
  for (; a.length < t && e.length;) a.push(e.shift());
  ((S.tdOffer = a.length ? shuffle(a) : null), S.tdOffer || (S.tdPicks = 0));
}),
  (transcend2 = ((n) =>
    function (s) {
      const t = tcount();
      if ((n(s), tcount() > t)) {
        (grantRoad(),
          applyCaps(),
          recalc(),
          tcount() >= 15 && ((S.tdPicks = (S.tdPicks || 0) + 1), S.tdOffer || rollTdOffer(), (s || OFF) && autoPickTd()));
        const n = ROAD.find((n) => n[0] === tcount());
        n && !OFF && setTimeout(() => toast(`${n[1]} <b>Road of Transcendence: ${n[2]}</b> · ${n[3]}`, "rare", 7e3), 2500);
      }
    })(transcend2)),
  (load = ((n) =>
    function () {
      const s = n.apply(this, arguments);
      try {
        grantRoad();
      } catch (n) {}
      return s;
    })(load)));
try {
  grantRoad();
} catch (n) {}
const COV_G = () => BOON_FAM.gather.sts,
  COV_C = () => BOON_FAM.craft.sts,
  COVENANTS = [
    {
      id: "hand",
      icon: "🧤",
      name: "Covenant of the Hand",
      up: "Tap power ×5",
      down: "Workers ×0.6",
      fx: () => {
        for (const n of STATION_ORDER) ((M.tap[n] *= 5), (M.rate[n] *= 0.6));
      },
    },
    {
      id: "rest",
      icon: "💤",
      name: "Covenant of Rest",
      up: "Workers ×2",
      down: "Tap power ×0.3",
      fx: () => {
        for (const n of STATION_ORDER) ((M.rate[n] *= 2), (M.tap[n] *= 0.3));
      },
    },
    {
      id: "war",
      icon: "⚔️",
      name: "Covenant of War",
      up: "Combat XP ×2.5 · damage ×1.5",
      down: "Skilling XP ×0.75",
      fx: () => {
        ((M.cxp *= 2.5), (M.dmg *= 1.5), (M.xp *= 0.75));
      },
    },
    {
      id: "forge",
      icon: "🔨",
      name: "Covenant of the Forge",
      up: "Crafting stations ×2.5",
      down: "Gathering stations ×0.7",
      fx: () => {
        for (const n of COV_C()) ((M.rate[n] *= 2.5), (M.tap[n] *= 2.5));
        for (const n of COV_G()) ((M.rate[n] *= 0.7), (M.tap[n] *= 0.7));
      },
    },
    {
      id: "badlands",
      icon: "🌲",
      name: "Covenant of the Wild",
      up: "Gathering stations ×2.5",
      down: "Crafting stations ×0.7",
      fx: () => {
        for (const n of COV_G()) ((M.rate[n] *= 2.5), (M.tap[n] *= 2.5));
        for (const n of COV_C()) ((M.rate[n] *= 0.7), (M.tap[n] *= 0.7));
      },
    },
    {
      id: "coin",
      icon: "👑",
      name: "Covenant of Coin",
      up: "Sell prices ×3",
      down: "All XP ×0.8",
      fx: () => {
        ((M.sell *= 3), (M.xp *= 0.8), (M.cxp *= 0.8));
      },
    },
    {
      id: "chance",
      icon: "🍀",
      name: "Covenant of Chance",
      up: "Rare drops ×2.5",
      down: "Sell prices ×0.6",
      fx: () => {
        ((M.luck *= 2.5), (M.sell *= 0.6));
      },
    },
    {
      id: "echo",
      icon: "🔆",
      name: "Covenant of Echoes",
      up: "Ascensions give ×1.6 sigils",
      down: "Production ×0.8",
      fx: () => {
        for (const n of STATION_ORDER) ((M.rate[n] *= 0.8), (M.tap[n] *= 0.8));
      },
    },
  ],
  COV_BY = Object.fromEntries(COVENANTS.map((n) => [n.id, n])),
  covs = () => (S.trans?.cov || []).slice(0, covSlots()).filter((n) => COV_BY[n]),
  covOn = (n) => covs().includes(n),
  covOpen = () => covSlots() > 0 && 0 === ascThisTD();
function roadPanel() {
  const n = tcount(),
    s = ROAD.find((s) => s[0] > n),
    t = ROAD.map(
      ([t, a, e, o]) =>
        `<div class="road-step ${n >= t ? "got" : s && t === s[0] ? "next" : ""}"><span class="rs-n">${t}</span><span class="rs-ic">${a}</span><div><b>${e}</b><small>${o}</small></div><span class="rs-ok">${n >= t ? "✅" : s && t === s[0] ? "⏭️" : "🔒"}</span></div>`,
    ).join("");
  return `<div class="panel road"><h3>🛤️ Road of Transcendence <small class="muted">· ${n} done${s ? ` · next: ${s[2]} at ${s[0]}` : ""}</small></h3><div class="road-list">${t}</div></div>`;
}
function covPanel() {
  const n = covSlots(),
    s = covOpen(),
    t = S.trans?.cov || [];
  if (!n)
    return '<div class="panel small cov"><b>⚖️ Covenants</b> <small class="muted">· unlock at Transcendence 3: run rules with a big upside and a catch</small></div>';
  const a = Array.from({ length: n }, (n, a) => {
    const e = COV_BY[t[a]];
    return `<button class="cov-slot ${e ? "set" : ""}" data-act="cov-slot" data-i="${a}" ${s ? "" : "disabled"}>${e ? `<span>${e.icon}</span><b>${e.name.replace(/^Covenant of (the )?/, "")}</b><small class="cb-green">${e.up}</small><small class="cb-red">${e.down}</small>` : "<span>➕</span><b>Empty slot</b><small>Tap to choose</small>"}</button>`;
  }).join("");
  return `<div class="panel cov"><h3>⚖️ Covenants <small class="muted">· ${s ? "choose before your first ascension of this run" : "sealed for this run: change them after your next Transcendence"}</small></h3><div class="cov-slots">${a}</div></div>`;
}
function covModal(n) {
  if (!covOpen()) return toast("⚖️ Covenants are sealed for this run. Change them after your next Transcendence.", "warn");
  const s = (S.trans.cov ||= []);
  openModal(
    `<div class="item-modal"><h2>⚖️ Choose a covenant</h2><p class="small muted">Run rules for this Transcendence. Each has a big upside and a catch.</p><div class="cov-pick">${COVENANTS.map(
      (t) => {
        const a = s.includes(t.id) && s[n] !== t.id;
        return `<button class="cov-card ${s[n] === t.id ? "on" : ""}" data-act="cov-set" data-i="${n}" data-id="${t.id}" ${a ? "disabled" : ""}><span>${t.icon}</span><b>${t.name}</b><small class="cb-green">▲ ${t.up}</small><small class="cb-red">▼ ${t.down}</small>${a ? '<small class="muted">in another slot</small>' : ""}</button>`;
      },
    ).join(
      "",
    )}\n    ${s[n] ? `<button class="cov-card" data-act="cov-set" data-i="${n}" data-id=""><span>✖️</span><b>Leave empty</b></button>` : ""}</div><button class="btn" data-act="close">Close</button></div>`,
  );
}
((recalc4 = ((n) =>
  function () {
    if ((n(), S?.asc))
      for (const n of covs())
        try {
          COV_BY[n].fx();
        } catch (n) {}
  })(recalc4)),
  (sigilGain = ((n) =>
    function () {
      return Math.floor(n.apply(this, arguments) * (covOn("echo") ? 1.6 : 1));
    })(sigilGain)),
  (VIEWS.transcend = ((n) =>
    function () {
      const s = n(),
        t = covPanel() + roadPanel(),
        a = s.indexOf('<div class="panel', s.indexOf("</div>") + 6);
      return a > 0 ? s.slice(0, a) + t + s.slice(a) : s + t;
    })(VIEWS.transcend)),
  (VIEWS.ascension = ((n) =>
    function () {
      const s = n(),
        t = covs();
      if (!covSlots()) return s;
      const a = `<div class="panel small cov-line row-between"><div>⚖️ ${t.length ? t.map((n) => `<b>${COV_BY[n].icon} ${COV_BY[n].name.replace(/^Covenant of (the )?/, "")}</b>`).join(" · ") : '<span class="muted">No covenants this run</span>'}${covOpen() ? ' <small class="cb-green">· you can still change them</small>' : ""}</div><button class="btn small" data-nav="transcend">Covenants</button></div>`;
      return s.replace('<div class="ctabs asc-tabs">', a + '<div class="ctabs asc-tabs">');
    })(VIEWS.ascension)),
  (viewSig = ((n) =>
    function () {
      return ["transcend", "ascension"].includes(UI.view) ? n() + "|cv" + (S.trans?.cov || []).join() + covOpen() + tcount() : n();
    })(viewSig)),
  document.addEventListener(
    "click",
    (n) => {
      const s = n.target.closest('[data-act="cov-slot"],[data-act="cov-set"]');
      if (!s) return;
      n.stopImmediatePropagation();
      const t = +s.dataset.i;
      if ("cov-slot" === s.dataset.act) return covModal(t);
      if (!covOpen()) return;
      const a = (S.trans.cov ||= []);
      ((a[t] = s.dataset.id || null), (S.trans.cov = a.slice(0, covSlots())), recalc(), closeModal(), (UI.force = !0), render());
      const e = COV_BY[s.dataset.id];
      e && toast(`${e.icon} <b>${e.name}</b> sworn for this run: ${e.up} · ${e.down}`, "rare", 4500);
    },
    !0,
  ));
//# sourceURL=ext101.js
