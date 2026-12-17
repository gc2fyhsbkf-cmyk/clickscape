function tutBronzeReq() {
  for (const [id, it] of Object.entries(ITEMS))
    if ((/^(bronze_|rm_bronze_)/.test(id) || /^gt_[a-z]+_0$/.test(id)) && it.slot)
      for (const r of [it.req, it._req]) if (r) for (const k in r) "number" == typeof r[k] && r[k] < 9999 && (r[k] = 1);
}
tutBronzeReq();
try {
  spGear = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (tutBronzeReq(), r);
    })(spGear);
} catch (e) {}
try {
  rmSync = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (tutBronzeReq(), r);
    })(rmSync);
} catch (e) {}
setTimeout(tutBronzeReq, 0);
const tLimeLayer = () => {
  const a = ACTIONS.m_q_limestone,
    i = FIELD.mine.layers.findIndex(([, f]) => a && f(a));
  return i < 0 ? 0 : i;
};
for (const id of ["m_q_limestone", "sw_q_limestone"]) {
  const a = ACTIONS[id];
  a && ((a._L = 1), (a.lvl = 1));
}
loopIntro = function () {
  S.lifetime.loop957 = 1;
};
try {
  OBS.find((o) => "teams" === o.id).cost[-1] = 1;
} catch (e) {}
const TUT_BOX = {
  tut_casket_1: { bronze_scimitar_w1: 1 },
  tut_casket_2: { rm_bronze_rbow: 1, bronze_arrow: 100, bronze_scimitar: 2 },
  tut_casket_3: { mherb_1: 1, bones: 2 },
  tut_casket_4: { coins: 21500 },
  tut_casket_5: { star: 1, coins: 1e4 },
};
for (const id in TUT_BOX)
  item(id, "Reward Casket", 0, { cat: "misc", emoji: "🎁", untradeable: !0, open: !0, desc: "A gift for learning the ropes. Open it!" });
(window.addEventListener(
  "click",
  (e) => {
    const b = e.target.closest?.('[data-act="open"]');
    if (!b || !TUT_BOX[b.dataset.id]) return;
    (e.stopImmediatePropagation(), e.preventDefault());
    const id = b.dataset.id;
    if (!remove(id, 1)) return;
    const got = [];
    for (const [k, q] of Object.entries(TUT_BOX[id]))
      "coins" === k
        ? ((S.coins += q), got.push(`🪙${fmt(q)}`))
        : "star" === k
          ? ((CS().have += q), (CS().earned += q), got.push(`🌟 ${q} Captured Star`))
          : (add(k, q), got.push(`${q > 1 ? q + "× " : ""}${ITEMS[k].name}`));
    closeModal();
    const rows = Object.entries(TUT_BOX[id])
      .map(([k, q]) =>
        "coins" === k
          ? `<div class="ai-row plain"><span class="emo">🪙</span><span><b>${fmt(q)} coins</b></span></div>`
          : "star" === k
            ? `<div class="ai-row plain"><span class="emo">🌟</span><span><b>${q} Captured Star</b></span></div>`
            : `<div class="ai-row plain"><span class="emo">${itemIcon(k)}</span><span><b>${q > 1 ? q + " × " : ""}${ITEMS[k].name}</b></span></div>`,
      )
      .join("");
    (setTimeout(
      () =>
        openModal(
          `<div class="item-modal tut-gift"><h2>🎁 Inside the casket</h2><div class="ai-list">${rows}</div><p class="small muted">It’s all in your Bank.</p><div class="row-btns"><button class="btn big" data-act="close">Nice!</button></div></div>`,
        ),
      30,
    ),
      (UI.force = !0),
      render());
  },
  !0,
),
  act3({
    id: "hx_tut_repair",
    st: "workbench",
    name: "🏚️ Repair the Forge House",
    lvl: 1,
    xp: 25,
    hp: 1,
    inp: { plank: 5, limestone_slab: 3 },
    out: {},
  }));
const tutBroken = () => !!S?.tut?.broken;
((workerCap = ((o) =>
  function (st) {
    return tutBroken() && "forge" === HX_ST[st || WCAP_ST] ? 0 : o.apply(this, arguments);
  })(workerCap)),
  (hire = ((o) =>
    function (st) {
      return tutBroken() && "forge" === HX_ST[st]
        ? toast("🏚️ The Forge House is broken: repair it in the Village first.", "warn", 4e3)
        : o.apply(this, arguments);
    })(hire)),
  (doYield = ((o) =>
    function (st, a) {
      const r = o.apply(this, arguments);
      try {
        r > 0 &&
          "hx_tut_repair" === a?.id &&
          ((S.tut.broken = 0), toast("🏠 The Forge House is fixed! It holds 3 workers per station.", "pet", 5e3), recalc());
      } catch (e) {}
      return r;
    })(doYield)),
  (VIEWS.village = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      return tutBroken()
        ? `<div class="panel tut-repair"><b>🏚️ The Forge House is falling down</b><small>Miners and smiths live here. Repair it: 5 planks + 3 limestone slabs (you have ${have("plank")} / ${have("limestone_slab")}).</small><button class="btn" data-act="hx-go" data-id="hx_tut_repair">🔨 Repair</button></div>` +
            h
        : h;
    })(VIEWS.village)));
