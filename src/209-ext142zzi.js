"use strict";
const KIT_SLOTS = ["weapon", "head", "body", "legs", "shield", "hands", "feet"],
  KIT_STYLES = [
    ["melee", "⚔️", "Melee"],
    ["ranged", "🎯", "Ranged"],
    ["magic", "🔮", "Magic"],
  ],
  kitOf = (t) => ((S.kit ||= {})[t] ||= {}),
  kitActive = () => S.kitStyle || (ITEMS[S.equip?.weapon] ? ocStyle(ITEMS[S.equip.weapon]) : "melee"),
  kitStyleOf = (t) => ocStyle(t);
let KIT_DIRECT = !1;
function kitPut(t, e) {
  const i = ITEMS[e];
  if (!i || !remove(e, 1)) return !1;
  const a = kitOf(t);
  return (
    a[i.slot] && add(a[i.slot], 1),
    "weapon" === i.slot && i.twoHanded && a.shield && (add(a.shield, 1), (a.shield = null)),
    "shield" === i.slot && ITEMS[a.weapon]?.twoHanded && (add(a.weapon, 1), (a.weapon = null)),
    (a[i.slot] = e),
    !0
  );
}
function kitSwitch(t) {
  const e = kitActive();
  if (t === e) return;
  const i = {};
  for (const t of KIT_SLOTS) i[t] = S.equip[t] || null;
  const a = kitOf(t);
  for (const t of KIT_SLOTS) S.equip[t] = a[t] || null;
  ((S.kit[e] = i), (S.kit[t] = {}), (S.kitStyle = t));
  const n = ["defence", "r_long", "m_def"].includes(S.combat.style);
  ((S.combat.style = { melee: n ? "defence" : "attack", ranged: n ? "r_long" : "r_acc", magic: n ? "m_def" : "m_std" }[t]),
    recalc(),
    toast(`${KIT_STYLES.find((e) => e[0] === t)[1]} Switched to your ${KIT_STYLES.find((e) => e[0] === t)[2]} set.`),
    (UI.force = !0),
    render());
}
function kitChips() {
  const t = kitActive();
  return `<div class="kit-row">${KIT_STYLES.map(([e, i, a]) => {
    const n = e === t ? S.equip : kitOf(e),
      s = KIT_SLOTS.filter((t) => n[t]).length;
    return `<button class="kit-btn ${e === t ? "on" : ""}" data-act="kit-sw" data-id="${e}"><span>${i}</span><b>${a}</b><small>${"function" == typeof kitTxt ? kitTxt(n) : s + "/" + KIT_SLOTS.length + " pieces"}</small></button>`;
  }).join("")}</div>`;
}
((equip = ((t) =>
  function (e) {
    const i = ITEMS[e];
    if (!KIT_DIRECT && i && KIT_SLOTS.includes(i.slot) && !i.cosmetic && "tool" !== i.cat && have(e)) {
      const t = kitStyleOf(i),
        a = kitActive();
      if (t !== a) {
        if (!reqOk(i.req)) return toast(`You need ${reqText(i.req)} to wear that.`, "warn");
        if (kitPut(t, e)) {
          const a = KIT_STYLES.find((e) => e[0] === t);
          (toast(`${itemIcon(e)}<span>Added ${i.name} to your ${a[1]} ${a[2]} set</span>`), (UI.force = !0));
        }
        return;
      }
    }
    return t.apply(this, arguments);
  })(equip)),
  (equipBest = ((t) =>
    function () {
      KIT_DIRECT = !0;
      try {
        return t.apply(this, arguments);
      } finally {
        KIT_DIRECT = !1;
      }
    })(equipBest)),
  (recalc = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        const t = ITEMS[S.equip?.weapon];
        t && (S.kitStyle = ocStyle(t));
      } catch (t) {}
      return e;
    })(recalc)),
  (cmpGear = ((t) =>
    function (e) {
      const i = ITEMS[e];
      if (!i || !KIT_SLOTS.includes(i.slot) || i.cosmetic || "tool" === i.cat) return t.apply(this, arguments);
      const a = kitStyleOf(i);
      if (a === kitActive()) return t.apply(this, arguments);
      if (i.req && !reqOk(i.req)) return { k: "lock" };
      const n = kitOf(a)[i.slot];
      if (!n) return { k: "up", none: !0 };
      if (n === e) return { k: "worn" };
      const s = ocScore(e, a),
        l = ocScore(n, a);
      return { k: s > l + 0.01 ? "up" : s < l - 0.01 ? "down" : "eq", w: n };
    })(cmpGear)),
  (outclassed = ((t) =>
    function () {
      const e = [];
      for (const [t] of KIT_STYLES) for (const i of Object.values(S.kit?.[t] || {})) i && e.push(i);
      if (!e.length) return t.apply(this, arguments);
      const i = {};
      for (const t of e) ((i[t] ??= S.bank[t] || 0), (S.bank[t] = (S.bank[t] || 0) + 1));
      try {
        return t.apply(this, arguments).filter((t) => (i[t] ?? 1) > 0);
      } finally {
        for (const t in i) i[t] ? (S.bank[t] = i[t]) : delete S.bank[t];
      }
    })(outclassed)),
  (openItemModal = ((t) =>
    function (e) {
      const i = t.apply(this, arguments);
      try {
        const t = ITEMS[e];
        if (!t || !KIT_SLOTS.includes(t.slot) || t.cosmetic) return i;
        const a = kitStyleOf(t);
        if (a === kitActive()) return i;
        const n = document.querySelector(`#modal [data-act="equip"][data-id="${e}"]`),
          s = KIT_STYLES.find((t) => t[0] === a);
        n && (n.textContent = `Add to ${s[1]} ${s[2]} set`);
      } catch (t) {}
      return i;
    })(openItemModal)),
  (VIEWS.combat = ((t) =>
    function () {
      return String(t.apply(this, arguments)).replace(/(<h3>[^<]*Combat style<\/h3>)/, `$1${kitChips()}`);
    })(VIEWS.combat)),
  (VIEWS.character = ((t) =>
    function () {
      const e = t.apply(this, arguments),
        i = kitActive();
      return (
        e +
        `<div class="panel"><h3>🎒 Style sets</h3><p class="small muted">Gear for your other styles waits here. Wear a piece made for another style and it lands in that set.</p>${KIT_STYLES.filter(
          ([t]) => t !== i,
        )
          .map(([t, e, i]) => {
            const a = kitOf(t);
            return `<div class="kit-set"><b>${e} ${i} set</b><div class="kit-slots">${KIT_SLOTS.map((e) => (a[e] ? `<button class="kit-s" data-act="kit-take" data-id="${t}" data-slot="${e}" title="${esc(ITEMS[a[e]].name)} (tap to put back in the bank)">${itemIcon(a[e])}</button>` : `<span class="kit-s empty" title="${e}">·</span>`)).join("")}</div><button class="btn small" data-act="kit-sw" data-id="${t}">Switch</button></div>`;
          })
          .join("")}</div>`
      );
    })(VIEWS.character)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="kit-sw"],[data-act="kit-take"],[data-act="gp-view"]');
      if (!e) return;
      if ((t.stopImmediatePropagation(), "gp-view" === e.dataset.act)) return ((UI.gpView = e.dataset.id), (UI.force = !0), void render());
      if ("kit-sw" === e.dataset.act) return (S.combat.fighting && retreat(), (UI.gpView = null), kitSwitch(e.dataset.id));
      const i = kitOf(e.dataset.id),
        a = e.dataset.slot;
      i[a] && (add(i[a], 1), (i[a] = null), (UI.force = !0), render());
    },
    !0,
  ),
  (viewSig = ((t) =>
    function () {
      return ["combat", "character", "bank"].includes(UI.view)
        ? t() + "|kit" + JSON.stringify(S.kit || {}) + kitActive() + (UI.gpView || "")
        : t();
    })(viewSig)));
