"use strict";
const WEEKLY = [
    {
      id: "treasure",
      icon: "🗺️",
      name: "Treasure Week",
      desc: "Treasure maps drop twice as often from monsters, and treasure skins are twice as likely in chests",
      skin: "gilded",
    },
    {
      id: "bossrush",
      icon: "👑",
      name: "Boss Rush",
      desc: "Bosses roll rare drops 1.5× as often, and can drop the Blood moon skin",
      skin: "bloodmoon",
    },
    { id: "harvest", icon: "🌾", name: "Harvest Festival", desc: "Fields and Pasture work twice as fast", skin: "autumn" },
    { id: "scholar", icon: "📚", name: "Scholar's Week", desc: "All XP ×1.5", skin: "arcane" },
    { id: "golden", icon: "🪙", name: "Golden Week", desc: "Sell prices ×1.5", skin: "midas" },
    { id: "spree", icon: "⚒️", name: "Skilling Spree", desc: "Every station works 1.5× as fast", skin: "verdant" },
    { id: "warfare", icon: "⚔️", name: "Warfare Week", desc: "Combat XP ×1.5 and damage ×1.25", skin: "warbanner" },
  ],
  EV_SKINS = {
    gilded: "Gilded",
    bloodmoon: "Blood moon",
    autumn: "Autumn",
    arcane: "Arcane",
    midas: "Midas",
    verdant: "Verdant",
    warbanner: "War banner",
  },
  WEEK_MS = 6048e5,
  WEEK0 = Date.UTC(2026, 0, 5),
  weekNo = () => Math.floor((now() - WEEK0) / WEEK_MS),
  curEvent = () => WEEKLY[((weekNo() % WEEKLY.length) + WEEKLY.length) % WEEKLY.length],
  evOn = (e) => curEvent().id === e,
  evLeft = () => WEEK0 + (weekNo() + 1) * WEEK_MS - now();
recalc4 = ((e) =>
  function () {
    if ((e(), !S?.asc)) return;
    const t = curEvent().id;
    if ("harvest" === t) for (const e of ["field", "pasture"]) (null != M.rate[e] && (M.rate[e] *= 2), null != M.tap[e] && (M.tap[e] *= 2));
    if (("scholar" === t && ((M.xp *= 1.5), (M.cxp *= 1.5)), "golden" === t && (M.sell *= 1.5), "spree" === t))
      for (const e of STATION_ORDER) ((M.rate[e] *= 1.5), (M.tap[e] *= 1.5));
    "warfare" === t && ((M.cxp *= 1.5), (M.dmg *= 1.25));
  })(recalc4);
let evSeen = null,
  evT = 0;
((tickCore = ((e) =>
  function (t) {
    if ((e(t), (evT += t), evT < 30)) return;
    evT = 0;
    const n = curEvent().id;
    evSeen !== n && (evSeen && recalc(), (evSeen = n));
  })(tickCore)),
  (killMonster = ((e) =>
    function (t) {
      const n = evOn("bossrush") && t?.boss,
        s = M.luck;
      n && (M.luck = 1.5 * s);
      try {
        e.apply(this, arguments);
      } finally {
        M.luck = s;
      }
      if (evOn("treasure"))
        for (const [e, n] of t.drops || [])
          /^clue_/.test(e) &&
            n < 1 &&
            rnd() < n * M.luck &&
            (add(e, 1), logItem(e, 1), OFF || toast(`🗺️ Treasure Week: an extra ${ITEMS[e].name}!`, "rare", 3e3));
      n && !ownsSkin("bloodmoon") && rnd() < 1 / 150 && grantSkin("bloodmoon", `from ${t.name}`);
    })(killMonster)));
