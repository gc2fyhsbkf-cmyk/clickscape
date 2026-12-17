{
  const AM = ITEMS.amulet_of_strength;
  if (AM) {
    ((AM.name = "Warrior’s Pendant"), (AM.desc = "A ruby pendant worn by sellswords. Adds melee damage."));
    for (const a of Object.values(ACTIONS))
      a?.out?.amulet_of_strength && /strength/i.test(a.name || "") && (a.name = a.name.replace(/Amulet of strength/i, "Warrior’s Pendant"));
  }
  const ammoWarn = (what, msg) => {
    const c = S.combat;
    c.ammoWarn !== what && ((c.ammoWarn = what), OFF || toast(msg, "warn", 6e3));
  };
  playerAttack = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        const c = S.combat,
          w = wclass();
        "ranged" === w && ITEMS[S.equip.weapon]?.ammo
          ? !c.ammo || have(c.ammo) <= 0
            ? ammoWarn(
                "arrows",
                `${itemIcon("bronze_arrow")}<span><b>Out of arrows!</b> Load more in Combat › Loadout, or you will only be throwing insults.</span>`,
              )
            : "arrows" === c.ammoWarn && (c.ammoWarn = null)
          : "magic" === w &&
            standardMagic() &&
            (spellFor()
              ? "scrolls" === c.ammoWarn && (c.ammoWarn = null)
              : ammoWarn(
                  "scrolls",
                  `${itemIcon("scroll_storm_1")}<span><b>Out of spell scrolls!</b> Make or buy more scrolls to keep casting.</span>`,
                ));
      } catch (e) {}
      return r;
    })(playerAttack);
  const OFF_EFF_COST = [5e6, 5e7, 5e8, 5e9, 5e10],
    offEff = () => 0.5 + 0.1 * Math.min(5, S.offEff || 0);
  ((offlineParts = ((o) =>
    function () {
      const e = o.apply(this, arguments),
        b = Math.min(240, S.offBonus || 0);
      return (b && e.push(["🌙 Mega wheel", b / 60]), e);
    })(offlineParts)),
    (simulateOffline = ((o) =>
      function () {
        let away = 0,
          counted = 0;
        const eff = offEff();
        try {
          if (S.last && eff < 1) {
            const now = Date.now(),
              cap = 36e5 * offlineHours();
            ((away = now - S.last), (counted = Math.min(away, cap) * eff), (S.last = now - counted));
          }
        } catch (e) {}
        const r = o.apply(this, arguments);
        return (
          away > 6e4 &&
            !OFF_QUIET &&
            setTimeout(() => {
              try {
                const m = document.querySelector(".wb2 p.muted, #modal p.muted");
                if (!m) return;
                const b = m.querySelector("b");
                (b && (b.textContent = fmtTime(away / 1e3)),
                  m.insertAdjacentHTML(
                    "afterend",
                    `<p class="small">🌙 Crews work at <b>${Math.round(100 * eff)}%</b> while you are away, so that counted as <b>${fmtTime(counted / 1e3)}</b> of work.</p>`,
                  ));
              } catch (e) {}
            }, 60),
          r
        );
      })(simulateOffline)));
  var OFF_QUIET = !1;
  ((nightPanel = ((o) =>
    function () {
      const h = o.apply(this, arguments),
        L = Math.min(5, S.offEff || 0),
        c = OFF_EFF_COST[L];
      return (
        h +
        `<div class="panel night"><div class="row-between"><div><b>🌙 Night pay</b><br><small class="muted">Crews work at <b>${Math.round(100 * offEff())}%</b> while you are away${L < 5 ? `. Pay them more: ${Math.round(100 * (offEff() + 0.1))}%` : " (the most there is)"}.</small></div>${L < 5 ? `<button class="btn" data-act="off-eff" ${S.coins >= c ? "" : "disabled"}>🪙 ${fmt(c)}</button>` : ""}</div></div>`
      );
    })(nightPanel)),
    window.addEventListener(
      "click",
      (e) => {
        const b = e.target.closest?.('[data-act="off-eff"]');
        if (!b) return;
        e.stopImmediatePropagation();
        const L = Math.min(5, S.offEff || 0),
          c = OFF_EFF_COST[L];
        L >= 5 ||
          S.coins < c ||
          ((S.coins -= c),
          (S.offEff = L + 1),
          toast(`🌙 Night pay raised: crews now work at ${Math.round(100 * offEff())}% while you are away.`),
          (UI.force = !0),
          render());
      },
      !0,
    ));
  try {
    GW_MEGA.push(["m_night", "🌙", "+30 min away time (permanent)", 14]);
  } catch (e) {}
  gwGive = ((o) =>
    function (x) {
      return "m_night" === x?.[0]
        ? (S.offBonus || 0) >= 240
          ? o.call(this, GW_MEGA.find((y) => "m_10m" === y[0]) || x)
          : ((S.offBonus = (S.offBonus || 0) + 30), `🌙 +30 min away time for good (now +${S.offBonus} min in total)`)
        : o.apply(this, arguments);
    })(gwGive);
  const NEWMON = [
    [
      "sneaky_goblin",
      "Sneaky Goblin",
      "druid",
      16,
      "ranged",
      "goblin",
      "#2c3446",
      "🗡️",
      "Keeps to the shadows and darts in to stab. Up close it is never where your sword is, but out in the open an arrow finds it.",
    ],
    [
      "crag_harpy",
      "Crag Harpy",
      "minotaur",
      26,
      "ranged",
      "harpyfolk",
      null,
      "🦅",
      "Circles just out of reach of a blade, then drops on you. Bring a bow.",
    ],
    [
      "bat_swarm",
      "Cave Bat Swarm",
      "rockslug",
      33,
      "ranged",
      "inf_bat",
      "#4a3a5a",
      "🦇",
      "Too many and too quick to hit with a sword, and spells fizzle in the flurry. Arrows thin them out.",
    ],
    [
      "bandit_xbow",
      "Bandit Crossbowman",
      "ogre",
      51,
      "melee",
      "guard",
      "#6a4a2a",
      "🏹",
      "Deadly at a distance and hopeless once you close the gap. Get in close.",
    ],
    [
      "bog_troll",
      "Bog Troll",
      "cyclops",
      58,
      "melee",
      "troll",
      "#4a6a3a",
      "🧌",
      "Its slimy hide turns arrows and its thick skull shrugs off spells, but a good blade bites deep.",
    ],
  ];
  for (const [id, name, tpl, lvl, weak, art, tint, icon, blurb] of NEWMON) {
    const T = MONSTER_BY_ID[tpl];
    if (!T || MONSTER_BY_ID[id]) continue;
    const k = lvl / T.lvl,
      sc = (v) => ("number" == typeof v ? Math.max(1, Math.round(v * k)) : v),
      M = {
        ...T,
        id: id,
        name: name,
        name0: name,
        icon: icon,
        lvl: lvl,
        area: "overworld",
        hp: sc(T.hp),
        atk: sc(T.atk),
        def: sc(T.def),
        mh: sc(T.mh),
        b0: { ...T.b0, hp: sc(T.b0?.hp ?? T.hp), atk: sc(T.b0?.atk ?? T.atk), def: sc(T.b0?.def ?? T.def), mh: sc(T.b0?.mh ?? T.mh) },
        weak: weak,
        sr: { melee: "N", ranged: "N", magic: "N", [weak]: "W" },
        artAs: art,
        tint: tint,
        desc: blurb,
        blurb: blurb,
      };
    (delete M.resist, delete M.resistK);
    const i = MONSTERS.findIndex((m) => m.lvl > lvl && "overworld" === m.area);
    (MONSTERS.splice(i < 0 ? MONSTERS.length : i, 0, M), (MONSTER_BY_ID[id] = M));
  }
  pzFor = ((o) =>
    function (t) {
      return t?.artAs ? { id: t.artAs, tint: t.tint || void 0 } : o.apply(this, arguments);
    })(pzFor);
}
//# sourceURL=misc10.js
