"use strict";
const CV_TOWNS = [
  { id: "market", icon: "🏘️", name: "Market Town", min: 5, mult: 1, desc: "Just down the road. Usual prices." },
  { id: "saltmarsh", icon: "⚓", name: "Saltmarsh", min: 30, mult: 1.05, desc: "A fishing village half an hour away." },
  { id: "deepforge", icon: "⛏️", name: "Deepforge", min: 60, mult: 1.1, desc: "A mining colony an hour away." },
  { id: "timberwatch", icon: "🪓", name: "Timberwatch", min: 120, mult: 1.15, desc: "A lumber camp two hours away." },
  { id: "herbal", icon: "🌿", name: "Herbalist's Rest", min: 240, mult: 1.2, desc: "A herb village four hours away." },
  { id: "capital", icon: "🏰", name: "The Capital", min: 480, mult: 1.3, desc: "The big city, eight hours away." },
  { id: "harbour", icon: "🌊", name: "Far Harbour", min: 720, mult: 1.4, desc: "A long voyage: twelve hours, best prices." },
];
item("cv_horn", "Caravan Horn", 0, {
  cat: "misc",
  emoji: "📯",
  untradeable: !0,
  desc: "Blow it on the Caravan screen and one wagon on the road is back at once.",
});
const CV_TOWN = Object.fromEntries(CV_TOWNS.map((t) => [t.id, t])),
  CV_GROUP_NAME = {
    fish: "fish & food",
    ore: "ores & bars",
    wood: "logs, bows & arrows",
    herb: "herbs, potions & crops",
    gear: "weapons, armour & tools",
    rare: "drops, gems & rarities",
  },
  CV_SLOTS = [8, 12, 16, 24],
  CV_SLOT_COST = [5e3, 3e4, 15e4],
  CV_WAGONS = [1, 2, 3, 4],
  CV_WAGON_COST = [1e6, 1e7, 5e7],
  CV_ORDER_MULT = 1.25,
  CV = () => (S.cv ||= { chest: {}, trips: [], slv: 0, wlv: 0, order: {}, town: "market" });
function cvGroup(id) {
  const it = ITEMS[id];
  if (!it) return "other";
  const c = it.cat;
  return /bow\b|bow_|shortbow|longbow|plank|bowstring|arrow_shaft/.test(id) || "ammo" === c || "log" === c
    ? "wood"
    : "fish" === c || "food" === c
      ? "fish"
      : "ore" === c || "bar" === c
        ? "ore"
        : "herb" === c || "potion" === c || "farm" === c
          ? "herb"
          : "gear" === c || "tool" === c
            ? "gear"
            : "drop" === c || "gem" === c || "misc" === c
              ? "rare"
              : "other";
}
const CV_REP = [0, 1e4, 5e4, 2e5, 75e4, 25e5],
  CV_REP_SHOW = [0.35, 0.5, 0.65, 0.8, 0.9, 1];
function cvRepLv(town) {
  const v = (S.cv?.rep || {})[town] || 0;
  let L = 0;
  for (; L < 5 && v >= CV_REP[L + 1];) L++;
  return L;
}
const cvRate = (town) => (CV_TOWN[town]?.mult ?? 1) * (1 + 0.05 * cvRepLv(town)),
  cvPrice = (town, id) => Math.max(1, Math.floor(sellPrice(id) * cvRate(town))),
  cvSlots = () => CV_SLOTS[CV().slv] || 8,
  cvWagons = () => CV_WAGONS[CV().wlv] || 1,
  cvFree = () => cvWagons() - CV().trips.length,
  CV_CT_MULT = 1.5;
