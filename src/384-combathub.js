"use strict";
const CH_ICON = { fight: "⚔️", adv: "📖", train: "⛺" },
  chAdvRun = () => {
    try {
      return !!gbS().run;
    } catch (e) {
      return !1;
    }
  },
  chDoing = () => (S?.combat?.fighting ? "fight" : S?.camp?.self ? "train" : chAdvRun() ? "adv" : null),
  chWhat = (k) =>
    "fight" === k
      ? `fighting ${curMon()?.name || ""} in Wild Combat`.trim()
      : "train" === k
        ? `your ${TC_ST[S.camp.self]?.[1] || ""} training`
        : "adv" === k
          ? "your adventure"
          : "";
function chAsk(msg, yes) {
  (openModal(
    `<div class="cbh-ask"><h2>One thing at a time</h2><p>${msg}</p><div class="cbh-ask-b"><button class="btn big" data-act="cbh-yes">Go ahead</button><button class="btn" data-act="close">Cancel</button></div></div>`,
  ),
    (UI.chYes = yes));
}
function chHub() {
  const d = chDoing(),
    m = curMon(),
    chip = (ic, v, l) => `<span class="cbh-c">${ic} <b>${v}</b>${l ? ` ${l}` : ""}</span>`,
    T = (f, dflt = "") => {
      try {
        return f();
      } catch (e) {
        return dflt;
      }
    },
    bag = T(() => S.combat.bag || {}, {}),
    fC = [
      chip(
        "⚔️",
        T(() => combatLevel(), "?"),
        "combat level",
      ),
      chip("🎯", esc(m?.name || "none"), S.combat?.fighting ? "now" : "next"),
      chip("🍖", bag.id && bag.n ? `${bag.n}` : "0", bag.id ? esc(ITEMS[bag.id]?.name || "") : "food packed"),
    ],
    books = T(() => Object.keys(GB_LIB), []),
    ends = T(() => books.reduce((t, k) => t + Object.keys(gbBookState(k).codex?.ends || {}).length, 0), 0),
    endN = T(() => books.reduce((t, k) => t + (GB_LIB[k].endN || 0), 0), 0),
    aC = [
      chip("📚", books.length, 1 === books.length ? "book" : "books"),
      chip("🏁", `${ends}/${endN || "?"}`, "endings found"),
      chip("🧭", chAdvRun() ? "On the road" : "Not started", ""),
    ],
    c = T(() => TC(), {}),
    nTr = T(() => TC_STYLES.reduce((t, [k]) => t + c.cr[k].n, 0), 0),
    act = T(() => tcActive(), []),
    soon = act.length ? Math.min(...act.map((k) => c.cr[k].left)) : 0,
    tC = tcAny()
      ? [
          chip("👥", nTr, 1 === nTr ? "trainer" : "trainers"),
          chip("⚡", fmt(T(() => tcTotal(!1), 0)), "XP/h"),
          act.length ? chip("⏳", tcDur(soon), act.length > 1 ? `left (first of ${act.length})` : "left") : chip("⏸️", "No sessions", ""),
        ]
      : [chip("🔨", "Build a yard", "to start")];
  return `<div class="cbh-hub">${[
    [
      "fight",
      "wilds",
      "⚔️",
      "Wild Combat",
      S.combat?.fighting ? `Fighting <b>${esc(m?.name || "")}</b>` : "Ready to fight",
      fC,
      "Roam the wilds and hunt monsters for gear, coins and riddle boxes. The only place loot drops.",
    ],
    [
      "adv",
      "forest",
      "📖",
      "Adventures",
      chAdvRun() ? "An adventure is under way" : "Pick a story",
      aC,
      "Choose-your-path stories. Pack rations and torches: every road can win you treasure or cost you dearly.",
    ],
    [
      "train",
      "hills",
      "⛺",
      "Training camp",
      c.self
        ? `You: training <b>${TC_ST[c.self][1]}</b> · ${tcDur(c.selfLeft)} left`
        : tcAny()
          ? act.length
            ? `${act.length} crew${act.length > 1 ? "s" : ""} drilling`
            : "Trainers are resting"
          : "No yards yet",
      tC,
      "Book your trainers for a set session: they drill your combat skills even while you are away.",
    ],
    [
      "boss",
      "volcano",
      '<i class="gi gi-sk-bosshunter"></i>',
      "Boss Hunter",
      "Hands-on boss fights",
      T(() => bhChips(chip), []),
      "Block, dodge and strike in real time. Bosses change their tactics as they weaken.",
    ],
  ]
    .map(
      ([k, bk, ic, t, st, ch, fl]) =>
        `<button class="cbh-card ${d === k ? "cbh-on" : ""}" data-act="cbh-go" data-id="${k}" style="--cbh-bg:url(${artURL(`art/bk/${bk}.webp`)})">\n    <span class="cbh-top"><span class="cbh-ic">${ic}</span><span class="cbh-tx"><b>${t}</b><small>${st}</small></span>${d === k ? '<span class="cbh-badge">Active</span>' : '<span class="cbh-go">›</span>'}</span>\n    <span class="cbh-chs">${ch.join("")}</span><i class="cbh-fl">${fl}</i></button>`,
    )
    .join("")}</div>`;
}
(document.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="cbh-yes"]');
    if (!b) return;
    e.stopImmediatePropagation();
    const f = UI.chYes;
    UI.chYes = null;
    try {
      closeModal();
    } catch (x) {}
    try {
      f && f();
    } catch (x) {
      console.warn(x);
    }
    ((UI.force = !0), render());
  },
  !0,
),
  (startFight = ((o) =>
    function () {
      const args = arguments,
        self = this,
        other = OFF || S.combat?.fighting ? null : S.camp?.self ? "train" : null;
      if (!other || UI.chOk) return o.apply(this, arguments);
      chAsk(`Starting combat will stop ${chWhat(other)}. Go ahead?`, () => {
        ((S.camp.self = null), (UI.chOk = 1));
        try {
          o.apply(self, args);
        } finally {
          UI.chOk = 0;
        }
      });
    })(startFight)),
  (tcSelf = ((o) =>
    function (sk) {
      if (TC().self !== sk && tcYard(sk) >= 0 && !UI.chOk) {
        const other = S.combat?.fighting ? "fight" : chAdvRun() ? "adv" : null;
        if (other)
          return void chAsk(
            `Training here will stop ${chWhat(other)}${"adv" === other ? " (it waits where you left it)" : ""}. Go ahead?`,
            () => {
              UI.chOk = 1;
              try {
                (S.combat?.fighting && retreat(), o.call(this, sk));
              } finally {
                UI.chOk = 0;
              }
            },
          );
      }
      return o.apply(this, arguments);
    })(tcSelf)),
  (gbStart = ((o) =>
    function () {
      const args = arguments,
        self = this,
        other = S.combat?.fighting ? "fight" : S.camp?.self ? "train" : null;
      if (!other || UI.chOk) return o.apply(this, arguments);
      chAsk(`Starting an adventure will stop ${chWhat(other)}. Go ahead?`, () => {
        UI.chOk = 1;
        try {
          (S.combat?.fighting && retreat(), (S.camp.self = null), o.apply(self, args));
        } finally {
          UI.chOk = 0;
        }
      });
    })(gbStart)));
