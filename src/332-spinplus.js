{
  const W = Object.fromEntries(GW_TABLE.map((x) => [x[0], x]));
  ((W.p_s[3] = 220), (W.p_m[3] = 150));
  const add2 = (row) => GW_TABLE.splice(GW_TABLE.length - 1, 0, row);
  (add2(["xp", "📜", "XP scroll", 90]),
    add2(["bless", "🙏", "Free blessing (30 min)", 55]),
    add2(["trink", "🦆", "A silly trinket", 45]),
    add2(["rpot", "🍲", "Ration pot top-up", 35]),
    add2(["kit", "🧰", "Adventure kit", 30]),
    add2(["pelt", "🦊", "Bundle of pelts", 30]),
    add2(["dud", "🪨", "A nice rock", 40]),
    add2(["nada", "💨", "Nothing!", 35]));
}
const TRINKETS = [
  ["tr_duck", "Rubber Duck", "🦆"],
  ["tr_sock", "Lone Sock", "🧦"],
  ["tr_bells", "Jester's Bells", "🔔"],
  ["tr_crown", "Tiny Crown", "👑"],
  ["tr_egg", "Painted Egg", "🥚"],
  ["tr_spoon", "Lucky Spoon", "🥄"],
];
for (const [id, n, e] of TRINKETS) item(id, n, 1, { cat: "misc", emoji: e });
item("tr_rock", "A Nice Rock", 1, { cat: "misc", emoji: "🪨" });
const trSet = () => (S.trink ||= {}),
  trDone = () => TRINKETS.every(([id]) => trSet()[id]);
((gainXP = ((o) =>
  function (sk, amt) {
    return (amt > 0 && S?.trink && trDone() && (arguments[1] = 1.01 * amt), o.apply(this, arguments));
  })(gainXP)),
  (gwGive = ((o) =>
    function (x, Q) {
      const pickSk = () => {
        const sk = Q?.sk && !COMBAT_SKILLS.includes(Q.sk) ? Q.sk : null;
        if (sk) return sk;
        const L = SKILL_ORDER.filter((s) => !COMBAT_SKILLS.includes(s));
        return L[Math.floor(rnd() * L.length)];
      };
      switch (x[0]) {
        case "xp": {
          const sk = pickSk(),
            lv = LV[sk] || 1,
            gap = (XP_TABLE[lv + 1] || 1.1 * XP_TABLE[lv]) - XP_TABLE[lv],
            n = Math.max(50, Math.round(0.2 * gap));
          return (gainXP(sk, n), `📜 ${fmt(n)} ${SKILLS[sk].name} XP`);
        }
        case "bless": {
          const sk = pickSk();
          try {
            const B = BLS();
            B[sk] = Math.max(B[sk] || 0, Date.now()) + 18e5;
          } catch (e) {}
          return `🙏 ${SKILLS[sk].name} blessed for 30 min`;
        }
        case "trink": {
          const miss = TRINKETS.filter(([id]) => !trSet()[id]),
            pool = miss.length ? miss : TRINKETS,
            [id, n, e] = pool[Math.floor(rnd() * pool.length)],
            had = trSet()[id];
          ((trSet()[id] = 1), add(id, 1));
          const got = TRINKETS.filter(([i]) => trSet()[i]).length;
          return had || got !== TRINKETS.length
            ? `${e} ${n} (trinket ${got}/${TRINKETS.length}${had ? ", a spare" : ""})`
            : `${e} ${n}! Trinket set complete: +1% XP in every skill, for good`;
        }
        case "rpot": {
          const n = 120 + 40 * Math.floor(5 * rnd());
          return ((S.rpot = (S.rpot || 0) + n), `🍲 +${n} ration pot points`);
        }
        case "kit": {
          const K = [
              ["gb_torch", 2],
              ["gb_rope", 1],
              ["gb_brooch_1", 1],
              ["gb_pick_1", 5],
              ["gb_bedroll", 1],
              ["gb_ration", 1],
            ].filter(([id]) => ITEMS[id]),
            [id, n] = K[Math.floor(rnd() * K.length)];
          return (add(id, n), `${n} × ${ITEMS[id].name}`);
        }
        case "pelt": {
          const L = chLvl(),
            P = [
              ["hare_fur", 0],
              ["otter_pelt", 50],
              ["fox_pelt", 65],
              ["wolf_pelt", 78],
              ["bear_pelt", 88],
            ]
              .filter(([id, l]) => ITEMS[id] && L >= l)
              .pop() || ["hare_fur"],
            n = 3 + Math.floor(3 * rnd());
          return (add(P[0], n), `${n} × ${ITEMS[P[0]].name}`);
        }
        case "dud":
          return (add("tr_rock", 1), "🪨 A nice rock. It is a very nice rock.");
        case "nada":
          return [
            "💨 Nothing! The wheel squeaks and stops.",
            "💨 Nothing! A moth flies out of the wheel.",
            "💨 Nothing! Better luck next spin.",
          ][Math.floor(3 * rnd())];
      }
      return o.apply(this, arguments);
    })(gwGive)));
//# sourceURL=spinplus.js
