"use strict";
const DYES = [
  { id: "dye_neon", skin: "neon", name: "Neon dye", tint: "#ff2ad4", tier: "hard", ch: 1 / 400, desc: "A buzzing neon-sign station skin" },
  {
    id: "dye_hazard",
    skin: "hazard",
    name: "Toxic dye",
    tint: "#7aff3a",
    tier: "hard",
    ch: 1 / 400,
    desc: "Hazard stripes and dripping toxic sludge",
  },
  {
    id: "dye_lava",
    skin: "lava",
    name: "Magma dye",
    tint: "#ff5a1a",
    tier: "elite",
    ch: 0.002,
    desc: "Molten rock slowly dripping down your station",
  },
  {
    id: "dye_lightning",
    skin: "lightning",
    name: "Storm dye",
    tint: "#9adfff",
    tier: "master",
    ch: 1 / 600,
    desc: "Crackling blue-white glow; every tap strikes lightning",
  },
  {
    id: "dye_glitter",
    skin: "glitter",
    name: "Glitter dye",
    tint: "#ffb0f0",
    tier: "elite",
    ch: 4e-4,
    also: { master: 1 / 1200 },
    desc: "Holographic, sparkling station: the shiny of skins",
  },
];
for (const e of DYES) {
  (item(e.id, e.name, 0, {
    cat: "misc",
    kind: "potion",
    tint: e.tint,
    trim: "#ffffff",
    rare: !0,
    untradeable: !0,
    desc: `${e.desc}. Unlocks the ${e.skin} station skin forever.`,
  }),
    (SOURCES[e.id] ||= []).push(
      `${cap1(e.tier)} treasure chests (1/${fmt(1 / e.ch)})${
        e.also
          ? Object.entries(e.also)
              .map(([e, t]) => ` · ${e} chests (1/${fmt(1 / t)})`)
              .join("")
          : ""
      }`,
    ));
  for (const t of [e.tier, ...Object.keys(e.also || {})]) {
    const n = CLOG.find((e) => e.id === "clue_" + t);
    n && !n.items.includes(e.id) && (n.items = [...n.items, e.id]);
  }
  CLOG_ITEMS.add(e.id);
}
const dyeOwned = (e) => (S.lifetime.skinsBought || []).includes(e.skin);
function dyeUnlock(e) {
  const t = (S.lifetime.skinsBought ||= []);
  return (
    !t.includes(e.skin) &&
    (t.push(e.skin),
    logItem(e.id, 1),
    (S.lifetime.skin = e.skin),
    "function" == typeof applySkin && applySkin(),
    OFF || "function" != typeof fanLegend
      ? OFF && OFFLOG.push(`🎨 You found the ${e.name}!`)
      : setTimeout(
          () =>
            fanLegend({
              kind: "🎨 TREASURE SKIN 🎨",
              icon: itemIcon(e.id),
              name: e.name,
              sub: `${e.desc}. Now on every skill station (change it in your house's Cosmetic shop).`,
              cls: "purple",
            }),
          600,
        ),
    !0)
  );
}
((rollCasket = ((e) =>
  function (t) {
    const n = e.apply(this, arguments),
      s = Math.min(2, Math.sqrt(M.luck || 1)) * ("function" == typeof evOn && evOn("treasure") ? 2 : 1);
    for (const e of DYES) {
      const n = e.tier === t ? e.ch : e.also?.[t];
      n && !dyeOwned(e) && Math.random() < n * s && dyeUnlock(e);
    }
    return n;
  })(rollCasket)),
  (add = ((e) =>
    function (t, n = 1) {
      const s = DYES.find((e) => e.id === t);
      if (!(s && n > 0)) return e.apply(this, arguments);
      dyeUnlock(s);
    })(add)),
  (cosmeticPanel = ((e) =>
    function () {
      const n = `<small class="muted">Treasure skins · ${DYES.filter(dyeOwned).length}/${DYES.length} · ultra-rare finds in treasure chests</small><div class="ms-track dye-track">${DYES.map(
        (e) => {
          const t = dyeOwned(e),
            n = t && skinNow() === e.skin;
          return `<button class="ms-node ${t ? "got" : ""} ${n ? "on" : ""} skinchip-${e.skin}" ${t ? `data-act="skin-pick" data-id="${e.skin}"` : `data-act="info" data-id="${e.id}"`}><b>${t ? e.name.replace(" dye", "") : "???"}</b><small>${t ? (n ? "✓ in use" : "tap to use") : `${cap1(e.tier)} maps`}</small></button>`;
        },
      ).join("")}</div>`;
      return e().replace(/(<small class="muted">Titles show)/, n + "$1");
    })(cosmeticPanel)),
  (viewSig = ((e) =>
    function () {
      return "house" === UI.view ? e() + "|dy" + DYES.filter(dyeOwned).length : e();
    })(viewSig)),
  window.addEventListener(
    "pointerdown",
    (e) => {
      const t = e.target.closest?.(".stage[data-tap],.wd-prev");
      if (!t || !document.body.classList.contains("skin-lightning")) return;
      const n = document.createElement("span");
      n.className = "zap-bolt";
      const s = t.getBoundingClientRect();
      ((n.style.left = e.clientX - s.left - 40 + (40 * Math.random() - 20) + "px"),
        (n.style.transform = `rotate(${Math.round(30 * Math.random() - 15)}deg)`),
        t.appendChild(n),
        t.classList.remove("zap"),
        t.offsetWidth,
        t.classList.add("zap"),
        setTimeout(() => {
          (n.remove(), t.classList.remove("zap"));
        }, 420));
    },
    !0,
  ));
