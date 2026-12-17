const GW_TABLE = [
    ["p_s", "👛", "Small coin pouch", 380],
    ["p_m", "💰", "Medium coin pouch", 220],
    ["p_l", "💰", "Large coin pouch", 60],
    ["p_x", "🏦", "Massive coin pouch", 8],
    ["res", "📦", "Goods from this skill", 150],
    ["gen", "🧺", "Mixed goods", 80],
    ["horn", "📯", "Caravan Horn", 50],
    ["card", "🃏", "Chance Card", 30],
    ["box", "🎁", "Riddle Box", 40],
    ["box2", "🎁", "Rare Riddle Box", 6],
    ["mega", "✨", "MEGA spin", 1],
  ],
  GW_MEGA = [
    ["m_1b", "👑", "🪙 1,000,000,000", 1],
    ["m_100m", "💎", "🪙 100,000,000", 4],
    ["m_10m", "🏦", "🪙 10,000,000", 15],
    ["m_horns", "📯", "10 Caravan Horns", 25],
    ["m_cards", "🃏", "5 Chance Cards", 25],
    ["m_pouch", "🏦", "10 Massive coin pouches", 30],
  ],
  gwRoll = (T) => {
    const t = T.reduce((s, x) => s + x[3], 0);
    let r = rnd() * t;
    for (const x of T) if ((r -= x[3]) < 0) return x;
    return T[0];
  },
  gwBox = () => {
    const L = chLvl();
    return L < 30 ? "casket_easy" : L < 60 ? "casket_medium" : "casket_hard";
  },
  gwBox2 = () => {
    const L = chLvl();
    return L < 30 ? "casket_hard" : L < 60 ? "casket_elite" : "casket_master";
  };
function gwGoods(sk) {
  try {
    const g = blGoods(sk);
    if (g?.id) return g.id;
  } catch (e) {}
  return null;
}
function gwGive(x, Q) {
  const R = Q.r || chReward(chLvl()),
    coins = (n) => (gainCoins(n), `🪙${fmt(n)}`);
  switch (x[0]) {
    case "p_s":
      return coins(Math.round(0.5 * R));
    case "p_m":
      return coins(Math.round(1.5 * R));
    case "p_l":
      return coins(Math.round(5 * R));
    case "p_x":
      return coins(Math.round(25 * R));
    case "res":
    case "gen": {
      let sk = Q.sk;
      if ("gen" === x[0] || !sk || !gwGoods(sk)) {
        const sks = SKILL_ORDER.filter((s) => !COMBAT_SKILLS.includes(s) && gwGoods(s));
        sk = sks[Math.floor(rnd() * sks.length)];
      }
      const id = sk && gwGoods(sk);
      if (!id) return coins(Math.round(1.5 * R));
      const n = Math.max(10, Math.round((2 * R) / Math.max(1, sellPrice(id))));
      return (add(id, n), `${fmt(n)} × ${ITEMS[id].name}`);
    }
    case "horn":
      return (add("cv_horn", 1), "1 Caravan Horn");
    case "card":
      return (add("xp_lamp", 1), "1 Chance Card");
    case "box": {
      const id = gwBox();
      return (add(id, 1), `1 ${ITEMS[id].name}`);
    }
    case "box2": {
      const id = gwBox2();
      return (add(id, 1), `1 ${ITEMS[id].name}`);
    }
    case "mega":
      return "MEGA spin!";
    case "m_1b":
      return coins(1e9);
    case "m_100m":
      return coins(1e8);
    case "m_10m":
      return coins(1e7);
    case "m_horns":
      return (add("cv_horn", 10), "10 Caravan Horns");
    case "m_cards":
      return (add("xp_lamp", 5), "5 Chance Cards");
    case "m_pouch":
      return coins(Math.round(250 * R));
  }
  return "";
}
const GWQ = () => (CHX().spins ||= []);
let GW_BUSY = !1,
  GW_TOK = 0;