const ownsSkin = (e) => (S.lifetime.skinsBought || []).includes(e);
function grantSkin(e, t) {
  const n = (S.lifetime.skinsBought ||= []);
  if (n.includes(e)) return !1;
  n.push(e);
  const s = `🎨 New station skin: <b>${EV_SKINS[e] || e}</b> ${t ? `(${t})` : ""}. Wear it from the Wardrobe.`;
  if (OFF) OFFLOG.push(s);
  else {
    toast(s, "pet", 6e3);
    try {
      SFX.play("rare");
    } catch (e) {}
  }
  return !0;
}
(item("daily_chest", "Daily chest", 1, {
  cat: "misc",
  emoji: "🎁",
  open: !0,
  untradeable: !0,
  desc: "From your daily login. Coins, a useful extra, and a small chance of a cosmetic.",
}),
  (SOURCES.daily_chest ||= []).push("Your daily login streak (one per day)"),
  (checkStreak = ((e) =>
    function () {
      const t = S?.lifetime?.streak?.day;
      (e.apply(this, arguments),
        S?.lifetime?.streak &&
          S.lifetime.streak.day !== t &&
          (add("daily_chest", 1),
          (S.lifetime.chests = (S.lifetime.chests || 0) + 1),
          setTimeout(() => {
            const e = $("#modal .item-modal p");
            e &&
              /login streak/.test($("#modal h2")?.textContent || "") &&
              e.insertAdjacentHTML("beforeend", " Plus a <b>🎁 Daily chest</b>!");
          }, 1700)));
    })(checkStreak)));
