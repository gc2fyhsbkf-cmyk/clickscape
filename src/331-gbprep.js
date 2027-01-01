try {
  ((GB_SACK[0][0] = 6), (GB_SACK[1][0] = 10), (GB_SACK[2][0] = 14), (GB_SACK[3][0] = 20));
} catch (e) {}
const gbUnl = () => (S.gbUnl ||= {}),
  RATION = {
    gb_ration: { pts: 200, por: 3, portion: "gb_portion", heal: 4 },
    gb_ration2: { pts: 260, por: 4, portion: "gb_portion2", heal: 5, unl: "ration2" },
  };
(item("gb_ration", "Adventurer's Rations", 40, { cat: "tool", emoji: "🥘" }),
  item("gb_ration2", "Hearty Rations", 70, { cat: "tool", emoji: "🍲" }),
  item("gb_portion", "Ration portion", 0, { cat: "tool", emoji: "🥘", heal: 16 }),
  item("gb_portion2", "Hearty portion", 0, { cat: "tool", emoji: "🍲", heal: 20 }));
const rpot = () => (S.rpot ||= 0),
  rpFoods = () =>
    Object.keys(S.bank).filter((id) => S.bank[id] > 0 && "food" === ITEMS[id]?.cat && ITEMS[id].heal > 0 && !id.startsWith("gb_"));
function rpTip(id) {
  const n = have(id);
  n && (remove(id, n), (S.rpot = rpot() + n * ITEMS[id].heal));
}
function rpMake(id, all) {
  const R = RATION[id];
  if (R.unl && !gbUnl()[R.unl]) return;
  let n = Math.floor(rpot() / R.pts);
  if ((all || (n = Math.min(1, n)), n)) {
    ((S.rpot -= n * R.pts), add(id, n));
    try {
      gainXP("cooking", n * ("gb_ration2" === id ? 60 : 40));
    } catch (e) {}
    toast(`${n} × ${ITEMS[id].name} packed`);
  }
}
function rpHTML() {
  const p = rpot(),
    R1 = RATION.gb_ration,
    R2 = RATION.gb_ration2,
    h2 = gbUnl().ration2;
  return `<div class="rp"><span class="rp-ic">🍲</span><div class="rp-m"><b>Ration pot</b> <small>${fmt(p)} pts · a ration costs ${R1.pts}${h2 ? `, hearty ${R2.pts}` : ""}</small><span class="rp-bar"><i style="width:${Math.min(100, (p / R1.pts) * 100)}%"></i></span></div>\n    <button class="btn small ghost" data-act="rp-tip">Tip in food</button><button class="btn small" data-act="rp-make" data-id="gb_ration" ${p >= R1.pts ? "" : "disabled"}>🥘 ×${Math.floor(p / R1.pts)}</button>${h2 ? `<button class="btn small" data-act="rp-make" data-id="gb_ration2" ${p >= R2.pts ? "" : "disabled"}>🍲 ×${Math.floor(p / R2.pts)}</button>` : ""}</div>`;
}
function rpModal() {
  const fs = rpFoods().sort((a, b) => ITEMS[a].heal - ITEMS[b].heal),
    tot = fs.reduce((s, id) => s + have(id) * ITEMS[id].heal, 0);
  openModal(
    `<div class="item-modal rp-modal"><h2>🍲 Tip food into the pot</h2><p class="muted small">Every cooked food adds its heal value to the pot. ${RATION.gb_ration.pts} points makes one Adventurer's Ration: one sack slot, ${RATION.gb_ration.por} portions of +${RATION.gb_ration.heal} Stamina. Pot now: <b>${fmt(rpot())}</b>.</p>\n    <div class="rp-list">${fs.map((id) => `<div class="rp-row">${itemIcon(id)}<span>${ITEMS[id].name}<small>${fmt(have(id))} × ${ITEMS[id].heal} = ${fmt(have(id) * ITEMS[id].heal)} pts</small></span><button class="btn small" data-act="rp-one" data-id="${id}">Tip in</button></div>`).join("") || '<small class="muted">No cooked food in the bank.</small>'}</div>\n    ${fs.length ? `<button class="btn" data-act="rp-all" style="width:100%;margin-top:8px">Tip in everything (+${fmt(tot)} pts)</button>` : ""}</div>`,
  );
}
((gbStart = ((o) =>
  function () {
    const M = GB_BOOK.mods || {},
      re = M.noPack ? new RegExp(M.noPack) : null;
    for (const id of Object.keys(GB_UI.packSel)) ((re && re.test(id)) || ITEMS[id]?.slot) && delete GB_UI.packSel[id];
    const res = o.apply(this, arguments);
    try {
      const r = gbRun();
      if (r) {
        for (const [id, R] of Object.entries(RATION)) {
          const n = r.pack[id] || 0;
          n && (delete r.pack[id], (r.pack[R.portion] = (r.pack[R.portion] || 0) + n * R.por));
        }
        const fur = r.pack.gb_bedroll2 || 0;
        fur && (delete r.pack.gb_bedroll2, (r.pack.gb_bedroll = (r.pack.gb_bedroll || 0) + fur), (r.fur = fur));
      }
    } catch (e) {}
    return res;
  })(gbStart)),
  (gbEnd = ((o) =>
    function (e) {
      const r = gbRun(),
        g = gbS(),
        E = GB_END[e],
        newU = E?.unlock && !gbUnl()[E.unlock];
      try {
        if (r) {
          for (const R of Object.values(RATION)) {
            const n = r.pack[R.portion] || 0;
            n && ((S.rpot = rpot() + n * Math.round(R.pts / R.por)), delete r.pack[R.portion]);
          }
          const fur = Math.min(r.fur || 0, r.pack.gb_bedroll || 0);
          fur && ((r.pack.gb_bedroll -= fur), (r.pack.gb_bedroll2 = fur));
        }
      } catch (x) {}
      const res = o.apply(this, arguments);
      try {
        newU && ((gbUnl()[E.unlock] = 1), (g.last.unlock = GB_UNLOCK_TXT[E.unlock]));
      } catch (x) {}
      return res;
    })(gbEnd)),
  (gbEnter = ((o) =>
    function (k) {
      const res = o.apply(this, arguments);
      try {
        const r = gbRun(),
          S2 = r && GB_BOOK.s[r.sec];
        S2?.camp &&
          r.fur > 0 &&
          !r["furc_" + r.sec] &&
          ((r["furc_" + r.sec] = 1),
          r.fur--,
          (r.stam = Math.min(r.stam0 + 3, r.stam + 3)),
          (r.stam0 = Math.max(r.stam0, r.stam)),
          GB_UI.msg.push("Your fur bedroll keeps the cold out: +3 more Stamina"));
      } catch (e) {}
      return res;
    })(gbEnter)));
