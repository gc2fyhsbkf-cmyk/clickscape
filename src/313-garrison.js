const GAR = { every: 7200, warn: 600, slots: { sol: 5, arc: 3, mag: 1 }, up: { sol: 2, arc: 1, mag: 1 }, arrowsPer: 20, glyphPer: 10 },
  garS = () => {
    const g = (S.gar ||= {});
    return ((g.stock ||= {}), (g.lv ||= 0), (g.t ??= 0), (g.raids ||= 0), (g.log ||= []), (g.next ??= GAR.every), g);
  },
  garSlots = () => {
    const g = garS(),
      op = "function" == typeof rlCount ? rlCount("outpost") : 0;
    return {
      sol: GAR.slots.sol + GAR.up.sol * g.lv + op,
      arc: GAR.slots.arc + GAR.up.arc * g.lv + op,
      mag: GAR.slots.mag + GAR.up.mag * g.lv,
    };
  },
  GAR_ARM = new Set(["head", "body", "legs", "shield", "hands", "feet"]);
function garKind(id) {
  const it = ITEMS[id];
  if (!it || it.retired || it.cosmetic) return null;
  if (/_arrow$/.test(id) && ("arrow" === it.ammo || "ammo" === it.cat)) return "arrow";
  if (/_glyphstone$/.test(id)) return "glyph";
  if ("gear" !== it.cat || id.includes("__")) return null;
  const sty = "function" == typeof dtStyle ? dtStyle(it) : "melee";
  return "weapon" === it.slot ? ("ranged" === sty ? "bow" : "magic" === sty ? "staff" : "sword") : GAR_ARM.has(it.slot) ? "armour" : null;
}
const GAR_WING = { sword: "sol", armour: "sol", bow: "arc", arrow: "arc", staff: "mag", glyph: "mag" },
  garTier = (id) => {
    try {
      return itemTier(ITEMS[id]) || 1;
    } catch (e) {
      return 1;
    }
  },
  garMetal = () => {
    const L = Math.max(LV.attack || 1, LV.ranged || 1, LV.magic || 1);
    return L >= 61 ? "gold" : L >= 39 ? "iron" : "bronze";
  },
  garTierMult = (t, rt) => Math.max(0.3, Math.min(2, Math.pow(1.4, t - rt))),
  garStockOf = (k) =>
    Object.entries(garS().stock)
      .filter(([id, n]) => n > 0 && garKind(id) === k)
      .sort((a, b) => garTier(b[0]) - garTier(a[0]));
function garTop(k, n) {
  const out = [];
  for (const [id, c] of garStockOf(k)) for (let i = 0; i < c && out.length < n; i++) out.push(id);
  return out;
}
function garRaidNew() {
  const g = garS(),
    m = garMetal();
  ((g.raid = {
    metal: m,
    tier: MT_POW?.[m] ?? 1,
    size: Math.round(100 * (1 + 0.05 * Math.min(20, g.raids))),
    weak: ["melee", "ranged", "magic"][Math.floor(3 * rnd())],
    at: g.t + GAR.warn,
  }),
    (g.raid.res = ["melee", "ranged", "magic"].filter((x) => x !== g.raid.weak)[Math.floor(2 * rnd())]));
  try {
    toast(
      `🏰 Raid incoming in 10 min: a ${mtName(m)} warband. Weak to ${garSty(g.raid.weak)}, resists ${garSty(g.raid.res)}.`,
      "warn",
      6e3,
    );
  } catch (e) {}
  UI.force = !0;
}
const garSty = (s) => ({ melee: "swords", ranged: "arrows", magic: "the ward" })[s],
  garStyK = (R, s) => (R.weak === s ? 1.3 : R.res === s ? 0.5 : 1);
