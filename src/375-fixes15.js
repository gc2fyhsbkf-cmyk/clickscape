let FX_MINS = null,
  FX_LOGOF = null;
const fxIdx = () => {
    if (!FX_MINS) {
      ((FX_MINS = {}), (FX_LOGOF = {}));
      for (const a of Object.values(ACTIONS)) {
        if (!a || a.retired || !a.out) continue;
        const s = Math.max(a._s0 || 0, a._s || 0);
        for (const id in a.out)
          if (((FX_MINS[id] = Math.min(FX_MINS[id] ?? 99, s)), /_plank$/.test(id) && !FX_LOGOF[id])) {
            const l = Object.keys(a.inp || {}).find((i) => /_logs$|^logs$/.test(i));
            l && (FX_LOGOF[id] = l);
          }
      }
    }
  },
  FX_POOL = {};
thPool = ((o) =>
  function (k) {
    const P = o.apply(this, arguments);
    if (!Array.isArray(P)) return P;
    if (FX_POOL[k]?.src === P) return FX_POOL[k].out;
    try {
      fxIdx();
      const out = P.map((e) => ({ ...e }));
      for (const e of out) null != FX_MINS[e.id] && (e.s = Math.min(e.s, FX_MINS[e.id]));
      if (/lumber/.test(k))
        for (const e of out) {
          const lid = FX_LOGOF[e.id];
          if (!lid) continue;
          const log = out.find((x) => x.id === lid);
          log && e.L <= log.L && ((e.L = log.L + 2), (e.need = (e.need || 0) + 1), e.s < log.s && (e.s = log.s));
        }
      return (out.sort((x, y) => x.s - y.s || x.L - y.L), (FX_POOL[k] = { src: P, out: out }), out);
    } catch (e) {
      return P;
    }
  })(thPool);
for (let k = 1; k <= 6; k++) {
  const it = ITEMS[`jbox_${k}`];
  it && (delete it.emoji, (it.kind = "chest"));
}
try {
  for (let k = 1; k <= 6; k++) ITEM_ART[`jbox_${k}`] = { v: 1 };
} catch (e) {}
const FX_ICO = {},
  fxHref = (h) => (/<image [^>]*href="([^"]+)"/.exec(h || "") || [])[1];
