"use strict";
// v14.65 · new Riddle Box steps, built from the game's own items and recipes
// - Line them up: tap items from lowest level to highest (bars, logs, fish, ores you can make).
// - Pairs: a face-down memory grid of item cards.
// - What does it make?: a recipe's ingredients are shown, pick the result.
// - Odd one out: all but one belong together (all fish, all logs…), tap the one that doesn't.
const RBP_N = {
  sort: { easy: 3, medium: 4, hard: 5, elite: 6 },
  pairs: { easy: 4, medium: 5, hard: 6, elite: 8 },
  odd: { easy: 4, medium: 4, hard: 6, elite: 6 },
};
const rbpShuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const rbpOut = (a) => Object.keys(a.out || {}).find((k) => ITEMS[k] && ITEM_ART[k]);
const rbpLadder = () => {
  const st = rbpShuffle(["furnace", "forest", "fish", "mine"].filter((s) => STATIONS[s]))[0],
    seen = new Set();
  return rbxActs(st, (a) => !a.star)
    .map((a) => [rbpOut(a), a._L ?? a.lvl])
    .filter(([id, l]) => id && !seen.has(l) && !seen.has(id) && (seen.add(l), seen.add(id), !0));
};
function rbpSort(t) {
  const L = rbpLadder(),
    n = Math.min(RBP_N.sort[t], L.length);
  if (n < 3) return null;
  const pick = rbpShuffle(L.map((_, i) => i))
    .slice(0, n)
    .sort((a, b) => a - b)
    .map((i) => L[i][0]);
  return { type: "sort", order: pick, show: rbpShuffle(pick), got: 0 };
}
function rbpPairs(t) {
  const pool = rbpShuffle(Object.keys(ITEM_ART).filter((id) => ITEMS[id] && !ITEMS[id].retired && !ITEMS[id].hidden && !ITEM_ART[id].as)),
    ids = pool.slice(0, RBP_N.pairs[t]);
  if (ids.length < 3) return null;
  return { type: "pairs", cards: rbpShuffle([...ids, ...ids]), found: [], open: [] };
}
function rbpRecipe(t) {
  const sts = rbpShuffle(Object.keys(STATION_ACTIONS).filter((s) => STATIONS[s]?.skill && !["thieve", "fire", "altar", "harbour", "rooftop_course"].includes(s)));
  for (const st of sts) {
    const A = rbxActs(st, (a) => a.inp && Object.keys(a.inp).length >= 1 && Object.keys(a.inp).every((k) => ITEMS[k]) && rbpOut(a));
    if (A.length < 4) continue;
    const a = rbxPick(A, t),
      ans = rbpOut(a),
      wrong = rbpShuffle(A.map(rbpOut).filter((x) => x && x !== ans && !Object.keys(a.inp).includes(x)));
    if (wrong.length < 3) continue;
    const opts = rbpShuffle([ans, ...[...new Set(wrong)].slice(0, 3)]);
    return { type: "recipe", inp: a.inp, opts: opts, ans: opts.indexOf(ans) };
  }
  return null;
}
const RBP_CAT = { fish: "fish", log: "logs", ore: "ores", bar: "bars", gem: "gems", farm: "herbs and produce", food: "food", ammo: "ammo" };
function rbpOdd(t) {
  const n = RBP_N.odd[t],
    by = {};
  // only things the player can make or gather right now, so the answer is always fair
  const ids = new Set();
  for (const st of Object.keys(STATION_ACTIONS)) if (STATIONS[st]?.skill) for (const a of rbxActs(st)) for (const k of Object.keys(a.out || {})) ids.add(k);
  for (const id of ids) {
    const it = ITEMS[id];
    if (!it || it.retired || it.hidden || !RBP_CAT[it.cat] || !ITEM_ART[id] || (it.cat === "ore" && !/_ore$/.test(id))) continue;
    (by[it.cat] ||= []).push(id);
  }
  const cats = rbpShuffle(Object.keys(by).filter((c) => by[c].length >= n));
  if (cats.length < 2) return null;
  const [c, o] = cats,
    same = rbpShuffle(by[c]).slice(0, n - 1),
    odd = rbpShuffle(by[o])[0],
    show = rbpShuffle([...same, odd]);
  return { type: "odd", show: show, ans: show.indexOf(odd), cat: c };
}
makeClueStep = ((o) =>
  function (t, i) {
    try {
      if (i > 0 && RBX_TIERS.includes(t) && Math.random() < 0.45) {
        const f = rbpShuffle([rbpSort, rbpPairs, rbpRecipe, rbpOdd]);
        for (const g of f) {
          const s = g(t);
          if (s) return s;
        }
      }
    } catch (e) {}
    return o.apply(this, arguments);
  })(makeClueStep);
