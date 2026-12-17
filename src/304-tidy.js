try {
  for (const a of Object.values(ACTIONS)) {
    if (a?.inp?.crushed_nest) {
      const q = a.inp.crushed_nest,
        inp = { ...a.inp };
      (delete inp.crushed_nest, (inp.bird_nest = (inp.bird_nest || 0) + q), (a.inp = inp));
    }
    a?.out?.crushed_nest && a.inp;
  }
  (ACTIONS.h_crush_nest && (ACTIONS.h_crush_nest.retired = !0), ITEMS.crushed_nest && (ITEMS.crushed_nest.hidden = !0));
} catch (e) {}
((add = ((o) =>
  function (id, n, ...r) {
    return o.call(this, "crushed_nest" === id ? "bird_nest" : id, n, ...r);
  })(add)),
  setTimeout(() => {
    try {
      const n = have("crushed_nest");
      n > 0 && (remove("crushed_nest", n), add("bird_nest", n));
    } catch (e) {}
  }, 2e3));
const FAM_IC = {
    beast: ["🐾", "Beast"],
    undead: ["💀", "Undead"],
    demon: ["😈", "Demon"],
    dragon: ["🐉", "Dragon"],
    humanoid: ["🧍", "Humanoid"],
    construct: ["⚙️", "Construct"],
    elemental: ["🌀", "Elemental"],
  },
  famBadge = (f, cls = "fam-b") => (FAM_IC[f] ? `<span class="${cls}" title="${FAM_IC[f][1]}">${FAM_IC[f][0]}</span>` : ""),
  famOfItem = (id) => {
    const m = /^(?:oil|lac)_([a-z]+)_/.exec(id || "");
    return m && FAM_IC[m[1]] ? m[1] : null;
  };
