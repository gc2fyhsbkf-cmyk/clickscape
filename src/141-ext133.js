"use strict";
{
  const e = {
    altar: [" · Shrine", " · Temple", " · Cathedral", " · Sanctum"],
    field: [" · Large plot", " · Field", " · Great field", " · Estate"],
    pasture: [" · Big pen", " · Paddock", " · Ranch", " · Grand ranch"],
  };
  for (const a of ["altar", "field", "pasture"]) {
    const t = (STATION_ACTIONS[a] || []).filter((e) => !e.star && 0 === e._s && "number" == typeof e._L && !e.variantOf);
    if (!t.length) continue;
    const r = "altar" === a ? t.filter((e) => "p_bones" === e.id) : [t.slice().sort((e, a) => a._L - e._L || a.xp / a.hp - e.xp / e.hp)[0]];
    for (const n of r) {
      if (VARS[n.id]) continue;
      const r = Math.max(...t.map((e) => e._L)),
        c = Math.max(30, r + 12),
        l = (90 - c) / 3;
      V_TIER_M.forEach((t, r) => {
        const o = Math.round(c + l * r),
          s = `${n.id}_v${r + 1}`;
        if (ACTIONS[s]) return;
        const i = { ...n, id: s, lvl: o, _E: o, _L: o, _s: 0, variantOf: n.id, name: n.name.replace(/^Offer b/, "Offer B") + e[a][r] };
        if ((delete i._lock, "altar" === a)) i.xp = Math.round(n.xp * t * 10) / 10;
        else {
          const e = r + 2;
          ((i.inp = scaleQ(n.inp, e)), (i.out = scaleQ(n.out, e)), (i.hp = n.hp * e), (i.xp = Math.round(n.xp * e * t * 10) / 10));
        }
        (A7(i), (VAR_OF[s] = n.id), (VARS[n.id] ||= []).push(s));
      });
    }
  }
}
const CH_GODS = [
    ["hearth", "The Hearth-Mother", "🕯️"],
    ["mortis", "Mortis, God of Demise", "💀"],
    ["ysra", "Ysra of the Tides", "🌊"],
    ["kaelth", "Kaelth the Smith-Father", "🔨"],
    ["nyxvela", "Nyx-Vela, Lady of Night", "🌙"],
    ["orum", "Orum the Unbroken", "⛰️"],
    ["seraphae", "Seraphae the Dawnbringer", "🌅"],
    ["thalgrim", "Thalgrim of the Deep Roots", "🌳"],
    ["vhorr", "Vhorr, Eater of Stars", "🌌"],
    ["choir", "The Nameless Choir", "🎶"],
    ["aion", "Aion, the First Light", "✨"],
  ],
  chRate = (e) => 0.005 * (e + 1),
  chOpen = (e) => rankOf("prayer") >= e,
  chGod = () => {
    const e = CH_GODS.findIndex((e) => e[0] === S.chapel?.god);
    return e >= 0 && chOpen(e) ? e : -1;
  };
let chAcc = 0;
tickCore = ((e) =>
  function (a) {
    e(a);
    try {
      const e = chGod();
      if (e < 0 || !S.xp) return;
      const t = LV.prayer,
        r = MAX_LVL.prayer;
      if (t >= r) return;
      const n = (XP_TABLE[t + 1] || 0) - (XP_TABLE[t] || 0),
        c = (chRate(e) * n * a) / 60;
      if (((S.xp.prayer = Math.min(XP_TABLE[r], S.xp.prayer + c)), chFavour(c), (chAcc += a), chAcc >= 2)) {
        chAcc = 0;
        levelOf(S.xp.prayer, r) > LV.prayer && (refreshLevels(), recalc());
      }
    } catch (e) {}
  })(tickCore);
