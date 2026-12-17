"use strict";
const OLD_UPG_COST = {};
for (const e of UPGRADES) OLD_UPG_COST[e.id] = e.cost || 0;
const UPG_KEEP = new Set([
    "long_rest",
    "gauntlets",
    "trainer1",
    "trainer2",
    "trainer3",
    "berserk",
    "auto_spec",
    "bonecrusher",
    "bosshunter_codex",
  ]),
  WS_PER = 2,
  WS_MULT = 1.15,
  WS_STARS = 15,
  WS_PRICE = [1, 3],
  wsSkills = () =>
    SKILL_ORDER.filter((e) => (SKILL_STATIONS[e] || []).some((e) => STATIONS[e]) && !COMBAT_SKILLS.includes(e) && "bosshunter" !== e),
  wsMain = (e) =>
    (SKILL_STATIONS[e] || []).filter((e) => STATIONS[e]).sort((e, s) => (STATIONS[s].wbase || 0) - (STATIONS[e].wbase || 0))[0],
  wsBlock = (e, s) => Math.ceil((30 * (STATIONS[e].wbase || 20) * Math.pow(1.3, 10 * s) * (Math.pow(1.3, 10) - 1)) / 0.3),
  ROMAN_WS = ["I", "II", "III"];
{
  const e = UPGRADES.filter((e) => UPG_KEEP.has(e.id)),
    s = [];
  for (const e of wsSkills()) {
    const t = wsMain(e),
      a = (SKILL_STATIONS[e] || []).filter((e) => STATIONS[e]);
    for (let n = 0; n < 15; n++)
      for (let o = 0; o < 2; o++)
        s.push({
          id: `ws_${e}_${n}_${o}`,
          ws: { sk: e, r: n, i: o },
          name: `${SKILLS[e].name} Workshop ★${n} ${ROMAN_WS[o]}`,
          icon: SKILLS[e].icon,
          desc: `${SKILLS[e].name} +${Math.round(100 * (1.15 - 1))}% speed (tap & workers)`,
          cost: wsBlock(t, n) * WS_PRICE[o],
          req: { star: { sk: e, r: n } },
          eff: { type: "stations", sts: a, mult: 1.15 },
        });
  }
  const G = (e, s, t, a, n, o, r = {}) => ({ id: e, name: s, icon: t, desc: a, cost: n, req: r, eff: o, gen: !0 });
  s.push(
    G("merchant_a", "Merchant's Pass", "⚖️", "+10% coins from selling", 1e5, { type: "sell", mult: 1.1 }),
    G("merchant_b", "Trading House Seat", "⚖️", "+10% coins from selling", 1e7, { type: "sell", mult: 1.1 }),
    G("merchant_c", "Guild Treasurer", "⚖️", "+10% coins from selling", 1e9, { type: "sell", mult: 1.1 }),
    G("luck_a", "Lucky Rabbit Foot", "🍀", "Rare drops, finds and pets 15% more likely", 5e5, { type: "luck", mult: 1.15 }),
    G("luck_b", "Ring of Fortune", "🍀", "Rare drops, finds and pets 15% more likely", 5e7, { type: "luck", mult: 1.15 }),
    G("luck_c", "Star of Plenty", "🍀", "Rare drops, finds and pets 15% more likely", 5e9, { type: "luck", mult: 1.15 }),
    G("genie_a", "Lucky Deck", "🃏", "Chance cards come 20% more often", 25e4, { type: "events", mult: 0.8 }),
    G("genie_b", "Marked Deck", "🃏", "Chance cards come 20% more often", 25e6, { type: "events", mult: 0.8 }),
  );
  for (const t of e)
    ((t.gen = !0),
      "bosshunter_codex" === t.id && ((t.name = "Boss Hunter Codex"), (t.desc = "+25% Boss Hunter XP")),
      "long_rest" === t.id && (t.cost = Math.max(t.cost, 5e6)),
      s.push(t));
  ((UPGRADES.length = 0), UPGRADES.push(...s));
  for (const e of Object.keys(UPGRADE_BY_ID)) delete UPGRADE_BY_ID[e];
  for (const e of UPGRADES) UPGRADE_BY_ID[e.id] = e;
}
((syncGMX = function () {}),
  (upgUnlocked = ((e) =>
    function (s) {
      return s?.req?.star ? rankOf(s.req.star.sk) >= s.req.star.r : e.apply(this, arguments);
    })(upgUnlocked)),
  (upgReqText = ((e) =>
    function (s) {
      return s?.req?.star ? `${SKILLS[s.req.star.sk].name} ★${s.req.star.r}` : e.apply(this, arguments);
    })(upgReqText)),
  (gearBoot = ((e) =>
    function () {
      try {
        if (S && !S.upg2) {
          let e = 0,
            s = 0;
          for (const t of Object.keys(S.upgrades || {}))
            UPGRADE_BY_ID[t] ||
              ((e += OLD_UPG_COST[t] ?? ((/^guild_mastery\d+$/.test(t) && OLD_UPG_COST.guild_mastery4) || 0)), s++, delete S.upgrades[t]);
          ((S.upg2 = 1),
            e > 0 &&
              ((S.coins += e),
              setTimeout(
                () =>
                  toast(
                    `🪙 Upgrades have been rebuilt: ${s} old upgrade${1 === s ? "" : "s"} refunded, ${fmt(e)} coins back.`,
                    "rare",
                    8e3,
                  ),
                2500,
              )),
            recalc());
        }
      } catch (e) {
        console.warn("upg2", e);
      }
      return e.apply(this, arguments);
    })(gearBoot)));