try {
  cvSend = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        S.tut && (S.tut.sent = 1);
      } catch (e) {}
      return r;
    })(cvSend);
} catch (e) {}
for (const [sk, slot, h, name] of AC_SHEDS) {
  const T = AC_TIERS[sk]?.[0];
  T &&
    !ACTIONS[`hx_s_${sk}_0`] &&
    act3({
      id: `hx_s_${sk}_0`,
      st: "workbench",
      name: `🧰 ${name}: ${T.name}s`,
      lvl: 1,
      xp: 1,
      hp: 1,
      inp: {},
      out: {},
      icon: T.id,
      hx: "acc",
      acK: "shed",
      acSk: sk,
      acN: 0,
      hxH: h,
      _s: 0,
      _s0: 0,
      _L: 1,
      _E: 1,
    });
}
acNeeds = ((o) =>
  function (a) {
    return "shed" === a.acK && 0 === a.acN
      ? { s: 0, inp: { [AC_TIERS[a.acSk][0].id]: 20, plank: 20, limestone_slab: 10 }, lvl: 1 }
      : o.apply(this, arguments);
  })(acNeeds);
const TUT_TOOLSLOTS = [
  ...new Set(
    Object.values(STATIONS)
      .map((x) => x.tool)
      .filter(Boolean),
  ),
];
function tutKeepNoTools() {
  if (!S?.tut?.noTools) return;
  let ch = !1;
  for (const sl of TUT_TOOLSLOTS) S.equip[sl] && !S.tut.own?.[sl] && ((S.equip[sl] = null), (ch = !0));
  ch && recalc();
}
function tutNoTools() {
  for (const sl of TUT_TOOLSLOTS) {
    S.equip[sl] && (S.equip[sl] = null);
  }
  for (const id of Object.keys(S.bank)) "tool" === ITEMS[id]?.cat && delete S.bank[id];
  ((S.sheds ||= {}), (S.shedKeep ||= {}));
  for (const [sk] of AC_SHEDS) ((S.sheds[sk] = -1), (S.shedKeep[sk] = null));
  S.tut.noTools = 1;
}
((equip = ((o) =>
  function (id) {
    const r = o.apply(this, arguments);
    try {
      const sl = ITEMS[id]?.slot;
      S?.tut?.noTools && TUT_TOOLSLOTS.includes(sl) && S.equip[sl] === id && ((S.tut.own ||= {})[sl] = 1);
    } catch (e) {}
    return r;
  })(equip)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (S?.tut?.noTools && M?.rate)
          for (const [sk, slot] of AC_SHEDS)
            if (-1 === S.sheds?.[sk])
              for (const st of STATION_ORDER)
                if (STATIONS[st]?.skill === sk && STATIONS[st].tool === slot && M.rate[st]) {
                  const pm = toolMult(st);
                  pm > 0 && (M.rate[st] *= 0.25 / pm);
                }
      } catch (e) {}
      return r;
    })(recalc)),
  (VIEWS.village = ((o) =>
    function () {
      return o.apply(this, arguments).replace(/<small>level -1<\/small>/g, "<small>none yet</small>");
    })(VIEWS.village)));