const chBack = (t) => `<div class="cbh-bar"><button class="btn small" data-act="cbh-go" data-id="">‹ Combat</button><b>${t}</b></div>`,
  chCost = (food, it) =>
    `<div class="tcz-cost"><span class="${tcStore() >= food ? "ok" : "no"}">🍖<b>${fmt(food)}</b></span>${Object.entries(it)
      .map(
        ([i, q]) =>
          `<span class="${have(i) >= q ? "ok" : "no"}" title="${esc(ITEMS[i]?.name || i)}">${itemIcon(i)}<b>${stk(have(i), q)}/${fmt(q)}</b></span>`,
      )
      .join("")}</div>`,
  chBar = (left, len) =>
    `<div class="tcz-pb"><i style="width:${Math.max(0, Math.min(100, 100 * (1 - left / Math.max(1, len))))}%"></i></div>`,
  chSeg = (act, list, on, sk, lab = (x) => (x < 1 ? "30m" : x + "h"), ok = () => !0) =>
    `<div class="tcz-seg">${list.map((x) => (ok(x) ? `<button class="${x === on ? "on" : ""}" data-act="${act}" ${sk ? `data-sk="${sk}"` : ""} data-h="${x}">${lab(x)}</button>` : `<button class="lock" data-act="tc-durlock" data-sk="${sk}" data-h="${x}">🔒${lab(x)}</button>`)).join("")}</div>`,
  chBedRecipe = (sk) => {
    // v14.83: the cheapest bed this yard accepts
    const ok = "function" == typeof bhBedOk ? bhBedOk(sk) : ["camp_bed_1"],
      a = ACTIONS[`fl_${ok[0] || "camp_bed_1"}`];
    return a
      ? Object.entries(a.inp || {})
          .map(([i, q]) => `${q} ${esc(ITEMS[i]?.name || i)}`)
          .join(" + ") + ` · Woodworking ${a.lvl}`
      : "";
  };
function chSess(sk) {
  const cr = TC().cr[sk];
  if (cr.left > 0)
    return `<div class="tcz-hero on"><div class="tcz-ht"><span>⏳</span><div><b>${tcDur(cr.left)}</b><small>left of ${tcDur(cr.len)} · +${fmt(tcRate(sk, !1))} XP/h</small></div><button class="tcz-link" data-act="tc-stop" data-sk="${sk}">Stop</button></div>${chBar(cr.left, cr.len)}</div>`;
  let h = UI.tcDur?.[sk] || 1;
  tcDurOk(sk, h) || (h = [...TC_DURS].reverse().find((x) => tcDurOk(sk, x)) || 1);
  const food = tcSessFood(sk, h),
    it = tcSessItems(sk, h),
    ok = cr.n > 0 && tcStore() >= food && Object.entries(it).every(([i, q]) => have(i) >= q);
  return `<div class="tcz-hero"><div class="tcz-lab">Book a session <small>runs on the real clock, even past your offline cap</small></div>${chSeg("tc-dur", TC_DURS, h, sk, void 0, (x) => tcDurOk(sk, x))}\n    ${cr.n ? chCost(food, it) : ""}\n    <button class="tcz-go" data-act="tc-start" data-sk="${sk}" data-h="${h}" ${ok ? "" : "disabled"}>${cr.n ? `▶ Start ${h}h · +${fmt(Math.round(tcRate(sk, !1) * h))} XP` : "Hire a trainer first"}</button></div>`;
}
function chSelf(sk) {
  const c = TC(),
    nm = TC_ST[sk][1],
    xph = fmt(tcRate(sk, !1, !0));
  if (c.self === sk)
    return `<div class="panel tcz-self on"><div class="tcz-ht"><span>🧍</span><div><b>${tcDur(c.selfLeft)}</b><small>you, training ${nm} · +${xph} XP/h</small></div><button class="tcz-link" data-act="tc-self" data-sk="${sk}">Leave</button></div>${chBar(c.selfLeft, c.selfLen)}</div>`;
  if (tcCr(sk).left > 0)
    return `<div class="panel tcz-self"><div class="tcz-lab">🧍 Train yourself <small>+${xph} XP/h</small></div><p class="small muted" style="margin:4px 0 0">Your crew is mid-session. One ${nm} session at a time: drill yourself when it ends.</p></div>`;
  const h = UI.tcSDur || 1,
    food = tcSelfFood(sk, h);
  return `<div class="panel tcz-self"><div class="tcz-lab">🧍 Train yourself <small>+${xph} XP/h · a fight ends it</small></div>\n    <div class="tcz-row">${chSeg("tc-sdur", TC_SDURS, h)}<button class="tcz-go sm" data-act="tc-self" data-sk="${sk}" ${tcStore() >= food ? "" : "disabled"}>Go · 🍖${fmt(food)}</button></div></div>`;
}
const chFood = () =>
  tcFoodHTML()
    .replace(
      '<div class="panel tc-food">',
      `<details class="panel tcz-fold tc-food" ${UI.tcFood ? "open" : ""} data-fold="tcFood"><summary>🐟 Food <small>${fmt(tcStore())} healing in the bank</small></summary><div>`,
    )
    .replace(/<\/div>$/, "</div></details>")
    .replace(/<b>🐟 Food<\/b><br>/, "");
