const SIG_STEP = 1.4,
  SIG_MT = { bronze: 1, iron: 2, gold: 3, steel: 3.5, bluesteel: 4, ancientmetal: 5, volcanic: 6, dusksteel: 7, dragon: 8 },
  SIG_TPL = {
    "melee:weapon": (m) => `${m}_scimitar`,
    "melee:shield": (m) => `${m}_kiteshield`,
    "melee:head": (m) => `${m}_full_helm`,
    "melee:body": (m) => `${m}_platebody`,
    "melee:legs": (m) => `${m}_platelegs`,
    "melee:hands": (m) => `${m}_gauntlets`,
    "ranged:weapon": (m) => `rm_${m}_rbow`,
    "ranged:hands": (m) => `rm_${m}_r_vambs`,
    "ranged:head": (m) => `rm_${m}_r_coif`,
    "magic:weapon": (m) => `rm_${m}_mstaff`,
    "magic:shield": (m) => `rm_${m}_tome`,
    "magic:head": (m) => `rm_${m}_m_hat`,
  },
  SIG_REQ = { melee: (slot) => ("weapon" === slot ? "attack" : "defence"), ranged: () => "ranged", magic: () => "magic" },
  SIG_LIST = [
    ["sig_boar_tusk", "Boar Tusk", "🦷", "melee", "weapon", "gold", "boar", 0.002],
    ["sig_frogskin_bracers", "Frogskin Bracers", "🐸", "ranged", "hands", "gold", "giant_frog", 1 / 750],
    ["sig_straw_hat", "Straw Hat of the Fields", "👒", "magic", "head", "gold", "scarecrow", 1 / 750],
    ["sig_shell_shield", "Shell Shield", "🐚", "melee", "shield", "steel", "rockslug", 0.002],
    ["sig_witch_tome", "Old Witch's Tome", "📕", "magic", "shield", "steel", "forest_witch", 1 / 750],
    ["sig_silkstring_bow", "Silkstring Bow", "🕸️", "ranged", "weapon", "steel", "giant_spider", 1 / 750],
    ["sig_bone_crown", "Bone Lord's Crown", "💀", "melee", "head", "steel", "bone_lord", 0.002],
    ["sig_trollhide_cuirass", "Trollhide Cuirass", "🧌", "melee", "body", "volcanic", "troll", 0.002],
    ["sig_ember_staff", "Ember Staff", "🔥", "magic", "weapon", "volcanic", "hellsgate_mage", 1 / 750],
    ["sig_cyclops_coif", "Cyclops-Eye Coif", "👁️", "ranged", "head", "volcanic", "cyclops", 1 / 750],
    ["sig_warchief_gauntlets", "Warchief's Gauntlets", "🥊", "melee", "hands", "volcanic", "goblin_warchief", 0.002],
    ["sig_spectral_veil", "Spectral Veil", "👻", "magic", "head", "dragon", "aberrant_spectre", 0.002],
    ["sig_demonhorn_bow", "Demonhorn Bow", "😈", "ranged", "weapon", "dragon", "greater_demon", 1 / 750],
    ["sig_gravebound_greaves", "Gravebound Greaves", "⚰️", "melee", "legs", "dragon", "ankou", 1 / 750],
    ["sig_hag_staff", "Hag's Gnarled Staff", "🪄", "magic", "weapon", "dragon", "swamp_hag", 0.002],
  ];