function cvContract(town) {
  const C = CV();
  C.ct ||= {};
  let k = C.ct[town];
  if (k && ITEMS[k.id] && k.got < k.q) return k;
  const taken = new Set(
      Object.entries(C.ct)
        .filter(([t, x]) => t !== town && x)
        .map(([, x]) => x.id),
    ),
    cands = [];
  for (const sk of SKILL_ORDER) {
    if (COMBAT_SKILLS.includes(sk) || "bosshunter" === sk || "prayer" === sk) continue;
    const L = LV[sk] || 1;
    let best = null;
    for (const st of SKILL_STATIONS[sk] || [])
      for (const a of STATION_ACTIONS[st] || []) {
        if (!a || a.retired || a.hx || (a._s || 0) > 0 || (a._L ?? a.lvl) > L || (a._L ?? a.lvl) < L - 25) continue;
        const id = a.spot ? a.spot[0][0] : 1 === Object.keys(a.out || {}).length ? Object.keys(a.out)[0] : null,
          it = id && ITEMS[id];
        it &&
          !it.slot &&
          sellPrice(id) > 0 &&
          !/burnt|seed|essence|nest/.test(id) &&
          !taken.has(id) &&
          (!best || (a._L ?? a.lvl) > best.lvl) &&
          (best = { id: id, lvl: a._L ?? a.lvl, sk: sk });
      }
    best && cands.push(best);
  }
  if (cands.length) {
    cands.sort((x, y) => (LV[y.sk] || 1) - (LV[x.sk] || 1));
    const ti = CV_TOWNS.findIndex((t) => t.id === town),
      best = cands[((C.ctN || 0) + 3 * ti) % cands.length],
      q0 = 5e4 / Math.max(1, sellPrice(best.id)),
      q = Math.max(100, Math.min(5e3, q0 >= 1e3 ? 500 * Math.round(q0 / 500) : 50 * Math.round(q0 / 50)));
    return (C.ct[town] = { id: best.id, q: q, got: 0, sk: best.sk });
  }
  return null;
}
const cvStackValue = (town, id, q) => {
    let v = sellPrice(id) * q * cvRate(town);
    const k = CV().ct?.[town];
    if (k && k.id === id && k.got < k.q) {
      const on = Math.min(q, k.q - k.got);
      v += sellPrice(id) * on * cvRate(town) * 0.5;
    }
    return Math.floor(v + 1e-6);
  },
  cvChestValue = (town) => Object.entries(CV().chest).reduce((a, [id, q]) => a + (ITEMS[id] ? cvStackValue(town, id, q) : 0), 0),
  fmtMin = (m) => (m < 60 ? `${m} min` : `${(m / 60) % 1 ? (m / 60).toFixed(1) : m / 60} h`),
  fmtLeft = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1e3)),
      h = Math.floor(s / 3600),
      m = Math.floor((s % 3600) / 60),
      x = s % 60;
    return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}:${String(x).padStart(2, "0")}`;
  };
function cvAdd(id, q, quiet) {
  const C = CV(),
    it = ITEMS[id];
  return it && "coins" !== id
    ? S.locked?.[id]
      ? (quiet || toast(`${it.name} is locked. Unlock it first.`, "warn"), 0)
      : (q = Math.min(q, have(id))) <= 0
        ? 0
        : !C.chest[id] && Object.keys(C.chest).length >= cvSlots()
          ? (quiet || toast(`📦 The chest is full (${cvSlots()} item types). Send the caravan, or take something out.`, "warn"), 0)
          : (remove(id, q),
            (C.chest[id] = (C.chest[id] || 0) + q),
            quiet || toast(`📦 ${fmt(q)} × ${it.name} added to the caravan chest.`),
            q)
    : 0;
}
function cvTake(id) {
  const C = CV(),
    q = C.chest[id];
  q && (delete C.chest[id], add(id, q));
}
((sell = function (id, q) {
  return cvAdd(id, q);
}),
  (geSell = function (id, q) {
    return cvAdd(id, q);
  }),
  (quickSell = function (kind) {
    let n = 0,
      k = 0;
    for (const id of Object.keys(S.bank)) {
      const it = ITEMS[id];
      if (!it || S.locked[id]) continue;
      if (
        !("ore" === kind
          ? "ore" === it.cat || "bar" === it.cat
          : "log" === kind
            ? "log" === it.cat
            : "drop" === kind
              ? "drop" === it.cat
              : "gem" === kind
                ? "gem" === it.cat
                : "fish" === kind
                  ? "fish" === it.cat
                  : "smith" === kind
                    ? ("gear" === it.cat || "tool" === it.cat) && it.tier && it.tier < 7
                    : "junk" === kind && ("burnt_fish" === id || "ashes" === id))
      )
        continue;
      const g = cvAdd(id, have(id), !0);
      g && ((n += g), k++);
    }
    toast(n ? `📦 Loaded ${fmt(n)} items (${k} types) into the chest.` : "Nothing to load (or the chest is full).", n ? "" : "warn");
  }),
  (geBuy = function () {
    toast("🐪 Order it by caravan instead (Caravan tab).", "warn");
  }),
  (autoSupplyTick = function () {}),
  (autoSellNow = function () {
    const e = S.autosell;
    if (e && "undefined" != typeof AS_BASE && AS_BASE)
      for (const id in e) {
        if (!e[id] || S.locked?.[id]) continue;
        const s = Math.max(0, have(id) - (AS_BASE[id] || 0));
        s > 0 && cvAdd(id, s, !0) && (AS_BASE[id] = have(id));
      }
  }));
let CV_STOCK = null;
function cvStock(town) {
  if (!CV_STOCK) {
    CV_STOCK = {};
    const seen = {},
      put = (t, id, price) => {
        ITEMS[id] &&
          !(seen[t] ||= new Set()).has(id) &&
          (seen[t].add(id), (CV_STOCK[t] ||= []).push({ id: id, price: Math.max(1, Math.ceil(price)) }));
      };
    for (const c of ["tools", "food", "supplies", "magic", "ranged"]) for (const x of SHOP[c] || []) put("market", x.id, x.price);
    for (const x of SHOP.seeds || []) put("herbal", x.id, x.price);
    for (const x of SHOP.gear || []) put("capital", x.id, x.price);
    const g2t = { fish: "saltmarsh", ore: "deepforge", wood: "timberwatch", herb: "herbal", gear: "capital", rare: "harbour" };
    for (const id of GE_ITEMS) {
      const t = g2t[cvGroup(id)];
      t && put(t, id, 1.25 * ITEMS[id].value);
    }
    for (const t in CV_STOCK) CV_STOCK[t].sort((a, b) => a.price - b.price);
  }
  const all = CV_STOCK[town] || [],
    rl = cvRepLv(town),
    show = "market" === town ? all.length : Math.max(1, Math.ceil(all.length * CV_REP_SHOW[rl]));
  let L = all.slice(0, show).map((x) => ({ id: x.id, price: cvBuyPrice(x, rl) }));
  return (S.iron && "function" == typeof ironShopOk && (L = L.filter((x) => ironShopOk(x.id))), L);
}
const cvBuyPrice = (x, rl = 0) =>
    Math.max(
      Math.ceil(x.price * (1 - 0.05 * rl)),
      Math.ceil(sellPrice(x.id) * (Object.values(CV().ct || {}).some((k) => k?.id === x.id) ? 2.7 : 1.8)),
    ),
  cvOrderCost = (town) =>
    Object.entries(CV().order).reduce((a, [id, q]) => a + (cvStock(town).find((x) => x.id === id)?.price || 0) * q, 0);
function cvSend(town) {
  const C = CV(),
    T = CV_TOWN[town];
  if (!T) return;
  if (cvFree() <= 0) return toast("🐪 All your wagons are on the road.", "warn");
  try {
    cvContract(town);
  } catch (e) {}
  const items = { ...C.chest },
    gold = cvChestValue(town),
    order = {};
  for (const [id, q] of Object.entries(C.order)) q > 0 && cvStock(town).some((x) => x.id === id) && (order[id] = q);
  const cost = Object.entries(order).reduce((a, [id, q]) => a + cvStock(town).find((x) => x.id === id).price * q, 0);
  if (!Object.keys(items).length && !Object.keys(order).length)
    return toast("📦 The chest is empty: load something to sell, or order goods.", "warn");
  if (cost > S.coins) return toast(`🪙 Your orders cost ${fmt(cost)}; you have ${fmt(Math.floor(S.coins))}.`, "warn");
  ((S.coins -= cost), (C.chest = {}), (C.order = {}));
  const r0 = cvRepLv(town);
  (C.rep ||= {})[town] = (C.rep[town] || 0) + gold + cost;
  try {
    const k = cvContract(town),
      sold = k && (items[k.id] || 0);
    if (k && sold > 0 && ((k.got += sold), k.got >= k.q)) {
      const nx = CV_REP[Math.min(5, cvRepLv(town) + 1)] || CV_REP[5],
        bonus = Math.round(0.15 * nx);
      ((C.rep[town] += bonus),
        (C.ctN = (C.ctN || 0) + 1),
        delete C.ct[town],
        setTimeout(
          () =>
            toast(
              `📜 ${T.name} contract filled: ${fmt(k.q)} ${ITEMS[k.id].name}! +🤝${fmt(bonus)} friendship. They've posted a new one.`,
              "rare",
              6e3,
            ),
          300,
        ));
    }
  } catch (e) {}
  cvRepLv(town) > r0 &&
    setTimeout(
      () =>
        toast(
          `🤝 ${T.name} friendship Lv ${cvRepLv(town)}: sells +${5 * cvRepLv(town)}%, orders ${5 * cvRepLv(town)}% cheaper, more goods to order.`,
          "rare",
          6e3,
        ),
      600,
    );
  const dep = now();
  (C.trips.push({ town: town, dep: dep, ret: dep + 6e4 * T.min, gold: gold, items: items, order: order, cost: cost }),
    (S.lifetime.caravans = (S.lifetime.caravans || 0) + 1),
    toast(
      `🐪 Caravan off to ${T.name}: back in ${fmtMin(T.min)} with about 🪙${fmt(gold)}${Object.keys(order).length ? " and your order" : ""}.`,
      "",
      4500,
    ),
    SFX.play("coin"));
}
function cvCheck() {
  const C = S?.cv;
  if (!C?.trips?.length) return;
  const t = now(),
    back = C.trips.filter((x) => x.ret <= t);
  if (back.length) {
    C.trips = C.trips.filter((x) => x.ret > t);
    for (const x of back) {
      gainCoins(x.gold);
      const got = [];
      for (const [id, q] of Object.entries(x.order || {})) ITEMS[id] && (add(id, q), got.push(`${fmt(q)} × ${ITEMS[id].name}`));
      S.lifetime.caravanGold = (S.lifetime.caravanGold || 0) + x.gold;
      const T = CV_TOWN[x.town],
        msg = `🐪 Back from ${T?.name || x.town}: 🪙${fmt(x.gold)}${got.length ? " · " + got.join(", ") : ""}`;
      OFF ? OFFLOG.push(msg) : (toast(msg, "rare", 5e3), SFX.play("coin"));
    }
    UI.force = !0;
  }
}
function cvRepBox(town) {
  const L = cvRepLv(town),
    v = (CV().rep || {})[town] || 0,
    T = CV_TOWN[town],
    all = CV_STOCK && CV_STOCK[town] ? CV_STOCK[town].length : 0,
    nextShow = "market" === town || L >= 5 ? 0 : Math.max(0, Math.ceil(all * CV_REP_SHOW[L + 1]) - Math.ceil(all * CV_REP_SHOW[L])),
    pct = L >= 5 ? 100 : Math.round((100 * (v - CV_REP[L])) / (CV_REP[L + 1] - CV_REP[L]));
  return `<div class="cv-rep"><div class="row-between"><b>🤝 ${T.name} friendship Lv ${L}/5</b><small class="muted">${L >= 5 ? "best friends" : `🪙${fmt(v)} / ${fmt(CV_REP[L + 1])} traded`}</small></div><span class="ch-bar"><i style="width:${pct}%"></i></span>\n    <small class="muted">Now: sells +${5 * L}% · orders −${5 * L}%${L < 5 ? ` · next Lv: +${5 * (L + 1)}% / −${5 * (L + 1)}%${nextShow ? `, +${nextShow} goods to order` : ""}` : ""}. Everything you sell or order here counts.</small>${(() => {
    const k = cvContract(town);
    if (!k) return "";
    const pct = Math.round((100 * k.got) / k.q);
    return `<div class="cv-ct"><b>📜 Contract: ${fmt(k.q)} ${ITEMS[k.id].name}</b> <span class="cb-green">pays ×1.5 here</span><span class="ch-bar"><i style="width:${pct}%"></i></span><small class="muted">${fmt(k.got)}/${fmt(k.q)} delivered · ${SKILLS[k.sk]?.name || ""} · filling it gives a big friendship boost, then they post a new one.</small></div>`;
  })()}</div>`;
}
function cvView() {
  const C = CV(),
    chest = Object.entries(C.chest),
    town = CV_TOWN[C.town] ? C.town : "market",
    T = CV_TOWN[town],
    trips = C.trips
      .map((x, ti) => {
        const t = CV_TOWN[x.town];
        return `<div class="cv-trip"><span class="cv-ti">${t.icon}</span><span class="cv-tm"><b>On the road to ${t.name}</b><small>🪙${fmt(x.gold)}${Object.keys(x.order || {}).length ? ` · ${Object.keys(x.order).length} order${Object.keys(x.order).length > 1 ? "s" : ""}` : ""}</small><i class="cv-bar"><i data-cv-bar="${x.dep}|${x.ret}"></i></i></span><b class="cv-left" data-cv-left="${x.ret}">${fmtLeft(x.ret - now())}</b>${have("cv_horn") ? `<button class="btn small cv-rush" data-act="cv-rush" data-id="${ti}" title="Blow a Caravan Horn (${fmt(have("cv_horn"))}): this wagon is back now">📯</button>` : ""}</div>`;
      })
      .join(""),
    wag = `<div class="cv-wagons">${Array.from({ length: cvWagons() }, (_, i) => `<span class="${i < C.trips.length ? "out" : ""}">🐪</span>`).join("")}<small>${cvFree()} of ${cvWagons()} wagon${cvWagons() > 1 ? "s" : ""} free</small></div>`,
    chestHTML = chest.length
      ? chest
          .map(
            ([id, q]) =>
              `<div class="cv-it"><span class="cv-ic">${itemIcon(id)}</span><span class="cv-in"><b>${ITEMS[id]?.name || id}</b><small>${fmt(q)} × 🪙${fmt(sellPrice(id))}${1 !== cvRate(town) ? ` <span class="cb-green">×${cvRate(town).toFixed(2)}</span>` : ""} = 🪙${fmt(cvStackValue(town, id, q))}</small></span><button class="btn small" data-act="cv-take" data-id="${id}" title="Back to the bank">↩</button></div>`,
          )
          .join("")
      : '<small class="muted cv-empty">Empty. Add items from your bank (tap an item → Add to chest), or load a whole category:</small>',
    loaders = [
      ["ore", "Ores & bars"],
      ["log", "Logs"],
      ["fish", "Raw fish"],
      ["drop", "Bones & hides"],
      ["gem", "Gems"],
      ["junk", "Junk"],
    ]
      .map(([k, n]) => `<button class="chip" data-act="cv-load" data-id="${k}">${n}</button>`)
      .join(""),
    towns = CV_TOWNS.map((t) => {
      const v = cvChestValue(t.id);
      return `<button class="cv-town ${t.id === town ? "on" : ""}" data-act="cv-town" data-id="${t.id}"><span class="cv-tic">${t.icon}</span><span class="cv-tn"><b>${t.name}</b><small>${fmtMin(t.min)} · everything ×${cvRate(t.id).toFixed(2)} · 🤝 Lv ${cvRepLv(t.id)}</small></span><span class="cv-tv">${chest.length ? "🪙" + fmt(v) : ""}</span></button>`;
    }).join(""),
    stock = cvStock(town),
    q = (UI.cvQ || "").toLowerCase(),
    shown = stock.filter((x) => !q || (ITEMS[x.id].name || "").toLowerCase().includes(q)).slice(0, 40),
    ord = Object.entries(C.order).filter(([, n]) => n > 0),
    oc = cvOrderCost(town),
    orders =
      `<div class="cv-orders"><div class="row-between"><b>🛒 Order from ${T.name}</b><small class="muted">${stock.length} goods · paid when it leaves</small></div>` +
      (stock.length
        ? `<input id="cv-q" class="cv-q" type="search" placeholder="Search ${T.name}'s goods" value="${(UI.cvQ || "").replace(/"/g, "")}">` +
          (ord.length
            ? `<div class="cv-ord">${ord.map(([id, n]) => `<span class="cv-oc">${itemIcon(id)} ${fmt(n)} × ${ITEMS[id].name}<button data-act="cv-oset" data-id="${id}" data-n="0">✕</button></span>`).join("")}<small>Total 🪙${fmt(oc)}</small></div>`
            : "") +
          `<div class="cv-stock">${shown.map((x) => `<div class="cv-st"><span class="cv-ic">${itemIcon(x.id)}</span><span class="cv-in"><b>${ITEMS[x.id].name}</b><small>🪙${fmt(x.price)} each${C.order[x.id] ? ` · <b class="y">${fmt(C.order[x.id])} ordered</b>` : ""}</small></span><button class="btn small" data-act="cv-oadd" data-id="${x.id}" data-n="1">+1</button><button class="btn small" data-act="cv-oadd" data-id="${x.id}" data-n="10">+10</button><button class="btn small" data-act="cv-oadd" data-id="${x.id}" data-n="100">+100</button></div>`).join("") || '<small class="muted">No goods match.</small>'}</div>`
        : `<small class="muted">${S.iron ? "⚙️ Ironmen make their own: nothing here you can order." : "Nothing for sale here."}</small>`) +
      "</div>",
    sendBtn = `<button class="btn big cv-send" data-act="cv-send" ${cvFree() > 0 && (chest.length || ord.length) ? "" : "disabled"}>🐪 Send to ${T.name} · back in ${fmtMin(T.min)}${chest.length ? ` · 🪙${fmt(cvChestValue(town))}` : ""}${oc ? ` · orders −🪙${fmt(oc)}` : ""}</button>`,
    ups = `<div class="cv-ups">${null != CV_SLOT_COST[C.slv] ? `<button class="btn small" data-act="cv-up" data-id="slots" ${S.coins >= CV_SLOT_COST[C.slv] ? "" : "disabled"}>📦 Chest ${cvSlots()} → ${CV_SLOTS[C.slv + 1]} types · 🪙${fmt(CV_SLOT_COST[C.slv])}</button>` : '<small class="muted">📦 Biggest chest</small>'}${null != CV_WAGON_COST[C.wlv] ? `<button class="btn small" data-act="cv-up" data-id="wagons" ${S.coins >= CV_WAGON_COST[C.wlv] ? "" : "disabled"}>🐪 Wagon ${cvWagons() + 1} · 🪙${fmt(CV_WAGON_COST[C.wlv])}</button>` : '<small class="muted">🐪 All 4 wagons</small>'}</div>`;
  return `<div class="panel cv-head"><h2>🐪 Caravan</h2><small class="muted">Sell by caravan: quick trips pay the usual price, long trips pay more for what that town wants.</small>${wag}${trips}</div><div class="panel cv-chest"><div class="row-between"><h3>📦 Chest</h3><small class="muted">${chest.length}/${cvSlots()} item types</small></div><div class="cv-items">${chestHTML}</div><div class="chips cv-load">${loaders}</div></div><div class="panel cv-towns"><h3>🗺️ Where to?</h3><div class="cv-tl">${towns}</div><small class="muted cv-desc">${T.desc}</small>${cvRepBox(town)}${orders}${sendBtn}</div><div class="panel">${ups}</div>`;
}
((tickCore = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    try {
      cvCheck();
    } catch (e) {}
    return r;
  })(tickCore)),
  (VIEWS.caravan = () => rebrand(cvView())),
  (viewSig = ((orig) =>
    function () {
      if ("caravan" !== UI.view) return orig();
      const C = CV();
      return (
        "caravan|" +
        JSON.stringify([
          C.chest,
          C.order,
          C.town,
          C.slv,
          C.wlv,
          C.rep,
          C.trips.map((t) => t.ret),
          UI.cvQ || "",
          have("cv_horn"),
          S.iron ? 1 : 0,
          Math.floor(S.coins / 1e3),
        ])
      );
    })(viewSig)),
  (liveUpdate = ((orig) =>
    function () {
      const r = orig.apply(this, arguments);
      try {
        if ("caravan" === UI.view) {
          const t = now();
          (document.querySelectorAll("[data-cv-left]").forEach((e) => {
            e.textContent = fmtLeft(+e.dataset.cvLeft - t);
          }),
            document.querySelectorAll("[data-cv-bar]").forEach((e) => {
              const [a, b] = e.dataset.cvBar.split("|").map(Number);
              e.style.width = Math.min(100, ((t - a) / (b - a)) * 100).toFixed(1) + "%";
            }));
        }
      } catch (e) {}
      return r;
    })(liveUpdate)));
{
  const i = NAV.findIndex((n) => "shop" === n[0]);
  i >= 0 && (NAV[i] = ["caravan", "🐪", "Caravan"]);
}
go = ((orig) =>
  function (v, e) {
    return (("shop" !== v && "ge" !== v) || (v = "caravan"), orig.call(this, v, e));
  })(go);
