"use strict";
simulateOffline = ((t) =>
  function () {
    if (!S?.last) return t();
    const e = (Date.now() - S.last) / 1e3,
      a = { ...S.bank },
      n = S.coins,
      s = { ...S.xp },
      o = { ...LV },
      l = S.stats?.kills || 0,
      i = lifeAsc(),
      d = (tcount(), S.lifetime.conDone || 0),
      r = S.lifetime.wages || 0,
      u = (S.lifetime.wb, (S.runChests || []).length);
    t();
    const p = $("#modal");
    if (!p || p.hidden || !/Welcome back/.test(p.innerHTML)) return;
    const f = e > 3600 * offlineHours(),
      g = [];
    for (const t of new Set([...Object.keys(a), ...Object.keys(S.bank)])) {
      const e = have(t) - (a[t] || 0);
      e > 0 && ITEMS[t] && g.push([t, e, e * Math.max(1, ITEMS[t].value || 1)]);
    }
    const b = [];
    for (const t of Object.keys(a)) {
      const e = (a[t] || 0) - have(t);
      e > 0 && ITEMS[t] && b.push([t, e]);
    }
    g.sort((t, e) => e[2] - t[2]);
    const v = SKILL_ORDER.filter((t) => LV[t] > o[t]).map((t) => [t, o[t], LV[t]]),
      w = SKILL_ORDER.reduce((t, e) => t + Math.max(0, (S.xp[e] || 0) - (s[e] || 0)), 0),
      k = S.coins - n,
      L = (S.stats?.kills || 0) - l,
      I = v.reduce((t, [, e, a]) => t + a - e, 0),
      M = g.reduce((t, e) => t + e[2], 0),
      T = g.find(([t]) => ITEMS[t].rare) || g[0],
      y = [
        ["🪙", "Coins", k],
        ["💰", "Loot value", M],
        ["✨", "XP", w],
        ["📈", "Levels", I],
        ["⚔️", "Kills", L],
        ["🌀", "Ascensions", lifeAsc() - i],
        ["📜", "Contracts", (S.lifetime.conDone || 0) - d],
        ["🎁", "Chests", (S.runChests || []).length - u],
      ].filter((t) => t[2] > 0),
      E = (S.lifetime.wages || 0) - r;
    E > 0 && y.push(["💸", "Wages paid", -E]);
    const G = UPGRADES.filter((t) => !has(t.id) && upgUnlocked(t) && "function" == typeof canAffordUpg && canAffordUpg(t)).length,
      A = [...p.querySelectorAll(".offlog > div")].map((t) => t.innerHTML);
    p.innerHTML = `<div class="modal-card panel wb2"><button class="x" data-act="close">✕</button>\n    <h2>Welcome back!</h2><p class="muted small">You were away <b>${fmtTime(e)}</b>${f ? ` · <span class="y">progress stopped after ${offlineHours()}h</span> (raise it with 🌙 Night shift)` : ""}</p>\n    ${y.length ? `<div class="wb2-tiles">${y.map(([t, e, a]) => `<div><span>${t}</span><b>${a < 0 ? "−" + fmt(-a) : fmt(a)}</b><small>${e}</small></div>`).join("")}</div>` : ""}\n    ${T ? `<div class="wb2-best" data-act="info" data-id="${T[0]}">${itemIcon(T[0])}<div><small>Best haul</small><b>${fmt(T[1])} × ${ITEMS[T[0]].name}</b><small>worth 🪙${fmt(T[2])}</small></div></div>` : ""}\n    ${
      v.length
        ? `<h3>Level ups</h3><div class="wb2-lv">${v
            .slice(0, 12)
            .map(([t, e, a]) => `<span>${SKILLS[t].icon} ${SKILLS[t].name} <b>${e}→${a}</b></span>`)
            .join("")}${v.length > 12 ? `<span class="muted">+${v.length - 12} more</span>` : ""}</div>`
        : ""
    }\n    ${
      g.length
        ? `<h3>Gained</h3><div class="mini-grid">${g
            .slice(0, 12)
            .map(([t, e]) => `<div class="mini" data-act="info" data-id="${t}">${itemIcon(t)}<span>+${fmt(e)}</span></div>`)
            .join("")}</div>`
        : ""
    }\n    ${
      g.length > 12 || b.length || A.length
        ? `<details class="wb2-more"><summary>Everything else${g.length > 12 ? ` (+${g.length - 12} items)` : ""}</summary>\n      ${
            g.length > 12
              ? `<div class="mini-grid">${g
                  .slice(12)
                  .map(([t, e]) => `<div class="mini">${itemIcon(t)}<span>+${fmt(e)}</span></div>`)
                  .join("")}</div>`
              : ""
          }\n      ${
            b.length
              ? `<h3>Used up</h3><div class="mini-grid">${b
                  .slice(0, 24)
                  .map(([t, e]) => `<div class="mini used">${itemIcon(t)}<span>−${fmt(e)}</span></div>`)
                  .join("")}</div>`
              : ""
          }\n      ${
            A.length
              ? `<div class="offlog">${A.slice(0, 30)
                  .map((t) => `<div>${t}</div>`)
                  .join("")}</div>`
              : ""
          }</details>`
        : ""
    }\n    <div class="row-btns">${G ? `<button class="btn" data-act="wb2-spend">⭐ ${G} upgrade${G > 1 ? "s" : ""} to buy</button>` : ""}${(S.runChests || []).length ? '<button class="btn" data-act="chest-next">🎁 Open chests</button>' : ""}<button class="btn big" data-act="close">Continue</button></div></div>`;
  })(simulateOffline);