function gwOpen(mega) {
  const Q = GWQ();
  if (!Q.length && !mega) return;
  const job = mega || Q[0],
    T = mega ? GW_MEGA : GW_TABLE,
    win = gwRoll(T);
  mega || Q.shift();
  const txt = gwGive(win, job);
  try {
    mega || (S.stats && (S.stats.spins = (S.stats.spins || 0) + 1));
  } catch (e) {}
  const tiles = [];
  for (let i = 0; i < 60; i++) tiles.push(52 === i ? win : gwRoll(T));
  (!mega && "mega" !== win[0] && rnd() < 0.25 && (tiles[52 + (rnd() < 0.5 ? 1 : -1)] = T[T.length - 1]), (GW_BUSY = !0));
  const tok = ++GW_TOK;
  openModal(
    `<div class="item-modal sp-m ${mega ? "mega" : ""}"><h2>${mega ? "✨ MEGA spin ✨" : "🎰 Goal reward"}</h2>\n    <div class="sp-win"><div class="sp-reel">${tiles.map((x) => `<div class="sp-t r-${x[0]}"><span>${x[1]}</span><small>${x[2]}</small></div>`).join("")}</div><div class="sp-mark"></div></div>\n    <div class="sp-out"><small class="muted">Spinning…</small></div></div>`,
  );
  const reel = document.querySelector(".sp-reel"),
    box = document.querySelector(".sp-win");
  if (!reel || !box) return;
  const off = 5040 - box.clientWidth / 2 + Math.round(72 * (rnd() - 0.5));
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      reel.style.transform = `translateX(${-off}px)`;
    }),
  );
  let fired = !1;
  const done = () => {
    if (fired || tok !== GW_TOK || !reel.isConnected) return;
    ((fired = !0), (GW_BUSY = !1));
    const el = reel.children[52];
    el?.classList.add("won");
    const out = reel.closest(".sp-m")?.querySelector(".sp-out");
    if (!out) return;
    const more = GWQ().length;
    "mega" === win[0]
      ? (out.innerHTML = '<p class="sp-big">✨ The MEGA slot! ✨</p><button class="btn" data-act="sp-mega">Spin the MEGA reel</button>')
      : (out.innerHTML = `<p class="sp-big">${win[1]} ${win[2]}</p><p><b>${txt}</b></p><button class="btn" data-act="${more ? "sp-next" : "sp-close"}">${more ? `Next spin (${more} left)` : "Collect"}</button>`);
    try {
      (SFX.play(win[3] <= 8 || mega ? "rare" : "coin"), buzz(win[3] <= 8 ? [40, 40, 120] : 30));
    } catch (e) {}
    UI.force = !0;
  };
  (reel.addEventListener("transitionend", (e) => {
    e.target === reel && done();
  }),
    setTimeout(done, 7e3));
}
(document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="sp-next"],[data-act="sp-close"],[data-act="sp-mega"],[data-act="sp-open"]');
    if (!b) return;
    e.stopImmediatePropagation();
    const a = b.dataset.act;
    return "sp-close" === a ? (closeModal(), void render()) : "sp-mega" === a ? gwOpen({ r: chReward(chLvl()), mega: 1 }) : void gwOpen();
  },
  !0,
),
  (gainCoins = ((o) =>
    function (n) {
      if (!GW_CAP) return o.apply(this, arguments);
      GW_CAP.r = n;
    })(gainCoins)));
