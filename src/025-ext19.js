"use strict";
const TOOL_FIND_RATE = 4e-6,
  TOOL_FIND_CD = 288e5;
function toolFound(t, e) {
  (add(e.id, 1),
    logItem(e.id, 1),
    (S.lifetime.toolFindT = now()),
    (S.lifetime.toolFinds = (S.lifetime.toolFinds || 0) + 1),
    OFF
      ? OFFLOG.push(`🎉 You found a ${e.name} while skilling!`)
      : (SFX.play("pet"),
        burst(),
        openModal(
          `<div class="item-modal whoop"><h2>🎉 Incredible find!</h2><div class="whoop-icon">${itemIcon(e.id)}</div>\n    <p>While ${STATIONS[t].verb.toLowerCase()}ing, you uncover a <b class="y">${e.name}</b>!</p><p class="muted small">Tool power ×${e.mult}. Finds like this are very rare: at most once every few hours.</p>\n    <button class="btn big" data-act="equip" data-id="${e.id}">Wield it</button><button class="btn" data-act="close">Nice!</button></div>`,
        )));
}
((SHOP.tools = SHOP.tools.filter(
  ({ id: t }) => !ITEMS[t]?.slot || (["rod"].includes(ITEMS[t].slot) && !/(bronze|iron|steel|mithril|adamant|rune)_/.test(t)),
)),
  SHOP.tools.forEach((t) => {}));
const toolTabNote =
  '<div class="panel small muted">⛏️ Pickaxes, hatchets, harpoons and mattocks aren’t sold here: smith them at the Anvil, loot them from monsters, or find them (very rarely) while skilling.</div>';
viewShop = ((t) =>
  function () {
    const e = t();
    return "tools" === UI.shopCat ? e.replace('<div class="list">', toolTabNote + '<div class="list">') : e;
  })(viewShop);
const OUTFIT_RATE = 1 / 6e3;
function rollOutfitPiece(t) {
  const e = OUTFIT_PIECES.map(([e]) => `${t}_${e}`).filter(
    (t) => !(have(t) || Object.values(S.equip).includes(t) || S.costume?.[t] > 0 || Object.values(S.cosmetic || {}).includes(t)),
  );
  if (!e.length) {
    const e = 5e3 * (1 + S.asc.count);
    return (
      gainCoins(e),
      void (OFF || toast(`👷 You already own the whole ${OUTFITS[t][2]} outfit, so the piece is traded for 🪙${fmt(e)}.`, "rare"))
    );
  }
  const o = e[randInt(0, e.length - 1)];
  (add(o, 1),
    logItem(o, 1),
    OFF || (SFX.play("pet"), burst(), toast(`👷 <b>Outfit piece!</b> ${ITEMS[o].name} (${outfitCount(t)}/4)`, "pet", 7e3)));
}
((skillXpMult = ((t) =>
  function (e) {
    let o = t(e);
    for (const [t, [i]] of Object.entries(OUTFITS))
      if (i === e) {
        const e = outfitCount(t);
        o = (o / (1 + 0.025 * e + (4 === e ? 0.025 : 0))) * (1 + 0.05 * e + (4 === e ? 0.1 : 0));
      }
    return o;
  })(skillXpMult)),
  (recalc4 = ((t) =>
    function () {
      if ((t(), S?.asc))
        for (const [t, [e]] of Object.entries(OUTFITS))
          if (4 === outfitCount(t)) for (const t of STATION_ORDER) STATIONS[t].skill === e && ((M.rate[t] *= 1.25), (M.tap[t] *= 1.25));
    })(recalc4)),
  (skillHead = ((t) =>
    function (e) {
      const o = t(e),
        i = Object.entries(OUTFITS).filter(([, [t]]) => t === e);
      return i.length
        ? o +
            i
              .map(([t, [, , e]]) => {
                const o = outfitCount(t);
                return `<div class="outfit-row">👷 <b>${rebrand(e)} outfit ${o}/4</b> <small>${o ? `+${5 * o + (4 === o ? 10 : 0)}% XP${4 === o ? " · +25% speed" : ""}` : "Rare from this skill’s reward crates"} · works just by owning it</small></div>`;
              })
              .join("")
        : o;
    })(skillHead)));
for (const t in SOURCES)
  SOURCES[t] = SOURCES[t].map((t) =>
    t.replace("+2.5% XP each (just own it)", "+5% XP each, full set +10% XP & +25% speed (just own it) · very rare"),
  );
function boot19() {
  (boot18(), recalc(), (UI.force = !0), render());
}
(!(function () {
  for (const t of RECIPES) {
    if (!ITEMS[t.out]) continue;
    const e = Object.keys(t.inp)
      .filter((t) => ITEMS[t])
      .map((t) => {
        const e = (SOURCES[t] || []).find((t) => !/^Combine|^Needs/.test(t));
        return e ? `${ITEMS[t].name} — ${e}` : null;
      })
      .filter(Boolean);
    e.length && (SOURCES[t.out] ||= []).push(...e.map((t) => "Needs " + t));
  }
  (SOURCES.smouldering_stone || []).length || (SOURCES.smouldering_stone ||= []).push("Drop: Cerberus (1/128)");
})(),
  (giveKit = function () {
    const t = S.asc.count + 2 * (S.trans?.count || 0),
      e = [...KITS].reverse().find((e) => t >= e.at),
      o = [500, 5e3, 5e4, 5e5, 5e6][KITS.indexOf(e)] || 500;
    for (const [t, o] of Object.entries(e.items)) ITEMS[t] && !ITEMS[t].slot?.match(/pickaxe|hatchet|rod|mattock/) && add(t, o);
    gainCoins(o);
    for (const t of Object.keys(e.items)) {
      const e = ITEMS[t];
      e?.slot && !["pickaxe", "hatchet", "rod", "mattock"].includes(e.slot) && reqOk(e.req) && equip(t);
    }
    return ((S.combat.food = Object.keys(e.items).find((t) => ITEMS[t]?.heal) || S.combat.food), { items: e.items, coins: o });
  }),
  ach("whoop", "Whoop!", "Find a tool while skilling", "🎉", (t) => (t.S.lifetime.toolFinds || 0) >= 1, 15),
  (VIEWS.shop = ((t) =>
    function () {
      return rebrand(t());
    })(viewShop)));
//# sourceURL=ext19.js
