const MTYPES = {
    beast: ["🐾", "Beast"],
    undead: ["💀", "Undead"],
    demon: ["😈", "Demon"],
    dragon: ["🐉", "Dragon"],
    humanoid: ["🧍", "Humanoid"],
    elemental: ["🌪️", "Elemental"],
    construct: ["🗿", "Construct"],
  },
  MTYPE_RULES = [
    [
      "undead",
      /skeleton|zombie|ghost|ghoul|wraith|spectre|spectral|banshee|crawling|grasping|bonelord|lich|revenant|sleepless|grave knight|blood maiden|countess|vampir|plague|dread|soulweaver|haunted|bone wyvern/i,
    ],
    ["dragon", /dragon|wyrm|wyvern|drake|hydra|serpenta|basilisk|cockatrice|rimewyrm/i],
    ["demon", /demon|\bimp\b|fiend|hellhound|cerberus|threefang|infernal|krazh|nyxara|entropy|pumpkin|hells gate|unmaker|void sovereign/i],
    ["construct", /golem|colossus|gargoyle|sentinel|warden|shrine|forgemaster|statue|scarecrow|obsidian|automaton|gilded/i],
    [
      "elemental",
      /elemental|fire giant|magma|pyre|ooze|blob|storm|smoke|dust (devil|wraith)|tide|ember|crystal|prism|portal|gaseous|flame|cinder|maelstr|snow|ice troll|rift|astral|starborn|leviathan|brinemaw|inferno|pyraxis|magmor/i,
    ],
    [
      "beast",
      /frog|spider|wolf|bear|crab|\brat\b|\bbat\b|boar|scorp|wasp|hive|swampjaw|ursa|scorpix|venomira|bloat|creeper|slug|thornback|bramble|gloom beast/i,
    ],
    [
      "humanoid",
      /\bman\b|woman|guard|knight|mage|druid|zealot|goblin|\bork\b|ogre|troll|giant|warlord|cyclops|minotaur|shaman|bandit|archer|brute|seraph|queen|king|lord|deepkin|harpy|thief|pirate|monk|wizard|akhenon|sobekar|baboonar|scarabis|aurelion|maiden|ysolde|ronbark|brakka|hvarak|trindf|pain the|skyreaver|lyra/i,
    ],
  ],
  mtypeOf = (m) => {
    if (!m) return "beast";
    if (m.mtype) return m.mtype;
    const n = (m.name || "").replace(/^Echo /, "");
    for (const [t, re] of MTYPE_RULES) if (re.test(n)) return (m.mtype = t);
    return (m.mtype = "beast");
  };
for (const m of Object.values(MONSTERS)) mtypeOf(m);
const mtypeTag = (m) => {
    const [e, n] = MTYPES[mtypeOf(m)];
    return `${e} ${n}`;
  },
  OIL_CYCLE = [
    ["bones", "humanoid", "beast", "Hunter's"],
    ["wolf_bones", "beast", "undead", "Moonbite"],
    ["ashes", "undead", "demon", "Hallowed"],
    ["demonic_bones", "demon", "dragon", "Hellfire"],
    ["dragon_bones", "dragon", "humanoid", "Bloodfire"],
    ["big_bones", "humanoid", "construct", "Shatter"],
    ["deepkin_bones", "beast", "elemental", "Tidebane"],
  ],
  OIL_TIER = [
    ["I", 0.25, 0.15, 10, 2, 1, 0],
    ["II", 0.4, 0.25, 20, 4, 2, 35],
    ["III", 0.6, 0.35, 40, 8, 3, 70],
  ],
  OIL_PEN = 0.1,
  OIL_TINT = {
    beast: "#8a6a3a",
    undead: "#b8c8d8",
    demon: "#c83a2a",
    dragon: "#e06a1a",
    humanoid: "#a02040",
    construct: "#8a8a7a",
    elemental: "#3a9ad8",
  },
  OIL_GRADES = ["", "Super ", "Ultra ", "Hyper ", "Ultimate "],
  OIL_GRADE_FALL = 0.35,
  OIL_PART = {
    beast: ["part_beast", "Feral Fang", "shard", "#e8dcc0", "A fang from a tiered beast."],
    undead: ["part_undead", "Grave Dust", "ashes", "#9aa8b8", "Dust from a tiered undead."],
    demon: ["part_demon", "Demonic Blood", "jar", "#b8201a", "Blood from a tiered demon."],
    dragon: ["part_dragon", "Dragon Scale", "shard", "#d8701a", "A scale from a tiered dragon."],
    humanoid: ["part_humanoid", "Warrior's Sigil", "emblem", "#c8a040", "A sigil carried by tiered fighters."],
    elemental: ["part_elemental", "Elemental Core", "orb", "#3aa8e8", "The core of a tiered elemental."],
    construct: ["part_construct", "Runic Cog", "material", "#8a8a7a", "A cog from a tiered construct."],
  };