function kitTxt(eq) {
  const b = eq?.body;
  if (!(b && SETS?.[b])) return `${KIT_SLOTS.filter((s) => eq?.[s]).length}/${KIT_SLOTS.length} pieces`;
  return `${(ITEMS[b]?.name || "").replace(/\s*\(\+\d\)|\s*\+\d$/, "").split(" ")[0]} set · ${["weapon", "shield", "ring"].filter((s) => eq?.[s]).length}/3`;
}
function fxCrush(id, all) {
  const P = jwParse(id);
  if (!P || P.ring) return 0;
  const n = all ? have(id) : Math.min(1, have(id));
  return n ? (remove(id, n), add(jwScroll(P.t), n), n) : 0;
}
((itemIcon = ((o) =>
  function (id) {
    if ("string" != typeof id || !/^j[gr]_/.test(id)) return o.apply(this, arguments);
    if (FX_ICO[id]) return FX_ICO[id];
    try {
      const P = jwParse(id);
      if (!P) return o.apply(this, arguments);
      const gem = JW_G[P.t][2],
        gh = fxHref(o.call(this, gem)),
        glow = ["", "drop-shadow(0 0 3px #7ab8ff)", "drop-shadow(0 0 4px #ffd84a) drop-shadow(0 0 2px #fff6c0)"][P.g];
      if (P.ring) {
        const bh = fxHref(o.call(this, JW_G[P.t][7]));
        if (bh)
          return (FX_ICO[id] =
            `<svg viewBox="0 0 64 64" class="ico" aria-hidden="true" style="filter:${glow || "none"}"><image href="${bh}" x="2" y="10" width="60" height="54"/>${gh ? `<image href="${gh}" x="20" y="0" width="26" height="26"/>` : ""}</svg>`);
      } else if (gh)
        return (FX_ICO[id] =
          `<svg viewBox="0 0 64 64" class="ico" aria-hidden="true" style="filter:${glow || "none"}"><image href="${gh}" x="0" y="0" width="64" height="64"/></svg>`);
    } catch (e) {}
    return o.apply(this, arguments);
  })(itemIcon)),
  (roomList = ((o) =>
    function (st) {
      let h = o.apply(this, arguments);
      if ("string" != typeof h) return h;
      try {
        h = h.replace(/<div class="jw-entry">[\s\S]*?<\/div>/, "");
        const tab = (/<button class="sm-tab on" data-act="sm-tab" data-st="[^"]+" data-id="([a-z]+)"/.exec(h) || [])[1],
          card = (act, ic, t, sub) =>
            `<button class="jw-card" data-act="${act}"><span class="jw-card-i">${ic}</span><span><b>${t}</b><small>${sub}</small></span><span class="jw-card-go">›</span></button>`;
        let add = "";
        ("craft" !== st ||
          ("jewel" !== tab && /sm-tabs/.test(h)) ||
          (add = card(
            "jw-box",
            itemIcon("jr_ruby_m_dmg_1"),
            "Create rings",
            `Enchanted gem + band → ring (gems are enchanted at the Rune Altar). ${jwOwned().filter((id) => jwParse(id) && !jwParse(id).ring).length} enchanted gems waiting.`,
          )),
          "runealtar" !== st ||
            ("ench" !== tab && /sm-tabs/.test(h)) ||
            (add = card(
              "jw-ench",
              itemIcon("jg_emerald_wc_dbl_2"),
              "Gem Enchanting",
              "Cut gem + Enchanting Scroll → an enchanted gem with a random bonus. Then make it a ring at Crafting › Jewellery › Create rings.",
            )),
          add &&
            (h = /<p class="sm-note">[\s\S]*?<\/p>/.test(h)
              ? h.replace(/(<p class="sm-note">[\s\S]*?<\/p>)/, `$1${add}`)
              : h.replace(/(<h2>[\s\S]*?<\/h2>)/, `$1${add}`)));
      } catch (e) {}
      return h;
    })(roomList)),
  (openItemModal = ((o) =>
    function (id) {
      const r = o.apply(this, arguments);
      try {
        if (/^jbox_\d$/.test(id)) {
          const m = document.querySelector("#modal .item-modal, #modal > div");
          if (m && !m.querySelector(".jw-open")) {
            const b = document.createElement("div");
            ((b.className = "jw-open"), (b.innerHTML = '<button class="btn big" data-act="jw-box">💍 Open the Jewellery Box</button>'));
            const h = m.querySelector("h2");
            (h?.parentNode || m).insertBefore(b, h ? h.nextSibling : m.firstChild);
          }
        }
      } catch (e) {}
      return r;
    })(openItemModal)),
  (jwBoxHTML = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const cap = jwBoxCap();
        if (
          ((h = h.replace(
            /(<p class="small muted">)(Holding [^<]*|Make a Jewellery Box[^<]*)(<\/p>)/,
            (m, a, t, c) =>
              `${a}${t}${cap ? ` Anything past ${cap > 1e8 ? "that" : cap} kinds simply stays in your bank: nothing is lost, and the box takes them in as soon as there's room.` : ""}${c}`,
          )),
          "set" === UI.jwTab)
        ) {
          const nF = jwOwned()
            .filter((id) => {
              const P = jwParse(id);
              return P && !P.ring && 0 === P.g;
            })
            .reduce((s, id) => s + have(id), 0);
          ((h = h.replace(
            /(<div class="jw-list">)/,
            `<p class="small muted">Don't want a gem? <b>Crush</b> it: the gem is destroyed and you get its Enchanting Scroll back. (Dark Magic can also transmute any of them.)</p>${nF ? `<button class="btn small" data-act="fx-crushf">Crush all Faint gems (${nF})</button>` : ""}$1`,
          )),
            (h = h.replace(
              /(<button class="btn small[^"]*" data-act="jw-set" data-id="([^"]+)"[^>]*>Create ring<\/button>)/g,
              '$1<button class="btn small ghost" data-act="fx-crush" data-id="$2" title="Destroy the gem, get its Enchanting Scroll back">Crush</button>',
            )));
        }
        h = h.replace(/<div class="jw-row([^"]*)">(<span class="jw-ico">[\s\S]*?<\/span>)<div><b>/g, (m, c, ic) =>
          m.replace("<div><b>", '<div class="fx-name"><b>'),
        );
      } catch (e) {}
      return h;
    })(jwBoxHTML)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="fx-crush"],[data-act="fx-crushf"]');
      if (!b) return;
      (e.stopImmediatePropagation(), e.preventDefault());
      let n = 0;
      if ("fx-crush" === b.dataset.act) n = fxCrush(b.dataset.id, !1);
      else
        for (const id of jwOwned()) {
          const P = jwParse(id);
          P && !P.ring && 0 === P.g && (n += fxCrush(id, !0));
        }
      n && toast(`🔨 Crushed ${n} gem${n > 1 ? "s" : ""}: Enchanting Scroll${n > 1 ? "s" : ""} returned.`);
      try {
        jwOpen("box");
      } catch (er) {}
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.jw-card{display:flex;align-items:center;gap:10px;width:100%;margin:6px 0 10px;padding:8px 10px;border-radius:12px;border:2px solid #e8c040;background:linear-gradient(rgba(232,192,64,.18),rgba(232,192,64,.06));color:inherit;text-align:left;cursor:pointer}\n.jw-card-i .ico,.jw-card-i img,.jw-card-i svg{width:42px;height:42px}.jw-card b{display:block;font-size:1.05rem;color:#ffd86a}.jw-card small{display:block;opacity:.85}.jw-card>span:nth-child(2){flex:1;min-width:0}.jw-card-go{font-size:1.6rem;color:#ffd86a}\n.jw-open{margin:6px 0 10px}.jw-row .btn.ghost{margin-left:4px;opacity:.85}"),
      document.head.appendChild(s));
  })());
//# sourceURL=fixes15.js
