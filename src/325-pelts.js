const PT = [
    ["iron", "hare_fur", "Hare-lined Leather", "Fur-trimmed Wool", 35],
    ["gold", "otter_pelt", "Otterhide", "Otter-lined Cloth", 58],
    ["steel", "fox_pelt", "Foxhide", "Fox-lined Cloth", 70],
    ["bluesteel", "wolf_pelt", "Wolfhide", "Wolf-lined Cloth", 80],
    ["ancientmetal", "bear_pelt", "Bearhide", "Bear-lined Cloth", 90],
  ].filter((t) => ITEMS[t[1]]),
  ptMk = (id, base, name, lvl, inp, out) => {
    const b = ACTIONS[base];
    if (b) {
      ACTIONS[id] = { ...b, id: id, name: name, inp: inp, out: out, icon: Object.keys(out)[0], _supWas: void 0, _supK: void 0 };
      for (const k of ["lvl", "_L"]) Object.defineProperty(ACTIONS[id], k, { get: () => lvl, set: () => {}, configurable: !0 });
    }
  };
for (const [m, pelt, hn, cn, lv] of PT) {
  const hid = `pt_${m}_hide`,
    cid = `pt_${m}_cloth`;
  (item(hid, hn, 2 * (ITEMS[pelt].value || 10), { cat: "craft", emoji: "🟫" }),
    item(cid, cn, 2 * (ITEMS[pelt].value || 10), { cat: "craft", emoji: "🧶" }),
    ptMk(`cr_${hid}`, "cr_bowstring", hn, lv, { [pelt]: 1, leather: 1 }, { [hid]: 2 }),
    ptMk(
      `cr_${cid}`,
      "cr_bowstring",
      cn,
      lv,
      { [pelt]: 1, wool_bolt: ITEMS.wool_bolt ? 1 : 0, ...(ITEMS.wool_bolt ? {} : { linen: 1 }) },
      { [cid]: 2 },
    ));
  for (const a of Object.values(ACTIONS)) {
    if (!a?.inp || a.retired) continue;
    const o = Object.keys(a.out || {})[0] || "",
      mm = new RegExp(`^rm_${m}_(r_|m_|tome)`).exec(o);
    if (!mm) continue;
    const mat = "r_" === mm[1] ? hid : cid,
      inp = {};
    for (const [k, q] of Object.entries(a.inp))
      ["leather", "linen", "wool_bolt", "ball_of_wool", "cowhide"].includes(k) || /^pt_/.test(k)
        ? (inp[mat] = (inp[mat] || 0) + q)
        : (inp[k] = q);
    a.inp = inp;
  }
}
for (const id of ["cr_pt_iron_cloth", "cr_pt_gold_cloth", "cr_pt_steel_cloth", "cr_pt_bluesteel_cloth", "cr_pt_ancientmetal_cloth"]) {
  const a = ACTIONS[id];
  if (a) for (const k in a.inp) a.inp[k] || delete a.inp[k];
}
(item("gb_bedroll", "Bedroll", 30, { cat: "tool", emoji: "🛏️" }),
  ptMk("cr_gb_bedroll", "cr_bowstring", "Bedroll", 32, { leather: 2, hare_fur: 1 }, { gb_bedroll: 1 }));
const BEDS = [
    ["Straw bed", { wool: 20, plank: 20 }],
    ["Hare-fur bed", { hare_fur: 30, oak_plank: 30 }],
    ["Otter-fur bed", { otter_pelt: 40, ash_plank: 40 }],
    ["Fox-fur bed", { fox_pelt: 50, elm_plank: 50 }],
    ["Wolf-fur bed", { wolf_pelt: 60, cedar_plank: 60 }],
    ["Bearskin bed", { bear_pelt: 80, redwood_plank: 80 }],
  ].map(([n, c]) => [n, Object.fromEntries(Object.entries(c).filter(([k]) => ITEMS[k]))]),
  bedLv = () => S.bed || 0;
