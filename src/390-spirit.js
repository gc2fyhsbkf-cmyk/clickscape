try {
  const t = SM_TABS.altar.find((x) => "bless" === x[0]);
  t && ((t[1] = "Consecrate"), (t[4] = "Make holy water and consecrate gear against demons and undead."));
} catch (e) {}
const SHRINE = {
  dir: "art/f/shrine2/",
  shed: "prayer",
  feature: "lectern",
  shedBox: [88.6, 16, 11.2, 18.5],
  worker: [39.7, 31.3, 16.8, 46.9],
  feat: [
    [60.2, 62.5, 13.6, 29.3],
    [57.4, 61.5, 19.3, 30.3],
    [53.8, 56.6, 26.6, 35.2],
  ],
};
try {
  ((ROOMS.prayer = {
    bg: SHRINE.dir + "bg.webp",
    ar32: 1,
    desc: "Lay offerings on the altar and consecrate holy water and gear.",
    spots: [["altar", 29, 60, "🕯️ Altar"]],
    layers: () => {
      const out = [];
      let sh = -1;
      try {
        sh = acShed(SHRINE.shed) ?? -1;
      } catch (e) {}
      (sh >= 0 &&
        out.push({
          f: [`${SHRINE.dir}shed${Math.min(3, sh) + 1}.webp`],
          box: SHRINE.shedBox,
          cls: sh >= 4 ? `sc-t${Math.min(17, sh)}` : "",
        }),
        out.push({ f: [`${SHRINE.dir}w1.webp`, `${SHRINE.dir}w2.webp`], box: SHRINE.worker }));
      let fl = 0;
      try {
        fl = fhLvl(SHRINE.feature) || 0;
      } catch (e) {}
      const stg = fl >= 5 ? 3 : fl >= 3 ? 2 : fl >= 1 ? 1 : 0;
      return (stg && out.push({ f: [`${SHRINE.dir}feat${stg}.webp`], box: SHRINE.feat[stg - 1] }), out);
    },
  }),
    (ROOM_OF.altar = "prayer"),
    (FIELD.altar = {
      bg: ROOMS.prayer.bg,
      room: "prayer",
      ratio: 1.5,
      raw: 1,
      art: {},
      slots: [],
      layers: [["", () => !0]],
      actor: null,
      desc: ROOMS.prayer.desc,
      icon: "🕯️",
      verb: "",
      noun: "offering",
    }));
} catch (e) {
  console.warn("shrine room", e);
}
function spShrine() {
  const a = ACTIONS[S.target?.altar],
    out = a ? roomOut(a) : null,
    inp = Object.entries(a?.inp || {}),
    can = inp.length ? Math.min(...inp.map(([i, q]) => Math.floor((have(i) || 0) / q))) : 0,
    nOff = (STATION_ACTIONS.altar || []).filter(
      (x) => x && !x.retired && !x._lock && x.lvl <= (LV.prayer || 1) && "offer" === SM_TABS.altar.find((t) => t[3](x))?.[0],
    ).length,
    nBl = (STATION_ACTIONS.altar || []).filter(
      (x) => x && !x.retired && !x._lock && x.lvl <= (LV.prayer || 1) && "bless" === SM_TABS.altar.find((t) => t[3](x))?.[0],
    ).length;
  return `<div class="panel sp-shrine">\n    <div class="sp-now">${a ? `<span class="sp-ic">${itemIcon(inp[0]?.[0] || out)}</span><div><small>At the shrine</small><b>${esc(fName(a))}</b><small>✨ ${fmt(Math.round(a.xp))} XP each · ${inp.map(([i, q]) => `${q} ${esc(ITEMS[i]?.name || i)}`).join(" + ")} · <span class="${can > 0 ? "cb-green" : "cb-red"}">${can > 0 ? `enough for ${fmt(can)}` : "none in the bank"}</span></small></div>` : '<span class="sp-ic"><span class="emo">🕯️</span></span><div><b>Nothing on the shrine</b><small>Pick an offering to start.</small></div>'}</div>\n    <div class="sp-btns"><button class="sp-btn" data-act="spsh-open" data-id="offer"><span>🦴</span><b>Offerings</b><small>${nOff} ready · bones, ashes and gifts</small></button>\n    <button class="sp-btn" data-act="spsh-open" data-id="bless"><span>💧</span><b>Consecrate</b><small>${nBl} ready · holy water and holy gear</small></button></div></div>`;
}
((VIEWS.skill = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    if ("prayer" !== UI.skill) return h;
    try {
      const t = document.createElement("template");
      ((t.innerHTML = h),
        t.content.querySelectorAll(".fres").forEach((x) => {
          const q = x.querySelector(".fr-pane");
          q && /^Nothing\s*yet$/.test(q.textContent.trim()) && x.remove();
        }));
      const L = t.content.querySelector(".list");
      (L && L.replaceWith(document.createRange().createContextualFragment(spShrine())), (h = t.innerHTML));
    } catch (e) {
      console.warn("spirit", e);
    }
    return h;
  })(VIEWS.skill)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="spsh-open"]');
      b && (e.stopImmediatePropagation(), (UI.smTab ||= {}), (UI.smTab.altar = b.dataset.id), openModal(roomList("altar")));
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.sp-shrine{border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:10px;border:1px solid #8a6a2a;background:linear-gradient(180deg,rgba(255,230,160,.08),rgba(0,0,0,.25))}\n.sp-now{display:flex;align-items:center;gap:10px}.sp-ic .ico{width:48px;height:48px}.sp-ic .emo{font-size:2rem}.sp-now>div{display:flex;flex-direction:column;min-width:0}.sp-now b{font-size:1.05rem}.sp-now small{font-size:.7rem;opacity:.85}\n.sp-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.sp-btn{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 6px;border-radius:14px;border:1px solid #8a6a2a;background:linear-gradient(180deg,rgba(255,215,106,.18),rgba(0,0,0,.3));color:inherit;text-align:center}\n.sp-btn span{font-size:1.6rem}.sp-btn b{font-size:.95rem}.sp-btn small{font-size:.62rem;opacity:.75}"),
      document.head.appendChild(s));
  })());
for (const id of [
  "pt_iron_hide",
  "pt_gold_hide",
  "pt_steel_hide",
  "pt_bluesteel_hide",
  "pt_ancientmetal_hide",
  "hardened_leather",
  "set_leather",
])
  ITEMS[id] && (ITEM_ART[id] = { v: 1 });
//# sourceURL=spirit.js
