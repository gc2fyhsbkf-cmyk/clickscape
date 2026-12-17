"use strict";
const PASS_T = [10, 25, 50, 80, 120, 170, 230, 300, 380, 500],
  PASS_SKIN = {
    halloween: ["ev_lantern_cape", "Hallowed lantern cape", "cape", "batcape", "#3a1a4a"],
    christmas: ["ev_frost_crown", "Frostbound crown", "head", "hat", "#a8d8ff"],
  };
Object.values(PASS_SKIN).forEach(([e, s, t, a, n]) => {
  (cosmetic(e, s, t, a, n, [0, 0, 0], { value: 9e7, trim: "#ffd84a", untradeable: !0 }),
    (ITEM_ORDER[e] = 1e6 + Object.keys(ITEM_ORDER).length),
    WARD_IDS.includes(e) || WARD_IDS.push(e));
});
const PASS_REW = [
    () => (add("mystery_box", 2), "2 mystery boxes"),
    () => (add("xp_lamp", 2), "2 Chance Cards"),
    () => (add("clue_hard", 1), "a hard clue"),
    () => (add("mystery_box", 5), "5 mystery boxes"),
    () => (add("clue_elite", 1), "an elite clue"),
    () => (add("xp_lamp", 3), add("mystery_box", 5), "3 Chance Cards + 5 boxes"),
    () => (add("clue_elite", 2), "2 elite clues"),
    () => (add("mystery_box", 10), "10 mystery boxes"),
    () => (add("clue_master", 1), "a master clue"),
    (e) => {
      const s = PASS_SKIN[e.id];
      return s ? (add(s[0], 1), `the ${s[1]} (👑 wardrobe piece)`) : (add("clue_master", 2), "2 master clues");
    },
  ],
  PASS_DESC = [
    "2 mystery boxes",
    "2 Chance Cards",
    "Hard clue",
    "5 mystery boxes",
    "Elite clue",
    "3 Chance Cards + 5 boxes",
    "2 elite clues",
    "10 mystery boxes",
    "Master clue",
    "Exclusive event cosmetic 👑",
  ];
let EV_NO_COUNT = !1;
const passKey = (e) => e.id + new Date(now()).getFullYear(),
  passOf = (e) => ((S.lifetime.pass ||= {})[passKey(e)] ||= { earned: 0, got: [] });
add = ((e) =>
  function (s, t = 1) {
    const a = e.apply(this, arguments);
    if (t > 0 && S?.lifetime) {
      const e = activeSeason();
      e && s === e.token && !EV_NO_COUNT && ((passOf(e).earned += t), evTaskProgress("tok", t));
    }
    return a;
  })(add);
