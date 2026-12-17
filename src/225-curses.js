"use strict";
const CURSES = [
    ["frenzy", "⚡", "Frenzy", "attacks twice as fast"],
    ["starved", "🍖", "Starved", "you can't eat"],
    ["faithless", "🙏", "Faithless", "your damage reduction halved"],
    ["wrath", "🩸", "Wrath", "hits 30% harder"],
    ["colossal", "🗿", "Colossal", "50% more health"],
  ],
  CU_ICON = Object.fromEntries(CURSES.map((c) => [c[0], c[1]])),
  cuSel = () => (S.curseSel ||= []);
let CU_LIVE = [];
const cuOn = (k) => CU_LIVE.includes(k) && "function" == typeof rhOn && rhOn(),
  cuKey = (L) => L.slice().sort().join("+");
function rematchBar() {
  const id = S.lastBoss,
    m = MONSTER_BY_ID[id];
  if (!m || !isArenaBoss(m)) return "";
  const rec = rhRec(id),
    sel = rec.kc >= 1 ? cuSel() : [];
  return `<button class="rm-bar" data-act="rematch" data-id="${id}"><span class="rm-ic">${m.icon}</span><span class="rm-main"><b>⚔️ Rematch ${m.name}</b><small>${fmt(rec.kc)} kills${rec.pb ? ` · best ${rec.pb.toFixed(1)}s` : ""}${sel.length ? ` · ${sel.map((k) => CU_ICON[k]).join("")}` : ""}</small></span><span class="rm-go">Fight ›</span></button>`;
}
((arenaFight = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    try {
      const m = arenaMon();
      if (!m) return r;
      ((S.lastBoss = m.id),
        (CU_LIVE = rhRec(m.id).kc >= 1 ? cuSel().filter((k) => CU_ICON[k]) : []),
        CU_LIVE.includes("colossal") &&
          S.combat.fighting &&
          ((S.combat.mmax = Math.round(1.5 * S.combat.mmax)), (S.combat.mhp = S.combat.mmax)));
    } catch (e) {}
    return r;
  })(arenaFight)),
  (tickCore = ((orig) =>
    function (dt) {
      try {
        cuOn("frenzy") && S.combat.fighting && S.combat.mhp > 0 && (S.combat.mT -= dt || 0);
      } catch (e) {}
      return orig.apply(this, arguments);
    })(tickCore)),
  (autoEat = ((orig) =>
    function () {
      return !cuOn("starved") && orig.apply(this, arguments);
    })(autoEat)),
  (arenaEat = ((orig) =>
    function () {
      return cuOn("starved") ? toast("🍖 Starved: no eating in this fight.", "warn", 1500) : orig.apply(this, arguments);
    })(arenaEat)),
  (reduction = ((orig) =>
    function () {
      const v = orig.apply(this, arguments);
      return cuOn("faithless") ? 0.5 * v : v;
    })(reduction)),
  (tierTaken = ((orig) =>
    function () {
      const v = orig.apply(this, arguments);
      return cuOn("wrath") ? 1.3 * v : v;
    })(tierTaken)),
  (killMonster = ((orig) =>
    function (m) {
      const live = arenaOn() && m?.id === ARENA.id && isArenaBoss(m) && CU_LIVE.length ? CU_LIVE.slice() : null,
        t = (ARENA.t || 0) - (RH.start || 0),
        r = orig.apply(this, arguments);
      if (!live) return r;
      try {
        const rec = rhRec(m.id),
          C = (rec.curse ||= {}),
          k = cuKey(live),
          c = (C[k] ||= { kc: 0, pb: 0 });
        (c.kc++, (!c.pb || t < c.pb) && (c.pb = Math.round(10 * t) / 10), (S.lifetime.cursedKills = (S.lifetime.cursedKills || 0) + 1));
        const got = [];
        for (let i = 0; i < live.length; i++)
          for (const d of m.drops || []) {
            const it = ITEMS[d[0]];
            it?.bossUnique &&
              it.bossUnique === m.id &&
              rnd() < d[1] &&
              (add(d[0], 1), (ARENA.loot[d[0]] = (ARENA.loot[d[0]] || 0) + 1), got.push(it.name));
          }
        OFF ||
          toast(
            `${live.map((x) => CU_ICON[x]).join("")} Cursed kill: ${live.length} extra roll${live.length > 1 ? "s" : ""}${got.length ? ` found ${got.join(", ")}!` : " (no luck this time)."}`,
            got.length ? "rare" : "",
            4500,
          );
      } catch (e) {}
      return r;
    })(killMonster)),
  (die = ((orig) =>
    function () {
      const r = orig.apply(this, arguments);
      return ((CU_LIVE = []), r);
    })(die)),
  (arenaView = ((orig) =>
    function () {
      let h = orig.apply(this, arguments);
      try {
        const m = arenaMon();
        if (!m) return h;
        const rec = rhRec(m.id),
          sel = cuSel(),
          fighting = "fight" === ARENA.state && S.combat.fighting;
        let box;
        if (rec.kc < 1)
          box =
            '<div class="cu-box"><small class="muted">💀 Curses open after your first kill: harder fights, extra rolls at the unique.</small></div>';
        else if (fighting)
          box = CU_LIVE.length
            ? `<div class="cu-box live">${CU_LIVE.map((k) => {
                const c = CURSES.find((x) => x[0] === k);
                return `<span class="cu-tag">${c[1]} ${c[2]}</span>`;
              }).join("")}<small>+${CU_LIVE.length} unique roll${CU_LIVE.length > 1 ? "s" : ""}</small></div>`
            : "";
        else {
          const C = rec.curse || {},
            best = Object.entries(C)
              .sort((a, b) => b[0].split("+").length - a[0].split("+").length || b[1].kc - a[1].kc)
              .slice(0, 4),
            cur = C[cuKey(sel)];
          box =
            `<div class="cu-box"><div class="cu-head"><b>💀 Curses</b><small>${sel.length ? `+${sel.length} unique roll${sel.length > 1 ? "s" : ""} per kill` : "Each one adds an extra roll at the unique"}</small></div><div class="cu-chips">${CURSES.map(([k, ic, n, d]) => `<button class="cu-chip ${sel.includes(k) ? "on" : ""}" data-act="cu-tog" data-id="${k}" title="${d}">${ic} ${n}<small>${d}</small></button>`).join("")}</div>` +
            (sel.length
              ? `<small class="cu-rec">This set: ${cur ? `<b>${fmt(cur.kc)}</b> kill${cur.kc > 1 ? "s" : ""}, best <b>${cur.pb.toFixed(1)}s</b>` : "not beaten yet"}</small>`
              : "") +
            (best.length
              ? `<div class="cu-recs">${best
                  .map(
                    ([k, c]) =>
                      `<span>${k
                        .split("+")
                        .map((x) => CU_ICON[x])
                        .join("")} ${fmt(c.kc)} · ${c.pb.toFixed(1)}s</span>`,
                  )
                  .join("")}</div>`
              : "") +
            "</div>";
        }
        h = h.replace(/(<div class="a-me">)/, `${box}$1`);
      } catch (e) {}
      return h;
    })(arenaView)),
  (viewSig = ((orig) =>
    function () {
      return "boss" === UI.view ? orig() + "|cu" + cuSel().join(",") + CU_LIVE.join(",") : orig();
    })(viewSig)),
  (VIEWS.combat = ((orig) =>
    function () {
      const h = orig.apply(this, arguments);
      try {
        if (S.combat.fighting && isArenaBoss(curMon())) return h;
        const b = rematchBar();
        return b ? b + h : h;
      } catch (e) {
        return h;
      }
    })(VIEWS.combat)),
  (viewSig = ((orig) =>
    function () {
      return "combat" === UI.view ? orig() + "|rm" + (S.lastBoss || "") : orig();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest('[data-act="cu-tog"],[data-act="rematch"]');
      if (!b) return;
      if ((e.stopImmediatePropagation(), "cu-tog" === b.dataset.act)) {
        const s = cuSel(),
          k = b.dataset.id,
          i = s.indexOf(k);
        return (i >= 0 ? s.splice(i, 1) : s.push(k), (UI.force = !0), void render());
      }
      const id = b.dataset.id;
      if (!MONSTER_BY_ID[id]) return;
      const why = canFight(MONSTER_BY_ID[id]);
      if (why) return toast("🔒 " + why, "warn");
      arenaOpen(id) && arenaFight();
    },
    !0,
  ));
{
  const st = document.createElement("style");
  ((st.textContent =
    "\n.cu-box{margin:8px 0;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.28);border:1px solid rgba(180,60,200,.35)}\n.cu-box.live{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.cu-tag{font-size:.72rem;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(160,40,180,.35);color:#f0c8ff}.cu-box.live small{color:#d8a8ff;font-size:.7rem}\n.cu-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}.cu-head small{color:#d8a8ff;font-size:.72rem}\n.cu-chips{display:flex;flex-wrap:wrap;gap:5px}\n.cu-chip{display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:5px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:inherit;font:600 .78rem system-ui;cursor:pointer}\n.cu-chip small{font-weight:400;font-size:.62rem;color:var(--muted)}.cu-chip.on{background:rgba(160,40,180,.45);border-color:#c88aff}.cu-chip.on small{color:#f0d8ff}\n.cu-rec{display:block;margin-top:6px;font-size:.72rem;color:var(--muted)}.cu-recs{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}.cu-recs span{font-size:.68rem;padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.3)}\n.rm-bar{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 8px;padding:8px 12px;border-radius:12px;border:1px solid rgba(255,140,60,.55);background:linear-gradient(90deg,rgba(120,30,20,.55),rgba(60,20,30,.45));color:inherit;text-align:left;cursor:pointer}\n.rm-ic{font-size:1.6rem;line-height:1}.rm-main{flex:1;min-width:0;display:flex;flex-direction:column}.rm-main b{font-size:.9rem}.rm-main small{font-size:.72rem;color:var(--muted)}\n.rm-go{font-weight:800;color:var(--orange);white-space:nowrap}"),
    document.head.appendChild(st));
}
//# sourceURL=curses.js
