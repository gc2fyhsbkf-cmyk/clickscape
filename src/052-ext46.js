"use strict";
const REC = () => (S.lifetime.records ||= {});
function recSet(t, e, a, n) {
  const s = REC(),
    o = s[t];
  return !((o && (n ? e >= o.v : e <= o.v)) || ((s[t] = { v: e, t: now(), ...(a || {}) }), 0));
}
((ascend = ((t) =>
  function () {
    const e = S,
      a = (S.lifetime.runs || []).length,
      n = t.apply(this, arguments);
    if (S !== e) {
      const t = (S.lifetime.runs || [])[(S.lifetime.runs || []).length - 1];
      t &&
        (S.lifetime.runs.length > a || a >= 60) &&
        (recSet("fastAC", t.dur, { n: t.n }, !0) &&
          !OFF &&
          t.dur > 60 &&
          setTimeout(() => toast(`🏅 New record: fastest ascension, ${fmtTime(t.dur)}!`, "pet", 6e3), 2500),
        recSet("richRun", t.coins),
        recSet("xpRun", t.xp));
    }
    return n;
  })(ascend)),
  (transcend2 = ((t) =>
    function (e) {
      const a = tcount(),
        n = S.lifetime.tdStart || S.stats?.started || now(),
        s = t(e);
      if (tcount() > a) {
        (recSet("fastTD", (now() - n) / 1e3, { n: tcount() }, !0), (S.lifetime.tdStart = now()));
      }
      return s;
    })(transcend2)),
  (rareGet = ((t) =>
    function (e, a, n) {
      const s = t(e, a, n),
        o = ITEMS[e];
      if (o && !OFF) {
        const t = (o.value || 0) * a;
        t > (REC().bestDrop?.v || 0) &&
          recSet("bestDrop", t, { id: e, q: a, from: "undefined" != typeof FAN_MON && FAN_MON ? FAN_MON.name : "" });
      }
      return s;
    })(rareGet)),
  (playerAttack = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      return ("number" == typeof e && e > (REC().bigHit?.v || 0) && recSet("bigHit", e, { mon: curMon()?.name }), e);
    })(playerAttack)));
let recT = 0;
function topBoss() {
  let t = null;
  for (const e of MONSTERS)
    if (e.boss && !e.raid) {
      const a = lifeKills(e.id);
      a && (!t || a > t[1]) && (t = [e, a]);
    }
  return t;
}
function recordRows() {
  const t = REC(),
    e = S.lifetime,
    a = topBoss(),
    n = Object.values(e.evo || {}).filter((t) => t >= 2).length,
    s = Object.values(e.spec || {}).flat().length;
  return [
    ["⏱️", "Fastest ascension", t.fastAC ? `${fmtTime(t.fastAC.v)} <small>(AC ${t.fastAC.n})</small>` : "—"],
    ["✴️", "Fastest Transcendence", t.fastTD ? fmtTime(t.fastTD.v) : "—"],
    [
      "💎",
      "Best drop",
      t.bestDrop
        ? `${itemIcon(t.bestDrop.id)} ${t.bestDrop.q > 1 ? fmt(t.bestDrop.q) + " × " : ""}${ITEMS[t.bestDrop.id]?.name || ""} <small>🪙${fmt(t.bestDrop.v)}${t.bestDrop.from ? ` · ${t.bestDrop.from}` : ""}</small>`
        : "—",
    ],
    ["💥", "Biggest hit", t.bigHit ? `${fmt(t.bigHit.v)}${t.bigHit.mon ? ` <small>on ${t.bigHit.mon}</small>` : ""}` : "—"],
    ["🪙", "Richest run", t.richRun ? `🪙${fmt(t.richRun.v)}` : "—"],
    ["📈", "Highest total level", fmt(t.maxTotal?.v || totalLevel())],
    ["⚔️", "Highest combat level", fmt(t.maxCombat?.v || combatLevel())],
    ["💀", "Monsters killed", fmt(e.kills || 0)],
    ["👑", "Most-killed boss", a ? `${a[0].icon} ${a[0].name} <small>${fmt(a[1])} KC</small>` : "—"],
    ["🌀", "Ascensions · TD · Apotheosis", `${fmt(lifeAsc())} · ${fmt(tcount())} · ${fmt(apoCount())}`],
    ["📜", "Contracts done", fmt(e.conDone || 0)],
    ["📖", "Codex sets · trophies", `${codexSets()} · +${fmtD(100 * (M.trophy || 0))}% dmg`],
    ["⭐", "Specialists · Elder pets", `${s} · ${n}`],
    ["👗", "Wardrobe pieces", `${wardOwned().length}/${WARD_IDS.length}`],
    ["📅", "Best login streak", fmt(e.streak?.best || 0)],
  ];
}
function viewRecords() {
  return (
    subHead("🏅 Records") +
    `<div class="panel small">Your personal bests, kept forever. Share a run card to show off your character and best moments.</div>\n    <button class="btn big" data-act="runcard">📸 Make my run card</button>\n    <div class="panel"><div class="rec-list">${recordRows()
      .map(([t, e, a]) => `<div class="rec"><span>${t}</span><b>${e}</b><em>${a}</em></div>`)
      .join("")}</div></div>`
  );
}
((tickCore = ((t) =>
  function (e) {
    if ((t(e), (recT += e), recT < 15)) return;
    recT = 0;
    const a = totalLevel();
    a > (REC().maxTotal?.v || 0) && recSet("maxTotal", a);
    const n = combatLevel();
    (n > (REC().maxCombat?.v || 0) && recSet("maxCombat", n), S.coins > (REC().maxCoins?.v || 0) && recSet("maxCoins", S.coins));
  })(tickCore)),
  (VIEWS.records = () => rebrand(viewRecords())),
  HUB_VIEWS.push("records"),
  (viewMenu = ((t) =>
    function () {
      return t().replace(
        '<button class="hub-tile" data-act="hub" data-id="collections">',
        '<button class="hub-tile" data-act="hub" data-id="records"><span class="ht-icon">🏅</span><b>Records</b><small>Personal bests & run card</small></button><button class="hub-tile" data-act="hub" data-id="collections">',
      );
    })(viewMenu)),
  (VIEWS.menu = ((t) =>
    function () {
      return rebrand(t());
    })(viewMenu)));