(() => {
  if (MONSTER_BY_ID.forest_witch || !MONSTER_BY_ID.minotaur) return;
  const b = MONSTER_BY_ID.minotaur,
    m = JSON.parse(JSON.stringify(b));
  (Object.assign(m, {
    id: "forest_witch",
    name: "Forest Witch",
    name0: "Forest Witch",
    icon: "🧙‍♀️",
    lvl: 26,
    d0: (b.d0 || b.drops || []).map((x) => [...x]),
  }),
    delete m._mtKey,
    delete m._mtDrops,
    delete m.weak,
    delete m.resist,
    MONSTERS.push(m),
    (MONSTER_BY_ID[m.id] = m));
  try {
    m.sr = srBuild(m);
  } catch (e) {}
  try {
    for (const k in REG_CACHE) delete REG_CACHE[k];
  } catch (e) {}
})();
const SIGD = {};
function sigTemplate(style, slot, metal) {
  const f = SIG_TPL[`${style}:${slot}`];
  if (!f) return null;
  const order = Object.keys(SIG_MT).sort((a, b) => SIG_MT[a] - SIG_MT[b]);
  let best = null;
  for (const mm of order) SIG_MT[mm] <= SIG_MT[metal] && ITEMS[f(mm)] && (best = mm);
  return best ? { id: f(best), metal: best } : null;
}
const SIG_KEEP = new Set(["value", "tier", "spd", "mult", "_star", "heal", "twoHanded"]);
for (const [id, name, emoji, style, slot, metal, mon, ch] of SIG_LIST) {
  const t = sigTemplate(style, slot, metal);
  if (!t) continue;
  const T = ITEMS[t.id],
    k = Math.pow(1.4, SIG_MT[metal] - SIG_MT[t.metal]),
    o = { ...T };
  for (const [f, v] of Object.entries(T)) "number" != typeof v || SIG_KEEP.has(f) || (o[f] = Math.round(v * k * 10) / 10);
  const M0 = MONSTER_BY_ID[mon],
    L = Math.min(99, Math.max(5, Math.round(1.4 * (M0?.lvl || 10))));
  (delete o.id,
    delete o.name,
    delete o._req,
    delete o.base,
    delete o.twOf,
    Object.assign(o, {
      emoji: emoji,
      tier: SIG_MT[metal],
      req: { [SIG_REQ[style](slot)]: L },
      sigReq: { [SIG_REQ[style](slot)]: L },
      sig: 1,
      look: t.id,
      untradeable: !1,
      value: Math.round((T.value || 100) * k * 3),
      desc: `Signature drop of the ${M0?.name || mon}. Can't be made, only won. ${style[0].toUpperCase() + style.slice(1)} gear with ${"volcanic" === metal ? "Volcanic" : "dragon" === metal ? "Demonic" : "iron" === metal ? "Ferrous" : metal[0].toUpperCase() + metal.slice(1)}-tier power.`,
    }),
    item(id, name, o.value, o),
    (SIGD[mon] = SIGD[mon] || []),
    SIGD[mon].push([id, ch]));
}
((gearMode = ((o) =>
  function (t) {
    return t?.sig ? "full" : o.apply(this, arguments);
  })(gearMode)),
  (killMonster = ((o) =>
    function (t) {
      const r = o.apply(this, arguments);
      try {
        for (const [id, ch] of SIGD[t?.id] || [])
          if (!(rnd() >= ch * (M.luck || 1))) {
            rareGet(id, 1, "drop");
            try {
              const g = ((S.sigGot ||= {})[id] ||= { n: 0, td: [] });
              g.n++;
              const td = "function" == typeof tcount ? tcount() : 0;
              g.td.includes(td) || g.td.push(td);
            } catch (e) {}
            OFF || (S.loot.unshift(`⭐ ${t.icon} ${t.name}: ${ITEMS[id].name}!`), (S.loot.length = Math.min(S.loot.length, 8)));
          }
      } catch (e) {}
      return r;
    })(killMonster)),
  (openMonsterInfo = ((o) =>
    function (id) {
      o.apply(this, arguments);
      try {
        const L = SIGD[id],
          box = $("#modal .mon-info");
        if (!L || !box || box.querySelector(".sig-line")) return;
        box.insertAdjacentHTML(
          "beforeend",
          L.map(
            ([i, ch]) =>
              `<p class="small sig-line">⭐ <b>Signature drop:</b> ${itemIcon(i)} ${ITEMS[i].name} · 1/${Math.round(1 / ch)}</p>`,
          ).join(""),
        );
      } catch (e) {}
    })(openMonsterInfo)),
  (pdSVG = ((o) =>
    function () {
      const sw = [];
      try {
        for (const src of [S.equip, S.cosmetic || {}])
          for (const k in src) {
            const it = ITEMS[src[k]];
            !it?.sig ||
              !it.look ||
              (void 0 !== SIG_PD && SIG_PD[src[k]]) ||
              (void 0 !== SIG_BOW && SIG_BOW[src[k]]) ||
              (void 0 !== SIG_CASTER && SIG_CASTER.includes(src[k])) ||
              (void 0 !== SIG_ARCHER && SIG_ARCHER.includes(src[k])) ||
              (sw.push([src, k, src[k]]), (src[k] = it.look));
          }
      } catch (e) {}
      try {
        return o.apply(this, arguments);
      } finally {
        for (const [src, k, v] of sw) src[k] = v;
      }
    })(pdSVG)));
