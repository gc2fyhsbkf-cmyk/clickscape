"use strict";
const ESTATE = [
    ["forge", "⚒️", "Forge hall", "Smithing & Crafting stations +1% speed", 25],
    ["fishery", "🎣", "Fishery", "Fishing & Cooking stations +1% speed", 25],
    ["mess", "🍲", "Mess hall", "Workers eat 2% less", 25],
    ["larder", "🥫", "Larder", "Food bag +2 slots", 25],
    ["barracks", "🛡️", "Barracks", "Combat damage +1%", 25],
    ["library", "📚", "Library", "All XP +1%", 25],
    ["counting", "💰", "Counting house", "Selling +1%", 25],
    ["kennels", "🐾", "Kennels", "Rare drop luck +1%", 25],
  ],
  estate = () => (S.lifetime.estate ||= {});
function estateLvl(e) {
  return S?.lifetime?.estate?.[e] || 0;
}
const estateCost = (e, t) =>
  Math.round(Math.max(5e5 * Math.pow(2.2, t), 0.5 * ("undefined" != typeof INCOME_H ? INCOME_H : 0) * Math.pow(1.5, t)));
function estatePanel() {
  return `<div class="panel estate"><h3>🏰 Estate <small class="muted">· kept forever · fixed prices</small></h3>\n    <div class="list">${ESTATE.map(
    ([e, t, s, a, i]) => {
      const n = estateLvl(e),
        o = estateCost(0, n);
      return `<div class="upg ${n ? "got" : ""}"><div class="upg-icon"><span class="emo">${t}</span></div><div class="upg-main"><b>${s} ${n}/${i}</b><small>${a} per level${n ? ` · <b class="y">now ×${n}</b>` : ""}</small></div>${n >= i ? '<span class="y">MAX</span>' : `<button class="btn" data-act="estate-buy" data-id="${e}" data-afford="${o}">🪙${fmt(o)}</button>`}</div>`;
    },
  ).join("")}</div></div>`;
}
((recalc4 = ((e) =>
  function () {
    if ((e(), !S?.lifetime)) return;
    const t = S.lifetime.estate || {},
      sp = (e, t) => {
        if (t) for (const s of e) (void 0 !== M.rate[s] && (M.rate[s] *= 1 + 0.01 * t), void 0 !== M.tap[s] && (M.tap[s] *= 1 + 0.01 * t));
      };
    (sp(["anvil", "furnace", "craft", "fletch"], t.forge),
      sp(["fish", "range"], t.fishery),
      t.barracks && (M.dmg *= 1 + 0.01 * t.barracks),
      t.library && (M.xp *= 1 + 0.01 * t.library),
      t.counting && (M.sell *= 1 + 0.01 * t.counting),
      t.kennels && (M.luck *= 1 + 0.01 * t.kennels));
  })(recalc4)),
  "function" == typeof mealRate &&
    (mealRate = ((e) =>
      function () {
        return e.apply(this, arguments) * (1 - 0.02 * estateLvl("mess"));
      })(mealRate)));
const SHOP_SKINS = [
    ["royal", "Royal", 1e9],
    ["obsidian", "Obsidian", 1e10],
    ["sakura", "Sakura", 1e11],
    ["aurora", "Aurora", 1e12],
    ["frost", "Frost", 5e13],
  ],
  SHOP_TITLES = [
    ["t_tycoon", "the Tycoon", 5e8],
    ["t_magnate", "the Magnate", 5e9],
    ["t_baron", "Baron", 5e10],
    ["t_mogul", "the Mogul", 5e11],
    ["t_golden", "the Golden", 25e12],
  ],
  cosmeticPrice = (e) => e,
  bought = (e) => (S.lifetime[e] ||= []);
