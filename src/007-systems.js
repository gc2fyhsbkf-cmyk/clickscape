"use strict";
const SFX = (() => {
    let e = null;
    const t = {};
    function ac() {
      if (!e)
        try {
          e = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
          return null;
        }
      return ("suspended" === e.state && e.resume().catch(() => {}), e);
    }
    const vol = () => S?.settings?.volume ?? 0.6;
    function tone(e, t, n = "square", a = 0.08, o = 0, s = 0) {
      const r = ac();
      if (!r) return;
      const i = r.currentTime + s,
        l = r.createOscillator(),
        c = r.createGain();
      ((l.type = n),
        l.frequency.setValueAtTime(e, i),
        o && l.frequency.exponentialRampToValueAtTime(Math.max(30, e * o), i + t),
        c.gain.setValueAtTime(Math.max(1e-4, a * vol()), i),
        c.gain.exponentialRampToValueAtTime(1e-4, i + t),
        l.connect(c).connect(r.destination),
        l.start(i),
        l.stop(i + t + 0.03));
    }
    function noise(e, t = 0.08, n = 2e3, a = 0) {
      const o = ac();
      if (!o) return;
      const s = o.currentTime + a,
        r = Math.floor(o.sampleRate * e),
        i = o.createBuffer(1, r, o.sampleRate),
        l = i.getChannelData(0);
      for (let e = 0; e < r; e++) l[e] = (2 * Math.random() - 1) * (1 - e / r);
      const c = o.createBufferSource(),
        u = o.createBiquadFilter(),
        d = o.createGain();
      ((c.buffer = i),
        (u.type = "bandpass"),
        (u.frequency.value = n),
        (u.Q.value = 1.2),
        (d.gain.value = t * vol()),
        c.connect(u).connect(d).connect(o.destination),
        c.start(s));
    }
    const arp = (e, t = 0.1, n = "triangle", a = 0.07) => e.forEach((e, o) => tone(e, 1.6 * t, n, a, 0, o * t)),
      n = {
        mine: () => {
          (tone(1500, 0.07, "triangle", 0.1, 0.7), noise(0.04, 0.05, 4e3));
        },
        chop: () => {
          (tone(170, 0.08, "square", 0.07, 0.5), noise(0.06, 0.07, 700));
        },
        fish: () => tone(420, 0.12, "sine", 0.1, 2.2),
        dig: () => noise(0.09, 0.08, 500),
        smith: () => {
          (tone(980, 0.18, "triangle", 0.08), tone(1470, 0.12, "triangle", 0.04));
        },
        fire: () => noise(0.14, 0.05, 900),
        cook: () => noise(0.12, 0.04, 3200),
        craft: () => tone(880, 0.05, "triangle", 0.06, 1.2),
        pray: () => tone(660, 0.25, "sine", 0.05, 1.5),
        thieve: () => tone(1250, 0.05, "sine", 0.05, 1.6),
        rooftop: () => tone(600, 0.05, "triangle", 0.06, 1.4),
        drink: () => {
          (tone(300, 0.08, "sine", 0.08, 2), tone(500, 0.08, "sine", 0.06, 2, 0.08));
        },
        hit: () => tone(150, 0.08, "square", 0.09, 0.5),
        miss: () => tone(320, 0.05, "sine", 0.04),
        hurt: () => tone(110, 0.12, "sawtooth", 0.06, 0.6),
        eat: () => {
          (tone(420, 0.05, "triangle", 0.07), tone(380, 0.05, "triangle", 0.07, 0, 0.07));
        },
        coin: () => {
          (tone(1600, 0.05, "square", 0.04), tone(2150, 0.08, "square", 0.04, 0, 0.05));
        },
        level: () => arp([523, 659, 784, 1047, 1319], 0.09, "square", 0.05),
        rare: () => arp([1319, 1568, 2093], 0.07, "sine", 0.08),
        pet: () => arp([784, 988, 1175, 1568, 1976], 0.08, "triangle", 0.08),
        ach: () => arp([659, 784, 1047, 1319], 0.08, "square", 0.05),
        clue: () => arp([523, 784, 1047], 0.1, "triangle", 0.07),
        star: () => arp([1568, 2093, 2637, 3136], 0.06, "sine", 0.06),
        error: () => tone(190, 0.14, "square", 0.04, 0.8),
        click: () => tone(1e3, 0.02, "square", 0.02),
        perfect: () => arp([880, 1320, 1760], 0.05, "square", 0.05),
        slip: () => tone(420, 0.25, "sawtooth", 0.05, 0.4),
        death: () => arp([392, 330, 262, 196], 0.18, "triangle", 0.07),
        spec: () => {
          (noise(0.15, 0.06, 1500), tone(220, 0.2, "sawtooth", 0.07, 2.5));
        },
      };
    return {
      play: function (e) {
        if (OFF || !S?.settings?.sound) return;
        const a = performance.now();
        if (!(a - (t[e] || 0) < 70)) {
          t[e] = a;
          try {
            n[e]?.();
          } catch (e) {}
        }
      },
      unlock: ac,
    };
  })(),
  STATION_SFX = {
    mine: "mine",
    forest: "chop",
    fish: "fish",
    dig: "dig",
    thieve: "thieve",
    rooftop_course: "rooftop",
    furnace: "fire",
    anvil: "smith",
    craft: "craft",
    fletch: "craft",
    herb: "drink",
    range: "cook",
    fire: "fire",
    altar: "pray",
  };
