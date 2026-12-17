const CH_N = 3,
  CHX = () => (S.chal ||= { list: [], done: 0, seen: {} }),
  chLvl = () => {
    const a = SKILL_ORDER.filter((k) => !PACE_CB.has(k)).map((k) => LV[k] || 1);
    return a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
  },
  chReward = (lv) => Math.round(25 + 2 * Math.pow(Math.max(1, lv), 1.5));
let CH_MAKER = null;
function chMaker() {
  if (CH_MAKER) return CH_MAKER;
  CH_MAKER = {};
  for (const a of Object.values(ACTIONS))
    if (
      a &&
      !a.retired &&
      a.lvl < 9999 &&
      0 === (a._s0 ?? a._s ?? 0) &&
      ("function" != typeof profIsVar || !profIsVar(a)) &&
      !a.hx &&
      STATIONS[a.st]
    ) {
      for (const o of Object.keys(a.out || {})) ITEMS[o] && (!CH_MAKER[o] || a.lvl < CH_MAKER[o].lvl) && (CH_MAKER[o] = a);
      for (const [o] of a.spot || []) ITEMS[o] && (!CH_MAKER[o] || a.lvl < CH_MAKER[o].lvl) && (CH_MAKER[o] = a);
    }
  return CH_MAKER;
}
const chSkillOf = (a) => STATIONS[a.st]?.skill,
  chOwned = (id) => have(id) > 0 || Object.values(S.equip || {}).includes(id);
function chChain(id, q = 1, depth = 0, out = [], seen = new Set()) {
  const a = chMaker()[id];
  if (!a || seen.has(id) || depth > 4) return out;
  seen.add(id);
  for (const [i, n] of Object.entries(a.inp || {})) {
    const need = n * q - have(i);
    need > 0 && chChain(i, Math.ceil(need / Math.max(1, Object.values(a.out || { x: 1 })[0] || 1)), depth + 1, out, seen);
  }
  const sk = chSkillOf(a);
  return (
    out.push({
      sk: sk,
      st: a.st,
      act: a.id,
      txt: `${SKILLS[sk].name} (${STATIONS[a.st].name}, level ${a.lvl}): ${!a.spot && a.inp && Object.keys(a.inp).length ? "make" : "gather"} ${q > 1 ? fmt(q) + " " : ""}${ITEMS[id].name}`,
      ok: (LV[sk] || 1) >= a.lvl,
    }),
    out
  );
}
const chReq = (it) => Math.max(1, ...Object.values(it?.req || {}).filter((v) => "number" == typeof v && v < 9999)),
  chFam = (it) => `${it.slot}|${it.tool || it.kind || ""}`;