function cosmeticPanel() {
  const e = bought("skinsBought"),
    t = bought("titlesBought");
  return `<div class="panel cos-shop"><h3>🎨 Cosmetic shop <small class="muted">· kept forever · fixed prices</small></h3>\n    <small class="muted">Station skins restyle the work area on every skill page. Tap one you own to use it (milestone skins are on the Ascension page).</small><div class="ms-track">${SHOP_SKINS.map(
    ([t, s, a]) => {
      const i = e.includes(t);
      return `<button class="ms-node ${i ? "got" : ""} ${i && skinNow() === t ? "on" : ""} skinchip-${t}" data-act="${i ? "skin-pick" : "cos-buy"}" data-kind="skin" data-id="${t}"><b>${s}</b><small>${i ? (skinNow() === t ? "✓ in use" : "tap to use") : "🪙" + fmt(cosmeticPrice(a))}</small></button>`;
    },
  ).join(
    "",
  )}</div>\n    <small class="muted">Titles show under the game name at the top. Tap one you own to wear it (more titles on the Character page).</small><div class="chips">${SHOP_TITLES.map(
    ([e, s, a]) => {
      const i = t.includes(e);
      return `<button class="chip ${i && S.lifetime.title === e ? "on" : ""}" data-act="${i ? "title" : "cos-buy"}" data-kind="title" data-id="${e}">${i && S.lifetime.title === e ? "✓ " : ""}${s}${i ? "" : ` · 🪙${fmt(cosmeticPrice(a))}`}</button>`;
    },
  ).join("")}</div></div>`;
}
function boot75() {
  (boot74(), recalc(), (UI.force = !0), render());
}
(SHOP_TITLES.forEach(([e, t]) => TITLES.push([e, t, () => (S.lifetime.titlesBought || []).includes(e)])),
  (viewHouse = ((e) =>
    function () {
      return e() + estatePanel() + cosmeticPanel();
    })(viewHouse)),
  (VIEWS.house = ((e) =>
    function () {
      return rebrand(e());
    })(viewHouse)),
  (viewUpgrades = ((e) =>
    function () {
      return e().replace(
        /(<div class="panel"><h2>⭐ Upgrades<\/h2>)/,
        '<div class="panel row-between small"><div>🏰 <b>Estate & cosmetic shop</b><br><small class="muted">Endless buildings and looks to spend your fortune on</small></div><button class="btn small" data-act="hub" data-id="house">Open</button></div>$1',
      );
    })(viewUpgrades)),
  (VIEWS.upgrades = ((e) =>
    function () {
      return rebrand(e());
    })(viewUpgrades)),
  document.addEventListener(
    "click",
    (e) => {
      const t = e.target.closest('[data-act="estate-buy"],[data-act="cos-buy"]');
      if (t) {
        if ((e.stopImmediatePropagation(), "estate-buy" === t.dataset.act)) {
          const e = t.dataset.id,
            s = ESTATE.find((t) => t[0] === e),
            a = estateLvl(e);
          if (!s || a >= s[4]) return;
          const i = estateCost(0, a);
          if (S.coins < i) return toast(`🏰 You need 🪙${fmt(i)} for the next ${s[2]} level.`, "warn");
          ((S.coins -= i), (estate()[e] = a + 1), recalc(), toast(`🏰 ${s[2]} level ${a + 1}: ${s[3]}.`, "rare", 3500));
        } else {
          const e = t.dataset.kind,
            s = t.dataset.id,
            i = ("skin" === e ? SHOP_SKINS : SHOP_TITLES).find((e) => e[0] === s);
          if (!i) return;
          const n = cosmeticPrice(i[2]);
          if (S.coins < n) return toast(`🎨 You need 🪙${fmt(n)} for that.`, "warn");
          ((S.coins -= n),
            bought("skin" === e ? "skinsBought" : "titlesBought").push(s),
            "skin" === e
              ? ((S.lifetime.skin = s), "function" == typeof applySkin && applySkin())
              : ((S.lifetime.title = s), "function" == typeof renderTitle && renderTitle()),
            toast(`🎨 ${"skin" === e ? i[1] + " station skin" : 'Title "' + i[1] + '"'} unlocked!`, "rare", 3500));
        }
        ((UI.force = !0), render());
      }
    },
    !0,
  ),
  (viewSig = ((e) =>
    function () {
      return "house" === UI.view
        ? e() +
            JSON.stringify(S.lifetime.estate || {}) +
            (S.lifetime.skinsBought || []).length +
            (S.lifetime.titlesBought || []).length +
            Math.floor(Math.log10(1 + S.coins)) +
            (S.lifetime.skin || "") +
            (S.lifetime.title || "")
        : e();
    })(viewSig)));
//# sourceURL=ext75.js
