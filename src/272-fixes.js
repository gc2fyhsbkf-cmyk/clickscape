const RN = { deepkin_bones: "Hulking Beast Bones", ourg_bones: "Brutish Goblin Bones" };
for (const [id, n] of Object.entries(RN)) ITEMS[id] && (ITEMS[id].name = n);
for (const a of Object.values(ACTIONS))
  if ("altar" === a?.st) for (const id in RN) a.inp?.[id] && 1 === Object.keys(a.inp).length && (a.name = `Offer ${RN[id]}`);
const PR0 = [
  ["ashes", 8],
  ["big_bones", 22],
  ["demonic_bones", 38],
  ["dragon_bones", 55],
  ["wyvern_bones", 64],
  ["hydra_bones", 72],
  ["deepkin_bones", 82],
  ["ourg_bones", 90],
];
for (const [bone, L] of PR0) {
  if (!ITEMS[bone] || ACTIONS[`p0_${bone}`]) continue;
  const hp = Math.round(7 + L / 8),
    xp = Math.round(spLine(0, L) * hp * 10) / 10;
  act3({
    id: `p0_${bone}`,
    st: "altar",
    name: `Offer ${ITEMS[bone].name}`,
    lvl: L,
    xp: xp,
    hp: hp,
    inp: { [bone]: 1 },
    out: {},
    icon: bone,
    _s: 0,
    _s0: 0,
    _L: L,
    _E: L,
    _xpS: xp,
    _xpSet: xp,
  });
  try {
    UL[`p0_${bone}`] = L;
  } catch (e) {}
}
globalThis.__ladDirty = !0;
const STAT_POTS = Object.values(ITEMS)
  .filter((i) => i.potion && ["atk", "str", "def", "rng", "mag"].some((k) => k in i.potion))
  .map((i) => i.id);
for (const id of STAT_POTS) ((ITEMS[id].retired = !0), (ITEMS[id].hidden = !0));
for (const a of Object.values(ACTIONS))
  a && Object.keys(a.out || {}).some((k) => STAT_POTS.includes(k)) && ((a.retired = !0), (a.lvl = 9999));
function potPurge() {
  if (!S?.bank) return;
  let c = 0;
  for (const id of STAT_POTS) {
    const n = S.bank[id] || 0;
    n > 0 && ((c += n * Math.max(1, ITEMS[id].value || 1)), delete S.bank[id]);
  }
  (S.combat?.pots && (S.combat.pots = S.combat.pots.map((p) => (STAT_POTS.includes(p) ? null : p))),
    c > 0 &&
      ((S.coins += c),
      potPurge.told ||
        ((potPurge.told = 1),
        setTimeout(() => toast(`🧪 Old stat potions are gone from the game. Yours were sold for 🪙${fmt(c)}.`, "pet", 7e3), 2e3))));
}
try {
  potPurge();
} catch (e) {}
setTimeout(() => {
  try {
    potPurge();
  } catch (e) {}
}, 0);
try {
  ((ROOMS.darkmagic.desc = "Feed items into the cauldron as Essence; the circle turns Essence into what you choose."),
    (ROOM_FILT.al_in = ROOM_FILT.al_out = () => !0),
    (ROOMS.darkmagic.spots = [
      ["fire", 24, 50, "⚗️ Cauldron", 0, "al_in"],
      ["fire", 70, 56, "✨ Circle", 1, "al_out"],
    ]));
} catch (e) {}
const alBest = () =>
  (STATION_ACTIONS.fire || [])
    .filter((a) => a && !a.retired && !a._lock && !profIsVar(a) && a.lvl <= (LV.darkmagic || 1))
    .sort((a, b) => (a._s0 ?? a._s ?? 0) - (b._s0 ?? b._s ?? 0) || a.lvl - b.lvl)
    .pop();
function alAuto() {
  try {
    const a = alBest();
    a && S.target && S.target.fire !== a.id && ((S.target.fire = a.id), S.prog && (S.prog.fire = 0));
  } catch (e) {}
}
recalc = ((o) =>
  function () {
    return (alAuto(), o.apply(this, arguments));
  })(recalc);
