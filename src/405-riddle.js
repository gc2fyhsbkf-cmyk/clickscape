"use strict";
// v14.65 · Riddle Boxes rework
// - Every source drops one plain Riddle Box. You pick the difficulty when you start it; harder difficulties open by
//   earned total level (current levels + each skill's cap for every star it has, so ascending never lowers it).
// - Steps come from your own skills: a difficulty picks from the lower or upper part of what you have unlocked in
//   that skill, stars included, so star tasks only come from skills you have starred.
// - Loot follows you: the metal tier is the best bar you can smelt (Easy one below, Elite one above), common loot is
//   fish, logs, ore, bars and herb seeds from what you can gather yourself, fewer rolls, at most 1 Chance Card,
//   no Riddle Boxes inside Riddle Boxes, and the cut unique table (paid out as coins) is gone.
const RBX_TIERS = ["easy", "medium", "hard", "elite"],
  RBX_GATE = { easy: 0, medium: 300, hard: 1200, elite: 2200 },
  RBX_LAMP = { hard: 0.15, elite: 0.25 },
  RBX_PCT = { easy: [0, 0.6], medium: [0.3, 0.8], hard: [0.55, 1], elite: [0.75, 1] },
  RBX_QTY = { easy: [3, 8], medium: [5, 12], hard: [8, 18], elite: [10, 25] },
  RBX_ROLLS = { easy: [1, 1], medium: [1, 2], hard: [2, 2], elite: [2, 3] }; // +1 more roll comes from the base game
item("riddle_box", "Riddle Box", 1, {
  cat: "misc",
  kind: "scroll",
  untradeable: !0,
  rbx: 1,
  desc: "A locked puzzle box. Choose how hard to make it when you start: harder boxes need a higher total level and give better loot.",
});
ITEMS.riddle_box.blurb = ITEMS.riddle_box.desc;
ITEM_ART.riddle_box = { v: 1, as: "clue_medium" };
const rbxEarned = () => SKILL_ORDER.reduce((t, s) => t + (LV[s] || 1) + rankOf(s) * (MAX_LVL[s] || 99), 0),
  rbxOpen = (t) => rbxEarned() >= RBX_GATE[t];
// all box sources give the plain box
let RBX_RAW = 0;
add = ((o) =>
  function (id, n) {
    if (!RBX_RAW && /^clue_(easy|medium|hard|elite)$/.test(id)) return o.call(this, "riddle_box", ...[].slice.call(arguments, 1));
    return o.apply(this, arguments);
  })(add);
function rbxDrops() {
  for (const m of MONSTERS) {
    if (!m) continue;
    for (const k of ["drops", "_mtDrops", "d0"]) {
      const L = m[k];
      if (!Array.isArray(L)) continue;
      let keep = null;
      for (let i = L.length - 1; i >= 0; i--) {
        const d = L[i];
        if (!Array.isArray(d) || !/^clue_(easy|medium|hard|elite)$/.test(d[0])) continue;
        if (keep) ((keep[1] = Math.min(1, keep[1] + d[1])), L.splice(i, 1));
        else ((d[0] = "riddle_box"), (keep = d));
      }
    }
  }
}
try {
  rbxDrops();
  ltAll = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        rbxDrops();
      } catch (e) {}
      return r;
    })(ltAll);
  const src = new Set();
  for (const t of RBX_TIERS) for (const s of SOURCES["clue_" + t] || []) src.add(String(s).replace(/ ?\((easy|medium|hard|elite)\)/i, ""));
  SOURCES.riddle_box = [...src];
  // the unique tables were cut in v14.55 (they paid out as coins, up to 1M each); the super-rare table replaces them later
  for (const t of RBX_TIERS) CLUE_UNIQUES[t] && (CLUE_UNIQUES[t] = CLUE_UNIQUES[t].filter((i) => !CUT_ITEMS.has(i)));
  for (const t of RBX_TIERS) CLUE_TIERS[t] && (CLUE_TIERS[t].rolls = RBX_ROLLS[t]);
  for (const t of RBX_TIERS) ((TM_GEAR[t] *= 0.5), (TM_TOOL[t] *= 0.5));
} catch (e) {
  console.warn("rbx setup", e);
}
for (const ms of [700, 2500, 9000])
  setTimeout(() => {
    try {
      rbxDrops();
    } catch (e) {}
  }, ms);