ITEMS.demonic_bones && (ITEMS.demonic_bones.name = "Demonic Bones");
for (const [t, [id, n, kind, tint, d]] of Object.entries(OIL_PART))
  item(id, n, 2e3, { cat: "drop", kind: kind, tint: tint, desc: `${d} Brewed into Super to Ultimate oils and lacquers.` });
const OIL_BANE = {
    beast: "fangbane",
    undead: "ghostsage",
    demon: "halowort",
    dragon: "potato_cactus",
    humanoid: "duskbell",
    elemental: "eye_of_newt",
    construct: "rockroot",
  },
  OIL = {},
  OIL_LV = [1, 4, 8, 12, 16, 20, 24],
  oilLad = (lad, i) => {
    const L = (LADDER_ORDER[lad] || []).filter((x) => ITEMS[x]);
    return L[Math.min(L.length - 1, i)];
  },
  oilName = (kind, vs, g, ti) =>
    `${OIL_GRADES[g]}${MTYPES[vs][1]} ${"oil" === kind ? "Slaying Oil" : "Warding Lacquer"} ${OIL_TIER[ti][0]}`;
(OIL_CYCLE.forEach(([bone, from, vs], i) => {
  if (ITEMS[bone])
    for (let g = 0; g <= 4; g++)
      OIL_TIER.forEach(([sfx, bonus, cut, kills, nb, nh, off], ti) => {
        for (const kind of ["oil", "lac"]) {
          const id = `${kind}_${vs}_${ti + 1}${g ? `_g${g}` : ""}`,
            lvl = OIL_LV[i] + off + ("lac" === kind ? 2 : 0),
            pl = (n) => ("Undead" === n ? n : n + "s"),
            vsName = MTYPES[vs][1],
            fromName = MTYPES[from][1],
            label = oilName(kind, vs, g, ti),
            inp = { [bone]: nb + 2 * g };
          0 === g ? (inp[`mherb_${ti + 1}`] = nh) : ITEMS[OIL_BANE[vs]] && (inp[OIL_BANE[vs]] = nh + g - 1);
          const car = oilLad("oil" === kind ? "fish" : "log", [0, 2, 4][ti] + 3 * g);
          if ((car && (inp[car] = "oil" === kind ? ti + 1 : nb), g)) {
            const pt = OIL_PART["oil" === kind ? from : vs][0];
            inp[pt] = (inp[pt] || 0) + g;
          }
          4 === g && ITEMS.kingsroot && (inp.kingsroot = 1);
          const val = Object.entries(inp).reduce((v, [k, q]) => v + (ITEMS[k]?.value || 1) * q, 0);
          (item(id, label, Math.round(1.2 * val), {
            cat: "herb",
            kind: "potion",
            tint: OIL_TINT[vs],
            coat: kind,
            desc:
              ("oil" === kind
                ? `Coat your weapon: +${100 * bonus}% damage against ${pl(vsName)}, −10% against ${pl(fromName)}. Lasts ${kills} kills.`
                : `Coat your armour: take ${100 * cut}% less damage from ${pl(vsName)}. Lasts ${kills} kills.`) +
              ` ${g ? `${OIL_GRADES[g].trim()} grade: full strength on monsters up to ✴️${g}.` : "Full strength on untiered monsters (✴️0)."} Weaker on higher tiers. Apply it in Combat.`,
          }),
            (OIL[id] = { kind: kind, vs: vs, from: from, bonus: bonus, cut: cut, kills: kills, g: g }));
          const hp = Math.round(8 + lvl / 6),
            xp = Math.round(spLine(0, lvl) * hp * 10) / 10;
          if (
            (act3({
              id: `h_${id}`,
              st: "herb",
              name: label,
              lvl: lvl,
              xp: xp,
              hp: hp,
              inp: inp,
              out: { [id]: 1 },
              icon: id,
              _s: 0,
              _s0: 0,
              _L: lvl,
              _E: lvl,
              _xpS: xp,
              _xpSet: xp,
              _oilG: g,
            }),
            (SOURCES[id] ||= []).unshift(`Herbalism: ${label}${g ? ` (opens at Transcendence ${g})` : ""}`),
            !g)
          )
            try {
              UL[`h_${id}`] = lvl;
            } catch (e) {}
        }
      });
}),
  (recalc = ((o) =>
    function () {
      try {
        const td = "function" == typeof tcount ? tcount() : 0;
        for (const a of STATION_ACTIONS.herb || [])
          a?._oilG && (null == a._oilL && (a._oilL = a.lvl), (a.lvl = td >= a._oilG ? a._oilL : 9999));
      } catch (e) {}
      return o.apply(this, arguments);
    })(recalc)));