const svgImg = (t) =>
    new Promise((e, a) => {
      const n = new Image();
      ((n.onload = () => e(n)),
        (n.onerror = a),
        (n.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(t.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '))));
    }),
  plain = (t) =>
    String(t)
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
async function makeRunCard() {
  const e = 1350,
    a = document.createElement("canvas");
  ((a.width = 1080), (a.height = e));
  const n = a.getContext("2d"),
    s = n.createLinearGradient(0, 0, 0, e);
  (s.addColorStop(0, "#2a2216"),
    s.addColorStop(1, "#120e09"),
    (n.fillStyle = s),
    n.fillRect(0, 0, 1080, e),
    (n.strokeStyle = "#c8a040"),
    (n.lineWidth = 10),
    n.strokeRect(24, 24, 1032, 1302),
    (n.strokeStyle = "#5a4a2a"),
    (n.lineWidth = 3),
    n.strokeRect(44, 44, 992, 1262),
    (n.textAlign = "center"),
    (n.fillStyle = "#ffd76a"),
    (n.font = "900 78px Georgia, serif"),
    (n.shadowColor = "#000"),
    (n.shadowOffsetY = 4),
    n.fillText("CLICKSCAPE", 540, 140),
    (n.shadowOffsetY = 0),
    (n.fillStyle = "#b0a083"),
    (n.font = "32px system-ui, sans-serif"));
  const o = $("#ptitle")?.textContent || "";
  (o && ((n.fillStyle = "#e3c8ff"), (n.font = "italic 34px Georgia, serif"), n.fillText(o, 540, 182)),
    (n.fillStyle = "#b0a083"),
    (n.font = "32px system-ui, sans-serif"),
    n.fillText(
      `Total level ${fmt(totalLevel())} · Combat ${combatLevel()} · AC ${lifeAsc()} · TD ${tcount()}${apoCount() ? " · Apotheosis " + apoCount() : ""}`,
      540,
      o ? 226 : 196,
    ));
  const r = n.createRadialGradient(300, 560, 40, 300, 560, 380);
  (r.addColorStop(0, "rgba(255,200,110,.35)"), r.addColorStop(1, "rgba(0,0,0,0)"), (n.fillStyle = r), n.fillRect(70, 240, 470, 720));
  try {
    const t = await svgImg(dollSVG());
    n.drawImage(t, 70, 250, 460, 600);
  } catch (t) {}
  const i = recordRows()
    .filter(([, , t]) => "—" !== t && /[1-9]/.test(plain(t).replace(/\/\d+$/, "")))
    .slice(0, 10);
  n.textAlign = "left";
  let l = 290;
  for (const [t, e, a] of i) {
    ((n.fillStyle = "#b0a083"),
      (n.font = "26px system-ui, sans-serif"),
      n.fillText(`${t} ${e}`, 560, l),
      (n.fillStyle = "#ffe9a8"),
      (n.font = "700 32px system-ui, sans-serif"));
    const s = plain(a);
    (n.fillText(s.length > 26 ? s.slice(0, 25) + "…" : s, 560, l + 38), (l += 72));
  }
  const c = REC().bestDrop;
  if (c && ITEMS[c.id]) {
    ((n.fillStyle = "rgba(150,60,230,.25)"),
      n.fillRect(90, 1010, 900, 170),
      (n.strokeStyle = "#b060ff"),
      (n.lineWidth = 3),
      n.strokeRect(90, 1010, 900, 170));
    try {
      const t = await svgImg(itemIcon(c.id).replace(/class="ico"/, 'width="120" height="120"'));
      n.drawImage(t, 120, 1035, 120, 120);
    } catch (t) {}
    ((n.fillStyle = "#e3b8ff"),
      (n.font = "700 30px system-ui, sans-serif"),
      n.fillText("✨ BEST DROP", 270, 1068),
      (n.fillStyle = "#fff"),
      (n.font = "800 44px system-ui, sans-serif"),
      n.fillText(ITEMS[c.id].name, 270, 1122),
      (n.fillStyle = "#c8b8a0"),
      (n.font = "28px system-ui, sans-serif"),
      n.fillText(`worth 🪙${fmt(c.v)}${c.from ? " · from " + c.from : ""}`, 270, 1160));
  }
  return (
    (n.textAlign = "center"),
    (n.fillStyle = "#7a6a50"),
    (n.font = "26px system-ui, sans-serif"),
    n.fillText(new Date().toLocaleDateString(), 540, 1270),
    a
  );
}
async function shareRunCard() {
  toast("📸 Drawing your run card…", "", 1500);
  const t = await makeRunCard(),
    e = t.toDataURL("image/png");
  (openModal(
    `<div class="item-modal runcard"><h2>📸 Your run card</h2><img src="${e}" alt="Run card"><p class="small muted">Long-press the image to save it, or use Share.</p>\n    <div class="row-btns"><button class="btn big" data-act="runcard-share">Share</button><a class="btn" href="${e}" download="clickscape-run.png">Download</a></div></div>`,
  ),
    (UI.runCardCanvas = t));
}
async function doShare() {
  const t = UI.runCardCanvas;
  t &&
    t.toBlob(async (t) => {
      const e = new File([t], "clickscape-run.png", { type: "image/png" });
      try {
        navigator.canShare?.({ files: [e] })
          ? await navigator.share({ files: [e], title: "My Clickscape run" })
          : toast("Sharing isn't supported here: long-press the image or tap Download.", "warn", 4e3);
      } catch (t) {}
    });
}
const BEST_SLOTS = ["weapon", "head", "body", "legs", "shield", "hands", "feet"];
function bestScore(t, e) {
  if (!t) return -1;
  const a = 0.5 * (t.def || 0);
  return "ranged" === e
    ? (t.ratk || 0) + 2 * (t.rstr || 0) + a
    : "magic" === e
      ? (t.matk || 0) + 3 * (t.mdmg || 0) + a
      : (t.atk || 0) + 1.2 * (t.str || 0) + a;
}
function equipBest() {
  const t = wclass();
  let e = 0;
  const a = toast;
  toast = () => {};
  try {
    for (const a of BEST_SLOTS) {
      const n = S.equip[a] ? ITEMS[S.equip[a]] : null,
        o = Object.keys(S.bank)
          .filter((e) => {
            const n = ITEMS[e];
            return (
              n?.slot === a &&
              have(e) &&
              !n.cosmetic &&
              reqOk(n.req) &&
              ("weapon" !== a || (n.wclass || "melee") === t) &&
              !("shield" === a && ITEMS[S.equip.weapon]?.twoHanded)
            );
          })
          .sort((e, a) => bestScore(ITEMS[a], t) - bestScore(ITEMS[e], t))[0];
      o && bestScore(ITEMS[o], t) > bestScore(n, t) + 0.01 && (equip(o), e++);
    }
  } finally {
    toast = a;
  }
  (recalc(),
    toast(
      e ? `⚡ Equipped ${e} better item${e > 1 ? "s" : ""} for ${t}.` : `⚡ You're already wearing your best ${t} gear.`,
      e ? "rare" : "",
      3500,
    ),
    (UI.force = !0),
    render());
}
((viewCharacter = ((t) =>
  function () {
    return t().replace(
      '<div class="char-stats">',
      `<button class="btn big equip-best" data-act="equip-best">⚡ Equip best ${wclass()} gear</button><div class="char-stats">`,
    );
  })(viewCharacter)),
  (VIEWS.character = ((t) =>
    function () {
      return rebrand(t());
    })(viewCharacter)));
const RECENT = {};
add = ((t) =>
  function (e, a = 1) {
    return (a > 0 && (RECENT[e] = now()), t.apply(this, arguments));
  })(add);
const SORTS = [
  ["", "Default"],
  ["value", "Value"],
  ["qty", "Amount"],
  ["name", "A–Z"],
];
function boot46() {
  (boot45(), (UI.force = !0), render());
}
((bankTiles = ((t) =>
  function () {
    const e = t();
    if (!UI.bankSort && !UI.bankNew) return e;
    const a = e.split(/(?=<button class="tile)/).filter((t) => t.startsWith('<button class="tile')),
      idOf = (t) => (t.match(/data-id="([^"]+)"/) || [])[1];
    let n = a.map((t) => [idOf(t), t.replace(/<div class="bank-h">[\s\S]*$/, "")]).filter(([t]) => t && ITEMS[t]);
    ((n = n.filter((t, e) => n.findIndex((e) => e[0] === t[0]) === e)),
      UI.bankNew && (n = n.filter(([t]) => now() - (RECENT[t] || 0) < 9e5)));
    const s = { value: (t) => -sellPrice(t) * have(t), qty: (t) => -have(t), name: (t) => ITEMS[t].name }[UI.bankSort];
    return (
      s
        ? n.sort((t, e) => {
            const a = s(t[0]),
              n = s(e[0]);
            return "string" == typeof a ? a.localeCompare(n) : a - n;
          })
        : UI.bankNew && n.sort((t, e) => (RECENT[e[0]] || 0) - (RECENT[t[0]] || 0)),
      n.map((t) => t[1]).join("") || '<p class="muted small" style="grid-column:1/-1">Nothing new in the last 15 minutes.</p>'
    );
  })(bankTiles)),
  (viewBank = ((t) =>
    function () {
      const e = SORTS.find((t) => t[0] === (UI.bankSort || "")) || SORTS[0];
      return t().replace(
        '<div class="chips">',
        `<div class="chips"><button class="chip ${UI.bankNew ? "on" : ""}" data-act="bank-new">🆕 New</button><button class="chip ${UI.bankSort ? "on" : ""}" data-act="bank-sort">↕ ${e[1]}</button>`,
      );
    })(viewBank)),
  (VIEWS.bank = ((t) =>
    function () {
      return rebrand(t());
    })(viewBank)),
  (viewSig = ((t) =>
    function () {
      return "bank" === UI.view ? t() + (UI.bankSort || "") + (UI.bankNew ? "N" : "") : t();
    })(viewSig)),
  document.addEventListener(
    "click",
    (t) => {
      const e = t.target.closest("[data-act]");
      if (!e) return;
      const a = e.dataset.act;
      if (("bank-new" === a && (t.stopImmediatePropagation(), (UI.bankNew = !UI.bankNew), (UI.force = !0), render()), "bank-sort" === a)) {
        t.stopImmediatePropagation();
        const e = SORTS.findIndex((t) => t[0] === (UI.bankSort || ""));
        ((UI.bankSort = SORTS[(e + 1) % SORTS.length][0]), (UI.force = !0), render());
      }
      ("runcard" === a && (t.stopImmediatePropagation(), shareRunCard()),
        "runcard-share" === a && (t.stopImmediatePropagation(), doShare()),
        "equip-best" === a && (t.stopImmediatePropagation(), equipBest()));
    },
    !0,
  ));
//# sourceURL=ext46.js
