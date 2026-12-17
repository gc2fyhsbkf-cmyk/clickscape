"use strict";
const xhDay = (t = now()) => {
    const d = new Date(t);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  },
  XH = () => (S.xph ||= {});
function xhTrim() {
  const H = XH(),
    keys = Object.keys(H).sort();
  for (; keys.length > 31;) delete H[keys.shift()];
}
function xhDays(n = 30) {
  const out = [],
    d = new Date(now());
  d.setHours(12, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d.getTime() - 864e5 * i);
    out.push(xhDay(x.getTime()));
  }
  return out;
}
function xhChart(sk) {
  const days = xhDays(30),
    H = XH(),
    vals = days.map((k) => {
      const d = H[k] || {};
      return "*" === sk ? Object.values(d).reduce((a, b) => a + b, 0) : d[sk] || 0;
    }),
    max = Math.max(1, ...vals),
    W = 300,
    bw = W / days.length,
    bars = vals
      .map((v, i) => {
        const h = Math.max(v > 0 ? 2 : 0, (v / max) * 94);
        return `<rect x="${(i * bw + 1).toFixed(1)}" y="${(110 - h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${i === days.length - 1 ? "var(--orange)" : "#c8a060"}" opacity="${i === days.length - 1 ? 1 : 0.75}"><title>${days[i]}: ${fmt(Math.round(v))} XP</title></rect>`;
      })
      .join(""),
    tot = vals.reduce((a, b) => a + b, 0),
    active = vals.filter((v) => v > 0).length;
  return `<svg class="xh-svg" viewBox="0 0 300 124" preserveAspectRatio="none"><line x1="0" y1="110" x2="300" y2="110" stroke="rgba(255,255,255,.15)"/>${bars}<text x="0" y="122" font-size="9" fill="var(--muted)">${days[0].slice(5)}</text><text x="300" y="122" font-size="9" fill="var(--muted)" text-anchor="end">today</text></svg><div class="xh-sum"><span>Best day <b>${fmt(Math.round(1 !== max || tot ? max : 0))}</b></span><span>30 days <b>${fmt(Math.round(tot))}</b></span><span>Daily average <b>${fmt(Math.round(tot / Math.max(1, active)))}</b> <small>(${active} active days)</small></span></div>`;
}
function xhPanel() {
  xhTrim();
  const sk = UI.xhSk || "*",
    H = XH(),
    seen = new Set();
  for (const k in H) for (const s in H[k]) seen.add(s);
  return `<div class="panel xh-panel"><div class="row-between"><h3>📈 XP history</h3><small class="muted">last 30 days</small></div><div class="xh-chips">${["*", ...SKILL_ORDER.filter((s) => seen.has(s))].map((s) => `<button class="chip ${s === sk ? "on" : ""}" data-act="xh-sk" data-id="${s}">${"*" === s ? "🌐 All" : SKILLS[s].icon + " " + SKILLS[s].name}</button>`).join("")}</div>${xhChart(sk)}</div>`;
}
((gainXP = ((orig) =>
  function (sk, amt) {
    const before = LV[sk],
      r = orig.apply(this, arguments);
    try {
      if (r > 0) {
        const k = xhDay(),
          d = (XH()[k] ||= {});
        d[sk] = (d[sk] || 0) + r;
      }
      LV[sk] > before && rvCount("levels", LV[sk] - before);
    } catch (e) {}
    return r;
  })(gainXP)),
  (VIEWS.tracker = ((orig) =>
    function () {
      const h = orig.apply(this, arguments);
      try {
        const re = /(<div class="mp-tabs">[\s\S]*?<\/div>)/;
        return re.test(h) ? h.replace(re, `$1${xhPanel()}`) : xhPanel() + h;
      } catch (e) {
        return h;
      }
    })(VIEWS.tracker)),
  (viewSig = ((orig) =>
    function () {
      return "tracker" === UI.view ? orig() + "|xh" + (UI.xhSk || "*") + xhDay() : orig();
    })(viewSig)));
