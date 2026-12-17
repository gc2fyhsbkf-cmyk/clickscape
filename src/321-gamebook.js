const GB_PICK = [
    ["gb_pick_1", "Bronze Lock Pick", 6, "bronze"],
    ["gb_pick_2", "Ferrous Lock Pick", 10, "iron"],
    ["gb_pick_3", "Gold Lock Pick", 14, "gold"],
  ],
  gbPickOk = (P) => !(gbMods().noMetal || []).includes(P[3]);
(item("gb_pick_1", "Bronze Lock Pick", 3, { cat: "tool", emoji: "🔩" }),
  item("gb_pick_2", "Ferrous Lock Pick", 8, { cat: "tool", emoji: "🔩" }),
  item("gb_pick_3", "Gold Lock Pick", 20, { cat: "tool", emoji: "🔩" }),
  item("gb_rope", "Coil of Rope", 12, { cat: "tool", emoji: "🪢" }),
  item("gb_torch", "Pitch Torch", 6, { cat: "tool", emoji: "🔥" }));
{
  const mk = (id, base, name, lvl, inp, out) => {
    const b = ACTIONS[base];
    b &&
      (ACTIONS[id] = {
        ...b,
        id: id,
        name: name,
        lvl: lvl,
        _L: lvl,
        inp: inp,
        out: out,
        icon: Object.keys(out)[0],
        _supWas: void 0,
        _supK: void 0,
      });
  };
  (mk("a_gb_pick_1", "a_bronze_dagger", "Bronze Lock Picks", 4, { bronze_bar: 1 }, { gb_pick_1: 5 }),
    ACTIONS.a_iron_dagger &&
      mk("a_gb_pick_2", "a_iron_dagger", "Ferrous Lock Picks", ACTIONS.a_iron_dagger.lvl + 2, { iron_bar: 1 }, { gb_pick_2: 5 }),
    ACTIONS.a_gold_dagger &&
      mk("a_gb_pick_3", "a_gold_dagger", "Gold Lock Picks", ACTIONS.a_gold_dagger.lvl + 2, { gold_bar: 1 }, { gb_pick_3: 5 }),
    mk("cr_gb_rope", "cr_bowstring", "Twist Rope", 12, { bowstring: 3 }, { gb_rope: 1 }),
    mk("cr_gb_torch", "cr_bowstring", "Pitch Torches", 6, { logs: 1, flax: 1 }, { gb_torch: 2 }));
}
const GB_SACK = [
    [14, null],
    [22, { leather: 20, ball_of_wool: 10, coins: 5e3 }],
    [32, { leather: 60, wool_bolt: 10, coins: 4e4 }],
    [45, { otter_pelt: 20, wool_bolt: 30, coins: 25e4 }],
  ],
  gbS = () => {
    const g = (S.gb ||= {});
    return ((g.codex ||= { seen: {}, deaths: 0, ends: {}, runs: 0, bm: {} }), (g.sack ??= 0), g);
  },
  GB_NUM = (() => {
    const keys = Object.keys(GB_BOOK.s).filter((k) => k !== GB_BOOK.start);
    let seed = 7;
    const r = () => (seed = (9301 * seed + 49297) % 233280) / 233280;
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    const m = { [GB_BOOK.start]: 1 };
    return (keys.forEach((k, i) => (m[k] = i + 2)), m);
  })(),
  GB_TOTAL = Object.keys(GB_BOOK.s).length,
  d6 = () => 1 + Math.floor(6 * rnd()),
  gbStats = () => ({ skill: 6 + Math.floor(gbStyleLvl() / 9), stam: 12 + Math.floor((LV.health || 10) / 9) }),
  GB_MODE = { easy: { n: "Easy", sk: 0, st: 1, pay: 1, xp: 30 }, hard: { n: "Hard", sk: 6, st: 1.75, pay: 3, xp: 60 } },
  gbMode = () => GB_MODE[gbRun()?.mode || GB_UI.mode || "easy"],
  gbMods = () => GB_BOOK.mods || {},
  isFood = (id) => ITEMS[id]?.heal > 0,
  gbFoodHeal = (id) => Math.max(1, Math.round(Math.max(2, Math.min(6, Math.round(ITEMS[id].heal / 4))) * (gbMods().foodHeal ?? 1))),
  gbPackable = (id) => isFood(id) || /^gb_/.test(id) || "holy_water" === id,
  gbPicks = (p) =>
    Object.entries(p)
      .filter(([id]) => /^gb_pick/.test(id))
      .reduce((s, [, n]) => s + n, 0),
  gbPickCap = () => Math.floor(GB_SACK[gbS().sack][0] / 3),
  gbPackCount = (p) => Object.values(p).reduce((s, n) => s + n, 0);
