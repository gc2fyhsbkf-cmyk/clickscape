const GBW = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  gbwAt = (v, d) => GBW[(((GBW.indexOf(v) + d) % 11) + 11) % 11];
function gbwReel(v, spin, seed) {
  const strip = [];
  for (let i = 13; i >= 0; i--) strip.push(gbwAt(v, i - 1));
  return `<div class="gbw"><div class="gbw-s ${spin ? "spin" : ""}" style="--n:11">${strip.map((x) => `<i>${x}</i>`).join("")}</div></div>`;
}
const gbBar = (cur, max, cls) =>
  `<span class="gbh ${cls}"><i style="width:${Math.max(0, Math.min(100, (cur / Math.max(1, max)) * 100))}%"></i><b>${Math.max(0, cur)}/${max}</b></span>`;
function gbRigRound(r, F) {
  ((GB_UI.msg = []), (F.rnd = (F.rnd || 0) + 1));
  const a = 1 + Math.floor(3 * rnd()),
    b = 1 + Math.floor(4 * rnd()),
    you = a + b;
  let win = 2 === F.rnd;
  F.rnd >= 2 && (F.sk = Math.max(F.sk, r.skill + 6));
  let them = win
    ? Math.max(2, you + r.skill - F.sk - 1 - Math.floor(2 * rnd()))
    : Math.min(12, Math.max(2, you + r.skill - F.sk + 1 + Math.floor(3 * rnd())));
  win && them + F.sk >= you + r.skill && (win = !1);
  const c = Math.max(1, Math.min(6, Math.ceil(them / 2))),
    d = Math.max(1, Math.min(6, them - c));
  them = c + d;
  let out,
    dmg = 0;
  (you + r.skill > them + F.sk
    ? ((F.hp = Math.max(1, F.hp - 2)), (out = "hit"), (dmg = 2))
    : ((dmg = Math.max(2, Math.ceil(r.stam0 / 5))), (r.stam -= dmg), (out = "hurt")),
    (GB_UI.dice = { a: a, b: b, c: c, d: d, fight: 1 }),
    (GB_UI.luckOn = !1),
    (F.R = { you: you, them: them, ys: r.skill, ts: F.sk, out: out, dmg: dmg }),
    F.log.unshift("hit" === out ? `You hit the ${F.n} for 2.` : `The ${F.n} hits you for ${dmg}.`),
    (F.log.length = Math.min(F.log.length, 4)),
    r.stam <= 0 && ((r.stam = 0), (r.fake = F.dead), (r.fight = null)),
    (UI.force = !0),
    render());
}
function gbFightUI(h) {
  const r = gbRun(),
    F = r?.fight;
  if (!F) return h;
  const R = F.R,
    spin = R && GB_UI.spun !== F.rnd;
  R && (GB_UI.spun = F.rnd);
  const weak = F.weak
      ? `<em class="gb-weak ${F.hit ? "hit" : ""}">${GB_STY[F.weak][0]} Weak to ${GB_STY[F.weak][1]}${F.hit ? ": Skill −2" : ""}</em>`
      : "",
    skT = F.rig && F.rnd >= 2 ? "??" : F.sk,
    res = R
      ? `<div class="gbf-res ${R.out} ${spin ? "late" : ""}">${"hit" === R.out ? `⚔️ You hit the ${F.n}: −${R.dmg}${R.luck ? " 🍀" : ""}` : "hurt" === R.out ? `🩸 The ${F.n} hits you: −${R.dmg}${R.luck ? " 🍀" : ""}` : "🛡️ Parried: no damage"}</div>`
      : '<div class="gbf-res">Spin to attack.</div>',
    side = (who, name, v, sk, cur, max, cls, flash) =>
      `<div class="gbf-side ${cls}">\n      <div class="gbf-n">${name}</div>${gbBar(cur, max, cls + (R && R.out === flash && !spin ? " flash" : "") + (R && R.out === flash && spin ? " flashl" : ""))}\n      <div class="gbf-w">${R ? gbwReel(v, spin, F.rnd + who) : '<div class="gbw"><div class="gbw-s"><i>?</i><i>?</i><i>?</i></div></div>'}<div class="gbf-sum ${spin ? "late" : ""}">${R ? `<span>${v}</span><small>+${sk} Skill</small><b>= ${v + ("number" == typeof sk ? sk : R.ts)}</b>` : `<small>+${sk} Skill</small>`}</div></div></div>`,
    panel = `<div class="gbf">\n    ${side(0, "You", R?.you, r.skill, r.stam, r.stam0, "me", "hurt")}\n    <div class="gbf-vs">VS</div>\n    ${side(1, F.n.toUpperCase(), R?.them, skT, Math.max(0, F.hp), F.st, "foe", "hit")}\n    </div>${weak}${res}`;
  return h
    .replace(/<div class="gb-fight">[\s\S]*?(<div class="gb-ch">)/, `<div class="gb-fight">${panel}$1`)
    .replace("⚔️ Attack round", "🎡 Spin");
}
((gbAttack = ((o) =>
  function () {
    const r = gbRun(),
      F = r?.fight;
    if (!F) return;
    if (F.rig) return gbRigRound(r, F);
    const s0 = r.stam,
      h0 = F.hp,
      luck = GB_UI.luckOn && r.luck > 0,
      res = o.apply(this, arguments);
    try {
      const D = GB_UI.dice;
      F.rnd = (F.rnd || 0) + 1;
      const you = D.a + D.b,
        R = {
          you: you,
          them: D.c + D.d,
          ys: r.skill,
          ts: F.sk,
          out: F.hp < h0 ? "hit" : r.stam < s0 ? "hurt" : "tie",
          dmg: Math.max(h0 - F.hp, s0 - r.stam),
          luck: luck,
        };
      gbRun()?.fight === F ? (F.R = R) : (GB_UI.lastR = { ...R, n: F.n, won: !gbRun()?.fight && gbRun() });
    } catch (e) {}
    return res;
  })(gbAttack)),
  (gbAttack = ((o) =>
    function () {
      const res = o.apply(this, arguments);
      try {
        GB_UI.msg = GB_UI.msg.filter((m, i, A) => A.indexOf(m) === i);
      } catch (e) {}
      return res;
    })(gbAttack)),
  (gbFlee = ((o) =>
    function () {
      const F = gbRun()?.fight;
      if (!F?.rig) return o.apply(this, arguments);
    })(gbFlee)),
  (gbPageHTML = ((o) =>
    function () {
      const r = gbRun();
      if (r?.fake) {
        const g = gbS(),
          L = g.last,
          R = g.run,
          d = g.codex.deaths;
        ((g.last = { dead: !0, sec: r.sec, lost: r.pack }), (g.run = null), (g.codex.deaths = d + 1));
        try {
          return gbLobbyHTML().replace('<div class="gb-book gb-lobby', '<div class="gb-book gb-lobby gb-fake');
        } finally {
          ((g.last = L), (g.run = R), (g.codex.deaths = d));
        }
      }
      let h = o.apply(this, arguments);
      try {
        (r?.fight || (h = h.replace(/<div class="gb-dice gb-fd">[\s\S]*?<span>Foe<\/span><\/div>/, "")),
          (h = gbFightUI(h)),
          (h = gbLootUI(h)));
      } catch (e) {}
      return h;
    })(gbPageHTML)),
  window.addEventListener(
    "click",
    (e) => {
      const r = gbRun();
      if (!r?.fake) return;
      const b = e.target.closest?.("[data-act]");
      if (!b || !/^gb-|^gbfood|^rp-/.test(b.dataset.act)) return;
      if ((e.stopImmediatePropagation(), e.preventDefault(), !/^gb-(go|back)$/.test(b.dataset.act))) return;
      const to = r.fake;
      (delete r.fake, (r.stam = r.stam0), (GB_UI.msg = []), (GB_UI.dice = null), gbEnter(to));
    },
    !0,
  ),
  (gbEnter = ((o) =>
    function (k) {
      const r = gbRun(),
        F = r?.fight,
        won = F && F.hp <= 0 && k === F.win;
      r && !won && (r.pend = null);
      return o.apply(this, arguments);
    })(gbEnter)),
  (gbAttack = ((o) =>
    function () {
      const r = gbRun(),
        F = r?.fight;
      if (!F || F.rig) return o.apply(this, arguments);
      const loot = F.loot,
        res = o.apply(this, arguments);
      try {
        const r2 = gbRun();
        if (r2 && !r2.fight && loot && r2.sec === F.win) {
          const got = [];
          for (const [id, n, p] of loot) ITEMS[id] && rnd() < (p ?? 1) && got.push([id, n]);
          ((r2.pend = got.length ? got : null), (UI.force = !0), render());
        }
      } catch (e) {}
      return res;
    })(gbAttack)));