document.addEventListener(
  "pointerdown",
  () => {
    S?.settings?.sound && SFX.unlock();
  },
  { once: !0, capture: !0 },
);
const MSGS = [];
let feedTimer = null;
function toast(e, t = "", n = 3200) {
  if (OFF) return;
  const a = MSGS[0];
  (a && a.html === e && Date.now() - a.t < 5e3
    ? (a.n++, (a.t = Date.now()))
    : (MSGS.unshift({ html: e, cls: t, t: Date.now(), n: 1, ms: n }), MSGS.length > 200 && MSGS.pop()),
    "warn" === t && SFX.play("error"),
    renderFeed());
}
let feedSeq = 0;
function renderFeed() {
  const e = $("#feed");
  if (!e) return;
  const t = Date.now(),
    n = MSGS.filter((e) => t - e.t < e.ms).slice(0, 2);
  for (const e of n) e.k ||= ++feedSeq;
  const a = new Set(n.map((e) => String(e.k)));
  ([...e.children].forEach((e) => {
    a.has(e.dataset.k) || e.remove();
  }),
    n.forEach((t, n) => {
      let a = e.querySelector(`[data-k="${t.k}"]`);
      const o = t.n > 1 ? ` <b class="cnt">×${t.n}</b>` : "";
      (a
        ? a.dataset.n != t.n && ((a.innerHTML = t.html + o), (a.dataset.n = t.n))
        : ((a = document.createElement("div")),
          (a.dataset.k = t.k),
          (a.className = `feed-line ${t.cls}`),
          (a.innerHTML = t.html + o),
          (a.dataset.n = t.n)),
        e.children[n] !== a && e.insertBefore(a, e.children[n] || null));
    }),
    e.classList.toggle("empty", !n.length),
    clearTimeout(feedTimer),
    n.length && (feedTimer = setTimeout(renderFeed, 500)));
}
function openMsgLog(e = "all") {
  const t = {
      all: () => !0,
      loot: (e) => ["rare", "pet"].includes(e.cls),
      levels: (e) => "lvlup" === e.cls,
      warn: (e) => "warn" === e.cls,
    },
    n = MSGS.filter(t[e] || t.all).slice(0, 120);
  openModal(
    `<h2>💬 Game messages</h2>\n    <div class="chips">${[
      ["all", "All"],
      ["loot", "Loot & pets"],
      ["levels", "Levels"],
      ["warn", "Warnings"],
    ]
      .map(([t, n]) => `<button class="chip ${t === e ? "on" : ""}" data-act="msglog" data-id="${t}">${n}</button>`)
      .join(
        "",
      )}</div>\n    <div class="chatbox">${n.map((e) => `<div class="chat ${e.cls}"><small>${new Date(e.t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small> ${e.html}${e.n > 1 ? ` <b class="cnt">×${e.n}</b>` : ""}</div>`).join("") || '<p class="muted">Nothing yet.</p>'}</div>`,
  );
}
function track(e, t, n = 1) {
  const a = S.ch;
  if (a && a.daily)
    for (const o of [...a.daily, ...(a.weekly || [])])
      o.done ||
        o.type !== e ||
        ("*" !== o.key && o.key !== t) ||
        ((o.prog = Math.min(o.n, o.prog + n)),
        o.prog >= o.n &&
          ((o.done = !0),
          OFF || (toast(`📅 Challenge complete: <b>${o.text}</b>. Claim it in More → Challenges.`, "rare", 5e3), SFX.play("ach"))));
  clueStepTrack(e, t, n);
}
const CH_TPL = [
  { type: "yield", key: "mine", sk: "mining", t: "Mine {n} ores", b: 60 },
  { type: "yield", key: "forest", sk: "woodcutting", t: "Chop {n} logs", b: 60 },
  { type: "yield", key: "fish", sk: "fishing", t: "Catch {n} fish", b: 50 },
  { type: "yield", key: "range", sk: "cooking", t: "Cook {n} food", b: 50 },
  { type: "yield", key: "fire", sk: "darkmagic", t: "Burn {n} logs", b: 50 },
  { type: "yield", key: "furnace", sk: "smithing", t: "Smelt {n} bars", b: 40 },
  { type: "yield", key: "anvil", sk: "smithing", t: "Smith {n} items", b: 25 },
  { type: "yield", key: "craft", sk: "crafting", t: "Craft {n} items", b: 25 },
  { type: "yield", key: "fletch", sk: "fletching", t: "Fletch {n} items", b: 60 },
  { type: "yield", key: "herb", sk: "brewing", t: "Mix {n} potions", b: 15 },
  { type: "yield", key: "thieve", sk: "thieving", t: "Attempt {n} thefts", b: 60 },
  { type: "yield", key: "rooftop_course", sk: "rooftop", t: "Run {n} rooftop laps", b: 12 },
  { type: "yield", key: "altar", sk: "prayer", t: "Offer {n} bones", b: 40 },
  { type: "yield", key: "dig", sk: "archaeology", t: "Excavate {n} times", b: 40 },
  { type: "kill", key: "*", sk: "attack", t: "Kill {n} monsters", b: 40 },
  { type: "task", key: "*", sk: "bosshunter", t: "Kill {n} Slayer task monsters", b: 25, need: () => LV.bosshunter >= 5 },
  { type: "boss", key: "*", sk: null, t: "Defeat {n} bosses", b: 2, fixed: !0, need: () => combatLevel() >= 80 },
  { type: "clue", key: "*", sk: null, t: "Complete {n} clue scroll", b: 1, fixed: !0 },
  { type: "pot", key: "*", sk: "brewing", t: "Drink {n} potions", b: 4, fixed: !0, need: () => LV.brewing >= 3 },
  { type: "coins", key: "*", sk: null, t: "Earn {n} coins", b: 0 },
];
function seeded(e) {
  let t = 1779033703 ^ e.length;
  for (let n = 0; n < e.length; n++) ((t = Math.imul(t ^ e.charCodeAt(n), 3432918353)), (t = (t << 13) | (t >>> 19)));
  return () => (
    (t = Math.imul(t ^ (t >>> 16), 2246822507)),
    (t = Math.imul(t ^ (t >>> 13), 3266489909)),
    ((t ^= t >>> 16) >>> 0) / 4294967296
  );
}
function dayKey(e = new Date()) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0");
}
function weekKey(e = new Date()) {
  const t = new Date(e);
  return (t.setHours(0, 0, 0, 0), t.setDate(t.getDate() - ((t.getDay() + 6) % 7)), "W" + dayKey(t));
}
function makeChallenges(e, t, n) {
  const a = seeded(e),
    o = CH_TPL.filter((e) => !e.need || e.need()),
    s = [];
  for (; s.length < t && o.length;) {
    const e = o.splice(Math.floor(a() * o.length), 1)[0];
    let t;
    ((t =
      "coins" === e.type
        ? 100 * Math.round(((5e3 + 400 * totalLevel()) * n) / 100)
        : e.fixed
          ? e.b * (n > 1 ? 4 : 1)
          : Math.round(e.b * (1 + (e.sk ? LV[e.sk] : 20) / 25) * n)),
      s.push({
        type: e.type,
        key: e.key,
        n: t,
        prog: 0,
        done: !1,
        claimed: !1,
        text: e.t.replace("{n}", fmt(t)) + ("clue" === e.type && t > 1 ? "s" : ""),
      }));
  }
  return s;
}
function ensureChallenges() {
  const e = (S.ch ||= {}),
    t = dayKey(),
    n = weekKey();
  (e.day !== t && ((e.day = t), (e.daily = makeChallenges(t, 3, 1))),
    e.week !== n && ((e.week = n), (e.weekly = makeChallenges(n + "wk", 3, 7))));
}
function claimChallenge(e, t) {
  const n = S.ch[e]?.[t];
  if (!n || !n.done || n.claimed) return;
  n.claimed = !0;
  const a = "weekly" === e,
    o = Math.round((a ? 100 : 12) * Math.max(50, totalLevel()));
  gainCoins(o);
  const s = ["🪙" + fmt(o)];
  ((a
    ? [
        ["xp_lamp", 1],
        ["mystery_box", 2],
        ["clue_hard", 1],
      ]
    : [
        [
          pickWeighted([
            ["casket", 30],
            ["clue_easy", 25],
            ["clue_medium", 15],
            ["mystery_box", 15],
            ["xp_lamp", 15],
          ]),
          1,
        ],
      ]
  ).forEach(([e, t]) => {
    (add(e, t), s.push(`${t} × ${ITEMS[e].name}`));
  }),
    (S.lifetime.dailies = (S.lifetime.dailies || 0) + 1),
    toast(`📅 Reward claimed: ${s.join(", ")}`, "rare", 5e3),
    SFX.play("coin"));
}
function achContext() {
  const e = new Set([...Object.keys(S.bank), ...Object.values(S.equip).filter(Boolean)]);
  return {
    S: S,
    LV: LV,
    total: totalLevel(),
    clogPct: clogStats().pct,
    owns: (t) => [...e].some((e) => ITEMS[e] && t(ITEMS[e])),
    fullBarrows: !!M.set && BARROWS.some((e) => e.id === M.set),
  };
}
function achPoints() {
  return ACHIEVEMENTS.reduce((e, t) => e + (S.ach[t.id] ? t.ap : 0), 0);
}
function checkAchievements() {
  const e = achContext(),
    t = [];
  for (const n of ACHIEVEMENTS)
    if (!S.ach[n.id])
      try {
        n.test(e) && ((S.ach[n.id] = Date.now()), t.push(n));
      } catch (e) {}
  t.length &&
    (recalc(),
    OFF ||
      (t.length > 3
        ? toast(`🏆 <b>${t.length} achievements</b> unlocked! (${achPoints()} points)`, "pet", 5e3)
        : t.forEach((e) => toast(`🏆 Achievement unlocked: <b>${e.name}</b> — ${e.desc} (+${e.ap} pt)`, "pet", 5e3)),
      SFX.play("ach")));
}
const CLOG = [];
!(function () {
  const uniq = (e) => [...new Set(e)],
    rareOf = (e) => e.drops.filter((e) => e[1] <= 0.02 || e[0].startsWith("pet:")).map((e) => e[0]);
  (MONSTERS.filter((e) => e.boss).forEach((e) =>
    CLOG.push({ id: "m_" + e.id, name: e.name, icon: e.icon, cat: "gwd" === e.area ? "God Wars" : "Bosses", items: uniq(rareOf(e)) }),
  ),
    CLOG.push({
      id: "bosshunter",
      name: "Slayer monsters",
      icon: "💀",
      cat: "Slayer",
      items: uniq(MONSTERS.filter((e) => "bosshunter" === e.area).flatMap(rareOf)),
    }),
    CLOG.push({
      id: "world",
      name: "World monsters",
      icon: "🌄",
      cat: "Other",
      items: uniq(MONSTERS.filter((e) => "overworld" === e.area && !e.boss).flatMap(rareOf)),
    }),
    CLOG.push({ id: "crypt", name: "Barrows chests", icon: "⚱️", cat: "Minigames", items: BARROWS_PIECES }),
    Object.keys(CLUE_UNIQUES).forEach((e) =>
      CLOG.push({ id: "clue_" + e, name: CLUE_TIERS[e].name + " clues", icon: "📜", cat: "Clues", items: CLUE_UNIQUES[e] }),
    ),
    CLOG.push({
      id: "skillpets",
      name: "Skilling pets",
      icon: "🐾",
      cat: "Other",
      items: Object.keys(PETS)
        .filter((e) => "combat" !== PETS[e].st)
        .map((e) => "pet:" + e),
    }),
    CLOG.push({ id: "rogue", name: "Rogues' outfit", icon: "🦹", cat: "Other", items: ROGUE.map((e) => e[0]) }),
    CLOG.push({ id: "artifacts", name: "Artifacts", icon: "🏺", cat: "Other", items: DIGSITES.flatMap((e) => e.arts.map((e) => e[0])) }),
    CLOG.push({
      id: "skilling",
      name: "Skilling finds",
      icon: "💎",
      cat: "Other",
      items: ["sapphire", "emerald", "ruby", "diamond", "bloodstone", "bird_nest", "casket", "mark_of_grace", "oldstardust", "shadowgem"],
    }),
    CLOG.forEach((e) => (e.items = e.items.filter((e) => (e.startsWith("pet:") ? PETS[e.slice(4)] : ITEMS[e])))));
})();
const CLOG_ITEMS = new Set(CLOG.flatMap((e) => e.items));
function logItem(e, t = 1) {
  if (!CLOG_ITEMS.has(e)) return;
  const n = !S.clog[e];
  if (((S.clog[e] = (S.clog[e] || 0) + t), n)) {
    const t = e.startsWith("pet:") ? PETS[e.slice(4)].name : ITEMS[e].name;
    OFF
      ? OFFLOG.push(`📒 New collection log item: <b>${t}</b>`)
      : toast(`📒 New item added to your collection log: <b>${t}</b>`, "rare", 5e3);
    const n = M.clogPages;
    (recalc(),
      M.clogPages > n && !OFF && (toast("📕 Collection log page complete! Permanent +1% XP and +1% damage.", "pet", 6e3), SFX.play("ach")));
  }
}
function clogStats() {
  let e = 0,
    t = 0,
    n = 0;
  for (const a of CLOG) {
    const o = a.items.filter((e) => S.clog[e]).length;
    ((e += o), (t += a.items.length), o === a.items.length && a.items.length && n++);
  }
  return { got: e, tot: t, pages: n, pct: t ? Math.floor((e / t) * 1e3) / 10 : 0 };
}
const CLUE_KILL_RANGE = { easy: [1, 30], medium: [10, 90], hard: [50, 200], elite: [100, 450] };
function readClue(e) {
  if (S.clues.active) return toast("You already have a clue scroll in progress. Finish it first (More → Clue scroll).", "warn");
  if (!remove("clue_" + e, 1)) return;
  const t = CLUE_TIERS[e],
    n = [];
  for (let a = 0; a < t.steps; a++) n.push(makeClueStep(e, a));
  ((S.clues.active = { tier: e, steps: n, idx: 0 }), SFX.play("clue"), go("clue"));
}
function makeClueStep(e, t) {
  const n = rnd(),
    a = CLUE_TIERS[e];
  if (n < 0.4 || 0 === t) {
    const [e, t] = RIDDLES[randInt(0, RIDDLES.length - 1)],
      n = t.map((e, t) => [e, t]).sort(() => rnd() - 0.5);
    return { type: "riddle", q: e, opts: n.map((e) => e[0]), ans: n.findIndex((e) => 0 === e[1]) };
  }
  if (n < 0.7) {
    const [t, n] = CLUE_KILL_RANGE[e],
      a = MONSTERS.filter(
        (e) =>
          !e.boss && !e.crypt && e.lvl >= t && e.lvl <= n && (e.sl || 1) <= LV.bosshunter && ["overworld", "bosshunter"].includes(e.area),
      );
    if (a.length) {
      return { type: "kill", mon: a[randInt(0, a.length - 1)].id, n: "elite" === e ? 3 : 1, prog: 0 };
    }
  }
  const o = Object.values(ACTIONS).filter(
      (e) =>
        !e.star &&
        !e.inp &&
        !e.retired &&
        !e._thOld &&
        !e._lock &&
        !((e._s || 0) > 0) &&
        ("thieve" !== e.st || /^th_/.test(e.id)) &&
        LV[STATIONS[e.st].skill] >= e.lvl &&
        ["mine", "forest", "fish", "thieve"].includes(e.st),
    ),
    s = o[randInt(0, o.length - 1)],
    r = "rooftop_course" === s.st ? Math.max(1, Math.round(a.n / 5)) : a.n;
  return { type: "skill", act: s.id, n: r, prog: 0 };
}
function clueStepText(e) {
  if ("riddle" === e.type) return `“${e.q}”`;
  if ("kill" === e.type) return `Defeat ${e.n > 1 ? e.n + " × " : "a "}${MONSTER_BY_ID[e.mon].name}. (${e.prog}/${e.n})`;
  const t = ACTIONS[e.act];
  return `${STATIONS[t.st].verb} at <b>${t.name}</b> ${fmt(e.n)} time${e.n > 1 ? "s" : ""}. (${fmt(e.prog)}/${fmt(e.n)})`;
}
function clueAdvance() {
  const e = S.clues.active;
  if ((e.idx++, e.idx < e.steps.length))
    return (
      OFF || (toast(`📜 You find another clue! Step ${e.idx + 1} of ${e.steps.length}.`, "rare"), SFX.play("clue")),
      void (UI.force = !0)
    );
  finishClue(e.tier);
}
function clueStepKill(e) {
  const t = S.clues?.active;
  if (!t) return;
  const n = t.steps[t.idx];
  "kill" === n.type && n.mon === e.id && (n.prog++, n.prog >= n.n && clueAdvance());
}
function clueStepTrack(e, t, n) {
  const a = S.clues?.active;
  if (!a || "act" !== e) return;
  const o = a.steps[a.idx];
  "skill" === o.type && o.act === t && ((o.prog += n), o.prog >= o.n && clueAdvance());
}
function answerRiddle(e) {
  const t = S.clues.active;
  if (!t) return;
  const n = t.steps[t.idx];
  "riddle" === n.type && (e === n.ans ? clueAdvance() : toast("Nothing interesting happens. Try another answer.", "warn"));
}
function finishClue(e) {
  const t = CLUE_TIERS[e];
  ((S.clues.active = null), (S.clues.done[e] = (S.clues.done[e] || 0) + 1));
  const n = {};
  let a = 0;
  const o = randInt(t.rolls[0], t.rolls[1]);
  for (let s = 0; s < o; s++)
    if (rnd() < t.rare * M.luck) {
      const t = CLUE_UNIQUES[e][randInt(0, CLUE_UNIQUES[e].length - 1)];
      n[t] = (n[t] || 0) + 1;
    } else {
      const [t, o, s] = CLUE_COMMON[e][randInt(0, CLUE_COMMON[e].length - 1)];
      "coins" === t ? (a += randInt(o, s)) : (n[t] = (n[t] || 0) + randInt(o, s));
    }
  a && gainCoins(a);
  for (const e in n) (add(e, n[e]), logItem(e, n[e]));
  track("clue", e, 1);
  const s = `${a ? `<div class="mini">🪙<span>${fmt(a)}</span></div>` : ""}${Object.entries(n)
    .map(([t, n]) => `<div class="mini ${CLUE_UNIQUES[e].includes(t) ? "uniq" : ""}">${itemIcon(t)}<span>${fmt(n)}</span></div>`)
    .join("")}`;
  OFF
    ? OFFLOG.push(`📜 Completed a ${e} clue scroll!`)
    : (SFX.play(Object.keys(n).some((t) => CLUE_UNIQUES[e].includes(t)) ? "rare" : "clue"),
      openModal(
        `<div class="item-modal"><h2>📜 ${t.name} treasure trail complete!</h2><p class="muted">You have completed ${S.clues.done[e]} ${e} clue${S.clues.done[e] > 1 ? "s" : ""}.</p>\n    <div class="mini-grid casket">${s}</div><button class="btn big" data-act="close">Close</button></div>`,
      ),
      (UI.force = !0));
}
function clueTierFor(e) {
  return e < 25 ? "easy" : e < 70 ? "medium" : e < 150 ? "hard" : "elite";
}
function monsterExtras(e) {
  const t = [],
    n = (e.boss ? 1 / 85 : 1 / 180) * M.luck;
  if (rnd() < n) {
    const n = e.boss ? "elite" : clueTierFor(e.lvl);
    (add("clue_" + n, 1),
      t.push(`Clue scroll (${n})`),
      OFF || (toast(`📜 ${e.name} dropped a <b>${n}</b> clue scroll!`, "rare"), SFX.play("clue")));
  }
  const a = activeSeason();
  return (a && rnd() < 1 / 30 && (add(a.token, 1), t.push(ITEMS[a.token].name)), t);
}
function barrowsKill(e) {
  const t = S.crypt;
  if ((t.killed.includes(e.crypt) || t.killed.push(e.crypt), t.killed.length >= BARROWS.length)) {
    ((t.killed = []), (t.chests = (t.chests || 0) + 1), track("crypt", "*", 1));
    const e = [],
      n = randInt(2e3, 9e3);
    (gainCoins(n), e.push("🪙" + fmt(n)));
    const a = pickWeighted([
        ["bluesteel_bolts", 50],
        ["ancientmetal_bolts", 30],
        ["volcanic_bolts", 20],
      ]),
      o = randInt(20, 80);
    if ((add(a, o), e.push(`${o} × ${ITEMS[a].name}`), rnd() < (1 / 12) * M.luck)) {
      const t = BARROWS_PIECES[randInt(0, BARROWS_PIECES.length - 1)];
      (rareGet(t, 1, "drop"), logItem(t, 1), e.push(ITEMS[t].name));
    }
    rnd() < 1 / 30 && (add("clue_hard", 1), e.push("Clue scroll (hard)"));
    const s = `⚱️ Barrows chest: ${e.join(", ")} (${t.chests} chests)`;
    OFF ? OFFLOG.push(s) : (toast(s, "rare", 6e3), SFX.play("rare"));
  }
  const n = BARROWS.find((e) => !t.killed.includes(e.id));
  ((S.combat.mon = "crypt_" + (n || BARROWS[0]).id), (UI.force = !0));
}
let LAST_FAIL = 0,
  LAST_LOOT = "";
const thieveChance = (e) => clamp(0.55 + 0.012 * (LV.thieving - e.lvl) + (M.rogue >= 5 ? 0.05 : 0), 0.5, 0.97);
function thieveYield(e, t, n, a) {
  const o = t.thieve,
    s = n;
  if (((LAST_FAIL = n - s), (LAST_LOOT = ""), track("yield", e, n), track("act", t.id, s), s <= 0)) return n;
  gainXP("thieving", t.xp * s * a * thieveChance(t));
  const r = M.rogue >= 5 ? 2 : 1 + 0.15 * M.rogue;
  if (o.coins) {
    const e = Math.round(((o.coins[0] + o.coins[1]) / 2) * s * r);
    (gainCoins(e), (LAST_LOOT = "🪙" + e));
  }
  for (const [e, t, n, a] of o.loot) {
    const o = Math.round(rollCount(s, t >= 1 ? 1 : t * M.luck) * r);
    if (o)
      if ("seedtable" === e || "gemtable" === e) {
        const t = "seedtable" === e ? SEED_TABLE : GEM_TABLE,
          n = {};
        for (let e = 0; e < Math.min(o, 200); e++) {
          const e = pickWeighted(t);
          n[e] = (n[e] || 0) + 1;
        }
        const a = o > 200 ? o / 200 : 1;
        for (const e in n) (add(e, Math.round(n[e] * a)), (LAST_LOOT = ITEMS[e].name));
      } else (add(e, o * randInt(n, a)), (LAST_LOOT = ITEMS[e].name), t <= 0.02 && logItem(e, o));
  }
  if (rollCount(s, (1 / 700) * M.luck)) {
    const e = ROGUE.map((e) => e[0]).filter((e) => !S.clog[e]),
      t = (e.length ? e : ROGUE.map((e) => e[0]))[randInt(0, (e.length || ROGUE.length) - 1)];
    (rareGet(t, 1, "skill"), logItem(t, 1));
  }
  return (
    o.clue &&
      rollCount(s, o.clue[1] * M.luck) &&
      (add("clue_" + o.clue[0], 1), OFF || toast(`📜 You find a <b>${o.clue[0]}</b> clue scroll!`, "rare")),
    rollPet(e, s),
    n
  );
}
function courseYield(e, t, n, a) {
  gainXP("rooftop", t.xp * n * a);
  const o = rollCount(n, t.rooftop_course.mark * M.luck);
  return (
    o &&
      (add("mark_of_grace", o),
      logItem("mark_of_grace", o),
      OFF || toast(`✨ You find ${o > 1 ? o + " marks" : "a mark"} of grace!`, "rare")),
    (S.lifetime.laps = (S.lifetime.laps || 0) + n),
    track("yield", e, n),
    track("act", t.id, n),
    rollPet(e, n),
    n
  );
}
const AGI = { zone: 0.5, w: 0.13, pw: 0.04 },
  agiSpeed = () => {
    const e = ACTIONS[S.target.rooftop_course];
    return 1.8 + (e?.lvl || 1) / 45;
  },
  agiPos = () => (Math.sin((performance.now() / 1e3) * agiSpeed() * Math.PI) + 1) / 2;
function agiJudge() {
  const e = Math.abs(agiPos() - AGI.zone),
    t = e <= AGI.pw ? "perfect" : e <= AGI.w ? "good" : "miss";
  AGI.zone = 0.15 + 0.7 * rnd();
  const n = $("#agi-zone");
  n && ((n.style.left = 100 * (AGI.zone - AGI.w) + "%"), (n.style.width = 200 * AGI.w + "%"));
  const a = $("#agi-perfect");
  return (a && ((a.style.left = 100 * (AGI.zone - AGI.pw) + "%"), (a.style.width = 200 * AGI.pw + "%")), t);
}
function agiAnim() {
  const e = $("#agi-cursor");
  e && ((e.style.left = 100 * agiPos() + "%"), requestAnimationFrame(agiAnim));
}
const starActive = () => S.star && now() < S.star.until && S.star.tier > 0,
  starDust = (e) => 50 + 25 * e;
function syncStarAction() {
  const e = ACTIONS.m_star,
    t = S.star?.tier || 1;
  ((e.lvl = 10 * t), (e.xp = 14 * t + 16), (e.hp = 4 + 2 * t), (e.name = `Crashed star (tier ${t})`));
}
function starTick() {
  if (
    (S.star &&
      (now() >= S.star.until || S.star.tier <= 0) &&
      ((S.star = null),
      "m_star" === S.target.mine && (S.target.mine = S.prevMine || "m_copper_ore"),
      OFF || toast("🌠 The shooting star has crumbled to dust.")),
    !S.star && now() >= (S.nextStar || 0))
  ) {
    const e = randInt(1, 9);
    ((S.star = { tier: e, dust: starDust(e), until: now() + 6e4 * randInt(40, 75) }),
      (S.nextStar = S.star.until + 6e4 * randInt(45, 150) * (M.eventFreq || 1)),
      syncStarAction(),
      OFF || (toast(`🌠 A tier ${e} shooting star has crashed near the mine! Mining ${10 * e} needed.`, "pet", 6e3), SFX.play("star")),
      (UI.force = !0));
  }
}
function starYield(e, t, n, a) {
  if (!starActive()) return 0;
  const o = Math.min(n, S.star.dust);
  return (
    add("oldstardust", o),
    logItem("oldstardust", o),
    gainXP("mining", t.xp * o * a),
    (S.lifetime.oldstardust = (S.lifetime.oldstardust || 0) + o),
    (S.star.dust -= o),
    track("yield", "mine", o),
    S.star.dust <= 0 &&
      (S.star.tier--,
      S.star.tier <= 0
        ? ((S.star = null), (S.target.mine = S.prevMine || "m_copper_ore"), OFF || toast("🌠 You mined the last of the star!"))
        : ((S.star.dust = starDust(S.star.tier)), syncStarAction(), OFF || toast(`🌠 The star shrinks to tier ${S.star.tier}.`)),
      (UI.force = !0)),
    o
  );
}
function activeSeason(e = new Date(now())) {
  const t = 100 * (e.getMonth() + 1) + e.getDate();
  return (
    SEASONS.find((e) => {
      const n = 100 * e.from[0] + e.from[1],
        a = 100 * e.to[0] + e.to[1];
      return n <= a ? t >= n && t <= a : t >= n || t <= a;
    }) || null
  );
}
const GE_ITEMS = Object.values(ITEMS)
    .filter((e) => !e.hidden && !e.untradeable && e.value >= 1)
    .map((e) => e.id),
  GE_SET = new Set(GE_ITEMS),
  GE_STEP = 6e5,
  geF = (e) => S.ge.f[e] ?? 1;
function geBuyPrice(e) {
  return Math.max(1, Math.ceil(ITEMS[e].value * geF(e) * 1.02));
}
function geSellPrice(e) {
  return Math.max(1, Math.floor(sellPrice(e) * geF(e) * 0.98));
}
function geStep() {
  const e = S.ge;
  for (const t of GE_ITEMS) {
    let n = e.f[t] ?? 1;
    const a = 0.12 * (rnd() + rnd() + rnd() - 1.5);
    ((n = clamp(n * Math.exp(a) + 0.08 * (1 - n), 0.45, 2.2)), (e.f[t] = Math.round(1e3 * n) / 1e3));
  }
  if (rnd() < 0.35) {
    const t = GE_ITEMS[randInt(0, GE_ITEMS.length - 1)],
      n = rnd() < 0.5;
    ((e.f[t] = clamp(e.f[t] * (n ? 1.6 : 0.6), 0.45, 2.2)),
      e.news.unshift(`${n ? "📈" : "📉"} ${ITEMS[t].name} ${n ? "soars" : "crashes"} to ${Math.round(100 * e.f[t])}% of value`),
      (e.news.length = Math.min(e.news.length, 8)));
  }
  const t = new Set([...Object.keys(S.bank), ...(e.watch || [])]);
  for (const n of t)
    if (GE_SET.has(n)) {
      const t = (e.hist[n] ||= []);
      (t.push(e.f[n] ?? 1), t.length > 24 && t.shift());
    }
}
function geTick() {
  const e = S.ge;
  e.t || (e.t = now());
  let t = 0;
  for (; now() - e.t >= 6e5 && t < 24;) (geStep(), (e.t += 6e5), t++);
  now() - e.t >= 6e5 && (e.t = now());
}
function geSell(e, t) {
  if (S.locked[e]) return toast(`${ITEMS[e].name} is locked. Unlock it first.`, "warn");
  if ((t = Math.min(t, have(e))) <= 0 || !GE_SET.has(e)) return;
  const n = geSellPrice(e),
    a = sellPrice(e),
    o = saleTake(e, t, n);
  (remove(e, t),
    gainCoins(o),
    n > a && (S.lifetime.geProfit = (S.lifetime.geProfit || 0) + (n - a) * t),
    toast(`📈 Sold ${fmt(t)} × ${ITEMS[e].name} on the GE for 🪙${fmt(o)}`),
    SFX.play("coin"));
}
function geBuy(e, t) {
  if (!GE_SET.has(e)) return;
  const n = geBuyPrice(e) * t;
  if (S.coins < n) return toast("You don't have enough coins.", "warn");
  ((S.coins -= n), add(e, t), toast(`📈 Bought ${fmt(t)} × ${ITEMS[e].name} for 🪙${fmt(n)}`), SFX.play("coin"));
}
function saveLoadout(e, t) {
  const n = S.combat;
  ((S.loadouts[e] = {
    name: t || `Loadout ${e + 1}`,
    equip: Object.fromEntries(GEAR_SLOTS.map((e) => [e, S.equip[e]])),
    style: n.style,
    food: n.food,
    pots: [...(n.pots || [])],
    ammo: n.ammo,
  }),
    toast(`💾 Saved ${S.loadouts[e].name}.`));
}
function equipLoadout(e) {
  const t = S.loadouts[e];
  if (!t) return;
  const n = [];
  for (const e of GEAR_SLOTS) S.equip[e] && S.equip[e] !== t.equip[e] && (add(S.equip[e], 1), (S.equip[e] = null));
  for (const e of GEAR_SLOTS) {
    const a = t.equip[e];
    if (!a || S.equip[e] === a) continue;
    const o = ITEMS[a];
    have(a) ? (reqOk(o.req) ? (remove(a, 1), (S.equip[e] = a)) : n.push(o.name + " (level)")) : n.push(o.name);
  }
  (Object.assign(S.combat, { style: t.style, food: t.food, pots: [...(t.pots || [])], ammo: t.ammo }),
    recalc(),
    toast(`🎒 Equipped ${t.name}.${n.length ? " Missing: " + n.join(", ") : ""}`, n.length ? "warn" : ""));
}
const lookOf = (e) => S.cosmetic[e] || S.equip[e];
function useLamp(e) {
  if (!remove("xp_lamp", 1)) return;
  const t = LV[e],
    n = Math.max(500, 12 * t * t + 200),
    a = gainXP(e, n);
  (toast(`🪔 You rub the lamp: <b>${fmt(a)} ${SKILLS[e].name} XP</b>!`, "rare"), SFX.play("rare"));
}
const SOURCES = {};
!(function () {
  const addS = (e, t) => {
    ITEMS[e] && ((SOURCES[e] ||= []), SOURCES[e].includes(t) || SOURCES[e].push(t));
  };
  (MONSTERS.forEach((e) =>
    e.drops.forEach(([t, n]) => {
      t.startsWith("pet:") || addS(t, `Drop: ${e.name} (${((e) => (e >= 1 ? "always" : `1/${Math.round(1 / e)}`))(n)})`);
    }),
  ),
    Object.values(ACTIONS).forEach((e) => {
      const t = STATIONS[e.st].skill;
      Object.keys(e.out).forEach((n) => addS(n, `${STATIONS[e.st].verb}: ${e.name} (${SKILLS[t].name} ${e.lvl})`));
    }),
    Object.entries(SHOP).forEach(([e, t]) => t.forEach(({ id: t, price: n }) => addS(t, `Shop (${e}): 🪙${fmt(n)}`))),
    SLAYER_GEAR_SHOP.forEach(([e, t]) => addS(e, `Slayer shop: 🪙${fmt(t)}`)),
    SLAYER_SHOP.filter((e) => e.item).forEach((e) => addS(e.id, `Slayer shop: ${e.pts} points`)),
    RECIPES.forEach((e) =>
      addS(
        e.out,
        `Combine: ${Object.keys(e.inp)
          .map((e) => ITEMS[e].name)
          .join(" + ")}`,
      ),
    ),
    THIEVING.forEach((e) => e.loot.forEach(([t]) => addS(t, `Thieving: ${e.name} (${e.lvl})`))),
    SEED_TABLE.forEach(([e]) => addS(e, "Thieving: master farmer")),
    ROGUE.forEach(([e]) => addS(e, "Thieving: rare find while stealing")),
    GRACEFUL.forEach(([e, , , , t]) => addS(e, `Agility: ${t} marks of grace`)),
    Object.entries(CLUE_UNIQUES).forEach(([e, t]) => t.forEach((t) => addS(t, `Clue scroll reward (${e})`))),
    BARROWS_PIECES.forEach((e) => addS(e, "Barrows chest")),
    STAR_SHOP.forEach(([e, t]) => addS(e, `Star shop: ${t} stardust`)),
    SEASONS.forEach((e) => e.shop.forEach(([t, n]) => addS(t, `${e.name} event: ${n} ${ITEMS[e.token].name.toLowerCase()}s`))),
    DIGSITES.forEach((e) => e.arts.forEach(([t]) => addS(t, `Archaeology: ${e.name} (${e.lvl})`))),
    SKILL_ORDER.forEach((e) => addS(e + "_cape", `Shop (capes): 🪙99,000 at ${SKILLS[e].name} 99`)));
})();
const itemSources = (e) => SOURCES[e] || [];
//# sourceURL=systems.js
