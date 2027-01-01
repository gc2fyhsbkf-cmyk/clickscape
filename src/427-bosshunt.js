"use strict";
// Boss Hunter: hands-on boss fights (Stone Warden only for now). v14.92 prototype, v14.95 rework, v15.03 combo + abilities.
// Fixed numbers: hp, def, max hit, telegraph speed and Boss Hunter XP per kill are literals per tier.
const BH_TIERS = [
  { k: "n", name: "Normal", cb: 40, xp: 2500, hp: 420, def: 35, atk: 35, mh: 7, tele: 1.3, gap: 1.25, q: 1, rare: 0.07, ultra: 0.01 },
  { k: "h", name: "Hard", cb: 70, xp: 6000, hp: 1400, def: 90, atk: 90, mh: 14, tele: 1, gap: 1, q: 2, rare: 0.1, ultra: 0.02 },
  { k: "x", name: "Nightmare", cb: 100, xp: 12000, hp: 3000, def: 160, atk: 160, mh: 22, tele: 0.85, gap: 0.9, q: 4, rare: 0.14, ultra: 0.04 },
];
const BH_UNCOMMON = 0.22;
const BH_CHARGE = 0.6; // seconds for the Attack bar to fill
const BH_RHYTHM = 0.6; // tap within this long after it fills = in rhythm (+1 blip)
const BH_BLIP = 0.15; // +15% attack damage per stored blip
const BH_COUNTER = 1.6; // counter window after a perfect block: abilities 50% stronger
const BH_BOSSES = {
  warden: {
    name: "Stone Warden",
    art: "art/m/massive_golem.webp",
    bg: "art/bk/hills.webp",
    blurb: "Slow, crushing swings. At 60% it grows Stone Skin: crack it with a perfect block, your Ultimate, or an attack ability used in a counter.",
    phases: ["Crushing swings", "Stone Skin", "Crumbling fury"],
    loot: {
      common: [["stone_dust", 10, 30], ["big_bones", 3, 8], ["emerald", 1, 3]],
      uncommon: [["gold_bar", 2, 5], ["ruby", 1, 3], ["sapphire", 2, 4]],
      rare: [["riddle_box", 1, 1], ["diamond", 1, 2]],
      ultra: [["solver_elite", 1, 1], ["diamond", 3, 3]],
    },
  },
};
// Combat styles. Each has its own blips and its own attack abilities and ultimate.
const BH_STYLES = {
  melee: { name: "Melee", sk: "attack", drill: ["attack", "strength"] },
  ranged: { name: "Ranged", sk: "ranged", drill: ["ranged"] },
  magic: { name: "Magic", sk: "magic", drill: ["magic"] },
};
const BH_CATS = { off: ["Offensive", "#e0573a"], def: ["Defensive", "#3a8ee0"], buff: ["Buff", "#e0b23a"], deb: ["Debuff", "#9a5ae0"] };
// Unlock kinds: style (level in the current style's main skill), skill (a named skill), camp (Training camp sessions
// started), ends (adventure endings found), drop (learned from a Rare or Ultra boss drop).
const BH_ABIL = {
  strike: { cat: "off", names: { melee: "Crushing Blow", ranged: "Lined Shot", magic: "Spark Lance" }, ic: "⚔", cd: 8, un: ["style", 1], tx: "A sure hit: attack power +80%" },
  split: { cat: "off", names: { melee: "Whirling Edge", ranged: "Threaded Arrow", magic: "Forked Storm" }, ic: "✷", cd: 15, un: ["style", 40], tx: "Attack power +150%, then spends every blip for +50% each" },
  finish: { cat: "off", names: { all: "Finishing Blow" }, ic: "☠", cd: 20, un: ["drop", 1], tx: "Attack power +300%; only below 25% boss health" },
  brace: { cat: "def", names: { all: "Brace" }, ic: "⛨", cd: 20, un: ["skill", "defence", 20], tx: "Perfect-block window twice as long for 6s" },
  skin: { cat: "def", names: { all: "Second Skin" }, ic: "◈", cd: 25, un: ["camp", 3], tx: "Your next missed block or dodge does no damage and keeps your combo" },
  step: { cat: "def", names: { all: "Sidestep" }, ic: "⇆", cd: 25, un: ["ends", 1], tx: "Dodge has no cooldown and a 1.5x window for 6s" },
  pulse: { cat: "buff", names: { all: "Quickened Pulse" }, ic: "ϟ", cd: 30, un: ["style", 30], tx: "Attack bar fills 40% faster for 8s" },
  song: { cat: "buff", names: { all: "War Song" }, ic: "♫", cd: 30, un: ["style", 60], tx: "+30% damage for 8s" },
  mind: { cat: "buff", names: { all: "Clear Mind" }, ic: "◎", cd: 40, un: ["ends", 4], tx: "Your other cooldowns run twice as fast for 8s" },
  tangle: { cat: "deb", names: { all: "Tangle" }, ic: "≋", cd: 25, un: ["style", 20], tx: "Boss pauses 40% longer and its warnings last 20% longer, for 8s" },
  sap: { cat: "deb", names: { all: "Sap Strength" }, ic: "↓", cd: 25, un: ["skill", "defence", 40], tx: "Boss deals 35% less damage for 10s" },
  crack: { cat: "deb", names: { all: "Crack Armour" }, ic: "✖", cd: 25, un: ["camp", 10], tx: "Boss takes 25% more damage for 10s" },
};
const BH_ULTS = {
  melee: { name: "Earthbreaker", ic: "☄", tx: "8 sure max hits" },
  ranged: { name: "Hailstorm", ic: "❄", tx: "12 quick hits of 60% max hit, and the boss loses 2s" },
  magic: { name: "Skyfire", ic: "✺", tx: "One hit of 6x max hit, and the boss is stunned 2s" },
};
const BH_ULT_LV = 50;
const bhStyle = () => (BH_STYLES[wclass()] ? wclass() : "melee");
const bhS = () => {
  const b = (S.bh ||= {});
  (b.kc ||= {}), (b.best ||= {}), (b.drill ||= {}), b.tier || (b.tier = "n");
  b.camp ||= 0;
  (b.ab = (b.ab || []).filter((k) => BH_ABIL[k]).slice(0, 3)).length || (b.ab = ["strike"]);
  return b;
};
const bhEnds = () => {
  try {
    return Object.keys(GB_LIB).reduce((t, k) => t + Object.keys(gbBookState(k).codex?.ends || {}).length, 0);
  } catch (e) {
    return 0;
  }
};
const bhAbName = (k, st = bhStyle()) => BH_ABIL[k].names[st] || BH_ABIL[k].names.all;
function bhAbNeed(k, st = bhStyle()) {
  const u = BH_ABIL[k].un,
    b = bhS();
  if ("style" === u[0]) return LV[BH_STYLES[st].sk] >= u[1] ? "" : `${SKILLS[BH_STYLES[st].sk].name} ${u[1]}`;
  if ("skill" === u[0]) return LV[u[1]] >= u[2] ? "" : `${SKILLS[u[1]].name} ${u[2]}`;
  if ("camp" === u[0]) return b.camp >= u[1] ? "" : `start ${u[1]} Training camp sessions (${b.camp}/${u[1]})`;
  if ("ends" === u[0]) {
    const n = bhEnds();
    return n >= u[1] ? "" : `find ${u[1]} adventure ending${u[1] > 1 ? "s" : ""} (${n}/${u[1]})`;
  }
  if ("drop" === u[0]) return b.finish ? "" : "a Rare or Ultra boss drop";
  return "";
}
const bhAbOpen = (k) => !bhAbNeed(k);
const bhUltOpen = (st = bhStyle()) => LV[BH_STYLES[st].sk] >= BH_ULT_LV;
function bhBlipMax(st = bhStyle()) {
  const b = bhS();
  return 3 + (LV[BH_STYLES[st].sk] >= 80 ? 1 : 0) + (b.drill[st] ? 1 : 0);
}
// Training camp: count sessions started; a 4h+ session in a style's skill is that style's drill (+1 blip)
try {
  tcStart = ((o) =>
    function (sk, h) {
      const cr = tcCr(sk),
        was = cr.left,
        r = o.apply(this, arguments);
      try {
        if (!(was > 0) && cr.left > 0) {
          const b = bhS();
          b.camp = (b.camp || 0) + 1;
          if (h >= 4) for (const [st, s] of Object.entries(BH_STYLES)) s.drill.includes(sk) && !b.drill[st] && ((b.drill[st] = 1), toast(`💀 Boss Hunter: ${s.name} drill done, +1 blip for ${s.name}.`, "rare", 4e3));
        }
      } catch (e) {}
      return r;
    })(tcStart);
} catch (e) {}
function bhChips(chip) {
  const b = bhS(),
    kc = Object.values(b.kc).reduce((t, n) => t + n, 0);
  return [chip("💀", "1", "boss"), chip("🏆", fmt(kc), "kills"), chip("⭐", LV.bosshunter, "level")];
}
function bhLootRows(bo, ti) {
  const T = BH_TIERS.find((t) => t.k === ti),
    u = BH_UNCOMMON,
    pc = { common: 1 - u - T.rare - T.ultra, uncommon: u, rare: T.rare, ultra: T.ultra },
    nm = { common: "Common", uncommon: "Uncommon", rare: "Rare", ultra: "Ultra" };
  return Object.keys(bo.loot)
    .map(
      (r) =>
        `<div class="bh-lr bh-${r}"><b>${nm[r]}</b><small>${Math.round(pc[r] * 100)}%</small><span>${bo.loot[r]
          .map(([id, a, z]) => {
            const m = r === "common" || r === "uncommon" ? T.q : 1,
              qa = a * m,
              qz = z * m;
            return `<i title="${esc(ITEMS[id]?.name || id)}">${itemIcon(id)}<em>${qa === qz ? qa : qa + "-" + qz}</em></i>`;
          })
          .join("")}</span></div>`,
    )
    .join("");
}
function bhPick(k) {
  const A = BH_ABIL[k],
    need = bhAbNeed(k),
    on = bhS().ab.includes(k),
    c = BH_CATS[A.cat];
  return `<button class="bh-ab ${on ? "on" : ""} ${need ? "lock" : ""}" data-bh="ab" data-k="${k}" style="--bhc:${c[1]}"><i class="bh-cat"></i><span class="bh-abi">${A.ic}</span><span><b>${bhAbName(k)} <em>${A.cd}s</em></b><small>${
    need ? `Unlock: ${need}` : A.tx
  }</small></span></button>`;
}
function bhView() {
  const b = bhS(),
    bo = BH_BOSSES.warden,
    T = BH_TIERS.find((t) => t.k === b.tier),
    cb = combatLevel(),
    st = bhStyle(),
    S0 = BH_STYLES[st],
    U = BH_ULTS[st];
  const tiers = BH_TIERS.map(
    (t) =>
      `<button class="bh-tier ${t.k === b.tier ? "on" : ""}" data-bh="tier" data-k="${t.k}"><b>${t.name}</b><small>${
        cb >= t.cb ? `Cb ${t.cb}+` : `<span class="bh-warn">Cb ${t.cb}+</span>`
      } · ${b.kc["warden_" + t.k] || 0} kc</small></button>`,
  ).join("");
  const cats = Object.entries(BH_CATS)
    .map(([c, [nm, col]]) => `<div class="bh-cath" style="--bhc:${col}">${nm}</div><div class="bh-abs">${Object.keys(BH_ABIL).filter((k) => BH_ABIL[k].cat === c).map(bhPick).join("")}</div>`)
    .join("");
  const bm = bhBlipMax(st),
    blipWays = [LV[S0.sk] >= 80 ? "" : `${SKILLS[S0.sk].name} 80`, b.drill[st] ? "" : `a 4h+ Training camp session in ${S0.drill.map((s) => SKILLS[s].name).join(" or ")}`].filter(Boolean);
  const best = b.best["warden_" + b.tier];
  return `<div class="bh">
  <div class="bh-boss panel" style="--bh-bg:url(${artURL(bo.bg)})">
    <img class="bh-art" src="${artURL(bo.art)}" alt="">
    <div class="bh-bt"><b>${bo.name}</b><small>Lv ${T.atk} · ${hpD(T.hp)} HP · max hit ${hpD(T.mh * 2)}</small><p>${bo.blurb}</p>
    <div class="bh-ph">${bo.phases.map((p, i) => `<span>${i + 1}. ${p}</span>`).join("")}</div></div>
  </div>
  <div class="bh-tiers">${tiers}</div>
  <div class="panel bh-sec bh-how"><h3>How to fight <small>${S0.name} · ${bm} blips</small></h3>
    <p><b>Combo blips:</b> tap Attack within ${BH_RHYTHM}s of the bar filling, or land a perfect block or dodge: +1 blip. Each blip is <b>+${Math.round(BH_BLIP * 100)}% attack damage</b> and stays until the combo breaks. Tapping while the bar fills, or taking a hit you could have blocked or dodged, breaks it.${blipWays.length ? ` More ${S0.name} blips: ${blipWays.join("; ")}.` : ""}</p>
    <p><b>Read the warning:</b> <span class="y">BLOCK</span> (yellow): hold Block, or press it as the bar reaches the white end for a <b>perfect block</b>. <span class="r">DODGE</span> (red): blocking barely helps, dodge as it lands.</p>
    <p><b>Counter:</b> a perfect block stuns the boss for ${BH_COUNTER}s; abilities used then are 50% stronger, and an attack ability cracks Stone Skin.</p></div>
  <div class="panel bh-sec"><h3>Abilities <small>pick 3 · ${b.ab.length}/3 · attack names follow your style</small></h3>${cats}</div>
  <div class="panel bh-sec"><h3>Ultimate <small>${S0.name}</small></h3><div class="bh-abs"><div class="bh-ab ${bhUltOpen(st) ? "on" : "lock"}" style="--bhc:#c8a8ff"><i class="bh-cat"></i><span class="bh-abi">${U.ic}</span><span><b>${U.name}</b><small>${
      bhUltOpen(st) ? U.tx + "; cracks Stone Skin. Fills from hits, perfect blocks and dodges." : `Unlock: ${SKILLS[S0.sk].name} ${BH_ULT_LV}`
    }</small></span></div></div></div>
  <div class="panel bh-sec"><h3>Drops <small>one roll per kill${best ? ` · best ${best.toFixed(1)}s` : ""}</small></h3>${bhLootRows(bo, b.tier)}</div>
  <button class="bh-go" data-bh="go">Fight ${bo.name} · ${T.name}</button>
</div>`;
}