const GP_SLOTS = [
    ["weapon", "🗡️"],
    ["shield", "🛡️"],
    ["head", "⛑️"],
    ["body", "👕"],
    ["legs", "👖"],
    ["hands", "🧤"],
    ["feet", "🥾"],
  ],
  gpShort = (t) =>
    ({ woodcutting: "Woodcut", spellcraft: "Glyphs", construction: "Carpentry", darkmagic: "Alchemy", brewing: "Herbalism" })[t] ||
    SKILLS[t].name;
function gearPreviewHTML(t, e) {
  const i = kitActive(),
    a = KIT_STYLES.some((t) => t[0] === UI.gpView) ? UI.gpView : i,
    n = KIT_STYLES.find((t) => t[0] === a),
    setOf = (t) => (t === i ? S.equip : kitOf(t));
  let s = "";
  {
    const t = S.equip,
      e = setOf(a),
      n = { ...t };
    if (a !== i) for (const t of KIT_SLOTS) n[t] = e[t] || null;
    S.equip = n;
    try {
      s = dollSVG();
    } catch (t) {
    } finally {
      S.equip = t;
    }
  }
  const l = setOf(a),
    r = KIT_SLOTS.filter((t) => l[t]).length,
    o = GP_SLOTS.map(([t, e]) =>
      l[t]
        ? `<span class="gp-s big" title="${esc(ITEMS[l[t]].name)}">${itemIcon(l[t])}</span>`
        : `<span class="gp-s big empty">${e}</span>`,
    ).join(""),
    c = `<div class="gp-main ${a === i ? "on" : ""}"><span class="gp-doll">${s}</span><span class="gp-side"><span class="gp-h"><b>${n[1]} ${n[2]}</b><small>${a === i ? "wearing now" : "function" == typeof kitTxt ? kitTxt(l) : `${r}/${KIT_SLOTS.length} pieces`}</small></span><span class="gp-g3">${o}</span>\n    ${a === i ? '<button class="btn small" data-nav="character">Character ›</button>' : `<button class="btn small" data-act="kit-sw" data-id="${a}">Wear this set</button>`}</span></div><div class="gp-others">${KIT_STYLES.filter(
      (t) => t[0] !== a,
    )
      .map(([t, e, a]) => {
        const n = t === i,
          s = setOf(t),
          l = KIT_SLOTS.filter((t) => s[t]).length;
        return `<button class="gp-set ${n ? "on" : ""}" data-act="gp-view" data-id="${t}"><span class="gp-h"><b>${e} ${a}</b><small>${n ? "wearing now" : l ? `${l}/7 · tap to look` : "empty"}</small></span>\n      <span class="gp-g">${GP_SLOTS.map(([t, e]) => (s[t] ? `<span class="gp-s" title="${esc(ITEMS[s[t]].name)}">${itemIcon(s[t])}</span>` : `<span class="gp-s empty">${e}</span>`)).join("")}</span></button>`;
      })
      .join("")}</div>`,
    d = [
      ["neck", "📿"],
      ["ring", "💍"],
      ["cape", "🧣"],
    ]
      .map(([t, e]) =>
        S.equip[t]
          ? `<span class="gp-s" title="${esc(ITEMS[S.equip[t]].name)}">${itemIcon(S.equip[t])}</span>`
          : `<span class="gp-s empty">${e}</span>`,
      )
      .join(""),
    g = t
      .map(([t, e, i]) => {
        const a = S.equip[t],
          n = ITEMS[a];
        return `<button class="gp-t ${a ? "" : "empty"}" ${a ? `data-act="item-eq" data-slot="${t}"` : `data-act="skill" data-id="${e}"`}><span class="gp-ti">${a ? itemIcon(a) : `<span class="emo">${i}</span>`}</span><b>${gpShort(e)}</b><small>${a ? esc((n.name || "").replace(/ (Pick|Pickaxe|Axe|Hatchet|Rod|Harpoon|Trident|Hammer|Smith's Hammer|Frying Pan|Hoe|Pestle & Mortar|Lockpicks|Sewing Kit|Whittling Knife|Binoculars|Chisel|Saw|Crucible)$/i, "")) : "empty"}</small></button>`;
      })
      .join("");
  return `<div class="gp-sets2">${c}</div><div class="gp-acc"><small class="muted">Jewellery</small>${d}</div>\n    <div class="gp-belt"><div class="gp-bh"><b>🧰 Tool belt</b><small class="muted">${e}/${t.length} filled${e < t.length ? " · empty slots work at ×0.5" : ""}</small></div><div class="gp-tg">${g}</div></div>`;
}
const BELT = () =>
  [
    ["pickaxe", "mining", "⛏️"],
    ["hatchet", "woodcutting", "🪓"],
    ["rod", "fishing", "🎣"],
    ...TOOLS2.map((t) => [t[0], t[1], t[4]]),
    ["symbol", "prayer", "🌙"],
  ].filter(([, t]) => SKILLS[t] && SKILL_ORDER.includes(t));
