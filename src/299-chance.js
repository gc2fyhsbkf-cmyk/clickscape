const CC_DECK = [
  ["coins", "🏦", "Bank error in your favour", "The clerk can't count. You keep the difference.", 25],
  ["stash", "📦", "Your crew found a stash", "Tucked behind a loose board in the workshop.", 25],
  ["tip", "🎓", "A master's tip", "An old hand shows you a trick with what you're working on.", 15],
  ["box", "🎁", "Mystery parcel", "No return address. Open it in your bank.", 15],
  ["clue", "🗺️", "Treasure map", "X marks the spot… somewhere.", 10],
  ["horn", "📯", "Caravan Horn", "Blow it to bring a caravan home at once.", 10],
];
function ccStation() {
  const st = UI.curStation && STATIONS[UI.curStation] && S.target?.[UI.curStation] ? UI.curStation : "mine",
    a = ACTIONS[S.target?.[st]];
  return { st: st, a: a, out: a ? (a.spot ? a.spot[0][0] : Object.keys(a.out || {})[0]) : null };
}
function ccValue(id) {
  const TL = Math.max(1, totalLevel());
  if ("coins" === id) return { n: 20 * TL, txt: (n) => `🪙${fmt(n)}` };
  if ("stash" === id) {
    const { st: st, out: out } = ccStation(),
      L = LV[STATIONS[st].skill] || 1;
    return out && ITEMS[out]
      ? { n: 20 + 2 * L, item: out, txt: (n) => `${fmt(n)} × ${ITEMS[out].name}` }
      : { n: 20 * TL, alt: "coins", txt: (n) => `🪙${fmt(n)}` };
  }
  if ("tip" === id) {
    const { a: a } = ccStation();
    return a
      ? { n: 1, a: a, txt: () => `+1 proficiency on ${String(fName(a)).replace(/<[^>]*>/g, "")}` }
      : { n: 20 * TL, alt: "coins", txt: (n) => `🪙${fmt(n)}` };
  }
  if ("box" === id) return { n: 1, item: "mystery_box", txt: () => "1 Mystery box" };
  if ("clue" === id) {
    const c = TL < 300 ? "clue_easy" : TL < 800 ? "clue_medium" : "clue_hard";
    return { n: 1, item: c, txt: () => `1 ${ITEMS[c]?.name || "clue"}` };
  }
  return "horn" === id
    ? ITEMS.cv_horn
      ? { n: 1, item: "cv_horn", txt: () => "1 Caravan Horn" }
      : { n: 20 * TL, alt: "coins", txt: (n) => `🪙${fmt(n)}` }
    : { n: 0, txt: () => "" };
}
function ccApply(id) {
  const v = ccValue(id);
  if ("coins" === v.alt || "coins" === id) gainCoins(v.n);
  else if ("tip" === id)
    try {
      const R = profRep(v.a),
        k = profKey(R),
        L = profLvl(R);
      L < profMax(R) ? (profStore()[k] = profNeed(R, L + 1)) : gainCoins(20 * totalLevel());
    } catch (e) {}
  else if (v.item) {
    add(v.item, v.n);
    try {
      logItem(v.item, v.n);
    } catch (e) {}
  }
  return v.txt(v.n);
}
const ccPick = () => {
  const t = CC_DECK.reduce((s, c) => s + c[4], 0);
  let r = rnd() * t;
  for (const c of CC_DECK) if ((r -= c[4]) < 0) return c;
  return CC_DECK[0];
};
let CC_HAND = null;
function ccOpen(src) {
  const hand = [];
  for (; hand.length < 3;) {
    const c = ccPick();
    hand.includes(c) || hand.push(c);
  }
  ((CC_HAND = { hand: hand, done: !1 }),
    openModal(
      `<div class="item-modal cc-m"><h2>🃏 Chance!</h2><p class="muted small">${src || "Pick a card."}</p>\n    <div class="cc-row">${hand.map((c, i) => `<button class="cc-card" data-act="cc-pick" data-i="${i}"><span class="cc-back">🃏</span></button>`).join("")}</div><div class="cc-out"></div></div>`,
    ));
}
function ccReveal(i) {
  if (!CC_HAND || CC_HAND.done) return;
  CC_HAND.done = !0;
  const got = CC_HAND.hand[i],
    txt = ccApply(got[0]),
    row = document.querySelector(".cc-row");
  row &&
    (row.innerHTML = CC_HAND.hand
      .map(
        (c, j) =>
          `<div class="cc-card up ${j === i ? "me" : "no"}"><span class="cc-ic">${c[1]}</span><b>${c[2]}</b>${j === i ? `<small>${txt}</small>` : ""}</div>`,
      )
      .join(""));
  const out = document.querySelector(".cc-out");
  (out && (out.innerHTML = `<p><i>${got[3]}</i></p><button class="btn" data-act="cc-close">Nice!</button>`),
    S.stats && (S.stats.events = (S.stats.events || 0) + 1));
  try {
    (SFX.play("rare"), buzz(30));
  } catch (e) {}
  UI.force = !0;
}
try {
  EVENTS.splice(0, EVENTS.length, { icon: "🃏", name: "Chance card" });
} catch (e) {}
((spawnEvent = ((o) =>
  function () {
    if (S?.tut?.done) return o.apply(this, arguments);
    scheduleEvent();
  })(spawnEvent)),
  (claimEvent = function (t, el) {
    try {
      el?.remove();
    } catch (e) {}
    activeEvent = null;
    const a = activeSeason?.();
    if (a) {
      const n = randInt(3, 8);
      (add(a.token, n), toast(`${a.icon} +${n} ${ITEMS[a.token].name.toLowerCase()}s for the ${a.name} event!`, "rare", 4e3));
    }
    if (UI.modal) return (add("xp_lamp", 1), toast("🃏 A Chance Card was tucked into your bank.", "rare"));
    ccOpen("A card blew in on the wind. Pick one!");
  }),
  (openLampPicker = function () {
    remove("xp_lamp", 1) && ccOpen("You turn over a Chance Card. Pick one!");
  }));