// ---------- the fight ----------
let BHF = null;
function bhMon(T) {
  return { id: "bh_warden", name: "Stone Warden", hp: T.hp, def: T.def, atk: T.atk, mh: T.mh, lvl: T.atk };
}
function bhStart() {
  const b = bhS(),
    T = BH_TIERS.find((t) => t.k === b.tier),
    st = bhStyle();
  try {
    S.combat.fighting && retreat();
  } catch (e) {}
  try {
    refillBag();
  } catch (e) {}
  S.combat.hp = maxHp();
  BHF = {
    T,
    st,
    m: bhMon(T),
    ab: b.ab.filter(bhAbOpen),
    ult: bhUltOpen(st),
    bmax: bhBlipMax(st),
    blips: 0,
    hp: T.hp,
    php: maxHp(),
    pmax: maxHp(),
    t: 0,
    en: 0,
    phase: 1,
    skin: 0,
    skinAt: 0,
    chg: 1,
    readyAt: 0,
    eatCd: 0,
    dodge: -9,
    dodgeCd: 0,
    blk: !1,
    blkT: -9,
    stun: 0,
    ctr: 0,
    fx: {}, // timed effects: brace, step, pulse, song, mind, tangle, sap, crack
    ward: 0,
    cds: {},
    tele: null,
    gap: 2.4,
    seq: 0,
    perf: 0,
    best: 0,
    ultN: 0,
    over: null,
    last: performance.now(),
  };
  bhBuild();
  requestAnimationFrame(bhLoop);
}
const BH_ATK = {
  jab: { n: "Swing", c: "y", tele: 0.9, mul: 0.8 },
  slam: { n: "Slam", c: "y", tele: 1.5, mul: 2 },
  sweep: { n: "Sweep", c: "r", tele: 1.1, mul: 1.6 },
  quake: { n: "Quake", c: "r", tele: 1.0, mul: 1.4 },
};
const bhFx = (F, k) => (F.fx[k] || 0) > 0;
const bhPerfWin = (F) => 0.3 * F.T.tele * (bhFx(F, "brace") ? 2 : 1);
const bhDodgeWin = (F) => 0.5 * (bhFx(F, "step") ? 1.5 : 1);
function bhNextAtk(F) {
  const p = F.phase,
    s = F.seq++;
  let k;
  if (p === 1) k = s % 3 === 2 ? "slam" : "jab";
  else if (p === 2) k = ["jab", "slam", "sweep", "jab", "sweep", "slam"][s % 6];
  else k = ["sweep", "jab", "quake", "slam", "jab", "quake"][s % 6];
  const A = BH_ATK[k],
    f = F.T.tele * (p === 3 ? 0.85 : 1) * (F.t >= 180 ? 0.8 : 1) * (bhFx(F, "tangle") ? 1.2 : 1);
  F.tele = { k, ...A, dur: A.tele * f, left: A.tele * f };
  k === "quake" && (F.chain = 1);
}
function bhFloat(txt, cls, where) {
  const host = document.querySelector(where === "p" ? ".bhf-me" : ".bhf-arena");
  if (!host) return;
  const d = document.createElement("i");
  d.className = "bhf-fl " + (cls || "");
  d.textContent = txt;
  d.style.left = (where === "p" ? 40 + Math.random() * 20 : 35 + Math.random() * 30) + "%";
  host.appendChild(d);
  setTimeout(() => d.remove(), 900);
}
function bhBlip(F, n) {
  const was = F.blips;
  F.blips = Math.max(0, Math.min(F.bmax, F.blips + n));
  F.best = Math.max(F.best, F.blips);
  F.blips > was && F.blips === F.bmax && bhFloat("Combo full!", "perf", "b");
}
function bhBreak(F, why) {
  if (F.blips > 0) bhFloat(`Combo broken${why ? ": " + why : ""}`, "miss", "p");
  F.blips = 0;
}
function bhCrack(F) {
  if (F.skin <= 0) return;
  F.skin = 0;
  F.skinAt = F.t + 12;
  bhFloat("Cracked!", "crit", "b");
}
const bhDmgMul = (F) => (1 + BH_BLIP * F.blips) * (bhFx(F, "song") ? 1.3 : 1);
const bhAvgHit = (F) => (1 + maxHit(!1, F.m)) / 2;
function bhDmgBoss(F, d, tag, pierce) {
  if (F.over) return;
  bhFx(F, "crack") && (d = Math.round(d * 1.25));
  if (F.skin > 0 && !pierce) {
    d = Math.floor(d * 0.1);
    tag = (tag || "") + " skin";
  }
  F.hp = Math.max(0, F.hp - d);
  bhFloat(d > 0 ? hpD(d) : "Shielded", tag, "b");
  const pc = F.hp / F.T.hp;
  if (F.phase === 1 && pc <= 0.6) bhPhase(F, 2);
  else if (F.phase === 2 && pc <= 0.25) bhPhase(F, 3);
  F.hp <= 0 && bhEnd(F, !0);
}
function bhPhase(F, p) {
  F.phase = p;
  F.seq = 0;
  F.skin = p === 2 ? 1 : 0;
  F.banner = { tx: p === 2 ? "Phase 2: Stone Skin! Crack it to hurt it" : "Phase 3: it strikes faster", t: 2.4 };
}
function bhLootRoll() {
  const r = Math.random(),
    T = BHF.T,
    u = BH_UNCOMMON;
  return r < T.ultra ? "ultra" : r < T.ultra + T.rare ? "rare" : r < T.ultra + T.rare + u ? "uncommon" : "common";
}
function bhEnd(F, won) {
  if (F.over) return;
  F.over = { won, loot: [], xp: 0, rar: null, learn: null };
  const b = bhS(),
    key = "warden_" + F.T.k;
  if (won) {
    const rar = bhLootRoll(),
      bo = BH_BOSSES.warden,
      q = rar === "common" || rar === "uncommon" ? F.T.q : 1;
    for (const [id, a, z] of bo.loot[rar]) {
      if (!ITEMS[id]) continue;
      const n = (a + Math.floor(Math.random() * (z - a + 1))) * q;
      add(id, n);
      F.over.loot.push([id, n]);
    }
    F.over.rar = rar;
    if ((rar === "rare" || rar === "ultra") && !b.finish) ((b.finish = 1), (F.over.learn = "Finishing Blow"));
    F.over.xp = gainXP("bosshunter", F.T.xp) || 0;
    b.kc[key] = (b.kc[key] || 0) + 1;
    (!b.best[key] || F.t < b.best[key]) && (b.best[key] = F.t);
    try {
      SFX.play("level");
    } catch (e) {}
  }
  S.combat.hp = maxHp();
  try {
    save();
  } catch (e) {}
  bhPaint(!0);
}
function bhHitMe(F) {
  const A = F.tele,
    now = F.t;
  if (now - F.dodge < bhDodgeWin(F)) {
    F.en = Math.min(100, F.en + 10);
    bhBlip(F, 1);
    return bhFloat("Dodged", "good", "p");
  }
  const raw = F.m.mh * A.mul * (0.8 + 0.2 * Math.random()) * (0.5 + 0.5 * enemyHitChance(F.m)) * (bhFx(F, "sap") ? 0.65 : 1);
  let mul = 1,
    tag = "";
  if (F.blk) {
    if (A.c === "y" && now - F.blkT <= bhPerfWin(F)) {
      F.perf++;
      F.en = Math.min(100, F.en + 20);
      F.stun = BH_COUNTER;
      F.ctr = BH_COUNTER;
      bhCrack(F);
      bhBlip(F, 1);
      bhFloat("Perfect block!", "perf", "p");
      F.banner = { tx: "COUNTER! Use an ability now", t: BH_COUNTER };
      return;
    }
    mul = A.c === "y" ? 0.3 : 0.8;
    tag = "blk";
  }
  // a normal block of a yellow attack is fine; anything else that hurts is a mistake
  const mistake = !(F.blk && A.c === "y");
  if (mistake && F.ward > 0) {
    F.ward = 0;
    bhFloat("Second Skin", "perf", "p");
    return;
  }
  mistake && bhBreak(F, A.c === "r" ? "dodge red" : "");
  const d = Math.max(1, Math.round(raw * mul));
  F.php = Math.max(0, F.php - d);
  S.combat.hp = F.php;
  bhFloat("-" + hpD(d), "hurt " + tag, "p");
  try {
    navigator.vibrate && navigator.vibrate(d > F.pmax * 0.2 ? 60 : 25);
  } catch (e) {}
  const sh = document.querySelector(".bhf");
  sh && (sh.classList.remove("shake"), void sh.offsetWidth, sh.classList.add("shake"));
  F.php <= 0 && bhEnd(F, !1);
}
function bhLoop(now) {
  const F = BHF;
  if (!F || F.over) return;
  let dt = Math.min(0.1, (now - F.last) / 1e3);
  F.last = now;
  document.hidden && (dt = 0);
  F.t += dt;
  const cdr = bhFx(F, "mind") ? 2 : 1;
  for (const k in F.cds) F.cds[k] = Math.max(0, F.cds[k] - dt * (k === "mind" ? 1 : cdr));
  for (const k in F.fx) F.fx[k] = Math.max(0, F.fx[k] - dt);
  for (const k of ["eatCd", "ctr", "ward"]) F[k] = Math.max(0, F[k] - (k === "ward" ? dt / 15 : dt));
  F.dodgeCd = bhFx(F, "step") ? 0 : Math.max(0, F.dodgeCd - dt);
  if (F.chg < 1) {
    F.chg = Math.min(1, F.chg + dt / (BH_CHARGE / (bhFx(F, "pulse") ? 1.4 : 1)));
    F.chg >= 1 && (F.readyAt = F.t);
  }
  F.banner && (F.banner.t -= dt) <= 0 && (F.banner = null);
  if (F.phase === 2 && !F.skin && F.skinAt && F.t >= F.skinAt) {
    F.skin = 1;
    F.skinAt = 0;
    F.banner = { tx: "Stone Skin re-forms", t: 1.6 };
  }
  if (F.ultN > 0) {
    F.ultT -= dt;
    if (F.ultT <= 0) {
      F.ultN--;
      F.ultT = F.ultGap;
      bhDmgBoss(F, Math.round(F.ultHit), "crit");
      if (F.over) return;
    }
  }
  if (F.stun > 0) {
    F.stun -= dt;
    F.tele = null;
    F.stun <= 0 && (F.gap = 0.6);
  } else if (F.tele) {
    F.tele.left -= dt;
    if (F.tele.left <= 0) {
      bhHitMe(F);
      if (F.over) return;
      F.tele = null;
      const base = F.chain ? 0.5 : 1.1 + Math.random() * 0.7;
      F.gap = base * F.T.gap * (F.phase === 3 ? 0.8 : 1) * (F.t >= 180 ? 0.5 : 1) * (bhFx(F, "tangle") ? 1.4 : 1);
      if (F.chain && F.stun <= 0) {
        F.chain = 0;
        const d = 0.7 * F.T.tele;
        F.tele = { k: "jab", ...BH_ATK.jab, dur: d, left: d };
      }
    }
  } else {
    F.gap -= dt;
    F.gap <= 0 && bhNextAtk(F);
  }
  bhPaint();
  requestAnimationFrame(bhLoop);
}
function bhAttack(F) {
  if (F.ultN > 0) return;
  if (F.chg < 1) {
    F.chg = 0;
    bhBreak(F, "too early");
    return bhFloat("Too early", "miss", "b");
  }
  const inRhythm = F.t - F.readyAt <= BH_RHYTHM;
  F.chg = 0;
  const m = F.m;
  if (Math.random() > hitChance(m)) {
    F.en = Math.min(100, F.en + 2);
    inRhythm && bhBlip(F, 1);
    return bhFloat("Miss", "miss", "b");
  }
  inRhythm && bhBlip(F, 1);
  const d = Math.round((1 + Math.floor(Math.random() * maxHit(!1, m))) * bhDmgMul(F));
  F.en = Math.min(100, F.en + (inRhythm ? 7 : 5));
  bhDmgBoss(F, d, inRhythm ? "pf" : "");
}
function bhAbility(F, k) {
  if (!k || F.cds[k] > 0) return;
  const c = F.ctr > 0,
    x = c ? 1.5 : 1,
    pw = () => bhAvgHit(F) * bhDmgMul(F);
  if (k === "strike") (c && bhCrack(F), bhDmgBoss(F, Math.round(pw() * 1.8 * x), "crit"));
  else if (k === "split") {
    const b = F.blips;
    c && bhCrack(F);
    bhDmgBoss(F, Math.round(pw() * (2.5 + 0.5 * b) * x), "crit");
    F.blips = 0;
  } else if (k === "finish") {
    if (F.hp > 0.25 * F.T.hp) return bhFloat("Not yet: below 25%", "miss", "b");
    c && bhCrack(F);
    bhDmgBoss(F, Math.round(pw() * 4 * x), "crit");
  } else if (k === "skin") ((F.ward = 1), bhFloat("Second Skin", "perf", "p"));
  else {
    const dur = { brace: 6, step: 6, pulse: 8, song: 8, mind: 8, tangle: 8, sap: 10, crack: 10 }[k];
    F.fx[k] = dur * x;
    bhFloat(bhAbName(k, F.st), "perf", BH_ABIL[k].cat === "deb" ? "b" : "p");
  }
  c && (bhFloat("Counter!", "crit", "p"), (F.ctr = 0));
  F.cds[k] = BH_ABIL[k].cd;
}
function bhUlt(F) {
  if (!F.ult || F.en < 100 || F.ultN > 0) return;
  F.en = 0;
  const mx = maxHit(!1, F.m) * bhDmgMul(F);
  bhCrack(F);
  if (F.st === "melee") ((F.ultN = 8), (F.ultGap = 0.1), (F.ultHit = mx));
  else if (F.st === "ranged") ((F.ultN = 12), (F.ultGap = 0.2), (F.ultHit = 0.6 * mx), (F.gap += 2), F.tele && (F.tele.left += 2));
  else ((F.ultN = 1), (F.ultGap = 0), (F.ultHit = 6 * mx), (F.stun = Math.max(F.stun, 2)));
  F.ultT = 0;
  F.banner = { tx: BH_ULTS[F.st].name + "!", t: 1.2 };
}
function bhEat(F) {
  if (F.eatCd > 0) return;
  if (F.php >= F.pmax) return bhFloat("Full health", "miss", "p");
  S.combat.hp = F.php;
  let ok = !1;
  try {
    (bag().n > 0 || refillBag(), (ok = autoEat()));
  } catch (e) {}
  if (!ok) return bhFloat("No food", "miss", "p");
  bhFloat("+" + hpD(S.combat.hp - F.php), "good", "p");
  F.php = S.combat.hp;
  F.eatCd = 5;
}
function bhBuild() {
  document.querySelector(".bhf")?.remove();
  const F = BHF,
    bo = BH_BOSSES.warden,
    U = BH_ULTS[F.st];
  const ab = F.ab
    .map(
      (k) =>
        `<button class="bhf-b bhf-sk" data-f="ab" data-k="${k}" style="--bhc:${BH_CATS[BH_ABIL[k].cat][1]}"><i class="bh-cat"></i><span>${BH_ABIL[k].ic}</span><b>${bhAbName(k, F.st)}</b><i class="bhf-cd"></i><em class="bhf-cdt"></em></button>`,
    )
    .join("");
  const empty = '<button class="bhf-b bhf-sk off" disabled><b>Empty</b></button>'.repeat(Math.max(0, 3 - F.ab.length));
  const pips = Array.from({ length: F.bmax }, () => "<i></i>").join("");
  const el = document.createElement("div");
  el.className = "bhf";
  el.style.setProperty("--bh-bg", `url(${artURL(bo.bg)})`);
  el.innerHTML = `
  <div class="bhf-top"><button class="bhf-x" data-f="flee">✕ Flee</button><span class="bhf-ph"></span><span class="bhf-tm"></span></div>
  <div class="bhf-bhp"><b>${bo.name} <small>${F.T.name}</small> <span class="bhf-st"></span></b><div class="bhf-bar"><i class="bhf-bhpi"></i><span class="bhf-bhpt"></span></div></div>
  <div class="bhf-arena">
    <div class="bhf-warn"><span class="bhf-wi"></span><b class="bhf-wt"></b><small class="bhf-wn"></small></div>
    <svg class="bhf-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/></svg>
    <img class="bhf-art" src="${artURL(bo.art)}" alt="">
    <div class="bhf-imp"><i class="bhf-impi"></i><i class="bhf-impw"></i></div>
    <div class="bhf-ban"></div>
  </div>
  <div class="bhf-me">
    <div class="bhf-row"><div class="bhf-bar me"><i class="bhf-phpi"></i><span class="bhf-phpt"></span></div><button class="bhf-eat" data-f="eat"><span class="bhf-eati"></span><b class="bhf-eatn"></b><i class="bhf-cd"></i></button></div>
    <div class="bhf-bar en"><i class="bhf-eni"></i><span class="bhf-ent"></span></div>
  </div>
  <div class="bhf-pad">
    <div class="bhf-r1">${ab}${empty}<button class="bhf-b bhf-ult ${F.ult ? "" : "off"}" data-f="ult"><span>${U.ic}</span><b>${F.ult ? U.name : "Locked"}</b></button></div>
    <div class="bhf-r2"><button class="bhf-b bhf-blk" data-f="blk"><b>BLOCK</b><small>hold</small></button><button class="bhf-b bhf-atk" data-f="atk"><i class="bhf-chg"></i><b>ATTACK</b><span class="bhf-pips">${pips}</span><small class="bhf-mul"></small></button><button class="bhf-b bhf-dg" data-f="dodge"><b>DODGE</b><i class="bhf-cd"></i></button></div>
  </div>
  <div class="bhf-end"></div>`;
  document.body.appendChild(el);
  const down = (e) => {
    const t = e.target.closest("[data-f]");
    if (!t || !BHF) return;
    e.preventDefault();
    e.stopPropagation();
    const F = BHF,
      f = t.dataset.f;
    if (f === "close") return bhClose();
    if (f === "again") return (bhClose(), bhStart());
    if (F.over) return;
    t.classList.add("dn");
    if (f === "atk") bhAttack(F);
    else if (f === "blk") ((F.blk = !0), (F.blkT = F.t));
    else if (f === "dodge") F.dodgeCd <= 0 && ((F.dodge = F.t), (F.dodgeCd = 3));
    else if (f === "ab") bhAbility(F, t.dataset.k);
    else if (f === "ult") bhUlt(F);
    else if (f === "eat") bhEat(F);
    else if (f === "flee") bhEnd(F, !1);
  };
  const up = () => {
    el.querySelectorAll(".dn").forEach((x) => x.classList.remove("dn"));
    BHF && (BHF.blk = !1);
  };
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  el.addEventListener("click", (e) => (e.preventDefault(), e.stopPropagation()));
  el.addEventListener("contextmenu", (e) => e.preventDefault());
  bhPaint(!0);
}
function bhClose() {
  document.querySelector(".bhf")?.remove();
  BHF = null;
  UI.force = !0;
  render();
}
function bhPaint(force) {
  const F = BHF,
    el = document.querySelector(".bhf");
  if (!F || !el) return;
  const q = (s) => el.querySelector(s),
    set = (s, p, v) => {
      const n = q(s);
      n && n.style[p] !== v && (n.style[p] = v);
    },
    txt = (s, v) => {
      const n = q(s);
      n && n.textContent !== v && (n.textContent = v);
    },
    tog = (s, c, on) => q(s)?.classList.toggle(c, !!on);
  set(".bhf-bhpi", "width", (100 * F.hp) / F.T.hp + "%");
  txt(".bhf-bhpt", `${hpD(F.hp)} / ${hpD(F.T.hp)}`);
  const st = [F.skin > 0 && "Stone Skin", bhFx(F, "crack") && "Cracked armour", bhFx(F, "sap") && "Sapped", bhFx(F, "tangle") && "Tangled", F.stun > 0 && "Stunned"].filter(Boolean).join(" · ");
  txt(".bhf-st", st);
  tog(".bhf-bhp", "skin", F.skin > 0);
  set(".bhf-phpi", "width", (100 * F.php) / F.pmax + "%");
  const mine = [F.ward > 0 && "Second Skin", bhFx(F, "brace") && "Brace", bhFx(F, "step") && "Sidestep", bhFx(F, "pulse") && "Quickened", bhFx(F, "song") && "War Song", bhFx(F, "mind") && "Clear Mind"].filter(Boolean).join(" · ");
  txt(".bhf-phpt", `${hpD(F.php)} / ${hpD(F.pmax)}${mine ? " · " + mine : ""}`);
  set(".bhf-eni", "width", F.en + "%");
  txt(".bhf-ent", F.ult ? (F.en >= 100 ? "Ultimate ready" : `Energy ${Math.floor(F.en)}%`) : `Energy ${Math.floor(F.en)}% · Ultimate locked`);
  txt(".bhf-ph", ["", "Phase 1", "Phase 2", "Phase 3"][F.phase]);
  const left = Math.max(0, 180 - F.t);
  txt(".bhf-tm", left > 0 ? `Enrage ${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}` : "ENRAGED");
  tog(".bhf-tm", "rage", left <= 0);
  const bg = bag();
  txt(".bhf-eatn", String(bg.n || 0));
  const ei = q(".bhf-eati");
  ei && ei.dataset.id !== (bg.id || "") && ((ei.dataset.id = bg.id || ""), (ei.innerHTML = bg.id ? itemIcon(bg.id) : "🍖"));
  const cd = (s, v, max) => {
    const n = q(s);
    n && (n.style.height = v > 0 ? (100 * v) / max + "%" : "0");
  };
  cd(".bhf-eat .bhf-cd", F.eatCd, 5);
  cd(".bhf-dg .bhf-cd", F.dodgeCd, 3);
  el.querySelectorAll(".bhf-sk[data-k]").forEach((b) => {
    const k = b.dataset.k,
      v = F.cds[k] || 0;
    b.querySelector(".bhf-cd").style.height = v > 0 ? (100 * v) / BH_ABIL[k].cd + "%" : "0";
    const t = b.querySelector(".bhf-cdt"),
      s = v > 0 ? Math.ceil(v) + "" : "";
    t.textContent !== s && (t.textContent = s);
    b.classList.toggle("ctr", F.ctr > 0 && v <= 0);
    b.classList.toggle("act", (F.fx[k] || 0) > 0 || (k === "skin" && F.ward > 0));
  });
  tog(".bhf-ult", "ready", F.ult && F.en >= 100);
  tog(".bhf-blk", "on", F.blk);
  // attack rhythm and combo
  set(".bhf-chg", "height", F.chg * 100 + "%");
  const ready = F.chg >= 1;
  tog(".bhf-atk", "ready", ready);
  tog(".bhf-atk", "sweet", ready && F.t - F.readyAt <= BH_RHYTHM);
  el.querySelectorAll(".bhf-pips i").forEach((p, i) => p.classList.toggle("on", i < F.blips));
  txt(".bhf-mul", F.blips ? `+${Math.round(F.blips * BH_BLIP * 100)}%` : "");
  tog(".bhf-art", "stun", F.stun > 0);
  tog(".bhf-art", "skin", F.skin > 0);
  // telegraph
  const ring = q(".bhf-ring"),
    T = F.tele,
    w = bhPerfWin(F),
    dw = bhDodgeWin(F) * 0.9;
  el.dataset.tele = T ? T.c : "";
  tog(".bhf-blk", "call", T && T.c === "y");
  tog(".bhf-dg", "call", T && T.c === "r");
  if (T) {
    const p = T.left / T.dur;
    ring.style.opacity = "1";
    ring.style.transform = `scale(${0.45 + 0.55 * p})`;
    ring.dataset.c = T.c;
    const now = T.c === "y" ? T.left <= w : T.left <= dw;
    ring.classList.toggle("now", now);
    txt(".bhf-wt", T.c === "y" ? (now ? "BLOCK NOW" : "BLOCK") : now ? "DODGE NOW" : "DODGE");
    txt(".bhf-wi", T.c === "y" ? "⛨" : "⇆");
    txt(".bhf-wn", T.n);
    tog(".bhf-warn", "on", 1);
    tog(".bhf-warn", "now", now);
    set(".bhf-impi", "width", (1 - p) * 100 + "%");
    set(".bhf-impw", "width", (100 * Math.min(T.dur, T.c === "y" ? w : dw)) / T.dur + "%");
    tog(".bhf-imp", "on", 1);
    q(".bhf-imp").dataset.c = T.c;
    q(".bhf-art").style.transform = `scale(${1 + 0.07 * (1 - p)}) rotate(${(T.c === "r" ? -4 : 3) * (1 - p)}deg)`;
  } else {
    ring.style.opacity = "0";
    tog(".bhf-warn", "on", F.stun > 0);
    tog(".bhf-warn", "now", 0);
    F.stun > 0 && (txt(".bhf-wt", F.ctr > 0 ? "COUNTER!" : "STUNNED"), txt(".bhf-wi", F.ctr > 0 ? "✷" : "★"), txt(".bhf-wn", F.ctr > 0 ? "abilities +50%" : ""));
    tog(".bhf-imp", "on", 0);
    q(".bhf-art").style.transform = "";
  }
  el.classList.toggle("ctrw", F.ctr > 0);
  txt(".bhf-ban", F.banner ? F.banner.tx : "");
  tog(".bhf-ban", "on", !!F.banner);
  const end = q(".bhf-end");
  if (F.over && force) {
    const o = F.over,
      nm = { common: "Common", uncommon: "Uncommon", rare: "Rare", ultra: "Ultra" };
    end.innerHTML = o.won
      ? `<div class="bhf-chest bh-${o.rar}"><h2>Stone Warden defeated</h2><small>${nm[o.rar]} drop · ${F.t.toFixed(1)}s · ${F.perf} perfect block${F.perf === 1 ? "" : "s"} · best combo ${F.best}/${F.bmax}</small>
      <div class="bhf-loot">${o.loot.map(([id, n]) => `<span>${itemIcon(id)}<b>${fmt(n)}</b><small>${esc(ITEMS[id].name)}</small></span>`).join("")}</div>
      <p>+${fmt(o.xp)} Boss Hunter XP${o.learn ? `<br><b>New ability: ${o.learn}</b>` : ""}</p>
      <div class="bhf-eb"><button class="bhf-b" data-f="again"><b>Fight again</b></button><button class="bhf-b" data-f="close"><b>Back</b></button></div></div>`
      : `<div class="bhf-chest lost"><h2>You fell</h2><small>Boss left at ${hpD(F.hp)} HP · ${F.t.toFixed(1)}s · best combo ${F.best}/${F.bmax}</small><p>Tap Attack as it fills, not before. Yellow: block as the bar hits white. Red: dodge. Food used is gone.</p>
      <div class="bhf-eb"><button class="bhf-b" data-f="again"><b>Try again</b></button><button class="bhf-b" data-f="close"><b>Back</b></button></div></div>`;
    end.classList.add("on");
  }
}
document.addEventListener(
  "click",
  (e) => {
    const t = e.target.closest?.("[data-bh]");
    if (!t) return;
    e.stopImmediatePropagation();
    const b = bhS(),
      a = t.dataset.bh,
      k = t.dataset.k;
    if (a === "tier") b.tier = k;
    else if (a === "ab") {
      const need = bhAbNeed(k);
      if (need) return toast(`Unlock ${bhAbName(k)}: ${need}.`, "warn", 3500);
      const i = b.ab.indexOf(k);
      i >= 0 ? b.ab.length > 1 && b.ab.splice(i, 1) : (b.ab.length >= 3 && b.ab.shift(), b.ab.push(k));
    } else if (a === "go") return bhStart();
    UI.force = !0;
    render();
  },
  !0,
);
// Combat menu: the four cards fill the screen between the top bar and the nav, no scrolling.
function bhFitHub() {
  const h = document.querySelector(".cbh-hub"),
    m = document.querySelector("main");
  if (!h || !m) return;
  const nav = document.querySelector("nav"),
    bot = nav && nav.getBoundingClientRect().height > 0 ? nav.getBoundingClientRect().top : m.getBoundingClientRect().bottom - parseFloat(getComputedStyle(m).paddingBottom || 0),
    avail = Math.floor(bot - h.getBoundingClientRect().top - 8);
  if (nav && nav.getBoundingClientRect().height > 0) {
    const pb = Math.ceil(innerHeight - nav.getBoundingClientRect().top + 6) + "px";
    m.style.getPropertyValue("padding-bottom") !== pb && m.style.setProperty("padding-bottom", pb, "important");
    m.dataset.cbhPad = "1";
  }
  avail > 300 && h.style.height !== avail + "px" && (h.style.height = avail + "px");
  h.classList.add("cbh-fit");
}
render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      const hub = "combat" === UI.view && !UI.cbHub;
      hub && !document.querySelector(".cbh-hub.cbh-fit") && bhFitHub();
      if (!hub) {
        const m = document.querySelector("main");
        m && m.dataset.cbhPad && (m.style.removeProperty("padding-bottom"), delete m.dataset.cbhPad);
      }
    } catch (e) {}
    return r;
  })(render);
