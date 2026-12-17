const PR_P = 2e-4,
  PR_PITY = 15e3,
  PR_EACH = 0.01,
  PR_WING = 0.05,
  PR_WINGS = [
    ["mining", "⛏️", "Ores & Stone", ["mine"]],
    ["woodcutting", "🪵", "Timber", ["forest"]],
    ["fishing", "🐟", "Fish", ["fish"]],
    ["hunter", "🪶", "Hunting", ["hunt"]],
    ["farming", "🌾", "Harvest", ["field", "pasture"]],
  ],
  PRS = () => (S.pris ||= { cnt: {}, held: {}, don: {} });
let PR_LIST = null;
function prList() {
  if (PR_LIST) return PR_LIST;
  PR_LIST = { wing: {}, of: {} };
  for (const [sk, , , sts] of PR_WINGS) {
    const ids = [];
    for (const st of sts)
      for (const a of STATION_ACTIONS[st] || []) {
        if (!a || a.retired || (a._s || 0) > 0) continue;
        const outs = a.spot ? a.spot.map((x) => x[0]) : Object.keys(a.out || {});
        for (const id of outs)
          !ITEMS[id] || ids.includes(id) || PR_LIST.of[id] || /seed|burnt/.test(id) || (ids.push(id), (PR_LIST.of[id] = sk));
      }
    PR_LIST.wing[sk] = ids;
  }
  return PR_LIST;
}
const prOwned = (id) => !(!PRS().held[id] && !PRS().don[id]);
function prRoll(id, n) {
  if (!n || n <= 0 || prOwned(id) || !prList().of[id]) return;
  const P = PRS(),
    c0 = P.cnt[id] || 0;
  P.cnt[id] = c0 + n;
  if (!(c0 + n >= 15e3 || rnd() < 1 - Math.pow(0.9998, Math.min(n, 5e3)))) return;
  P.held[id] = 1;
  const nm = ITEMS[id].name,
    msg = `✨ <b>Pristine ${nm}!</b> One of a kind: donate it at the 🏛️ Museum (Village).`;
  if (OFF)
    try {
      OFFLOG.push(`✨ Pristine ${nm} found`);
    } catch (e) {}
  else {
    try {
      (SFX.play("rare"), buzz([40, 40, 80]));
    } catch (e) {}
    if (UI.modal) return toast(msg, "rare", 6e3);
    openModal(
      `<div class="item-modal pr-m"><div class="pr-big">${prIcon(id)}</div><h2>✨ Pristine ${nm}</h2><p>A flawless one, found after ${fmt(c0 + n)} gathered. There's only one of these, and now it's yours.</p><p class="muted small">It can't be sold or used. Donate it to the Museum for +1% ${SKILLS[prList().of[id]].name} speed, forever.</p><div class="row-between"><button class="btn" data-act="pr-donate" data-id="${id}">🏛️ Donate now</button><button class="btn ghost" data-act="pr-museum">See the Museum</button><button class="btn ghost" data-act="pr-close">Later</button></div></div>`,
    );
  }
}
const prIcon = (id) => `<span class="pr-ic">${itemIcon(id)}</span>`;
function prDonated(sk) {
  return (prList().wing[sk] || []).filter((id) => PRS().don[id]).length;
}
function prBonus(sk) {
  const n = prDonated(sk),
    all = (prList().wing[sk] || []).length;
  return 0.01 * n + (all && n >= all ? 0.05 : 0);
}
function prDonate(id) {
  const P = PRS();
  if (!P.held[id]) return;
  (delete P.held[id], (P.don[id] = 1));
  const sk = prList().of[id],
    all = prList().wing[sk].length,
    n = prDonated(sk);
  toast(
    `🏛️ Pristine ${ITEMS[id].name} is on display. ${SKILLS[sk].name} +${Math.round(100 * prBonus(sk))}% speed${n >= all ? " · wing complete! +5%" : ""}`,
    "rare",
    5e3,
  );
  try {
    recalc();
  } catch (e) {}
}
function prPanel() {
  if (!S?.tut?.done) return "";
  const P = PRS(),
    L = prList(),
    held = Object.keys(P.held).filter((id) => ITEMS[id]),
    wings = PR_WINGS.map(([sk, ic, name]) => {
      const ids = L.wing[sk] || [],
        n = prDonated(sk),
        tiles = ids
          .map((id) => {
            const d = P.don[id],
              h = P.held[id],
              c = P.cnt[id] || 0;
            return `<div class="pr-tile ${d ? "don" : h ? "held" : ""}" title="${ITEMS[id].name}">${d || h ? prIcon(id) : `<span class="pr-sil">${itemIcon(id)}</span>`}<small>${d ? "on display" : h ? `<button class="btn small" data-act="pr-donate" data-id="${id}">Donate</button>` : `${stk(c, 15e3)}/${fmt(15e3)}`}</small></div>`;
          })
          .join("");
      return `<details class="pr-wing"${held.some((id) => L.of[id] === sk) ? " open" : ""}><summary>${ic} ${name} wing <span class="muted">${n}/${ids.length}</span><span class="pr-bon">${SKILLS[sk].name} +${Math.round(100 * prBonus(sk))}%</span></summary><div class="pr-grid">${tiles}</div></details>`;
    }).join("");
  return `<div class="panel pr-panel"><div class="row-between"><h3>🏛️ Museum</h3>${held.length ? `<button class="btn small" data-act="pr-all">Donate all ${held.length}</button>` : ""}</div>\n    <p class="muted small">Every resource you gather has a 1-in-5,000 chance to be <b>pristine</b>, guaranteed by the 15,000th. One of each, ever. Each one on display: +1% speed for its skill; a full wing +5% more. The number under each is how many you've gathered toward the guarantee.</p>${wings}</div>`;
}
((doYield = ((o) =>
  function (st, a) {
    const r = o.apply(this, arguments);
    try {
      if (r > 0 && a && PR_WINGS.some((w) => w[3].includes(st))) {
        const id = a.spot ? a.spot[0][0] : Object.keys(a.out || {})[0];
        id && prRoll(id, r);
      }
    } catch (e) {}
    return r;
  })(doYield)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (!S?.pris) return r;
        for (const [sk] of PR_WINGS) {
          const b = prBonus(sk);
          if (b)
            for (const st of SKILL_STATIONS[sk] || [])
              (void 0 !== M.rate[st] && (M.rate[st] *= 1 + b), void 0 !== M.tap[st] && (M.tap[st] *= 1 + b));
        }
      } catch (e) {}
      return r;
    })(recalc)),
  (VIEWS.village = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        return h + prPanel();
      } catch (e) {
        return h;
      }
    })(VIEWS.village)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="pr-donate"],[data-act="pr-all"],[data-act="pr-close"]');
      if (b) {
        if ((e.stopImmediatePropagation(), "pr-close" === b.dataset.act)) return closeModal();
        if ("pr-all" === b.dataset.act) for (const id of Object.keys(PRS().held)) prDonate(id);
        else (prDonate(b.dataset.id), b.closest(".pr-m") && closeModal());
        ((UI.force = !0), render());
      }
    },
    !0,
  ));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".pr-ic{position:relative;display:inline-flex;filter:drop-shadow(0 0 4px rgba(255,216,106,.9)) saturate(1.3) brightness(1.1)}\n.pr-ic::after{content:'✨';position:absolute;right:-6px;top:-8px;font-size:.75em;animation:prTw 1.6s ease-in-out infinite}\n@keyframes prTw{0%,100%{opacity:.4;transform:scale(.8)}50%{opacity:1;transform:scale(1.1)}}\n.pr-big{font-size:3rem;text-align:center}.pr-big .gi,.pr-big img{width:72px;height:72px}\n.pr-wing{border-top:1px solid rgba(255,255,255,.07);padding:6px 0}.pr-wing summary{cursor:pointer;font-weight:700;display:flex;gap:8px;align-items:center}.pr-bon{margin-left:auto;color:#9fd0ff;font-size:.8rem;font-weight:400}\n.pr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px;margin-top:6px}\n.pr-tile{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;border:1px solid rgba(255,255,255,.08);border-radius:8px;background:rgba(14,19,29,.45);text-align:center}\n.pr-tile small{font-size:.65rem;color:var(--muted)}.pr-tile.don{border-color:rgba(255,216,106,.6);background:rgba(80,60,10,.25)}.pr-tile.held{border-color:#7be07b}\n.pr-sil{filter:grayscale(1) brightness(.35);opacity:.6}.pr-tile .gi,.pr-tile img{width:34px;height:34px}"),
    document.head.appendChild(s));
}
try {
  const i = SKILL_ORDER.indexOf("prayer"),
    j = SKILL_ORDER.indexOf("bosshunter");
  i >= 0 && j >= 0 && ((SKILL_ORDER[i] = "bosshunter"), (SKILL_ORDER[j] = "prayer"));
} catch (e) {}
//# sourceURL=pristine.js