clueStepText = ((o) =>
  function (s) {
    switch (s?.type) {
      case "sort":
        return `Line them up: tap them from the <b>lowest level to the highest</b>. (${s.got}/${s.order.length})`;
      case "pairs":
        return `Pairs: find every matching pair. (${s.found.length / 2}/${s.cards.length / 2})`;
      case "recipe":
        return "What do these make?";
      case "odd":
        return "Odd one out: all but one belong together. Tap the one that doesn't.";
    }
    return o.apply(this, arguments);
  })(clueStepText);
const rbpIc = (id) => `<span class="rb-ic">${itemIcon(id)}</span>`;
function rbpHTML(s) {
  if ("sort" === s.type)
    return `<div class="rbp-row">${s.show
      .map((id) => {
        const k = s.order.indexOf(id),
          done = k < s.got;
        return `<button class="rbp-c ${done ? "ok" : ""}" data-act="rbp-sort" data-id="${id}">${rbpIc(id)}${done ? `<i>${k + 1}</i>` : ""}<small>${esc(ITEMS[id].name)}</small></button>`;
      })
      .join("")}</div>`;
  if ("pairs" === s.type)
    return `<div class="rbp-pairs n${s.cards.length}">${s.cards
      .map((id, i) => {
        const up = s.found.includes(i) || s.open.includes(i);
        return `<button class="rbp-card ${up ? "up" : ""} ${s.found.includes(i) ? "ok" : ""}" data-act="rbp-pair" data-i="${i}">${up ? rbpIc(id) : '<span class="rbp-back">?</span>'}</button>`;
      })
      .join("")}</div>`;
  if ("recipe" === s.type)
    return `<div class="rbp-inp">${Object.entries(s.inp)
      .map(([id, q]) => `<span class="rbp-in">${rbpIc(id)}<b>${fmt(q)}×</b><small>${esc(ITEMS[id].name)}</small></span>`)
      .join('<span class="rbp-plus">+</span>')}<span class="rbp-plus">=</span><span class="rbp-in q">?</span></div><div class="rbp-row">${s.opts
      .map((id, i) => `<button class="rbp-c" data-act="rbp-pick" data-i="${i}">${rbpIc(id)}<small>${esc(ITEMS[id].name)}</small></button>`)
      .join("")}</div>`;
  if ("odd" === s.type)
    return `<div class="rbp-row">${s.show.map((id, i) => `<button class="rbp-c" data-act="rbp-pick" data-i="${i}">${rbpIc(id)}<small>${esc(ITEMS[id].name)}</small></button>`).join("")}</div>`;
  return "";
}
VIEWS.clue = ((o) =>
  function () {
    const A = S.clues?.active,
      s = A?.steps?.[A.idx];
    if (!s || !["sort", "pairs", "recipe", "odd"].includes(s.type)) return o.apply(this, arguments);
    let h;
    A.steps[A.idx] = { type: "riddle", q: "@@RBP@@", opts: [] };
    try {
      h = o.apply(this, arguments);
    } finally {
      A.steps[A.idx] = s;
    }
    return h.replace(/[“"]@@RBP@@[”"]/, clueStepText(s)).replace('<div class="riddle"></div>', rbpHTML(s));
  })(VIEWS.clue);