function chHeld() {
  const ids = new Set(Object.keys(S.bank || {}).filter((k) => have(k) > 0));
  for (const v of Object.values(S.equip || {})) v && ids.add(v);
  try {
    for (const [sk] of AC_SHEDS) {
      const n = acShed(sk) ?? -1,
        T = AC_TIERS[sk] || [];
      for (let i = 0; i <= n && i < T.length; i++) ids.add(T[i].id);
    }
  } catch (e) {}
  return ids;
}
function chStale(c) {
  try {
    if ("make" === c.k) {
      const it = ITEMS[c.id];
      if (!it) return !0;
      const f = chFam(it),
        r = chReq(it);
      for (const h of chHeld()) {
        const o = ITEMS[h];
        if (o && o !== it && o.slot === it.slot && chFam(o) === f && chReq(o) > r) return !0;
      }
      if (chReq(it) + 25 < (LV[chSkillOf(chMaker()[c.id])] || 1) && !it.tool) return !0;
    }
    if ("shed" === c.k) return (acShed(c.id) ?? -1) >= c.n;
    if ("kill" === c.k) {
      const m = MONSTERS.find((x) => x.id === c.id);
      return !m || m.lvl < 0.4 * combatLevel();
    }
  } catch (e) {}
  return !1;
}
function chPool() {
  const X = CHX(),
    pool = (chLvl(), []),
    key = (c) => c.k + ":" + c.id + ":" + (c.n || ""),
    push = (c) => {
      X.list.some((x) => key(x) === key(c)) || X.seen[key(c)] || pool.push(c);
    };
  for (const sk of SKILL_ORDER) {
    if (PACE_CB.has(sk)) continue;
    const L = LV[sk] || 1;
    for (const st of SKILL_STATIONS[sk] || []) {
      const acts = (STATION_ACTIONS[st] || []).filter(
          (a) =>
            a &&
            !a.retired &&
            !a.hx &&
            a.lvl <= L &&
            a.lvl < 9999 &&
            0 === (a._s0 ?? a._s ?? 0) &&
            !("function" == typeof profIsVar && profIsVar(a)) &&
            !Object.keys(a.inp || {}).length,
        ),
        a = acts.sort((x, y) => y.lvl - x.lvl)[0];
      if (!a) continue;
      const out = Object.keys(a.out || {})[0] || a.spot?.[0]?.[0];
      if (!ITEMS[out]) continue;
      push({ k: "gather", id: out, n: [25, 50, 100, 150, 200][Math.min(4, Math.floor(L / 20))], sk: sk, w: 3 / (1 + L / 30) });
    }
    const tgt = Math.min(99, 5 * (Math.floor(L / 5) + 1));
    L < 99 && push({ k: "level", id: sk, n: tgt, sk: sk, w: 1 });
  }
  for (const [id, a] of Object.entries(chMaker())) {
    const it = ITEMS[id];
    if (!it?.slot || chOwned(id) || it.sig || chStale({ k: "make", id: id })) continue;
    const sk = chSkillOf(a);
    if (!sk || a.lvl > (LV[sk] || 1)) continue;
    const ch = chChain(id);
    ch.length && !ch.some((s) => !s.ok) && push({ k: "make", id: id, sk: sk, w: it.tool ? 3 : 2 });
  }
  try {
    for (const [ssk] of AC_SHEDS) {
      const n = (acShed(ssk) ?? -1) + 1,
        T = AC_TIERS[ssk]?.[n];
      !T || n > 1 || (LV[ssk] || 1) < 5 || push({ k: "shed", id: ssk, n: n, w: 2.5 });
    }
  } catch (e) {}
  try {
    const cb = combatLevel(),
      ms = MONSTERS.filter(
        (m) =>
          !m.boss &&
          !m.raid &&
          ["overworld", "bosshunter"].includes(m.area) &&
          m.lvl <= cb + 3 &&
          m.lvl >= 0.5 * cb &&
          !("function" == typeof canFight && canFight(m)),
      );
    ms.sort((a, b) => b.lvl - a.lvl);
    for (const m of ms.slice(0, 3))
      push({ k: "kill", id: m.id, n: Math.max(10, Math.min(60, Math.round(600 / Math.max(10, m.hp)))), w: 1.5 });
  } catch (e) {}
  return pool;
}
function chDraw() {
  const X = CHX(),
    pool = chPool();
  if (!pool.length) return null;
  for (const c of pool) X.list.some((x) => x.k === c.k) && (c.w *= 0.35);
  let r = Math.random() * pool.reduce((s, c) => s + c.w, 0);
  for (const c of pool) if ((r -= c.w) <= 0) return c;
  return pool[pool.length - 1];
}
function chStart(c) {
  return (
    (c.t0 = Date.now()),
    (c.base = 0),
    "gather" === c.k && (c.base = CHX().cnt?.[c.id] || 0),
    "kill" === c.k && (c.base = CHX().kc?.[c.id] || 0),
    (c.reward = chReward(chLvl())),
    c
  );
}
function chFill() {
  const X = CHX();
  for (; X.list.length < 3;) {
    const c = chDraw();
    if (!c) break;
    X.list.push(chStart(c));
  }
}
function chProg(c) {
  const X = CHX();
  if ("gather" === c.k) return [Math.min(c.n, (X.cnt?.[c.id] || 0) - c.base), c.n];
  if ("kill" === c.k) return [Math.min(c.n, (X.kc?.[c.id] || 0) - c.base), c.n];
  if ("make" === c.k) return [chOwned(c.id) ? 1 : 0, 1];
  if ("level" === c.k) return [Math.min(c.n, LV[c.id] || 1), c.n];
  if ("shed" === c.k) {
    let s = -1;
    try {
      s = acShed(c.id) ?? -1;
    } catch (e) {}
    return [s >= c.n ? 1 : 0, 1];
  }
  return [0, 1];
}
function chTitle(c) {
  if ("gather" === c.k) return `${itemIcon(c.id)} Gather ${fmt(c.n)} ${ITEMS[c.id].name}`;
  if ("kill" === c.k) return `${MONSTER_BY_ID[c.id]?.icon || "⚔️"} Defeat ${c.n} ${MONSTER_BY_ID[c.id]?.name}`;
  if ("make" === c.k) return `${itemIcon(c.id)} Make a ${ITEMS[c.id].name}`;
  if ("level" === c.k) return `${SKILLS[c.id].icon} Reach ${SKILLS[c.id].name} level ${c.n}`;
  if ("shed" === c.k) {
    const s = AC_SHEDS.find((x) => x[0] === c.id);
    return `🧰 Build the ${s?.[3] || "tool shed"} for ${SKILLS[c.id].name}`;
  }
  return "?";
}
function chHow(c) {
  if ("make" === c.k) {
    const steps = chChain(c.id);
    return `<p class="small">${ITEMS[c.id].tool ? "A better tool makes every tap count for more." : "Every piece of gear you wear makes the next fight easier."}</p><ol class="ch-steps">${steps.map((s) => `<li>${s.txt}</li>`).join("")}</ol>`;
  }
  if ("gather" === c.k) {
    const a = chMaker()[c.id];
    return `<p class="small">Work the ${a ? STATIONS[a.st].name : "station"} in ${SKILLS[c.sk].name}. Taps and your crew both count, and so do any you get another way.</p>`;
  }
  if ("kill" === c.k) {
    const m = MONSTER_BY_ID[c.id];
    return `<p class="small">Find the ${m?.name} under Combat. Bring food, and match your weapon to its weakness for faster kills.</p>`;
  }
  if ("level" === c.k)
    return `<p class="small">Any XP in ${SKILLS[c.id].name} counts: your taps and your crew. More workers, better tools and the tool shed all speed it up.</p>`;
  if ("shed" === c.k) {
    let need = "";
    try {
      const n = c.n,
        inp = (AC_TIERS[c.id][n], acNeeds({ acK: "shed", acSk: c.id, acN: n }).inp);
      need = Object.entries(inp)
        .map(([i, q]) => `${stk(have(i), q)}/${fmt(q)} ${ITEMS[i]?.name || i}`)
        .join(", ");
    } catch (e) {}
    return (
      '<p class="small">Tool sheds give your workers their own tools. Build it in the Village.</p>' +
      (need ? `<p class="small">Needs: ${need}</p>` : "")
    );
  }
  return "";
}
((add = ((o) =>
  function (id, n = 1) {
    try {
      if (n > 0 && S?.chal?.list?.some((c) => "gather" === c.k && c.id === id)) {
        const X = CHX();
        (X.cnt ||= {})[id] = (X.cnt[id] || 0) + n;
      }
    } catch (e) {}
    return o.apply(this, arguments);
  })(add)),
  (killMonster = ((o) =>
    function (t) {
      const r = o.apply(this, arguments);
      try {
        if (t && S?.chal?.list?.some((c) => "kill" === c.k && c.id === t.id)) {
          const X = CHX();
          (X.kc ||= {})[t.id] = (X.kc[t.id] || 0) + 1;
        }
      } catch (e) {}
      return r;
    })(killMonster)));
