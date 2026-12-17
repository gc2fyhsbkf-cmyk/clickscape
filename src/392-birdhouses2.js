const BH_USES = [5, 6, 7, 8, 10, 12, 15],
  BH_BAIT = [
    [
      "seed",
      "🌱",
      "Seeds",
      1,
      (id) =>
        "farm" === ITEMS[id]?.cat && "seed" === ITEMS[id].kind && !/(coop|pen|fold|sty|hive|nest_box|roost|kid|lamb|piglet|calf)/.test(id),
    ],
    ["bread", "🍞", "Bread & bakes", 1.35, (id) => /^(bread|cake|honey_cake|golden_loaf|berry_pie|apple_pie|pumpkin_pie)$/.test(id)],
    [
      "fish",
      "🐟",
      "Cooked fish",
      1.7,
      (id) =>
        !!ITEMS[id]?.heal &&
        !/chicken|meat|stew|bird|pie|cake|bread|loaf/.test(id) &&
        (STATION_ACTIONS.range || []).some((a) => a && a.out?.[id]),
    ],
  ],
  bhBaitOf = (k) => BH_BAIT.find((b) => b[0] === k) || BH_BAIT[0],
  bhBaitItems = (k) =>
    Object.keys(S.bank || {})
      .filter((id) => have(id) > 0 && bhBaitOf(k)[4](id) && !S.locked?.[id])
      .sort((a, b) => (ITEMS[a].value || 0) - (ITEMS[b].value || 0)),
  bhUses = (t) => BH_USES[Math.max(0, t - 1)] || 5;
((bhRoll = function (t, q = 1) {
  const L = {},
    put = (k, n) => {
      n > 0 && (L[k] = (L[k] || 0) + n);
    };
  if (
    (put("feather", Math.round(rint(8 + 4 * t, 16 + 8 * t) * (0.8 + 0.2 * q))),
    Math.random() < Math.min(0.95, 0.6 * q) && put("raw_bird", rint(1, 1 + Math.floor(q))),
    Math.random() < Math.min(0.9, 0.35 * q))
  ) {
    const cap = BH_NCAP[t - 1];
    let n = 1;
    for (; n < cap && Math.random() < 0.3 * q;) n++;
    put(`nest_${n}`, 1);
  }
  if (Math.random() < 0.05 * q) {
    const r = Math.random();
    t >= 4 && r < 0.15 ? put("__jw_ring", 1) : r < 0.55 ? put(`__gem_c${BH_GEM[t - 1]}`, 1) : put("coins", rint(40, 160) * t);
  }
  return L;
}),
  (bhPlace = function (i, hid) {
    const b = BHS(),
      t = bhTier(hid);
    if (!t || !have(hid)) return;
    if ((LV.hunter || 1) < bhReqL(t)) return toast(`🐦 ${ITEMS[hid].name} needs Trapping ${bhReqL(t)}.`, "warn", 3e3);
    const old = b.slots[i];
    (old?.h && (old.u ?? bhUses(bhTier(old.h))) >= bhUses(bhTier(old.h)) && add(old.h, 1),
      remove(hid, 1),
      (b.slots[i] = { h: hid, t0: 0, u: bhUses(t), bk: old?.bk || "seed" }),
      bhSet(i, !0));
  }),
  (bhSet = function (i, quiet) {
    const s = BHS().slots[i];
    if (!s?.h || s.t0) return;
    s.u ??= bhUses(bhTier(s.h));
    const k = s.bk || "seed",
      bait = bhBaitItems(k)[0];
    bait
      ? (remove(bait, 1),
        (s.t0 = Date.now()),
        (s.bait = bait),
        (s.q = bhBaitOf(k)[3]),
        quiet || toast(`🐦 Baited with ${ITEMS[bait].name}. Ready in 20 minutes.`, "info", 2500))
      : quiet || toast(`🐦 You have no ${bhBaitOf(k)[2].toLowerCase()} for bait. Pick another bait.`, "warn", 3e3);
  }),
  (bhCollect = function (i, reset = !0) {
    const b = BHS(),
      s = b.slots[i];
    if ("full" !== bhState(s)) return null;
    const t = bhTier(s.h),
      L = bhRoll(t, s.q || 1),
      xp = 20 * bhRefXp(bhReqL(t));
    for (const [k, n] of Object.entries(L)) "coins" === k ? gainCoins(n) : add(k, n);
    (gainXP("hunter", xp), (s.u = (s.u ?? bhUses(t)) - 1), (s.t0 = 0));
    const info = { h: s.h, xp: xp, left: s.u, max: bhUses(t), bait: s.bait };
    return (s.u <= 0 ? (b.slots[i] = null) : reset && bhSet(i, !0), Object.assign(L, { __info: info }));
  }),
  (bhTakeDown = function (i) {
    const b = BHS(),
      s = b.slots[i];
    if (!s?.h) return;
    let L = null;
    return (
      "full" === bhState(s) && (L = bhCollect(i, !1)),
      b.slots[i] && (b.slots[i].u ?? 1) >= bhUses(bhTier(s.h)) && add(s.h, 1),
      (b.slots[i] = null),
      L
    );
  }));
