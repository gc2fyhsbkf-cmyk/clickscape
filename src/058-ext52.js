"use strict";
const wageScale = () =>
    Math.max(
      0.15 * Math.pow(3, Math.min(10, lifeAsc())) * Math.pow(2, tcount()),
      "undefined" != typeof WAGE_INC_SCALE ? WAGE_INC_SCALE : 0,
    ),
  extraOf = (t) => Math.max(0, Math.min(S.workers?.[t] || 0, workerCap())),
  wageOf = (t) => {
    const a = extraOf(t);
    return a ? 0.5 * a * a * (STATIONS[t]?.wbase || 20) * wageScale() : 0;
  },
  wagesTotal = () =>
    STATION_ORDER.concat(Object.keys(S.workers || {}))
      .filter((t, a, e) => e.indexOf(t) === a && STATIONS[t])
      .reduce((t, a) => t + wageOf(a), 0);
let wageT = 0;
((tickCore = ((t) =>
  function (a) {
    if ((t(a), (wageT += a), wageT < 60)) return;
    const e = wageT;
    wageT = 0;
    const n = (wagesTotal() * e) / 3600,
      s = !!S.unpaid;
    (n <= 0
      ? (S.unpaid = !1)
      : S.coins >= n
        ? ((S.coins -= n), (S.lifetime.wages = (S.lifetime.wages || 0) + n), (S.unpaid = !1))
        : (S.unpaid = !0),
      s !== !!S.unpaid &&
        (recalc(),
        OFF ||
          toast(
            S.unpaid
              ? "💸 You can't cover your workers' wages: they work at half speed until you can."
              : "💰 Wages paid again: every worker is back to full speed.",
            S.unpaid ? "warn" : "rare",
            6e3,
          )));
  })(tickCore)),
  (recalc4 = ((t) =>
    function () {
      if ((t(), S?.unpaid))
        for (const t in S.workers) {
          const a = Math.min(S.workers[t] || 0, workerCap()),
            e = extraOf(t);
          e && M.rate[t] && (M.rate[t] *= (a - 0.5 * e) / a);
        }
    })(recalc4)),
  (viewSkill = ((t) =>
    function () {
      let a = t();
      const e = UI.curStation;
      if (!e || !STATIONS[e] || SK_SKIP()) return a;
      const n = wageOf(e),
        s = wagesTotal();
      return (
        n &&
          (a = a.replace(
            /(<span data-ipm="[^"]+"><\/span> per min)/,
            `$1 · <span class="${S.unpaid ? "cb-red" : "wage"}">wages 🪙${fmt(n)}/h${S.unpaid ? " unpaid" : ""}</span>`,
          )),
        a.replace(
          /(<div class="sk-drawer [^"]*" data-drawer="work">)/,
          `$1<div class="panel small">💰 <b>Wages</b>: every worker is paid. Wages grow with the square of a station's crew (a few workers cost next to nothing, big crews cost more) (this station: 🪙${fmt(n)}/h · all stations: 🪙${fmt(s)}/h). If you can't pay, workers work at half speed.</div>`,
        )
      );
    })(viewSkill)),
  (VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)));
