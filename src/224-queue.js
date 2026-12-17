"use strict";
const AQ_COST = [5e4, 5e5, 5e6, 5e7],
  AQ = () => (S.aq ||= { lvl: 0, jobs: [] }),
  aqSlots = () => (AQ().lvl ? AQ().lvl + 1 : 0),
  aqAmounts = [100, 500, 1e3, 5e3];
function aqName(j) {
  const a = ACTIONS[j.id];
  return a ? a.name : j.id;
}
function aqApply(quiet) {
  const q = AQ(),
    j = q.jobs[0];
  if (!j) return;
  const a = ACTIONS[j.id];
  if (!a || a.retired) return (q.jobs.shift(), aqApply(quiet));
  if (S.target[a.st] !== a.id) {
    ((S.target[a.st] = a.id), (S.prog[a.st] = 0));
    try {
      recalc();
    } catch (e) {}
    UI.force = !0;
  }
}
function aqAdd(id, n) {
  const q = AQ(),
    a = ACTIONS[id];
  if (a) {
    if (!aqSlots()) return toast("📋 Buy the Job board in Upgrades → General first.", "warn");
    if (q.jobs.length >= aqSlots())
      return toast(`📋 Your queue is full (${aqSlots()} jobs). Buy more slots in Upgrades → General.`, "warn");
    if (a._lock || a.lvl > LV[STATIONS[a.st]?.skill]) return toast("🔒 You can’t do that yet.", "warn");
    (q.jobs.push({ id: id, n: n, done: 0 }),
      1 === q.jobs.length && aqApply(),
      toast(`📋 Queued: ${fmt(n)} × ${a.name}${q.jobs.length > 1 ? ` (job ${q.jobs.length})` : ""}`));
  }
}
doYield = ((orig) =>
  function (st, a, n) {
    const r = orig.apply(this, arguments);
    try {
      const q = S.aq,
        j = q?.jobs?.[0];
      if (j && a && a.id === j.id && r > 0 && ((j.done += r), j.done >= j.n)) {
        (q.jobs.shift(), (S.lifetime.aqDone = (S.lifetime.aqDone || 0) + 1));
        const nx = q.jobs[0];
        (OFF
          ? OFFLOG.push(`📋 Job done: ${fmt(j.n)} × ${a.name}`)
          : toast(`📋 Job done: ${fmt(j.n)} × ${a.name}.${nx ? ` Next: ${aqName(nx)}.` : " Queue empty."}`, "", 4e3),
          aqApply(!0));
      }
    } catch (e) {}
    return r;
  })(doYield);