const sigReqFix = () => {
  for (const k in ITEMS) {
    const i = ITEMS[k];
    i?.sig && i.sigReq && ((i.req = { ...i.sigReq }), (i._req = { ...i.sigReq }));
  }
};
recalc = ((o) =>
  function () {
    try {
      sigReqFix();
    } catch (e) {}
    return o.apply(this, arguments);
  })(recalc);
try {
  sigReqFix();
} catch (e) {}
setTimeout(() => {
  try {
    sigReqFix();
  } catch (e) {}
}, 0);
try {
  CLOG.push({
    id: "signature",
    name: "Signature drops",
    icon: "⭐",
    cat: "Other",
    items: SIG_LIST.map((x) => x[0]).filter((i) => ITEMS[i]),
  });
} catch (e) {}
const sigState = (mon) => {
  const L = SIGD[mon];
  if (!L) return null;
  const td = "function" == typeof tcount ? tcount() : 0;
  return L.map(([id]) => {
    const g = S.sigGot?.[id];
    return { id: id, now: !!g?.td?.includes(td), n: g?.n || 0 };
  });
};
monRow = ((o) =>
  function (m) {
    const h = o.apply(this, arguments);
    try {
      const st = sigState(m?.id);
      if (!st) return h;
      const now = st.every((x) => x.now),
        tip = st
          .map((x) => `${ITEMS[x.id].name}: ${x.now ? "got this TD" : "not yet this TD"}${x.n ? ` · ${x.n} lifetime` : ""}`)
          .join(" | ");
      return h.replace(
        /(<span class="ar-main"><b>[^<]*)(<\/b>)/,
        `$1 <span class="sig-star ${now ? "on" : ""}" title="${tip.replace(/"/g, "")}">${now ? "★" : "☆"}</span>$2`,
      );
    } catch (e) {
      return h;
    }
  })(monRow);
{
  const st = document.createElement("style");
  ((st.textContent =
    ".sig-star{color:#8a8070;font-size:.9em;margin-left:3px}.sig-star.on{color:#ffd23f;text-shadow:0 0 4px rgba(255,200,40,.6)}"),
    document.head.appendChild(st));
}
try {
  for (const [id] of SIG_LIST) ITEM_ART[id] = { v: 1 };
} catch (e) {}
try {
  PZ_ART.forest_witch = { w: 264, h: 290, fy: 286, fx: 140, cloth: 1 };
} catch (e) {}
const SIG_PD = {
  sig_boar_tusk: "weapon",
  sig_shell_shield: "shield",
  sig_bone_crown: "head",
  sig_trollhide_cuirass: "body",
  sig_gravebound_greaves: "legs",
  sig_warchief_gauntlets: "hands",
};
pdWorn = ((o) =>
  function () {
    const w = o.apply(this, arguments);
    try {
      const id = (s) => {
          try {
            return S.cosmetic?.[s] || S.equip?.[s];
          } catch (e) {
            return S?.equip?.[s];
          }
        },
        wpn = id("weapon");
      "weapon" === SIG_PD[wpn] &&
        (delete w.sword,
        delete w.sword_g,
        (w.sword_gx = { dir: "sig", file: `${wpn}_sword_gx`, sig: 1 }),
        w.gloves || w.hand ? !w.hand && w.gloves && (w.hand = w.gloves) : (w.hand = { dir: "sig", file: "barefist", sig: 1 }));
      for (const [slot, layer] of [
        ["legs", "legs"],
        ["hands", "gloves"],
        ["feet", "boots"],
      ]) {
        const it = id(slot);
        SIG_PD[it] === slot && ((w[layer] = { dir: "sig", file: `${it}_${layer}`, sig: 1 }), "hands" === slot && delete w.glove_far);
      }
      const sh = id("shield");
      "shield" === SIG_PD[sh] && (w.shield = { dir: "sig", file: `${sh}_shield`, sig: 1 });
      const bd = id("body");
      "body" === SIG_PD[bd] && (w.body = { dir: "sig", file: `${bd}_body`, sig: 1 });
      const hd = id("head");
      "head" === SIG_PD[hd] && (w.helmet = { dir: "sig", file: `${hd}_helmet`, sig: 1 });
    } catch (e) {}
    return w;
  })(pdWorn);