function garCalc(R) {
  const sl = garSlots(),
    rt = R.tier,
    bows = garTop("bow", sl.arc),
    arrows = garStockOf("arrow").reduce((s, [, n]) => s + n, 0),
    shooting = Math.min(bows.length, Math.floor(arrows / GAR.arrowsPer));
  let arc = 0;
  for (let i = 0; i < shooting; i++) arc += 0.06 * garTierMult(garTier(bows[i]), rt);
  arc = Math.min(0.45, arc * garStyK(R, "ranged"));
  const staffs = garTop("staff", sl.mag),
    glyphs = garStockOf("glyph").reduce((s, [, n]) => s + n, 0),
    casting = Math.min(staffs.length, Math.floor(glyphs / GAR.glyphPer));
  let ward = 0;
  for (let i = 0; i < casting; i++) ward += 0.1 * garTierMult(garTier(staffs[i]), rt);
  ward = Math.min(0.5, ward * garStyK(R, "magic"));
  const swords = garTop("sword", sl.sol),
    arm = garTop("armour", 3 * sl.sol),
    armK = 1 + 0.5 * Math.min(1, arm.length / Math.max(1, 3 * sl.sol));
  let sol = 0;
  for (const id of swords) sol += 12 * garTierMult(garTier(id), rt);
  sol *= armK * garStyK(R, "melee");
  const left = R.size * (1 - arc) * (1 - ward),
    ratio = left > 0 ? sol / left : 9;
  return {
    arc: arc,
    ward: ward,
    sol: Math.round(sol),
    left: Math.round(left),
    ratio: ratio,
    shooting: shooting,
    casting: casting,
    swords: swords,
    bows: bows.slice(0, shooting),
    staffs: staffs.slice(0, casting),
    arm: arm,
  };
}
const garResult = (ratio) => (ratio >= 1 ? "held" : ratio >= 0.6 ? "pushed" : "breached");
function garFight() {
  const g = garS(),
    R = g.raid;
  if (!R) return;
  const C = garCalc(R),
    res = garResult(C.ratio);
  let need = C.shooting * GAR.arrowsPer;
  for (const [id, n] of garStockOf("arrow")) {
    const k = Math.min(n, need);
    if (((g.stock[id] -= k), (need -= k), !need)) break;
  }
  need = C.casting * GAR.glyphPer;
  for (const [id, n] of garStockOf("glyph")) {
    const k = Math.min(n, need);
    if (((g.stock[id] -= k), (need -= k), !need)) break;
  }
  const broke = [],
    wear = (ids, p) => {
      for (const id of ids) rnd() < p && g.stock[id] > 0 && (g.stock[id]--, broke.push(id));
    };
  (wear(C.swords, 0.1), wear(C.bows, 0.05), wear(C.staffs, 0.05), wear(C.arm, 0.05));
  const coinT = { bronze: 1, iron: 4, gold: 12 }[R.metal] || 1,
    k = "held" === res ? 1 : "pushed" === res ? 1 / 3 : 0,
    you = S.combat?.fighting ? 2 : 1,
    coins = Math.round(250 * coinT * k * you),
    bars = Math.round(8 * k * you),
    bar = `${R.metal}_bar`;
  if ((coins && gainCoins(coins), bars && ITEMS[bar] && add(bar, bars), "breached" === res)) {
    const sts = Object.keys(STATIONS).filter((st) => (S.workers?.[st] || 0) > 0),
      st = sts.length ? sts[Math.floor(rnd() * sts.length)] : null;
    st && (g.breach = { st: st, end: Date.now() + 18e5 });
  }
  (g.raids++, delete g.raid, (g.next = g.t + GAR.every));
  const msg = `${{ held: "🛡️ Held", pushed: "⚠️ Pushed back", breached: "💥 Breached" }[res]}: ${mtName(R.metal)} raid. ${coins ? `+🪙${fmt(coins)}${bars ? ` · +${bars} ${ITEMS[bar]?.name || bar}` : ""}${you > 1 ? " (×2, you fought the leader)" : ""}` : "No loot."}${broke.length ? ` · Broke: ${broke.map((x) => ITEMS[x].name).join(", ")}` : ""}${g.breach && "breached" === res ? ` · ${STATIONS[g.breach.st]?.name || g.breach.st} stopped for 30 min` : ""}`;
  (g.log.unshift({ t: Date.now(), msg: msg }), (g.log.length = Math.min(g.log.length, 8)));
  try {
    (toast(`🏰 ${msg}`, "held" === res ? "good" : "warn", 7e3), SFX.play("held" === res ? "rare" : "death"));
  } catch (e) {}
  (recalc(), (UI.force = !0));
}
function garUpCost() {
  const n = garS().lv + 1;
  return { coins: 5e3 * n * n, plank: 50 * n, [n >= 3 ? "iron_bar" : "bronze_bar"]: 20 * n };
}
function garPanel() {
  const g = garS(),
    sl = garSlots(),
    R = g.raid,
    eta = R
      ? `<b class="y">Raid in <span data-gar-eta>…</span></b> · ${mtName(R.metal)} warband · weak to ${garSty(R.weak)}, resists ${garSty(R.res)}`
      : `Next raid in about ${Math.max(1, Math.round((g.next - g.t) / 60))} min of play`,
    C = garCalc(R || { tier: MT_POW?.[garMetal()] ?? 1, size: Math.round(100 * (1 + 0.05 * Math.min(20, g.raids))), weak: "", res: "" }),
    fcT = { held: "🛡️ would hold", pushed: "⚠️ would be pushed back", breached: "💥 would be breached" }[garResult(C.ratio)];
  return `<div class="panel gar-p"><div class="gar-h"><b>🏰 Garrison</b><button class="btn small" data-act="gar-open">Manage</button></div>\n    <small>${eta}</small><small class="muted">⚔️ ${C.swords.length}/${sl.sol} soldiers · 🏹 ${C.shooting}/${sl.arc} archers · 🔮 ${C.casting}/${sl.mag} mages · forecast: <b>${fcT}</b></small>\n    ${g.breach && g.breach.end > Date.now() ? `<small class="warn">💥 ${STATIONS[g.breach.st]?.name || g.breach.st} stopped by the last raid (back in ${Math.ceil((g.breach.end - Date.now()) / 6e4)} min)</small>` : ""}</div>`;
}
function garModal() {
  const g = garS(),
    sl = garSlots(),
    R = g.raid || { tier: MT_POW?.[garMetal()] ?? 1, size: Math.round(100 * (1 + 0.05 * Math.min(20, g.raids))), weak: "", res: "" },
    C = garCalc(R),
    row = (id, n, inG) =>
      `<div class="gar-row">${itemIcon(id)}<span>${ITEMS[id].name}<small>${inG ? `in garrison ${fmt(n)}` : `in bank ${fmt(n)}`}</small></span>${inG ? `<button class="btn small ghost" data-act="gar-out" data-id="${id}">Take back</button>` : `<button class="btn small" data-act="gar-in" data-id="${id}" data-n="1">+1</button><button class="btn small" data-act="gar-in" data-id="${id}" data-n="all">All</button>`}</div>`,
    wing = (w, title, kinds, note) => {
      const inG = Object.entries(g.stock)
          .filter(([id, n]) => n > 0 && kinds.includes(garKind(id)))
          .sort((a, b) => garTier(b[0]) - garTier(a[0])),
        bank = Object.keys(S.bank)
          .filter((id) => S.bank[id] > 0 && kinds.includes(garKind(id)))
          .sort((a, b) => garTier(b) - garTier(a))
          .slice(0, 12);
      return `<details class="gar-w" ${"sol" === w ? "open" : ""}><summary><b>${title}</b> <small class="muted">${note}</small></summary>${inG.map(([id, n]) => row(id, n, 1)).join("") || '<small class="muted">Nothing stocked.</small>'}<div class="gar-sep">From your bank</div>${bank.map((id) => row(id, have(id), 0)).join("") || '<small class="muted">Nothing suitable in the bank.</small>'}</details>`;
    },
    cost = garUpCost(),
    can = Object.entries(cost).every(([k, v]) => ("coins" === k ? S.coins >= v : have(k) >= v));
  openModal(
    `<div class="item-modal gar-m"><h2>🏰 Garrison</h2>\n    <p class="small">Forecast against ${g.raid ? "the incoming" : "a"} ${mtName(g.raid?.metal || garMetal())} raid (size ${R.size}): archers remove <b>${Math.round(100 * C.arc)}%</b>, the ward absorbs <b>${Math.round(100 * C.ward)}%</b>, soldiers bring <b>${C.sol}</b> against <b>${C.left}</b> → <b>${{ held: "held", pushed: "pushed back", breached: "breached" }[garResult(C.ratio)]}</b>.</p>\n    <p class="muted small">Each soldier needs a melee weapon (armour adds up to +50%). Each archer needs a bow and ${GAR.arrowsPer} arrows per raid; each mage a staff and ${GAR.glyphPer} glyphstones. Gear of the raid's metal fights at full strength, each metal below ×0.71. Per raid 1 sword in 10 breaks, 1 bow/staff/armour piece in 20. Be in a fight when it lands to face its leader for ×2 loot.</p>\n    ${wing("sol", `⚔️ Barracks ${C.swords.length}/${sl.sol}`, ["sword", "armour"], "swords + armour")}\n    ${wing("arc", `🏹 Archery tower ${C.bows.length}/${sl.arc}`, ["bow", "arrow"], "bows + arrows")}\n    ${wing("mag", `🔮 Mage ward ${C.staffs.length}/${sl.mag}`, ["staff", "glyph"], "staffs + glyphstones")}\n    <div class="gar-up"><b>Garrison level ${g.lv + 1} → ${g.lv + 2}</b><small>+${GAR.up.sol} soldiers, +${GAR.up.arc} archer, +${GAR.up.mag} mage · ${Object.entries(
      cost,
    )
      .map(([k, v]) => ("coins" === k ? `🪙${fmt(v)}` : `${fmt(v)} ${ITEMS[k]?.name || k}`))
      .join(
        " · ",
      )}</small><button class="btn small" data-act="gar-up" ${can ? "" : "disabled"}>Upgrade</button></div>\n    ${g.log.length ? `<div class="gar-log"><b>Recent raids</b>${g.log.map((l) => `<small>${l.msg}</small>`).join("")}</div>` : ""}</div>`,
  );
}
(setInterval(() => {
  try {
    if (document.hidden || !S) return;
    const g = garS();
    (g.t++, !g.raid && g.t >= g.next - GAR.warn && garRaidNew(), g.raid && g.t >= g.raid.at && garFight());
    const el = document.querySelector("[data-gar-eta]");
    if (el && g.raid) {
      const s = Math.max(0, g.raid.at - g.t);
      el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    }
  } catch (e) {}
}, 1e3),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        const b = S.gar?.breach;
        b && b.end > Date.now() && M.rate && null != M.rate[b.st] ? (M.rate[b.st] = 0) : b && b.end <= Date.now() && delete S.gar.breach;
      } catch (e) {}
      return r;
    })(recalc)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act^="gar-"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = b.dataset.act,
        g = garS(),
        id = b.dataset.id;
      if ("gar-in" === a) {
        const n = "all" === b.dataset.n ? have(id) : Math.min(1, have(id));
        n > 0 && (remove(id, n), (g.stock[id] = (g.stock[id] || 0) + n));
      }
      if ("gar-out" === a) {
        const n = g.stock[id] || 0;
        n > 0 && (add(id, n), (g.stock[id] = 0));
      }
      if ("gar-up" === a) {
        const c = garUpCost();
        if (Object.entries(c).every(([k, v]) => ("coins" === k ? S.coins >= v : have(k) >= v))) {
          for (const [k, v] of Object.entries(c)) "coins" === k ? (S.coins -= v) : remove(k, v);
          g.lv++;
        }
      }
      ((UI.force = !0), garModal());
    },
    !0,
  ),
  (VIEWS.village = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        return garPanel() + ("function" == typeof rlLine ? rlLine() : "") + ("function" == typeof lkPanel ? lkPanel() : "") + h;
      } catch (e) {
        return h;
      }
    })(VIEWS.village)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".gar-p{display:flex;flex-direction:column;gap:3px;margin-bottom:8px}.gar-h{display:flex;justify-content:space-between;align-items:center}.gar-p .warn{color:#ffb35a}\n.gar-m .gar-w{margin:6px 0;padding:6px;border-radius:10px;background:rgba(255,255,255,.04);text-align:left}.gar-m summary{cursor:pointer}.gar-row{display:grid;grid-template-columns:32px 1fr auto auto;gap:6px;align-items:center;padding:3px 0}.gar-row .ico{width:30px;height:30px}.gar-row span{display:flex;flex-direction:column;min-width:0}.gar-row small{color:var(--muted)}\n.gar-sep{margin:6px 0 2px;font-size:.72rem;color:var(--muted);text-transform:uppercase}.gar-up,.gar-log{display:flex;flex-direction:column;gap:4px;margin-top:8px;padding:8px;border-radius:10px;background:rgba(255,255,255,.04);text-align:left}.gar-log small{color:var(--muted)}"),
    document.head.appendChild(s));
}
//# sourceURL=garrison.js
