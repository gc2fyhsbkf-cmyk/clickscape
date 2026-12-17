((VIEWS.menu = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      const t = document.createElement("template");
      return (
        (t.innerHTML = h),
        t.content.querySelectorAll('[data-act="hub"][data-id="settings"]').forEach((e) => e.remove()),
        t.content.querySelectorAll(".hub").forEach((g) => {
          if (!g.querySelector(".hub-tile")) {
            const h = g.previousElementSibling;
            (h?.classList.contains("home-sec") && h.remove(), g.remove());
          }
        }),
        t.innerHTML
      );
    } catch (e) {
      return h;
    }
  })(VIEWS.menu)),
  (VIEWS.skill = ((o) =>
    function () {
      try {
        COMBAT_SKILLS.includes(UI.skill) && (UI.curStation = null);
      } catch (e) {}
      return o.apply(this, arguments);
    })(VIEWS.skill)),
  (fieldStock = ((o) =>
    function (st) {
      const cur = ACTIONS[S.target?.[st]];
      if (!cur || !STATIONS[st] || (!cur.inp && !FIELD[st]?.room)) return o.apply(this, arguments);
      try {
        const sk = STATIONS[st].skill,
          ok = (a) => a && !a.retired && !profIsVar(a) && !a.star && !a.crate && a.hp > 0 && a.lvl < 9999,
          pool = (STATION_ACTIONS[st] || []).filter(ok).sort(profCmp),
          open = (a) => !a._lock && a.lvl <= (LV[sk] || 1),
          k = profGroupKey(cur);
        let fam;
        // v14.56: pieces of one armour set ("One of the 5 pieces of Bronze Mage's Robes") show their set, not their neighbours
        const setOf = (a) => { const o = ITEMS[Object.keys(a?.out || {})[0]]; return ((o?.desc || "").match(/One of the \d+ pieces of ([^.]+)\./) || [])[1] || null; },
          sk0 = setOf(cur);
        if (sk0) fam = pool.filter((a) => setOf(a) === sk0);
        else if (k) fam = pool.filter((a) => profGroupKey(a) === k);
        else {
          const i = Math.max(0, pool.indexOf(cur));
          fam = pool.slice(Math.max(0, i - 2), i + 3);
        }
        fam = fam.filter((a) => a === cur || open(a));
        const made = [],
          need = [],
          put = (arr, id) => {
            !ITEMS[id] || made.includes(id) || need.includes(id) || arr.push(id);
          };
        (Object.keys(cur.out || {}).forEach((id) => put(made, id)),
          fam.forEach((a) => Object.keys(a.out || {}).forEach((id) => put(made, id))),
          Object.keys(cur.inp || {}).forEach((id) => put(need, id)));
        if (sk0) { const c0 = made.filter((id) => cur.out?.[id]), rest = made.filter((id) => !cur.out?.[id]).sort((x, y) => have(x) - have(y)); made.splice(0, made.length, ...c0, ...rest); }   // the pieces you have fewest of come first
        const row = (id) =>
          `<button class="fr-row ${S.target?.[st] && Object.keys(cur.out || {}).includes(id) ? "fr-cur" : ""}" data-act="item" data-id="${id}">${itemIcon(id)}<span>${ITEMS[id].name}</span><b data-count="${id}">${fmt(have(id))}</b></button>`;
        return `<div class="fres panel"><h3>💰 ${profGroupName(cur) || fName(cur)}</h3><div class="fr-list">${made.map(row).join("")}${need.length ? `<div class="fr-sub">Materials</div>${need.map(row).join("")}` : ""}</div></div>`;
      } catch (e) {
        return o.apply(this, arguments);
      }
    })(fieldStock)));
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n#modal{padding:calc(var(--safe-t) + 14px) calc(env(safe-area-inset-right,0px) + 12px) calc(var(--safe-b) + 14px) calc(env(safe-area-inset-left,0px) + 12px)!important}\n#modal .modal-card{max-height:100%!important}\n#modal .modal-card>.x{position:sticky;top:0;float:right;z-index:6;width:40px;height:40px;margin:-8px -8px 0 6px;padding:0;display:grid;place-items:center;\n  background:rgba(28,20,12,.92);border:1px solid rgba(255,210,120,.35);border-radius:50%;font-size:1.15rem;line-height:1}\n.fr-sub{font-size:.72rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin:8px 2px 2px}\n.fr-row.fr-cur{outline:1px solid rgba(255,210,120,.55);border-radius:6px}"),
    document.head.appendChild(s));
}
VIEWS.skill = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      const sk = UI.skill,
        cap = starCap();
      if (!sk || !SKILLS[sk] || COMBAT_SKILLS.includes(sk) || LV[sk] < MAX_LVL[sk] || rankOf(sk) < cap) return h;
      const msg =
        cap >= STAR_CAP_MAX
          ? `★${cap} is the highest star for now. New tiers are coming.`
          : `Max star for now: ★${cap}. Transcend to raise it to ★${Math.min(STAR_CAP_MAX, cap + 2)}.`;
      return h.replace('<div class="f-body">', `<div class="panel sc-note">🌠 ${msg}</div><div class="f-body">`);
    } catch (e) {
      return h;
    }
  })(VIEWS.skill);
{
  const s = document.createElement("style");
  ((s.textContent = ".sc-note{margin:0 0 8px;padding:6px 10px;font-size:.85rem;color:#ffd86a}"), document.head.appendChild(s));
}
//# sourceURL=ux.js