((itemIcon = ((o) =>
  function (id) {
    const h = o.apply(this, arguments),
      f = famOfItem(id);
    return f ? `<span class="fam-wrap">${h}${famBadge(f, "fam-ib")}</span>` : h;
  })(itemIcon)),
  (VIEWS.combat = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        h = h.replace(
          /(<button class="act-row mrow[^"]*" data-act="mon-pick" data-id="([^"]+)">\s*<span class="ar-icon[^>]*>[\s\S]*?<\/span>)/g,
          (m, all, id) => {
            const f = MONSTER_BY_ID[id]?.mtype;
            return f ? all + famBadge(f, "fam-row") : all;
          },
        );
        const cur = MONSTER_BY_ID[S.combat?.mon],
          f = cur?.mtype;
        f && (h = h.replace(/(<div class="mstage[\s\S]*?<div class="f-name">)/, `$1${famBadge(f, "fam-name")} `));
      } catch (e) {}
      return h;
    })(VIEWS.combat)));
{
  const s = document.createElement("style");
  ((s.textContent =
    ".fam-wrap{position:relative;display:inline-flex}.fam-ib{position:absolute;left:-3px;bottom:-3px;font-size:.62em;line-height:1;background:rgba(14,19,29,.85);border-radius:50%;padding:1px 2px;pointer-events:none}\n.tile .fam-ib{font-size:.9rem}.act-row .fam-row{font-size:1.05rem;margin-left:-4px;margin-right:2px;align-self:center}\n.fam-name{font-size:.95em;margin-right:2px}"),
    document.head.appendChild(s));
}
try {
  ITEMS.holy_brew && (ITEMS.holy_brew.hidden = !0);
  for (const a of Object.values(ACTIONS)) a?.out?.holy_brew && (a.retired = !0);
} catch (e) {}
try {
  ITEMS.oldstardust && (ITEMS.oldstardust.hidden = !0);
} catch (e) {}
((add = ((o) =>
  function (id, n, ...r) {
    if ("oldstardust" !== id) return o.call(this, id, n, ...r);
  })(add)),
  setTimeout(() => {
    try {
      let c = 0;
      for (const id of ["holy_brew", "oldstardust"]) {
        const n = have(id);
        n > 0 && ((c += n * Math.max(1, sellPrice(id))), remove(id, n));
      }
      c > 0 && (gainCoins(c), toast(`🧹 Retired items (Holy Brew / Stardust) were sold for 🪙${fmt(c)}.`, "", 5e3));
    } catch (e) {}
  }, 2500));
try {
  const scrolls = Object.keys(ITEMS).filter((k) => /^scroll_/.test(k) && !ITEMS[k].hidden && sellPrice(k) > 0);
  for (const q of QUESTS) {
    if (!q.cost) continue;
    const c = {};
    for (const [id, n] of Object.entries(q.cost)) {
      if (ITEMS[id] && !ITEMS[id].hidden) {
        c[id] = (c[id] || 0) + n;
        continue;
      }
      const v = sellPrice(id) || 5,
        best = scrolls.slice().sort((a, b) => Math.abs(Math.log(sellPrice(a) / v)) - Math.abs(Math.log(sellPrice(b) / v)))[0];
      best && (c[best] = (c[best] || 0) + n);
    }
    q.cost = c;
  }
} catch (e) {}
try {
  const ren = { dragonward_potion: "Dragonward Potion", lanternring: "Lantern Ring" };
  for (const [k, v] of Object.entries(ren)) ITEMS[k] && (ITEMS[k].name = v);
  for (const r of REGIONS || []) ("Wilderness" === r.name && (r.name = "Badlands"), "God Wars" === r.name && (r.name = "Warlords' Keep"));
  STATIONS.altar && /Gilded/.test(STATIONS.altar.name) && (STATIONS.altar.name = "Shrine");
  for (const m of MONSTERS)
    (/Blood Maiden/.test(m.name) && (m.name = m.name.replace("Blood Maiden", "Crimson Matron")),
      /Plague Bloat/.test(m.name) && (m.name = m.name.replace("Plague Bloat", "Rotbelly")));
  for (const p of Object.values(PETS || {})) ("Bloodhound" !== p?.name && "Trackhound" !== p?.name) || (p.name = "WolfBeast");
} catch (e) {}
try {
  SKN_RULES.push(
    [/Lunar spells/g, "Moon spells"],
    [/Elder Magicks/g, "Elder Arcana"],
    [/(?<!\w)Antifire(?!\w)/g, "Dragonward"],
    [/(?<!\w)Wilderness(?!\w)/g, "Badlands"],
    [/(?<!\w)God Wars(?!\w)/g, "Warlords' Keep"],
    [/Blood Maiden/g, "Crimson Matron"],
    [/Plague Bloat/g, "Rotbelly"],
    [/(?<!\w)Bloodhound(?!\w)/g, "WolfBeast"],
    [/(?<!\w)Lightbearer(?!\w)/g, "Lantern Ring"],
    [/Gilded altar/g, "Shrine"],
    [/Agility course/g, "Rooftop course"],
    [/(?<!\w)Holy Brew(?!\w)/g, "Restoring Elixir"],
  );
} catch (e) {}
try {
  for (const a of STATION_ACTIONS.rooftop_course || []) a.retired = !0;
  SKILLS.rooftop && Object.defineProperty(SKILLS, "rooftop", { value: SKILLS.rooftop, enumerable: !1, configurable: !0, writable: !0 });
  const i = SKILL_ORDER.indexOf("rooftop");
  i >= 0 && SKILL_ORDER.splice(i, 1);
} catch (e) {}
try {
  for (const pl of MPLACES) {
    const L = pl[1],
      i = L.findIndex((x) => "p_roof" === x.id);
    i >= 0 && L.splice(i, 1);
  }
} catch (e) {}
VIEWS.costume = ((o) =>
  function () {
    return String(o.apply(this, arguments)).replace(
      /<button class="look-row" data-act="look-edit" data-id="rooftop">[\s\S]*?<\/button>/,
      "",
    );
  })(VIEWS.costume);
try {
  Object.defineProperty(THV, "watch", { get: () => !1, set() {}, configurable: !0 });
} catch (e) {}
try {
  Object.defineProperty(UI, "stunUntil", { get: () => 0, set() {}, configurable: !0 });
} catch (e) {}
setInterval(() => {
  try {
    const b = document.querySelector('#nav [data-nav="combat"]');
    b && b.classList.toggle("fighting", !!S?.combat?.fighting);
  } catch (e) {}
}, 1e3);
{
  const u = (p) => {
      try {
        return artURL(p);
      } catch (e) {
        return p;
      }
    },
    s = document.createElement("style");
  ((s.textContent = `#nav [data-nav="combat"]:not(.fighting) .gi-nv-combat{background-image:url(${u("art/ui/n_combat1.webp")})!important}\n#nav [data-nav="combat"].fighting span{position:relative}#nav [data-nav="combat"].fighting span::after{content:'';position:absolute;right:-2px;top:-2px;width:9px;height:9px;border-radius:50%;background:#ff5a4a;box-shadow:0 0 6px #ff5a4a;animation:navFight 1.2s ease-in-out infinite}\n#nav [data-nav="combat"].fighting .gi-nv-combat{filter:drop-shadow(0 0 4px rgba(255,120,90,.8))}@keyframes navFight{50%{opacity:.35;transform:scale(.8)}}`),
    document.head.appendChild(s));
}
try {
  Object.defineProperty(THV, "warn", { get: () => !1, set() {}, configurable: !0 });
} catch (e) {}
try {
  ITEMS.holy_water ||
    (ITEMS.holy_water = {
      id: "holy_water",
      name: "Holy Water",
      value: 12,
      cat: "herb",
      kind: "potion",
      tint: "#bfe8ff",
      emoji: "💧",
      desc: "Water blessed at the shrine. Higher-tier oils and lacquers need it.",
    });
  const base = ACTIONS.p_bones;
  if (base && !ACTIONS.p_holy_water) {
    const a = {
      ...base,
      id: "p_holy_water",
      name: "Bless Holy Water",
      lvl: 10,
      _L: 10,
      xp: 1.2 * base.xp,
      _finXp: 1.2 * base.xp,
      inp: { vial_of_water: 1, bones: 1 },
      out: { holy_water: 1 },
      icon: "holy_water",
      _supWas: void 0,
      _supSlow: void 0,
    };
    ((ACTIONS.p_holy_water = a), (STATION_ACTIONS.altar ||= []).push(a));
  }
  for (const a of Object.values(ACTIONS)) {
    const o = Object.keys(a?.out || {})[0] || "",
      m = /^(?:oil|lac)_[a-z]+_([23])(?:_g\d)?$/.exec(o);
    !m || a.retired || a.inp?.holy_water || (a.inp = { ...a.inp, holy_water: +m[1] - 1 });
  }
  SOURCES.holy_water = ["Spiritualism Lv 10 · Shrine: Bless Holy Water (Vial of Water + Bones)"];
} catch (e) {}
((contracts = ((o) =>
  function () {
    const c = o.apply(this, arguments);
    try {
      for (const v of Object.values(c || {})) v?.items && (v.items = v.items.filter(([id]) => ITEMS[id] && !ITEMS[id].hidden));
    } catch (e) {}
    return c;
  })(contracts)),
  (add = ((o) =>
    function (id, n, ...r) {
      const it = ITEMS[id];
      if (!(it?.hidden && n > 0) || /^__/.test(id) || "misc" === it.cat || "emblem" === it.kind) return o.call(this, id, n, ...r);
      try {
        gainCoins(Math.max(1, Math.round(Math.min(100, sellPrice(id) || 1) * n)));
      } catch (e) {}
    })(add)));
try {
  const A = S?.clues?.active;
  A?.steps &&
    (A.steps = A.steps.map((s, i) =>
      "skill" === s?.type && (!ACTIONS[s.act] || ACTIONS[s.act].retired || ACTIONS[s.act]._thOld || ACTIONS[s.act]._lock)
        ? makeClueStep(A.tier, i || 1)
        : s,
    ));
} catch (e) {}
//# sourceURL=tidy.js