const passTier = (e) => PASS_T.filter((s) => passOf(e).earned >= s).length;
function passClaim(e) {
  const s = activeSeason();
  if (!s) return;
  const t = passOf(s);
  if (t.got.includes(e) || t.earned < PASS_T[e]) return;
  t.got.push(e);
  const a = PASS_REW[e](s);
  (toast(`${s.icon} Event pass tier ${e + 1}: ${a}!`, 9 === e ? "pet" : "rare", 6e3),
    9 === e &&
      "function" == typeof fanLegend &&
      fanLegend({
        kind: `${s.icon} EVENT PASS COMPLETE ${s.icon}`,
        icon: itemIcon(PASS_SKIN[s.id]?.[0] || "clue_master"),
        name: PASS_SKIN[s.id]?.[1] || "2 master clues",
        sub: `Thanks for playing ${s.name}!`,
      }),
    (UI.force = !0),
    render());
}
const EV_TASKS = [
  { k: "evkill", n: 25, txt: (e) => `Defeat 25 ${e.name} monsters`, rw: 15 },
  { k: "evboss", n: 3, txt: (e) => "Defeat the event boss 3 times", rw: 25 },
  { k: "tok", n: 20, txt: (e) => `Collect 20 ${ITEMS[e.token].name.toLowerCase()}s`, rw: 10 },
  { k: "kill", n: 150, txt: () => "Defeat 150 monsters anywhere", rw: 15 },
  { k: "boss", n: 5, txt: () => "Defeat 5 bosses", rw: 20 },
];
function evTasks() {
  const e = activeSeason();
  if (!e) return null;
  const s = (S.lifetime.evDaily ||= {}),
    t = dayKey();
  if (s.day !== t || s.se !== e.id) {
    const has = (s) => MONSTERS.some((t) => t.season === e.id && ("boss" === s ? t.boss : !t.boss)),
      n = [...EV_TASKS.filter((e) => ("evkill" !== e.k || has("mon")) && ("evboss" !== e.k || has("boss")))]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    Object.assign(s, { day: t, se: e.id, list: n.map((e) => ({ k: e.k, p: 0, done: !1 })) });
  }
  return s.list;
}
function evTaskProgress(e, s = 1) {
  const t = evTasks();
  if (!t) return;
  const a = activeSeason();
  for (const n of t)
    if (n.k === e && !n.done) {
      const t = EV_TASKS.find((s) => s.k === e);
      ((n.p = Math.min(t.n, n.p + s)),
        n.p >= t.n &&
          ((n.done = !0),
          (EV_NO_COUNT = !1),
          add(a.token, t.rw),
          OFF || toast(`${a.icon} Daily event task done: ${t.txt(a)} · +${t.rw} ${ITEMS[a.token].name.toLowerCase()}s`, "rare", 5e3)));
    }
}
function passPanel(e) {
  const s = passOf(e),
    t = passTier(e),
    a = PASS_T[t],
    n = a ? (100 * (s.earned - (PASS_T[t - 1] || 0))) / (a - (PASS_T[t - 1] || 0)) : 100,
    o = evTasks() || [];
  return `<div class="panel ev-pass"><h3>${e.icon} Event pass <small class="muted">· tier ${t}/10 · ${fmt(s.earned)} ${ITEMS[e.token].name.toLowerCase()}s earned</small></h3>\n    <div class="bar rep"><i style="width:${Math.min(100, n)}%"></i></div><small class="muted">${a ? `${fmt(a - s.earned)} more for tier ${t + 1}` : "Pass complete!"} · spending ${ITEMS[e.token].name.toLowerCase()}s never lowers your pass progress</small>\n    <div class="pass-track">${PASS_T.map(
    (e, t) => {
      const a = s.earned >= e,
        n = s.got.includes(t);
      return `<button class="pt ${a ? "ok" : ""} ${n ? "got" : ""} ${9 === t ? "final" : ""}" ${a && !n ? `data-act="pass-claim" data-i="${t}"` : "disabled"}><b>${t + 1}</b><small>${PASS_DESC[t]}</small><i>${n ? "✔" : a ? "Claim!" : fmt(e)}</i></button>`;
    },
  ).join("")}</div></div>\n    <div class="panel"><h3>📅 Daily event tasks <small class="muted">· new ones tomorrow</small></h3>${o
    .map((s) => {
      const t = EV_TASKS.find((e) => e.k === s.k);
      return `<div class="trib ${s.done ? "ok" : ""}">${s.done ? "✅" : "⬜"} <b>${t.txt(e)}</b> <small class="muted">${fmt(s.p)}/${fmt(t.n)} · +${t.rw} ${ITEMS[e.token].emoji || ""}</small><div class="bar"><i style="width:${(100 * s.p) / t.n}%"></i></div></div>`;
    })
    .join("")}</div>`;
}
((killMonster = ((e) =>
  function (s) {
    const t = e.apply(this, arguments);
    return (
      s &&
        activeSeason() &&
        (evTaskProgress("kill"), s.boss && evTaskProgress("boss"), s.season && evTaskProgress(s.boss ? "evboss" : "evkill")),
      t
    );
  })(killMonster)),
  (viewSeason = ((e) =>
    function () {
      const s = e(),
        t = activeSeason();
      return t ? s.replace(/(<div class="panel glow">[\s\S]*?<\/div>)/, `$1${passPanel(t)}`) : s;
    })(viewSeason)),
  (VIEWS.season = ((e) =>
    function () {
      return rebrand(e());
    })(viewSeason)));