let GB_UI = { msg: [], dice: null, packSel: {}, luckOn: !1, mode: "easy" };
function gbRun() {
  return gbS().run;
}
function gbStart(from) {
  const g = gbS(),
    st = gbStats(),
    pk = GB_UI.packSel;
  for (const [id, n] of Object.entries(pk)) {
    const k = Math.min(n, have(id));
    (k > 0 && remove(id, k), (pk[id] = k));
  }
  const luck = 6 + d6();
  ((g.run = {
    mode: GB_UI.mode,
    sec: from || GB_BOOK.start,
    stam: st.stam,
    stam0: st.stam,
    skill: st.skill,
    luck: luck,
    luck0: luck,
    gold: 5,
    pack: Object.fromEntries(Object.entries(pk).filter(([, n]) => n > 0)),
    items: {},
    flags: {},
    tries: {},
    fight: null,
    done: {},
  }),
    g.codex.runs++,
    (GB_UI.packSel = {}),
    (GB_UI.msg = []),
    from && from !== GB_BOOK.start && gbBookmarkState(g.run, from),
    gbEnter(g.run.sec, !0));
}
function gbBookmarkState(r, k) {
  ("dawn" === k && ((r.items.pass = 1), (r.flags.crane = 1), (r.flags.readyleave = 1)),
    "swampedge" === k && (r.flags.twist = 1),
    "merecross" === k && ((r.flags.twist = 1), (r.flags.path = 1)));
}
function gbEnter(k, first) {
  const r = gbRun(),
    S2 = GB_BOOK.s[k];
  if (!r || !S2) return;
  r.sec = k;
  const cx = gbS().codex;
  ((cx.seen[k] = 1), ("dawn" !== k && "swampedge" !== k && "merecross" !== k) || (cx.bm[k] = 1));
  const m = first ? [] : GB_UI.msg;
  if (!r.done[k]) {
    ((r.done[k] = 1),
      S2.stam &&
        ((r.stam = Math.max(0, Math.min(r.stam0, r.stam + S2.stam))), m.push(S2.stam > 0 ? `+${S2.stam} Stamina` : `${S2.stam} Stamina`)),
      S2.luck && ((r.luck += S2.luck), (r.luck0 = Math.max(r.luck0, r.luck)), m.push(`+${S2.luck} Luck`)),
      S2.skill && ((r.skill += S2.skill), m.push(`+${S2.skill} Skill`)),
      S2.gold && ((r.gold += S2.gold), m.push(`+${S2.gold} gold`)));
    for (const i of S2.give || []) ((r.items[i] = 1), m.push(`Found: ${GB_BOOK.items[i][1]} ${GB_BOOK.items[i][0]}`));
    for (const i of S2.take || []) delete r.items[i];
    for (const f of S2.set || []) r.flags[f] = 1;
  }
  if (((GB_UI.msg = m), S2.fight)) {
    const M2 = gbMode(),
      st = Math.round(S2.fight.st * M2.st);
    r.fight = { ...S2.fight, sk: S2.fight.sk + M2.sk, st: st, hp: st, log: [] };
  }
  return r.stam <= 0 ? gbDie() : S2.end ? gbEnd(S2.end) : ((UI.force = !0), void render());
}
function gbDie() {
  const g = gbS();
  (g.codex.deaths++,
    (g.last = { dead: !0, sec: g.run?.sec, lost: g.run?.pack }),
    (g.run = null),
    (GB_UI.msg = []),
    (UI.force = !0),
    render());
}
const GB_END = {
  chapter1: { name: "Chapter one: the swamp gate", first: { coins: 2500 }, again: { coins: 500 } },
  chapter2: { name: "Chapter two: the road to Punish", first: { coins: 6e3 }, again: { coins: 1200 } },
  kill: { name: "Ending: the Witch is slain", first: { coins: 15e3, item: "gb_crowblade" }, again: { coins: 3e3 } },
  cure: { name: "Ending: Agnes Wren remembered (the true ending)", first: { coins: 25e3, item: "gb_witchbane" }, again: { coins: 5e3 } },
  pact: { name: "Ending: the witch's bargain", first: { coins: 15e3, item: "gb_crowcharm" }, again: { coins: 3e3 } },
};
{
  const base = ITEMS.amulet_of_strength || ITEMS.gold_necklace,
    mk = (id, name, extra) => {
      ITEMS[id] = { ...(base || {}), id: id, name: name, value: 5e3, cat: "gear", slot: "neck", emoji: "📿", req: {}, _req: {}, ...extra };
    };
  (mk("gb_crowblade", "Crowblade Pendant", { str: 6, rstr: 6, mdmg: 3, atk: 4 }),
    mk("gb_witchbane", "Witchbane Locket", { atk: 6, str: 4, def: 6, rstr: 4, mdmg: 3 }),
    mk("gb_crowcharm", "Witch's Crow Charm", { mdmg: 6, matk: 8, def: 2 }));
}
function gbEnd(e) {
  const g = gbS(),
    r = g.run,
    E = GB_END[e] || { name: e, first: {}, again: {} };
  g.codex.ends[e];
  g.codex.ends[e] = (g.codex.ends[e] || 0) + 1;
  const M2 = GB_MODE[r.mode || "easy"],
    ek = `${e}:${r.mode || "easy"}`,
    first2 = !g.codex.ends[ek];
  g.codex.ends[ek] = (g.codex.ends[ek] || 0) + 1;
  const rew = first2 ? E.first : E.again,
    coins = Math.round(((rew.coins || 0) + 50 * r.gold) * M2.pay);
  (coins && gainCoins(coins), rew.item && ITEMS[rew.item] && add(rew.item, 1));
  for (const [id, n] of Object.entries(r.pack)) n > 0 && add(id, n);
  ((g.last = {
    item: rew.item,
    end: e,
    name: `${E.name} (${M2.n})`,
    coins: coins,
    gold: r.gold,
    first: first2,
    back: r.pack,
    seen: Object.keys(g.codex.seen).length,
  }),
    (g.run = null),
    (GB_UI.msg = []),
    (UI.force = !0),
    render());
}
function gbHasTool(r, t) {
  return "food" === t
    ? Object.keys(r.pack).some((id) => r.pack[id] > 0 && isFood(id))
    : "pick" === t
      ? Object.keys(r.items).some((i) => GB_BOOK.items[i]?.[3]?.pick) || GB_PICK.some((P) => r.pack[P[0]] > 0 && gbPickOk(P))
      : (r.pack[t] || 0) > 0;
}
function gbUseTool(r, t) {
  if ("food" === t) {
    const id = Object.keys(r.pack)
      .filter((x) => r.pack[x] > 0 && isFood(x))
      .sort((a, b) => ITEMS[a].heal - ITEMS[b].heal)[0];
    return void (id && r.pack[id]--);
  }
  r.pack[t] > 0 && r.pack[t]--;
}
function gbChoiceState(r, c) {
  if (c.need && !r.flags[c.need]) return "hide";
  if (c.not && r.flags[c.not]) return "hide";
  if (c.has && !r.items[c.has]) return "hide";
  if ((c.has2 && !r.items[c.has2]) || (c.has3 && !r.items[c.has3])) return "hide";
  if (c.tool && !gbHasTool(r, c.tool)) return `needs ${"food" === c.tool ? "food" : ITEMS[c.tool]?.name || c.tool}`;
  if (c.gold && r.gold < c.gold) return `needs ${c.gold} gold`;
  if (c.pick) {
    if ((r.tries[c.pick] || 0) >= 3) return "jammed";
    if (!gbHasTool(r, "pick")) return "needs lock picks";
  }
  return "";
}
function gbRoll2() {
  const a = d6(),
    b = d6();
  return [a, b, a + b];
}
function gbChoose(i, arg) {
  const r = gbRun(),
    c = GB_BOOK.s[r.sec].c[i];
  if (c && !gbChoiceState(r, c)) {
    if (((GB_UI.dice = null), (GB_UI.msg = []), c.gold && (r.gold -= c.gold), c.tool && c.use && gbUseTool(r, c.tool), c.luck)) {
      const [a, b, t] = gbRoll2(),
        ok = t <= r.luck;
      return (
        r.luck--,
        (GB_UI.dice = { a: a, b: b, t: t, need: `≤ ${r.luck + 1}`, ok: ok, what: "Test your Luck" }),
        gbEnter(ok ? c.luck[0] : c.luck[1]),
        gbKeepDice()
      );
    }
    if (c.skill) {
      const [a, b, t] = gbRoll2(),
        ok = t <= r.skill;
      return (
        (GB_UI.dice = { a: a, b: b, t: t, need: `≤ ${r.skill}`, ok: ok, what: "Test your Skill" }),
        gbEnter(ok ? c.skill[0] : c.skill[1]),
        gbKeepDice()
      );
    }
    if (c.pick) {
      const bi = Object.keys(r.items).find((i) => GB_BOOK.items[i]?.[3]?.pick && (arg === i || !arg)),
        P = bi
          ? [bi, GB_BOOK.items[bi][0], GB_BOOK.items[bi][3].pick, "", 1]
          : GB_PICK.find((x) => x[0] === arg && r.pack[x[0]] > 0 && gbPickOk(x)) ||
            GB_PICK.slice()
              .reverse()
              .find((x) => r.pack[x[0]] > 0 && gbPickOk(x));
      if (!P) return;
      (P[4] || r.pack[P[0]]--, (r.tries[c.pick] = (r.tries[c.pick] || 0) + 1));
      const roll = 1 + Math.floor(20 * rnd()),
        ok = roll <= P[2];
      return (
        (GB_UI.dice = { d20: roll, need: `≤ ${P[2]} with the ${P[1]}`, ok: ok, what: `Pick the lock (try ${r.tries[c.pick]} of 3)` }),
        ok
          ? (gbEnter(c.to), gbKeepDice())
          : ((GB_UI.msg = [
              `${P[4] ? `The ${P[1]} slips, but holds.` : `The ${P[1]} snaps.`}${r.tries[c.pick] >= 3 ? " The lock is jammed now. Somebody in this story must have the key." : ""}`,
            ]),
            (UI.force = !0),
            render())
      );
    }
    gbEnter(c.to);
  }
}
let GB_DICE_KEEP = null;
const gbKeepDice = () => {
  GB_DICE_KEEP = GB_UI.dice;
};
function gbAttack() {
  const r = gbRun(),
    F = r?.fight;
  if (!F) return;
  GB_UI.msg = [];
  const [a, b, you] = gbRoll2(),
    [c, d, them] = gbRoll2(),
    yt = you + r.skill,
    tt = them + F.sk;
  let line = `You ${yt} (${a}+${b}+${r.skill}) vs ${F.n} ${tt} (${c}+${d}+${F.sk}): `;
  const luck = GB_UI.luckOn && r.luck > 0;
  let lt = "";
  if (yt > tt) {
    let dmg = 2;
    if (luck) {
      const [, , l] = gbRoll2(),
        ok = l <= r.luck;
      (r.luck--, (dmg = ok ? 4 : 1), (lt = ok ? " Lucky!" : " Unlucky."));
    }
    ((F.hp -= dmg), (line += `you hit for ${dmg}.${lt}`));
  } else if (tt > yt) {
    let dmg = 2;
    if (luck) {
      const [, , l] = gbRoll2(),
        ok = l <= r.luck;
      (r.luck--, (dmg = ok ? 1 : 3), (lt = ok ? " Lucky!" : " Unlucky."));
    }
    ((r.stam -= dmg), (line += `you take ${dmg}.${lt}`));
  } else line += "you parry each other.";
  if (
    ((GB_UI.luckOn = !1),
    F.log.unshift(line),
    (F.log.length = Math.min(F.log.length, 4)),
    (GB_UI.dice = { a: a, b: b, c: c, d: d, fight: 1 }),
    r.stam <= 0)
  )
    return gbDie();
  if (F.hp <= 0) {
    try {
      const xp = F.st * gbMode().xp,
        sty = kitActive?.() || "melee";
      (gainXP("ranged" === sty ? "ranged" : "magic" === sty ? "magic" : "attack", xp), gainXP("health", xp / 3));
    } catch (x) {}
    const w = F.win;
    ((r.fight = null), (GB_UI.msg = [`You defeated the ${F.n}!`]));
    const m = GB_UI.msg;
    return (gbEnter(w), void (GB_UI.msg = m.concat(GB_UI.msg)));
  }
  ((UI.force = !0), render());
}
function gbFlee() {
  const r = gbRun(),
    F = r?.fight;
  if (!F?.flee) return;
  r.stam -= 2;
  const to = F.flee;
  if (((r.fight = null), r.stam <= 0)) return gbDie();
  (gbEnter(to), GB_UI.msg.unshift("You flee, taking a wound as you go (−2 Stamina)."));
}
function gbEat(id) {
  const r = gbRun();
  if (!r || r.fight || !(r.pack[id] > 0) || !isFood(id)) return;
  const h = gbFoodHeal(id);
  (r.pack[id]--,
    (r.stam = Math.min(r.stam0, r.stam + h)),
    (GB_UI.msg = [`You eat the ${ITEMS[id].name}: +${h} Stamina.`]),
    (UI.force = !0),
    render());
}
const gbStatBar = (r) =>
  `<div class="gb-stats"><span>⚔️ Skill <b>${r.skill}</b></span><span>❤️ Stamina <b>${r.stam}</b>/${r.stam0}</span><span>🍀 Luck <b>${r.luck}</b></span><span>🪙 <b>${r.gold}</b></span></div>`;