const T_WIDE = () => matchMedia("(min-width:1000px) and (orientation:landscape)").matches,
  tNav = (v) =>
    T_WIDE() && document.body.classList.contains("navc") && !document.body.classList.contains("navo")
      ? "#navc-btn"
      : `#nav [data-nav="${v}"]`,
  tModal = () => !document.getElementById("modal")?.hidden,
  tView = (v) => UI.view === v,
  tOnSkill = (sk) => "skill" === UI.view && UI.skill === sk,
  tGoSkill = (sk) => (tOnSkill(sk) ? null : "skills" === UI.view ? `[data-act="skill"][data-id="${sk}"]` : tNav("skills")),
  tNode = (st, id) => (S.target?.[st] === id ? ".fbar" : `[data-act="target"][data-st="${st}"][data-id="${id}"]`),
  tRoom = (st, id) =>
    tModal()
      ? `[data-act="room-set"][data-id="${id}"]`
      : S.target?.[st] === id && UI.curStation === st
        ? ".fbar"
        : `[data-act="room-pick"][data-st="${st}"]`,
  tTap = (sk, st) => (tOnSkill(sk) ? (st && UI.curStation !== st ? `[data-act="room-pick"][data-st="${st}"]` : ".fbar") : tGoSkill(sk)),
  tBankItem = (id, btn) =>
    tView("bank")
      ? tModal()
        ? `#modal [data-act="${btn}"][data-id="${id}"]`
        : `.tile[data-id="${id}"]`
      : tView("caravan")
        ? '.bk-switch [data-nav="bank"]'
        : tNav("bank"),
  tCasket = (n, text) => ({
    box: `tut_casket_${n}`,
    enter: () => {
      (add(`tut_casket_${n}`, 1), ((S.tut.given ||= {})[`tut_casket_${n}`] = 1));
    },
    t: text,
    sel: () => tBankItem(`tut_casket_${n}`, "open"),
    done: () => !have(`tut_casket_${n}`),
  }),
  tCount = (id, n) => () => `${Math.min(have(id), n)}/${n}`,
  TUTS = [
    { t: "Welcome to Clickscape! A quick tour of the basics.", next: 1 },
    { t: "Open your Skills.", sel: () => tNav("skills"), done: () => tView("skills") || tView("skill") },
    { t: "Tap Mining.", sel: () => tGoSkill("mining"), done: () => tOnSkill("mining") },
    { t: "Tap the Copper Rock.", sel: () => tNode("mine", "m_copper_ore"), done: () => "m_copper_ore" === S.target.mine },
    {
      t: "Tap the bar to mine. Copper ore:",
      n: tCount("copper_ore", 5),
      sel: () => (tOnSkill("mining") ? ".fbar" : tGoSkill("mining")),
      done: () => have("copper_ore") >= 5,
    },
    { t: "Proficiency: the more Copper you mine, the faster you get, and later you find extra.", sel: () => ".fbar .pf-box", next: 1 },
    { t: "Now the Tin Rock.", sel: () => tNode("mine", "m_tin_ore"), done: () => "m_tin_ore" === S.target.mine },
    {
      t: "Mine tin ore:",
      n: tCount("tin_ore", 5),
      sel: () => (tOnSkill("mining") ? ".fbar" : tGoSkill("mining")),
      done: () => have("tin_ore") >= 5,
    },
    { t: "Copper + tin make bronze. Open Smithing.", sel: () => tGoSkill("smithing"), done: () => tOnSkill("smithing") },
    {
      t: "Tap the Furnace, then Bronze Bar.",
      sel: () => tRoom("furnace", "s_bronze"),
      done: () => "furnace" === UI.curStation && "s_bronze" === S.target.furnace && !tModal(),
    },
    {
      t: "Tap the bar to smelt two Bronze Bars.",
      n: tCount("bronze_bar", 2),
      sel: () => tTap("smithing", "furnace"),
      done: () => have("bronze_bar") >= 2,
    },
    {
      t: "Now the Anvil: choose Bronze Sword.",
      sel: () => tRoom("anvil", "a_bronze_scimitar"),
      done: () => "anvil" === UI.curStation && "a_bronze_scimitar" === S.target.anvil && !tModal(),
    },
    {
      t: "Smith your sword.",
      sel: () => tTap("smithing", "anvil"),
      done: () => have("bronze_scimitar") >= 1 || "bronze_scimitar" === S.equip.weapon,
    },
    {
      t: "Open your Bank and equip the sword.",
      sel: () => tBankItem("bronze_scimitar", "equip"),
      done: () => "bronze_scimitar" === S.equip.weapon,
    },
    tCasket(1, "Nice! Here’s a reward. Open the casket."),
    {
      t: "Green ▲ = better than what you wear. Equip the Bronze Sword +1.",
      sel: () => tBankItem("bronze_scimitar_w1", "equip"),
      done: () => "bronze_scimitar_w1" === S.equip.weapon,
    },
    {
      t: "Red ▼ = weaker. Put your old sword in the caravan chest.",
      sel: () => tBankItem("bronze_scimitar", "sell"),
      done: () => !have("bronze_scimitar"),
    },
    tCasket(2, "Another casket!"),
    {
      t: "A bow is Ranged gear. Equip it: it goes in your Ranged set, your sword stays in Melee.",
      sel: () => tBankItem("rm_bronze_rbow", "equip"),
      done: () => "rm_bronze_rbow" === kitOf("ranged").weapon || "rm_bronze_rbow" === S.equip.weapon,
    },
    { t: "Swap sets in Combat. Open Combat.", sel: () => tNav("combat"), done: () => tView("combat") },
    { t: "Tap Ranged to switch to your bow.", sel: () => '[data-act="kit-sw"][data-id="ranged"]', done: () => "ranged" === kitActive() },
    { t: "And back to Melee.", sel: () => '[data-act="kit-sw"][data-id="melee"]', done: () => "melee" === kitActive() },
    { t: "Old gear piles up. Open your Bank.", sel: () => tNav("bank"), done: () => tView("bank") },
    {
      t: "Clear out outclassed gear: it all goes to the caravan chest.",
      sel: () =>
        tView("bank")
          ? tModal()
            ? document.querySelector('#modal [data-act="oc-confirm2"]')
              ? '[data-act="oc-confirm2"]'
              : '#modal [data-act="sell"][data-id="bronze_scimitar"]'
            : document.querySelector('[data-act="sell-outclassed"]')
              ? '[data-act="sell-outclassed"]'
              : '.tile[data-id="bronze_dagger"]'
          : tNav("bank"),
      done: () => !have("bronze_dagger"),
    },
    {
      t: "Open the Caravan.",
      sel: () => (tView("caravan") ? null : tView("bank") ? '.bk-switch [data-nav="caravan"]' : tNav("bank")),
      done: () => tView("caravan"),
    },
    {
      t: "Caravans buy too. Order a Vial of Water from Market Town.",
      enter: () => {
        ((CV().town = "market"), S.coins < 5 && (S.coins = 5));
      },
      sel: () =>
        tView("caravan")
          ? '[data-act="cv-oadd"][data-id="vial_of_water"][data-n="1"]'
          : tView("bank")
            ? '.bk-switch [data-nav="caravan"]'
            : tNav("bank"),
      done: () => (CV().order.vial_of_water || 0) >= 1 || !!S.tut.sent,
    },
    {
      t: "Send the wagon: it sells your chest and brings back your order.",
      sel: () => (tView("caravan") ? '[data-act="cv-send"]' : tView("bank") ? '.bk-switch [data-nav="caravan"]' : tNav("bank")),
      done: () => !!S.tut.sent,
    },
    {
      t: "A Caravan Horn calls a wagon home at once. Blow it.",
      enter: () => {
        S.tut.horn || ((S.tut.horn = 1), add("cv_horn", 1));
      },
      sel: () => (tView("caravan") ? '[data-act="cv-rush"]' : tView("bank") ? '.bk-switch [data-nav="caravan"]' : tNav("bank")),
      done: () => !!S.tut.rushed || !CV().trips.length,
    },
    tCasket(3, "Supplies for your journey. Open the casket in your Bank."),
    { t: "You’ll need fish too. Open Fishing.", sel: () => tGoSkill("fishing"), done: () => tOnSkill("fishing") },
    { t: "Tap the Herring spot in the Village Pond.", sel: () => tNode("fish", "fs_herring"), done: () => "fs_herring" === S.target.fish },
    {
      t: "Catch Raw Herring:",
      n: tCount("raw_shrimp", 4),
      sel: () => (tOnSkill("fishing") ? ".fbar" : tGoSkill("fishing")),
      done: () => have("raw_shrimp") >= 4,
    },
    { t: "Now cook them. Open Cooking.", sel: () => tGoSkill("cooking"), done: () => tOnSkill("cooking") },
    {
      t: "Tap the Stove, then Herring.",
      sel: () => tRoom("range", "c_shrimp"),
      done: () => "range" === UI.curStation && "c_shrimp" === S.target.range && !tModal(),
    },
    {
      t: "Cook herring:",
      n: tCount("shrimp", 3),
      sel: () => (tOnSkill("cooking") ? ".fbar" : tGoSkill("cooking")),
      done: () => have("shrimp") >= 3,
    },
    { t: "Now an oil for your sword. Open Herbalism.", sel: () => tGoSkill("brewing"), done: () => tOnSkill("brewing") },
    {
      t: "Tap the cauldron, then Beast Slaying Oil I (bones, a herb and a fish).",
      enter: () => {
        for (const [i, q] of Object.entries(ACTIONS.h_oil_beast_1?.inp || {})) have(i) < q && add(i, q - have(i));
      },
      sel: () => tRoom("herb", "h_oil_beast_1"),
      done: () => "herb" === UI.curStation && "h_oil_beast_1" === S.target.herb && !tModal(),
    },
    { t: "Brew it.", sel: () => (tOnSkill("brewing") ? ".fbar" : tGoSkill("brewing")), done: () => have("oil_beast_1") >= 1 },
    { t: "Time to fight! Open Combat.", sel: () => tNav("combat"), done: () => tView("combat") },
    { t: "Your health.", sel: () => "#php", next: 1 },
    { t: "Your target’s health: a Chicken, the weakest monster around.", sel: () => ".fighter:not(#php)", next: 1 },
    {
      t: "Tap Drops to see what it can drop. Close it when you’re done.",
      sel: () => '[data-act="moninfo"]',
      done: () => !!S.tut.drops && !tModal(),
    },
    { t: "Loot from each kill shows here.", sel: () => ".kill-loot", next: 1 },
    { t: "Pick a stance: Offensive hits harder, Defensive takes less damage.", sel: () => '[data-act="style"]', done: () => !!S.tut.style },
    {
      t: "Set herring as your food. You eat when you’re hurt.",
      sel: () => '[data-act="food"][data-id="shrimp"]',
      done: () => "shrimp" === S.combat.food && !!S.tut.food,
    },
    {
      t: "Chickens are Beasts. Coat your sword with Beast Slaying Oil: +25% damage against Beasts.",
      sel: () => '[data-act="coat"][data-id="oil_beast_1"]',
      done: () => !!S.coat?.oil,
    },
    { t: "Fight!", sel: () => (tView("combat") ? '[data-act="fight"]' : tNav("combat")), done: () => (S.kills?.chicken || 0) >= 1 },
    tCasket(4, "The chicken dropped a casket! Open it in your Bank."),
    { t: "Coins buy upgrades. Open Upgrades.", sel: () => tNav("upgrades"), done: () => tView("upgrades") },
    {
      t: "Buy the Mining Workshop: mining runs faster for good.",
      sel: () => '[data-act="upg"][data-id="ws_mining_0_0"]',
      done: () => !!S.upgrades?.ws_mining_0_0,
    },
    { t: "Now open the Village.", sel: () => tNav("village"), done: () => tView("village") },
    {
      t: "Your workers live here. The Forge House is broken: tap Repair.",
      sel: () => '.tut-repair [data-act="hx-go"]',
      done: () => !!S.tut.rep,
    },
    { t: "Not enough planks and slabs yet. Let’s make them.", next: 1 },
    { t: "Planks come from logs. Open Woodcutting.", sel: () => tGoSkill("woodcutting"), done: () => tOnSkill("woodcutting") },
    { t: "Tap the Tree.", sel: () => tNode("forest", "w_logs"), done: () => "w_logs" === S.target.forest },
    {
      t: "Chop logs:",
      n: tCount("logs", 5),
      sel: () => (tOnSkill("woodcutting") ? ".fbar" : tGoSkill("woodcutting")),
      done: () => have("logs") >= 5,
    },
    { t: "Stone comes from the Quarry. Open Mining.", sel: () => tGoSkill("mining"), done: () => tOnSkill("mining") },
    {
      t: "Open the Hillside Dig.",
      sel: () => `[data-act="f-layer"][data-st="mine"][data-id="${tLimeLayer()}"]`,
      done: () => fieldLayerOf("mine") === tLimeLayer(),
    },
    { t: "Tap the Limestone Quarry.", sel: () => tNode("mine", "m_q_limestone"), done: () => "m_q_limestone" === S.target.mine },
    {
      t: "Quarry limestone:",
      n: tCount("limestone_block", 6),
      sel: () => (tOnSkill("mining") ? ".fbar" : tGoSkill("mining")),
      done: () => have("limestone_block") >= 6,
    },
    { t: "Open Carpentry.", sel: () => tGoSkill("construction"), done: () => tOnSkill("construction") },
    {
      t: "Saw bench: choose Plank.",
      sel: () => tRoom("sawmill", "sw_plank"),
      done: () => "sawmill" === UI.curStation && "sw_plank" === S.target.sawmill && !tModal(),
    },
    { t: "Saw planks:", n: tCount("plank", 5), sel: () => tTap("construction", "sawmill"), done: () => have("plank") >= 5 },
    {
      t: "This switch swaps between the saw bench and the stone table. Tap it.",
      sel: () => (tOnSkill("construction") ? ".fs-sw" : tGoSkill("construction")),
      done: () => "stonecut" === UI.curStation,
    },
    {
      t: "Stone table: choose Limestone slab.",
      sel: () => tRoom("stonecut", "sw_q_limestone"),
      done: () => "stonecut" === UI.curStation && "sw_q_limestone" === S.target.stonecut && !tModal(),
    },
    {
      t: "Cut slabs:",
      n: tCount("limestone_slab", 3),
      sel: () => tTap("construction", "stonecut"),
      done: () => have("limestone_slab") >= 3,
    },
    {
      t: "Back to the Village: repair the Forge House.",
      sel: () => (tView("village") ? '.tut-repair [data-act="hx-go"]' : tNav("village")),
      done: () => !tutBroken(),
    },
    { t: "Houses hold your workers: this one now fits 3 per station. Build it up for more.", next: 1 },
    { t: "Let’s hire a miner. Open Mining.", sel: () => tGoSkill("mining"), done: () => tOnSkill("mining") },
    {
      t: "Tap Hire. Workers mine for you, even when you don’t tap.",
      enter: () => {
        const c = hireCost("mine", 1);
        S.coins < c && (S.coins = c);
      },
      sel: () => (tOnSkill("mining") ? '[data-act="hire"][data-k="1"]' : tGoSkill("mining")),
      done: () => (S.workers.mine || 0) >= 1,
    },
    { t: "Your crew: how many workers, and the power they put in each second.", sel: () => ".crew-bar .cb-who", next: 1 },
    { t: "Their tools come from a tool shed. Bare hands for now.", sel: () => ".crew-bar .pc-wtool", next: 1 },
    { t: "Neither of you has a pickaxe yet. Tools make a skill faster.", next: 1 },
    {
      t: "Train Smithing to level 4 to make a Bronze Pickaxe. Mine, smelt and smith freely: Smithing",
      free: 1,
      n: () => `${LV.smithing}/4`,
      done: () => LV.smithing >= 4,
    },
    {
      t: "Anvil: choose Bronze Pickaxe.",
      sel: () => (tOnSkill("smithing") ? tRoom("anvil", "a_bronze_pickaxe") : tGoSkill("smithing")),
      done: () => "anvil" === UI.curStation && "a_bronze_pickaxe" === S.target.anvil && !tModal(),
    },
    {
      t: "Smith it (you need 2 Bronze Bars).",
      free: 1,
      sel: () => tTap("smithing", "anvil"),
      done: () => have("bronze_pickaxe") >= 1 || "bronze_pickaxe" === S.equip.pickaxe,
    },
    {
      t: "Equip your pickaxe in the Bank.",
      sel: () => tBankItem("bronze_pickaxe", "equip"),
      done: () => "bronze_pickaxe" === S.equip.pickaxe,
    },
    { t: "Your taps are now 12.5% stronger. Each better tool adds a little more.", next: 1 },
    { t: "Workers get tools from a tool shed in the Village. A shed holds 20 tools: spares for every worker, now and later.", next: 1 },
    {
      t: "Gather for the Pick Shed:",
      free: 1,
      n: () =>
        `⛏️ ${Math.min(have("bronze_pickaxe"), 20)}/20 · 🪵 ${Math.min(have("plank"), 20)}/20 · 🪨 ${Math.min(have("limestone_slab"), 10)}/10`,
      done: () => have("bronze_pickaxe") >= 20 && have("plank") >= 20 && have("limestone_slab") >= 10,
    },
    {
      t: "Build the Pick Shed at the Forge House.",
      sel: () => (tView("village") ? '[data-act="hx-go"][data-id="hx_s_mining_0"]' : tNav("village")),
      done: () => (S.sheds?.mining ?? -1) >= 0,
    },
    { t: "Your miners now use Bronze Pickaxes. Next goal: bronze tools and a shed for every skill.", next: 1 },
    tCasket(5, "One last casket!"),
    { t: "A Captured Star! Open Upgrades.", sel: () => tNav("upgrades"), done: () => tView("upgrades") },
    {
      t: "Open the Observatory.",
      sel: () => '[data-act="up-tab"][data-id="obs"]',
      done: () => !!document.querySelector('[data-act="obs-buy"]'),
    },
    { t: "Unlock your first Night team.", sel: () => '[data-act="obs-buy"][data-id="teams"]', done: () => csLvl("teams") >= 0 },
    { t: "A Night team keeps one skill working while you’re away, for a few hours.", next: 1 },
    { t: "Captured Stars are rare… they say they fall to those who push a skill past its limits. ✨ Good luck!", next: 1, last: 1 },
  ];