const tabsOf = () => (S.settings.bankTabs ||= []);
function newTabModal() {
  (openModal(
    '<div class="item-modal"><h2>🗂️ New bank tab</h2><p class="small muted">Give it a name (an emoji at the start works nicely, like "⚔️ Combat" or "🌿 Herbs").</p>\n    <input id="btab-name" class="btab-input" maxlength="16" placeholder="⭐ My tab" autocomplete="off"><div class="row-btns"><button class="btn big" data-act="btab-make">Create</button><button class="btn" data-act="close">Cancel</button></div></div>',
  ),
    setTimeout(() => $("#btab-name")?.focus(), 50));
}
((bankTiles = ((t) =>
  function () {
    const a = t(),
      e = tabsOf()[UI.bankTab];
    if (null == UI.bankTab || !e) return a;
    const n = new Set(e.ids),
      s = a
        .split(/(?=<button class="tile)/)
        .filter((t) => t.startsWith('<button class="tile'))
        .map((t) => t.replace(/<div class="bank-h">[\s\S]*$/, "")),
      i = new Set();
    return (
      s
        .filter((t) => {
          const a = (t.match(/data-id="([^"]+)"/) || [])[1];
          return !(!a || !n.has(a) || i.has(a) || (i.add(a), 0));
        })
        .join("") || `<p class="muted small" style="grid-column:1/-1">This tab is empty. Open any item and tap "Add to ${esc(e.n)}".</p>`
    );
  })(bankTiles)),
  (viewBank = ((t) =>
    function () {
      const a = tabsOf(),
        e = `<div class="chips one-row btabs"><button class="chip ${null == UI.bankTab ? "on" : ""}" data-act="btab" data-i="">🗂️ No tab</button>${a.map((t, a) => `<button class="chip ${UI.bankTab === a ? "on" : ""}" data-act="btab" data-i="${a}">${esc(t.n)} <small>${t.ids.filter((t) => have(t)).length}</small></button>`).join("")}${a.length < 8 ? '<button class="chip" data-act="btab-new">＋ Tab</button>' : ""}${null != UI.bankTab ? '<button class="chip" data-act="btab-del">🗑️</button>' : ""}</div>`;
      return t().replace('<div class="bank-grid" id="bankgrid">', e + '<div class="bank-grid" id="bankgrid">');
    })(viewBank)),
  (VIEWS.bank = ((t) =>
    function () {
      return rebrand(t());
    })(viewBank)),
  (viewSig = ((t) =>
    function () {
      return "bank" === UI.view ? t() + "|bt" + UI.bankTab + JSON.stringify(S.settings.bankTabs || []) : t();
    })(viewSig)),
  (openItemModal = ((t) =>
    function (a, e) {
      t(a, e);
      const n = tabsOf();
      if (e || !n.length) return;
      const s = $("#modal .item-modal");
      s &&
        s.insertAdjacentHTML(
          "beforeend",
          `<div class="chips btab-add"><small class="muted">Bank tabs:</small>${n.map((t, e) => `<button class="chip ${t.ids.includes(a) ? "on" : ""}" data-act="btab-item" data-i="${e}" data-id="${a}">${t.ids.includes(a) ? "✓ " : "＋ "}${esc(t.n)}</button>`).join("")}</div>`,
        );
    })(openItemModal)));
const SFX2 = (() => {
  const vol = () => S?.settings?.volume ?? 0.6,
    tone = (t, a, e = "triangle", n = 0.07, s = 0, i = 0) => {
      const o = SFX.unlock();
      if (!o) return;
      const r = o.currentTime + i,
        c = o.createOscillator(),
        l = o.createGain();
      ((c.type = e),
        c.frequency.setValueAtTime(t, r),
        s && c.frequency.exponentialRampToValueAtTime(Math.max(30, t * s), r + a),
        l.gain.setValueAtTime(Math.max(1e-4, n * vol()), r),
        l.gain.exponentialRampToValueAtTime(1e-4, r + a),
        c.connect(l).connect(o.destination),
        c.start(r),
        c.stop(r + a + 0.03));
    },
    noise = (t, a = 0.06, e = 1500, n = 0) => {
      const s = SFX.unlock();
      if (!s) return;
      const i = s.currentTime + n,
        o = Math.floor(s.sampleRate * t),
        r = s.createBuffer(1, o, s.sampleRate),
        c = r.getChannelData(0);
      for (let t = 0; t < o; t++) c[t] = (2 * Math.random() - 1) * (1 - t / o);
      const l = s.createBufferSource(),
        d = s.createBiquadFilter(),
        b = s.createGain();
      ((l.buffer = r),
        (d.type = "bandpass"),
        (d.frequency.value = e),
        (b.gain.value = a * vol()),
        l.connect(d).connect(b).connect(s.destination),
        l.start(i));
    },
    t = {
      legend: () => {
        ([523, 659, 784, 1047, 1319, 1568].forEach((t, a) => tone(t, 0.3, "triangle", 0.07, 0, 0.07 * a)),
          [2093, 2637, 3136].forEach((t, a) => tone(t, 0.5, "sine", 0.03, 0, 0.45 + 0.05 * a)));
      },
      chest: () => {
        (noise(0.18, 0.05, 400),
          tone(180, 0.2, "sawtooth", 0.03, 1.6),
          [1568, 2093, 2637].forEach((t, a) => tone(t, 0.12, "square", 0.025, 0, 0.25 + 0.06 * a)));
      },
      contract: () => {
        (noise(0.05, 0.08, 300), [659, 880, 1175].forEach((t, a) => tone(t, 0.16, "triangle", 0.06, 0, 0.08 + 0.08 * a)));
      },
      swing: () => noise(0.09, 0.035, 2500),
      bow: () => tone(260, 0.12, "sawtooth", 0.04, 0.6),
      spell: () => {
        (tone(900, 0.15, "sine", 0.04, 2.2), noise(0.08, 0.02, 5e3));
      },
      bossin: () => {
        (tone(98, 0.6, "sawtooth", 0.06, 0.9), tone(147, 0.6, "sawtooth", 0.04, 0.9, 0.05));
      },
      quality: () => [1760, 2349, 2794].forEach((t, a) => tone(t, 0.18, "sine", 0.04, 0, 0.05 * a)),
    };
  return (a) => {
    if (!OFF && S?.settings?.sound)
      try {
        t[a]?.();
      } catch (t) {}
  };
})();
((fanLegend = ((t) =>
  function (a) {
    return (SFX2("legend"), t(a));
  })(fanLegend)),
  (chestModal = ((t) =>
    function (a) {
      const e = t(a);
      return (SFX2("chest"), e);
    })(chestModal)),
  (deliver = ((t) =>
    function (a) {
      const e = S.lifetime.conDone || 0,
        n = t(a);
      return ((S.lifetime.conDone || 0) > e && SFX2("contract"), n);
    })(deliver)),
  (attackAnim = ((t) =>
    function (a) {
      const e = lastAnim;
      (t(a), lastAnim !== e && SFX2("ranged" === wclass() ? "bow" : "magic" === wclass() ? "spell" : "swing"));
    })(attackAnim)));
let lastSplash = 0;
function boot52() {
  (boot51(), (UI.force = !0), render());
}
(setInterval(() => {
  UI._bossSplashT &&
    UI._bossSplashT !== lastSplash &&
    ((lastSplash = UI._bossSplashT), "combat" === UI.view && Date.now() - lastSplash < 1500 && SFX2("bossin"));
}, 400),
  (fanBanner = ((t) =>
    function (a, e, n) {
      (t(a, e, n), /craft|Reforged/i.test(e) && SFX2("quality"));
    })(fanBanner)),
  JOURNEY.push(
    [
      "con1",
      "📜 Complete a contract",
      "Factions on the Contracts page (More) want things you make: finish an order for coins and permanent reputation.",
      () => (S.lifetime.conDone || 0) >= 1,
      () => totalLevel() >= 150,
    ],
    [
      "wb1",
      "🌍 Send your fighter to the World boss",
      "A new giant every Monday: your fighter keeps hitting it even while you're away.",
      () => !!S.lifetime.wb?.on || (S.lifetime.wb?.dmg || 0) > 0,
      () => combatLevel() >= 20,
    ],
    [
      "codex1",
      "📖 Earn a codex star",
      "Kill 10 of any monster to earn its first codex star (+2% damage and drops against it). See Collections.",
      () => MONSTERS.some((t) => !t.boss && codexStars(t) >= 1),
      () => lifeAsc() >= 0,
    ],
    [
      "ward1",
      "👑 Store a cosmetic in the Wardrobe",
      "Rare cosmetics stored in the Costume room give permanent bonuses and survive every reset.",
      () => wardOwned().length >= 1,
      () => WARD_IDS.some((t) => have(t)),
    ],
    [
      "spec1",
      "⭐ Hire a specialist",
      "Every worker you hire has a small chance to be a specialist with a trait. They stay with you forever.",
      () => Object.values(S.lifetime.spec || {}).some((t) => t.length),
      () => lifeAsc() >= 1,
    ],
  ),
  document.addEventListener(
    "click",
    (t) => {
      const a = t.target.closest("[data-act]");
      if (!a) return;
      const e = a.dataset.act;
      if (
        ("btab" === e && (t.stopImmediatePropagation(), (UI.bankTab = "" === a.dataset.i ? null : +a.dataset.i), (UI.force = !0), render()),
        "btab-new" === e && (t.stopImmediatePropagation(), newTabModal()),
        "btab-make" === e)
      ) {
        t.stopImmediatePropagation();
        const a = ($("#btab-name")?.value || "").trim() || `Tab ${tabsOf().length + 1}`;
        (tabsOf().push({ n: a.slice(0, 16), ids: [] }),
          (UI.bankTab = tabsOf().length - 1),
          closeModal(),
          toast(`🗂️ Created "${a}". Open any item to add it.`),
          (UI.force = !0),
          render());
      }
      if ("btab-del" === e) {
        t.stopImmediatePropagation();
        const a = UI.bankTab;
        if (null == a) return;
        if (UI.btabDel !== a)
          return (
            (UI.btabDel = a),
            setTimeout(() => {
              UI.btabDel = null;
            }, 3e3),
            toast("Tap 🗑️ again to delete this tab (items stay in your bank).", "warn", 3e3)
          );
        (tabsOf().splice(a, 1), (UI.bankTab = null), (UI.btabDel = null), (UI.force = !0), render());
      }
      if ("btab-item" === e) {
        t.stopImmediatePropagation();
        const e = tabsOf()[+a.dataset.i],
          n = a.dataset.id;
        if (!e) return;
        const s = e.ids.indexOf(n);
        (s >= 0 ? e.ids.splice(s, 1) : e.ids.push(n), closeModal(), openItemModal(n));
      }
    },
    !0,
  ));
//# sourceURL=ext52.js