let GW_CAP = null;
function gwClaimModal() {
  const cl = CHX().claim || [];
  cl.length &&
    openModal(
      `<div class="item-modal gw-cm"><h2>✅ Goal complete!</h2><p><b>${cl[0].t}</b></p><p class="muted small">Your reward is a prize spin. Spin it now, or bank it and spin a big pile later.</p>\n    <div class="row-between"><button class="btn" data-act="gw-now">🎰 Spin now</button><button class="btn ghost" data-act="gw-keep">🏦 Bank it</button></div>\n    ${cl.length > 1 ? `<button class="btn ghost" data-act="gw-keepall" style="margin-top:6px;width:100%">Bank all ${cl.length} finished goals</button>` : ""}</div>`,
    );
}
function gwBankModal() {
  const n = GWQ().length;
  n &&
    openModal(
      `<div class="item-modal gw-cm"><h2>🎰 Banked spins: ${n}</h2><button class="btn" data-act="sp-open" style="width:100%">🎰 Spin</button></div>`,
    );
}
function gwAll() {
  const Q = GWQ();
  if (!Q.length) return;
  const tally = {},
    megas = [];
  let spun = 0;
  for (; Q.length;) {
    const job = Q.shift(),
      win = gwRoll(GW_TABLE);
    if ((spun++, "mega" === win[0])) {
      megas.push(job);
      continue;
    }
    const txt = gwGive(win, job),
      k = win[2];
    ((tally[k] ||= { ic: win[1], n: 0, w: win[3], got: [] }).n++, tally[k].got.push(txt));
  }
  const rows = Object.entries(tally)
    .sort((a, b) => a[1].w - b[1].w)
    .map(([k, t]) => {
      const c = ((t) =>
          t.got.reduce((s, x) => {
            const m = /🪙([\d,]+)/.exec(x);
            return s + (m ? +m[1].replace(/,/g, "") : 0);
          }, 0))(t),
        sum = {};
      for (const g of t.got) {
        const m = /^([\d,]+) (?:× )?(.+)$/.exec(g);
        m && (sum[m[2]] = (sum[m[2]] || 0) + +m[1].replace(/,/g, ""));
      }
      return `<div class="gw-row"><span>${t.ic}</span><b>${k} ×${t.n}</b><small>${
        c
          ? `🪙${fmt(c)}`
          : Object.entries(sum)
              .map(([nm, q]) => `${fmt(q)} × ${nm}`)
              .join(", ")
      }</small></div>`;
    })
    .join("");
  (openModal(
    `<div class="item-modal gw-cm"><h2>🎰 ${spun} spins</h2><div class="gw-list">${rows}</div>${megas.length ? `<p class="sp-big">✨ ${megas.length} MEGA slot${megas.length > 1 ? "s" : ""}! ✨</p><button class="btn" data-act="gw-megas">Spin the MEGA reel${megas.length > 1 ? ` (${megas.length})` : ""}</button>` : '<button class="btn" data-act="sp-close">Collect</button>'}</div>`,
  ),
    GW_MEGAQ.push(...megas));
  try {
    SFX.play("rare");
  } catch (e) {}
  UI.force = !0;
}
((chTick = ((o) =>
  function () {
    const X = CHX(),
      before = X.done || 0,
      list = [...(X.list || [])];
    let r;
    GW_CAP = {};
    try {
      r = o.apply(this, arguments);
    } finally {
      const got = (X.done || 0) - before;
      if (got > 0) {
        const gone = list.filter((c) => !X.list.includes(c));
        for (const c of gone.slice(0, got))
          ((X.claim ||= []).push({
            sk: c.sk || ("level" === c.k ? c.id : null),
            r: c.reward,
            t: chTitle(c)
              .replace(/<[^>]+>/g, "")
              .trim(),
          }),
            "goal" === S.track?.k && S.track.id === c.k + ":" + c.id + ":" + (c.n || "") && (S.track = null));
      }
      GW_CAP = null;
    }
    return r;
  })(chTick)),
  (VIEWS.skills = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const cl = CHX().claim || [],
          n = GWQ().length;
        let top = "";
        if (
          (cl.length &&
            (top += `<button class="gw-claim" data-act="gw-claim">✅ <b>Complete:</b> ${cl[0].t}<span>tap to claim 🎰${cl.length > 1 ? ` · ${cl.length} ready` : ""}</span></button>`),
          n && (top += `<button class="sp-wait" data-act="gw-bank">🎰 ${n} banked spin${n > 1 ? "s" : ""} · tap to spin</button>`),
          top)
        )
          return h.replace('<div class="ch-strip panel">', top + '<div class="ch-strip panel">');
      } catch (e) {}
      return h;
    })(VIEWS.skills)));