function rbxMigrate() {
  if (!S || S.rbx65) return;
  S.rbx65 = 1;
  let n = 0;
  for (const t of RBX_TIERS) {
    const k = "clue_" + t,
      q = S.bank?.[k] || 0;
    q && ((n += q), delete S.bank[k]);
  }
  n && (S.bank.riddle_box = (S.bank.riddle_box || 0) + n);
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      rbxMigrate();
    } catch (e) {}
    return r;
  })(load);
setTimeout(() => {
  try {
    rbxMigrate();
  } catch (e) {}
}, 0);
// your tier: the best bar you can smelt
function rbxTier() {
  let t = 1;
  for (const [i, m] of Object.entries(T2METAL)) {
    const a = ACTIONS["s_" + m];
    a && !a._lock && !a.retired && (a.lvl || 1) <= (LV.smithing || 1) && (t = Math.max(t, +i));
  }
  return t;
}
const rbxPick = (L, t) => {
  if (!L.length) return null;
  const [lo, hi] = RBX_PCT[t],
    a = Math.floor(lo * (L.length - 1)),
    b = Math.max(a, Math.ceil(hi * (L.length - 1)));
  return L[randInt(a, b)];
};
// unlocked, input-free actions at a station, sorted by level
const rbxActs = (st, f) =>
  (STATION_ACTIONS[st] || [])
    .filter((a) => a && !a.retired && !a._lock && !a.star && !a.hx && (a.lvl || 1) <= (LV[STATIONS[st].skill] || 1) && (!f || f(a)))
    .sort((a, b) => (a._L ?? a.lvl) - (b._L ?? b.lvl));
function rbxCommon(t) {
  const [lo, hi] = RBX_QTY[t],
    T = [],
    outOf = (a) => Object.keys(a.out || {}).find((k) => ITEMS[k] && !ITEMS[k].untradeable),
    put = (st, f) => {
      const a = rbxPick(rbxActs(st, (x) => !x.inp && (!f || f(x))), t),
        id = a && outOf(a);
      id && T.push([id, lo, hi]);
    };
  put("fish");
  put("forest");
  put("mine", (a) => /_ore$/.test(outOf(a) || ""));
  const bar = rbxPick(rbxActs("furnace", (a) => /_bar$/.test(Object.keys(a.out || {})[0] || "")), t),
    bid = bar && Object.keys(bar.out)[0];
  bid && T.push([bid, Math.ceil(lo / 2), Math.ceil(hi / 2)]);
  const herbs = [1, 2, 3, 4, 5, 6, 7].filter((k) => {
      const a = ACTIONS[`fa_mherb_${k}`];
      return a && !a._lock && (a.lvl || 1) <= (LV.farming || 1) && ITEMS[`mherb_seed_${k}`];
    }),
    hk = rbxPick(herbs, t);
  hk && T.push([`mherb_seed_${hk}`, 1, Math.max(2, Math.ceil(hi / 6))]);
  const cn = (CLUE_COMMON[t] || []).find((x) => "coins" === x[0]);
  cn && T.push(cn);
  return T;
}
rollCasket = ((o) =>
  function (t) {
    if (!RBX_TIERS.includes(t)) return o.apply(this, arguments);
    const td = typeof tcount === "function" ? tcount() : 0,
      pt = rbxTier(),
      want = Math.max(1, { easy: pt - 1, medium: pt, hard: pt + (Math.random() < 0.25 ? 1 : 0), elite: pt + 1 }[t]),
      base0 = TM_BASE[t],
      com0 = CLUE_COMMON[t],
      add0 = add;
    let lamps = 0;
    TM_BASE[t] = want; // tmTier adds 1.5 per Transcendence on top
    CLUE_COMMON[t] = rbxCommon(t);
    add = function (id, n) {
      if (/^(clue_|casket|solver_|riddle_|mystery_box)/.test(id)) return;
      if ("xp_lamp" === id) {
        if (lamps >= 1) return;
        ((n = 1), lamps++);
        return add0.call(this, id, 1);
      }
      return add0.apply(this, arguments);
    };
    try {
      const r = o.apply(this, arguments);
      Math.random() < (RBX_LAMP[t] || 0) && !lamps && ITEMS.xp_lamp && (add0("xp_lamp", 1), logItem("xp_lamp", 1));
      return r;
    } finally {
      add = add0;
      TM_BASE[t] = base0;
      CLUE_COMMON[t] = com0;
    }
  })(rollCasket);