for (const a of STATION_ACTIONS.herb || []) {
  if (!a || a.id.startsWith("h_oil_") || a.id.startsWith("h_lac_")) continue;
  const p = ITEMS[Object.keys(a.out || {})[0]]?.potion;
  p && ["atk", "str", "def", "rng", "mag"].some((k) => k in p) && ((a.retired = !0), (a.lvl = 9999));
}
globalThis.__ladDirty = !0;
const coat = () => (S.coat ||= { oil: null, lac: null });
function coatApply(id) {
  const o = OIL[id];
  if (!o || !remove(id, 1)) return;
  const slot = "oil" === o.kind ? "oil" : "lac",
    had = coat()[slot];
  ((coat()[slot] = { id: id, left: o.kills }),
    toast(
      `${"oil" === o.kind ? "🗡️" : "🛡️"} ${ITEMS[id].name} applied${had ? ` (replaced ${ITEMS[had.id]?.name})` : ""}: ${o.kills} kills.`,
      "pet",
      3500,
    ),
    (UI.force = !0),
    render());
}
const oilGrade = (o, m) => Math.pow(0.35, Math.max(0, (m?.tierV || 0) - (o.g || 0))),
  oilMult = (m) => {
    const c = coat().oil,
      o = c && OIL[c.id];
    if (!o || !m) return 1;
    const t = mtypeOf(m);
    return t === o.vs ? 1 + o.bonus * oilGrade(o, m) : t === o.from ? 0.9 : 1;
  };
