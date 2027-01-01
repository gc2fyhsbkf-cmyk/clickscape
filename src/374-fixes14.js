((() => {
  const s = document.createElement("style");
  ((s.textContent =
    "\n.cc-card.up{box-sizing:border-box!important;width:96px!important;height:132px!important;min-height:0!important;padding:24px 12px 20px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:3px;overflow:hidden}\n.cc-card.up b,.cc-card.up small{display:block;max-width:100%;background:rgba(255,244,214,.92);border-radius:6px;padding:2px 5px;text-align:center;line-height:1.15;overflow-wrap:break-word;word-break:normal;white-space:normal;writing-mode:horizontal-tb;font-size:11px!important;width:auto}\n.cc-card.up small{font-size:10px!important;font-weight:700}\n.cc-card.up .ico,.cc-card.up img,.cc-card.up svg{max-width:46%;max-height:34%}\n.fr-legend{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.72rem;opacity:.85;margin:2px 0 6px}.fr-legend .fr-why{position:static!important;margin-right:2px}"),
    document.head.appendChild(s));
})(),
  (spawnEvent = ((o) =>
    function () {
      try {
        if ("gamebook" === UI.view || document.querySelector(".gb-page, .gbk")) return;
      } catch (e) {}
      return o.apply(this, arguments);
    })(spawnEvent)),
  (go = ((o) =>
    function (v) {
      const r = o.apply(this, arguments);
      try {
        "gamebook" === v && document.querySelectorAll(".rand-event").forEach((x) => x.remove());
      } catch (e) {}
      return r;
    })(go)));
const eqSkOf = (slot) => {
    for (const x of Object.values(STATIONS)) if (x.tool === slot) return x.skill;
    return null;
  },
  eqReq = (id) => Math.max(1, ...Object.values(ITEMS[id]?.req || {}).filter((v) => "number" == typeof v && v < 9999)),
  eqMakeable = (id) =>
    "function" == typeof g2Makeable
      ? g2Makeable().has(id)
      : Object.values(ACTIONS).some((a) => a && !a.retired && a.out?.[id] && a.lvl < 9999 && (LV[STATIONS[a.st]?.skill] || 1) >= a.lvl); // v14.80: one cached set (walking every recipe per call froze loads)
function eqBest(slot) {
  let b = null;
  for (const t of TOOL_LADDER[slot] || [])
    t && reqOk(t.req) && (have(t.id) || eqMakeable(t.id)) && (!b || toolRank(t.id) > toolRank(b)) && (b = t.id);
  return b;
}
((chPool = ((o) =>
  function () {
    const P = o.apply(this, arguments).filter((c) => !("make" === c.k && ITEMS[c.id]?.tool));
    try {
      const X = CHX();
      for (const slot of Object.keys(TOOL_LADDER)) {
        const sk = eqSkOf(slot);
        if (!sk) continue;
        const cur = S.equip?.[slot],
          b = eqBest(slot);
        if (!b || (cur && toolRank(cur) >= toolRank(b))) continue;
        const gap = (LV[sk] || 1) - eqReq(b);
        if (cur && gap < 10) continue;
        const c = { k: "equip", id: b, sk: sk, slot: slot, w: cur ? 1 + gap / 15 : 6, urgent: !cur || gap >= 25 };
        X.list.some((x) => "equip" === x.k && x.slot === slot) || P.push(c);
      }
    } catch (e) {}
    return P;
  })(chPool)),
  (chDraw = ((o) =>
    function () {
      try {
        if (!CHX().list.some((c) => "equip" === c.k)) {
          const u = chPool()
            .filter((c) => "equip" === c.k && c.urgent)
            .sort((a, b) => b.w - a.w)[0];
          if (u) return u;
        }
      } catch (e) {}
      return o.apply(this, arguments);
    })(chDraw)));
const eqDone = (c) => {
  const cur = S.equip?.[c.slot];
  return !!cur && toolRank(cur) >= toolRank(c.id);
};
((chProg = ((o) =>
  function (c) {
    return "equip" === c?.k ? [eqDone(c) ? 1 : 0, 1] : o.apply(this, arguments);
  })(chProg)),
  (chTitle = ((o) =>
    function (c) {
      return "equip" === c?.k ? `${itemIcon(c.id)} Equip a ${ITEMS[c.id].name}` : o.apply(this, arguments);
    })(chTitle)),
  (chHow = ((o) =>
    function (c) {
      if ("equip" !== c?.k) return o.apply(this, arguments);
      const cur = S.equip?.[c.slot];
      let steps = "";
      try {
        steps = have(c.id)
          ? ""
          : `<ol class="ch-steps">${chChain(c.id)
              .map((s) => `<li>${s.txt}</li>`)
              .join("")}</ol>`;
      } catch (e) {}
      return `<p class="small">${cur ? `Your ${ITEMS[cur].name} is well below your ${SKILLS[c.sk].name} level.` : `You have no ${SKILLS[c.sk].name} tool: you're working at half speed.`} A better tool makes every tap count for more.</p>${steps}<p class="small">${have(c.id) ? "You have one: wear it from the Bank (Tool belt)." : "Then wear it from the Bank (Tool belt)."}</p>`;
    })(chHow)),
  (chGoTo = ((o) =>
    function (c) {
      if ("equip" !== c?.k) return o.apply(this, arguments);
      try {
        if ((closeModal(), have(c.id))) return void go("bank");
        const s = chChain(c.id).find((x) => !chOwned(x.act));
        ((UI.skill = s?.sk || STATIONS[Object.values(ACTIONS).find((a) => a?.out?.[c.id])?.st]?.skill || c.sk), go("skill"));
      } catch (e) {}
    })(chGoTo)));
//# sourceURL=fixes14.js