function gbDiceHTML(D) {
  if (!D) return "";
  const P = ["", "4", "0 8", "0 4 8", "0 2 6 8", "0 2 4 6 8", "0 2 3 5 6 8"],
    die = (n) =>
      `<i class="gb-die">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => `<u class="${P[n].split(" ").includes(String(j)) ? "on" : ""}"></u>`).join("")}</i>`;
  return D.fight
    ? `<div class="gb-dice gb-fd"><span>You</span>${die(D.a)}${die(D.b)}<em>vs</em>${die(D.c)}${die(D.d)}<span>Foe</span></div>`
    : D.d20
      ? `<div class="gb-dice ${D.ok ? "ok" : "bad"}"><small>${D.what}</small><b class="gb-d20">${D.d20}</b><small>needed ${D.need}: ${D.ok ? "success" : "failed"}</small></div>`
      : `<div class="gb-dice ${D.ok ? "ok" : "bad"}"><small>${D.what}</small>${die(D.a)}${die(D.b)} = <b>${D.t}</b><small>needed ${D.need}: ${D.ok ? "success" : "failed"}</small></div>`;
}
function gbPackHTML(r) {
  const ids = Object.keys(r.pack).filter((id) => r.pack[id] > 0),
    its = Object.keys(r.items);
  return `<details class="gb-pack"><summary>🎒 Pack (${gbPackCount(r.pack)}) · Book items (${its.length})</summary>\n    <div class="gb-packl">${ids.map((id) => `<span class="gb-pi">${itemIcon(id)}<b>${fmt(r.pack[id])}</b> ${ITEMS[id].name}${isFood(id) && !r.fight ? ` <button class="btn small" data-act="gb-eat" data-id="${id}">Eat +${gbFoodHeal(id)}</button>` : ""}</span>`).join("") || '<small class="muted">Empty.</small>'}</div>\n    ${its.length ? `<div class="gb-items">${its.map((i) => `<span title="${esc(GB_BOOK.items[i][2])}">${GB_BOOK.items[i][1]} ${GB_BOOK.items[i][0]}</span>`).join("")}</div>` : ""}</details>`;
}
function gbPageHTML() {
  const r = gbRun(),
    k = r.sec,
    S2 = GB_BOOK.s[k],
    D = GB_DICE_KEEP || GB_UI.dice;
  GB_DICE_KEEP = null;
  let body = `<p>${S2.t}</p>`;
  if (r.fight) {
    const F = r.fight;
    body += `<div class="gb-fight"><div class="gb-foe"><b>${F.n.toUpperCase()}</b><span>SKILL ${F.sk} · STAMINA ${Math.max(0, F.hp)}/${F.st}</span></div>${gbDiceHTML(D)}${F.log.map((l, i) => `<small class="${i ? "muted" : ""}">${l}</small>`).join("")}\n      <div class="gb-ch"><button class="btn big" data-act="gb-atk">⚔️ Attack round</button><label class="gb-luck"><input type="checkbox" data-gbluck ${GB_UI.luckOn ? "checked" : ""} ${r.luck > 0 ? "" : "disabled"}> Test your Luck on this round's hit</label>${F.flee ? '<button class="btn ghost" data-act="gb-flee">Flee (−2 Stamina)</button>' : ""}</div></div>`;
  } else {
    const ch = (S2.c || [])
      .map((c, i) => {
        const st = gbChoiceState(r, c);
        if ("hide" === st) return "";
        const tag = c.luck
          ? " <small>🍀 test Luck</small>"
          : c.skill
            ? " <small>⚔️ test Skill</small>"
            : c.pick
              ? ` <small>🔩 pick the lock · ${3 - (r.tries[c.pick] || 0)} tries left</small>`
              : c.tool
                ? ` <small>${c.use ? "uses" : "with"} ${"food" === c.tool ? "food" : ITEMS[c.tool]?.name}</small>`
                : c.has
                  ? ` <small>${GB_BOOK.items[c.has][1]}</small>`
                  : c.gold
                    ? ` <small>🪙 ${c.gold}</small>`
                    : "";
        if (st) return `<button class="gb-c off" disabled>${c.t}${tag}<em>${st}</em></button>`;
        if (c.pick) {
          const bk = Object.keys(r.items)
              .filter((x) => GB_BOOK.items[x]?.[3]?.pick)
              .map(
                (x) =>
                  `<button class="btn small" data-act="gb-ch" data-i="${i}" data-arg="${x}">${GB_BOOK.items[x][1]} ${GB_BOOK.items[x][0]} (${5 * GB_BOOK.items[x][3].pick}%, never breaks)</button>`,
              ),
            ps = GB_PICK.filter((P) => r.pack[P[0]] > 0 && gbPickOk(P));
          return `<div class="gb-c gb-cpick"><span>${c.t}${tag}</span>${bk.join("")}${ps.map(([id, n, ch2]) => `<button class="btn small" data-act="gb-ch" data-i="${i}" data-arg="${id}">${n} (${5 * ch2}%) ×${r.pack[id]}</button>`).join("")}</div>`;
        }
        return `<button class="gb-c" data-act="gb-ch" data-i="${i}">${c.t}${tag}</button>`;
      })
      .join("");
    body += gbDiceHTML(D) + `<div class="gb-chs">${ch}</div>`;
  }
  return `<div class="gb-book"><div class="gb-top"><b>${GB_BOOK.title}</b><span class="gb-num">${GB_NUM[k]}</span></div>${gbStatBar(r)}\n    ${GB_UI.msg.length ? `<div class="gb-msg">${GB_UI.msg.map((m) => `<span>${m}</span>`).join("")}</div>` : ""}\n    <div class="gb-page">${body}</div>${gbPackHTML(r)}\n    <button class="gb-quit" data-act="gb-quit">Abandon the adventure (your pack is lost)</button></div>`;
}
function gbLobbyHTML() {
  const g = gbS(),
    st = gbStats(),
    cap = GB_SACK[g.sack][0],
    sel = GB_UI.packSel,
    used = gbPackCount(sel),
    cx = g.codex,
    L = g.last,
    last = L
      ? L.dead
        ? `<div class="gb-last dead"><b>☠️ You died</b> at section ${GB_NUM[L.sec] || "?"}. Your pack was lost.${
            Object.keys(L.lost || {}).length
              ? ` (${Object.entries(L.lost)
                  .map(([id, n]) => `${n} ${ITEMS[id]?.name}`)
                  .join(", ")})`
              : ""
          }</div>`
        : `<div class="gb-last"><b>📕 ${L.name}</b>${L.first ? " · first time!" : ""}${L.item ? `<br>Reward: ${ITEMS[L.item]?.name}` : ""}<br>+🪙${fmt(L.coins)} (incl. ${L.gold} gold carried home ×50). Unused pack returned to the bank.</div>`
      : "",
    rows = Object.keys(S.bank)
      .filter((id) => S.bank[id] > 0 && ITEMS[id] && gbPackable(id))
      .sort((a, b) => isFood(b) - isFood(a) || ITEMS[a].name.localeCompare(ITEMS[b].name))
      .map(
        (id) =>
          `<div class="gb-prow">${itemIcon(id)}<span>${ITEMS[id].name}<small>${isFood(id) ? `+${gbFoodHeal(id)} Stamina` : id.startsWith("gb_pick") ? `opens locks on ${5 * GB_PICK.find((p) => p[0] === id)[2]}%` : "gb_rope" === id ? "kept, opens climbs" : "gb_torch" === id ? "used up, burns things" : "gb_bedroll" === id ? "used up, makes camp (a save)" : "used up, blesses"} · bank ${fmt(have(id))}</small></span><button class="btn small ghost" data-act="gb-p" data-id="${id}" data-n="-1">−</button><b>${sel[id] || 0}</b><button class="btn small" data-act="gb-p" data-id="${id}" data-n="1" ${used >= cap ? "disabled" : ""}>+</button></div>`,
      )
      .join(""),
    nx = GB_SACK[g.sack + 1],
    sackUp = nx
      ? `<div class="gb-sack"><span>🎒 Adventure sack: ${cap} slots → ${nx[0]}</span><small>${Object.entries(nx[1])
          .map(([k, v]) => ("coins" === k ? `🪙${fmt(v)}` : `${v} ${ITEMS[k]?.name || k} (${fmt(have(k))})`))
          .join(
            " · ",
          )}</small><button class="btn small" data-act="gb-sack" ${Object.entries(nx[1]).every(([k, v]) => ("coins" === k ? S.coins >= v : have(k) >= v)) ? "" : "disabled"}>Upgrade</button></div>`
      : "",
    bms = [
      ["start", "From the beginning"],
      ...(cx.bm.dawn ? [["dawn", "Bookmark: dawn at the docks"]] : []),
      ...(cx.bm.swampedge ? [["swampedge", "Bookmark: the swamp gate"]] : []),
      ...(cx.bm.merecross ? [["merecross", "Bookmark: the signpost at Punish"]] : []),
    ];
  return `<div class="gb-book gb-lobby"><div class="gb-cover"><h2>${GB_BOOK.title}</h2><small>Four chapters · three endings · ${Object.keys(cx.seen).length}/${GB_TOTAL} sections found · ${cx.runs} runs · ${cx.deaths} deaths</small></div>\n    ${last}\n    <p class="small">Friday night in Millbrook. Someone is cursing the town: rotten crops, a black well, children who won't wake. They call her the Witch of Punish.</p>\n    <div class="gb-stats"><span>⚔️ Skill <b>${st.skill}</b> <small>6 + style level ${gbStyleLvl()} ÷ 9</small></span><span>❤️ Stamina <b>${st.stam}</b> <small>12 + Health ÷ 9</small></span><span>🍀 Luck <b>7–12</b> <small>one die + 6</small></span></div>\n    <div class="gb-modes">${Object.entries(
    GB_MODE,
  )
    .map(([k, M2]) => `<button class="btn small ${GB_UI.mode === k ? "" : "ghost"}" data-act="gb-mode" data-m="${k}">${M2.n}</button>`)
    .join(
      "",
    )}<small>${"hard" === GB_UI.mode ? "Every enemy +6 Skill and ×1.75 Stamina. Rewards ×3, fight XP ×2." : "The book as written. Each fight won gives combat XP."}</small></div>\n    <h3>Pack your sack <small>${used}/${cap} · lock picks ${gbPicks(sel)}/${gbPickCap()}</small></h3><p class="muted small">Food heals Stamina. Lock picks (Smithing), rope and torches (Crafting) and holy water open other paths. If you die, everything you packed is lost; unused items come home if you finish.</p>\n    <div class="gb-plist">${rows || '<small class="muted">Nothing packable in your bank: cook some food, or make lock picks, rope or torches.</small>'}</div>${sackUp}\n    <div class="gb-start">${bms.map(([k, n]) => `<button class="btn ${"start" === k ? "big" : ""}" data-act="gb-go" data-k="${k}">${"start" === k ? "📖 " : "🔖 "}${n}</button>`).join("")}</div>\n    <button class="btn ghost" data-act="gb-back">Back</button></div>`;
}
((VIEWS.gamebook = () => (gbRun() ? gbPageHTML() : gbLobbyHTML())),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act^="gb-"]');
      if (!b) return;
      e.stopImmediatePropagation();
      const a = b.dataset.act,
        g = gbS();
      if ("gb-open" === a) return go("gamebook");
      if ("gb-back" === a) return go("combat");
      if ("gb-p" === a) {
        const id = b.dataset.id,
          n = +b.dataset.n,
          sel = GB_UI.packSel,
          cap = GB_SACK[g.sack][0];
        return (
          (sel[id] = Math.max(0, Math.min(have(id), (sel[id] || 0) + n))),
          gbPackCount(sel) > cap && sel[id]--,
          /^gb_pick/.test(id) && gbPicks(sel) > gbPickCap() && sel[id]--,
          (UI.force = !0),
          render()
        );
      }
      if ("gb-mode" === a) return ((GB_UI.mode = b.dataset.m), (UI.force = !0), render());
      if ("gb-sack" === a) {
        const nx = GB_SACK[g.sack + 1];
        if (nx && Object.entries(nx[1]).every(([k, v]) => ("coins" === k ? S.coins >= v : have(k) >= v))) {
          for (const [k, v] of Object.entries(nx[1])) "coins" === k ? (S.coins -= v) : remove(k, v);
          g.sack++;
        }
        return ((UI.force = !0), render());
      }
      if ("gb-go" === a) return gbStart(b.dataset.k);
      if ("gb-ch" === a) return gbChoose(+b.dataset.i, b.dataset.arg);
      if ("gb-atk" === a) return gbAttack();
      if ("gb-flee" === a) return gbFlee();
      if ("gb-eat" === a) return gbEat(b.dataset.id);
      if ("gb-quit" === a) {
        if (b.dataset.sure) return gbDie();
        ((b.dataset.sure = 1), (b.textContent = "Tap again to abandon: your pack is lost"));
      }
    },
    !0,
  ),
  document.addEventListener(
    "change",
    (e) => {
      e.target.matches?.("[data-gbluck]") && (GB_UI.luckOn = e.target.checked);
    },
    !0,
  ),
  (VIEWS.combat = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        h = h.replace(/<button class="exp-card[\s\S]*?<\/button>/, "");
        const g = gbS(),
          r = g.run;
        return (
          `<button class="gb-card" data-act="gb-open">📖 <b>Adventures: ${GB_BOOK.title}</b><small>${r ? `In progress · section ${GB_NUM[r.sec]} · ❤️ ${r.stam}/${r.stam0}` : `A gamebook adventure · ${Object.keys(g.codex.seen).length}/${GB_TOTAL} sections found`}</small></button>` +
          h
        );
      } catch (e) {
        return h;
      }
    })(VIEWS.combat)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".gb-card{display:flex;flex-direction:column;align-items:flex-start;width:100%;margin-bottom:8px;padding:10px 12px;border-radius:10px;border:1px solid #c9a46a;background:linear-gradient(90deg,rgba(201,164,106,.25),rgba(201,164,106,.05));color:#fff1d6;font:inherit;text-align:left;cursor:pointer}.gb-card small{color:#e0c898}\n.gb-book{max-width:640px;margin:0 auto 12px;padding:14px 14px 18px;border-radius:12px;background:#efe2c4 linear-gradient(#f4e9cf,#e6d5ae);color:#2b2013;box-shadow:inset 0 0 40px rgba(110,80,30,.35),0 4px 16px rgba(0,0,0,.5);font-family:Georgia,serif}\n.gb-book .muted,.gb-book small{color:#6b5636}.gb-top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #8a6a3a;padding-bottom:4px;margin-bottom:8px;font-variant:small-caps}\n.gb-num{font:700 1.6rem Georgia,serif;color:#7a1f12}\n.gb-stats{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:.85rem;margin:4px 0 8px}.gb-stats b{color:#7a1f12}\n.gb-page p{font-size:1.05rem;line-height:1.5;margin:6px 0 10px}\n.gb-msg{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.gb-msg span{font-size:.8rem;padding:2px 8px;border-radius:999px;background:#7a1f12;color:#fff1d6}\n.gb-chs{display:flex;flex-direction:column;gap:6px}.gb-c{display:block;width:100%;text-align:left;padding:10px 12px;border-radius:8px;border:1px solid #8a6a3a;background:rgba(255,255,255,.35);color:#2b2013;font:1rem Georgia,serif;cursor:pointer}\n.gb-c:hover{background:rgba(255,255,255,.6)}.gb-c small{color:#7a5a2a;margin-left:4px}.gb-c.off{opacity:.5;cursor:default}.gb-c em{display:block;font-size:.78rem;color:#7a1f12}\n.gb-cpick{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.gb-cpick span{flex-basis:100%}\n.gb-dice{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin:6px 0;padding:6px;border-radius:8px;background:rgba(0,0,0,.06)}.gb-dice small{flex-basis:100%;text-align:center}\n.gb-die{display:inline-grid;grid-template-columns:repeat(3,8px);grid-template-rows:repeat(3,8px);gap:3px;padding:6px;border-radius:8px;background:#fffaf0;border:2px solid #2b2013;box-shadow:0 2px 0 #2b2013;animation:gbRoll .35s ease-out}.gb-die u{display:block;border-radius:50%}.gb-die u.on{background:#2b2013}.gb-fd{flex-wrap:nowrap}.gb-fd em{font-size:.8rem;margin:0 4px}.gb-fd span{font-size:.75rem;color:#6b5636}.gb-d20{font-size:1.8rem;color:#7a1f12}.gb-dice.ok{box-shadow:inset 0 0 0 2px #3f7a2a}.gb-dice.bad{box-shadow:inset 0 0 0 2px #7a1f12}\n@keyframes gbRoll{from{transform:rotate(-200deg) scale(.4)}to{transform:none}}\n.gb-fight{display:flex;flex-direction:column;gap:4px;padding:8px;border:2px solid #7a1f12;border-radius:10px;background:rgba(122,31,18,.06)}.gb-foe{display:flex;justify-content:space-between;flex-wrap:wrap}.gb-foe b{color:#7a1f12}\n.gb-ch{display:flex;flex-direction:column;gap:6px;margin-top:6px}.gb-luck{font-size:.85rem}\n.gb-pack{margin-top:10px;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.06)}.gb-pack summary{cursor:pointer;font-weight:700;color:#2b2013!important;font-family:Georgia,serif!important}.gb-packl,.gb-items{display:flex;flex-direction:column;gap:4px;margin-top:6px}\n.gb-pi{display:flex;align-items:center;gap:6px}.gb-pi .ico{width:26px;height:26px}.gb-items span{font-size:.9rem}\n.gb-quit{margin-top:12px;background:none;border:0;color:#7a1f12;text-decoration:underline;font:inherit;font-size:.8rem;cursor:pointer}\n.gb-cover{text-align:center;border-bottom:2px solid #8a6a3a;padding-bottom:8px;margin-bottom:8px}.gb-cover h2{margin:4px 0;font:700 2rem Georgia,serif;color:#7a1f12;font-variant:small-caps}\n.gb-lobby h3{margin:10px 0 2px}.gb-plist{display:flex;flex-direction:column;gap:3px;max-height:40vh;overflow:auto}.gb-prow{display:grid;grid-template-columns:30px 1fr auto 26px auto;gap:6px;align-items:center}.gb-prow .ico{width:28px;height:28px}.gb-prow span{display:flex;flex-direction:column;min-width:0}.gb-prow b{text-align:center}\n.gb-sack{display:flex;flex-direction:column;gap:3px;margin:8px 0;padding:8px;border-radius:8px;background:rgba(0,0,0,.06)}.gb-sack .btn{align-self:flex-start}\n.gb-modes .btn.ghost{opacity:.45}.gb-modes .btn:not(.ghost){box-shadow:0 0 0 2px #7a1f12}.gb-modes{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.gb-modes small{flex-basis:100%}.gb-start{display:flex;flex-direction:column;gap:6px;margin:10px 0 6px}.gb-last{padding:8px;border-radius:8px;background:rgba(63,122,42,.15);margin-bottom:6px}.gb-last.dead{background:rgba(122,31,18,.15)}"),
    document.head.appendChild(s));
}
//# sourceURL=gamebook.js
