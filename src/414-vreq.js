"use strict";
// v14.71: Village requests. Three villagers post small orders: one item from each of their house's two skills.
// Fixed numbers: amounts by recipe level band, coins = 2 x item value, Research Notes on 1 in 4 requests. No XP.
const VR_SLOTS = 3,
  VR_WAIT = 20 * 60e3, // a filled request's slot gets a new one after 20 minutes
  VR_SWAP = 60 * 60e3, // swapping a request leaves the slot empty for 1 hour
  VR_NOTES = 4, // 1 in 4 requests also pay Research Notes
  VR_BIG = 10, // 1 in 10 requests is a Big order: 4x the amount, 3x item value in coins, Research Notes always
  VR_QTY = [
    [30, 25],
    [60, 15],
    [999, 10],
  ], // recipe level below 30: 25, below 60: 15, else 10
  VR_WHO = {
    forge: "Hilda the smith",
    lodge: "Oswin the carpenter",
    dock: "Marta the fishwife",
    farm: "Edda the farmer",
    works: "Pip the artisan",
    den: "Rook the trapper",
    sanct: "Sister Ione",
    lab: "Morv the warlock",
  };
const vrS = () => {
  const v = (S.vreq ||= { list: [], wait: [], done: 0 });
  (v.list ||= []), (v.wait ||= []);
  return v;
};
function vrSkills(h) {
  const out = [];
  for (const st of h[3]) {
    const sk = STATIONS[st]?.skill;
    sk && !out.includes(sk) && out.push(sk);
  }
  return out;
}
function vrPickItem(sk, avoid) {
  const L = LV[sk] || 1,
    c = [];
  for (const st of Object.keys(STATIONS)) {
    if (STATIONS[st]?.skill !== sk) continue;
    for (const a of STATION_ACTIONS[st] || []) {
      if (!a || a.retired || a._lock || a.variantOf || !(a.lvl <= L)) continue;
      const o = Object.keys(a.out || {}).filter((k) => !/burnt/.test(k));
      !o.length && a.spot?.[0]?.[0] && o.push(a.spot[0][0]);
      if (!o.length) continue;
      const id = o[0],
        it = ITEMS[id];
      if (!it || it.retired || it.slot || it.cosmetic || "tool" === it.cat || "gear" === it.cat || !(it.value > 0) || avoid.includes(id)) continue;
      c.push([id, a.lvl]);
    }
  }
  if (!c.length) return null;
  c.sort((x, y) => y[1] - x[1]);
  const top = c.slice(0, Math.max(1, Math.ceil(c.length / 2))), // the better half of what you can make
    [id, lv] = top[Math.floor(rnd() * top.length)];
  return [id, VR_QTY.find((b) => lv < b[0])[1]];
}
function vrNew() {
  const v = vrS(),
    used = v.list.filter(Boolean).map((r) => r.h),
    pool = HX_HOUSES.filter((h) => !used.includes(h[0]));
  for (let tries = 0; tries < 12 && pool.length; tries++) {
    const h = pool.splice(Math.floor(rnd() * pool.length), 1)[0],
      items = {},
      got = [];
    for (const sk of vrSkills(h)) {
      const p = vrPickItem(sk, got);
      p && ((items[p[0]] = p[1]), got.push(p[0]));
    }
    if (!got.length) continue;
    const big = 0 === Math.floor(rnd() * VR_BIG);
    big && got.forEach((id) => (items[id] *= 4));
    const coins = Math.max(100, Math.round((big ? 3 : 2) * got.reduce((t, id) => t + ITEMS[id].value * items[id], 0)));
    return { h: h[0], items: items, coins: coins, big: big, notes: big || 0 === Math.floor(rnd() * VR_NOTES) };
  }
  return null;
}
function vrFill() {
  const v = vrS(),
    now = Date.now();
  let ch = 0;
  for (let i = 0; i < VR_SLOTS; i++)
    if (!v.list[i] && !(v.wait[i] > now)) {
      const r = vrNew();
      r && ((v.list[i] = r), (v.wait[i] = 0), (ch = 1));
    }
  return ch;
}
const vrReady = (r) => r && Object.entries(r.items).every(([id, q]) => have(id) >= q);
function vrRow(r, i) {
  const v = vrS();
  if (!r) {
    const m = Math.max(1, Math.ceil(((v.wait[i] || 0) - Date.now()) / 60e3));
    return `<div class="vr-row vr-empty"><small class="muted">New request in about ${m} min</small></div>`;
  }
  const h = HX_HOUSES.find((x) => x[0] === r.h) || ["", "", "📜"],
    ok = vrReady(r),
    its = Object.entries(r.items)
      .map(
        ([id, q]) =>
          `<span class="vr-it ${have(id) >= q ? "ok" : ""}" data-act="item" data-id="${id}">${itemIcon(id)}<b>${fmt(Math.min(have(id), q))}/${fmt(q)}</b><small>${ITEMS[id].name}</small></span>`,
      )
      .join("");
  return `<div class="vr-row"><div class="vr-top"><span>${h[2]} <b>${VR_WHO[r.h] || h[1]}</b>${r.big ? ' <i class="vr-big">Big order</i>' : ""}</span><span class="vr-rw">🪙${fmt(r.coins)}${r.notes ? ` · ${itemIcon("research_notes")} Notes` : ""}</span></div><div class="vr-its">${its}</div><div class="vr-btns"><button class="btn small" data-act="vr-swap" data-i="${i}">Swap (1 hr wait)</button><button class="btn small ${ok ? "primary" : ""}" data-act="vr-give" data-i="${i}" ${ok ? "" : "disabled"}>Hand in</button></div></div>`;
}
function vrPanel() {
  vrFill();
  const v = vrS();
  return `<div class="panel vr-p"><div class="vr-h"><b>📜 Village requests</b><small class="muted">${fmt(v.done)} done</small></div>${Array.from({ length: VR_SLOTS }, (_, i) => vrRow(v.list[i], i)).join("")}</div>`;
}
function vrGive(i) {
  const v = vrS(),
    r = v.list[i];
  if (!vrReady(r)) return;
  for (const [id, q] of Object.entries(r.items)) remove(id, q);
  gainCoins(r.coins);
  r.notes && add("research_notes", 1);
  v.list[i] = null;
  v.wait[i] = Date.now() + VR_WAIT;
  v.done++;
  try {
    toast(`📜 ${VR_WHO[r.h] || "A villager"} thanks you: +🪙${fmt(r.coins)}${r.notes ? " and Research Notes" : ""}`, "good", 4e3);
    SFX.play("rare");
  } catch (e) {}
  UI.force = !0;
  render();
}
function vrSwap(i) {
  const v = vrS();
  if (!v.list[i]) return;
  v.list[i] = null;
  v.wait[i] = Date.now() + VR_SWAP;
  UI.force = !0;
  render();
}
document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="vr-give"],[data-act="vr-swap"]');
    if (!b || b.disabled) return;
    e.stopPropagation();
    const i = +b.dataset.i;
    "vr-give" === b.dataset.act ? vrGive(i) : vrSwap(i);
  },
  !0,
);
VIEWS.village = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      return h + vrPanel();
    } catch (e) {
      console.warn("vreq", e);
      return h;
    }
  })(VIEWS.village);