const ALLY = {
    warden: {
      n: "Vael the Warden",
      ic: "🛡️",
      k: "order",
      pro: (e) => `${5 * e}% less damage taken · +${3 * e}% crafting speed`,
      con: (e) => `−${4 * e}% combat damage`,
    },
    devourer: {
      n: "Morrak the Devourer",
      ic: "🔥",
      k: "war",
      pro: (e) => `+${5 * e}% combat damage · +${4 * e}% combat XP`,
      con: (e) => `−${4 * e}% gathering speed`,
    },
    verdant: {
      n: "Sylwen the Verdant",
      ic: "🌿",
      k: "bounty",
      pro: (e) => `+${5 * e}% gathering speed · +${3 * e}% sale prices`,
      con: (e) => `−${4 * e}% crafting speed`,
    },
    neutral: {
      n: "Thessa the Wanderer",
      ic: "🕊️",
      k: "none",
      pro: () => "No blessing and no price",
      con: () => "Keep your options open: swear to another god any time",
    },
  },
  FAV_T = [1e3, 1e4, 1e5, 1e6, 1e7],
  allyId = () => (S.chapel?.ally && ALLY[S.chapel.ally] && "neutral" !== S.chapel.ally ? S.chapel.ally : null),
  allyTier = () => {
    const e = S.chapel?.fav || 0;
    let a = 0;
    for (const t of FAV_T) e >= t && a++;
    return allyId() ? Math.max(1, a) : 0;
  };
function chFavour(e) {
  allyId() && e > 0 && ((S.chapel ||= {}).fav = (S.chapel.fav || 0) + e);
}
gainXP = ((e) =>
  function (a, t) {
    const r = allyId(),
      n = allyTier(),
      c = COMBAT_SKILLS.includes(a);
    "devourer" === r && c && (t *= 1 + 0.04 * n);
    const l = ("prayer" === a && S.xp?.prayer) || 0,
      o = e.call(this, a, t);
    return ("prayer" === a && S.xp && chFavour((S.xp.prayer || 0) - l), o);
  })(gainXP);