let AQ_T = 0;
function aqRows(compact) {
  const q = AQ(),
    s = aqSlots();
  if (!s) return "";
  return `<div class="aq-list">${q.jobs
    .map((j, i) => {
      const a = ACTIONS[j.id],
        sk = a && STATIONS[a.st]?.skill,
        p = Math.min(100, (j.done / j.n) * 100);
      return (
        `<div class="aq-row ${i ? "" : "on"}"><span class="aq-n">${i + 1}</span><span class="aq-main"><b>${a ? itemIcon(a.icon) : ""} ${aqName(j)}</b><small>${SKILLS[sk]?.name || ""} · ${fmt(Math.floor(j.done))} / ${fmt(j.n)}${i || !a || canMakeOne(a) ? "" : ' · <span class="cb-red">missing materials</span>'}</small><i class="aq-bar"><i style="width:${p.toFixed(1)}%"></i></i></span>` +
        (compact ? "" : `<button class="btn small" data-act="aq-up" data-i="${i}" ${i ? "" : "disabled"}>▲</button>`) +
        `<button class="btn small" data-act="aq-rm" data-i="${i}">✕</button></div>`
      );
    })
    .join(
      "",
    )}${q.jobs.length < s ? `<small class="muted aq-hint">${q.jobs.length ? `${s - q.jobs.length} free slot${s - q.jobs.length > 1 ? "s" : ""}.` : "Empty."} Tap ⓘ on any action to queue it.</small>` : ""}</div>`;
}
function aqPanel() {
  const L = AQ().lvl,
    next = AQ_COST[L];
  return (
    `<div class="upg ${L ? "got" : ""}"><div class="upg-icon"><span class="emo">📋</span></div><div class="upg-main"><b>Job board${L ? ` ${L}` : ""}</b><small>${L ? `Queue up to ${aqSlots()} skilling jobs; they run in order, offline too.` : "Queue skilling jobs that run one after another, offline too. Starts with 2 slots."}</small></div>` +
    (null != next
      ? `<button class="btn small" data-act="aq-buy" ${S.coins >= next ? "" : "disabled"}>${L ? "+1 slot" : "Buy"} 🪙${fmt(next)}</button>`
      : '<span class="muted small">Max</span>') +
    `</div>${L ? aqRows() : ""}`
  );
}
((tickCore = ((orig) =>
  function (dt) {
    const r = orig.apply(this, arguments);
    try {
      ((AQ_T += dt || 0), AQ_T >= 2 && ((AQ_T = 0), S.aq?.jobs?.length && aqApply()));
    } catch (e) {}
    return r;
  })(tickCore)),
  (upgGeneralHTML = ((orig) =>
    function () {
      const h = orig.apply(this, arguments);
      try {
        return `<div class="panel aq-panel"><h3>📋 Job queue</h3><div class="list">${aqPanel()}</div></div>` + h;
      } catch (e) {
        return h;
      }
    })(upgGeneralHTML)),
  (VIEWS.skills = ((orig) =>
    function () {
      const h = orig.apply(this, arguments);
      try {
        return AQ().jobs.length
          ? `<div class="panel aq-strip"><div class="row-between"><b>📋 Job queue</b><small class="muted">${AQ().jobs.length}/${aqSlots()}</small></div>${aqRows(!0)}</div>` +
              h
          : h;
      } catch (e) {
        return h;
      }
    })(VIEWS.skills)),
  (viewSig = ((orig) =>
    function () {
      const q = S?.aq;
      return orig() + (q ? `|aq${q.lvl}:${q.jobs.map((j) => j.id + ":" + Math.floor((j.done / Math.max(1, j.n)) * 50)).join(",")}` : "");
    })(viewSig)),
  (actInfo = ((orig) =>
    function (id) {
      const r = orig.apply(this, arguments);
      try {
        const box = document.querySelector("#modal .act-info");
        if (!box || !ACTIONS[id]) return r;
        const s = aqSlots(),
          q = AQ();
        box.insertAdjacentHTML(
          "beforeend",
          s
            ? `<div class="aq-add"><b>📋 Queue this</b> <small class="muted">${q.jobs.length}/${s} jobs</small><div class="chips">${aqAmounts.map((n) => `<button class="chip" data-act="aq-add" data-id="${id}" data-n="${n}">${fmt(n)}</button>`).join("")}</div></div>`
            : '<div class="aq-add"><small class="muted">📋 Buy the Job board (Upgrades → General) to queue jobs.</small></div>',
        );
      } catch (e) {}
      return r;
    })(actInfo)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest('[data-act^="aq-"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = b.dataset.act,
        q = AQ();
      if ("aq-add" === a) (aqAdd(b.dataset.id, +b.dataset.n), closeModal());
      else if ("aq-rm" === a) {
        const i = +b.dataset.i;
        (q.jobs.splice(i, 1), 0 === i && aqApply());
      } else if ("aq-up" === a) {
        const i = +b.dataset.i;
        i > 0 && (([q.jobs[i - 1], q.jobs[i]] = [q.jobs[i], q.jobs[i - 1]]), 1 === i && aqApply());
      } else if ("aq-buy" === a) {
        const c = AQ_COST[q.lvl];
        if (null == c || S.coins < c) return toast("You don't have enough coins.", "warn");
        ((S.coins -= c), q.lvl++, toast(`📋 Job board ${q.lvl}: ${aqSlots()} queue slots.`, "rare"), SFX.play("coin"));
      }
      ((UI.force = !0), render());
    },
    !0,
  ));
{
  const st = document.createElement("style");
  ((st.textContent =
    "\n.aq-list{display:flex;flex-direction:column;gap:5px;margin:2px 0 8px 44px}.aq-strip .aq-list{margin:6px 0 0}\n.aq-row{display:flex;align-items:center;gap:6px;padding:5px 8px;border-radius:9px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.06);opacity:.75}.aq-row.on{opacity:1;border-color:rgba(255,184,74,.5)}\n.aq-n{flex:none;width:18px;text-align:center;font-weight:700;color:var(--orange)}\n.aq-main{flex:1;min-width:0;display:flex;flex-direction:column}.aq-main b{font-size:.82rem;display:flex;gap:4px;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.aq-main b svg{width:16px;height:16px}.aq-main small{font-size:.7rem;color:var(--muted)}\n.aq-bar{display:block;height:4px;border-radius:2px;background:rgba(0,0,0,.4);margin-top:3px;overflow:hidden}.aq-bar>i{display:block;height:100%;background:var(--orange)}\n.aq-hint{font-size:.72rem}.aq-add{margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08)}.aq-add .chips{margin-top:6px}\n.aq-strip{padding:8px 10px}"),
    document.head.appendChild(st));
}
//# sourceURL=queue.js
