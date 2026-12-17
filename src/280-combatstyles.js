const SR = { W: 1.3, N: 1, R: 0.5, I: 0 },
  SR_NAME = { W: "Weak", N: "Normal", R: "Resistant", I: "Impervious" },
  SR_TYPE = { beast: "NNN", humanoid: "NNN", undead: "NRN", elemental: "NRN", dragon: "RWN", construct: "NRR", demon: "NNR" },
  SR_STY = ["melee", "ranged", "magic"],
  SR_SPIRIT = /ghost|wraith|banshee|spectre|spectral|phantom|\bshade\b|dread|soulweaver/i,
  SR_KNIGHT = /knight|guard|warrior|armou?r|paladin|templar|champion/i,
  SR_MAGE = /mage|wizard|druid|shaman|sorc|zealot|witch|warlock|necro|hag\b|priest|cultist/i,
  SR_ARCHER = /archer|ranger|bowman|marksman/i,
  SR_FLIER = /\bbat\b|harpy|wyvern|bird|wasp|skyreaver|drake|gargoyle|griffin|roc\b/i;
function srBuild(m) {
  const n = (m.name0 || m.name || "") + " " + m.id,
    ty = mtypeOf(m);
  let r = (SR_TYPE[ty] || "NNN").split("");
  ("undead" === ty && SR_SPIRIT.test(n) && (r = ["I", "R", "W"]),
    "construct" === ty && /golem|colossus|statue/i.test(n) && ((r[0] = "W"), (r[2] = "I")),
    SR_KNIGHT.test(n) && "W" !== r[0] && (r[0] = "R"),
    SR_MAGE.test(n) && ((r[0] = "W"), "I" !== r[2] && (r[2] = "R")),
    SR_ARCHER.test(n) && ((r[2] = "I" === r[2] ? "I" : "W"), (r[1] = "W" === r[1] ? "N" : r[1])),
    SR_FLIER.test(n) && "I" !== r[0] && (r[0] = "R"),
    m.noMelee && (r[0] = "I"));
  const i = (s) => SR_STY.indexOf(s);
  (m.weak && i(m.weak) >= 0 && (r[i(m.weak)] = "W"),
    m.boss && m.resist && i(m.resist) >= 0 && (r[i(m.resist)] = "immune" === m.resistK ? "I" : "R"));
  let seen = !1;
  if (((r = r.map((x) => ("I" === x ? (seen ? "R" : ((seen = !0), "I")) : x))), !r.some((x) => "N" === x || "W" === x))) {
    const k = r.indexOf("R");
    r[k >= 0 ? k : 0] = "N";
  }
  return { melee: r[0], ranged: r[1], magic: r[2] };
}
for (const m of MONSTERS) m && (m.sr = srBuild(m));
const srOf = (m, sty) => (m?.sr && m.sr[sty]) || "N";
try {
  SV_OFF = !0;
} catch (e) {}
const EL_TYPE = {
    fire: { beast: 1.25, undead: 1.25, dragon: 0.75 },
    frost: { dragon: 1.25, demon: 1.25, elemental: 0.75 },
    storm: { construct: 1.25, beast: 1.25, elemental: 0.75 },
    earth: { elemental: 1.25, humanoid: 1.25, construct: 0.75 },
    light: { undead: 1.25, demon: 1.25 },
    shadow: { humanoid: 1.25, elemental: 1.25, undead: 0.75 },
  },
  curEl = () => {
    try {
      return standardMagic() ? scrollEl(spellFor()[1]) : null;
    } catch (e) {
      return null;
    }
  },
  elMult = (m, el) => (el && m ? (EL_TYPE[el]?.[mtypeOf(m)] ?? 1) : 1);
((maxHit = ((o) =>
  function (t, m = curMon()) {
    const n = o.apply(this, arguments);
    try {
      if (!(m && n > 0)) return n;
      const sty = wclass(),
        k = SR[srOf(m, sty)] * ("magic" === sty ? elMult(m, curEl()) : 1);
      return 1 === k ? n : k <= 0 ? 0 : Math.max(1, Math.floor(n * k));
    } catch (e) {
      return n;
    }
  })(maxHit)),
  (hitChance = ((o) =>
    function (t, s) {
      if (!t || "R" !== srOf(t, wclass())) return o.apply(this, arguments);
      const d = t.def;
      t.def = 1.6 * d;
      try {
        return o.apply(this, arguments);
      } finally {
        t.def = d;
      }
    })(hitChance)));