try {
  (SOURCES.research_notes ||= []).push("Village requests (1 in 4)");
} catch (e) {}
{
  const s = document.createElement("style");
  s.textContent = `
.vr-p{display:flex;flex-direction:column;gap:6px;margin-bottom:8px}
.vr-h{display:flex;justify-content:space-between;align-items:center}
.vr-big{font-style:normal;font-size:.62rem;font-weight:700;color:#1a1206;background:#ffd86a;border-radius:6px;padding:1px 5px;margin-left:4px}
.vr-row{background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.07);border-radius:8px;padding:5px 7px;display:flex;flex-direction:column;gap:4px}
.vr-empty{align-items:center;padding:6px}
.vr-top{display:flex;justify-content:space-between;align-items:center;font-size:.8rem;gap:6px}
.vr-rw{display:inline-flex;align-items:center;gap:3px;color:#ffd86a;font-size:.74rem;white-space:nowrap}
.vr-rw svg,.vr-rw img{width:16px;height:16px}
.vr-its{display:flex;flex-wrap:wrap;gap:4px}
.vr-it{display:inline-flex;align-items:center;gap:4px;padding:2px 8px 2px 3px;border-radius:14px;background:rgba(255,80,80,.10);border:1px solid rgba(255,90,90,.35);font-size:.72rem;cursor:pointer}
.vr-it.ok{background:rgba(80,200,120,.10);border-color:rgba(90,210,130,.4)}
.vr-it svg,.vr-it img{width:20px;height:20px}
.vr-it small{color:var(--muted)}
.vr-btns{display:flex;justify-content:flex-end;gap:6px}
`;
  document.head.appendChild(s);
}
//# sourceURL=vreq.js