let SKIN_SRC = () => [
  [
    "🏆 Ascension milestones",
    SKIN_NAMES.slice(0, 8).map(([e, t], n) => ({ k: e, n: t, own: n < msReached(), how: `${fmt(ASC_MS[n])} skill ascensions` })),
  ],
  [
    "🛒 Cosmetic shop",
    SHOP_SKINS.map(([e, t, n]) => ({
      k: e,
      n: t,
      own: (S.lifetime.skinsBought || []).includes(e),
      how: `🪙${fmt(cosmeticPrice(n))} in your house's shop`,
      shop: 1,
    })),
  ],
  [
    "🗝️ Treasure skins",
    DYES.map((e) => ({
      k: e.skin,
      n: e.name.replace(" dye", ""),
      own: dyeOwned(e),
      how: `${cap1(e.tier)}${e.also ? " & " + Object.keys(e.also).join(" & ") : ""} treasure chests`,
      desc: e.desc,
      secret: 1,
    })),
  ],
];
function wardrobeView() {
  const e = skinNow(),
    t = SKIN_SRC(),
    n = t.flatMap((e) => e[1]).filter((e) => e.own),
    s = t.reduce((e, t) => e + t[1].length, 0),
    i = e ? t.flatMap((e) => e[1]).find((t) => t.k === e)?.n || e : "Plain",
    a = TITLES.filter((e) => "none" !== e[0]),
    o = a.filter((e) => e[2]()),
    card = (t) =>
      `<button class="wd-skin ${t.own ? "got" : "locked"} ${e === t.k && t.own ? "on" : ""} skinchip-${t.k}" ${t.own ? `data-act="skin-pick" data-id="${t.k}"` : t.shop ? 'data-act="hub" data-id="house"' : "disabled"}>\n      <span class="wd-sw"></span><b>${t.own || !t.secret ? t.n : "???"}</b><small>${t.own ? (e === t.k ? "✓ wearing" : "tap to wear") : "🔒 " + t.how}</small></button>`;
  return `<div class="panel wardrobe"><h2>👑 Wardrobe</h2><small class="muted">Every look you've unlocked, in one place. Looks are kept forever, through ascensions and transcendence.</small>\n    <div class="stage wd-prev"><div class="stage-bg mine"></div><div class="stage-icon">${itemIcon("copper_ore")}</div><div class="stage-name">${i}</div></div>\n    <small class="muted center">${"lightning" === e ? "Tap the preview to see it strike." : "This is how your skill stations look."}</small></div>\n  <div class="panel"><h3>🖼️ Station skins <small class="muted">· ${n.length}/${s}</small></h3>\n    <button class="wd-skin wd-plain ${e ? "" : "on"}" data-act="skin-pick" data-id="none"><span class="wd-sw"></span><b>Plain</b><small>${e ? "tap to wear" : "✓ wearing"}</small></button>\n    ${t.map(([e, t]) => `<h4 class="wd-h">${e} <small class="muted">${t.filter((e) => e.own).length}/${t.length}</small></h4><div class="wd-grid">${t.map(card).join("")}</div>`).join("")}</div>\n  <div class="panel"><h3>🏷️ Titles <small class="muted">· ${o.length}/${a.length}</small></h3><small class="muted">Shown under the game name at the top.</small>\n    <div class="chips"><button class="chip ${S.lifetime.title && "none" !== S.lifetime.title ? "" : "on"}" data-act="title" data-id="none">No title</button>${a
    .map(([e, t, n]) => {
      const s = n(),
        i = S.lifetime.title === e && s;
      return `<button class="chip ${i ? "on" : ""} ${s ? "" : "locked"}" ${s ? `data-act="title" data-id="${e}"` : "disabled"}>${i ? "✓ " : s ? "" : "🔒 "}${t}</button>`;
    })
    .join(
      "",
    )}</div></div>\n  <div class="panel row-between small"><div>👗 <b>Outfits</b><br><small class="muted">Cosmetic clothing lives in the Costume room</small></div><button class="btn small" data-act="hub" data-id="costume">Open</button></div>`;
}
((VIEWS.wardrobe = function () {
  return "function" == typeof rebrand ? rebrand(wardrobeView()) : wardrobeView();
}),
  HUB_VIEWS.includes("wardrobe") || HUB_VIEWS.push("wardrobe"),
  MORE_GROUPS.find((e) => e[0].includes("Progression"))?.[1].splice(4, 0, "wardrobe"),
  (regroupMore = ((e) =>
    function (t) {
      const n = SKIN_SRC()
          .flatMap((e) => e[1])
          .filter((e) => e.own).length,
        s = `<button class="hub-tile" data-act="hub" data-id="wardrobe"><span class="ht-icon">👑</span><b>Wardrobe</b><small>${n} skin${1 === n ? "" : "s"} · titles</small></button>`;
      return e(
        t.includes('data-id="wardrobe"')
          ? t
          : t.replace(
              '<button class="hub-tile" data-act="hub" data-id="character">',
              s + '<button class="hub-tile" data-act="hub" data-id="character">',
            ),
      );
    })(regroupMore)),
  (viewSig = ((e) =>
    function () {
      return "wardrobe" === UI.view
        ? e() + "|wd" + (S.lifetime.skin || "") + (S.lifetime.title || "") + (S.lifetime.skinsBought || []).length + msReached()
        : e();
    })(viewSig)),
  (cosmeticPanel = ((e) =>
    function () {
      return e().replace(
        "<h3>🎨 Cosmetic shop",
        '<button class="btn small fr" data-act="hub" data-id="wardrobe">👑 Wardrobe</button><h3>🎨 Cosmetic shop',
      );
    })(cosmeticPanel)));
for (const e in _iconCache) e.startsWith("dye_") && delete _iconCache[e];
//# sourceURL=ext97.js
