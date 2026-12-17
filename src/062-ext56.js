"use strict";
const BM = { next: 0, phase: null, until: 0, counter: 0 },
  bmBoss = () => {
    const t = curMon();
    return S.combat?.fighting && t?.boss && S.combat.mhp > 0 ? t : null;
  },
  enraged = () => !!bmBoss() && S.combat.mmax > 0 && S.combat.mhp / S.combat.mmax < 0.25;
function bmUI() {
  const t = $("#mstage");
  if (!t) return;
  let e = t.querySelector(".bm-layer");
  e || ((e = document.createElement("div")), (e.className = "bm-layer"), t.appendChild(e));
  const a = bmBoss(),
    o = Date.now();
  let n = "";
  (a && "windup" === BM.phase
    ? (n = `<div class="bm-warn"><b>⚠️ ${a.name} winds up a heavy blow!</b><small>Tap the boss to dodge</small><i style="animation-duration:${BM.until - o}ms"></i></div>`)
    : a &&
      "weak" === BM.phase &&
      (n = `<button class="bm-weak" data-act="bm-weak" style="left:${BM.x}%;top:${BM.y}%"><span>🎯</span></button><div class="bm-tip">Weak spot! Tap it</div>`),
    enraged() && (n += '<div class="bm-rage">😡 ENRAGED</div>'),
    o < BM.counter && (n += '<div class="bm-counter">⚔️ Counter! +50% damage</div>'),
    e._h !== n && ((e._h = n), (e.innerHTML = n)),
    t.classList.toggle("enraged", enraged()));
}
((tickCore = ((t) =>
  function (e) {
    (t(e), enraged() && (S.combat.mT -= 0.3 * e));
  })(tickCore)),
  (monsterAttack = ((t) =>
    function () {
      const e = curMon();
      if (!enraged() || !e) return t.apply(this, arguments);
      const a = e.mh;
      e.mh = Math.round(1.2 * a);
      try {
        return t.apply(this, arguments);
      } finally {
        e.mh = a;
      }
    })(monsterAttack)),
  (maxHit = ((t) =>
    function (e, a) {
      const o = t(e, a);
      return Date.now() < BM.counter ? Math.round(1.5 * o) : o;
    })(maxHit)),
  setInterval(() => {
    if ("combat" !== UI.view || document.hidden || OFF) return void (BM.phase = null);
    const t = bmBoss(),
      e = Date.now();
    if (!t) return ((BM.phase = null), void bmUI());
    if ((BM.next || (BM.next = e + 8e3 + 6e3 * Math.random()), BM.phase && e > BM.until)) {
      if ("windup" === BM.phase) {
        const e = t.mh;
        t.mh = Math.round(2.5 * e);
        try {
          monsterAttack();
        } finally {
          t.mh = e;
        }
        toast(`💥 ${t.name}'s heavy blow lands!`, "warn", 2500);
      }
      ((BM.phase = null), (BM.next = e + 9e3 + 8e3 * Math.random()));
    }
    (!BM.phase &&
      e > BM.next &&
      (Math.random() < 0.55
        ? ((BM.phase = "windup"), (BM.until = e + 2200))
        : ((BM.phase = "weak"), (BM.until = e + 1800), (BM.x = 25 + 50 * Math.random()), (BM.y = 15 + 45 * Math.random()))),
      bmUI());
  }, 200),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest('[data-act="bm-weak"]');
      if (e) {
        if ((t.stopImmediatePropagation(), "weak" !== BM.phase)) return;
        ((BM.phase = null), (BM.next = Date.now() + 9e3 + 7e3 * Math.random()));
        const a = playerAttack(!0, 3);
        return (
          floaterAt?.(e, `CRIT ${fmt(a || 0)}!`),
          toast(`🎯 Weak spot! A critical hit for ${fmt(a || 0)}.`, "rare", 2e3),
          void bmUI()
        );
      }
      if ("windup" === BM.phase && t.target.closest("#mstage")) {
        ((BM.phase = null),
          (BM.next = Date.now() + 9e3 + 7e3 * Math.random()),
          (BM.counter = Date.now() + 5e3),
          toast("🌀 Dodged! Counter-attack: +50% damage for 5 seconds.", "rare", 2500));
        try {
          restart($("#bhero"), "dodge");
        } catch (t) {}
        bmUI();
      }
    },
    !0,
  ));
const floaterAt = (t, e) => {
  try {
    const a = t.getBoundingClientRect();
    floater(a.left + a.width / 2, a.top, e, "good");
  } catch (t) {}
};
openMonsterInfo = ((t) =>
  function (e) {
    t(e);
    const a = MONSTER_BY_ID[e];
    a?.boss &&
      $("#modal .mon-info h3")?.insertAdjacentHTML(
        "beforebegin",
        '<p class="small bm-info">⚔️ <b>Boss mechanics</b>: winds up heavy blows (tap the boss to dodge, then counter for +50% damage), shows weak spots (tap for a 3× hit), and enrages below 25% health.</p>',
      );
  })(openMonsterInfo);
const MASTERY = [99, 175, 300, 500, 800],
  masteryAuto = (t) => MASTERY.filter((e) => (S.lifetime.peakLv?.[t] || 0) >= e).length,
  syncMastery = (t) => {
    const e = Math.min(5, masteryAuto(t));
    e > (S.lifetime.prest?.[t] || 0) && ((S.lifetime.prest ||= {})[t] = e);
  };