const GW_MEGAQ = [];
document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act^="gw-"]');
    if (!b) return;
    e.stopImmediatePropagation();
    const a = b.dataset.act,
      X = CHX();
    if ("gw-claim" === a) return gwClaimModal();
    if ("gw-bank" === a) return gwBankModal();
    if ("gw-keep" === a) {
      const j = (X.claim || []).shift();
      return (j && GWQ().push(j), closeModal(), (X.claim || []).length && gwClaimModal(), (UI.force = !0), void render());
    }
    if ("gw-keepall" === a) return (GWQ().push(...(X.claim || [])), (X.claim = []), closeModal(), (UI.force = !0), void render());
    if ("gw-now" === a) {
      const j = (X.claim || []).shift();
      return void (j && (GWQ().unshift(j), gwOpen()));
    }
    if ("gw-megas" === a) {
      const j = GW_MEGAQ.shift();
      return void (j && gwOpen({ r: j.r, mega: 1 }));
    }
  },
  !0,
);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".sp-m{text-align:center}.sp-win{position:relative;overflow:hidden;height:118px;border-radius:12px;border:2px solid #c89a3a;background:radial-gradient(ellipse at center,#26314a,#0e131d);margin:10px 0}\n.sp-reel{display:flex;height:100%;align-items:center;transition:transform 5.6s cubic-bezier(.08,.82,.17,1);will-change:transform}\n.sp-t{flex:none;width:88px;margin:0 4px;height:96px;border-radius:10px;background:rgba(255,255,255,.06);border-bottom:4px solid #6b7a93;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}\n.sp-t span{font-size:2rem;line-height:1}.sp-t small{font-size:.62rem;line-height:1.1;color:#cfd6e6;padding:0 3px}\n.sp-t.r-p_m,.sp-t.r-res,.sp-t.r-gen{border-bottom-color:#4b8bd6}.sp-t.r-p_l,.sp-t.r-horn,.sp-t.r-box,.sp-t.r-card{border-bottom-color:#8a5bd6}.sp-t.r-p_x,.sp-t.r-box2{border-bottom-color:#d64b8a}\n.sp-t.r-mega,.sp-t[class*=\"r-m_\"]{border-bottom-color:#ffd86a;background:linear-gradient(#5a4310,#2a1d06)}\n.sp-t.won{outline:3px solid #ffd86a;box-shadow:0 0 24px rgba(255,216,106,.8);transform:scale(1.06)}\n.sp-mark{position:absolute;top:0;bottom:0;left:50%;width:3px;margin-left:-1.5px;background:#ffd86a;box-shadow:0 0 10px #ffd86a}\n.sp-mark::before,.sp-mark::after{content:'';position:absolute;left:-7px;border:8px solid transparent}.sp-mark::before{top:0;border-top-color:#ffd86a}.sp-mark::after{bottom:0;border-bottom-color:#ffd86a}\n.sp-big{font-size:1.2rem;font-weight:700;color:#ffd86a;margin:4px 0}\n.sp-m.mega .sp-win{border-color:#ffd86a;box-shadow:0 0 30px rgba(255,216,106,.5)}\n.gw-claim{display:flex;flex-direction:column;align-items:flex-start;width:100%;margin-bottom:6px;padding:8px 10px;border-radius:10px;border:1px solid #7be07b;background:linear-gradient(90deg,rgba(123,224,123,.22),rgba(123,224,123,.05));color:#e8ffe8;font:inherit;text-align:left;cursor:pointer;animation:chFlash 1.6s ease infinite}.gw-claim span{font-size:.75rem;color:#7be07b}\n.gw-list{display:flex;flex-direction:column;gap:4px;max-height:50vh;overflow:auto;margin:8px 0;text-align:left}.gw-row{display:grid;grid-template-columns:28px 1fr;gap:0 6px;align-items:center;padding:4px 6px;border-radius:8px;background:rgba(255,255,255,.04)}.gw-row span{grid-row:span 2;font-size:1.3rem}.gw-row small{color:var(--muted)}\n.sp-wait{display:block;width:100%;margin-bottom:6px;padding:8px;border-radius:10px;border:1px solid #ffd86a;background:linear-gradient(90deg,rgba(255,216,106,.25),rgba(255,216,106,.05));color:#ffd86a;font:inherit;font-weight:700;cursor:pointer;animation:chFlash 1.6s ease infinite}"),
    document.head.appendChild(s));
}
//# sourceURL=spin.js