const bhLootIcon = (k) =>
    "coins" === k ? itemIcon("coins") : /^__gem/.test(k) ? itemIcon("ruby") : "__jw_ring" === k ? itemIcon("gold_ring") : itemIcon(k),
  bhLootName = (k) => ("coins" === k ? "Coins" : /^__gem/.test(k) ? "Cut gem" : "__jw_ring" === k ? "Ring" : ITEMS[k]?.name || k);
function bhLootShow(list) {
  const rows = list
    .map((L) => {
      const I = L.__info,
        items = Object.entries(L).filter(([k]) => "__info" !== k);
      return `<div class="bhl-house"><div class="bhl-h">${itemIcon(I.h)}<div><b>${esc(ITEMS[I.h].name)}</b><small>baited with ${esc(ITEMS[I.bait]?.name || "seed")} · ✨ +${fmt(Math.round(I.xp))} Trapping XP</small></div>\n      <span class="bhl-u ${I.left <= 0 ? "gone" : ""}">${I.left <= 0 ? "Worn out" : `${I.left}/${I.max} uses left`}</span></div>\n      <div class="bhl-grid">${items.map(([k, n]) => `<div class="bhl-it">${bhLootIcon(k)}<b>${fmt(n)}</b><small>${esc(bhLootName(k))}</small></div>`).join("")}</div>\n      ${I.left <= 0 ? '<p class="bhl-gone">This house fell apart after its last use. Hang a new one on the empty spot.</p>' : ""}</div>`;
    })
    .join("");
  openModal(
    `<div class="item-modal bhl"><h2>🐦 Bird house loot</h2>${rows}<button class="btn big vg-ok" data-act="bh-open">Back to bird houses</button></div>`,
  );
  try {
    SFX.play("rare");
  } catch (e) {}
}
((bhHTML = function () {
  const b = BHS(),
    n = bhSlots(),
    owned = Object.keys(S.bank || {})
      .filter((id) => bhTier(id) && have(id) > 0)
      .sort((a, b2) => bhTier(b2) - bhTier(a)),
    nests = Object.keys(S.bank || {}).filter((id) => ITEMS[id]?.nest && have(id) > 0);
  if (!owned.length && !b.slots.some((s) => s?.h))
    return `<div class="bh-wrap"><h2>🐦 Bird houses</h2><div class="bh-empty">${bhImg("bird_house_1")}<p><b>You have no bird houses.</b></p><p class="muted">Carve one at the Woodworking bench (Bird houses &amp; beds tab): a <b>Wooden Bird House</b> takes 5 Logs at Woodworking 5. Hang it on a spot here and bait it. It fills with feathers, bird meat, nests and the odd shiny thing, and lasts ${BH_USES[0]} fills before it falls apart.</p></div><button class="btn" data-act="close">Close</button></div>`;
  const cells = Array.from({ length: n }, (_, i) => {
      const s = b.slots[i],
        st = bhState(s);
      if ("none" === st)
        return `<div class="bh-slot bhs-none"><div class="bh-pic bh-ghost">${bhImg("bird_house_1")}</div><b>Empty spot</b>${owned.length ? `<small class="muted">Hang a house:</small><div class="bh-pick">${owned.map((id) => `<button class="btn small" data-act="bh-place" data-i="${i}" data-id="${id}" ${(LV.hunter || 1) < bhReqL(bhTier(id)) ? "disabled" : ""}>${itemIcon(id)} ${ITEMS[id].name.replace(" Bird House", "")} <small>×${have(id)} · ${bhUses(bhTier(id))} uses</small></button>`).join("")}</div>` : '<small class="muted">Carve a house at the Woodworking bench.</small>'}</div>`;
      const t = bhTier(s.h),
        max = bhUses(t),
        u = s.u ?? max,
        pips = `<div class="bh-pips" title="${u}/${max} uses left">${Array.from({ length: max }, (_, k) => `<i class="${k < u ? "on" : ""}"></i>`).join("")}</div>`,
        left = s.t0 ? Math.max(0, s.t0 + BH_FILL - Date.now()) : 0,
        pct = s.t0 ? Math.min(100, 100 - (100 * left) / BH_FILL) : 0,
        nx = bhBaitItems(s.bk || "seed")[0],
        bait = `<div class="bh-bait"><small class="muted">${"idle" === st ? "Bait" : "Next bait"}: ${nx ? `${itemIcon(nx)} ${esc(ITEMS[nx].name)}` : '<b class="bad">none left</b>'}</small>${((
          i,
          s,
        ) =>
          `<div class="bh-baits">${BH_BAIT.map(([k, ic, nm, q]) => {
            const c = bhBaitItems(k).reduce((t, id) => t + have(id), 0);
            return `<button class="bh-bt ${(s.bk || "seed") === k ? "on" : ""} ${c ? "" : "none"}" data-act="bh-bait" data-i="${i}" data-id="${k}" title="${nm}: loot ×${q}">${ic}<small>${c ? fmt(c) : "0"}</small></button>`;
          }).join("")}</div>`)(i, s)}</div>`,
        body =
          "full" === st
            ? `<button class="btn big vg-ok" data-act="bh-collect" data-i="${i}">Collect</button>${bait}`
            : "filling" === st
              ? `<div class="bh-bar"><i style="width:${pct.toFixed(1)}%"></i></div><small>${itemIcon(s.bait)} ${esc(ITEMS[s.bait]?.name || "")} · ${Math.ceil(left / 6e4)} min left</small>${bait}`
              : `${bait}<button class="btn" data-act="bh-set" data-i="${i}" ${nx ? "" : "disabled"}>Bait it</button>`;
      return `<div class="bh-slot bhs-${st}"><div class="bh-pic">${bhImg(s.h)}${"full" === st ? '<span class="bh-full">FULL</span>' : ""}</div><b>${ITEMS[s.h].name}</b>${pips}<small class="muted">${u}/${max} uses left</small>${body}<button class="btn ghost small" data-act="bh-down" data-i="${i}">Take down</button></div>`;
    }).join(""),
    full = b.slots.filter((s) => "full" === bhState(s)).length;
  return `<div class="bh-wrap"><h2>🐦 Bird houses</h2>\n    <p class="small muted">${n} spot${n > 1 ? "s" : ""} (another every 20 Trapping levels, up to 5). A house stays up until it wears out: ${BH_USES.map((x, k) => `${BH_WOOD[k][1]} ${x}`).join(", ")} fills. Each fill takes one bait and 20 minutes, online or offline. Better bait, better loot: 🌱 seeds ×1, 🍞 bread ×1.35, 🐟 cooked fish ×1.7.</p>\n    ${full > 1 ? `<button class="btn big vg-ok" data-act="bh-all">Collect all (${full})</button>` : ""}<div class="bh-grid">${cells}</div>\n    ${nests.length ? `<div class="bh-nests"><b>🪺 Nests</b>${nests.map((id) => `<div class="bh-nrow">${itemIcon(id)}<span>${ITEMS[id].name} ×${fmt(have(id))}</span><button class="btn small" data-act="bh-search" data-id="${id}">Search</button><button class="btn small" data-act="bh-search-all" data-id="${id}">All</button></div>`).join("")}</div>` : ""}\n    <button class="btn" data-act="close">Close</button></div>`;
}),
  window.addEventListener(
    "click",
    (e) => {
      const x = e.target.closest?.('[data-act="bh-collect"],[data-act="bh-all"],[data-act="bh-bait"],[data-act="bh-down"]');
      if (!x) return;
      e.stopImmediatePropagation();
      const a = x.dataset.act,
        i = +x.dataset.i,
        b = BHS();
      if ("bh-bait" === a) {
        const s = b.slots[i];
        s && ((s.bk = x.dataset.id), !s.t0 && bhBaitItems(s.bk).length && bhSet(i));
      } else if ("bh-collect" === a) {
        const L = bhCollect(i);
        if (L) return bhLootShow([L]);
      } else if ("bh-all" === a) {
        const out = [];
        if (
          (b.slots.forEach((s, k) => {
            const L = "full" === bhState(s) && bhCollect(k);
            L && out.push(L);
          }),
          out.length)
        )
          return bhLootShow(out);
      } else if ("bh-down" === a) {
        const L = bhTakeDown(i);
        if (L) return bhLootShow([L]);
      }
      const m = document.querySelector("#modal .bh-wrap");
      (m && (m.outerHTML = bhHTML()), (UI.force = !0));
    },
    !0,
  ));