const SIG_BOW = { sig_silkstring_bow: "sigsilk", sig_demonhorn_bow: "sighorn" },
  SIG_CASTER = ["sig_witch_tome", "sig_straw_hat", "sig_spectral_veil", "sig_ember_staff", "sig_hag_staff"],
  SIG_ARCHER = ["sig_cyclops_coif"];
pdSVG = ((o) =>
  function (cls = "") {
    const eq = S?.equip;
    if (!eq) return o.apply(this, arguments);
    const wpn = eq.weapon,
      bow = SIG_BOW[wpn],
      fake = bow && `rm_${bow}_rbow`,
      keep = {};
    try {
      bow &&
        ((PDA_T[bow] = wpn),
        (ITEMS[fake] = { id: fake, name: "", kind: "longbow", slot: "weapon", wclass: "ranged", _tmp: 1 }),
        (keep.weapon = wpn),
        (eq.weapon = fake));
      for (const k of ["weapon", "shield", "head"]) SIG_CASTER.includes(eq[k]) && (keep["c_" + k] = eq[k]);
      SIG_ARCHER.includes(eq.head) && (keep.a_head = eq.head);
    } catch (e) {}
    let s;
    try {
      s = o.apply(this, arguments);
    } finally {
      (keep.weapon && (eq.weapon = keep.weapon), fake && delete ITEMS[fake]);
    }
    try {
      const cs = SIG_CASTER.filter((i) => Object.keys(keep).some((k) => k.startsWith("c_") && keep[k] === i));
      if (cs.length && "function" == typeof pdPose && "caster" === pdPose()) {
        const sx = PD_W / 760,
          sy = PD_H / 1358,
          X = -134 * sx,
          Y = -3 * sy,
          W = 1024 * sx,
          H = 1536 * sy,
          add = cs
            .map(
              (i) =>
                `<image href="${pdURL("sigx/caster_" + i)}" x="${X.toFixed(2)}" y="${Y.toFixed(2)}" width="${W.toFixed(2)}" height="${H.toFixed(2)}" onerror="artRetry(this)"/>`,
            )
            .join("");
        s = s.replace(/<\/svg>\s*$/, add + "</svg>");
      }
      if (keep.a_head && "function" == typeof pdPose && "archer" === pdPose()) {
        const k = 0.9613,
          sx = PD_W / 760,
          sy = PD_H / 1358,
          X = -134 * sx + (27 / k) * sx,
          Y = -3 * sy - (11 / k) * sy,
          W = (1024 * sx) / k,
          H = (1536 * sy) / k,
          im = (n) =>
            `<image href="${pdURL("sigx/" + n)}" x="${X.toFixed(2)}" y="${Y.toFixed(2)}" width="${W.toFixed(2)}" height="${H.toFixed(2)}" onerror="artRetry(this)"/>`;
        s = s.replace(/<\/svg>\s*$/, im("archer_" + keep.a_head) + im("archer_face") + "</svg>");
      }
    } catch (e) {}
    return s;
  })(pdSVG);