const GB_UNLOCK_TXT = {
  ration2: "Unlocked: Hearty Rations (4 portions of +5) in the ration pot",
  bed2: "Unlocked: the Fur Bedroll (Crafting): camps give +3 more Stamina",
};
try {
  ((GB_END.cure.unlock = "ration2"), (GB_END.lurk_marr.unlock = "bed2"));
} catch (e) {}
item("gb_bedroll2", "Fur Bedroll", 90, { cat: "tool", emoji: "🛌" });
{
  const b = ACTIONS.cr_gb_bedroll;
  if (b) {
    const A = (ACTIONS.cr_gb_bedroll2 = {
      ...b,
      id: "cr_gb_bedroll2",
      name: "Fur Bedroll",
      lvl: 55,
      _L: 55,
      inp: { gb_bedroll: 1, otter_pelt: 1, wool_bolt: 1 },
      out: { gb_bedroll2: 1 },
      icon: "gb_bedroll2",
    });
    for (const k of ["lvl", "_L"]) Object.defineProperty(A, k, { get: () => 55, set() {}, configurable: !0 });
    Object.defineProperty(A, "retired", { get: () => !S?.gbUnl?.bed2, set() {}, configurable: !0 });
    try {
      const L = STATION_ACTIONS[b.st];
      L && !L.includes(A) && L.splice(L.indexOf(b) + 1, 0, A);
    } catch (e) {}
  }
}
const BROOCH = [
  ["gb_brooch_1", "Bronze Prayer Brooch", 1, 18, { bronze_bar: 1, holy_water: 1 }],
  ["gb_brooch_2", "Gold Prayer Brooch", 2, 48, { gold_bar: 1, holy_water: 2 }],
  ["gb_brooch_3", "Steel Prayer Brooch", 3, 72, { steel_bar: 1, holy_water: 3 }],
];
{
  const b = ACTIONS.cr_gb_rope;
  for (const [id, name, bonus, lvl, inp] of BROOCH)
    if ((item(id, name, 40 * bonus, { cat: "tool", emoji: "📿" }), b && Object.keys(inp).every((k) => ITEMS[k]))) {
      const A = (ACTIONS["cr_" + id] = { ...b, id: "cr_" + id, name: name, lvl: lvl, _L: lvl, inp: inp, out: { [id]: 1 }, icon: id });
      for (const k of ["lvl", "_L"]) Object.defineProperty(A, k, { get: () => lvl, set() {}, configurable: !0 });
      try {
        const L = STATION_ACTIONS[b.st];
        L && !L.includes(A) && L.push(A);
      } catch (e) {}
    }
}
const gbBrooch = (r) => [...BROOCH].reverse().find(([id]) => r.pack[id] > 0);
((GB_UI.broochOn = !1),
  (gbChoose = ((o) =>
    function (i) {
      const r = gbRun(),
        c = r && GB_BOOK.s[r.sec]?.c?.[i],
        B = r && c?.skill && GB_UI.broochOn && gbBrooch(r);
      if (((GB_UI.broochOn = !1), !B)) return o.apply(this, arguments);
      (r.pack[B[0]]--, (r.skill += B[2]));
      try {
        return o.apply(this, arguments);
      } finally {
        ((r.skill -= B[2]), GB_UI.msg.unshift(`📿 You pin on the ${B[1]}: +${B[2]} Skill for that test. It crumbles to dust.`));
      }
    })(gbChoose)));
