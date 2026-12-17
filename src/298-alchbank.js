const alKeep = () => Math.max(0, Math.floor(alS().keep || 0));
function alBankModal(itemId) {
  const e = alS(),
    pts = Math.floor(e.pts),
    it = itemId && ITEMS[itemId],
    cost = it ? alCost(itemId) : 0;
  openModal(
    `<div class="item-modal al-bank-m"><h2>🔮 Essence bank</h2>\n    <p>You have <b>🔮${fmt(pts)}</b> banked.${it ? ` Making <b>${it.name}</b> costs 🔮${fmt(cost)} each, so spending it all would make about <b>${fmt(Math.floor(pts / Math.max(1, cost)))}</b>.` : ""}</p>\n    <p class="muted small">The circle only spends essence above what you keep. Kept essence stays in the bank for features like the Flux Cauldron.</p>\n    <div class="al-keep-btns">\n      <button class="btn" data-act="alk-set" data-v="0">Spend it all</button>\n      <button class="btn" data-act="alk-set" data-v="${Math.floor(pts / 2)}">Keep 50% (🔮${fmt(Math.floor(pts / 2))})</button>\n      <button class="btn" data-act="alk-set" data-v="${pts}">Keep everything I have</button>\n      <span class="al-kx"><input id="alk-x" type="number" min="0" step="100" value="${alKeep() || Math.min(pts, 3e3)}"><button class="btn" data-act="alk-set" data-v="x">Keep this much</button></span>\n    </div></div>`,
  );
}
((alMake = ((o) =>
  function () {
    const e = alS(),
      k = Math.min(alKeep(), e.pts);
    if (k <= 0) return o.apply(this, arguments);
    e.pts -= k;
    try {
      return o.apply(this, arguments);
    } finally {
      e.pts += k;
    }
  })(alMake)),
  window.addEventListener(
    "click",
    (ev) => {
      const b = ev.target.closest?.("[data-act]");
      if (!b) return;
      const act = b.dataset.act;
      if ("al-ok" === act && "ref" === b.dataset.k) {
        const id = b.dataset.id,
          pts = Math.floor(alS().pts);
        return void setTimeout(() => {
          try {
            alS().refs.some((r) => r?.id === id) && pts > alKeep() && pts >= alCost(id) && alBankModal(id);
          } catch (e) {}
        }, 30);
      }
      if ("alk-open" === act) return (ev.stopImmediatePropagation(), alBankModal(null));
      if ("alk-set" === act) {
        ev.stopImmediatePropagation();
        const v = "x" === b.dataset.v ? Math.max(0, Math.round(+document.getElementById("alk-x")?.value || 0)) : +b.dataset.v;
        ((alS().keep = v),
          closeModal(),
          toast(
            v
              ? `🔮 Keeping 🔮${fmt(v)} in the bank. The circle spends only what's above that.`
              : "🔮 The circle may spend all banked essence.",
          ),
          (UI.force = !0),
          render());
      }
    },
    !0,
  ),
  (alPanel = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const e = alS(),
          pts = Math.floor(e.pts),
          k = alKeep(),
          making = e.refs.some((r) => r && ITEMS[r.id]),
          line = `<div class="al-bank"><div><b>🏦 Banked: 🔮${fmt(pts)}</b>${k ? ` <span class="muted">· keeping 🔮${fmt(Math.min(k, pts))}${pts < k ? ` of ${fmt(k)}` : ""}</span>` : ""}<small class="muted">Fuel turns into essence. ${making ? "Essence above what you keep makes your chosen items." : "Nothing chosen to make, so it all stays banked."} Banked essence also builds the Flux Cauldron (Forge House → Features).</small></div><button class="btn small" data-act="alk-open">Keep…</button></div>`;
        return h.replace(/(<div class="panel al-panel"><div class="row-between">[\s\S]*?<\/div>)/, `$1${line}`);
      } catch (e) {
        return h;
      }
    })(alPanel)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".al-bank{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:6px 0 8px;padding:8px;border:1px solid rgba(160,110,255,.45);border-radius:10px;background:rgba(60,30,110,.25)}.al-bank small{display:block;margin-top:2px}\n.al-mk{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.al-mk-i{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,.06)}.al-mk-i .gi,.al-mk-i img{width:28px;height:28px}.al-mk-i small{display:block;margin:0}.al-mk-h{margin-top:6px!important;color:#e7d3ff}\n.al-keep-btns{display:flex;flex-direction:column;gap:6px}.al-kx{display:flex;gap:6px}.al-kx input{flex:1;min-width:0;padding:6px;border-radius:8px;border:1px solid rgba(200,154,58,.5);background:#0e131d;color:#f3e6c4}"),
    document.head.appendChild(s));
}
function alBankLine() {
  const e = alS(),
    pts = Math.floor(e.pts),
    k = alKeep(),
    making = e.refs.some((r) => r && ITEMS[r.id]),
    R = (e.refs || []).filter((r) => r && ITEMS[r.id]),
    mk = R.length
      ? `<div class="al-mk">${R.map((r) => `<span class="al-mk-i">${itemIcon(r.id)}<b>${ITEMS[r.id].name}</b><small>you have ${fmt(have(r.id))} · 🔮${fmt(alCost(r.id))} each</small></span>`).join("")}</div>`
      : "";
  return `<div class="al-bank"><div><b>🏦 Essence bank: 🔮${fmt(pts)}</b>${k ? ` <span class="muted">· keeping 🔮${fmt(Math.min(k, pts))}${pts < k ? ` of ${fmt(k)}` : ""}</span>` : ""}<small class="muted">Feed the ⚗️ Cauldron to fill it. ${making ? "The ✨ Circle spends what's above your keep amount." : "Nothing picked in the ✨ Circle, so it all stays banked."} Also builds the Flux Cauldron (Forge House → Features).</small>${mk ? `<small class="al-mk-h">✨ Circle is making:</small>${mk}` : ""}</div><button class="btn small" data-act="alk-open">Keep…</button></div>`;
}
((VIEWS.skill = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      if ("darkmagic" === UI.skill) {
        let x = h;
        const m = x.match(/<div class="fbar panel"|<div class="rc">/);
        m && (x = x.replace(m[0], alBankLine() + m[0]));
        const R = (alS().refs || []).filter((r) => r && ITEMS[r.id]),
          tiles = [
            `<button class="fr-tile" data-act="alk-open" title="Essence bank"><span class="emo" style="font-size:2rem">🔮</span><b>${fmt(Math.floor(alS().pts))}</b></button>`,
          ]
            .concat(
              R.map(
                (r, i) =>
                  `<button class="fr-tile ${i ? "" : "cur"}" data-act="item" data-id="${r.id}" title="${ITEMS[r.id].name}">${itemIcon(r.id)}<b data-count="${r.id}">${fmt(have(r.id))}</b></button>`,
              ),
            )
            .join("");
        return (
          (x = x.replace(
            /(<h3>💰 )Essence(<\/h3><div class="fr-pane" data-pane="prod"><div class="fr-grid">)<small class="muted">Nothing yet<\/small>/,
            `$1${R.length ? "Making" : "Essence"}$2${tiles}`,
          )),
          x
        );
      }
    } catch (e) {}
    return h;
  })(VIEWS.skill)),
  (alRoomModal = ((o) =>
    function (kind) {
      const r = o.apply(this, arguments);
      try {
        const m = document.querySelector(".al-room h2");
        m && m.insertAdjacentHTML("afterend", alBankLine());
      } catch (e) {}
      return r;
    })(alRoomModal)),
  (fieldHTML = ((o) =>
    function (st) {
      const h = o.apply(this, arguments);
      if ("fire" !== st) return h;
      try {
        const e = alS(),
          p = Math.floor(e.pts),
          R = (e.refs || []).filter((r) => r && ITEMS[r.id]),
          lab = R.length ? R.map((r) => `${ITEMS[r.id].name} ×${fmt(have(r.id))}`).join(" · ") : p > 0 ? `🔮${fmt(p)} banked` : "";
        if (lab) return h.replace(/(data-f="al_out">[\s\S]*?<small>)([^<]*)(<\/small>)/, `$1${lab}$3`);
      } catch (e) {}
      return h;
    })(fieldHTML)));
//# sourceURL=alchbank.js