function tutSkip() {
  const left = TUTS.slice(S.tut.step + (TUT_GIVEN() ? 1 : 0))
    .map((s) => s.box)
    .filter(Boolean);
  for (const id of left) add(id, 1);
  ((S.tut.done = 1),
    (S.tut.broken = 0),
    recalc(),
    setTimeout(
      () =>
        toast(
          "Tutorial skipped." + (left.length ? ` ${left.length} reward casket${left.length > 1 ? "s are" : " is"} in your Bank.` : ""),
          "pet",
          5e3,
        ),
      50,
    ),
    tutLoginLater());
}
const TUT_GIVEN = () => {
  const s = TUTS[S.tut.step];
  return !(!s?.box || (!have(s.box) && !S.tut.given?.[s.box]));
};
let TUT_LOGIN = null;
function tutLoginLater() {
  if (TUT_LOGIN) {
    const h = TUT_LOGIN;
    ((TUT_LOGIN = null),
      setTimeout(() => {
        document.getElementById("modal").hidden && openModal(h);
      }, 1500));
  }
}
openModal = ((o) =>
  function (h) {
    if ("string" != typeof h || !/login streak/.test(h) || !tutOn()) return o.apply(this, arguments);
    TUT_LOGIN = h;
  })(openModal);
const TUT_SCROLLED = new WeakSet();
let TUT_RESUMED = 0,
  TUT_EL = null,
  TUT_RING = null,
  TUT_SKIP = 0,
  TUT_I = -1;
