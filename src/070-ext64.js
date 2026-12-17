"use strict";
const VAULT_MAX = 12,
  VAULT_FREE = 2,
  vault = () => (S.lifetime.vault ||= { bought: 0, items: [] }),
  vaultOpen = () => (S.trans?.perks?.vault || 0) > 0 || (S.lifetime.vault?.items?.length || 0) > 0,
  vaultSlots = () => (vaultOpen() ? Math.min(12, 2 + vault().bought) : 0),
  runKey = () => `${lifeAsc()}:${tcount()}:${S.apo?.count || 0}`,
  vaultEss = (t) => Math.round(10 * Math.pow(1.6, t)),
  vaultCoin = (t) => Math.round(5e6 * Math.pow(8, t)),
  vaultable = (t) => {
    const a = ITEMS[t];
    return !(!a || !a.slot || a.cosmetic || a.outfit || a.costumeSet || a.perk);
  };
function vaultPut(t) {
  const a = vault();
  if (!vaultable(t) || have(t) < 1) return !1;
  if (a.items.length >= vaultSlots()) return (toast("🔐 The vault is full. Buy another slot or take something out.", "warn"), !1);
  const e = "function" == typeof carriedInBank ? carriedInBank(t) > 0 : isCarried(t);
  return (
    remove(t, 1),
    a.items.push({ id: t, run: e ? "carried" : runKey() }),
    e && "function" == typeof carryN && (carryN()[t]--, syncCarried()),
    toast(`🔐 ${ITEMS[t].name} is in your vault. It'll still be here after you Transcend.`, "rare", 3500),
    !0
  );
}
function vaultTake(t) {
  const a = vault(),
    e = a.items[t];
  e &&
    (a.items.splice(t, 1),
    add(e.id, 1),
    e.run !== runKey()
      ? (carryAdd(e.id),
        toast(`🔐 ${ITEMS[e.id].name} is back in your bank. It came from an earlier run, so it can be worn but not sold.`, "", 4500))
      : toast(`🔐 ${ITEMS[e.id].name} is back in your bank.`, "", 2500));
}
function vaultBuy(t) {
  const a = vault(),
    e = a.bought;
  if (vaultOpen() && !(vaultSlots() >= 12)) {
    if ("ess" === t) {
      const t = vaultEss(e);
      if ((S.asc.essence || 0) < t) return toast(`🔐 You need ${fmt(t)} essence for the next vault slot.`, "warn");
      S.asc.essence -= t;
    } else {
      const t = vaultCoin(e);
      if (S.coins < t) return toast(`🔐 You need 🪙${fmt(t)} for the next vault slot.`, "warn");
      S.coins -= t;
    }
    (a.bought++, toast(`🔐 Vault slot ${vaultSlots()} unlocked!`, "rare", 3e3));
  }
}
function vaultModal() {
  const t = vault(),
    a = vaultSlots();
  if (!vaultOpen())
    return openModal(
      '<div class="item-modal vault"><h2>🔐 The Vault</h2><p>Keep a few pieces of gear through ascension: a spare Barrows body, a collection piece, a weapon you\'re not using yet.</p><p class="y">Unlocks at your first ascension with 2 slots.</p><div class="row-btns"><button class="btn big" data-act="close">OK</button></div></div>',
    );
  const e = Array.from({ length: a }, (a, e) => {
      const n = t.items[e];
      return n
        ? `<button class="v-slot full" data-act="vault-take" data-i="${e}">${itemIcon(n.id)}<b>${ITEMS[n.id].name}</b><small>${n.run === runKey() ? "Take out" : "Take out · kept from an earlier run"}</small></button>`
        : '<div class="v-slot empty"><span>Empty</span></div>';
    }).join(""),
    n = t.bought,
    s = a < 12,
    l = Object.keys(S.bank)
      .filter((t) => have(t) > 0 && vaultable(t))
      .sort((t, a) => (ITEMS[a].value || 0) - (ITEMS[t].value || 0))
      .slice(0, 40);
  openModal(
    `<div class="item-modal vault"><h2>🔐 The Vault <small class="muted">${t.items.length}/${a}</small></h2>\n    <p class="small muted">Gear in here survives ascension and transcendence. Taken out in a later run, it can be worn but not sold.</p>\n    <div class="v-grid">${e}</div>\n    ${s ? `<div class="row-btns"><button class="btn ${S.coins >= vaultCoin(n) ? "" : "poor"}" data-act="vault-buy" data-cur="coin">+1 slot · 🪙${fmt(vaultCoin(n))}</button></div>` : '<p class="small y">All 12 slots unlocked.</p>'}\n    ${t.items.length < a ? "<h3>Put gear in</h3>" + (l.length ? `<div class="v-pick">${l.map((t) => `<button class="v-row" data-act="vault-put" data-id="${t}">${itemIcon(t)}<span>${ITEMS[t].name}${have(t) > 1 ? ` <small class="muted">×${fmt(have(t))}</small>` : ""}</span><b>＋</b></button>`).join("")}</div>` : '<p class="small muted">No gear in your bank.</p>') : ""}\n    <div class="row-btns"><button class="btn big" data-act="close">Done</button></div></div>`,
  );
}
function boot64() {
  (boot63(), vault(), (UI.force = !0), render());
}
((viewBank = ((t) =>
  function () {
    const a = vault(),
      e = `<div class="panel row-between small vault-bar"><div>🔐 <b>Vault</b> <small class="muted">${vaultOpen() ? `${a.items.length}/${vaultSlots()} · gear kept through ascension` : "unlocks at your first ascension"}</small></div><button class="btn small" data-act="vault-open">Open</button></div>`;
    return t().replace(/(<div class="chips one-row auto-tabs">)/, e + "$1");
  })(viewBank)),
  (VIEWS.bank = ((t) =>
    function () {
      return rebrand(t());
    })(viewBank)),
  (viewSig = ((t) =>
    function () {
      return "bank" === UI.view ? t() + "|v" + vault().items.length + vaultSlots() : t();
    })(viewSig)),
  (openItemModal = ((t) =>
    function (a, e) {
      if ((t.apply(this, arguments), e || !vaultOpen() || !vaultable(a) || have(a) < 1)) return;
      const n = vault(),
        s = n.items.length < vaultSlots(),
        l = $("#modal .item-modal") || $("#modal");
      l &&
        l.insertAdjacentHTML(
          "beforeend",
          `<div class="row-btns"><button class="btn ${s ? "" : "poor"}" data-act="vault-put" data-id="${a}" data-close="1">🔐 Keep in vault <small>${n.items.length}/${vaultSlots()}</small></button></div>`,
        );
    })(openItemModal)),
  document.addEventListener(
    "click",
    (t) => {
      const a = t.target.closest("[data-act]");
      if (!a) return;
      const e = a.dataset.act;
      e.startsWith("vault-") &&
        (t.stopImmediatePropagation(),
        "vault-open" === e && vaultModal(),
        "vault-put" === e && (vaultPut(a.dataset.id) && a.dataset.close ? closeModal() : a.dataset.close || vaultModal()),
        "vault-take" === e && (vaultTake(+a.dataset.i), vaultModal()),
        "vault-buy" === e && (vaultBuy(a.dataset.cur), vaultModal()),
        (UI.force = !0),
        render());
    },
    !0,
  ),
  (ascend = ((t) =>
    function () {
      const a = lifeAsc(),
        e = t.apply(this, arguments);
      return (
        0 === a &&
          1 === lifeAsc() &&
          setTimeout(
            () => toast("🔐 The Vault is unlocked (Bank page): 2 slots for gear you want to keep through future ascensions.", "rare", 8e3),
            2500,
          ),
        e
      );
    })(ascend)));
//# sourceURL=ext64.js
