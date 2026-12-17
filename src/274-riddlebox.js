const RB_TIERS = Object.keys(CLUE_TIERS).filter((t) => ITEMS["clue_" + t]),
  rbT = (t) => CLUE_TIERS[t]?.name || t;
function rbNames() {
  const td = "function" == typeof tcount ? tcount() : 0,
    plus = td ? ` +${td}` : "";
  for (const t of RB_TIERS) {
    const c = ITEMS["clue_" + t],
      k = ITEMS["casket_" + t],
      s = ITEMS["solver_" + t];
    ((c.name = `Riddle Box (${rbT(t)}${plus})`),
      (c.desc = "A locked puzzle box. Solve its riddles and puzzles to unlock it, or use a Riddle Box Key."),
      k &&
        ((k.name = `Unlocked Riddle Box (${rbT(t)}${plus})`),
        (k.desc = "An unlocked puzzle box. Open it for loot that keeps up with your Transcendence.")),
      s && ((s.name = `Riddle Box Key (${rbT(t)})`), (s.desc = `Unlocks one ${rbT(t)} Riddle Box instantly, no puzzles.`)));
  }
}
try {
  tmNames = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (rbNames(), r);
    })(tmNames);
} catch (e) {}
(rbNames(), setTimeout(rbNames, 0));
for (const id in SOURCES)
  /^(casket|clue|solver)_/.test(id) && (SOURCES[id] = SOURCES[id].map((x) => x.replace(/treasure map/gi, "Riddle Box")));
const RB_SWEEP = [
    [/Treasure maps/g, "Riddle Boxes"],
    [/treasure maps/g, "Riddle Boxes"],
    [/Treasure map/g, "Riddle Box"],
    [/treasure map/g, "Riddle Box"],
    [/Treasure chests/g, "Unlocked Riddle Boxes"],
    [/treasure chests/g, "Unlocked Riddle Boxes"],
    [/Treasure chest/g, "Unlocked Riddle Box"],
    [/treasure chest/g, "Unlocked Riddle Box"],
    [/Map solvers?/g, "Riddle Box Keys"],
    [/Map milestones/g, "Riddle Box milestones"],
    [/Maps in your bank/g, "Riddle Boxes in your bank"],
    [/\b(Easy|Medium|Hard|Elite|Master) map\b/g, "$1 Riddle Box"],
    [/Destroy map/g, "Discard box"],
    [/Read map/g, "Start solving"],
    [/throw the map away so you can read another/g, "discard the box so you can start another"],
    [/Clue scrolls?/g, "Riddle Box"],
    [/Read it to start a treasure hunt\./g, "Start solving it to unlock it."],
    [/Follow its steps for a /g, "Solve it for an "],
    [/A treasure map\. Follow it for loot/g, "A locked puzzle box. Solve it for loot"],
    [/treasure hunt/g, "Riddle Box"],
    [/You find another map!/g, "Another lock clicks open!"],
    [/Maps drop from monsters \(higher level = harder maps\)/g, "Riddle Boxes drop from monsters (higher level = harder boxes)"],
    [/📜 Riddle Box/g, "🧩 Riddle Box"],
    [/📜 Riddle Boxes/g, "🧩 Riddle Boxes"],
    [/A Riddle Box\. Follow it for loot/g, "A locked puzzle box. Solve it for loot"],
    [/Riddle Box \((easy|medium|hard|elite|master)\)/g, (m, t) => `Riddle Box (${t[0].toUpperCase()}${t.slice(1)})`],
    [/clue scrolls?/g, "Riddle Box"],
  ],
  rbSweep = (h) => ("string" == typeof h ? RB_SWEEP.reduce((s, [r, x]) => s.replace(r, x), h) : h);
((rebrand = ((o) =>
  function () {
    return rbSweep(o.apply(this, arguments));
  })(rebrand)),
  (toast = ((o) =>
    function (m, ...a) {
      return o.call(this, rbSweep(m), ...a);
    })(toast)),
  (solveMaps = function (t, n = 1) {
    const q = Math.min(n, have("solver_" + t), have("clue_" + t));
    return q <= 0
      ? 0
      : (remove("solver_" + t, q),
        remove("clue_" + t, q),
        add("casket_" + t, q),
        logItem("casket_" + t, q),
        (S.clues.done[t] = (S.clues.done[t] || 0) + q),
        (S.lifetime.solved = (S.lifetime.solved || 0) + q),
        toast(`🗝️ Unlocked ${fmt(q)} ${rbT(t)} Riddle Box${q > 1 ? "es" : ""}. Open ${q > 1 ? "them" : "it"} from your bank.`, "rare", 4e3),
        q);
  }));