// steps from your own skills
makeClueStep = ((o) =>
  function (t, i) {
    const r = o.apply(this, arguments);
    try {
      if (!RBX_TIERS.includes(t) || !r) return r;
      if ("skill" === r.type) {
        const sts = ["mine", "forest", "fish", "hunt", "field"].filter((st) => STATIONS[st]),
          L = sts.flatMap((st) => {
            const A = rbxActs(st, (a) => !a.inp && (st !== "field" || /^fa_/.test(a.id)));
            const [lo, hi] = RBX_PCT[t],
              a = Math.floor(lo * Math.max(0, A.length - 1)),
              b = Math.max(a, Math.ceil(hi * Math.max(0, A.length - 1)));
            return A.slice(a, b + 1);
          }),
          a = L[randInt(0, L.length - 1)];
        a && ((r.act = a.id), (r.prog = 0));
      } else if ("give" === r.type) {
        const sts = Object.keys(STATION_ACTIONS).filter((st) => STATIONS[st]?.skill && !["thieve", "rooftop_course", "altar", "harbour", "fire"].includes(st)),
          L = sts.flatMap((st) => {
            const A = rbxActs(st, (a) => {
              const k = Object.keys(a.out || {})[0];
              return k && ITEMS[k] && !ITEMS[k].untradeable && !ITEMS[k].slot;
            });
            const [lo, hi] = RBX_PCT[t],
              a = Math.floor(lo * Math.max(0, A.length - 1)),
              b = Math.max(a, Math.ceil(hi * Math.max(0, A.length - 1)));
            return A.slice(a, b + 1).map((x) => Object.keys(x.out)[0]);
          }),
          id = L[randInt(0, L.length - 1)];
        id && (r.id = id);
      } else if ("kill" === r.type) {
        const cb = combatLevel(),
          [lo, hi] = RBX_PCT[t],
          m0 = MONSTER_BY_ID[r.mon],
          boss = !!m0?.boss,
          M2 = MONSTERS.filter(
            (e) => e && !!e.boss === boss && !e.raid && !e.crypt && !e.season && !e.transReq && regionOf(e) && "echo" !== regionOf(e) && !canFight(e) && e.lvl <= Math.max(5, cb * (0.4 + hi)) && e.lvl >= cb * lo * 0.5,
          );
        if (M2.length && (!m0 || m0.lvl > cb * (0.4 + hi))) ((r.mon = M2[randInt(0, M2.length - 1)].id), (r.prog = 0));
      }
    } catch (e) {}
    return r;
  })(makeClueStep);