let mstT = 0;
((tickCore = ((t) =>
  function (e) {
    if ((t(e), (mstT += e), mstT < 5)) return;
    mstT = 0;
    const a = (S.lifetime.peakLv ||= {});
    let o = !1;
    for (const t of SKILL_ORDER) {
      const e = prest(t);
      ((LV[t] || 0) > (a[t] || 0) && (a[t] = LV[t]), syncMastery(t));
      const n = prest(t);
      if (n > e) {
        o = !0;
        const e = `🏅 ${SKILLS[t].name} Mastery medal ${n}! +${5 * n}% XP & speed in ${SKILLS[t].name}, forever.`;
        OFF
          ? OFFLOG.push(e)
          : "function" == typeof fanLegend
            ? fanLegend({
                kind: "🏅 MASTERY MEDAL 🏅",
                icon: `<span class="emo">${SKILLS[t].icon}</span>`,
                name: `${SKILLS[t].name} ${"🏅".repeat(n)}`,
                sub: `+${5 * n}% XP & speed in ${SKILLS[t].name}, kept forever`,
              })
            : toast(e, "pet", 6e3);
      }
    }
    o && recalc();
  })(tickCore)),
  (skillHead = ((t) =>
    function (e, a) {
      const o = t(e, a),
        n = prest(e),
        s = MASTERY.find((t) => (S.lifetime.peakLv?.[e] || LV[e]) < t);
      return o.replace(
        /<div class="prestige-row">[\s\S]*?<\/div>/,
        `<div class="prestige-row mastery"><span class="y">${"⭐".repeat(n)}${"☆".repeat(5 - n)}</span> <small>Mastery${n ? ` · +${5 * n}% XP & speed` : ""}${s ? ` · next star at level ${s}` : " · complete"}</small></div>`,
      );
    })(skillHead)),
  document.addEventListener(
    "click",
    (t) => {
      t.target.closest('[data-act="prestige"],[data-act="prestige-yes"]') &&
        (t.stopImmediatePropagation(),
        toast("⭐ Prestige is now Mastery: stars come automatically at levels 99, 175, 300, 500 and 800. No reset needed.", "rare", 5e3));
    },
    !0,
  ));
const INTRO = [
  ["⛏️", "Welcome to Clickscape", "Train 20+ skills by tapping. Every tap mines, chops, fishes or smiths. Levels unlock better resources."],
  ["👷", "Hire workers", "Workers keep a station going for you, even while you're away. Sell what they make and reinvest."],
  ["⚔️", "Fight and collect", "Battle monsters across regions, beat bosses for rare drops, and fill your collection."],
  ["🌀", "Ascend for power", "When your total level is high enough, ascend: start over much stronger, again and again."],
];
function introModal(t = 0) {
  const [e, a, o] = INTRO[t];
  openModal(
    `<div class="item-modal intro"><div class="intro-ic">${e}</div><h2>${a}</h2><p>${o}</p><div class="intro-dots">${INTRO.map((e, a) => `<i class="${a === t ? "on" : ""}"></i>`).join("")}</div>\n    <div class="row-btns">${t < INTRO.length - 1 ? `<button class="btn" data-act="intro-skip">Skip</button><button class="btn big" data-act="intro-next" data-i="${t + 1}">Next</button>` : '<button class="btn big" data-act="intro-go">Let\'s mine!</button>'}</div></div>`,
  );
}
function coach() {
  const t = S.lifetime.coach;
  if ((document.querySelectorAll(".coach").forEach((t) => t.classList.remove("coach")), t)) {
    if ("tap" === t && "skill" === UI.view) {
      const t = $(".stage");
      (t && t.classList.add("coach"),
        (S.lifetime.taps || 0) >= (S.lifetime.coachTap0 || 0) + 8 &&
          ((S.lifetime.coach = "hire"), toast("Nice! Now hire a worker to mine for you.", "rare", 4e3)));
    }
    if ("hire" === t && "skill" === UI.view) {
      const t = $('[data-act="hire"][data-k="1"]');
      (t && t.classList.add("coach"),
        Object.values(S.workers).some((t) => t > 0) &&
          ((S.lifetime.coach = "combat"), toast("Workers keep going while you're away. Try a fight next: tap ⚔️ Combat.", "rare", 5e3)));
    }
    if ("combat" === t) {
      const t = $('#nav [data-nav="combat"]');
      (t && t.classList.add("coach"),
        ("combat" === UI.view || (S.lifetime.kills || 0) > 0) &&
          ((S.lifetime.coach = null),
          toast('You\'re all set! Follow "Getting started" and the Journey on the Skills page for more.', "pet", 6e3)));
    }
  }
}
function boot56() {
  boot55();
  const t = (S.lifetime.peakLv ||= {});
  for (const e of SKILL_ORDER) ((LV[e] || 0) > (t[e] || 0) && (t[e] = LV[e]), syncMastery(e));
  (recalc(),
    !S.lifetime.introDone && !lifeAsc() && !tcount() && totalLevel() < 60 && (S.lifetime.taps || 0) < 30
      ? setTimeout(() => introModal(0), 600)
      : (S.lifetime.introDone = !0),
    (UI.force = !0),
    render());
}
(setInterval(() => {
  try {
    coach();
  } catch (t) {}
}, 700),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act;
      ("intro-next" === a && (t.stopImmediatePropagation(), introModal(+e.dataset.i)),
        ("intro-skip" !== a && "intro-go" !== a) ||
          (t.stopImmediatePropagation(),
          (S.lifetime.introDone = !0),
          closeModal(),
          "intro-go" === a &&
            ((S.lifetime.coach = "tap"),
            (S.lifetime.coachTap0 = S.lifetime.taps || 0),
            (UI.skill = "mining"),
            go("skill", { skill: "mining" }))));
    },
    !0,
  ));
//# sourceURL=ext56.js