const chIsGather = (e) => {
  const a = STATION_ACTIONS[e] || [];
  return a.length && a.every((e) => !e.inp || !Object.keys(e.inp).length);
};
function chapelPanel() {
  const e = rankOf("prayer"),
    a = chGod(),
    t = allyId(),
    r = allyTier(),
    n = S.chapel?.fav || 0,
    c = FAV_T.find((e) => n < e);
  return `<div class="panel chapel"><h3>⛪ Chapel</h3><p class="small muted">Pay your respects for passive Prayer XP, no bones needed (offline too). A greater god opens at each Prayer star.</p><div class="ch-gods">${CH_GODS.map((t, r) => (chOpen(r) ? `<button class="ch-god ${r === a ? "on" : ""}" data-act="ch-god" data-id="${t[0]}"><span>${t[2]}</span><b>${t[1]}</b><small>★${r} · ${(100 * chRate(r)).toFixed(1)}% of a level / min</small></button>` : r === e + 1 ? `<div class="ch-god locked"><span>❔</span><b>${t[1]}</b><small>Opens at Prayer ★${r}</small></div>` : "")).join("")}</div>\n    <h3>Allegiance</h3><p class="small muted">Swear to one god. Prayer XP earns favour (5 tiers) and both the blessing and its price grow. Switching loses your favour.</p><div class="ch-allies">${Object.entries(
    ALLY,
  )
    .map(([e, a]) => {
      const l = t === e ? r : 1;
      return "neutral" === e
        ? `<button class="ch-ally ${t === e || ("neutral" === e && !t) ? "on" : ""}" data-act="ch-ally" data-id="neutral"><b>${a.ic} ${a.n}</b><small class="muted">${a.pro()} · ${a.con()}</small></button>`
        : `<button class="ch-ally ${t === e ? "on" : ""}" data-act="ch-ally" data-id="${e}"><b>${a.ic} ${a.n}</b><small class="cmp-up">✚ ${a.pro(l)}</small><small class="cmp-down">${a.con(l)}</small>${t === e ? `<small class="y">Favour tier ${r}/5${c ? ` · ${fmt(c - n)} Prayer XP to the next` : " · max"}</small>` : ""}</button>`;
    })
    .join("")}</div></div>`;
}
((recalc4 = ((e) =>
  function () {
    e();
    const a = allyId(),
      t = allyTier();
    if (a && M.rate)
      for (const e of STATION_ORDER) {
        if (null == M.rate[e]) continue;
        const r = chIsGather(e);
        let n = 1;
        ("warden" !== a || r || (n = 1 + 0.03 * t),
          "devourer" === a && r && (n = 1 - 0.04 * t),
          "verdant" === a && (n = r ? 1 + 0.05 * t : 1 - 0.04 * t),
          (M.rate[e] *= n),
          null != M.tap?.[e] && (M.tap[e] *= n));
      }
  })(recalc4)),
  (maxHit = ((e) =>
    function () {
      const a = e.apply(this, arguments),
        t = allyId(),
        r = allyTier();
      return t && "number" == typeof a
        ? Math.max(1, Math.round(a * ("devourer" === t ? 1 + 0.05 * r : "warden" === t ? 1 - 0.04 * r : 1)))
        : a;
    })(maxHit)),
  (tierTaken = ((e) =>
    function () {
      const a = e.apply(this, arguments);
      return "warden" === allyId() && "number" == typeof a ? a * (1 - 0.05 * allyTier()) : a;
    })(tierTaken)),
  (sellPrice = ((e) =>
    function (a) {
      const t = e.apply(this, arguments);
      return "verdant" === allyId() ? Math.max(1, Math.floor(t * (1 + 0.03 * allyTier()))) : t;
    })(sellPrice)),
  (VIEWS.skill = ((e) =>
    function () {
      const a = e();
      if ("prayer" !== UI.skill || a.indexOf('class="sk-chips"') < 0) return a;
      const t = "chapel" === UI.skDrawer;
      return a
        .replace(
          /(<div class="sk-chips">)/,
          `$1<button class="skc ${t ? "on" : ""} ${chGod() < 0 ? "hot" : ""}" data-act="ch-drawer">⛪ Chapel${chGod() >= 0 ? " " + CH_GODS[chGod()][2] : ""}</button>`,
        )
        .replace(/(<div class="sk-chips">[\s\S]*?<\/div>)/, "$1" + (t ? `<div class="sk-drawer open">${chapelPanel()}</div>` : ""));
    })(VIEWS.skill)),
  (viewSig = ((e) =>
    function () {
      return "skill" === UI.view && "prayer" === UI.skill
        ? e() + "|ch" + ("chapel" === UI.skDrawer) + (S.chapel?.god || "") + (S.chapel?.ally || "") + allyTier()
        : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest('[data-act="ch-drawer"],[data-act="ch-god"],[data-act="ch-ally"],[data-act="ch-ally-yes"]');
      if (!a) return;
      e.stopImmediatePropagation();
      const t = a.dataset.act,
        r = a.dataset.id;
      if (((S.chapel ||= {}), "ch-drawer" === t)) UI.skDrawer = "chapel" === UI.skDrawer ? null : "chapel";
      else if ("ch-god" === t) ((S.chapel.god = r), toast(`⛪ You pay your respects to ${CH_GODS.find((e) => e[0] === r)[1]}.`));
      else if ("ch-ally" === t) {
        if (S.chapel.ally === r || ("neutral" === r && !allyId())) return;
        if (allyId())
          return openModal(
            `<div class="item-modal"><h2>${ALLY[r].ic} Swear to ${ALLY[r].n}?</h2><p>You'll lose all your favour with ${ALLY[S.chapel.ally].n} (tier ${allyTier()}) and start again at tier 1.</p><div class="row-btns"><button class="btn big danger" data-act="ch-ally-yes" data-id="${r}">Change allegiance</button><button class="btn" data-act="close">Keep my god</button></div></div>`,
          );
        ((S.chapel.ally = r), (S.chapel.fav = 0), recalc(), toast(`${ALLY[r].ic} You swear allegiance to ${ALLY[r].n}.`, "pet"));
      } else
        "ch-ally-yes" === t &&
          ((S.chapel.ally = r), (S.chapel.fav = 0), closeModal(), recalc(), toast(`${ALLY[r].ic} You now serve ${ALLY[r].n}.`, "pet"));
      ((UI.force = !0), render());
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.chapel h3{margin:4px 0 2px;color:var(--orange)}.ch-gods,.ch-allies{display:flex;flex-direction:column;gap:6px;margin-top:6px}\n.ch-god,.ch-ally{display:grid;grid-template-columns:28px 1fr;align-items:center;column-gap:8px;text-align:left;padding:7px 9px;border-radius:9px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.08);color:var(--text)}\n.ch-god span{grid-row:span 2;font-size:1.3rem;text-align:center}.ch-god small,.ch-ally small{grid-column:2;font-size:.74rem}.ch-god.on,.ch-ally.on{border-color:var(--orange);background:rgba(255,160,40,.12)}\n.ch-god.locked{opacity:.55}.ch-ally{grid-template-columns:1fr}.ch-ally small{grid-column:1}"),
    document.head.appendChild(e));
}
function lockSweep() {
  if (S?.locked) {
    if (S.carried?.length) {
      S.autoLock ||= {};
      for (const e of S.carried) S.locked[e] && (S.autoLock[e] = 1);
      S.carried = [];
    }
    for (const e of ["weapon", "head", "body", "legs", "shield", "hands", "feet", "cape", "neck", "ring"])
      try {
        qtRelock(e);
      } catch (e) {}
  }
}
load = ((e) =>
  function () {
    const a = e.apply(this, arguments);
    try {
      lockSweep();
    } catch (e) {}
    return a;
  })(load);
try {
  lockSweep();
} catch (e) {}
((outclassed = ((e) =>
  function () {
    try {
      lockSweep();
    } catch (e) {}
    return e.apply(this, arguments);
  })(outclassed)),
  (VIEWS.bank = ((e) =>
    function () {
      const a = e();
      if (a.indexOf('id="bankgrid"') < 0) return a;
      const t = UI.bankUp;
      let r = a.replace(
        /(<div class="bank-grid" id="bankgrid">)/,
        `<div class="bank-upf"><button class="chip ${t ? "on" : ""}" data-act="bank-up">▲ Upgrades only</button></div>$1`,
      );
      if (t) {
        const e = document.createElement("template");
        ((e.innerHTML = r),
          e.content.querySelectorAll("#bankgrid .tile[data-id]").forEach((e) => {
            "up" !== cmpGear(e.dataset.id)?.k && e.remove();
          }),
          e.content.querySelector("#bankgrid .tile") ||
            e.content
              .querySelector("#bankgrid")
              ?.insertAdjacentHTML("beforeend", '<p class="muted small">Nothing in your bank beats what you wear.</p>'),
          (r = e.innerHTML));
      }
      return r;
    })(VIEWS.bank)),
  (viewSig = ((e) =>
    function () {
      return "bank" === UI.view ? e() + "|up" + !!UI.bankUp : e();
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      e.target.closest('[data-act="bank-up"]') && (e.stopImmediatePropagation(), (UI.bankUp = !UI.bankUp), (UI.force = !0), render());
    },
    !0,
  ));
{
  const e = document.createElement("style");
  ((e.textContent = ".bank-upf{margin:4px 0 6px}"), document.head.appendChild(e));
}
simulateOffline = ((e) =>
  function () {
    const a = { ...(S?.xp || {}) },
      t = Object.fromEntries(SKILL_ORDER.map((e) => [e, rankOf(e)])),
      r = e.apply(this, arguments);
    try {
      const e = document.querySelector("#modal .wb2");
      if (!e) return r;
      const n = SKILL_ORDER.map((e) => [e, Math.max(0, (S.xp[e] || 0) - (a[e] || 0))])
          .filter((e) => e[1] > 0)
          .sort((e, a) => a[1] - e[1]),
        c = SKILL_ORDER.filter((e) => rankOf(e) > t[e]);
      if (!n.length && !c.length) return r;
      const l = n[0]?.[1] || 1,
        o = `${c.length ? `<h3>⭐ Stars earned</h3><div class="wb2-lv">${c.map((e) => `<span>${SKILLS[e].icon} ${SKILLS[e].name} <b>★${t[e]}→★${rankOf(e)}</b></span>`).join("")}</div>` : ""}\n      ${
          n.length
            ? `<h3>XP by skill</h3><div class="wb-xp">${n
                .slice(0, 8)
                .map(
                  ([e, a]) =>
                    `<div><span>${SKILLS[e].icon} ${SKILLS[e].name}</span><i style="width:${Math.max(4, (100 * a) / l).toFixed(0)}%"></i><b>+${fmt(a)}</b></div>`,
                )
                .join("")}</div>`
            : ""
        }`;
      (e.querySelector(".wb2-tiles") || e.querySelector("h2"))?.insertAdjacentHTML("afterend", o);
    } catch (e) {}
    return r;
  })(simulateOffline);
{
  const e = document.createElement("style");
  ((e.textContent =
    ".wb-xp{display:flex;flex-direction:column;gap:3px}.wb-xp div{display:grid;grid-template-columns:110px 1fr auto;align-items:center;gap:6px;font-size:.78rem}.wb-xp i{display:block;height:7px;border-radius:4px;background:linear-gradient(90deg,#c08a20,#ffd84a)}.wb-xp b{color:var(--yellow)}"),
    document.head.appendChild(e));
}
let REGC = { sig: "", d: {} };
function regDanger() {
  const e = S.combat.style + JSON.stringify(S.equip) + Object.values(LV).join(",") + (bag?.()?.n || 0);
  if (REGC.sig === e) return REGC.d;
  const a = {};
  let t = 0,
    r = null;
  for (const e of REGIONS) {
    if (!regOpen(e.id)) continue;
    const n = regMons(e.id).filter((e) => !e.boss);
    if (!n.length) continue;
    const c = { safe: 0, ok: 0, risky: 0, deadly: 0 };
    let l = 0;
    for (const e of n)
      try {
        const a = fightCalc(e),
          t = riskOf(a)[0];
        ((c[t] = (c[t] || 0) + 1), ("safe" === t || "ok" === t) && a.xph > l && (l = a.xph));
      } catch (e) {}
    ((a[e.id] = { c: c, top: l }), l > t && ((t = l), (r = e.id)));
  }
  return (r && (a[r].best = !0), (REGC = { sig: e, d: a }), a);
}
((regionsGrid = ((e) =>
  function () {
    const a = e();
    let t = {};
    try {
      t = regDanger();
    } catch (e) {
      return a;
    }
    const r = document.createElement("template");
    return (
      (r.innerHTML = a),
      r.content.querySelectorAll(".reg-card[data-id]").forEach((e) => {
        const a = t[e.dataset.id];
        if (!a) return;
        const r = a.c,
          n = r.safe + r.ok + r.risky + r.deadly,
          c = r.deadly / n > 0.5 ? "deadly" : (r.risky + r.deadly) / n > 0.5 ? "risky" : r.safe / n > 0.5 ? "safe" : "ok";
        (e.classList.add("rd-" + c),
          e.insertAdjacentHTML(
            "beforeend",
            `<small class="rd-row">${r.safe ? `🟢${r.safe} ` : ""}${r.ok ? `🟡${r.ok} ` : ""}${r.risky ? `🟠${r.risky} ` : ""}${r.deadly ? `🔴${r.deadly}` : ""}</small>${a.best ? '<span class="rd-best">⭐ Best XP for you</span>' : ""}`,
          ));
      }),
      r.innerHTML
    );
  })(regionsGrid)),
  window.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest('[data-act="cb-sec"],[data-act="reg-back"],[data-act="ctab"]');
      a &&
        ("reg-back" !== a.dataset.act
          ? ("ctab" === a.dataset.act && ("monsters" !== a.dataset.id || (UI.cbSec && "regions" !== UI.cbSec))) ||
            ("regions" !== a.dataset.id && "monsters" !== a.dataset.id) ||
            UI.regGrid ||
            setTimeout(() => {
              const e = regionOf(curMon());
              e && REG_BY_ID[e] && regOpen(e) && ((UI.region = e), (UI.force = !0), render());
            }, 0)
          : (UI.regGrid = !0));
    },
    !0,
  ),
  (go = ((e) =>
    function (a) {
      if ("combat" !== a) UI.regGrid = !1;
      else if (!UI.region && "regions" === UI.cbSec && !UI.regGrid) {
        const e = regionOf(curMon());
        e && REG_BY_ID[e] && regOpen(e) && (UI.region = e);
      }
      return e.apply(this, arguments);
    })(go)));
{
  const e = document.createElement("style");
  ((e.textContent =
    "\n.reg-card.rd-safe{box-shadow:inset 0 0 0 2px rgba(94,224,90,.45)}.reg-card.rd-ok{box-shadow:inset 0 0 0 2px rgba(240,210,80,.45)}\n.reg-card.rd-risky{box-shadow:inset 0 0 0 2px rgba(255,150,40,.5)}.reg-card.rd-deadly{box-shadow:inset 0 0 0 2px rgba(255,80,60,.55)}\n.reg-card .rd-row{display:block;font-size:.7rem;opacity:.9}.reg-card .rd-best{display:inline-block;margin-top:2px;font-size:.68rem;font-weight:800;color:#ffd84a}"),
    document.head.appendChild(e));
}
try {
  (applyStars(), recalc(), (UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext133.js