addEventListener("resize", () => {
  try {
    document.querySelector(".cbh-hub.cbh-fit") && bhFitHub();
  } catch (e) {}
});
(() => {
  const s = document.createElement("style");
  s.textContent = `
.bh{display:flex;flex-direction:column;gap:8px}
.bh-boss{display:flex;gap:10px;align-items:center;padding:10px;background:linear-gradient(90deg,rgba(10,10,14,.55),rgba(10,10,14,.92) 45%),var(--bh-bg) center/cover;border-radius:14px}
.bh-art{width:96px;height:100px;object-fit:contain;flex:none;filter:drop-shadow(0 4px 6px #000)}
.bh-bt{flex:1;min-width:0}.bh-bt b{font-size:1.15rem;font-family:var(--title-font,inherit);color:#ffd76a}.bh-bt small{display:block;font-size:.7rem;opacity:.8}
.bh-bt p{margin:4px 0;font-size:.74rem;line-height:1.3}
.bh-ph{display:flex;flex-wrap:wrap;gap:3px}.bh-ph span{font-size:.62rem;background:rgba(0,0,0,.5);border-radius:7px;padding:1px 6px}
.bh-tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.bh-tier{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border-radius:11px;background:rgba(255,255,255,.04);border:1px solid #4a4030;color:inherit}
.bh-tier b{font-size:.85rem}.bh-tier small{font-size:.62rem;opacity:.75}.bh-tier.on{border-color:#e8c060;background:linear-gradient(180deg,rgba(232,192,96,.25),rgba(232,192,96,.05))}.bh-warn{color:#ff8a7a}
.bh-sec{padding:8px 10px;border-radius:14px}.bh-sec h3{margin:0 0 6px;font-size:.85rem}.bh-sec h3 small{font-weight:400;opacity:.65;font-size:.68rem;margin-left:4px}
.bh-lr{display:grid;grid-template-columns:70px 30px 1fr;align-items:center;gap:4px;padding:3px 0;border-top:1px solid rgba(255,255,255,.06)}
.bh-lr b{font-size:.74rem}.bh-lr small{font-size:.66rem;opacity:.75;text-align:right}.bh-lr span{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end}
.bh-lr i{display:flex;align-items:center;gap:2px;font-style:normal;background:rgba(0,0,0,.35);border-radius:8px;padding:1px 6px 1px 2px}.bh-lr i .ico{width:22px;height:22px}.bh-lr em{font-style:normal;font-size:.68rem;font-weight:700}
.bh-common b{color:#cfcfcf}.bh-uncommon b{color:#7ed957}.bh-rare b{color:#5fb0ff}.bh-ultra b{color:#e08aff}
.bh-abs{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.bh-ab{display:flex;gap:6px;align-items:flex-start;text-align:left;padding:6px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid #4a4030;color:inherit;min-width:0}
.bh-ab b{display:block;font-size:.74rem}.bh-ab small{display:block;font-size:.6rem;opacity:.75;line-height:1.25}
.bh-abi{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:rgba(0,0,0,.45);font-size:.95rem;color:#ffd76a}
.bh-ab.on{border-color:#e8c060;background:linear-gradient(180deg,rgba(232,192,96,.22),rgba(232,192,96,.04))}.bh-ab.lock{opacity:.45}
.bh-how p{margin:0;font-size:.7rem;line-height:1.4}.bh-how .y{color:#ffd23a;font-weight:700}.bh-how .r{color:#ff5a4a;font-weight:700}
.bh-go{width:100%;min-height:48px;border-radius:13px;font-weight:800;font-size:1rem;background:linear-gradient(180deg,#ff9a4a,#c8501a);color:#2a0c02;border:2px solid #7a2a08}
.bhf{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;gap:6px;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 10px);background:linear-gradient(180deg,rgba(8,8,12,.55),rgba(8,8,12,.9) 70%),var(--bh-bg) center top/cover;color:#eee;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden}
.bhf.shake{animation:bhshake .25s}@keyframes bhshake{25%{transform:translate(-5px,2px)}50%{transform:translate(4px,-2px)}75%{transform:translate(-2px,1px)}}
.bhf-top{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:.75rem}
.bhf-x{background:rgba(0,0,0,.5);border:1px solid #6a5530;color:#ddd;border-radius:9px;padding:4px 10px;font-size:.72rem}
.bhf-ph{font-weight:700;color:#ffd76a}.bhf-tm{opacity:.85}.bhf-tm.rage{color:#ff5a4a;font-weight:800}
.bhf-st{font-size:.7rem;color:#ffd76a;margin-left:6px}.bhf-bhp b{display:block;font-size:.9rem;margin-bottom:2px}.bhf-bhp b small{font-weight:400;opacity:.7;font-size:.7rem}
.bhf-bar{position:relative;height:16px;border-radius:8px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.15);overflow:hidden;flex:1}
.bhf-bar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,#e0503a,#8a1a10);transition:width .12s}
.bhf-bar span{position:relative;display:block;text-align:center;font-size:.66rem;line-height:16px;font-weight:700;text-shadow:0 1px 2px #000}
.bhf-bhp.skin .bhf-bar i{background:linear-gradient(180deg,#b8b0a0,#6a6458)}
.bhf-bar.me i{background:linear-gradient(180deg,#6ad04a,#2a7a18)}.bhf-bar.en{height:10px;flex:none}.bhf-bar.en span{line-height:10px;font-size:.56rem}.bhf-bar.en i{background:linear-gradient(90deg,#3a8aff,#a06aff)}
.bhf-arena{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.bhf-art{max-height:100%;max-width:78%;object-fit:contain;filter:drop-shadow(0 8px 10px #000);transition:filter .15s}
.bhf-art.stun{filter:drop-shadow(0 0 14px #fff) brightness(1.3) grayscale(.5)}.bhf-art.skin{filter:drop-shadow(0 0 18px #ffb040) saturate(.4) brightness(.85)}
.bhf-ring{position:absolute;z-index:2;width:min(92%,52vh);aspect-ratio:1;pointer-events:none;opacity:0;transition:opacity .1s;filter:drop-shadow(0 0 4px #000)}
.bhf-ring circle{fill:none;stroke-width:4.5}.bhf-ring[data-c="y"] circle{stroke:#ffd23a}.bhf-ring[data-c="r"] circle{stroke:#ff3a2a;stroke-dasharray:6 3}
.bhf-ring.now circle{stroke:#fff;stroke-width:7}
.bhf-tl{position:absolute;z-index:3;bottom:4px;left:50%;transform:translateX(-50%);font-weight:800;font-size:.95rem;white-space:nowrap;text-shadow:0 2px 4px #000}.bhf-tl[data-c="y"]{color:#ffd23a}.bhf-tl[data-c="r"]{color:#ff5a4a}
.bhf-ban{position:absolute;top:6px;left:0;right:0;text-align:center;font-weight:800;font-size:.85rem;color:#ffd76a;text-shadow:0 2px 4px #000;opacity:0;transition:opacity .2s}.bhf-ban.on{opacity:1}
.bhf-fl{position:absolute;top:40%;font-style:normal;font-weight:800;font-size:1.05rem;text-shadow:0 2px 3px #000;pointer-events:none;animation:bhfl .9s ease-out forwards;white-space:nowrap}
.bhf-me .bhf-fl{top:-6px}
@keyframes bhfl{0%{transform:translate(-50%,0) scale(1.2);opacity:1}100%{transform:translate(-50%,-46px) scale(.9);opacity:0}}
.bhf-fl.crit{color:#ffb040;font-size:1.3rem}.bhf-fl.miss{color:#aaa;font-size:.85rem}.bhf-fl.skin{color:#b8b0a0}.bhf-fl.hurt{color:#ff5a4a}.bhf-fl.blk{color:#ffb0a0}.bhf-fl.good{color:#7ed957}.bhf-fl.perf{color:#fff;font-size:1.2rem}
.bhf-me{position:relative;display:flex;flex-direction:column;gap:4px}.bhf-row{display:flex;gap:6px;align-items:center}
.bhf-eat{position:relative;overflow:hidden;flex:none;display:flex;align-items:center;gap:3px;height:30px;padding:0 8px 0 4px;border-radius:9px;background:rgba(0,0,0,.55);border:1px solid #6a5530;color:#eee}
.bhf-eat .ico{width:24px;height:24px}.bhf-eat b{font-size:.78rem}
.bhf-cd{position:absolute;left:0;right:0;bottom:0;height:0;background:rgba(0,0,0,.6);pointer-events:none}
.bhf-pad{display:flex;flex-direction:column;gap:6px}
.bhf-r1{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.bhf-r2{display:grid;grid-template-columns:1fr 1.35fr 1fr;gap:6px}
.bhf-b{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border-radius:14px;border:2px solid #5a4a30;background:linear-gradient(180deg,#3a3326,#221d15);color:#f0e0c0;min-width:0;padding:0 4px}
.bhf-b b{font-size:.8rem;letter-spacing:.03em}.bhf-b small{font-size:.58rem;opacity:.7}.bhf-b.dn{transform:scale(.95);filter:brightness(1.3)}
.bhf-r1 .bhf-b{height:58px}.bhf-sk span{font-size:1.1rem;color:#ffd76a;line-height:1}.bhf-sk b{font-size:.66rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.bhf-sk.armed{border-color:#ffb040;box-shadow:0 0 10px rgba(255,176,64,.6)}
.bhf-ult{opacity:.5}.bhf-ult.ready{opacity:1;border-color:#a06aff;background:linear-gradient(180deg,#5a3aa0,#2a1a5a);box-shadow:0 0 14px rgba(160,106,255,.7);animation:bhpulse 1s infinite}
@keyframes bhpulse{50%{box-shadow:0 0 4px rgba(160,106,255,.4)}}
.bhf-r2 .bhf-b{height:84px}.bhf-r2 .bhf-b b{font-size:.95rem}
.bhf-atk{border-color:#a0401a;background:linear-gradient(180deg,#c8501a,#6a2008);color:#fff}
.bhf-blk{border-color:#a08a30;background:linear-gradient(180deg,#6a5a20,#2e2608)}.bhf-blk.on{background:linear-gradient(180deg,#d8b030,#7a6010);color:#1a1404}
.bhf-dg{border-color:#2a6aa0;background:linear-gradient(180deg,#24507a,#0e2236)}
.bhf-end{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.7);padding:20px}.bhf-end.on{display:flex}
.bhf-chest{width:100%;max-width:360px;border-radius:16px;padding:14px;background:linear-gradient(180deg,#2e2618,#16120a);border:2px solid #8a6a2a;text-align:center}
.bhf-chest h2{margin:0;font-size:1.2rem;color:#ffd76a}.bhf-chest>small{display:block;font-size:.72rem;opacity:.8;margin-top:2px}.bhf-chest p{font-size:.78rem;margin:8px 0}
.bhf-chest.bh-rare{border-color:#5fb0ff}.bhf-chest.bh-ultra{border-color:#e08aff;box-shadow:0 0 24px rgba(224,138,255,.5)}.bhf-chest.bh-uncommon{border-color:#7ed957}.bhf-chest.lost{border-color:#a03a2a}
.bhf-loot{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:10px}.bhf-loot span{display:flex;flex-direction:column;align-items:center;width:78px;background:rgba(0,0,0,.4);border-radius:10px;padding:6px 2px}
.bhf-loot .ico{width:34px;height:34px}.bhf-loot b{font-size:.85rem}.bhf-loot small{font-size:.58rem;opacity:.8;line-height:1.2}
.bhf-eb{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bhf-eb .bhf-b{height:44px}
.bh-ab b em{font-style:normal;font-weight:400;opacity:.6;font-size:.6rem}.bh-ab small u{text-decoration:none;color:#ffd76a}
.bh-how p+p{margin-top:5px}
.bhf-cdt{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:1.2rem;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none}
.bhf-sk.ctr{border-color:#fff;box-shadow:0 0 12px rgba(255,255,255,.8);animation:bhpulse .4s infinite}
.bhf-ult span{font-size:1.1rem;color:#c8a8ff;line-height:1}.bhf-ult b{font-size:.62rem}
.bhf-atk{overflow:hidden}.bhf-atk .bhf-chg{position:absolute;left:0;right:0;bottom:0;height:0;background:linear-gradient(0deg,rgba(255,200,120,.55),rgba(255,140,60,.35));pointer-events:none}
.bhf-atk b{position:relative}.bhf-atk:not(.ready){filter:saturate(.55) brightness(.8)}
.bhf-atk.ready{border-color:#ffd76a;box-shadow:0 0 12px rgba(255,200,90,.6)}.bhf-atk.sweet{border-color:#fff;box-shadow:0 0 18px rgba(255,255,255,.9)}
.bhf-pips{position:relative;display:flex;gap:5px;margin-top:4px}.bhf-pips i{width:9px;height:9px;border-radius:50%;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.4)}.bhf-pips i.on{background:#ffd76a;border-color:#fff}
.bhf-warn{position:absolute;z-index:4;top:6px;left:50%;transform:translateX(-50%);display:none;flex-direction:column;align-items:center;padding:4px 14px 5px;border-radius:12px;background:rgba(0,0,0,.6);border:2px solid #ffd23a;pointer-events:none}
.bhf-warn.on{display:flex}.bhf-wi{font-size:1.6rem;line-height:1}.bhf-wt{font-size:1.1rem;font-weight:900;letter-spacing:.06em}.bhf-wn{font-size:.62rem;opacity:.8}
.bhf[data-tele="y"] .bhf-warn{border-color:#ffd23a;color:#ffd23a}.bhf[data-tele="r"] .bhf-warn{border-color:#ff4a3a;color:#ff6a5a}
.bhf-warn.now{transform:translateX(-50%) scale(1.15);background:rgba(255,255,255,.18)}
.bhf.ctrw .bhf-warn{border-color:#fff;color:#fff}
.bhf-ban{top:auto!important;bottom:30px}
.bhf-imp{position:absolute;z-index:3;left:12%;right:12%;bottom:6px;height:10px;border-radius:5px;background:rgba(0,0,0,.65);border:1px solid rgba(255,255,255,.25);overflow:hidden;opacity:0}
.bhf-imp.on{opacity:1}.bhf-impi{position:absolute;left:0;top:0;bottom:0;background:#ffd23a}.bhf-imp[data-c="r"] .bhf-impi{background:#ff4a3a}
.bhf-impw{position:absolute;right:0;top:0;bottom:0;background:rgba(255,255,255,.85);mix-blend-mode:screen}
.bhf-tl{display:none}
.bhf-art{transition:filter .15s,transform .05s linear}
.bhf[data-tele="y"]{box-shadow:inset 0 0 40px rgba(255,210,58,.35)}.bhf[data-tele="r"]{box-shadow:inset 0 0 50px rgba(255,60,40,.5)}
.bhf.bulw{box-shadow:inset 0 0 50px rgba(120,180,255,.6)}.bhf.zerk{box-shadow:inset 0 0 50px rgba(255,120,40,.6)}
.bhf-blk.call{border-color:#ffd23a;animation:bhcallY .5s infinite}.bhf-dg.call{border-color:#ff4a3a;animation:bhcallR .5s infinite}
@keyframes bhcallY{50%{box-shadow:0 0 16px rgba(255,210,58,.9)}}@keyframes bhcallR{50%{box-shadow:0 0 16px rgba(255,70,50,.95)}}
.bhf-fl.pf{color:#fff3c0}.bhf-fl.bleed{color:#ff7a9a}
.bh-cath{font-size:.66rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--bhc);margin:6px 0 4px}
.bh-cath:first-of-type{margin-top:0}
.bh-ab,.bhf-sk{position:relative}.bh-cat{position:absolute;top:0;left:0;width:0;height:0;border-style:solid;border-width:12px 12px 0 0;border-color:var(--bhc,#888) transparent transparent transparent;border-top-left-radius:9px;pointer-events:none}
.bhf-sk .bh-cat{border-width:14px 14px 0 0;border-top-left-radius:12px}
.bhf-sk.act{box-shadow:0 0 12px var(--bhc);border-color:var(--bhc)}
.bhf-sk.off,.bhf-ult.off{opacity:.35}
.bhf-mul{position:relative;font-size:.62rem;color:#ffd76a;font-weight:800;min-height:.8em}
.bhf-pips i{width:8px;height:8px}

.cbh-hub.cbh-fit{display:grid!important;grid-template-rows:repeat(4,minmax(0,1fr));gap:8px;padding:0!important;overflow:hidden}
.cbh-fit .cbh-card{min-height:0!important;height:100%;padding:8px 12px!important;gap:4px!important;justify-content:center!important}
.cbh-fit .cbh-top{gap:10px}.cbh-fit .cbh-ic{width:48px!important;font-size:2rem!important}.cbh-fit .cbh-ic img,.cbh-fit .cbh-ic svg,.cbh-fit .cbh-ic .gi{width:44px!important;height:44px!important}
.cbh-fit .cbh-tx b{font-size:1.15rem!important}.cbh-fit .cbh-tx small{font-size:.78rem!important}
.cbh-fit .cbh-chs{flex-wrap:nowrap;overflow:hidden}.cbh-fit .cbh-c{font-size:.68rem;padding:2px 7px;white-space:nowrap}
.cbh-fit .cbh-fl{display:block!important;font-size:.7rem!important;line-height:1.3;max-height:2.6em;overflow:hidden}
`;
  document.head.appendChild(s);
})();