let SR_WARNED = "";
function spEffect(el, dmg, c) {
  try {
    const m = curMon();
    if ("storm" === el && Math.random() < 0.25 && c.mhp > 0) {
      const x = Math.min(c.mhp, dmg);
      ((c.mhp -= x), OFF || splat("m", x), c.mhp <= 0 && killMonster(m));
    } else
      "earth" === el
        ? (c.shatter = Math.min(3, (c.shatter || 0) + 1))
        : "light" === el && (c.hp = Math.min(maxHp(), (c.hp || 0) + Math.max(1, Math.round(0.05 * dmg))));
  } catch (e) {}
  return 0;
}
((playerAttack = ((o) =>
  function () {
    const m = curMon();
    if (m && "I" === srOf(m, wclass())) {
      const k = m.id + wclass();
      OFF || SR_WARNED === k || ((SR_WARNED = k), toast(`🛡️ ${m.name} is impervious to ${wclass()}. Switch style.`, "warn", 3500));
      try {
        OFF || splat("m", 0);
      } catch (e) {}
      return 0;
    }
    return o.apply(this, arguments);
  })(playerAttack)),
  (hitChance = ((o) =>
    function (t) {
      const k = S?.combat?.shatter || 0;
      if (!t || !k) return o.apply(this, arguments);
      const d = t.def;
      t.def = d * (1 - 0.1 * k);
      try {
        return o.apply(this, arguments);
      } finally {
        t.def = d;
      }
    })(hitChance)),
  (killMonster = ((o) =>
    function () {
      try {
        S?.combat && (S.combat.shatter = 0);
      } catch (e) {}
      return o.apply(this, arguments);
    })(killMonster)),
  (spellFor = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (S?.combat?.spell || (S.magicEl && "best" !== S.magicEl)) return r;
        const m = curMon();
        if (!m) return r;
        const opts = SPELLS.filter((x) => LV.magic >= x[0] && have(scrollId(x[1])));
        if (!opts.length) return r;
        const best = opts.map((x) => [x, x[2] * elMult(m, scrollEl(x[1]))]).sort((a, b) => b[1] - a[1])[0][0],
          w = rmaW?.("mstaff"),
          cap = w && RMA_SPELL?.[w];
        return null != cap && best[2] > cap ? [best[0], best[1], cap] : best;
      } catch (e) {
        return r;
      }
    })(spellFor)));
const CBT_ST = { attack: "melee", strength: "melee", defence: "melee", ranged: "ranged", magic: "magic" };
((cbtPick = ((o) =>
  function (t) {
    const sty = CBT_ST[t];
    if (!sty) return o.apply(this, arguments);
    const tmp = [];
    for (const m of MONSTERS) m && !m.needs && ["R", "I"].includes(srOf(m, sty)) && ((m.needs = "__sr"), tmp.push(m));
    try {
      return o.apply(this, arguments);
    } finally {
      for (const m of tmp) delete m.needs;
    }
  })(cbtPick)),
  (cbtGet = ((o) =>
    function (t) {
      try {
        const sty = CBT_ST[t],
          c = S.cbTask?.[t],
          m = c && MONSTER_BY_ID[c.mon];
        sty && m && ["R", "I"].includes(srOf(m, sty)) && delete S.cbTask[t];
      } catch (e) {}
      return o.apply(this, arguments);
    })(cbtGet)));
const SR_IC = { melee: "⚔️", ranged: "🏹", magic: "🔮" },
  SR_CL = { W: "sr-w", N: "sr-n", R: "sr-r", I: "sr-i" },
  srBadges = (m) =>
    SR_STY.map(
      (s) =>
        `<span class="sr-b ${SR_CL[srOf(m, s)]}" title="${SR_NAME[srOf(m, s)]} to ${s}">${SR_IC[s]} ${SR_NAME[srOf(m, s)]}${"I" === srOf(m, s) ? " 🔒" : ""}</span>`,
    ).join("");