const RV_NAME = "Corvin",
  RV_ICON = "🦅",
  RV_DAYS = 6,
  RV_CH = [
    { k: "kill", t: "Kill {n} monsters", n: 1500 },
    { k: "boss", t: "Defeat bosses {n} times", n: 40 },
    { k: "levels", t: "Gain {n} levels", n: 12 },
    { k: "yield", t: "Make or gather {n} things", n: 2e4 },
    { k: "rare", t: "Find {n} rare drops", n: 8 },
    { k: "perfect", t: "Land {n} Perfect boss kills", n: 10 },
    { k: "goals", t: "Claim {n} goals", n: 10 },
  ];
function rvWeekStart(t = now()) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  const wd = (d.getDay() + 6) % 7;
  return d.getTime() - 864e5 * wd;
}
const RV = () => (S.rival ||= { w: 0, l: 0, cur: null, hist: [] });
function rvEnsure() {
  const R = RV(),
    ws = rvWeekStart();
  if (
    (R.cur &&
      R.cur.week !== ws &&
      (R.cur.res || ((R.cur.res = "lost"), R.l++, R.hist.unshift({ t: R.cur.t, res: "lost" })), (R.cur = null)),
    !R.cur)
  ) {
    const wk = Math.round(ws / 6048e5),
      c = RV_CH[((wk % RV_CH.length) + RV_CH.length) % RV_CH.length],
      start = R.met ? ws : now();
    ((R.met ||= now()),
      (R.cur = { week: ws, k: c.k, t: c.t.replace("{n}", fmt(c.n)), n: c.n, me: 0, start: start, res: null, claimed: !1 }));
  }
  return ((R.hist.length = Math.min(R.hist.length, 10)), R.cur);
}
const rvHis = (c) => Math.min(c.n, Math.floor(c.n * Math.max(0, (now() - c.start) / 5184e5)));
function rvCount(k, n = 1) {
  try {
    if (!S?.rival?.cur) return;
    const c = S.rival.cur;
    if (c.res || c.k !== k || n <= 0) return;
    if (c.week !== rvWeekStart()) return;
    ((c.me = Math.min(c.n, c.me + n)),
      c.me >= c.n &&
        (rvHis(c) >= c.n
          ? ((c.res = "lost"), S.rival.l++, S.rival.hist.unshift({ t: c.t, res: "lost" }))
          : ((c.res = "won"),
            S.rival.w++,
            S.rival.hist.unshift({ t: c.t, res: "won" }),
            OFF || (toast(`${RV_ICON} You beat ${RV_NAME}: ${c.t}! Claim your chest on Home.`, "rare", 6e3), SFX.play("ach")))));
  } catch (e) {}
}
function rvTick() {
  try {
    const c = rvEnsure();
    !c.res &&
      rvHis(c) >= c.n &&
      ((c.res = "lost"),
      S.rival.l++,
      S.rival.hist.unshift({ t: c.t, res: "lost" }),
      OFF || toast(`${RV_ICON} ${RV_NAME} got there first: ${c.t}. New challenge on Monday.`, "warn", 5e3));
  } catch (e) {}
}
function rvReward() {
  return {
    coins: Math.round(150 * Math.max(50, totalLevel())),
    items: [
      ["xp_lamp", 2],
      ["mystery_box", 3],
      ["clue_hard", 1],
    ],
  };
}
function rvClaim() {
  const c = S.rival?.cur;
  if (!c || "won" !== c.res || c.claimed) return;
  c.claimed = !0;
  const r = rvReward();
  gainCoins(r.coins);
  const got = ["🪙" + fmt(r.coins)];
  for (const [id, q] of r.items) ITEMS[id] && (add(id, q), got.push(`${q} × ${ITEMS[id].name}`));
  (toast(`${RV_ICON} Rival chest: ${got.join(", ")}`, "rare", 5e3), SFX.play("rare"));
}
function rvCard() {
  const c = rvEnsure(),
    R = RV(),
    his = rvHis(c),
    left = Math.max(0, c.start + 5184e5 - now()),
    pm = (c.me / c.n) * 100,
    ph = (his / c.n) * 100,
    d = Math.floor(left / 864e5),
    h = Math.floor((left % 864e5) / 36e5),
    status =
      "won" === c.res
        ? c.claimed
          ? '<small class="rv-ok">✔ Won · chest claimed. Next challenge Monday.</small>'
          : '<button class="btn" data-act="rv-claim">🎁 Claim rival chest</button>'
        : "lost" === c.res
          ? `<small class="rv-bad">${RV_NAME} won this one. Next challenge Monday.</small>`
          : `<small class="muted">${d ? d + "d " : ""}${h}h until ${RV_NAME} finishes</small>`;
  return `<div class="panel rv-card"><div class="rv-head"><span class="rv-av">${RV_ICON}</span><span class="rv-t"><b>Rival: ${RV_NAME}</b><small>“${c.t} before I do.”</small></span><span class="rv-score" title="Your wins – his wins">${R.w}–${R.l}</span></div><div class="rv-bars"><div><small>You</small><i class="rv-bar me"><i style="width:${pm.toFixed(1)}%"></i></i><small>${fmt(c.me)} / ${fmt(c.n)}</small></div><div><small>${RV_NAME}</small><i class="rv-bar him"><i style="width:${ph.toFixed(1)}%"></i></i><small>${fmt(his)} / ${fmt(c.n)}</small></div></div>${status}</div>`;
}
function wnList() {
  const out = [];
  for (const sk of SKILL_ORDER) {
    try {
      "function" == typeof skReady &&
        skReady(sk) &&
        rankOf(sk) < 14 &&
        out.push({
          score: -1,
          sk: sk,
          html: `<b>🌀 ${SKILLS[sk].name} can ascend</b><small>Ascend for its next star</small>`,
          act: `data-act="skill" data-id="${sk}"`,
        });
    } catch (e) {}
    const L = LV[sk];
    if (!L) continue;
    const acts = (SKILL_STATIONS[sk] || [])
      .flatMap((st) => STATION_ACTIONS[st] || [])
      .filter((a) => a && !a.retired && !a.star && "number" == typeof a.lvl && a.lvl > L && a.lvl < 1e3 && !a._lock);
    if (!acts.length) continue;
    const nx = acts.sort((a, b) => a.lvl - b.lvl)[0],
      need = (XP_TABLE[nx.lvl] || 0) - (S.xp[sk] || 0),
      step = Math.max(1, (XP_TABLE[L + 1] || 0) - (XP_TABLE[L] || 0));
    need <= 0 ||
      out.push({
        score: need / step,
        sk: sk,
        html: `<b>${SKILLS[sk].icon} ${nx.name}</b><small>${SKILLS[sk].name} ${nx.lvl} · ${fmt(Math.ceil(need))} XP to go</small>`,
        act: `data-act="skill" data-id="${sk}"`,
      });
  }
  try {
    for (const R of REGIONS) {
      if (!R.from || R.event || S.lifetime.regions?.[R.id] || !regOpen(R.from)) continue;
      const ch = champion(R.from);
      if (!ch) continue;
      const left = GATE_KILLS - lifeKills(ch.id);
      left <= 0 ||
        out.push({
          score: (left / GATE_KILLS) * 3,
          sk: "r_" + R.id,
          html: `<b>${R.icon} ${R.name}</b><small>Beat ${ch.name} ${left} more time${left > 1 ? "s" : ""} to open it</small>`,
          act: `data-act="wn-region" data-id="${R.from}"`,
        });
    }
  } catch (e) {}
  const seen = new Set();
  let asc = 0;
  return out
    .sort((a, b) => a.score - b.score)
    .filter((x) => !seen.has(x.sk) && seen.add(x.sk) && (x.score >= 0 || asc++ < 1))
    .slice(0, 3);
}
function wnCard() {
  const L = wnList();
  return L.length
    ? `<div class="panel wn-card"><h3>🧭 What next?</h3><div class="wn-list">${L.map((x) => `<button class="wn-row" ${x.act}>${x.html}<span class="wn-go">›</span></button>`).join("")}</div></div>`
    : "";
}
((track = ((orig) =>
  function (type, key, n = 1) {
    const r = orig.apply(this, arguments);
    return (("kill" !== type && "boss" !== type && "yield" !== type) || rvCount(type, n), r);
  })(track)),
  (rareGet = ((orig) =>
    function () {
      const r = orig.apply(this, arguments);
      return (rvCount("rare", 1), r);
    })(rareGet)),
  (claimChallenge = ((orig) =>
    function (e, t) {
      const o = S.ch?.[e]?.[t],
        was = o?.claimed,
        r = orig.apply(this, arguments);
      return (o && !was && o.claimed && rvCount("goals", 1), r);
    })(claimChallenge)),
  (killMonster = ((orig) =>
    function (m) {
      const p0 = (m && S.bossRec?.[m.id]?.perfect) || 0,
        r = orig.apply(this, arguments);
      try {
        const p1 = S.bossRec?.[m?.id]?.perfect || 0;
        p1 > p0 && rvCount("perfect", p1 - p0);
      } catch (e) {}
      return r;
    })(killMonster)),
  (VIEWS.home = ((orig) =>
    function () {
      const h = orig.apply(this, arguments);
      try {
        const add = wnCard() + rvCard(),
          re = /(<div class="panel home-head">[\s\S]*?<\/div>)/;
        return re.test(h) ? h.replace(re, `$1${add}`) : add + h;
      } catch (e) {
        return h;
      }
    })(VIEWS.home)),
  (viewSig = ((orig) =>
    function () {
      if ("home" !== UI.view) return orig();
      let k = "";
      try {
        const c = S.rival?.cur;
        ((k = c ? c.me + ":" + rvHis(c) + (c.res || "") + (c.claimed ? 1 : 0) : ""),
          (k +=
            "|" +
            wnList()
              .map((x) => x.sk + Math.round(20 * x.score))
              .join(",")));
      } catch (e) {}
      return orig() + "|rv" + k;
    })(viewSig)));