try {
  (("shop" !== UI.view && "ge" !== UI.view) || (UI.view = "caravan"), renderNav());
} catch (e) {}
function capeFor(sk) {
  const L = SHOP.capes || [];
  return (
    L.find((x) => x.id === sk + "_cape") ||
    L.find((x) => {
      const r = ITEMS[x.id]?.req || {},
        k = Object.keys(r);
      return 1 === k.length && k[0] === sk;
    })
  );
}
((navAlerts = ((orig) =>
  function () {
    const r = orig.apply(this, arguments) || {};
    try {
      S.cv?.trips?.some((x) => x.ret <= now() + 6e4) && (r.caravan = 1);
    } catch (e) {}
    return r;
  })(navAlerts)),
  (openItemModal = ((orig) =>
    function (id) {
      const r = orig.apply(this, arguments);
      try {
        const m = document.getElementById("modal");
        if (!m) return r;
        (m.querySelectorAll("p.muted").forEach((p) => {
          p.innerHTML = p.innerHTML.replace(/ · GE 🪙[\d.,KMBT]+/, "");
        }),
          m.querySelectorAll("button").forEach((b) => {
            /Auto-sell/.test(b.textContent) && (b.innerHTML = b.innerHTML.replace(/Auto-sell/g, "Auto-chest"));
          }),
          m.querySelectorAll('[data-act="sell"]').forEach((b) => {
            const q = +b.dataset.q,
              all = q === have(id),
              small = b.querySelector("small");
            ((b.innerHTML = `📦 ${all ? "All" : q === have(id) - 1 ? "All but 1" : fmt(q)}<small>to chest</small>`),
              small && b.classList.remove("danger"));
          }),
          m.querySelectorAll('[data-act="ge-x"]').forEach((b) => {
            if ("buy" === b.dataset.mode) {
              const t = CV_TOWNS.find((t) => cvStock(t.id).some((x) => x.id === id));
              t ? ((b.dataset.act = "cv-find"), (b.dataset.town = t.id), (b.textContent = `🐪 Order from ${t.name}`)) : b.remove();
            } else b.remove();
          }),
          S.cv?.chest?.[id] &&
            m
              .querySelector(".row-btns, .item-modal")
              ?.insertAdjacentHTML(
                "beforeend",
                `<small class="muted cv-inchest">📦 ${fmt(S.cv.chest[id])} already in the caravan chest.</small>`,
              ));
      } catch (e) {}
      return r;
    })(openItemModal)),
  (VIEWS.skill = ((orig) =>
    function () {
      const h = orig.apply(this, arguments);
      try {
        const c = capeFor(UI.skill),
          show = [c, (SHOP.capes || []).find((x) => "totality_cape" === x.id)].filter(
            (x) => x && ITEMS[x.id] && reqOk(ITEMS[x.id].req) && !have(x.id) && !Object.values(S.equip).includes(x.id),
          );
        return show.length
          ? h +
              `<div class="panel cape-claim">${show.map((x) => `<div class="row-between"><span>${itemIcon(x.id)} <b>${ITEMS[x.id].name}</b> <small class="muted">earned</small></span><button class="btn" data-act="cape-claim" data-id="${x.id}" ${S.coins >= x.price ? "" : "disabled"}>Claim · 🪙${fmt(x.price)}</button></div>`).join("")}</div>`
          : h;
      } catch (e) {
        return h;
      }
    })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest('[data-act^="cv-"],[data-act="cape-claim"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = b.dataset.act,
        C = CV(),
        id = b.dataset.id;
      if ("cv-take" === a) cvTake(id);
      else if ("cv-load" === a) quickSell(id);
      else if ("cv-town" === a) ((C.town = id), (UI.cvQ = ""));
      else if ("cv-oadd" === a) C.order[id] = (C.order[id] || 0) + +b.dataset.n;
      else if ("cv-oset" === a) +b.dataset.n ? (C.order[id] = +b.dataset.n) : delete C.order[id];
      else if ("cv-send" === a) cvSend(C.town);
      else if ("cv-rush" === a) {
        const x = C.trips[+id];
        x && remove("cv_horn", 1) && ((x.ret = now()), S.tut && (S.tut.rushed = 1), cvCheck());
      } else {
        if ("cv-find" === a) return (closeModal(), (C.town = b.dataset.town), (UI.cvQ = ITEMS[id]?.name || ""), void go("caravan"));
        if ("cv-up" === a) {
          const isS = "slots" === id,
            cost = isS ? CV_SLOT_COST[C.slv] : CV_WAGON_COST[C.wlv];
          if (null == cost || S.coins < cost) return toast("You don't have enough coins.", "warn");
          ((S.coins -= cost),
            isS ? C.slv++ : C.wlv++,
            toast(
              isS ? `📦 Bigger chest: ${cvSlots()} item types.` : `🐪 A new wagon: ${cvWagons()} caravans can travel at once.`,
              "rare",
            ));
        } else if ("cape-claim" === a) {
          const x = (SHOP.capes || []).find((x) => x.id === id);
          x && buy(id, 1, x.price);
        }
      }
      if ("cv-town" === a) for (const k of Object.keys(C.order)) cvStock(C.town).some((x) => x.id === k) || delete C.order[k];
      ((UI.force = !0), render());
    },
    !0,
  ),
  document.addEventListener("input", (e) => {
    const t = e.target;
    "cv-q" === t.id &&
      ((UI.cvQ = t.value),
      clearTimeout(UI._cvT),
      (UI._cvT = setTimeout(() => {
        ((UI.force = !0), render());
        const n = document.getElementById("cv-q");
        n && (n.focus(), n.setSelectionRange(n.value.length, n.value.length));
      }, 250)));
  }));
{
  const st = document.createElement("style");
  ((st.textContent =
    "\n.cv-ct{margin-top:8px;padding-top:6px;border-top:1px dashed rgba(200,154,58,.35)}\n.cv-rep{margin:8px 0;padding:8px;border:1px solid rgba(200,154,58,.35);border-radius:10px;background:rgba(14,19,29,.45)}.cv-rep small{display:block}.cv-rep .ch-bar{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden;margin:4px 0}.cv-rep .ch-bar i{display:block;height:100%;background:#ffd86a}\n.cv-head h2{margin:0 0 2px}.cv-wagons{display:flex;align-items:center;gap:4px;margin-top:8px;font-size:1.3rem}.cv-wagons span.out{opacity:.3}.cv-wagons small{font-size:.74rem;color:var(--muted);margin-left:6px}\n.cv-trip{display:flex;align-items:center;gap:10px;margin-top:8px;padding:7px 10px;border-radius:10px;background:rgba(0,0,0,.25)}.cv-ti{font-size:1.4rem}.cv-tm{flex:1;min-width:0;display:flex;flex-direction:column}.cv-tm small{font-size:.72rem;color:var(--muted)}\n.cv-bar{display:block;height:5px;border-radius:3px;background:rgba(0,0,0,.4);margin-top:4px;overflow:hidden}.cv-bar>i{display:block;height:100%;background:var(--orange);width:0}\n.cv-left{font-variant-numeric:tabular-nums;color:var(--yellow)}\n.cv-items{display:flex;flex-direction:column;gap:4px;margin:6px 0}.cv-it,.cv-st{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:9px;background:rgba(0,0,0,.2)}\n.cv-ic svg{width:26px;height:26px}.cv-ic{flex:none;display:flex}.cv-in{flex:1;min-width:0;display:flex;flex-direction:column}.cv-in b{font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cv-in small{font-size:.72rem;color:var(--muted)}\n.cv-empty{display:block;padding:4px 2px}.cv-load{margin-top:4px;flex-wrap:wrap}\n.cv-tl{display:flex;flex-direction:column;gap:5px;margin:6px 0}\n.cv-town{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.2);color:inherit;text-align:left;cursor:pointer}\n.cv-town.on{border-color:var(--orange);background:rgba(255,160,60,.12)}.cv-tic{font-size:1.4rem}.cv-tn{flex:1;min-width:0;display:flex;flex-direction:column}.cv-tn small{font-size:.72rem;color:var(--muted)}.cv-tv{font-weight:700;color:var(--yellow);font-variant-numeric:tabular-nums;white-space:nowrap}\n.cv-desc{display:block;margin:2px 0 8px}\n.cv-orders{margin:6px 0 10px;padding:8px;border-radius:10px;background:rgba(0,0,0,.18)}.cv-q{width:100%;box-sizing:border-box;margin:6px 0;padding:8px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.15);background:rgba(0,0,0,.3);color:inherit;font:inherit}\n.cv-ord{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin:4px 0}.cv-oc{display:inline-flex;align-items:center;gap:4px;font-size:.74rem;padding:2px 4px 2px 8px;border-radius:999px;background:rgba(255,184,74,.2)}.cv-oc svg{width:16px;height:16px}.cv-oc button{border:0;background:none;color:inherit;cursor:pointer}\n.cv-ord small{font-size:.74rem;color:var(--yellow)}.cv-stock{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow-y:auto}\n.cv-send{width:100%;margin-top:4px}.cv-ups{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.cv-inchest{display:block;margin-top:6px}\n.autosup{display:none!important}\n.cape-claim{display:flex;flex-direction:column;gap:6px}.cape-claim svg{width:22px;height:22px;vertical-align:middle}"),
    document.head.appendChild(st));
}
simulateOffline = ((orig) =>
  function () {
    const r = orig.apply(this, arguments);
    try {
      cvCheck();
    } catch (e) {}
    return r;
  })(simulateOffline);
//# sourceURL=caravan.js