const CHEST_TITLES = ["t_lucky"];
function openDailyChest() {
  const e = [],
    t = curEvent(),
    n = Math.round(400 * Math.max(50, totalLevel()) * (1 + 0.25 * tcount()));
  (gainCoins(n), e.push(`🪙${fmt(n)}`));
  const s = pickWeighted([
    [["xp_lamp", 1], 3],
    [["mystery_box", 1], 3],
    [["clue_" + ("function" == typeof clueTierFor ? clueTierFor(1.4 * combatLevel()) : "medium"), 1], 2],
    [["seed_pack", 1 + Math.floor(LV.farming / 40)], 2],
  ]);
  ITEMS[s[0]] && (add(s[0], s[1]), logItem(s[0], s[1]), e.push(`${s[1]} × ${ITEMS[s[0]].name}`));
  let a = null;
  if (!ownsSkin(t.skin) && rnd() < 1 / 6) a = t.skin;
  else if (rnd() < 1 / 40) {
    const e = Object.keys(EV_SKINS).filter((e) => !ownsSkin(e));
    e.length && (a = e[Math.floor(rnd() * e.length)]);
  }
  return (a && (grantSkin(a, "from a daily chest"), e.push(`🎨 ${EV_SKINS[a]} skin!`), (S.lifetime.chestLucky = 1)), e);
}
function eventsView() {
  const e = curEvent(),
    t = weekNo(),
    n = evLeft(),
    s = [1, 2, 3].map((e) => WEEKLY[(((t + e) % WEEKLY.length) + WEEKLY.length) % WEEKLY.length]);
  return `<div class="panel ev-now"><h2>${e.icon} ${e.name}</h2><p>${e.desc}.</p><small class="muted">Ends in ${fmtTime(Math.max(0, n / 1e3))} · event skin: <b>${EV_SKINS[e.skin]}</b> ${ownsSkin(e.skin) ? "✅ owned" : "(1 in 6 per daily chest this week)"}</small></div>\n    <div class="panel"><h3>📅 Coming up</h3><div class="list">${s.map((e, t) => `<div class="upg"><div class="upg-icon"><span class="emo">${e.icon}</span></div><div class="upg-main"><b>${e.name}</b><small>${t ? `in ${t + 1} weeks` : "next week"} · ${e.desc}</small></div></div>`).join("")}</div></div>\n    <div class="panel"><h3>🎁 Daily chest</h3><p class="small">Log in each day for a Daily chest: coins, a lamp, mystery box, treasure map or seed pack, and a chance at an event skin. You have <b>${fmt(have("daily_chest"))}</b>.</p>${have("daily_chest") ? `<button class="btn" data-act="open" data-id="daily_chest" data-q="${have("daily_chest")}">Open ${have("daily_chest") > 1 ? "all " + fmt(have("daily_chest")) : "it"}</button>` : ""}</div>`;
}
((openItem = ((e) =>
  function (t, n = 1) {
    if ("daily_chest" !== t) return e(t, n);
    if ((n = Math.min(n, have(t))) <= 0) return;
    remove(t, n);
    const s = [];
    for (let e = 0; e < n; e++) s.push(...openDailyChest());
    (OFF ||
      (toast(`🎁 Daily chest${n > 1 ? ` ×${n}` : ""}: ${s.slice(0, 6).join(", ")}${s.length > 6 ? "…" : ""}`, "rare", 6e3),
      SFX.play("clue")),
      (UI.force = !0));
  })(openItem)),
  (SKIN_SRC = ((e) =>
    function () {
      const t = e();
      return (
        t.push([
          "🎁 Event skins",
          WEEKLY.map((e) => ({
            k: e.skin,
            n: EV_SKINS[e.skin],
            own: ownsSkin(e.skin),
            how: `${e.name} · daily chests${"bossrush" === e.id ? " & bosses" : ""}`,
          })),
        ]),
        t
      );
    })(SKIN_SRC)),
  [
    ["t_homesteader", "the Homesteader", () => LV.farming >= 99],
    ["t_alchemist", "the Alchemist", () => LV.brewing >= 99],
    ["t_transcendent", "the Transcendent", () => tcount() >= 3],
    ["t_sworn", "the Sworn", () => (S.trans?.cov || []).some(Boolean)],
    ["t_bossbreaker", "Bossbreaker", () => (S.lifetime.bmWins || 0) >= 100],
    ["t_dedicated", "the Dedicated", () => (S.lifetime.streak?.best || 0) >= 30],
    ["t_lucky", "the Lucky", () => !!S.lifetime.chestLucky],
    ["t_dyed", "the Dyed", () => "undefined" != typeof DYES && DYES.filter(dyeOwned).length >= 3],
    ["t_eventful", "the Eventful", () => Object.keys(EV_SKINS).filter(ownsSkin).length >= 4],
  ].forEach((e) => {
    TITLES.some((t) => t[0] === e[0]) || TITLES.push(e);
  }),
  (bm2Win = ((e) =>
    function () {
      return ((S.lifetime.bmWins = (S.lifetime.bmWins || 0) + 1), e.apply(this, arguments));
    })(bm2Win)),
  (VIEWS.events = () => ("function" == typeof rebrand ? rebrand(eventsView()) : eventsView())),
  HUB_VIEWS.includes("events") || HUB_VIEWS.push("events"),
  MORE_GROUPS.find((e) => e[0].includes("Adventures"))?.[1].unshift("events"),
  (regroupMore = ((e) =>
    function (t) {
      const n = curEvent(),
        s = `<button class="hub-tile" data-act="hub" data-id="events"><span class="ht-icon">${n.icon}</span><b>Events</b><small>${n.name} this week</small></button>`;
      return e(
        t.includes('data-id="events"')
          ? t
          : t.replace(
              '<button class="hub-tile" data-act="hub" data-id="character">',
              s + '<button class="hub-tile" data-act="hub" data-id="character">',
            ),
      );
    })(regroupMore)),
  (VIEWS.home = ((e) =>
    function () {
      const t = e(),
        n = curEvent(),
        s = have("daily_chest"),
        a = `<div class="panel ev-banner row-between" data-act="hub" data-id="events"><div>${n.icon} <b>${n.name}</b> <small class="muted">· ${fmtTime(Math.max(0, evLeft() / 1e3))} left</small><br><small>${n.desc}</small></div>${s ? `<button class="btn small" data-act="open" data-id="daily_chest" data-q="${s}">🎁 Open${s > 1 ? " " + s : ""}</button>` : '<span class="ev-go">›</span>'}</div>`,
        i = t.indexOf('<h3 class="home-sec">');
      return i > 0 ? t.slice(0, i) + a + t.slice(i) : a + t;
    })(VIEWS.home)),
  (viewSig = ((e) =>
    function () {
      return ["home", "events"].includes(UI.view) ? e() + "|ev" + curEvent().id + have("daily_chest") + Math.floor(evLeft() / 6e4) : e();
    })(viewSig)));
//# sourceURL=ext102.js