const tutOn = () => !!S?.tut && !S.tut.done && S.tut.step < TUTS.length,
  tutStep = () => TUTS[S.tut.step];
function tutSel() {
  try {
    const s = tutStep();
    return s?.sel ? s.sel() : null;
  } catch (e) {
    return null;
  }
}
function tutAside() {
  if (!tModal()) return !1;
  const sel = tutSel();
  return !sel || ![...document.querySelectorAll(sel)].some((el) => el.closest("#modal"));
}
function tutTarget() {
  const s = tutSel();
  if (!s) return null;
  for (const el of document.querySelectorAll(s)) {
    const d = el.closest("details:not([open])");
    if (d) return d.querySelector("summary") || d;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}
function tutAdvance() {
  const s = tutStep();
  if (s?.last) return ((S.tut.done = 1), tutPaint(), toast("🎓 Tutorial complete!", "pet", 4e3), void tutLoginLater());
  (S.tut.step++, (TUT_SKIP = 0));
  try {
    tutStep()?.enter?.();
  } catch (e) {}
  ((UI.force = !0), tutPaint());
}
let TUT_ARR = null;
function tutArrow(dir) {
  (TUT_ARR || ((TUT_ARR = document.createElement("div")), (TUT_ARR.id = "tut-arrow"), document.body.appendChild(TUT_ARR)),
    dir
      ? ((TUT_ARR.hidden = !1), (TUT_ARR.className = dir), (TUT_ARR.innerHTML = "down" === dir ? "Scroll down ⬇" : "Scroll up ⬆"))
      : (TUT_ARR.hidden = !0));
}
function tutPaint() {
  if (
    (TUT_EL ||
      ((TUT_RING = document.createElement("div")),
      (TUT_RING.id = "tut-ring"),
      document.body.appendChild(TUT_RING),
      (TUT_EL = document.createElement("div")),
      (TUT_EL.id = "tut-box"),
      document.body.appendChild(TUT_EL)),
    !tutOn())
  )
    return (tutArrow(null), (TUT_EL.hidden = !0), (TUT_RING.hidden = !0), void document.body.classList.remove("tut-on"));
  if (
    (document.body.classList.add("tut-on"),
    document.body.classList.toggle("tut-wide", T_WIDE()),
    TUT_EL.classList.toggle("free", !!tutStep()?.free),
    tutAside())
  )
    return (tutArrow(null), (TUT_EL.hidden = !0), void (TUT_RING.hidden = !0));
  const s = tutStep(),
    tgt = s.free ? null : tutTarget();
  if (s.free && s.sel)
    try {
      const el = tutTarget();
      if (el && !TUT_SCROLLED.has(el)) {
        const r = el.getBoundingClientRect();
        (r.bottom > innerHeight - 80 || r.top < 60) && (TUT_SCROLLED.add(el), el.scrollIntoView({ block: "center" }));
      }
    } catch (e) {}
  let txt = s.t;
  try {
    s.n && (txt += ` <b>${s.n()}</b>`);
  } catch (e) {}
  const key = S.tut.step + "|" + txt + "|" + TUT_SKIP;
  if (
    (TUT_I !== key &&
      ((TUT_I = key),
      (TUT_EL.innerHTML = `<div class="tut-txt">${txt}</div><div class="tut-row"><button class="tut-skip" data-tut="skip">${TUT_SKIP ? "Skip? You keep everything + all rewards. Tap again" : "Skip tutorial"}</button>${s.next ? `<button class="btn tut-next" data-tut="next">${s.last ? "Finish" : "Next"}</button>` : ""}<small class="tut-n">${S.tut.step + 1}/${TUTS.length}</small></div>`)),
    (TUT_EL.hidden = !1),
    tgt)
  ) {
    let r = tgt.getBoundingClientRect();
    const p = 6,
      navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 74,
      inModal = !!tgt.closest("#modal"),
      navB = T_WIDE() ? 8 : navH,
      vis = Math.min(r.bottom, innerHeight - navB) - Math.max(r.top, 56),
      needVis = 0.9 * Math.min(r.height, 80),
      offDown = !inModal && vis < needVis && r.top + r.height / 2 > innerHeight / 2,
      offUp = !inModal && vis < needVis && !offDown;
    if ((tutArrow(offDown ? "down" : offUp ? "up" : null), offDown || offUp))
      return ((TUT_RING.hidden = !0), (TUT_EL.style.top = ""), void (TUT_EL.style.bottom = Math.round(0.4 * innerHeight) + "px"));
    (inModal &&
      (r.bottom > innerHeight - 8 || r.top < 8) &&
      (TUT_SCROLLED.has(tgt) || (TUT_SCROLLED.add(tgt), tgt.scrollIntoView({ block: "center" }), (r = tgt.getBoundingClientRect()))),
      Object.assign(TUT_RING.style, {
        left: r.left - p + "px",
        top: r.top - p + "px",
        width: r.width + 2 * p + "px",
        height: r.height + 2 * p + "px",
      }),
      (TUT_RING.hidden = !1),
      TUT_RING.classList.remove("none"));
    const box = inModal ? (tgt.closest("#modal .item-modal, #modal > *") || tgt).getBoundingClientRect() : r,
      below = inModal ? innerHeight - box.bottom > box.top : r.top < innerHeight / 2;
    if (inModal && Math.max(box.top, innerHeight - box.bottom) < 120) {
      const top = r.top > innerHeight / 2;
      ((TUT_EL.style.top = top ? "8px" : ""), (TUT_EL.style.bottom = top ? "" : "10px"));
    } else
      ((TUT_EL.style.top = below ? Math.min(innerHeight - 150, box.bottom + 14) + "px" : ""),
        (TUT_EL.style.bottom = below ? "" : Math.max(10, innerHeight - box.top + 14) + "px"));
  } else
    s.free
      ? (tutArrow(null), (TUT_RING.hidden = !0), (TUT_EL.style.top = ""), (TUT_EL.style.bottom = "calc(var(--navh, 74px) + 64px)"))
      : (tutArrow(null),
        (TUT_RING.hidden = !1),
        TUT_RING.classList.add("none"),
        (TUT_EL.style.top = ""),
        (TUT_EL.style.bottom = Math.round(0.4 * innerHeight) + "px"));
}
function tutTick() {
  if (S) {
    if (!S.tut) {
      const fresh = SKILL_ORDER.every((k) => "health" === k || !(S.xp?.[k] > 0)) && !(S.stats?.kills > 0) && !S.lifetime?.ascs && !tcount();
      if (((S.tut = fresh ? { step: 0, broken: 1 } : { done: 1 }), fresh)) {
        try {
          CS().up.teams ??= -1;
        } catch (e) {}
        try {
          (tutNoTools(), recalc());
        } catch (e) {}
        S.coins = 0;
      }
    }
    try {
      tutKeepNoTools();
    } catch (e) {}
    if (tutOn()) {
      TUT_RESUMED ||
        ((TUT_RESUMED = 1), S.tut.step > 0 && setTimeout(() => toast("📘 Tutorial: picking up where you left off.", "", 3e3), 1200));
      try {
        const s = tutStep();
        !s.next && s.done?.() && tutAdvance();
      } catch (e) {}
      tutPaint();
    } else tutPaint();
  }
}
(setInterval(tutTick, 250),
  addEventListener("resize", () => {
    ((TUT_I = -1), tutPaint());
  }));
const TUT_EVTS = ["click", "pointerdown", "mousedown", "touchstart"];
for (const ev of TUT_EVTS)
  addEventListener(
    ev,
    (e) => {
      if (!tutOn()) return;
      const t = e.target,
        box = t.closest?.("#tut-box");
      if (box) {
        if ("click" !== ev) return;
        const b = t.closest("[data-tut]");
        if (!b) return;
        return (
          e.stopImmediatePropagation(),
          void ("next" === b.dataset.tut
            ? tutAdvance()
            : "skip" === b.dataset.tut && (TUT_SKIP ? tutSkip() : (TUT_SKIP = 1), (TUT_I = -1), tutPaint()))
        );
      }
      if (tutStep()?.free || tutAside()) return;
      const sel = tutSel();
      if (!(t.closest?.("details:not([open]) > summary") && sel && t.closest("details").querySelector(sel)))
        if (sel && t.closest?.(sel)) {
          if ("click" === ev) {
            (t.closest('[data-act="style"]') && (S.tut.style = 1),
              t.closest('[data-act="food"]') && (S.tut.food = 1),
              t.closest('[data-act="moninfo"]') && (S.tut.drops = 1));
          }
          t.closest('.tut-repair [data-act="hx-go"]') &&
            (have("plank") < 5 || have("limestone_slab") < 3) &&
            (e.stopImmediatePropagation(),
            e.preventDefault(),
            ("click" !== ev && "pointerdown" !== ev) ||
              S.tut.rep ||
              ((S.tut.rep = 1), toast("🏚️ You need 5 planks and 3 limestone slabs.", "warn", 3500)));
        } else t.closest?.(".toast, #toasts") || (e.stopImmediatePropagation(), "touchstart" !== ev && e.preventDefault());
    },
    { capture: !0, passive: !1 },
  );
try {
  introModal = ((o) =>
    function () {
      if (!tutOn() && S?.tut) return o.apply(this, arguments);
    })(introModal);
} catch (e) {}
try {
  coach = ((o) =>
    function () {
      if (!tutOn()) return o.apply(this, arguments);
    })(coach);
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n#tut-ring{position:fixed;z-index:9990;pointer-events:none;border:3px solid #ffd86a;border-radius:12px;box-shadow:0 0 0 9999px rgba(0,0,0,.55),0 0 18px #ffd86a;transition:all .2s;animation:tutpulse 1.4s ease-in-out infinite}\n#tut-ring.none{left:50%!important;top:50%!important;width:0!important;height:0!important;border:0;animation:none}\n@keyframes tutpulse{50%{box-shadow:0 0 0 9999px rgba(0,0,0,.55),0 0 30px 6px #ffd86a}}\n#tut-box.free{opacity:.94;border-style:dashed}\n#tut-arrow{position:fixed;z-index:9992;left:50%;transform:translateX(-50%);background:#ffd86a;color:#2a1a04;font-weight:800;border-radius:20px;padding:6px 14px;box-shadow:0 4px 14px rgba(0,0,0,.6);pointer-events:none;animation:tutbob 1s ease-in-out infinite}\n#tut-arrow.down{bottom:calc(var(--navh,74px) + 12px)}body.tut-wide #tut-arrow.down{bottom:16px}#tut-arrow.up{top:70px}\n@keyframes tutbob{50%{transform:translate(-50%,6px)}}\n#tut-box{position:fixed;z-index:9991;left:50%;transform:translateX(-50%);width:min(420px,92vw);background:linear-gradient(#2a2216,#17120b);border:2px solid #c89a3a;border-radius:12px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.7);color:#f4e6c8}\n.tut-txt{font-size:.95rem;line-height:1.35}.tut-txt b{color:#ffd86a}\n.tut-row{display:flex;align-items:center;gap:8px;margin-top:8px}\n.tut-skip{background:none;border:0;color:var(--muted);font:inherit;font-size:.72rem;cursor:pointer;padding:2px}\n.tut-next{margin-left:auto}.tut-n{color:var(--muted);font-size:.68rem}\n.tut-next+.tut-n{margin-left:6px}.tut-skip+.tut-n{margin-left:auto}\n.tut-repair{display:flex;flex-direction:column;gap:4px;border:2px dashed #c86a3a!important}.tut-repair small{color:var(--muted)}"),
    document.head.appendChild(s));
}
const DET_KEY = (d) =>
    UI.view +
    "|" +
    (d.closest("[id]")?.id || "") +
    "|" +
    (d.querySelector("summary")?.textContent || "")
      .replace(/[\d,.%/()·★]+/g, "")
      .replace(/\s+/g, " ")
      .trim(),
  DET_OPEN = new Map();
(document.addEventListener(
  "toggle",
  (e) => {
    const d = e.target;
    "DETAILS" === d?.tagName && d.closest("#view") && DET_OPEN.set(DET_KEY(d), d.open);
  },
  !0,
),
  (render = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        for (const d of document.querySelectorAll("#view details")) {
          const k = DET_KEY(d);
          DET_OPEN.has(k) && d.open !== DET_OPEN.get(k) && (d.open = DET_OPEN.get(k));
        }
      } catch (e) {}
      return r;
    })(render)),
  (burnChance = ((o) =>
    function () {
      try {
        if (tutOn()) return 0;
      } catch (e) {}
      return o.apply(this, arguments);
    })(burnChance)));
//# sourceURL=tutorial.js