let CH_T = 0;
function chTick() {
  if (!S?.tut?.done) return;
  const X = CHX();
  for (const c of [...X.list])
    chStale(c) &&
      chProg(c)[0] < chProg(c)[1] &&
      (X.list.splice(X.list.indexOf(c), 1), (X.seen[c.k + ":" + c.id + ":" + (c.n || "")] = 1), (UI.force = !0));
  chFill();
  for (const c of [...X.list]) {
    const [a, b] = chProg(c);
    if (!(a < b)) {
      if ((X.list.splice(X.list.indexOf(c), 1), X.done++, (X.seen[c.k + ":" + c.id + ":" + (c.n || "")] = 1), gainCoins(c.reward), !OFF))
        try {
          fanBanner(
            '<span class="emo">🎯</span>',
            "Challenge complete!",
            `${chTitle(c)
              .replace(/<[^>]+>/g, "")
              .trim()} · 🎰 reward spin!`,
          );
        } catch (e) {
          toast("🎯 Challenge complete! 🎰 reward spin!", "rare", 4e3);
        }
      UI.force = !0;
    }
  }
  chFill();
}
function chPanel() {
  if (!S?.tut?.done) return "";
  const X = CHX();
  return (
    chFill(),
    X.list.length
      ? `<div class="panel ch-panel"><h3>🎯 Challenges <small class="muted">· ${X.done} done · tap one for how</small></h3>${X.list
          .map((c, i) => {
            const [a, b] = chProg(c),
              pct = Math.round((100 * a) / Math.max(1, b));
            return `<button class="ch-row" data-act="ch-open" data-id="${i}"><span class="ch-t">${chTitle(c)}</span><span class="ch-r">🪙${fmt(c.reward)}</span>\n      <span class="ch-bar"><i style="width:${pct}%"></i></span><small class="ch-n">${b > 1 ? `${fmt(a)}/${fmt(b)}` : a ? "done" : ""}</small></button>`;
          })
          .join("")}</div>`
      : ""
  );
}
tickCore = ((o) =>
  function (dt) {
    const r = o.apply(this, arguments);
    try {
      ((CH_T += dt), CH_T >= 3 && ((CH_T = 0), chTick()));
    } catch (e) {}
    return r;
  })(tickCore);