for (const a of STATION_ACTIONS.fire || []) a && (a.name = "Essence");
function alRoomModal(kind) {
  const h = alPanel(),
    t = document.createElement("template");
  t.innerHTML = h;
  const L = t.content.querySelectorAll(".al-list"),
    warn = t.content.querySelector(".cb-red"),
    slots = ("in" === kind ? L[1] : L[0])?.outerHTML || "";
  (openModal(
    `<div class="item-modal al-room"><h2>${"in" === kind ? "⚗️ Cauldron: what to feed in" : "✨ Circle: what to make"}</h2>\n    <p class="small muted">${"in" === kind ? "Items you feed in are destroyed for Essence, top slot first." : "Essence turns into the item you pick here."} Essence: <b>🔮${fmt(Math.floor(alS().pts))}</b> · ${alSlots()} slot${alSlots() > 1 ? "s" : ""}, one more every second star</p>\n    ${"in" === kind && warn ? warn.outerHTML : ""}\n    <div class="al-slots">${slots}</div></div>`,
  ),
    (UI.alRoom = kind));
}
(window.addEventListener("click", (e) => {
  const c = e.target.closest?.('.al-room [data-act$="-clear"]');
  if (!c) return;
  const k = UI.alRoom;
  setTimeout(() => {
    try {
      alRoomModal(k);
    } catch (er) {}
  }, 30);
}),
  window.addEventListener(
    "click",
    (e) => {
      const p = e.target.closest?.('[data-act="room-pick"][data-st="fire"]');
      if (p) {
        if (
          (e.stopImmediatePropagation(),
          "fire" !== UI.curStation && ((UI.station.darkmagic = "fire"), (UI.force = !0), render()),
          "function" == typeof dmOpen)
        )
          return dmOpen();
        alRoomModal("al_in" === p.dataset.f ? "in" : "out");
      }
    },
    !0,
  ),
  (fieldHTML = ((o) =>
    function (st) {
      let h = o.apply(this, arguments);
      if ("darkmagic" !== FIELD[st]?.room) return h;
      try {
        const A = alS(),
          fin = A.cur.find((x) => x && ITEMS[x.id]),
          out = A.refs.find((x) => x && ITEMS[x.id]),
          icon = (x, lab) => `<span class="rm-work">${x ? itemIcon(x.id) : '<span class="emo">➕</span>'}</span>`;
        ((h = h
          .replace(
            /(data-act="room-pick" data-st="fire" data-f="al_in">)<span class="rm-work[\s\S]*?<\/span>(<span class="fn-lab">)/,
            `$1${icon(fin)}$2`,
          )
          .replace(
            /(data-act="room-pick" data-st="fire" data-f="al_out">)(?:<span class="rm-work[\s\S]*?<\/span>)?(<span class="fn-lab">)/,
            `$1${icon(out)}$2`,
          )),
          (h = h
            .replace(/(data-f="al_in">[\s\S]*?<small>)[^<]*(<\/small>)/, `$1${fin ? ITEMS[fin.id].name : "Tap to feed"}$2`)
            .replace(/(data-f="al_out">[\s\S]*?<small>)[^<]*(<\/small>)/, `$1${out ? ITEMS[out.id].name : "Tap to choose"}$2`)));
      } catch (e) {}
      return h;
    })(fieldHTML)),
  (coatApply = function (id) {
    const o = OIL[id];
    if (!o || !remove(id, 1)) return;
    const slot = "oil" === o.kind ? "oil" : "lac",
      had = coat()[slot];
    let P = 0;
    try {
      P = profLvl(ACTIONS[`h_${id}`]);
    } catch (e) {}
    const kills = Math.round(o.kills * (1 + 0.02 * P));
    ((coat()[slot] = { id: id, left: kills }),
      toast(
        `${"oil" === o.kind ? "🗡️" : "🛡️"} ${ITEMS[id].name} applied${had ? ` (replaced ${ITEMS[had.id]?.name})` : ""}: ${kills} kills${P ? ` (+${2 * P}% from proficiency)` : ""}.`,
        "pet",
        3500,
      ),
      (UI.force = !0),
      render());
  }));
{
  const s = document.createElement("style");
  ((s.textContent = ".al-room .al-slots{display:flex;gap:8px;flex-wrap:wrap}"), document.head.appendChild(s));
}
function p0Fix() {
  for (const [bone, L] of PR0) {
    const a = ACTIONS[`p0_${bone}`];
    if (!a) continue;
    try {
      delete PROF_K[a.id];
    } catch (e) {}
    const hp = Math.round(7 + L / 8),
      xp = Math.round(spLine(0, L) * hp * 10) / 10;
    (a.hp !== hp || Math.abs(a.xp - xp) > 0.5) && ((a.hp = hp), (a.xp = xp), (a._xpS = a._xpSet = xp), delete a._k);
  }
}
recalc = ((o) =>
  function () {
    try {
      (p0Fix(), potPurge());
    } catch (e) {}
    return o.apply(this, arguments);
  })(recalc);
//# sourceURL=fixes.js