try {
  Object.assign(ITEMS.xp_lamp, { name: "Chance Card", emoji: "🃏", desc: "Draw one of three face-down cards for a fixed reward." });
} catch (e) {}
itemIcon = ((o) =>
  function (id) {
    return "xp_lamp" === id ? '<span class="emo">🃏</span>' : o.apply(this, arguments);
  })(itemIcon);
try {
  genieOn = () => !1;
} catch (e) {}
document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="cc-pick"],[data-act="cc-close"]');
    if (b) {
      if ((e.stopImmediatePropagation(), "cc-pick" === b.dataset.act)) return ccReveal(+b.dataset.i);
      (closeModal(), render());
    }
  },
  !0,
);
{
  const s = document.createElement("style");
  ((s.textContent =
    ".cc-row{display:flex;gap:10px;justify-content:center;margin:12px 0}\n.cc-card{width:96px;min-height:132px;border-radius:12px;border:2px solid #c89a3a;background:repeating-linear-gradient(45deg,#3a1d10 0 8px,#4a2614 8px 16px);color:#f3e6c4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;font:inherit;padding:8px;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.5);transition:transform .15s}\nbutton.cc-card:hover{transform:translateY(-4px)}.cc-back{font-size:2.6rem}\n.cc-card.up{background:linear-gradient(#f6ecd2,#e8d6a8);color:#3a2410;animation:ccFlip .35s ease}.cc-card.up b{font-size:.78rem;line-height:1.15}.cc-card.up small{font-size:.75rem;color:#6a3a10;font-weight:700}.cc-ic{font-size:2rem}\n.cc-card.me{border-color:#ffd86a;box-shadow:0 0 18px rgba(255,216,106,.7)}.cc-card.no{opacity:.45;filter:grayscale(.6)}\n.cc-out{text-align:center}@keyframes ccFlip{from{transform:rotateY(90deg)}to{transform:rotateY(0)}}"),
    document.head.appendChild(s));
}
scheduleEvent = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const now = Date.now();
      S.nextEvent > now && (S.nextEvent = now + 1.5 * (S.nextEvent - now));
    } catch (e) {}
    return r;
  })(scheduleEvent);
try {
  ((SOURCES.xp_lamp = (SOURCES.xp_lamp || []).filter((s) => !/star|ascen|lamp/i.test(String(s)))),
    SOURCES.xp_lamp.length ||
      SOURCES.xp_lamp.push("Tutorial reward (2 cards)", "A 🃏 bubble that pops up while a window is open is saved here as a card"));
} catch (e) {}
//# sourceURL=chance.js