function bedPanel() {
  const n = bedLv(),
    nx = BEDS[n],
    cost = nx
      ? Object.entries(nx[1])
          .map(([k, v]) => `${fmt(v)} ${ITEMS[k].name} (${fmt(have(k))})`)
          .join(" · ")
      : "",
    ok = nx && Object.entries(nx[1]).every(([k, v]) => have(k) >= v);
  return `<div class="panel bed-p"><b>🛏️ Bedroom</b> <small class="muted">${n ? `${BEDS[n - 1][0]} · +${n}% XP in every skill` : "no bed yet"}</small>${nx ? `<small>Next: <b>${nx[0]}</b> (+1% XP) · ${cost}</small><button class="btn small" data-act="bed-up" ${ok ? "" : "disabled"}>Build</button>` : "<small>The finest bed in the land.</small>"}</div>`;
}
((gainXP = ((o) =>
  function (sk, amt) {
    return (amt > 0 && bedLv() && (amt *= 1 + 0.01 * bedLv()), o.call(this, sk, amt, ...[].slice.call(arguments, 2)));
  })(gainXP)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="bed-up"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const nx = BEDS[bedLv()];
      if (nx && Object.entries(nx[1]).every(([k, v]) => have(k) >= v)) {
        for (const [k, v] of Object.entries(nx[1])) remove(k, v);
        S.bed = bedLv() + 1;
        try {
          (gainXP("construction", 300 * S.bed * S.bed), toast(`🛏️ ${nx[0]} built: +${S.bed}% XP in every skill`, "rare", 3500));
        } catch (x) {}
        ((UI.force = !0), render());
      }
    },
    !0,
  ),
  (VIEWS.village = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        return bedPanel() + h;
      } catch (e) {
        return h;
      }
    })(VIEWS.village)));
try {
  const B = GB_BOOK.s;
  ((B.waystone.c = [
    { t: "Make camp with your bedroll", to: "camp1", tool: "gb_bedroll", use: 1 },
    { t: "Eat and rest against the stone", to: "rest", tool: "food", use: 1 },
    { t: "Sleep on the cold ground", to: "sleepcold" },
  ]),
    (B.camp1 = {
      t: "You unroll your bedroll in the lee of the waystone and sleep like a stone yourself. You wake rested, and you mark this place in your mind: if the road goes wrong, you can come back here.",
      stam: 4,
      camp: 1,
      c: [{ t: "Set off at first light", to: "gibbet" }],
    }),
    B.swampedge.c.push({ t: "Make camp on dry ground with your bedroll", to: "camp2", tool: "gb_bedroll", use: 1, not: "camp2" }),
    (B.camp2 = {
      t: "You find a dry hummock and sleep under the dead trees. The will-o-wisps keep their distance from your little fire. You wake rested, and remember this spot.",
      stam: 4,
      camp: 1,
      set: ["camp2"],
      c: [{ t: "Back to the swamp edge", to: "swampedge" }],
    }),
    B.green.c.push({ t: "Make camp in a cottage with your bedroll", to: "camp3", tool: "gb_bedroll", use: 1, not: "camp3" }),
    (B.camp3 = {
      t: "You sleep in the least ruined cottage. Nobody disturbs you, though you dream of a lullaby. You wake rested. Whatever happens in the black house, you can begin again from here.",
      stam: 4,
      camp: 1,
      set: ["camp3"],
      c: [{ t: "Back to the green", to: "green" }],
    }),
    (gbEnter = ((o) =>
      function (k) {
        gbRun();
        const C = GB_BOOK.s[k],
          res = o.apply(this, arguments);
        try {
          const r2 = gbRun();
          if (r2 && C?.camp) {
            const snap = JSON.parse(JSON.stringify(r2));
            (delete snap.camp, (r2.camp = snap), GB_UI.msg.push("⛺ Camp saved: if you die, you wake here once."));
          }
        } catch (e) {}
        return res;
      })(gbEnter)),
    (gbDie = ((o) =>
      function () {
        const g = gbS(),
          r = g.run;
        if (r?.camp && !r.campUsed) {
          const c = r.camp;
          return (
            (c.campUsed = !0),
            (c.stam = c.stam0),
            (g.run = c),
            (GB_UI.msg = ["☠️ You fell… and woke with a start in your bedroll at the camp. (Your camp is used up.)"]),
            (GB_UI.dice = null),
            (UI.force = !0),
            render()
          );
        }
        return o.apply(this, arguments);
      })(gbDie)));
} catch (e) {
  console.warn("camps", e);
}
//# sourceURL=pelts.js