try {
  for (const s of BHS().slots || []) s?.h && ((s.u ??= bhUses(bhTier(s.h))), (s.bk ||= "seed"));
} catch (e) {}
((load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      for (const s of BHS().slots || []) s?.h && ((s.u ??= bhUses(bhTier(s.h))), (s.bk ||= "seed"));
    } catch (e) {}
    return r;
  })(load)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.bh-bait{margin-top:6px;padding-top:5px;border-top:1px dashed rgba(232,192,96,.3)}.bh-bait .ico{width:16px;height:16px;vertical-align:middle}.bh-pips{display:flex;gap:2px;justify-content:center;margin:3px 0 1px}.bh-pips i{width:8px;height:8px;border-radius:2px;background:rgba(0,0,0,.45);border:1px solid #6a5530}.bh-pips i.on{background:#7ed957;border-color:#3f9a2a}\n.bh-baits{display:flex;gap:4px;justify-content:center;margin:4px 0}.bh-bt{display:flex;flex-direction:column;align-items:center;min-width:40px;padding:3px 4px;border-radius:8px;border:1px solid #6a5530;background:rgba(0,0,0,.35);color:inherit;font-size:1rem}.bh-bt small{font-size:.58rem;opacity:.8}.bh-bt.on{border-color:#e8c060;background:rgba(232,192,96,.22);box-shadow:0 0 0 1px #e8c060 inset}.bh-bt.none{opacity:.45}\n.bh-slot small .ico{width:16px;height:16px;vertical-align:middle}\n.bhl-house{background:rgba(0,0,0,.25);border:1px solid #6a5530;border-radius:14px;padding:10px;margin-bottom:8px}\n.bhl-h{display:flex;align-items:center;gap:10px}.bhl-h .ico{width:40px;height:40px}.bhl-h>div{flex:1;min-width:0;display:flex;flex-direction:column}.bhl-h small{font-size:.7rem;opacity:.8}\n.bhl-u{font-size:.7rem;font-weight:700;background:rgba(126,217,87,.15);border:1px solid #3f9a2a;border-radius:8px;padding:2px 7px;white-space:nowrap}.bhl-u.gone{background:rgba(220,80,60,.18);border-color:#a03a2a;color:#ffb0a0}\n.bhl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px;margin-top:8px}.bhl-it{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.04);border-radius:10px;padding:6px 2px;animation:bhlin .35s ease-out both}.bhl-it .ico{width:36px;height:36px}.bhl-it b{font-size:.9rem;color:#ffd76a}.bhl-it small{font-size:.6rem;opacity:.8;text-align:center}\n.bhl-it:nth-child(2){animation-delay:.08s}.bhl-it:nth-child(3){animation-delay:.16s}.bhl-it:nth-child(4){animation-delay:.24s}.bhl-it:nth-child(5){animation-delay:.32s}\n@keyframes bhlin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}\n.bhl-gone{font-size:.72rem;color:#ffb0a0;margin:6px 0 0}"),
      document.head.appendChild(s));
  })());
//# sourceURL=birdhouses2.js