const FLASH_OFF = 0.2,
  FLASH_MIN = 5,
  flashOn = () => (S.flash && S.flash.until > Date.now() && UPGRADE_BY_ID[S.flash.id] && !has(S.flash.id) ? S.flash : null),
  upgPrice = (e) => Math.round(e.cost * (flashOn()?.id === e.id ? 0.8 : 1));
((buyUpgrade = ((e) =>
  function (s) {
    const t = UPGRADE_BY_ID[s];
    if (!t) return e.apply(this, arguments);
    const a = t.cost;
    t.cost = upgPrice(t);
    try {
      return e.apply(this, arguments);
    } finally {
      ((t.cost = a), (UI.force = !0));
    }
  })(buyUpgrade)),
  (canAffordUpg = ((e) =>
    function (s) {
      if (!s) return !1;
      const t = s.cost;
      s.cost = upgPrice(s);
      try {
        return e.apply(this, arguments);
      } finally {
        s.cost = t;
      }
    })(canAffordUpg)));
let FLASH_ACC = 0;
tickCore = ((e) =>
  function (s) {
    const t = e.apply(this, arguments);
    try {
      if (!OFF && !flashOn() && ((FLASH_ACC += s || 0), FLASH_ACC > 60 && ((FLASH_ACC = 0), Math.random() < 1 / 30))) {
        const e = UPGRADES.filter((e) => !has(e.id) && upgUnlocked(e) && e.cost <= 4 * S.coins);
        if (e.length) {
          const s = e[Math.floor(Math.random() * e.length)];
          ((S.flash = { id: s.id, until: Date.now() + 3e5 }),
            toast(
              `⚡ Flash sale! <b>${s.name}</b> is ${Math.round(20)}% off for 5 minutes (🪙${fmt(upgPrice(s))}). Upgrades tab.`,
              "rare",
              8e3,
            ),
            (UI.force = !0));
        }
      }
    } catch (e) {}
    return t;
  })(tickCore);