const SIG_AR = { sig_frogskin_bracers: "gloves" },
  SIG_CA = {},
  SIG_AR_RE = { legs: "_r_chaps", boots: "_r_boots", body: "_r_body", gloves: "_r_vambs", helmet: "_r_coif", weapon: "_rbow" },
  SIG_SLOT_OF = { legs: "legs", boots: "feet", body: "body", gloves: "hands", helmet: "head", weapon: "weapon", shield: "shield" };
pdSVG = ((o) =>
  function (cls = "") {
    const pose = "function" == typeof pdPose ? pdPose() : null,
      eq = S?.equip;
    if (!eq || !pose) return o.apply(this, arguments);
    if ("archer" === pose) {
      const keep = {},
        fakes = [];
      try {
        for (const [id, z] of Object.entries(SIG_AR)) {
          const slot = SIG_SLOT_OF[z];
          if (eq[slot] !== id) continue;
          const short = id.replace(/[^a-z]/g, ""),
            fake = `rm_${short}${SIG_AR_RE[z]}`;
          ((PDA_T[short] = id),
            (ITEMS[fake] = { ...ITEMS[id], id: fake, look: void 0, sig: 0, kind: "weapon" === z ? "longbow" : ITEMS[id].kind }),
            (keep[slot] = id),
            (eq[slot] = fake),
            fakes.push(fake));
        }
      } catch (e) {}
      try {
        return o.apply(this, arguments);
      } finally {
        for (const k in keep) eq[k] = keep[k];
        for (const f of fakes) delete ITEMS[f];
      }
    }
    if ("caster" === pose) {
      const mine = Object.entries(SIG_CA).filter(([id, l]) => eq[SIG_SLOT_OF[l]] === id);
      if (!mine.length) return o.apply(this, arguments);
      const own = Object.fromEntries(mine.map(([id, l]) => [l, id])),
        sx = PD_W / 760,
        sy = PD_H / 1358,
        X = -134 * sx,
        Y = -3 * sy,
        W = 1024 * sx,
        H = 1536 * sy,
        img = (n, f) =>
          `<image href="${pdURL(n)}" x="${X.toFixed(2)}" y="${Y.toFixed(2)}" width="${W.toFixed(2)}" height="${H.toFixed(2)}"${f ? ` filter="url(#pdt${f.replace("#", "")})"` : ""} onerror="artRetry(this)"/>`,
        Ls = [];
      for (const [slot, layer, re] of PDP_SLOTS.caster) {
        if (own[layer]) {
          Ls.push([layer, "", `caster/${own[layer]}`]);
          continue;
        }
        let id = pdLook(slot);
        if (((id && re.test(id)) || (id = eq[slot]), !id || !re.test(id))) continue;
        const m = /^rm_([a-z]+)_/.exec(id)?.[1];
        m && Ls.push([layer, "bronze" === m ? "" : PDP_TINT[m] || ITEMS[`${m}_bar`]?.tint || "#9a9aa2", "caster/bronze"]);
      }
      const tints = new Set(Ls.map((l) => l[1]).filter(Boolean)),
        mid = "pdsc" + Ls.map((l) => l[0] + l[2].length).join("");
      let s = `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg"><defs>${[...tints].map(pdFilter).join("")}`;
      ((s += `<mask id="${mid}" maskUnits="userSpaceOnUse" x="${X}" y="${Y}" width="${W}" height="${H}"><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#fff"/>${Ls.map(([l, , d]) => img(`${d}/hide_${l}`)).join("")}</mask>`),
        (s += `</defs><g mask="url(#${mid})">${img("caster/base")}</g>`));
      for (const [l, t, d] of Ls) s += t ? img(`${d}/${l}_r`) + img(`${d}/${l}_m`, t) : img(`${d}/${l}`);
      return s + "</svg>";
    }
    return o.apply(this, arguments);
  })(pdSVG);
//# sourceURL=signature.js