const rbKeyRow = (t) => {
  const a = Math.min(have("solver_" + t), have("clue_" + t));
  return `<div class="panel small solver-row">🗝️ <b>Riddle Box Keys</b>: ${fmt(have("solver_" + t))} key${1 === have("solver_" + t) ? "" : "s"} · ${fmt(have("clue_" + t))} box${1 === have("clue_" + t) ? "" : "es"}${a ? `<div class="row-btns"><button class="btn" data-act="solve" data-id="${t}" data-q="1">Unlock 1</button>${a > 1 ? `<button class="btn" data-act="solve" data-id="${t}" data-q="${a}">Unlock all ${fmt(a)}</button>` : ""}</div>` : `<br><small class="muted">You need a ${rbT(t)} Riddle Box and a ${rbT(t)} key.</small>`}</div>`;
};
openItemModal = ((o) =>
  function (id) {
    const r = o.apply(this, arguments);
    try {
      const it = ITEMS[id],
        t = it?.solves || (it?.clue && RB_TIERS.includes(it.clue) ? it.clue : null),
        box = document.querySelector("#modal .item-modal");
      (box && (it?.clue || it?.casketTier || it?.solves) && (box.innerHTML = rbSweep(box.innerHTML)),
        t && box && !box.querySelector(".solver-row") && ITEMS["solver_" + t] && box.insertAdjacentHTML("beforeend", rbKeyRow(t)));
    } catch (e) {}
    return r;
  })(openItemModal);
const rbPool = () => Object.keys(ITEM_ART).filter((id) => ITEMS[id] && !ITEMS[id].retired && !ITEMS[id].hidden),
  rbPick = (arr, n) => {
    const a = [...arr],
      o = [];
    for (; o.length < n && a.length;) o.push(a.splice(randInt(0, a.length - 1), 1)[0]);
    return o;
  };
function rbSpot(tier) {
  const D = { easy: 3, medium: 3, hard: 4, elite: 4, master: 5 }[tier] || 3,
    pool = rbPool(),
    L = rbPick(pool, 12),
    R = [...L],
    diff = rbPick([...Array(12).keys()], D),
    spare = pool.filter((x) => !L.includes(x));
  for (const i of diff) R[i] = spare.splice(randInt(0, spare.length - 1), 1)[0];
  return { type: "spot", L: L, R: R, diff: diff, found: [] };
}
function rbFind(tier) {
  const pool = rbPool(),
    N = { easy: 24, medium: 32, hard: 40, elite: 48, master: 56 }[tier] || 30,
    [target, ...dis] = rbPick(pool, 9),
    pos = [];
  for (let i = 0; i < N; i++)
    pos.push([i ? dis[i % dis.length] : target, randInt(3, 91), randInt(4, 86), randInt(-35, 35), (80 + randInt(0, 50)) / 100]);
  return (pos.sort(() => rnd() - 0.5), { type: "find", target: target, pos: pos });
}
((makeClueStep = ((o) =>
  function (tier, i) {
    return i > 0 && rnd() < 0.35 && rbPool().length > 30 ? (rnd() < 0.5 ? rbSpot(tier) : rbFind(tier)) : o.apply(this, arguments);
  })(makeClueStep)),
  (clueStepText = ((o) =>
    function (s) {
      return "spot" === s?.type
        ? `Spot the difference: ${s.diff.length - s.found.length} of ${s.diff.length} still hidden on the right-hand panel.`
        : "find" === s?.type
          ? `Find the <b>${ITEMS[s.target]?.name}</b> hidden in the pile.`
          : o.apply(this, arguments);
    })(clueStepText)));