const GB_WEAK = {
    "Drowned Thing": "melee",
    Scarecrow: "magic",
    "Giant Rat": "ranged",
    "Council Guard": "ranged",
    "Giant Eel": "ranged",
    "Bog Wolf": "melee",
    "Bridge-Keeper": "magic",
    "Black Marsh Hound": "ranged",
    "Drowned Priest": "magic",
    "Crow Swarm": "magic",
    "Mere Wyrm": "ranged",
    Ghoul: "melee",
    "Grave Crows": "ranged",
    "Agnes, the Witch of Punish": "melee",
    "Witch-Crow": "ranged",
    "Crypt Skeleton": "melee",
    "Gaunt Hound": "melee",
    "Ink Wretch": "magic",
    "The Gaoler": "ranged",
    "Brass Warden": "magic",
    "The Lurker": "ranged",
  },
  GB_STY = { melee: ["⚔️", "Melee"], ranged: ["🏹", "Ranged"], magic: ["🔮", "Magic"] },
  gbMyStyle = () => {
    try {
      const w = ITEMS[S.equip?.weapon];
      return w ? dtStyle(w) : "melee";
    } catch (e) {
      return "melee";
    }
  };
((gbEnter = ((o) =>
  function () {
    const res = o.apply(this, arguments);
    try {
      const F = gbRun()?.fight;
      if (F && !F._w) {
        F._w = 1;
        const w = Object.entries(GB_WEAK).find(([n]) => F.n.startsWith(n))?.[1];
        w && ((F.weak = w), w === gbMyStyle() && ((F.sk -= 2), (F.hit = 1)));
      }
    } catch (e) {}
    return res;
  })(gbEnter)),
  (gbPageHTML = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const r = gbRun(),
          F = r?.fight;
        if (F?.weak) {
          const [ic, nm] = GB_STY[F.weak];
          h = h.replace(
            /(<div class="gb-foe">[\s\S]*?<\/span>)/,
            `$1<em class="gb-weak ${F.hit ? "hit" : ""}">${ic} Weak to ${nm}${F.hit ? ": your weapon finds it (Skill −2)" : `. You are using ${GB_STY[gbMyStyle()][1]}.`}</em>`,
          );
        }
        if (r && !F) {
          const B = gbBrooch(r),
            sk = (GB_BOOK.s[r.sec]?.c || []).some((c) => c.skill && !gbChoiceState(r, c));
          B &&
            sk &&
            (h = h.replace(
              '<div class="gb-chs">',
              `<label class="gb-luck gb-brooch"><input type="checkbox" data-gbbrooch ${GB_UI.broochOn ? "checked" : ""}> 📿 Pin on your ${B[1]} for the next Skill test (+${B[2]}, used up)</label><div class="gb-chs">`,
            ));
        }
        h = h.replace(/(<b>)(\d+)(<\/b> (?:Ration portion|Hearty portion))/g, "$1$2$3");
      } catch (e) {}
      return h;
    })(gbPageHTML)),
  document.addEventListener(
    "change",
    (e) => {
      e.target.matches?.("[data-gbbrooch]") && (GB_UI.broochOn = e.target.checked);
    },
    !0,
  ));