VIEWS.bank = ((t) =>
  function () {
    let e = t.apply(this, arguments);
    try {
      const t = BELT(),
        i = t.filter(([t]) => S.equip[t]).length,
        cell = ([t, e, i]) => {
          const a = S.equip[t],
            n = ITEMS[a];
          return `<button class="belt2-c ${a ? "" : "empty"}" ${a ? `data-act="item-eq" data-slot="${t}"` : `data-act="skill" data-id="${e}"`} title="${a ? esc(n.name) : "No tool for " + SKILLS[e].name}">\n        <span class="b2-sk">${SKILLS[e].icon}</span><span class="b2-ic">${a ? itemIcon(a) : `<span class="emo">${i}</span>`}</span><small>${a ? esc((n.name || "").split(" ")[0]) : "empty"}</small></button>`;
        };
      if (e.includes("eq-strip")) {
        const a = document.createElement("template");
        a.innerHTML = e;
        const n = a.content.querySelector(".eq-strip");
        if (n) {
          const s = document.createElement("div");
          ((s.className = "gp"), (s.innerHTML = gearPreviewHTML(t, i)), n.replaceWith(s), (e = a.innerHTML));
        }
      }
      e = e.replace(
        /<div class="bank-tools belt">[\s\S]*?<\/div>(?=\s*<)/,
        `<div class="belt2"><div class="belt2-h"><b>🧰 Tool belt</b><small class="muted">${i}/${t.length} slots filled${i < t.length ? ` · ${t.length - i} empty (×0.5 speed)` : ""}</small></div><div class="belt2-g">${t.map(cell).join("")}</div></div>`,
      );
    } catch (t) {}
    return e;
  })(VIEWS.bank);
{
  const t = document.createElement("style");
  ((t.textContent =
    "\n.gp{flex-basis:100%;order:3;margin-top:8px;display:flex;flex-direction:column;gap:8px}.eq-fold .eq-strip{display:none}\n.gp-sets2{display:flex;flex-direction:column;gap:6px}\n.gp-main{display:flex;gap:8px;padding:8px;border-radius:12px;border:1px solid rgba(0,0,0,.6);background:radial-gradient(ellipse at 30% 40%,rgba(255,220,150,.12),rgba(0,0,0,.25))}.gp-main.on{border-color:#e8b04a}\n.gp-doll{flex:0 0 132px;height:176px;display:flex;align-items:center;justify-content:center}.gp-doll svg{width:100%;height:100%}\n.gp-side{flex:1;display:flex;flex-direction:column;gap:6px;min-width:0}.gp-side .gp-h b{font-size:1rem}.gp-side .btn{align-self:flex-start}\n.gp-g3{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.gp-s.big .ico{width:100%;height:100%}.gp-s.big{font-size:.9rem}\n.gp-others{display:grid;grid-template-columns:1fr 1fr;gap:6px}.gp-others .gp-g{grid-template-columns:repeat(7,1fr)}\n.gp-sets{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}\n.gp-set{display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:10px;border:1px solid rgba(0,0,0,.6);background:rgba(0,0,0,.22);color:inherit;font:inherit;text-align:left;min-width:0}\n.gp-set.on{border-color:#e8b04a;background:linear-gradient(rgba(232,176,74,.18),rgba(0,0,0,.2))}\n.gp-h{display:flex;flex-direction:column;line-height:1.1}.gp-h b{font-size:.82rem;white-space:nowrap}.gp-h small{font-size:.62rem;opacity:.75}\n.gp-g{display:grid;grid-template-columns:repeat(4,1fr);gap:2px}.gp-s{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:5px;background:rgba(0,0,0,.35);border:1px solid rgba(0,0,0,.6);font-size:.7rem}\n.gp-s .ico{width:100%;height:100%}.gp-s.empty{border:1px dashed rgba(255,220,150,.25);opacity:.45;filter:grayscale(1)}\n.gp-acc{display:flex;align-items:center;gap:6px}.gp-acc small{width:62px}.gp-acc .gp-s{width:32px;height:32px}\n.gp-belt{padding:6px;border-radius:10px;background:rgba(0,0,0,.22);border:1px solid rgba(0,0,0,.5)}.gp-bh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px}.gp-bh small{font-size:.68rem}\n.gp-tg{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}\n.gp-t{display:flex;flex-direction:column;align-items:center;padding:4px 2px;border-radius:8px;border:1px solid rgba(0,0,0,.6);background:linear-gradient(#4f4434,#3a3125);color:inherit;font:inherit;min-width:0}\n.gp-t.empty{background:rgba(0,0,0,.25);border:1px dashed rgba(255,220,150,.3)}.gp-t.empty .gp-ti{opacity:.35;filter:grayscale(1)}\n.gp-ti .ico,.gp-ti svg{width:28px;height:28px}.gp-ti .emo{font-size:1.3rem}.gp-t b{font-size:.62rem;line-height:1.1;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gp-t small{font-size:.56rem;opacity:.7;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.eq-tools2{display:flex;flex-wrap:wrap;gap:3px;flex-basis:100%;margin-top:4px;padding-left:62px;align-items:center}.eq-tools2>small{font-size:.66rem;margin-right:2px}\n.et2{position:relative;width:24px;height:24px;border-radius:5px;border:1px solid rgba(0,0,0,.6);background:rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center}.et2 .ico{width:20px;height:20px}.et2 .emo{font-size:.8rem;opacity:.35;filter:grayscale(1)}\n.et2.empty{border-style:dashed;border-color:rgba(255,220,150,.3)}.et2 i{position:absolute;top:-5px;left:-4px;font-style:normal;font-size:.55rem;line-height:1}\n.kit-row{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:4px 0 8px}\n.kit-btn{display:flex;flex-direction:column;align-items:center;padding:6px 4px;border-radius:10px;border:1px solid var(--edge,#5a4a30);background:rgba(0,0,0,.25);color:inherit;font:inherit}\n.kit-btn span{font-size:1.3rem}.kit-btn b{font-size:.85rem}.kit-btn small{font-size:.66rem;opacity:.75}.kit-btn.on{background:linear-gradient(#7a5a2a,#5a401c);border-color:#e8b04a}\n.kit-set{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)}.kit-set>b{width:84px;font-size:.85rem}\n.kit-slots{flex:1;display:grid;grid-template-columns:repeat(7,1fr);gap:3px}.kit-s{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:6px;border:1px solid rgba(0,0,0,.6);background:rgba(0,0,0,.3);padding:1px}\n.kit-s.empty{border-style:dashed;opacity:.5}.kit-s .ico{width:100%;height:100%}\n.belt2{max-width:400px;margin:4px auto 10px;padding:8px;border-radius:12px;background:rgba(0,0,0,.22);border:1px solid var(--edge,#5a4a30)}\n.belt2-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}.belt2-h small{font-size:.72rem}\n.belt2-g{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}\n.belt2-c{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 2px 3px;border-radius:9px;border:1px solid rgba(0,0,0,.6);background:linear-gradient(#4f4434,#3a3125);color:inherit;font:inherit;min-width:0}\n.belt2-c.empty{background:rgba(0,0,0,.25);border:1px dashed rgba(255,220,150,.3)}.belt2-c.empty .b2-ic{opacity:.35;filter:grayscale(1)}\n.b2-sk{position:absolute;top:-5px;left:-4px;font-size:.8rem;background:#1a140e;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;border:1px solid #000}\n.b2-ic .ico,.b2-ic svg{width:30px;height:30px}.b2-ic .emo{font-size:1.4rem}.belt2-c small{font-size:.6rem;opacity:.8;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"),
    document.head.appendChild(t));
}
//# sourceURL=ext142zzi.js
