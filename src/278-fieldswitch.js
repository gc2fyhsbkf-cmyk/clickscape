const fsSkill = () => UI.skill,
  fsOthers = () => {
    const cur = UI.curStation,
      room = FIELD[cur]?.room;
    return room ? (SKILL_STATIONS[fsSkill()] || []).filter((x) => x !== cur && FIELD[x]?.room === room && STATIONS[x]) : [];
  };
function fsMakerOf(id) {
  const sts = (SKILL_STATIONS[fsSkill()] || []).filter((x) => FIELD[x]);
  let best = null,
    locked = null;
  for (const st of sts)
    for (const a of STATION_ACTIONS[st] || []) {
      if (!a || a.retired || !a.out?.[id] || a.star || ("function" == typeof profIsVar && profIsVar(a))) continue;
      const sk = STATIONS[a.st]?.skill;
      !a._lock && a.lvl <= (LV[sk] || 1) ? (!best || a.lvl > best.lvl) && (best = a) : (!locked || a.lvl < locked.lvl) && (locked = a);
    }
  return { best: best, locked: locked };
}
((VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      const oth = fsOthers();
      if (!oth.length || !h.includes('class="fbar panel"')) return h;
      const btn = oth
        .map((x) => {
          const a = ACTIONS[S.target?.[x]],
            out = a && (Object.keys(a.out || {})[0] || a.icon);
          return `<button class="fs-sw" data-act="fs-sw" data-st="${x}" title="Switch to ${STATIONS[x].name}">⇄ ${out ? itemIcon(out) : ""}<span>${a ? fName(a).replace(/ ×\d+$/, "") : STATIONS[x].name}</span></button>`;
        })
        .join("");
      h = h.replace(/(<div class="fbar panel"[^>]*>)/, `$1<div class="fs-sws">${btn}</div>`);
    } catch (e) {}
    return h;
  })(VIEWS.skill)),
  window.addEventListener(
    "pointerdown",
    (e) => {
      const sw = e.target.closest?.('[data-act="fs-sw"]');
      sw && (e.stopImmediatePropagation(), e.preventDefault(), (UI.station[UI.skill] = sw.dataset.st), (UI.force = !0), render());
    },
    { capture: !0, passive: !1 },
  ),
  window.addEventListener(
    "click",
    (e) => {
      if (e.target.closest?.('[data-act="fs-sw"]')) return void e.stopImmediatePropagation();
      const t = e.target.closest?.('.fres [data-act="item"]');
      if (!t || "skill" !== UI.view) return;
      const id = t.dataset.id,
        cur = ACTIONS[S.target?.[UI.curStation]];
      if (cur?.out?.[id] && t.classList.contains("cur")) return;
      const { best: best, locked: locked } = fsMakerOf(id);
      if (best) {
        (e.stopImmediatePropagation(), (S.target[best.st] = best.id), S.prog && (S.prog[best.st] = 0), (UI.station[UI.skill] = best.st));
        try {
          recalc();
        } catch (er) {}
        ((UI.force = !0), render());
      } else
        locked &&
          (e.stopImmediatePropagation(),
          toast(`${ITEMS[id].name}: unlocks at ${SKILLS[STATIONS[locked.st].skill].name} ${locked.lvl}.`, "warn", 2500));
    },
    !0,
  ));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".fs-sws{position:absolute;top:-14px;right:14px;display:flex;gap:6px;z-index:2}\n.fs-sw{display:flex;align-items:center;gap:4px;padding:2px 10px 2px 6px;border-radius:999px;border:2px solid #c89a3a;background:linear-gradient(#2a3346,#161c29);color:#f3e6c8;font:600 12px/1.2 inherit;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.5)}\n.fs-sw .ico,.fs-sw img{width:20px;height:20px}.fs-sw span{max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.fs-sw:hover{filter:brightness(1.2)}\n.fres .fr-tile{cursor:pointer}.fres .fr-tile.cur{outline:2px solid #e8c060}"),
    document.head.appendChild(s));
}
//# sourceURL=fieldswitch.js
