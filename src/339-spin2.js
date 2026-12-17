{
  const W = Object.fromEntries(GW_TABLE.map((x) => [x[0], x]));
  (Object.assign(W.p_s, { 1: "🪙", 2: "Loose change", 3: 150 }),
    Object.assign(W.p_m, { 1: "👝", 2: "Fat purse", 3: 110 }),
    Object.assign(W.p_l, { 1: "🧰", 2: "Strongbox", 3: 45 }),
    Object.assign(W.p_x, { 1: "🐉", 2: "Dragon’s hoard", 3: 8 }),
    (W.gen[2] = "Basket of goods"),
    (W.res[2] = "Crate of goods"),
    GW_TABLE.splice(GW_TABLE.length - 1, 0, ["surge", "⚡", "XP surge (+50%, 20 min)", 45]));
  const M = GW_MEGA.find((x) => "m_pouch" === x[0]);
  M && ((M[1] = "🐉"), (M[2] = "10 Dragon’s hoards"));
}
const gwCoinBase = (Q) => {
  const R = Q?.r || chReward(chLvl());
  let t = 0;
  try {
    t = SKILL_ORDER.reduce((s, k) => s + (LV[k] || 1), 0);
  } catch (e) {}
  return Math.max(4 * R, Math.round(6 * Math.pow(t, 1.15)));
};
((gwGive = ((o) =>
  function (x, Q) {
    const coins = (n) => (gainCoins(n), `🪙${fmt(n)}`),
      B = gwCoinBase(Q);
    switch (x[0]) {
      case "p_s":
        return coins(Math.round(0.5 * B));
      case "p_m":
        return coins(Math.round(1.5 * B));
      case "p_l":
        return coins(Math.round(5 * B));
      case "p_x":
        return coins(Math.round(25 * B));
      case "m_pouch":
        return coins(Math.round(250 * B));
      case "surge":
        return ((S.surge = Math.max(S.surge || 0, Date.now()) + 12e5), "⚡ +50% XP in every skill for 20 minutes");
    }
    return o.apply(this, arguments);
  })(gwGive)),
  (gainXP = ((o) =>
    function (sk, amt) {
      return (amt > 0 && S?.surge > Date.now() && (arguments[1] = 1.5 * amt), o.apply(this, arguments));
    })(gainXP)));
{
  const D = {
    gb_ration:
      "A pot of every cooked food you tipped in, packed for the road. Takes one slot in your adventure sack and opens into 3 portions of +4 Stamina when the adventure starts. Leftover portions go back into the pot.",
    gb_ration2: "Hearty Rations: one sack slot, 4 portions of +5 Stamina. Unlocked by the true ending of The Witch of Punish.",
    gb_ration3: "Devil’s Rations: one sack slot, 5 portions of +5 Stamina. Unlocked by the true ending of Dead End in Hell.",
    gb_bedroll: "Lets you make camp at camp spots in adventures: +4 Stamina, and if you die afterwards you wake at the camp once.",
    gb_bedroll2: "A Fur Bedroll: camps give +3 more Stamina on top. Unlocked by the true ending of It Lurks in the Tower.",
    gb_rope: "Climbs walls and lashes things together in adventures. Not used up.",
    gb_torch: "Lights dark places in adventures. Burns out when used.",
    gb_pick_1: "Opens locks in adventures (30% per try). Breaks when used.",
    gb_pick_2: "Opens locks in adventures (50% per try). Breaks when used.",
    gb_pick_3: "Opens locks in adventures (70% per try). Breaks when used.",
    gb_brooch_1: "Pin it on before a Skill test in an adventure: +1 Skill for that test, then it crumbles.",
    gb_brooch_2: "+2 Skill for one Skill test in an adventure, then it crumbles.",
    gb_brooch_3: "+3 Skill for one Skill test in an adventure, then it crumbles.",
  };
  for (const [id, d] of Object.entries(D))
    ITEMS[id] && ((ITEMS[id].desc = d), (ITEMS[id].untradeable = ITEMS[id].untradeable || /ration/.test(id)));
  const isGb = (id) => /^gb_(ration|bedroll|rope|torch|pick_|brooch_)/.test(id);
  ((ipExtraUses = ((o) =>
    function (id) {
      const R = o.apply(this, arguments) || [];
      return (isGb(id) && R.unshift(ipRow("📖", "Adventures", "Pack it in your sack in Combat › Adventures", 'data-act="gbsrc-adv"')), R);
    })(ipExtraUses)),
    (ipAlchRow = ((o) =>
      function (id) {
        return isGb(id) ? "" : o.apply(this, arguments);
      })(ipAlchRow)),
    (ipSources = ((o) =>
      function (id) {
        const R = o.apply(this, arguments) || [];
        return (
          /^gb_ration/.test(id) &&
            R.unshift(
              ipRow(
                "🍲",
                "The ration pot",
                "On the Cooking page and in the adventure lobby: tip in cooked food, 200+ points makes a ration",
                'data-act="gbsrc-cook"',
              ),
            ),
          R
        );
      })(ipSources)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="gbsrc-cook"],[data-act="gbsrc-adv"]');
        b &&
          (e.stopImmediatePropagation(),
          closeModal(),
          "gbsrc-cook" === b.dataset.act
            ? ((UI.skill = "cooking"), go("skill"))
            : ((UI.cbxEv = 1), go("combat"), setTimeout(() => document.querySelector('[data-act="ctab"][data-id="events"]')?.click(), 50)));
      },
      !0,
    ));
}
tutSkip = ((o) =>
  function () {
    const h0 = have("tut_casket_5"),
      r = o.apply(this, arguments);
    try {
      have("tut_casket_5") > h0 && (remove("tut_casket_5", 1), gainCoins(1e4));
    } catch (e) {}
    return r;
  })(tutSkip);
//# sourceURL=spin2.js