let RV_T = 0;
((tickCore = ((orig) =>
  function (dt) {
    const r = orig.apply(this, arguments);
    return ((RV_T += dt || 0), RV_T >= 30 && ((RV_T = 0), rvTick()), r);
  })(tickCore)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest('[data-act="rv-claim"],[data-act="xh-sk"],[data-act="wn-region"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = b.dataset.act;
      ("rv-claim" === a
        ? rvClaim()
        : "xh-sk" === a
          ? (UI.xhSk = b.dataset.id)
          : "wn-region" === a && ((UI.region = b.dataset.id), (UI.cbSec = "regions"), (UI.ctab = "monsters"), go("combat")),
        (UI.force = !0),
        render());
    },
    !0,
  ));
{
  const st = document.createElement("style");
  ((st.textContent =
    "\n.rv-card{padding:10px 12px}.rv-head{display:flex;align-items:center;gap:10px}.rv-av{font-size:1.8rem;line-height:1}.rv-t{flex:1;min-width:0;display:flex;flex-direction:column}.rv-t small{color:var(--muted);font-size:.74rem;font-style:italic}\n.rv-score{font:800 1.05rem system-ui;color:var(--yellow);padding:2px 9px;border-radius:8px;background:rgba(0,0,0,.3)}\n.rv-bars{display:flex;flex-direction:column;gap:5px;margin:8px 0 6px}.rv-bars>div{display:grid;grid-template-columns:52px 1fr auto;gap:8px;align-items:center}.rv-bars small{font-size:.7rem;color:var(--muted);font-variant-numeric:tabular-nums}\n.rv-bar{display:block;height:8px;border-radius:4px;background:rgba(0,0,0,.4);overflow:hidden}.rv-bar>i{display:block;height:100%}.rv-bar.me>i{background:var(--green)}.rv-bar.him>i{background:#c86a3a}\n.rv-ok{color:var(--green);font-size:.76rem}.rv-bad{color:#e08a6a;font-size:.76rem}\n.wn-card{padding:10px 12px}.wn-card h3{margin:0 0 6px}.wn-list{display:flex;flex-direction:column;gap:5px}\n.wn-row{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;align-items:center;text-align:left;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(0,0,0,.22);color:inherit;cursor:pointer}\n.wn-row b{font-size:.86rem}.wn-row small{grid-column:1;font-size:.72rem;color:var(--muted)}.wn-go{grid-row:1/3;grid-column:2;font-size:1.3rem;color:var(--orange)}\n.xh-chips{display:flex;gap:5px;overflow-x:auto;padding-bottom:4px;margin:4px 0 8px}.xh-chips .chip{white-space:nowrap}\n.xh-svg{width:100%;height:130px;display:block}.xh-sum{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px;font-size:.74rem;color:var(--muted)}.xh-sum b{color:var(--text,#fff);font-variant-numeric:tabular-nums}"),
    document.head.appendChild(st));
}
//# sourceURL=rival.js