// starting a box
function rbxStart(t, how) {
  if (!rbxOpen(t)) return toast(`🔒 ${CLUE_TIERS[t].name} needs an earned total level of ${fmt(RBX_GATE[t])} (you have ${fmt(rbxEarned())}).`, "warn", 3500);
  if (!have("riddle_box")) return toast("You have no Riddle Boxes.", "warn");
  if (how === "key") {
    const k = have("solver_" + t) ? "solver_" + t : have("riddle_key") ? "riddle_key" : null;
    if (!k) return;
    remove("riddle_box", 1);
    remove(k, 1);
    RBX_RAW = 1;
    try {
      add("casket_" + t, 1);
    } finally {
      RBX_RAW = 0;
    }
    try {
      openItem("casket_" + t, 1);
    } catch (e) {}
    UI.force = !0;
    return render();
  }
  if (S.clues.active) return toast("Finish the Riddle Box you're solving first.", "warn");
  remove("riddle_box", 1);
  S.bank["clue_" + t] = (S.bank["clue_" + t] || 0) + 1;
  readClue(t);
}
function rbxPanel() {
  const n = have("riddle_box"),
    E = rbxEarned(),
    keyN = (t) => have("solver_" + t) + have("riddle_key");
  return `<div class="panel rbx"><h3>🧩 Riddle Boxes <small class="muted">${fmt(n)} in your bank</small></h3><p class="muted small">Pick how hard to make it. Harder boxes ask more of your skills and give better loot. Earned total level: <b>${fmt(E)}</b> (ascending a skill never lowers it).</p><div class="rbx-grid">${RBX_TIERS.map((t) => {
    const ok = rbxOpen(t),
      T = CLUE_TIERS[t];
    return `<div class="rbx-t ${ok ? "" : "lock"}" style="--ct:${T.tint}"><b>${T.name}</b><small>${ok ? `${T.steps} steps` : `🔒 total ${fmt(RBX_GATE[t])}`}</small>${ok && n ? `<button class="btn small" data-act="rbx-go" data-id="${t}">Solve</button>${keyN(t) ? `<button class="btn small" data-act="rbx-key" data-id="${t}">🗝️ Key</button>` : ""}` : ""}</div>`;
  }).join("")}</div>${n ? "" : '<small class="muted">Riddle Boxes drop from monsters, skilling and daily chests.</small>'}</div>`;
}
VIEWS.clue = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      if (S.clues?.active || /class="panel rbx"/.test(h)) return h;
      const m = /<div class="panel"><p>No [^<]*in progress\.<\/p>[\s\S]*?<\/p><\/div>/.exec(h);
      if (m) return h.replace(m[0], rbxPanel());
      const i = h.indexOf('<div class="panel');
      return i < 0 ? h + rbxPanel() : h.slice(0, i) + rbxPanel() + h.slice(i);
    } catch (e) {
      return h;
    }
  })(VIEWS.clue);
ipExtraUses = ((o) =>
  function (id) {
    const R = o.apply(this, arguments);
    "riddle_box" === id && R.unshift(ipRow("🧩", "Solve it: pick a difficulty", "Easy and Medium to start; Hard and Elite open with total level", 'data-nav="clue"'));
    return R;
  })(ipExtraUses);
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="rbx-go"],[data-act="rbx-key"]');
    if (!b) return;
    e.stopImmediatePropagation();
    try {
      closeModal();
    } catch (x) {}
    rbxStart(b.dataset.id, "rbx-key" === b.dataset.act ? "key" : "solve");
  },
  !0,
);
viewSig = ((o) =>
  function () {
    return o() + ("clue" === UI.view ? "|rbx" + have("riddle_box") : "");
  })(viewSig);
{
  const s = document.createElement("style");
  s.textContent = `.rbx-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
.rbx-t{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px;border-radius:10px;background:rgba(0,0,0,.25);border:1px solid var(--ct);text-align:center}
.rbx-t b{color:var(--ct);font-size:.85rem}.rbx-t small{font-size:.66rem;color:var(--muted)}.rbx-t.lock{opacity:.55;border-color:rgba(255,255,255,.12)}
.rbx-t .btn{width:100%;padding:4px 2px;font-size:.74rem}`;
  document.head.appendChild(s);
}
//# sourceURL=riddle.js