((openMonsterInfo = ((o) =>
  function (id) {
    o.apply(this, arguments);
    try {
      const m = MONSTER_BY_ID[id],
        box = $("#modal .mon-info");
      if (!m || !box || box.querySelector(".sr-line")) return;
      const els = Object.entries(EL_TYPE)
        .filter(([, v]) => v[mtypeOf(m)] > 1)
        .map(([k]) => G_EL.find((x) => x[0] === k)?.[2] + " " + G_EL.find((x) => x[0] === k)?.[1]);
      box.insertAdjacentHTML(
        "afterbegin",
        `<p class="sr-line">${srBadges(m)}${els.length && "I" !== srOf(m, "magic") ? `<br><small class="muted">Spells that work best: ${els.join(", ")}</small>` : ""}</p>`,
      );
    } catch (e) {}
  })(openMonsterInfo)),
  (VIEWS.combat = ((o) =>
    function () {
      let h = o.apply(this, arguments);
      try {
        const m = curMon();
        if (!m) return h;
        const r = srOf(m, wclass()),
          note = `<div class="panel sr-note ${SR_CL[r]}">${srBadges(m)}${"I" === r ? `<b> Your ${wclass()} can't hurt ${m.name}.</b>` : "R" === r ? ` <small>${m.name} resists your ${wclass()}.</small>` : ""}</div>`;
        h = h.replace(/(<div class="panel cb-sec)/, `${note}$1`);
      } catch (e) {}
      return h;
    })(VIEWS.combat)));
const HERB_RN = [
  [/\bSage Leaf\b/g, "Ghostsage"],
  [/\bSage Seed\b/g, "Ghostsage Seed"],
  [/\bLavender\b/g, "Halowort"],
  [/\bPotato Cactus\b/g, "Scalethorn"],
  [/\bBelladonna\b/g, "Duskbell"],
  [/\bEye of Newt\b/g, "Salamander Eye"],
  [/\bMandrake\b/g, "Rockroot"],
  [/\bGinseng\b/g, "Kingsroot"],
  [/\bWolfsbane\b/g, "Fangbane"],
  [/\bRosemary\b/g, "Embercress"],
  [/\bMint\b/g, "Frostmint"],
  [/\bYarrow\b/g, "Mendleaf"],
  [/\bFennel Leaf\b/g, "Sunfennel"],
  [/\bFennel\b/g, "Sunfennel"],
  [/\bChamomile\b/g, "Dozebloom"],
  [/\bValerian\b/g, "Ironroot"],
  [/\bRose\b/g, "Briarrose"],
  [/\bBurdock Root\b/g, "Burrbark"],
  [/\bBurdock\b/g, "Burrbark"],
  [/\bWhite Berries\b/g, "Frostberries"],
  [/\bWhite Berry\b/g, "Frostberry"],
  [/\bUnholy Wine\b/g, "Profane Wine"],
];
try {
  (RN_PHRASE.push(...HERB_RN), rnApply(), setTimeout(rnApply, 0));
} catch (e) {}
for (let i = 1; i <= 7; i++)
  for (const [o, n] of [
    ["wind", "storm"],
    ["water", "frost"],
    ["lightning", "storm"],
  ]) {
    const id = `scroll_${o}_${i}`,
      to = `scroll_${n}_${i}`;
    !ITEMS[id] &&
      ITEMS[to] &&
      item(id, ITEMS[to].name, ITEMS[to].value, { cat: "ammo", kind: "scroll", tint: ITEMS[to].tint, retired: !0, hidden: !0 });
  }
const SC_OLD = (id) => {
  const m = /^scroll_(wind|water|lightning)_(\d)$/.exec(id);
  return m ? `scroll_${"water" === m[1] ? "frost" : "storm"}_${m[2]}` : null;
};
for (const a of Object.values(ACTIONS))
  if (a) {
    for (const f of ["inp", "out"])
      if (a[f])
        for (const k of Object.keys(a[f])) {
          const n = SC_OLD(k);
          n && ((a[f][n] = (a[f][n] || 0) + a[f][k]), delete a[f][k]);
        }
    a.thieve?.loot && (a.thieve.loot = a.thieve.loot.map((x) => (Array.isArray(x) && SC_OLD(x[0]) ? [SC_OLD(x[0]), ...x.slice(1)] : x)));
  }
for (const m of MONSTERS) m?.d0 && (m.d0 = m.d0.map((x) => (SC_OLD(x[0]) ? [SC_OLD(x[0]), ...x.slice(1)] : x)));
for (const id of Object.keys(ITEMS)) /^(cbmark_|trial_)/.test(id) && (ITEMS[id].hidden = !0);
function bankTidy() {
  if (!S?.bank) return;
  let c = 0;
  for (const id of Object.keys(S.bank)) {
    const n = SC_OLD(id);
    n && S.bank[id] > 0 && ((S.bank[n] = (S.bank[n] || 0) + S.bank[id]), delete S.bank[id]);
  }
  const sd = S.bank.oldstardust || 0;
  (sd > 0 && ((c = sd * Math.max(1, ITEMS.oldstardust?.value || 1)), (S.coins += c), delete S.bank.oldstardust),
    S.magicEl && !G_EL.some((x) => x[0] === S.magicEl) && "best" !== S.magicEl && (S.magicEl = "best"),
    S.combat?.spell && SC_OLD(S.combat.spell) && (S.combat.spell = SC_OLD(S.combat.spell)),
    c > 0 &&
      !bankTidy.told &&
      ((bankTidy.told = 1),
      setTimeout(() => toast(`🌠 Stardust is gone with the shooting stars: yours sold for 🪙${fmt(c)}.`, "pet", 6e3), 2500)));
}
(ITEMS.oldstardust && ((ITEMS.oldstardust.retired = !0), (ITEMS.oldstardust.hidden = !0)),
  (recalc = ((o) =>
    function () {
      try {
        bankTidy();
      } catch (e) {}
      return o.apply(this, arguments);
    })(recalc)));
const ART1 = [
  "part_beast",
  "part_undead",
  "part_demon",
  "part_dragon",
  "part_humanoid",
  "part_elemental",
  "part_construct",
  "limpwurt_root",
  "eye_of_newt",
  "wine_of_mortis",
  "vial_of_water",
  "prayer_potion",
  "super_restore",
  "mystery_box",
  "casket",
  "bird_nest",
  "xp_lamp",
  "present",
];
for (const id of ART1)
  if (ITEMS[id]) {
    ITEM_ART[id] = { v: 1 };
    try {
      delete _iconCache[id];
    } catch (e) {}
  }
for (let i = 1; i <= 7; i++) ITEMS[`pot_spirit_${i}`] && (ITEM_ART[`pot_spirit_${i}`] = { v: 1, as: "pot_spirit" });
for (const [el] of G_EL)
  for (let i = 1; i <= 7; i++) ITEMS[`scroll_${el}_${i}`] && (ITEM_ART[`scroll_${el}_${i}`] = { v: 1, as: `sc_${el}` });
for (const [id, o] of Object.entries(OIL)) ITEM_ART[id] = { v: 1, as: `${"oil" === o.kind ? "oilart" : "lacart"}_${o.vs}` };
const OIL_BADGE = ["", "S", "U", "H", "★"],
  OIL_ROMAN = ["I", "II", "III"];
itemIcon = ((o) =>
  function (id) {
    const h = o.apply(this, arguments);
    try {
      const b = "string" == typeof id ? id.replace(/__q\d+$/, "") : id,
        x = OIL[b];
      if (x && h.includes("<image")) {
        const t = (+b.match(/_(\d)(?:_g\d)?$/)?.[1] || 1) - 1,
          g = x.g || 0,
          badge =
            (g
              ? `<circle cx="11" cy="11" r="10" fill="#1a1410" stroke="#e8c060" stroke-width="2"/><text x="11" y="15.5" text-anchor="middle" font-size="13" font-weight="800" fill="#ffd86a">${OIL_BADGE[g]}</text>`
              : "") +
            `<rect x="40" y="48" width="${7 * OIL_ROMAN[t].length + 8}" height="14" rx="4" fill="#1a1410" stroke="#e8c060" stroke-width="1.5"/><text x="${44 + 3.5 * OIL_ROMAN[t].length}" y="59" text-anchor="middle" font-size="11" font-weight="800" fill="#ffd86a">${OIL_ROMAN[t]}</text>`;
        return h.replace(/<\/svg>\s*$/, `${badge}</svg>`);
      }
    } catch (e) {}
    return h;
  })(itemIcon);
try {
  for (const k in _iconCache) /^(oil_|lac_|scroll_|part_|pot_spirit)/.test(k) && delete _iconCache[k];
} catch (e) {}
{
  const s = document.createElement("style");
  ((s.textContent =
    ".sr-line,.sr-note{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.sr-b{font-size:.75rem;padding:2px 7px;border-radius:999px;border:1px solid rgba(255,255,255,.15);background:rgba(0,0,0,.3)}\n.sr-b.sr-w{border-color:#5ad06a;color:#8ef09a}.sr-b.sr-r{border-color:#e8a030;color:#ffc870}.sr-b.sr-i{border-color:#e84a3a;color:#ff8a7a}.sr-b.sr-n{color:var(--muted)}\n.sr-note{padding:6px 10px!important;margin:6px 0!important}.sr-note.sr-i{border-color:#e84a3a!important}.sr-note b{color:#ff8a7a}"),
    document.head.appendChild(s));
}
const RM_ART = { bronze: 1 };
for (const m of Object.keys(RM_ART))
  for (const id of Object.keys(ITEMS)) {
    const mm = new RegExp(
      `^rm_${m}_(r_coif|r_body|r_chaps|r_vambs|r_boots|rbow|m_hat|m_robe|m_skirt|m_gloves|m_boots|mstaff|armguard|tome|limbs|staffhead|stave|shaft)(_[dh])?$`,
    ).exec(id);
    if (mm) {
      ITEM_ART[id] = { v: 1, as: `rm_${m}_${mm[1]}` };
      try {
        delete _iconCache[id];
      } catch (e) {}
    }
  }
//# sourceURL=combatstyles.js