function chTrain() {
  const c = TC();
  let sk = UI.tcSk && TC_ST[UI.tcSk] ? UI.tcSk : c.self || (TC_STYLES.find(([k]) => tcYard(k) >= 0) || TC_STYLES[0])[0];
  UI.tcSk = sk;
  const img = (k) => `<img src="${artURL(`art/ui/s_${k}.webp`)}" alt="">`,
    nTr = TC_STYLES.reduce((t, [k]) => t + c.cr[k].n, 0),
    act = tcActive(),
    ban = `<div class="tcz-ban" style="background-image:linear-gradient(90deg,rgba(10,8,4,.85),rgba(10,8,4,.25)),url(${artURL("art/bk/hills.webp")})">\n    <div><small>Camp total</small><b>${fmt(tcTotal(!1))}<i> XP/h</i></b></div>\n    <div class="tcz-bc"><span>👥 ${nTr}</span><span>⏳ ${act.length}/${TC_STYLES.filter(([k]) => tcYard(k) >= 0).length || 0} training</span>${c.self ? `<span>🧍 ${tcDur(c.selfLeft)}</span>` : ""}</div></div>`,
    tabs = `<div class="tcz-tabs">${TC_STYLES.map(([k, nm]) => {
      const Y = tcYard(k),
        cr = c.cr[k],
        st = Y < 0 ? "No yard" : cr.left > 0 ? `⏳ ${tcDur(cr.left)}` : cr.n ? "Resting" : "No crew";
      return `<button class="tcz-tab ${k === sk ? "on" : ""} ${Y < 0 ? "off" : ""} ${cr.left > 0 ? "run" : ""}" data-act="tcx-sk" data-id="${k}">${img(k)}<b>${nm}</b><small>${st}</small>${cr.left > 0 ? `<i style="width:${100 * (1 - cr.left / Math.max(1, cr.len))}%"></i>` : ""}${c.self === k ? "<em></em>" : ""}</button>`;
    }).join("")}</div>`,
    cr = c.cr[sk],
    [, nm] = TC_ST[sk],
    Y = cr.y;
  if (Y < 0)
    return `<div class="tcz">${ban}${tabs}<div class="panel tcz-card"><div class="tcz-head">${img(sk)}<div><b>${nm} yard</b><small>Not built yet</small></div></div>\n    <p class="tcz-p">Build the yard to hire ${nm} trainers. Book them for a session and they train ${nm} for you, even while you're away.</p>\n    <div class="tcz-lab">🔨 Build the yard</div>${tcNeedRow(TC_JOB("y", sk, 0)) || '<small class="muted">Opens with Carpentry.</small>'}</div>${chFood()}</div>`;
  const cap = tcCapN(sk),
    d = tcDrillOf(sk),
    dl = tcDrillLv(sk),
    ac = tcAdvCost(sk),
    L = LV[sk] || 1,
    beds = bhBedsN(sk),
    full = cr.n >= cap,
    cost = tcHireCost(sk, 1),
    canHire = !full && beds > 0 && S.coins >= cost,
    hire = full
      ? ""
      : beds
        ? `<button class="tcz-hire" data-act="tc-hire" data-sk="${sk}" data-id="1" ${canHire ? "" : "disabled"}>＋ Hire <span>🪙${fmt(cost)}</span><span>🛏️1</span></button>`
        : `<button class="tcz-hire" data-act="tc-beds" data-sk="${sk}">🛏️ Make a bed: ${bhBedNeed(sk)} ›</button>`,
    crew = `<div class="tcz-crew"><div class="tcz-cn"><b>${cr.n}<i>/${cap}</i></b><small>trainers</small></div>\n    <div class="tcz-cm"><div class="tcz-dots">${Array.from({ length: Math.min(cap, 20) }, (_, i) => `<i class="${i < cr.n ? "on" : ""}"></i>`).join("")}</div>${full ? "<small>Crew at full strength</small>" : `<small>🛏️ ${beds} bed${1 === beds ? "" : "s"} for this yard (${bhBedNeed(sk)}) · each hire uses one</small>`}</div>${hire}</div>\n    ${beds || full ? "" : `<div class="tcz-tip">🛏️ Trainers sleep in Camp Beds, built at the Woodworking bench. This yard needs ${bhBedNeed(sk)}: ${chBedRecipe(sk)}.</div>`}\n    ${full ? `<div class="tcz-tip">👥 Crew full. ${cap >= tcStarCap(sk) ? `More trainers come with ${esc(SKILLS[sk]?.name || "")} stars (+10 each).` : "Upgrade the yard (+2 room) or the off-hand stand (+1 room) to hire more."}</div>` : ""}`,
    drills = `<div class="tcz-lab">🎯 Drill ${L > dl ? `<small class="cb-red">your level ${L} is past it</small>` : ""}</div><div class="tcz-seg">${Array.from({ length: Y + 1 }, (_, k) => `<button class="${k === d ? "on" : ""}" data-act="tc-drill" data-sk="${sk}" data-id="${k}">${tcDrillName(k).replace(/^\w+ /, "")}<small>≤ ${tcCap(k)}</small></button>`).join("")}</div>`,
    adv =
      cr.adv > 0
        ? `<div class="tcz-adv on">⚡ Advanced drill · <b>${tcHrs(cr.adv)}</b> left</div>`
        : ac
          ? `<button class="tcz-adv" data-act="tc-adv" data-sk="${sk}">⚡ Advanced drill <small>2h · +${TC_ADV_UP} levels · ×${TC_ADV_X} XP</small><span>${Object.entries(
              ac,
            )
              .map(([i, q]) => `${itemIcon(i)}<b class="${have(i) >= q ? "" : "cb-red"}">${fmt(q)}</b>`)
              .join("")}</span></button>`
          : "",
    card = `<div class="panel tcz-card ${cr.left > 0 ? "run" : ""}"><div class="tcz-head">${img(sk)}<div><b>${nm} yard</b><small>${tcName(Y)}${cr.r >= 0 ? ` · offline +${Math.round(100 * TC_RACK_STEP * (cr.r + 1))}%` : ""}</small></div><span class="tcz-lv">Lv ${L}</span></div>\n    ${chSess(sk)}${crew}${drills}${adv}</div>`,
    R = cr.r,
    nY = TC_JOB("y", sk, Y + 1),
    nR = TC_JOB("r", sk, R + 1),
    row = (t, s2, body) => `<div class="tcz-up"><b>${t}</b><small>${s2}</small>${body}</div>`,
    ups = [
      ACTIONS[nY] && !ACTIONS[nY].retired
        ? row(`Yard → ${tcName(Y + 1)}`, `drill up to lv ${tcCap(Y + 1)} · room +2`, tcNeedRow(nY))
        : Y + 1 < TC_MAXL
          ? row(`Yard → ${tcName(Y + 1)}`, `opens at ★${tcStar(tcLvlMeta(Y + 1).m)} Carpentry`, "")
          : "",
      ACTIONS[nR] && !ACTIONS[nR].retired
        ? row(`Off-hand stand ${R + 2}`, `offline +${Math.round(100 * TC_RACK_STEP * (R + 2))}% · room +1`, tcNeedRow(nR))
        : "",
    ].filter(Boolean),
    upd = ups.length
      ? `<details class="panel tcz-fold" ${UI.tcUp ? "open" : ""} data-fold="tcUp"><summary>🔨 Upgrades <small>${ups.length} available</small></summary>${ups.join("")}</details>`
      : "",
    fd = chFood();
  return `<div class="tcz">${ban}${tabs}${card}${chSelf(sk)}${upd}${fd}</div>`;
}
function chAdv(raw) {
  const bar = `<div class="cbh-stock">${[
      ["Rations", Object.keys(ITEMS).filter((k) => /^gb_ration/.test(k))],
      ["Bedrolls", ["gb_bedroll", "gb_bedroll2"]],
      ["Torches", ["gb_torch"]],
      ["Rope", ["gb_rope"]],
      ["Lock picks", ["gb_pick_1", "gb_pick_2", "gb_pick_3"]],
    ]
      .map(([n, ids]) => {
        const id = ids.find((x) => ITEMS[x]) || ids[0],
          q = ids.reduce((t, x) => t + (have(x) || 0), 0);
        return `<span class="cbh-stk ${q ? "" : "cbh-zero"}">${ITEMS[id] ? itemIcon(id) : ""}<b>${fmt(q)}</b><small>${n}</small></span>`;
      })
      .join("")}</div>`,
    t = document.createElement("template");
  t.innerHTML = raw;
  const ev = t.content.querySelector(".cbx-events");
  return bar + (ev ? ev.outerHTML : '<p class="muted">No adventures yet.</p>');
}
function chWild(o, self, args) {
  UI.cbxEv = !1;
  const keep = { ctab: UI.ctab, region: UI.region },
    sec = UI.cbSec || "regions",
    R = (st) => {
      Object.assign(UI, st);
      const t = document.createElement("template");
      return ((t.innerHTML = o.apply(self, args)), t.content);
    };
  let reg = UI.region;
  if (!reg && "regions" === sec)
    try {
      reg = regionOf(curMon());
    } catch (e) {}
  const A = "regions" === sec ? R({ ctab: "monsters", region: null }) : null,
    B = R({ ctab: "monsters", region: reg || null }),
    C = R({ ctab: "setup", region: reg || null });
  ((UI.ctab = keep.ctab), (UI.region = reg || keep.region));
  const html = (el) => (el ? el.outerHTML : ""),
    secs = B.querySelector('[data-act="cb-sec"]')?.parentElement;
  let top;
  if ("regions" === sec && A) {
    const all = [...A.querySelectorAll('[data-act="reg-open"]')],
      lk = (x) => /Locked/.test(x.textContent) || x.disabled || x.classList.contains("locked");
    let shown = 0,
      hid = 0;
    const regs =
        all
          .map(
            (x) => (
              x.classList.toggle("on", x.dataset.id === reg),
              lk(x) && shown++ && !UI.wcAllReg && !/Event/.test(x.textContent) ? (hid++, "") : x.outerHTML
            ),
          )
          .join("") +
        (hid
          ? `<button class="btn small wc-more" data-act="wc-allreg">🔒 ${hid} more</button>`
          : UI.wcAllReg
            ? '<button class="btn small wc-more" data-act="wc-allreg">Hide locked</button>'
            : ""),
      page = B.querySelector(".cbr-page") || B.querySelector(".list")?.parentElement;
    (page?.querySelector('[data-act="reg-back"]')?.remove(),
      (top = `<div class="wc-cols"><div class="wc-regs">${regs}</div><div class="wc-mons">${html(page)}</div></div>`));
  } else {
    const body = B.querySelector(".cbx-body") || B;
    (body.querySelectorAll(".cbx-head").forEach((x) => x.remove()),
      (top = `<div class="wc-secbody">${[...body.children]
        .filter((x) => !x.classList.contains("cbx-dock") && !x.querySelector?.('[data-act="cb-sec"]'))
        .map(html)
        .join("")}</div>`));
  }
  const arena = B.querySelector(".arena"),
    strip = B.querySelector(".fight-strip"),
    fightBtn = B.querySelector('[data-act="fight"]'),
    fbRow = fightBtn?.parentElement;
  (fightBtn && fightBtn.remove(),
    B.querySelectorAll('[data-act="moninfo"]').forEach((x) => {
      x.closest(".mrow") || x.remove();
    }),
    fbRow && !fbRow.textContent.trim() && fbRow.remove());
  const m = curMon(),
    dr = (m?.drops || [])
      .slice()
      .sort((x, y) => y[1] - x[1])
      .slice(0, 6),
    drops = `<div class="wc-drops"><b>🧰 Drops <small>(${esc(m?.name || "")})</small></b><div class="wc-dgrid">${dr.map(([id, c]) => (ITEMS[id] ? `<span>${itemIcon(id)}<small>${c >= 1 ? "100%" : c >= 0.01 ? Math.round(100 * c) + "%" : "1/" + Math.round(1 / c)}</small></span>` : "")).join("")}</div><button class="btn small" data-act="moninfo" data-id="${m?.id || ""}">All drops ›</button></div>`,
    cs = [...C.querySelectorAll(".panel")].find((x) => x.querySelector('[data-act="kit-sw"]')),
    kits = cs ? [...cs.querySelectorAll('[data-act="kit-sw"]')].map(html).join("") : "",
    modes = cs ? [...cs.querySelectorAll('[data-act="style"]')].map(html).join("") : "";
  cs && (cs.querySelectorAll('[data-act="kit-sw"],[data-act="style"]').forEach((x) => x.remove()), cs.querySelector("h3")?.remove());
  const extra = cs && cs.textContent.trim().length > 4 ? `<div class="wc-opt">${cs.innerHTML}</div>` : "",
    oil = [...C.querySelectorAll(".panel")].find((x) => /Oils/.test(x.querySelector("h3")?.textContent || "")),
    food = [...C.querySelectorAll(".panel")].find((x) => /Food/.test(x.querySelector("h3")?.textContent || "")),
    gear = [...C.querySelectorAll(".panel")].find((x) => x.classList.contains("gear-sec")),
    loot = B.querySelector(".cbd-loot");
  arena?.querySelectorAll("*").forEach((x) => {
    0 === x.children.length && /Loot from your last kill shows here/.test(x.textContent) && x.remove();
  });
  const fight = `<div class="panel wc-fight">\n    <div class="wc-arena">${html(arena)}</div>\n    <div class="wc-go${S.combat.fighting ? " on" : ""}">${fightBtn ? fightBtn.outerHTML : ""}</div>\n    ${drops}${html(strip)}</div>`,
    setup = `<div class="wc-row"><div class="wc-box"><b>⚔️ Combat style</b><div class="wc-kits">${kits}</div></div><div class="wc-box"><b>🎯 Attack mode</b><div class="wc-modes">${modes}</div></div></div>\n    <div class="wc-box wc-opts"><b>⚙️ Options</b>${[food, oil, gear].filter(Boolean).map(html).join("") + extra}</div>`;
  return `<div class="wc">${fight}<div class="wc-box wc-pick"><b>🗺️ Choose a monster</b>${html(secs)}${top}</div>${setup}${html(loot)}</div>`;
}
(document.addEventListener(
  "toggle",
  (e) => {
    const d = e.target;
    d?.dataset?.fold && (UI[d.dataset.fold] = d.open);
  },
  !0,
),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="tc-durlock"]');
      b &&
        (e.stopImmediatePropagation(),
        toast(
          `⛺ ${b.dataset.h}h sessions need ${tcDurWhy(b.dataset.sk, +b.dataset.h)}. Longer sessions cost a little more per hour.`,
          "info",
          4e3,
        ));
    },
    !0,
  ),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="tc-beds"]');
      b &&
        (e.stopImmediatePropagation(),
        (UI.smTab ||= {}),
        (UI.smTab.fletch = "bh"),
        (UI.smSel ||= {}),
        (UI.smSel.fletch = `fl_${(b.dataset.sk && bhBedOk(b.dataset.sk)[0]) || "camp_bed_1"}`),
        (UI.skill = "fletching"),
        go("skill"),
        setTimeout(() => {
          try {
            openModal(roomList("fletch"));
          } catch (x) {}
        }, 60));
    },
    !0,
  ),
  (() => {
    const st = document.createElement("style");
    ((st.textContent =
      "\n.tcz{display:flex;flex-direction:column;gap:8px}\n.tcz-ban{display:flex;align-items:center;justify-content:space-between;gap:8px;border-radius:14px;background-size:cover;background-position:center 60%;padding:10px 12px;border:1px solid #8a6a2a;min-height:64px}\n.tcz-ban small{display:block;font-size:.65rem;opacity:.8;text-transform:uppercase;letter-spacing:.06em}.tcz-ban b{font-size:1.35rem;color:#ffd76a;text-shadow:0 2px 4px #000}.tcz-ban b i{font-style:normal;font-size:.75rem;color:#eee}\n.tcz-bc{display:flex;flex-direction:column;align-items:flex-end;gap:3px}.tcz-bc span{background:rgba(0,0,0,.6);border-radius:9px;padding:2px 8px;font-size:.7rem}\n.tcz-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}\n.tcz-tab{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px 7px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid #4a4030;color:inherit;min-width:0}\n.tcz-tab img{width:28px;height:28px;object-fit:contain}.tcz-tab b{font-size:.62rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tcz-tab small{font-size:.58rem;opacity:.75;white-space:nowrap}\n.tcz-tab.on{border-color:#e8c060;background:linear-gradient(180deg,rgba(232,192,96,.25),rgba(232,192,96,.05))}.tcz-tab.off:not(.on){opacity:.55}.tcz-tab.run small{color:#9be07a;opacity:1}\n.tcz-tab i{position:absolute;left:0;bottom:0;height:3px;background:#7ed957}.tcz-tab em{position:absolute;top:5px;right:5px;width:8px;height:8px;border-radius:50%;background:#5fd35f;box-shadow:0 0 6px #5fd35f}\n.tcz-card{border-radius:16px;padding:12px;border:1px solid #6a5530;display:flex;flex-direction:column;gap:10px}.tcz-card.run{border-color:#5fb84a}\n.tcz-head{display:flex;align-items:center;gap:10px}.tcz-head img{width:38px;height:38px}.tcz-head>div{flex:1;min-width:0}.tcz-head b{display:block;font-size:1.05rem}.tcz-head small{font-size:.72rem;opacity:.75}\n.tcz-lv{background:rgba(0,0,0,.4);border:1px solid #6a5530;border-radius:9px;padding:2px 8px;font-size:.75rem;font-weight:700}\n.tcz-p{font-size:.8rem;margin:0;opacity:.9}\n.tcz-hero{background:rgba(0,0,0,.28);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}.tcz-hero.on{background:linear-gradient(180deg,rgba(95,184,74,.18),rgba(0,0,0,.25));border:1px solid rgba(95,184,74,.5)}\n.tcz-ht{display:flex;align-items:center;gap:10px}.tcz-ht>span{font-size:1.5rem}.tcz-ht>div{flex:1;min-width:0}.tcz-ht b{display:block;font-size:1.4rem;line-height:1.1}.tcz-ht small{font-size:.72rem;opacity:.8}\n.tcz-pb{height:8px;border-radius:4px;background:rgba(0,0,0,.45);overflow:hidden}.tcz-pb i{display:block;height:100%;background:linear-gradient(90deg,#5fb84a,#a8e070)}\n.tcz-lab{font-size:.8rem;font-weight:700;color:#f0d890}.tcz-lab small{font-weight:400;color:#ccc;opacity:.7;margin-left:4px;font-size:.66rem}\n.tcz-seg{display:flex;gap:2px;background:rgba(0,0,0,.35);border-radius:10px;padding:2px;flex:1}.tcz-seg button{flex:1;display:flex;flex-direction:column;align-items:center;padding:6px 0;border-radius:8px;border:0;background:none;color:#ccc;font-weight:700;font-size:.78rem;min-width:0}.tcz-seg button small{font-weight:400;font-size:.58rem;opacity:.7}\n.tcz-seg button.lock{opacity:.45;font-size:.68rem}.tcz-seg button.on{background:linear-gradient(#ffe08a,#d89a20);color:#2a1a04}.tcz-seg button.on small{opacity:.85}\n.tcz-cost{display:flex;flex-wrap:wrap;gap:4px}.tcz-cost span{display:flex;align-items:center;gap:3px;background:rgba(0,0,0,.35);border-radius:8px;padding:2px 7px;font-size:.72rem}.tcz-cost .ico{width:20px;height:20px}.tcz-cost .ok b{color:#9be07a}.tcz-cost .no b{color:#ff8a7a}\n.tcz-go{width:100%;min-height:44px;border-radius:12px;font-weight:800;font-size:.95rem;background:linear-gradient(180deg,#7ed957,#3f9a2a);color:#0b2a06;border:2px solid #2d6e1e}.tcz-go:disabled{opacity:.45;filter:grayscale(.6)}.tcz-go.sm{width:auto;min-height:36px;padding:0 12px;font-size:.82rem;flex:none}\n.tcz-link{background:none;border:0;color:#ffd76a;font-weight:700;font-size:.75rem;text-decoration:underline;padding:2px 4px}\n.tcz-crew{display:flex;align-items:center;gap:10px}.tcz-cn{display:flex;flex-direction:column;align-items:center;min-width:44px}.tcz-cn b{font-size:1.3rem;line-height:1}.tcz-cn b i{font-style:normal;font-size:.8rem;opacity:.6}.tcz-cn small{font-size:.6rem;opacity:.7}\n.tcz-cm{flex:1;min-width:0}.tcz-cm small{font-size:.64rem;opacity:.75}.tcz-dots{display:flex;flex-wrap:wrap;gap:3px;margin-bottom:3px}.tcz-dots i{width:10px;height:10px;border-radius:50%;border:1px solid #6a5530;background:rgba(0,0,0,.4)}.tcz-dots i.on{background:#ffd76a;border-color:#d89a20;box-shadow:0 0 4px rgba(255,215,106,.6)}\n.tcz-hire{flex:none;display:flex;flex-direction:column;align-items:center;gap:0;padding:6px 10px;border-radius:10px;border:1px solid #8a5a10;background:linear-gradient(#ffd76a,#d89a20);color:#2a1a04;font-weight:800;font-size:.8rem}.tcz-hire span{font-size:.64rem;font-weight:600}.tcz-hire:disabled{opacity:.5;filter:grayscale(.6)}\n.tcz-tip{font-size:.7rem;background:rgba(232,192,96,.1);border:1px dashed rgba(232,192,96,.5);border-radius:10px;padding:6px 8px;line-height:1.35}\n.tcz-adv{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;padding:7px 10px;border-radius:10px;background:rgba(120,90,220,.14);border:1px solid #6a58b0;color:inherit;text-align:left;font-size:.8rem;font-weight:700}.tcz-adv small{font-weight:400;opacity:.75;font-size:.66rem}.tcz-adv span{margin-left:auto;display:flex;align-items:center;gap:3px}.tcz-adv .ico{width:20px;height:20px}\n.tcz-self{border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.tcz-self.on{border:1px solid #5fb84a}.tcz-row{display:flex;gap:6px;align-items:center}\n.tcz-fold{border-radius:14px;padding:10px 12px}.tcz-fold summary{cursor:pointer;font-weight:700;font-size:.85rem;list-style:none}.tcz-fold summary::after{content:'▾';float:right;opacity:.6}.tcz-fold[open] summary::after{content:'▴'}.tcz-fold summary small{font-weight:400;opacity:.7;font-size:.7rem;margin-left:6px}\n.tcz-up{padding:8px 0;border-top:1px solid rgba(255,255,255,.08);margin-top:6px}.tcz-up b{display:block;font-size:.82rem}.tcz-up small{font-size:.68rem;opacity:.75}.tcz-up .hx-needs{margin-top:5px}"),
      document.head.appendChild(st));
  })(),
  (VIEWS.combat = ((o) =>
    function () {
      (UI.cbxTr && ((UI.cbHub = "train"), (UI.cbxTr = !1)), !UI.cbHub && "function" == typeof tutOn && tutOn() && (UI.cbHub = "fight"));
      const k = UI.cbHub || "";
      try {
        if (!k) return chHub();
        if ("train" === k) return (tcSync(), chBack("⛺ Training camp") + chTrain());
        if ("boss" === k) return chBack('<i class="gi gi-sk-bosshunter"></i> Boss Hunter') + bhView();
        if ("adv" === k) {
          UI.cbxEv = !0;
          const raw = o.apply(this, arguments);
          return ((UI.cbxEv = !1), chBack("📖 Adventures") + chAdv(raw));
        }
        return chBack("⚔️ Wild Combat") + chWild(o, this, arguments);
      } catch (e) {
        return (console.warn("combat hub", e), o.apply(this, arguments));
      }
    })(VIEWS.combat)),
  (viewSig = ((o) =>
    function () {
      const s = o.apply(this, arguments);
      return "combat" === UI.view
        ? s + "|ch" + (UI.cbHub || "") + chDoing() + ("train" !== UI.cbHub && UI.cbHub ? "" : tcSig() + Math.floor(Date.now() / 6e4))
        : s;
    })(viewSig)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.("[data-act]");
      if (!b) return;
      const a = b.dataset.act;
      if ("cbh-go" === a) {
        e.stopImmediatePropagation();
        const to = b.dataset.id || "",
          d = chDoing(),
          open = () => {
            ((UI.cbHub = to), (UI.force = !0), render());
            const m = document.querySelector("main");
            m && (m.scrollTop = 0);
          },
          NM = { fight: "Wild Combat", adv: "Adventures", train: "the Training camp", boss: "Boss Hunter" },
          STOP = { fight: "Stop fighting", train: "Leave your yard", adv: "Put your adventure aside" };
        return to && d && d !== to
          ? void chAsk(`You're in ${NM[d]}. ${STOP[d]} and go to ${NM[to]}?`, () => {
              if ("fight" === d)
                try {
                  retreat();
                } catch (x) {}
              else "train" === d && (S.camp.self = null);
              open();
            })
          : open();
      }
      (("gocombat" !== a && "mon-go" !== a) || (UI.cbHub = "fight"), "tc-open" === a && (UI.cbHub = "train"));
    },
    !0,
  ),
  (go = ((o) =>
    function (v) {
      return (
        "combat" !== v ||
          "combat" === UI.view ||
          UI.chKeep ||
          (UI.cbHub = UI.cbHubNext || ("function" == typeof tutOn && tutOn() ? "fight" : "")),
        (UI.cbHubNext = ""),
        o.apply(this, arguments)
      );
    })(go)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="gocombat"],[data-act="tc-open"]');
      b && (UI.cbHubNext = "tc-open" === b.dataset.act ? "train" : "fight");
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      '.cbh-hub{display:flex;flex-direction:column;gap:14px;padding:6px 0}\n.cbh-hub{display:flex!important;flex-direction:column;gap:10px}\n.cbh-card{display:flex!important;flex-direction:column!important;justify-content:space-between;gap:8px;width:100%;min-height:calc((100dvh - 220px) / 4);padding:12px 14px;text-align:left;border-radius:16px;background:linear-gradient(90deg,rgba(14,12,8,.92) 0%,rgba(14,12,8,.7) 55%,rgba(14,12,8,.35) 100%),var(--cbh-bg) center/cover no-repeat;border:2px solid #6a5530;color:inherit;position:relative;overflow:hidden}\n.cbh-top{display:flex;align-items:center;gap:12px;width:100%}.cbh-top .cbh-tx{flex:1;min-width:0}.cbh-top .cbh-tx b{font-size:1.2rem;display:block}.cbh-top .cbh-tx small{font-size:.8rem;opacity:.9}.cbh-top .cbh-tx small b{display:inline!important;font-size:inherit!important;font-family:inherit!important}\n.cbh-chs{display:flex;flex-wrap:wrap;gap:5px}.cbh-c{background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:3px 8px;font-size:.72rem;color:#ddd}.cbh-c b{color:#ffd76a}\n.cbh-fl{font-style:italic;font-size:.75rem;opacity:.85;line-height:1.3;text-shadow:0 1px 2px #000}\n.cbh-card.cbh-on{box-shadow:0 0 0 2px var(--orange) inset,0 0 18px rgba(240,170,60,.25)}\n.cbh-ic{font-size:2.6rem;flex:none;width:64px;text-align:center}.cbh-tx{flex:1;display:flex;flex-direction:column;gap:3px}.cbh-tx b{font-size:1.35rem;font-family:var(--title-font,inherit)}.cbh-tx small{font-size:.9rem}.cbh-tx i{font-style:normal;font-size:.78rem;color:var(--muted)}\n.cbh-go{font-size:1.6rem;color:var(--orange)}.cbh-badge{background:var(--orange);color:#000;border-radius:10px;padding:2px 10px;font-weight:800;font-size:.75rem}\n.cbh-bar{display:flex;align-items:center;gap:10px;margin:0 0 8px}.cbh-bar b{font-size:1.1rem}\n.cbh-status .cbh-st-row{display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)}.cbh-st-row>span{font-size:1.4rem;width:30px;text-align:center}.cbh-st-row>div{flex:1}.cbh-st-row small{display:block;color:var(--muted)}\n.cbh-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.cbh-chip{font-size:.78rem;background:rgba(255,255,255,.06);border-radius:8px;padding:2px 8px}\n.cbh-stock{display:flex;gap:6px;overflow-x:auto;margin:0 0 10px;padding:6px;background:rgba(0,0,0,.25);border-radius:12px}.cbh-stk{flex:1;min-width:58px;display:flex;flex-direction:column;align-items:center;gap:1px}.cbh-stk .ico{width:30px;height:30px}.cbh-stk small{font-size:.65rem;color:var(--muted)}.cbh-zero{opacity:.45}\n.cbh-ask p{margin:8px 0 14px}.cbh-ask-b{display:flex;gap:8px}\n.cbx .cbx-menu{grid-template-columns:repeat(2,1fr)!important}\n.wc-cols{display:grid;grid-template-columns:30% 1fr;gap:6px;margin:8px 0}\n.wc-regs{display:flex;flex-direction:column;gap:6px}.wc-regs .cbr-reg{width:100%;display:flex;align-items:center;gap:6px;padding:8px;border-radius:12px;text-align:left}\n.wc-regs .cbr-reg.on{box-shadow:0 0 0 2px var(--orange) inset}.wc-regs .cbr-reg{padding:6px;font-size:.78rem;line-height:1.15}.wc-regs .cbr-reg small{display:block;font-size:.62rem}.wc-regs .cbr-ic{font-size:1.1rem;flex:none}\n.wc-mons{min-width:0}.wc-mons .mrow{padding:5px 6px;gap:6px}.wc-mons .fam-row{display:none}.wc-mons .ar-icon{width:34px;height:34px;font-size:1.6rem;flex:none}.wc-mons .mrow b,.wc-mons .mrow .ar-name{font-size:.9rem}.wc-mons .mrow small{font-size:.68rem}.wc-mons .reg-head,.wc-mons .cbr-head{margin-bottom:6px}\n.wc-fight{border:2px solid var(--orange);border-radius:16px;padding:8px}\n.wc-arena{min-width:0}.wc-arena .arena{margin:0}\n.wc-drops{background:rgba(0,0,0,.25);border-radius:12px;padding:6px 8px;display:flex;align-items:center;gap:8px;margin-top:8px}.wc-drops>b{flex:none;font-size:.8rem;max-width:74px;line-height:1.1}.wc-drops>.btn{flex:none}.wc-drops b small{opacity:.7;font-weight:400}\n.wc-dgrid{flex:1;display:flex;gap:4px;overflow-x:auto}.wc-dgrid span{display:flex;flex-direction:column;align-items:center}.wc-dgrid .ico{width:30px;height:30px}.wc-dgrid small{font-size:.65rem}\n.wc-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}\n.wc-box{background:rgba(255,255,255,.04);border:1px solid var(--edge2,#554);border-radius:12px;padding:8px;margin-top:8px}.wc-row .wc-box{margin-top:0}\n.wc-box>b{display:block;margin-bottom:6px;font-size:.85rem}\n.wc-kits,.wc-modes{display:flex;flex-wrap:wrap;gap:4px}.wc-kits .kit-btn{flex:1;min-width:0;padding:6px 2px;display:flex;flex-direction:column;align-items:center}.wc-kits .kit-btn small{display:none}.wc-kits .kit-btn b{font-size:.62rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.wc-modes .chip{flex:1 1 100%}\n.wc-opts .panel{margin:6px 0;padding:6px;background:transparent;border:none;box-shadow:none}\n.wc-go.on [data-act="fight"]{background:linear-gradient(180deg,#e0604a,#9a2a1a)!important;color:#fff!important;border-color:#6a1a10!important}.wc-go{margin-top:8px}.wc-more{width:100%;opacity:.8}.wc-regs .cbr-reg{overflow:hidden}.wc-regs .cbr-reg>*{min-width:0}.wc-regs .cbr-reg b,.wc-regs .cbr-reg span{overflow:hidden;text-overflow:ellipsis}.wc-fight .fight-strip{margin-top:8px}.wc-arena .bag-line{display:flex!important;align-items:center;gap:6px;flex-wrap:nowrap;font-size:.8rem;padding:4px 8px!important;margin:6px 0 0!important;background:rgba(0,0,0,.3);border-radius:10px;text-align:left!important}.wc-arena .bag-line small{display:none}.wc-arena .bag-line .btn{margin-left:auto;padding:2px 8px}.wc-arena .bag-line img,.wc-arena .bag-line .ico{width:18px;height:18px}.wc-arena .kill-loot:empty{display:none}\n.wc-arena .arena{display:grid!important;grid-template-columns:1fr 1fr;gap:6px;position:relative;padding:6px!important;min-height:0!important;height:auto!important}\n.wc-arena .arena>.fighter,.wc-arena .arena>.mstage{grid-row:1;margin:0!important;min-height:0!important;padding:0!important}\n.wc-arena .arena>.fighter{grid-column:1}.wc-arena .arena>.mstage{grid-column:2}\n.wc-arena .arena .f-stats{display:none}.wc-arena .cbx-card{padding:4px 6px!important;margin:0!important}.wc-arena .f-name{font-size:.8rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wc-arena .f-name small{font-size:.65rem}\n.wc-arena .hpbar{height:14px!important}.wc-arena .hpbar span{font-size:.65rem!important;line-height:14px}\n.wc-arena .arena>.b-scene,.wc-arena .arena>.kill-loot,.wc-arena .arena>.bag-line{grid-column:1/-1}\n.wc-arena .b-scene{height:150px!important;min-height:0!important;margin:0!important;border-radius:10px;overflow:hidden}\n.wc-arena .arena>.bag-line{margin:0!important}\n.wc-arena .cbx-scenebtn{position:absolute!important;right:12px!important;left:auto!important;top:auto!important;bottom:48px!important;height:auto!important;width:auto!important;grid-area:auto!important;z-index:3;font-size:.65rem!important;padding:2px 8px!important;writing-mode:horizontal-tb!important;background:rgba(0,0,0,.55)!important;border-radius:8px}\n.wc-arena .kill-loot{font-size:.75rem;margin:0!important}\n.wc-arena .fighter,.wc-arena .f-box{padding:4px 8px!important}.wc-arena .arena{padding:6px!important}.wc-arena .scene,.wc-arena .cbx-scene{max-height:150px;overflow:hidden}\n.wc-pick .cbx-sec-row,.wc-pick>div:first-of-type{gap:6px}.wc-pick [data-act="cb-sec"]{padding:4px 6px;min-height:0}.wc-pick [data-act="cb-sec"] img,.wc-pick [data-act="cb-sec"] .ic{width:20px;height:20px}\n.wc-opts .set-note,.wc-opts .panel:not(.gear-sec):not(.co-sec):not(.cb-sec){display:none}.wc-pick .cbx-sec,.wc-pick>div:first-of-type{margin-top:0}.wc-go [data-act="fight"]{width:100%;min-height:48px;font-size:1.2rem;display:flex;align-items:center;justify-content:center;gap:8px;flex-direction:row!important;background:linear-gradient(180deg,#7ed957,#3f9a2a);color:#082;border:2px solid #2d6e1e}'),
      document.head.appendChild(s));
  })(),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="wc-allreg"]');
      b && (e.stopImmediatePropagation(), (UI.wcAllReg = !UI.wcAllReg), (UI.force = !0), render());
    },
    !0,
  ),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="tcx-sk"]');
      b && (e.stopImmediatePropagation(), (UI.tcSk = b.dataset.id), (UI.force = !0), render());
    },
    !0,
  ),
  (() => {
    const st = document.createElement("style");
    ((st.textContent =
      "\n.tcx-ban{border-radius:16px;background-size:cover;background-position:center 60%;min-height:120px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;border:2px solid var(--orange,#d89a20);margin-bottom:8px}\n.tcx-bt small{display:block;color:#fff;font-size:.8rem;font-weight:600;text-shadow:0 1px 3px #000,0 0 6px #000;max-width:85%}\n.tcx-bs{display:flex;gap:6px;flex-wrap:wrap}.tcx-tm{margin-top:5px}.tcx-bs span{background:rgba(0,0,0,.6);border-radius:10px;padding:3px 8px;font-size:.75rem;color:#eee}.tcx-bs b{color:#ffd76a}\n.tcx-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}\n.tcx-tab{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid #554;color:inherit;min-width:0}\n.tcx-tab img{width:30px;height:30px;object-fit:contain}.tcx-tab b{font-size:.66rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tcx-tab small{font-size:.6rem;opacity:.75}\n.tcx-tab.on{background:linear-gradient(#ffe08a,#d89a20);color:#2a1a04;border-color:#8a5a10}.tcx-tab.off:not(.on){opacity:.6}\n.tcx-dot{position:absolute;top:4px;right:4px;width:9px;height:9px;border-radius:50%;background:#5fd35f;box-shadow:0 0 6px #5fd35f}\n.tcx-main{border:2px solid #554;border-radius:16px;padding:10px}.tcx-main.tcx-me{border-color:#5fd35f}\n.tcx-head{display:flex;align-items:center;gap:10px}.tcx-head img{width:40px;height:40px}.tcx-head b{display:block;font-size:1.05rem}.tcx-head small{opacity:.8;font-size:.75rem}\n.tcx-here{margin-left:auto;background:#2d6e1e;color:#dfd;border-radius:8px;padding:2px 8px;font-size:.7rem}\n.tcx-p{font-size:.85rem;margin:8px 0}\n.tcx-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:10px 0 4px;background:rgba(0,0,0,.25);border-radius:12px;padding:6px 2px}\n.tcx-st{display:flex;flex-direction:column;align-items:center;min-width:0}.tcx-st b{font-size:1rem}.tcx-st small{font-size:.6rem;opacity:.7;text-align:center}.tcx-st.hi b{color:#7ed957}\n.tcx-warn{background:rgba(200,120,20,.18);border:1px solid #a86a10;border-radius:10px;padding:5px 8px;font-size:.75rem;margin-top:6px}\n.tcx-sec{margin-top:10px}.tcx-sec h4,.tcx-ups h4{margin:0 0 6px;font-size:.85rem}\n.tcx-chips{display:flex;gap:5px;flex-wrap:wrap}.tcx-chip{display:flex;flex-direction:column;padding:5px 9px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid #554;color:inherit;font-size:.78rem;font-weight:700}.tcx-chip small{font-weight:400;font-size:.62rem;opacity:.75}.tcx-chip.on{background:linear-gradient(#ffe08a,#d89a20);color:#2a1a04;border-color:#8a5a10}\n.tcx-hire{display:grid;grid-template-columns:1.4fr 1fr;gap:6px;margin-bottom:4px}.tcx-hire .btn{display:flex!important;flex-direction:row!important;align-items:center;justify-content:center;gap:4px;white-space:nowrap;font-size:.85rem;padding:8px 4px;min-height:40px}.tcx-hire .btn img,.tcx-hire .btn .ico{width:16px;height:16px}.tcx-sec>small{font-size:.68rem}\n.tcx-adv{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;width:100%;margin-top:10px;padding:7px 9px;border-radius:12px;background:rgba(120,90,220,.15);border:1px solid #6a58b0;color:inherit;text-align:left;font-size:.82rem}.tcx-adv small{opacity:.75;font-size:.68rem}.tcx-adv.on{justify-content:center}\n.tcx-cost{margin-left:auto;display:flex;align-items:center;gap:3px}.tcx-cost .ico{width:20px;height:20px}\n.tcx-durs{display:flex;gap:4px;margin-bottom:6px}.tcx-dur{flex:1;padding:5px 0;border-radius:9px;border:1px solid #554;background:rgba(255,255,255,.05);color:inherit;font-weight:700;font-size:.8rem}.tcx-dur.on{background:linear-gradient(#ffe08a,#d89a20);color:#2a1a04;border-color:#8a5a10}\n.tcx-cost2{display:flex;flex-wrap:wrap;gap:4px}.tcx-ci{display:flex;align-items:center;gap:3px;background:rgba(0,0,0,.3);border-radius:8px;padding:2px 6px;font-size:.72rem}.tcx-ci .ico{width:22px;height:22px}.tcx-ci small{opacity:.7;font-size:.6rem}.tcx-ci.ok b{color:#8fe07a}.tcx-ci.no b{color:#ff8a7a}\n.tcx-sec h4 small,.tcx-self h4 small{font-weight:400;opacity:.7;font-size:.66rem;margin-left:4px}\n.tcx-pb{height:12px;border-radius:6px;background:rgba(0,0,0,.45);overflow:hidden;border:1px solid #554}.tcx-pb i{display:block;height:100%;background:linear-gradient(90deg,#5fb84a,#a8e070)}\n.tcx-sl{display:flex;align-items:center;justify-content:space-between;font-size:.78rem;margin-top:5px}\n.tcx-self{margin-top:8px;border-radius:16px;padding:10px}.tcx-self.on{border:2px solid #5fd35f}.tcx-self h4{margin:0 0 6px;font-size:.85rem}\n.tcx-go:disabled{opacity:.5;filter:grayscale(.5)}.tcx-go{width:100%;margin-top:10px;min-height:50px;border-radius:14px;font-size:1.1rem;font-weight:800;background:linear-gradient(180deg,#7ed957,#3f9a2a);color:#0b2a06;border:2px solid #2d6e1e}.tcx-go.on{background:linear-gradient(180deg,#e0604a,#9a2a1a);color:#fff;border-color:#6a1a10}\n.tcx-ups{border-radius:16px;padding:10px}.tcx-up{padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}.tcx-up:first-of-type{border-top:none}.tcx-up>div:first-child b{display:block;font-size:.85rem}.tcx-up>div:first-child small{font-size:.7rem;opacity:.75}\n.tcx-up .hx-needs{margin-top:5px}\n.tcx .tc-food{border-radius:16px}"),
      document.head.appendChild(st));
  })());
//# sourceURL=combathub.js