const upgBtn = (e) => {
  const s = upgPrice(e),
    t = flashOn()?.id === e.id;
  return `<button class="btn ${S.coins < s ? "poor" : ""} ${t ? "sale" : ""}" data-act="upg" data-id="${e.id}" data-afford="${s}">${t ? `⚡ ${fmt(s)}` : `🪙${fmt(s)}`}</button>`;
};
function flashBanner() {
  const e = flashOn();
  if (!e) return "";
  const s = UPGRADE_BY_ID[e.id],
    t = Math.max(0, Math.round((e.until - Date.now()) / 1e3));
  return `<div class="panel flash-b">⚡ <b>Flash sale</b> · ${s.icon} ${s.name} <s>🪙${fmt(s.cost)}</s> <b class="y">🪙${fmt(upgPrice(s))}</b> <small class="muted">${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")} left</small> ${upgBtn(s)}</div>`;
}
function upgWorkshopHTML() {
  const e = wsSkills()
    .map((e) => {
      const s = rankOf(e),
        t = UPGRADES.filter((s) => s.ws?.sk === e && has(s.id)).length,
        a = Math.pow(1.15, t),
        n = UPGRADES.filter((t) => t.ws?.sk === e && !has(t.id) && t.ws.r <= s).sort((e, s) => e.cost - s.cost)[0],
        o = 2 * (s + 1);
      return `<div class="ws-row"><span class="ws-ic">${SKILLS[e].icon}</span><span class="ws-main"><b>${SKILLS[e].name}</b> <small class="muted">★${s}</small><small>${t}/${o} · speed <b class="y">×${a.toFixed(2)}</b>${n ? ` · next: ★${n.ws.r} ${ROMAN_WS[n.ws.i]}` : ` · all bought · more at ★${s + 1}`}</small></span>${n ? upgBtn(n) : '<span class="ws-done">✓</span>'}</div>`;
    })
    .join("");
  return `${flashBanner()}<div class="panel small muted">🛠️ Every star opens two workshop upgrades per skill, each <b>+15% speed</b> for that skill (tap and workers). They cost what that star's crew costs to hire (level II: three times that), and stay buyable after you move on.</div><div class="panel ws-list">${e}</div>`;
}
function upgGeneralHTML() {
  const e = UPGRADES.filter((e) => e.gen),
    card = (e) => {
      const s = upgUnlocked(e),
        t = has(e.id);
      return `<div class="upg ${t ? "got" : s ? "" : "locked"}"><div class="upg-icon">${e.icon}</div><div class="upg-main"><b>${e.name}</b><small>${e.desc}${t || s ? "" : ` · needs ${upgReqText(e)}`}</small></div>${t ? '<span class="y">✓</span>' : s ? upgBtn(e) : ""}</div>`;
    },
    s = e.filter((e) => !e.req?.combat && "bosshunter_codex" !== e.id && "bonecrusher" !== e.id),
    t = e.filter((e) => !s.includes(e));
  return `${flashBanner()}<div class="panel small muted">🌐 Price only: anything here can be bought the moment you can afford it.</div>\n    <h3 class="sec-h">💰 Economy &amp; comfort</h3><div class="list">${s.map(card).join("")}</div><h3 class="sec-h">⚔️ Combat</h3><div class="list">${t.map(card).join("")}</div>`;
}
viewSig = ((e) =>
  function () {
    return "upgrades" === UI.view
      ? e() +
          "|u2" +
          Object.keys(S.upgrades).length +
          (flashOn()?.id || "") +
          UPGRADES.filter((e) => !has(e.id) && upgUnlocked(e) && canAffordUpg(e)).length +
          (flashOn() ? Math.floor(Date.now() / 1e3) : "") +
          SKILL_ORDER.map(rankOf).join("")
      : e();
  })(viewSig);
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.ws-list{padding:4px 10px!important}.ws-row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06)}.ws-row:last-child{border:0}\n.ws-ic{font-size:1.4rem;width:28px;text-align:center}.ws-main{flex:1;display:flex;flex-direction:column;min-width:0}.ws-main small{font-size:.74rem}.ws-done{color:#6ad05a;font-size:1.2rem;padding:0 10px}\n.btn.sale{background:linear-gradient(#e8c040,#c0901a)!important;color:#2a1a08!important;border-color:#ffe080!important}\n.flash-b{border-color:#e8c040!important;display:flex;flex-wrap:wrap;align-items:center;gap:6px}.upg.got{opacity:.6}"),
    document.head.appendChild(e));
}
((VIEWS.skill = ((e) =>
  function () {
    const s = e.apply(this, arguments),
      t = UI.skill;
    if (!wsSkills().includes(t)) return s;
    const a = UPGRADES.filter((e) => e.ws?.sk === t && has(e.id)).length,
      o = `<button class="skc" data-act="ws-open"><span>🛠️</span> Workshop ${a}/${2 * (rankOf(t) + 1)} · ×${Math.pow(1.15, a).toFixed(2)}</button>`;
    return s.replace(/(<div class="sk-chips"[^>]*>)/, `$1${o}`);
  })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="ws-open"]') && (e.stopImmediatePropagation(), (UI.upTab = "upg"), go("upgrades"));
    },
    !0,
  ));
//# sourceURL=ext142zzh.js