try {
  ((GB_LIB.witch.rec = { cb: 18, hp: 27, style: "any", why: "Every style has foes it beats here." }),
    (GB_LIB.tower.rec = { cb: 36, hp: 72, style: "ranged", why: "The Lurker hates being kept at a distance." }));
} catch (e) {}
GB_UI.foodOpen = !1;
const gbDesc = (id) => {
  if (RATION[id]) return `${RATION[id].por} × +${RATION[id].heal} Stamina`;
  if ("gb_bedroll2" === id) return "camp + save, +3 more";
  if (isFood(id)) return `+${gbFoodHeal(id)} Stamina`;
  const P = GB_PICK.find((p) => p[0] === id);
  if (P) return `locks ${5 * P[2]}%`;
  const B = BROOCH.find((b) => b[0] === id);
  return B
    ? `+${B[2]} on a Skill test`
    : { gb_rope: "kept · climbs", gb_torch: "used · burns", gb_bedroll: "used · camp + save", holy_water: "used · blesses" }[id] ||
        GB_BOOK.mods?.extraPack?.[id] ||
        "";
};
function gbLobbyHTML() {
  gbSync();
  const g = gbS(),
    st = gbStats(),
    cap = GB_SACK[g.sack][0],
    sel = GB_UI.packSel,
    used = gbPackCount(sel),
    cx = g.codex,
    L = GB_LIB[GB_LOADED],
    M = GB_BOOK.mods || {},
    noPk = M.noPack ? new RegExp(M.noPack) : null,
    okId = (id) =>
      ITEMS[id] &&
      !ITEMS[id].slot &&
      !(noPk && noPk.test(id)) &&
      (gbPackable(id) || RATION[id] || "gb_bedroll2" === id || M.extraPack?.[id]);
  for (const id of Object.keys(sel)) (okId(id) && sel[id] > 0) || delete sel[id];
  const ends = Object.keys(cx.ends).filter((x) => !x.includes(":") && !/^chapter/.test(x)).length,
    R = g.last;
  let last = "";
  if (R)
    if (R.dead) last = `<div class="gb-last dead"><b>☠️ You died</b> at section ${GB_NUM[R.sec] || "?"}. Your pack was lost.</div>`;
    else {
      const back = Object.entries(R.back || {})
        .filter(([, n]) => n > 0)
        .map(([id, n]) => `${n} ${ITEMS[id]?.name}`);
      last = `<div class="gb-last"><b>📕 ${R.name}</b>${R.first ? " · first time!" : ""}${R.item ? `<br>🎁 ${ITEMS[R.item]?.name}` : ""}<br>🪙 ${fmt(R.coins)} (incl. ${R.gold} gold carried home)${R.drops?.length ? `<br>💀 Loot: ${R.drops.join(", ")}` : ""}${back.length ? `<br>🎒 Brought home: ${back.join(", ")}` : ""}${R.unlock ? `<br>✨ <b>${R.unlock}</b>` : ""}</div>`;
    }
  const rec = L.rec || {},
    my = gbMyStyle(),
    hp = (combatLevel(), LV.health || 10),
    ok = (b) => (b ? '<i class="ok">✓</i>' : '<i class="no">✗</i>'),
    recH = rec.cb
      ? `<div class="gbl-rec"><div class="gbl-rh">Recommended</div>\n    <span>⚔️ ${["Swordsmanship", "Archery", "Spellcasting"][["melee", "ranged", "magic"].indexOf(my)]} <b>${rec.cb}+</b> ${ok(gbStyleLvl() >= rec.cb)}<small>you: ${gbStyleLvl()} → Skill ${st.skill} · the level of the style you have equipped</small></span>\n    <span>❤️ Health <b>${rec.hp}+</b> ${ok(hp >= rec.hp)}<small>you: ${hp} → Stamina ${st.stam}</small></span>\n    <span>${"any" === rec.style ? '🎯 Style <b>any</b> <i class="ok">✓</i>' : `${GB_STY[rec.style][0]} <b>${GB_STY[rec.style][1]}</b> ${ok(my === rec.style)}`}<small>you: ${GB_STY[my][0]} ${GB_STY[my][1]}</small></span>\n    <p>${rec.why} Foes weak to your equipped style fight at −2 Skill.</p></div>`
      : "",
    chosen = [];
  for (const [id, n] of Object.entries(sel)) for (let i = 0; i < n; i++) chosen.push(id);
  const slots = Array.from({ length: cap }, (_, i) =>
      chosen[i]
        ? `<button class="gbl-slot on" data-act="gb-p" data-id="${chosen[i]}" data-n="-1" title="Take out ${ITEMS[chosen[i]].name}">${itemIcon(chosen[i])}</button>`
        : '<span class="gbl-slot"></span>',
    ).join(""),
    tile = (id) => {
      const n = sel[id] || 0;
      return `<button class="gbl-t ${n ? "on" : ""}" data-act="gb-p" data-id="${id}" data-n="1" ${used >= cap || n >= have(id) ? "disabled" : ""}>${itemIcon(id)}<b>${ITEMS[id].name}</b><small>${gbDesc(id)}</small><em>${fmt(have(id))}</em>${n ? `<u>${n}</u>` : ""}</button>`;
    },
    bank = Object.keys(S.bank).filter((id) => S.bank[id] > 0 && okId(id)),
    rat = bank.filter((id) => RATION[id]),
    foods = bank.filter((id) => !RATION[id] && isFood(id)).sort((a, b) => ITEMS[b].heal - ITEMS[a].heal),
    kit = bank.filter((id) => !RATION[id] && !isFood(id)).sort((a, b) => ITEMS[a].name.localeCompare(ITEMS[b].name)),
    banNote =
      (foods.slice(0, 4),
      foods.slice(4),
      M.packNote ? `<p class="gbl-ban">🚫 <b>No lock picks from home in this book.</b> ${M.packNote}</p>` : ""),
    nx = GB_SACK[g.sack + 1],
    sackUp = nx
      ? `<div class="gb-sack"><span>🎒 Bigger sack: ${cap} → ${nx[0]} slots</span><small>${Object.entries(nx[1])
          .map(([k, v]) => ("coins" === k ? `🪙${fmt(v)}` : `${v} ${ITEMS[k]?.name || k} (${fmt(have(k))})`))
          .join(
            " · ",
          )}</small><button class="btn small" data-act="gb-sack" ${Object.entries(nx[1]).every(([k, v]) => ("coins" === k ? S.coins >= v : have(k) >= v)) ? "" : "disabled"}>Upgrade</button></div>`
      : "",
    bms = [
      ["start", "From the beginning"],
      ...("witch" === GB_LOADED
        ? [
            ...(cx.bm.dawn ? [["dawn", "Bookmark: dawn at the docks"]] : []),
            ...(cx.bm.swampedge ? [["swampedge", "Bookmark: the swamp gate"]] : []),
            ...(cx.bm.merecross ? [["merecross", "Bookmark: the signpost at Punish"]] : []),
          ]
        : []),
    ];
  return `<div class="gb-book gb-lobby gbl2">\n    <div class="gbl-hero"><img src="art/gb/${GB_LOADED}.webp" alt="" onerror="this.remove()"><div><h2>${GB_BOOK.title}</h2><small>${L.sub || "Four chapters · three endings"}</small>\n      <div class="gbl-prog"><span>📖 ${Object.keys(cx.seen).length}/${L.total}</span><span>🏁 ${ends}/${L.endN}</span><span>🎲 ${cx.runs || 0}</span><span>☠️ ${cx.deaths || 0}</span></div></div></div>\n    ${last}<p class="small gbl-intro">${L.intro || "Friday night in Millbrook. Someone is cursing the town: rotten crops, a black well, children who won’t wake. They call her the Witch of Punish."}</p>\n    ${recH}\n    <div class="gb-modes">${Object.entries(
    GB_MODE,
  )
    .map(([k, M2]) => `<button class="btn small ${GB_UI.mode === k ? "" : "ghost"}" data-act="gb-mode" data-m="${k}">${M2.n}</button>`)
    .join(
      "",
    )}<small>${"hard" === GB_UI.mode ? "Enemies +6 Skill, ×1.75 Stamina. Rewards ×3, fight XP ×2." : "The book as written. Each fight won gives combat XP."}</small></div>\n    <h3 class="gbl-h">🎒 Your sack <small>${used}/${cap} slots${noPk ? "" : ` · picks ${gbPicks(sel)}/${gbPickCap()}`}</small></h3>\n    <div class="gbl-slots">${slots}</div><small class="muted">Tap an item to pack it, tap a slot to take it out. Die and the pack is lost; finish and what's left comes home.</small>\n    ${banNote}\n    <div class="gbl-cat">🍲 Food</div>${rpHTML()}\n    <div class="gbl-tiles">${rat.map(tile).join("") || '<small class="muted">No rations yet. Tip cooked food into the pot above to make Adventurer’s Rations: they are the only food you can take on an adventure.</small>'}</div>\n    <div class="gbl-cat">🧰 Kit</div><div class="gbl-tiles">${kit.map(tile).join("") || '<small class="muted">Make lock picks (Smithing), rope, torches, bedrolls or prayer brooches (Crafting), or holy water (Spiritualism).</small>'}</div>\n    ${sackUp}\n    <div class="gb-start">${bms.map(([k, n]) => `<button class="btn ${"start" === k ? "big" : ""}" data-act="gb-go" data-k="${k}">${"start" === k ? "📖 " : "🔖 "}${n}</button>`).join("")}</div>\n    <button class="btn ghost" data-act="gb-back">Back</button></div>`;
}
((VIEWS.skill = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      if ("cooking" === UI.skill)
        return (
          (() => {
            const rp = `<div class="panel rp-panel">${rpHTML()}<small class="muted">Rations pack into one adventure-sack slot each.</small></div>`,
              i = h.search(/<div class="fbar/);
            return i > 0 ? h.slice(0, i) + rp + h.slice(i) : h + rp;
          })()
        );
    } catch (e) {}
    return h;
  })(VIEWS.skill)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.("[data-act]");
      if (!b) return;
      const a = b.dataset.act,
        v = document.getElementById("view"),
        y = v ? v.scrollTop : 0,
        keep = () =>
          requestAnimationFrame(() => {
            const v2 = document.getElementById("view");
            v2 && (v2.scrollTop = y);
          });
      if ("gb-p" !== a && "gb-mode" !== a && "gb-sack" !== a) {
        if ("gbfood" === a) return ((GB_UI.foodOpen = !GB_UI.foodOpen), (UI.force = !0), render(), void keep());
        if ("rp-tip" === a) return rpModal();
        if ("rp-one" === a) return (rpTip(b.dataset.id), closeModal(), rpModal(), (UI.force = !0), render(), void keep());
        if ("rp-all" === a) {
          for (const id of rpFoods()) rpTip(id);
          return (closeModal(), (UI.force = !0), render(), void keep());
        }
        return "rp-make" === a ? (rpMake(b.dataset.id, !0), (UI.force = !0), render(), void keep()) : void 0;
      }
      setTimeout(keep, 0);
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.gbl2 .gbl-hero{display:flex;gap:12px;align-items:center;margin-bottom:8px}.gbl-hero img{width:92px;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.45);border:1px solid #c9a46a;flex:none}\n.gbl-hero h2{margin:2px 0;font-size:1.2rem;line-height:1.1}.gbl-hero small{display:block;color:#7a6040}\n.gbl-prog{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:6px;font-size:.78rem;font-weight:700}\n.gbl-intro{margin:6px 0}\n.gbl-rec{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:8px 0;padding:6px;border-radius:8px;background:rgba(120,90,40,.12);border:1px solid rgba(120,90,40,.35)}\n.gbl-rh{grid-column:1/-1;font-size:.62rem;text-transform:uppercase;letter-spacing:.06em;color:#7a6040;font-weight:700}\n.gbl-rec span{font-size:.8rem;line-height:1.2}.gbl-rec small{display:block;font-size:.66rem;color:#7a6040}.gbl-rec p{grid-column:1/-1;margin:2px 0 0;font-size:.7rem;color:#5a4630}\n.gbl-rec i{font-style:normal;font-weight:900}.gbl-rec i.ok{color:#2f8a3a}.gbl-rec i.no{color:#b0302a}\n.gbl-h{margin:10px 0 4px}.gbl-h small{font-weight:600;font-size:.75rem;color:#7a6040}\n.gbl-slots{display:grid;grid-template-columns:repeat(10,1fr);gap:3px;margin-bottom:3px}\n.gbl-slot{aspect-ratio:1;border-radius:6px;border:1.5px dashed rgba(120,90,40,.45);background:rgba(120,90,40,.06);display:flex;align-items:center;justify-content:center;padding:1px}\n.gbl-slot.on{border-style:solid;border-color:#a07a3a;background:rgba(255,240,200,.6);cursor:pointer}.gbl-slot .ico,.gbl-slot .gi,.gbl-slot img,.gbl-slot svg{width:100%!important;height:100%!important}\n.gbl-ban{margin:6px 0;padding:6px 8px;border-radius:8px;background:rgba(176,48,42,.1);border:1px solid rgba(176,48,42,.4);font-size:.78rem}\n.gbl-cat{margin:10px 0 4px;font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#7a6040}\n.gbl-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}\n.gbl-t{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 3px 4px;border-radius:8px;border:1px solid rgba(120,90,40,.4);background:rgba(255,248,230,.55);color:#2a1d10;font:inherit;cursor:pointer;min-width:0}\n.gbl-t:disabled{opacity:.45}.gbl-t.on{border-color:#2f8a3a;box-shadow:0 0 0 1px #2f8a3a inset;background:rgba(220,245,210,.7)}\n.gbl-t .ico,.gbl-t .gi,.gbl-t>img,.gbl-t>svg{width:30px!important;height:30px!important}\n.gbl-t b{font-size:.64rem;line-height:1.1;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.gbl-t small{font-size:.58rem;color:#6a5030;text-align:center;line-height:1.1}\n.gbl-t em{position:absolute;top:2px;right:4px;font-style:normal;font-size:.58rem;color:#7a6040}\n.gbl-t u{position:absolute;top:-6px;left:-4px;text-decoration:none;min-width:18px;height:18px;border-radius:9px;background:#2f8a3a;color:#fff;font-size:.7rem;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 4px}\n.gbl-more{display:block;width:100%;margin-top:5px;padding:5px;border:1px dashed rgba(120,90,40,.45);border-radius:8px;background:none;color:#6a5030;font:inherit;font-size:.78rem;cursor:pointer}\n.rp{display:flex;align-items:center;gap:6px;margin-bottom:6px;padding:6px 8px;border-radius:8px;background:rgba(120,90,40,.1);border:1px solid rgba(120,90,40,.3)}\n.rp-ic{font-size:1.4rem}.rp-m{flex:1;min-width:0}.rp-m small{color:#7a6040;font-size:.66rem}.rp-bar{display:block;height:5px;border-radius:3px;background:rgba(0,0,0,.15);overflow:hidden;margin-top:3px}.rp-bar i{display:block;height:100%;background:linear-gradient(90deg,#e0a040,#f0d070)}\n.rp-row{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid rgba(255,255,255,.07)}.rp-row span{flex:1}.rp-row small{display:block;color:var(--muted)}.rp-list{max-height:50vh;overflow:auto}\n.gb-weak{display:block;font-style:normal;font-size:.75rem;margin-top:2px;color:#7a6040}.gb-weak.hit{color:#2f8a3a;font-weight:700}\n.gb-brooch{margin:6px 0}.rp-panel .rp{background:rgba(255,216,106,.06);border-color:rgba(255,216,106,.25)}.rp-panel .rp-m small{color:var(--muted)}"),
      document.head.appendChild(s));
  })());
//# sourceURL=gbprep.js