const seasonEnd = (e) => {
  const s = new Date(now());
  let t = new Date(s.getFullYear(), e.to[0] - 1, e.to[1], 23, 59);
  return (t < s && (t = new Date(s.getFullYear() + 1, e.to[0] - 1, e.to[1], 23, 59)), t);
};
function boot48() {
  (boot47(), (UI.force = !0), render());
}
((viewSkills = ((e) =>
  function () {
    const s = e(),
      t = activeSeason();
    if (!t) return s;
    const a = Math.max(0, Math.ceil((seasonEnd(t) - now()) / 864e5)),
      n = evTasks() || [],
      o = PASS_T.some((e, s) => passOf(t).earned >= e && !passOf(t).got.includes(s));
    return (
      `<div class="panel row-between ev-banner"><div><b>${t.icon} ${t.name} event</b> <small class="muted">· ${a} day${1 === a ? "" : "s"} left</small><br><small>Pass tier <b class="y">${passTier(t)}/10</b> · daily tasks ${n.filter((e) => e.done).length}/${n.length}${o ? ' · <span class="y">reward ready!</span>' : ""}</small></div><button class="btn ${o ? "glow" : ""}" data-act="hub" data-id="season">Open</button></div>` +
      s
    );
  })(viewSkills)),
  (VIEWS.skills = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkills)),
  (viewSig = ((e) =>
    function () {
      const s = activeSeason();
      return s
        ? "season" === UI.view
          ? e() + "|ps" + passOf(s).earned + passOf(s).got.length + JSON.stringify(evTasks())
          : "skills" === UI.view
            ? e() + "|pt" + passTier(s) + (evTasks() || []).filter((e) => e.done).length
            : e()
        : e();
    })(viewSig)),
  (viewSkill = ((e) =>
    function () {
      const s = e(),
        t = UI.skill,
        a = UI.curStation;
      if (!t || SK_SKIP() || !a) return s;
      const n = (S.settings.recentSt ||= []),
        o = t + ":" + a,
        l = n.indexOf(o);
      l && (l > 0 && n.splice(l, 1), n.unshift(o), (n.length = Math.min(n.length, 6)));
      const i = n.filter((e) => e !== o && STATIONS[e.split(":")[1]]).slice(0, 5);
      if (!i.length) return s;
      const r = `<div class="quick-st"><small>Recent</small>${i
        .map((e) => {
          const [s, t] = e.split(":");
          return `<button class="qst" data-act="quick-st" data-sk="${s}" data-st="${t}"><span>${SKILLS[s]?.icon || "⭐"}</span><small>${STATIONS[t].name}</small></button>`;
        })
        .join("")}</div>`;
      return s.replace(/(<div class="skill-head panel">)/, `${r}$1`);
    })(viewSkill)),
  (VIEWS.skill = ((e) =>
    function () {
      return rebrand(e());
    })(viewSkill)),
  document.addEventListener(
    "click",
    (e) => {
      const s = e.target.closest("[data-act]");
      if (!s) return;
      const t = s.dataset.act;
      ("pass-claim" === t && (e.stopImmediatePropagation(), passClaim(+s.dataset.i)),
        "quick-st" === t &&
          (e.stopImmediatePropagation(),
          (UI.station[s.dataset.sk] = s.dataset.st),
          go("skill", { skill: s.dataset.sk }),
          (UI.station[s.dataset.sk] = s.dataset.st),
          (UI.force = !0),
          render(),
          $("#view")?.scrollTo({ top: 0 })));
    },
    !0,
  ));
//# sourceURL=ext48.js