viewSig = ((o) =>
  function () {
    const A = S.clues?.active,
      s = A?.steps?.[A.idx];
    return o() + ("clue" === UI.view && s && /^(sort|pairs)$/.test(s.type) ? `|p${s.got ?? ""}${(s.found || []).length}${(s.open || []).join("")}` : "");
  })(viewSig);
let RBP_LOCK = 0;
window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="rbp-sort"],[data-act="rbp-pair"],[data-act="rbp-pick"]');
    if (!b) return;
    e.stopImmediatePropagation();
    const A = S.clues?.active,
      s = A?.steps?.[A.idx];
    if (!s) return;
    const act = b.dataset.act,
      redraw = () => ((UI.force = !0), render());
    if ("rbp-sort" === act && "sort" === s.type) {
      const id = b.dataset.id,
        k = s.order.indexOf(id);
      if (k < s.got) return;
      if (k === s.got) {
        s.got++;
        SFX.play?.("click");
        if (s.got >= s.order.length) return (clueAdvance(), redraw(), save());
      } else ((s.got = 0), toast("Not that one yet. The line resets: start again from the lowest.", "warn", 2200));
      return redraw();
    }
    if ("rbp-pair" === act && "pairs" === s.type) {
      if (RBP_LOCK) return;
      const i = +b.dataset.i;
      if (s.found.includes(i) || s.open.includes(i)) return;
      s.open.push(i);
      if (s.open.length === 2) {
        const [x, y] = s.open;
        if (s.cards[x] === s.cards[y]) {
          s.found.push(x, y);
          s.open = [];
          SFX.play?.("clue");
          if (s.found.length >= s.cards.length) return (clueAdvance(), redraw(), save());
        } else {
          RBP_LOCK = 1;
          setTimeout(() => {
            s.open = [];
            RBP_LOCK = 0;
            redraw();
          }, 750);
        }
      }
      return redraw();
    }
    if ("rbp-pick" === act && ("recipe" === s.type || "odd" === s.type)) {
      if (+b.dataset.i === s.ans) return (clueAdvance(), redraw(), save());
      if ("odd" === s.type) toast(`Not that one. Three of these are ${RBP_CAT[s.cat]}.`, "warn", 2500);
      else toast("Not quite. Look at what goes in.", "warn", 2000);
    }
  },
  !0,
);
{
  const st = document.createElement("style");
  st.textContent = `.rbp-row{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0}
.rbp-c{position:relative;font:inherit;color:inherit;width:84px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;border-radius:10px;background:rgba(0,0,0,.28);border:1px solid rgba(255,220,150,.2);cursor:pointer}
.rbp-c .ico{width:40px;height:40px}.rbp-c small{font-size:.62rem;line-height:1.15;color:var(--muted);text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rbp-c.ok{border-color:#3ee07a;background:rgba(62,224,122,.12)}.rbp-c i{position:absolute;top:2px;left:5px;font-style:normal;font-weight:700;color:#3ee07a;font-size:.8rem}
.rbp-pairs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}
.rbp-card{font:inherit;aspect-ratio:1;border-radius:10px;border:1px solid rgba(255,220,150,.25);background:linear-gradient(160deg,#3a2c1c,#1e160d);display:flex;align-items:center;justify-content:center;cursor:pointer}
.rbp-card .ico{width:70%;height:70%}.rbp-card.up{background:rgba(0,0,0,.3)}.rbp-card.ok{border-color:#3ee07a;opacity:.7}
.rbp-back{font:700 1.3rem Georgia,serif;color:#c9a46a}
.rbp-inp{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;margin:6px 0}
.rbp-in{display:flex;flex-direction:column;align-items:center;width:70px}.rbp-in .ico{width:36px;height:36px}.rbp-in b{font-size:.75rem;color:var(--yellow)}.rbp-in small{font-size:.6rem;color:var(--muted);text-align:center}
.rbp-in.q{font:700 1.6rem Georgia,serif;color:#c9a46a;justify-content:center;height:52px}.rbp-plus{font-weight:700;color:var(--muted)}`;
  document.head.appendChild(st);
}
//# sourceURL=puzzles.js