let CH_I = 0;
function chStrip() {
  if (!S?.tut?.done) return "";
  const X = CHX();
  chFill();
  const n = X.list.length;
  if (!n) return "";
  CH_I = ((CH_I % n) + n) % n;
  const c = X.list[CH_I],
    [a, b] = chProg(c),
    pct = Math.round((100 * a) / Math.max(1, b));
  return `<div class="ch-strip panel"><button class="ch-nav" data-act="ch-step" data-id="-1" aria-label="previous">‹</button>\n    <button class="ch-row" data-act="ch-open" data-id="${CH_I}"><span class="ch-k">🎯 Next goal ${CH_I + 1}/${n}</span><span class="ch-r">🎰 spin</span>\n      <span class="ch-t">${chTitle(c)}</span><small class="ch-n">${b > 1 ? `${fmt(a)}/${fmt(b)}` : a ? "done" : ""}</small>\n      <span class="ch-bar"><i style="width:${pct}%"></i></span></button>\n    <button class="ch-nav" data-act="ch-step" data-id="1" aria-label="next">›</button></div>`;
}
function chGoTo(c) {
  closeModal();
  try {
    if ("kill" === c.k)
      ("function" == typeof monGo ? monGo(c.id) : go("combat"),
        setTimeout(() => {
          const el =
            document.querySelector(`#view [data-act="mon-pick"][data-id="${c.id}"]`) ||
            [...document.querySelectorAll(`#view [data-id="${c.id}"]`)].find((x) => x.offsetParent);
          el &&
            (el.scrollIntoView({ block: "center", behavior: "smooth" }),
            el.classList.add("ch-flash"),
            setTimeout(() => el.classList.remove("ch-flash"), 2400));
        }, 200));
    else if ("shed" === c.k) go("village");
    else {
      const sk = "make" === c.k ? chChain(c.id).find((s) => !chOwned(s.act))?.sk || c.sk : c.sk || c.id;
      ((UI.skill = sk), go("skill"));
    }
  } catch (er) {}
}
((VIEWS.skills = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      const st = chStrip();
      return st ? st + h : h;
    } catch (e) {
      return h;
    }
  })(VIEWS.skills)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="ch-step"]');
      b && (e.stopImmediatePropagation(), (CH_I += +b.dataset.id), (UI.force = !0), render());
    },
    !0,
  ),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="ch-open"],[data-act="ch-swap"],[data-act="ch-go"],[data-act="ch-track"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const X = CHX(),
        i = +b.dataset.id,
        c = X.list[i];
      if (!c) return;
      if ("ch-swap" === b.dataset.act)
        return (
          (X.seen[c.k + ":" + c.id + ":" + (c.n || "")] = 1),
          X.list.splice(i, 1),
          chFill(),
          closeModal(),
          (UI.force = !0),
          void render()
        );
      if ("ch-go" === b.dataset.act) return void chGoTo(c);
      if ("ch-track" === b.dataset.act) {
        const key = c.k + ":" + c.id + ":" + (c.n || "");
        ((S.track = "goal" === S.track?.k && S.track.id === key ? null : { k: "goal", id: key }), closeModal());
        try {
          trkDraw();
        } catch (e) {}
        return ((UI.force = !0), void render());
      }
      const [a, n] = chProg(c);
      openModal(
        `<div class="item-modal ch-modal"><h2>🎯 ${chTitle(c)}</h2>${chHow(c)}\n    <p class="small muted">Progress: ${n > 1 ? `${fmt(a)}/${fmt(n)}` : a ? "done" : "not yet"} · reward: 🎰 a prize spin (coin pouches, goods, Caravan Horns, Riddle Boxes… and a very rare ✨ MEGA slot)</p>\n    <div class="row-between"><button class="btn" data-act="ch-go" data-id="${i}">Take me there</button><button class="btn ghost" data-act="ch-track" data-id="${i}">${"goal" === S.track?.k && S.track.id === c.k + ":" + c.id + ":" + (c.n || "") ? "📍 Tracking" : "📍 Track"}</button><button class="btn ghost" data-act="ch-swap" data-id="${i}">Swap</button></div></div>`,
      );
    },
    !0,
  ));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".ch-strip{display:flex;align-items:stretch;gap:6px;padding:6px!important;margin-bottom:8px}.ch-strip .ch-row{flex:1;margin:0;min-width:0}.ch-k{font-size:.7rem;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.ch-strip .ch-t{grid-column:1;min-width:0;white-space:normal;line-height:1.2}.ch-strip .ch-bar{grid-column:1/-1}\n.ch-flash{animation:chFlash 0.8s ease 3;outline:2px solid #ffd86a;outline-offset:2px;border-radius:10px}@keyframes chFlash{50%{box-shadow:0 0 18px rgba(255,216,106,.9)}}\n.ch-nav{flex:none;width:28px;border:1px solid rgba(200,154,58,.45);border-radius:8px;background:rgba(14,19,29,.6);color:#ffd86a;font-size:1.3rem;cursor:pointer;padding:0}.ch-panel h3{margin:0 0 6px}.ch-row{display:grid;grid-template-columns:1fr auto;gap:2px 8px;width:100%;text-align:left;padding:7px 8px;margin:4px 0;border:1px solid rgba(200,154,58,.45);border-radius:9px;background:linear-gradient(rgba(40,50,72,.55),rgba(14,19,29,.55));color:inherit;font:inherit;cursor:pointer}\n.ch-t{display:flex;align-items:center;gap:6px;font-weight:700}.ch-t .ico{width:22px;height:22px}.ch-r{color:#ffd86a;font-weight:700}\n.ch-bar{grid-column:1;height:5px;background:#1a120c;border-radius:3px;overflow:hidden;align-self:center}.ch-bar i{display:block;height:100%;background:linear-gradient(90deg,#7af08a,#2aa040)}\n.ch-n{color:var(--muted);font-size:.72rem;justify-self:end}.ch-steps{margin:6px 0 10px 18px;padding:0}.ch-steps li{margin:3px 0;font-size:.85rem}.ch-modal h2{display:flex;gap:6px;align-items:center;font-size:1.05rem}.ch-modal h2 .ico{width:26px;height:26px}"),
    document.head.appendChild(s));
}
//# sourceURL=challenges.js