const rbIc = (id) => `<span class="rb-ic">${itemIcon(id)}</span>`;
function rbStepHTML(s) {
  if ("spot" === s.type) {
    const grid = (A, side) =>
      `<div class="rb-grid">${A.map((id, i) => {
        const f = s.found.includes(i);
        return "R" === side
          ? `<button class="rb-cell ${f ? "rb-ok" : ""}" data-act="rb-spot" data-i="${i}">${rbIc(id)}</button>`
          : `<div class="rb-cell ${f ? "rb-ok" : ""}">${rbIc(id)}</div>`;
      }).join("")}</div>`;
    return `<div class="rb-spot">${grid(s.L, "L")}${grid(s.R, "R")}</div><p class="muted small">Tap what's different on the right.</p>`;
  }
  return `<div class="rb-find-t">It looks like this: ${rbIc(s.target)}</div><div class="rb-find">${s.pos.map(([id, x, y, r, k], i) => `<button class="rb-pc" style="left:${x}%;top:${y}%;transform:rotate(${r}deg) scale(${k})" data-act="rb-find" data-id="${id}">${rbIc(id)}</button>`).join("")}</div>`;
}
((VIEWS.clue = ((o) =>
  function () {
    const A = S.clues?.active,
      s = A?.steps?.[A.idx];
    if (!s || ("spot" !== s.type && "find" !== s.type)) return o.apply(this, arguments);
    let h;
    A.steps[A.idx] = { type: "riddle", q: "@@RB@@", opts: [] };
    try {
      h = o.apply(this, arguments);
    } finally {
      A.steps[A.idx] = s;
    }
    return h.replace("“@@RB@@”", clueStepText(s)).replace('<div class="riddle"></div>', rbStepHTML(s));
  })(VIEWS.clue)),
  (VIEWS.clue = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      for (const t of RB_TIERS) {
        const k = Math.min(have("solver_" + t), have("clue_" + t));
        k &&
          (h = h.replace(
            new RegExp(`(<button class="btn[^"]*" data-act="clueread" data-id="${t}">[^<]*</button>)`),
            `$1<button class="btn" data-act="solve" data-id="${t}" data-q="${k}">🗝️ Unlock ${fmt(k)}</button>`,
          ));
      }
      return h.replace(/(data-act="clueread" data-id="[a-z]+">)Read</g, "$1Solve<");
    })(VIEWS.clue)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="rb-spot"],[data-act="rb-find"],.rb-find');
      if (!b) return;
      e.stopImmediatePropagation();
      const A = S.clues?.active,
        s = A?.steps?.[A.idx];
      if (s) {
        if ("spot" === s.type) {
          const i = +b.dataset.i;
          s.diff.includes(i) && !s.found.includes(i)
            ? (s.found.push(i), SFX.play?.("clue"), s.found.length >= s.diff.length && clueAdvance())
            : s.found.includes(i) || toast("That one matches. Keep looking.", "warn", 1500);
        } else if ("find" === s.type) {
          let hit = b.dataset.id === s.target;
          if (!hit)
            for (const t of document.querySelectorAll(`.rb-pc[data-id="${s.target}"]`)) {
              const r = t.getBoundingClientRect(),
                cx = r.left + r.width / 2,
                cy = r.top + r.height / 2;
              Math.hypot(e.clientX - cx, e.clientY - cy) <= Math.max(40, 0.7 * r.width) && (hit = !0);
            }
          if (hit) clueAdvance();
          else {
            if (!b.dataset.id) return;
            toast(`That's a ${ITEMS[b.dataset.id]?.name}. Keep looking.`, "warn", 1500);
          }
        }
        ((UI.force = !0), render(), save());
      }
    },
    !0,
  ),
  (viewSig = ((o) =>
    function () {
      const A = S.clues?.active,
        s = A?.steps?.[A.idx];
      return (
        o.apply(this, arguments) +
        ("clue" === UI.view && "spot" === s?.type ? "|rb" + s.found.length : "") +
        ("clue" === UI.view ? "|k" + RB_TIERS.map((t) => have("solver_" + t)).join(",") : "")
      );
    })(viewSig)));
{
  const st = document.createElement("style");
  ((st.textContent =
    ".clue-card .clue-tier,.clue-card .clue-text{color:#f3e6c8}\n.rb-spot{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0}\n.rb-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;background:rgba(0,0,0,.25);border:2px solid var(--ct,#b8862a);border-radius:10px;padding:6px}\n.rb-cell{aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:2px}\n.rb-cell.rb-ok{outline:3px solid #6fdc6f;background:rgba(111,220,111,.15)}\n.rb-ic{display:inline-flex;width:100%;max-width:44px;aspect-ratio:1}.rb-ic>*{width:100%;height:100%}\n.rb-find-t{color:#f3e6c8;display:flex;align-items:center;gap:8px;justify-content:center;margin:6px 0}.rb-find-t .rb-ic{width:40px}\n.rb-find{position:relative;height:min(60vh,420px);background:radial-gradient(circle at 30% 30%,#4a3a22,#21180d);border:2px solid var(--ct,#b8862a);border-radius:12px;overflow:hidden}\n.rb-pc{position:absolute;width:52px;height:52px;padding:0;border:0;background:none;cursor:pointer}.rb-pc .rb-ic{max-width:52px}"),
    document.head.appendChild(st));
}
for (const t of RB_TIERS)
  for (const k of ["clue", "casket", "solver"])
    if (ITEMS[`${k}_${t}`]) {
      ITEM_ART[`${k}_${t}`] = { v: 1 };
      try {
        delete _iconCache[`${k}_${t}`];
      } catch (e) {}
    }
//# sourceURL=riddlebox.js