const gbLootUsed = (r) => gbPackCount(r.pack) + Object.keys(r.loot || {}).length,
  gbCap = () => GB_SACK[gbS().sack][0];
function gbLootUI(h) {
  const r = gbRun();
  if (!r || r.fight) return h;
  const P = r.pend,
    L = r.loot || {},
    lootRow = Object.keys(L).length
      ? `<div class="gbl-have">💀 Loot in your sack: ${Object.entries(L)
          .map(
            ([id, n]) =>
              `<span>${itemIcon(id)} ${fmt(n)} ${ITEMS[id].name} <button class="btn small ghost" data-act="gbl-drop" data-id="${id}">Drop</button></span>`,
          )
          .join("")}</div>`
      : "";
  if (((h = h.replace(/(<details class="gb-pack">)/, `${lootRow}$1`)), !P)) return h;
  const used = gbLootUsed(r),
    cap = gbCap(),
    full = used >= cap,
    rows = P.map(([id, n], i) => {
      const stack = L[id] ? " (adds to your stack)" : "",
        can = !full || L[id];
      return `<div class="gbl-drop">${itemIcon(id)}<span><b>${fmt(n)} × ${ITEMS[id].name}</b><small>${stack || "1 sack slot"}</small></span><button class="btn small" data-act="gbl-take" data-i="${i}" ${can ? "" : "disabled"}>Take</button></div>`;
    }).join(""),
    packIds = Object.keys(r.pack).filter((id) => r.pack[id] > 0),
    make = full
      ? `<div class="gbl-full">🎒 Your sack is full (${used}/${cap}). Leave something behind to make room:${packIds.map((id) => `<button class="btn small ghost" data-act="gbl-leave" data-id="${id}">${itemIcon(id)} ${ITEMS[id].name}${(isFood(id), "")}</button>`).join("")}</div>`
      : `<small class="muted">Sack ${used}/${cap}. Loot you carry out comes home with you; die and it is lost.</small>`;
  return h.replace(
    '<div class="gb-chs">',
    `<div class="gbl-box"><div class="gbl-bh">💰 It dropped something</div>${rows}${make}</div><div class="gb-chs">`,
  );
}
(window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act^="gbl-"]');
    if (!b) return;
    e.stopImmediatePropagation();
    const r = gbRun();
    if (!r) return;
    r.loot ||= {};
    const a = b.dataset.act;
    if ("gbl-take" === a) {
      const i = +b.dataset.i,
        P = r.pend?.[i];
      if (!P) return;
      const [id, n] = P;
      if (!r.loot[id] && gbLootUsed(r) >= gbCap()) return;
      ((r.loot[id] = (r.loot[id] || 0) + n), r.pend.splice(i, 1), r.pend.length || (r.pend = null));
    }
    if ("gbl-leave" === a) {
      const id = b.dataset.id;
      r.pack[id] > 0 && (r.pack[id]--, r.pack[id] || delete r.pack[id]);
    }
    "gbl-drop" === a && delete r.loot[b.dataset.id];
    const v = document.getElementById("view"),
      y = v?.scrollTop || 0;
    ((UI.force = !0),
      render(),
      requestAnimationFrame(() => {
        const v2 = document.getElementById("view");
        v2 && (v2.scrollTop = y);
      }));
  },
  !0,
),
  (gbEnd = ((o) =>
    function () {
      const r = gbRun(),
        L = { ...(r?.loot || {}) },
        res = o.apply(this, arguments);
      try {
        const g = gbS(),
          got = [];
        for (const [id, n] of Object.entries(L)) (add(id, n), got.push(`${fmt(n)} ${ITEMS[id].name}`));
        (got.length && g.last && (g.last.drops = (g.last.drops || []).concat(got)), (UI.force = !0), render());
      } catch (e) {}
      return res;
    })(gbEnd)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.gbf{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:start;margin:6px 0}\n.gbf-vs{align-self:center;font-weight:900;color:#8a3020;font-size:.9rem}\n.gbf-side{display:flex;flex-direction:column;align-items:stretch;gap:4px;min-width:0}\n.gbf-n{font-weight:800;font-size:.78rem;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.gbh{position:relative;display:block;height:16px;border-radius:8px;background:rgba(0,0,0,.18);overflow:hidden;border:1px solid rgba(0,0,0,.25)}\n.gbh i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#3aa050,#7ad070);transition:width .4s}.gbh.foe i{background:linear-gradient(90deg,#b03020,#e06040)}\n.gbh b{position:relative;display:block;text-align:center;font-size:.66rem;line-height:16px;color:#fff;text-shadow:0 1px 2px #000}\n.gbh.flash{animation:gbFl .6s ease 2}.gbh.flashl{animation:gbFl .6s ease 2 1.1s}@keyframes gbFl{50%{box-shadow:0 0 0 3px rgba(255,80,40,.8)}}\n.gbf-w{display:flex;align-items:center;gap:6px;justify-content:center}\n.gbw{position:relative;width:46px;height:96px;overflow:hidden;border-radius:8px;border:2px solid #6a4a20;background:linear-gradient(#2a1c10,#4a3018 50%,#2a1c10);box-shadow:inset 0 0 10px rgba(0,0,0,.6)}\n.gbw::after{content:'';position:absolute;left:-2px;right:-2px;top:32px;height:32px;border-top:2px solid #ffd86a;border-bottom:2px solid #ffd86a;background:rgba(255,216,106,.12);pointer-events:none}\n.gbw::before{content:'▶';position:absolute;left:-1px;top:39px;color:#ffd86a;font-size:.7rem;z-index:2}\n.gbw-s{display:flex;flex-direction:column;transform:translateY(calc(var(--n) * -32px))}\n.gbw-s.spin{animation:gbSpin 1s cubic-bezier(.15,.7,.2,1) both}@keyframes gbSpin{from{transform:translateY(0)}to{transform:translateY(calc(var(--n) * -32px))}}\n.gbw-s i{display:block;height:32px;line-height:32px;text-align:center;font-style:normal;font-weight:900;font-size:1.15rem;color:#f5e6c8}\n.gbf-sum{display:flex;flex-direction:column;align-items:center;line-height:1.1;font-size:.8rem;min-width:52px}.gbf-sum span{font-weight:900;font-size:1rem}.gbf-sum small{font-size:.62rem;color:#6a5030}.gbf-sum b{font-size:1.05rem;color:#2a1d10}\n.late{animation:gbLate .3s ease 1s both}@keyframes gbLate{from{opacity:0}to{opacity:1}}\n.gbf-res{text-align:center;font-weight:800;margin:6px 0 2px;padding:5px;border-radius:8px;background:rgba(0,0,0,.06)}\n.gbf-res.hit{color:#1f7a30;background:rgba(60,160,80,.14)}.gbf-res.hurt{color:#a02818;background:rgba(200,60,40,.14)}\n.gbl-box{margin:8px 0;padding:8px;border-radius:10px;border:1px solid #a07a3a;background:rgba(255,230,170,.35)}.gbl-bh{font-weight:800;margin-bottom:4px}\n.gbl-drop{display:flex;align-items:center;gap:8px;padding:3px 0}.gbl-drop span{flex:1}.gbl-drop small{display:block;font-size:.68rem;color:#6a5030}.gbl-drop .ico{width:30px;height:30px}\n.gbl-full{margin-top:6px;font-size:.8rem;display:flex;flex-wrap:wrap;gap:4px;align-items:center}.gbl-full .ico{width:18px;height:18px;vertical-align:-4px}\n.gbl-tiles>small{grid-column:1/-1}\n.gbl-have{margin:6px 0;font-size:.78rem;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.gbl-have .ico{width:18px;height:18px;vertical-align:-4px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=gbfight.js