const goal = () => S.lifetime.goal || null;
function goalInfo(t) {
  if (!t) return null;
  if ("skill" === t.t) {
    const e = S.xp[t.sk] || 0,
      a = XP_TABLE[t.lvl] || XP_TABLE[XP_TABLE.length - 1],
      n = t.x0 ?? 0;
    return {
      name: `${SKILLS[t.sk]?.icon || ""} ${SKILLS[t.sk]?.name} ${t.lvl}`,
      v: e,
      tgt: a,
      pct: Math.min(1, (e - n) / Math.max(1, a - n)),
      done: LV[t.sk] >= t.lvl,
    };
  }
  if ("item" === t.t) {
    const e = have(t.id) + (S.costume?.[t.id] || 0);
    return { name: `${ITEMS[t.id]?.name || t.id} ×${fmt(t.n)}`, v: e, tgt: t.n, pct: Math.min(1, e / t.n), done: e >= t.n, icon: t.id };
  }
  return "coins" === t.t
    ? { name: `🪙 ${fmt(t.n)} coins`, v: S.coins, tgt: t.n, pct: Math.min(1, S.coins / t.n), done: S.coins >= t.n }
    : null;
}
const GRATE = [];
function goalEta(t) {
  if (GRATE.length < 3 || t.done) return "";
  const [e, a] = GRATE[0],
    [n, s] = GRATE[GRATE.length - 1],
    o = (s - a) / Math.max(1, (n - e) / 1e3);
  return o > 0 ? `~${fmtTime((t.tgt - t.v) / o)}` : "";
}
function renderGoal() {
  const e = goalInfo(goal());
  let a = $("#goalbar");
  if (!e || S.settings?.hideGoal) return (a && a.remove(), void document.body.classList.remove("has-goal"));
  (a || ((a = document.createElement("div")), (a.id = "goalbar"), (a.dataset.act = "goal-open"), document.body.appendChild(a)),
    document.body.classList.add("has-goal"));
  const n = `<span class="gb-name">📌 ${e.name}</span><span class="gb-bar"><i style="width:${(100 * e.pct).toFixed(1)}%"></i></span><span class="gb-pct">${e.done ? "✔ done" : `${Math.floor(100 * e.pct)}%${goalEta(e) ? " · " + goalEta(e) : ""}`}</span>`;
  a._h !== n && ((a._h = n), (a.innerHTML = n));
}
function setGoal(t) {
  ("skill" === t.t && (t.x0 = S.xp[t.sk] || 0),
    (S.lifetime.goal = t),
    (GRATE.length = 0),
    renderGoal(),
    toast("📌 Goal pinned. Tap the bar under the header to change it.", "rare", 3500));
}
function goalModal() {
  const t = goal(),
    e = goalInfo(t);
  openModal(
    `<div class="item-modal"><h2>📌 Your goal</h2>${e ? `<p><b>${e.name}</b> · ${Math.floor(100 * e.pct)}%${goalEta(e) ? ` · ${goalEta(e)} at your current pace` : ""}</p>` : '<p class="muted">No goal pinned.</p>'}\n    <p class="small muted">Pin a goal from the 📌 button on any skill page or in any item window. It shows as a thin bar under the header.</p>\n    <div class="chips">${[
      1e6, 1e8, 1e10, 1e12,
    ]
      .filter((t) => t > S.coins)
      .slice(0, 3)
      .map((t) => `<button class="chip" data-act="goal-coins" data-n="${t}">🪙 ${fmt(t)}</button>`)
      .join(
        "",
      )}</div>\n    <div class="row-btns">${t ? '<button class="btn danger" data-act="goal-clear">Unpin</button>' : ""}<button class="btn big" data-act="close">Close</button></div></div>`,
  );
}
function skillGoalModal(t) {
  const e = LV[t],
    a = MAX_LVL?.[t] || 99,
    n = [
      ...new Set(
        [5 * Math.ceil((e + 1) / 5), 10 * Math.ceil((e + 1) / 10), 50, 75, 99, 120, a].filter((t) => t > e && t <= Math.max(a, 99)),
      ),
    ]
      .sort((t, e) => t - e)
      .slice(0, 6);
  openModal(
    `<div class="item-modal"><h2>📌 ${SKILLS[t].icon} ${SKILLS[t].name} goal</h2><p class="small muted">Pick a target level. It shows as a thin bar under the header with your ETA.</p>\n    <div class="chips">${n.map((e) => `<button class="chip" data-act="goal-skill" data-sk="${t}" data-l="${e}">Level ${e}</button>`).join("")}</div><button class="btn big" data-act="close">Cancel</button></div>`,
  );
}
function boot55() {
  (boot54(), renderTitle(), renderGoal(), (UI.force = !0), render());
}
(setInterval(() => {
  const t = goal(),
    e = goalInfo(t);
  if (e) {
    for (GRATE.push([Date.now(), e.v]); GRATE.length > 40;) GRATE.shift();
    (e.done &&
      !t.doneShown &&
      ((t.doneShown = !0),
      "function" == typeof fanLegend &&
        fanLegend({
          kind: "📌 GOAL REACHED 📌",
          icon: "item" === t.t ? itemIcon(t.id) : '<span class="emo">🏁</span>',
          name: e.name,
          sub: "Pin a new goal from any skill or item.",
        })),
      renderGoal());
  }
}, 3e3),
  (skillHead = ((t) =>
    function (e, a) {
      return t(e, a).replace(
        /(<button class="btn[^"]*"[^>]*data-act="guide"[^>]*>)/,
        `<button class="btn small pin-btn" data-act="goal-skillpick" data-sk="${e}" title="Pin a goal">📌</button>$1`,
      );
    })(skillHead)),
  (openItemModal = ((t) =>
    function (e, a) {
      if ((t(e, a), a)) return;
      const n = $("#modal .item-modal");
      if (!n) return;
      const s = have(e) + (S.costume?.[e] || 0),
        o = s < 1 ? 1 : Math.pow(10, Math.ceil(Math.log10(s + 1)));
      n.insertAdjacentHTML(
        "beforeend",
        `<div class="row-btns"><button class="btn small" data-act="goal-item" data-id="${e}" data-n="${o}">📌 Goal: ${fmt(o)} ${ITEMS[e].name}</button></div>`,
      );
    })(openItemModal)),
  TITLES.push(
    ["exalted", "the Exalted", () => "undefined" != typeof FACTIONS && FACTIONS.some((t) => tierOf(t.id) >= 4)],
    ["codex", "the Bestiarist", () => (S.lifetime.codexSets || 0) >= 3],
    ["trophy", "the Trophy Hunter", () => "function" == typeof trophyBosses && trophyBosses().some((t) => trophyOf(t) >= 2)],
    ["ward", "the Fashionable", () => "function" == typeof wardOwned && wardOwned().length >= 15],
    ["giant", "the Giantslayer", () => (S.lifetime.wb?.kills || 0) >= 1],
    ["treasure", "the Treasure Hunter", () => outfitCount("treasure") >= 4],
    [
      "legend",
      "the Legendary",
      () =>
        Object.keys(S.bank)
          .concat(Object.values(S.equip))
          .some((t) => /__q4$/.test(t || "")),
    ],
    ["elder", "the Beastmaster", () => Object.values(S.lifetime.evo || {}).some((t) => t >= 2)],
    ["contractor", "the Contractor", () => (S.lifetime.conDone || 0) >= 50],
    [
      "wyrm",
      "the Wyrmbane",
      () =>
        Object.keys(S.bank)
          .concat(Object.values(S.equip))
          .some((t) => /_dbward$/.test(t || "")),
    ],
  ),
  (renderTitle = function () {
    const t =
        $("#ptitle") ||
        (() => {
          const t = document.createElement("small");
          return ((t.id = "ptitle"), $("#top .brand")?.appendChild(t), t);
        })(),
      e = (S.lifetime.name || "").trim(),
      a = curTitle(),
      n = e ? `${e}${a ? (/^the /.test(a) ? " " : ", ") + a : ""}` : a;
    t && t.textContent !== n && (t.textContent = n);
  }),
  (viewCharacter = ((t) =>
    function () {
      return t().replace(
        '<div class="panel"><h3>🏷️ Titles</h3>',
        `<div class="panel"><h3>🪪 Your name</h3><div class="name-row"><input id="pname" class="btab-input" maxlength="16" placeholder="Your name" value="${esc(S.lifetime.name || "")}" autocomplete="off"><button class="btn" data-act="name-save">Save</button></div><small class="muted">Shown with your title at the top of the screen and on your run card.</small></div><div class="panel"><h3>🏷️ Titles</h3>`,
      );
    })(viewCharacter)),
  (VIEWS.character = ((t) =>
    function () {
      return rebrand(t());
    })(viewCharacter)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act;
      ("wb2-spend" === a && (t.stopImmediatePropagation(), closeModal(), go("upgrades")),
        "goal-open" === a && (t.stopImmediatePropagation(), goalModal()),
        "goal-clear" === a && (t.stopImmediatePropagation(), (S.lifetime.goal = null), closeModal(), renderGoal()),
        "goal-coins" === a && (t.stopImmediatePropagation(), setGoal({ t: "coins", n: +e.dataset.n }), closeModal()),
        "goal-skillpick" === a && (t.stopImmediatePropagation(), skillGoalModal(e.dataset.sk)),
        "goal-skill" === a && (t.stopImmediatePropagation(), setGoal({ t: "skill", sk: e.dataset.sk, lvl: +e.dataset.l }), closeModal()),
        "goal-item" === a && (t.stopImmediatePropagation(), setGoal({ t: "item", id: e.dataset.id, n: +e.dataset.n }), closeModal()),
        "name-save" === a &&
          (t.stopImmediatePropagation(),
          (S.lifetime.name = ($("#pname")?.value || "").trim().slice(0, 16)),
          renderTitle(),
          toast("🪪 Name saved.")));
    },
    !0,
  ));
//# sourceURL=ext55.js