function coatPanel() {
  const m = curMon(),
    t = mtypeOf(m),
    c = coat(),
    cur = (slot) => {
      const x = c[slot];
      if (!x) return `<small class="muted">${"oil" === slot ? "No oil" : "No lacquer"}</small>`;
      const o = OIL[x.id],
        good = o.vs === t && 1 === oilGrade(o, m);
      return `<span class="co-on ${good ? "good" : ""}">${itemIcon(x.id)}<b>${ITEMS[x.id].name}</b><small>${x.left} kills · vs ${MTYPES[o.vs][1]}${"undead" === o.vs ? "" : "s"}${good ? " ✓" : ""}</small></span>`;
    },
    owned = Object.keys(OIL)
      .filter((id) => have(id))
      .sort((a, b) => (OIL[b].vs === t) - (OIL[a].vs === t) || (OIL[b].g || 0) - (OIL[a].g || 0));
  return `<div class="panel cb-sec co-sec"><h3>🧴 Oils &amp; lacquers <small class="muted">· ${m ? `${m.name} is a <b>${mtypeTag(m)}</b>` : ""}</small></h3>\n    <div class="co-cur">${cur("oil")}${cur("lac")}</div>\n    ${
    owned.length
      ? `<div class="co-list">${owned
          .map((id) => {
            const o = OIL[id];
            return `<button class="co-btn ${o.vs === t && 1 === oilGrade(o, m) ? "good" : ""}" data-act="coat" data-id="${id}" title="${ITEMS[id].desc}">${itemIcon(id)}<span>${ITEMS[id].name}</span><small>×${fmt(have(id))}</small></button>`;
          })
          .join("")}</div>`
      : '<p class="small muted">Brew oils and lacquers in Herbalism from monster bones.</p>'
  }</div>`;
}
((maxHit = ((f) =>
  function (t, e) {
    const r = f.apply(this, arguments);
    try {
      return Math.max(1, Math.floor(r * oilMult(e || curMon())));
    } catch (er) {
      return r;
    }
  })(maxHit)),
  (reduction = ((f) =>
    function () {
      const r = f.apply(this, arguments);
      try {
        const c = coat().lac,
          o = c && OIL[c.id];
        if (o && mtypeOf(curMon()) === o.vs) return 1 - (1 - r) * (1 - o.cut * oilGrade(o, curMon()));
      } catch (e) {}
      return r;
    })(reduction)),
  (killMonster = ((f) =>
    function (m) {
      const r = f.apply(this, arguments);
      try {
        for (const slot of ["oil", "lac"]) {
          const c = coat()[slot];
          c &&
            --c.left <= 0 &&
            ((coat()[slot] = null), OFF || toast(`${"oil" === slot ? "🗡️" : "🛡️"} Your ${ITEMS[c.id]?.name} has worn off.`, "warn", 3500));
        }
      } catch (e) {}
      return r;
    })(killMonster)),
  (VIEWS.combat = ((f) =>
    function () {
      const h = String(f.apply(this, arguments)),
        re = /<div class="panel cb-sec"><h3>🧪 Potion belt/;
      return re.test(h) ? h.replace(re, coatPanel() + "$&") : h + coatPanel();
    })(VIEWS.combat)),
  window.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="coat"]');
      b && (e.stopImmediatePropagation(), coatApply(b.dataset.id));
    },
    !0,
  ));
try {
  openMonInfo = ((f) =>
    function (id) {
      const r = f.apply(this, arguments);
      try {
        const h = document.querySelector("#modal h2"),
          m = MONSTER_BY_ID[id];
        h && m && !h.querySelector(".mt-tag") && h.insertAdjacentHTML("beforeend", ` <small class="mt-tag">${mtypeTag(m)}</small>`);
      } catch (e) {}
      return r;
    })(openMonInfo);
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.co-cur{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px}\n.co-on{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:8px;background:rgba(0,0,0,.3);border:1px solid rgba(232,192,96,.25)}\n.co-on.good{border-color:#5ad06a}.co-on small{color:var(--muted);font-size:.72rem}.co-on .ico,.co-btn .ico{width:24px!important;height:24px!important}\n.co-list{display:flex;gap:6px;flex-wrap:wrap}\n.co-btn{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:8px;border:1px solid rgba(232,192,96,.3);background:rgba(20,16,10,.7);color:#f4e6c8;font:inherit;font-size:.8rem;cursor:pointer}\n.co-btn.good{border-color:#5ad06a;box-shadow:0 0 0 1px rgba(90,208,106,.4) inset}.co-btn small{color:var(--muted)}\n.mt-tag{font-size:.7rem;color:#ffd86a;margin-left:6px}"),
    document.head.appendChild(s));
}
//# sourceURL=oils.js
