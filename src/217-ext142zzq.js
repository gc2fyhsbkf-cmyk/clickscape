"use strict";
((BA_DRAW.fowl = (a, e) =>
  `<g class="bz-al" style="transform-origin:120px 112px"><path d="M118 104 Q150 96 160 112 Q152 128 128 128 Z" fill="url(#${a}g)"/><path d="M126 110 Q144 108 152 116 M124 118 Q140 118 150 122" stroke="${e.d}" stroke-width="1.6" fill="none" opacity=".5"/></g><g class="bz-b"><path d="M96 156 L92 182 L80 186 M92 182 L98 188 M112 156 L114 182 L104 188 M114 182 L124 186" stroke="#e8a830" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M150 104 Q176 88 178 112 Q170 110 168 122 Q160 116 154 124 Z" fill="url(#${a}g)"/><path d="M72 112 Q72 86 100 84 Q140 82 152 110 Q156 146 120 158 Q88 162 76 140 Q70 128 72 112 Z" fill="url(#${a}r)"/><path d="M82 134 Q104 152 136 140" stroke="${e.l}" stroke-width="8" fill="none" opacity=".35"/></g><g class="bz-h" style="transform-origin:86px 96px"><path d="M96 92 Q100 66 82 60 Q64 58 62 78 Q62 96 78 100 Q90 102 96 92 Z" fill="url(#${a}r)"/><path d="M66 70 Q54 72 46 80 Q56 84 64 82 Z" fill="#e8a830"/><path d="M70 58 Q72 46 78 52 Q80 42 86 50 Q90 42 92 56 Q82 54 70 58 Z" fill="#d82a2a"/><path d="M64 84 Q66 94 72 92 Q72 86 68 82 Z" fill="#c82a2a"/>${baEye(a, 74, 72, 2.2, 2)}</g><g class="bz-ar" style="transform-origin:96px 112px"><path d="M94 108 Q76 112 70 128 Q86 136 104 126 Z" fill="url(#${a}g)"/><g class="bz-wpn"></g><circle class="bz-orb" cx="48" cy="78" r="14" fill="url(#${a}o)"/></g>`),
  (BA_DRAW.blob = (a, e) =>
    `<g class="bz-al" style="transform-origin:140px 150px"><path d="M138 150 Q162 140 170 156 Q170 172 150 172 Z" fill="url(#${a}g)" opacity=".9"/></g><g class="bz-b"><path d="M56 186 Q48 150 70 122 Q90 92 116 96 Q148 100 156 132 Q164 160 152 186 Z" fill="url(#${a}r)" opacity=".95"/><path d="M78 120 Q92 104 110 104" stroke="#fff" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/><path d="M64 186 q4 8 8 0 M100 186 q5 10 10 0 M136 186 q4 7 8 0" fill="url(#${a}g)"/>${[
      [96, 150, 5],
      [124, 166, 4],
      [82, 170, 3],
    ]
      .map(([a, t, r]) => `<circle cx="${a}" cy="${t}" r="${r}" fill="${e.l}" opacity=".35"/>`)
      .join(
        "",
      )}</g><g class="bz-h" style="transform-origin:104px 128px">${baEye(a, 92, 128, 4, 1)}${baEye(a, 118, 126, 4, -1)}<path d="M92 146 L98 152 L104 147 L110 153 L116 146 Q104 142 92 146 Z" fill="#1a0806" opacity=".85"/></g><g class="bz-ar" style="transform-origin:70px 150px"><path d="M72 144 Q48 136 40 152 Q42 168 64 166 Z" fill="url(#${a}g)" opacity=".9"/><g class="bz-wpn"></g><circle class="bz-orb" cx="44" cy="150" r="16" fill="url(#${a}o)"/></g>`),
  (BA_DRAW.knight = (a, e) =>
    BA_DRAW.warrior(a, e)
      .replace(
        /<g class="bz-h"[\s\S]*?<\/g><g class="bz-ar"/,
        `<g class="bz-h" style="transform-origin:100px 76px"><path d="M80 70 Q76 40 100 34 Q124 36 122 64 Q120 80 100 84 Q84 82 80 70 Z" fill="url(#${a}a)"/><path d="M84 58 L120 54 L120 62 L86 66 Z" fill="#0a0806"/>${baEye(a, 94, 60, 2, 1)}${baEye(a, 110, 58, 2, -1)}<path d="M100 66 L100 82 M92 70 L92 80 M108 68 L108 80" stroke="${e.d}" stroke-width="1.4" opacity=".7"/><path d="M98 34 Q108 14 128 18 Q116 24 112 36 Z" fill="${e.e}" opacity=".9"/></g><g class="bz-ar"`,
      )
      .replace(
        /<path d="M56 46 Q22 36 14 70 Q24 66 32 72 Q26 86 18 90 Q40 98 56 84 Z" fill="#b8bcc8"\/>/,
        '<path d="M50 40 L62 40 L60 90 L52 90 Z" fill="#d0d4e0"/><path d="M42 92 h28 v6 h-28 Z" fill="#c8a040"/>',
      )
      .replace('<path d="M56 166 L56 40"', '<path d="M56 112 L56 98"')
      .replace(/<path d="M20 70 Q32 70 50 76"[^>]*\/>/, '<path d="M56 44 L56 88" stroke="#fff" stroke-width="1.2" opacity=".6"/>')
      .replace('<path d="M140 128 Q156 126 158 140 Q160 156 148 160 Q136 160 136 146 Z" fill="url(#${k}r)"/>', "")
      .replace(
        /(<g class="bz-al"[^>]*>)/,
        `$1<path d="M138 104 Q170 100 172 132 Q170 164 146 172 Q128 160 130 130 Q130 108 138 104 Z" fill="url(#${a}a)"/><path d="M150 120 v34 M138 136 h26" stroke="${e.e}" stroke-width="3" opacity=".8"/>`,
      )),
  (BA_DRAW.lizard = (a, e) =>
    BA_DRAW.dragon(a, e)
      .replace(/<path d="M128 96 Q150 40 188 22[\s\S]*?opacity="\.7"\/>/, "")
      .replace(/<path d="M76 44 Q88 30 106 28[^>]*\/>/, `<path d="M74 46 Q84 40 92 42 Q84 46 80 52 Z" fill="url(#${a}a)"/>`)));
const MA_SMALL = /chicken|goose|imp\b|frog|bat|slug|hand|crab|nibbler|cockatrice|scarecrow|creeper|bloodtongue|ooze|blob/i,
  MA_BIG =
    /giant|dragon|troll|golem|colossus|titan|demon|bear|ogre|cyclops|minotaur|drake|wyvern|beast|brute|queen|forge|basilisk|swampjaw|sobekar/i;
function maArch(a) {
  if (isArenaBoss(a)) return baArch(a);
  const e = ((a.name0 || a.name) + " " + a.id).toLowerCase(),
    t = [
      [/chicken|goose|cockatrice/, "fowl"],
      [/ooze|slug|blob|bloat|crawling hand|bloodtongue|frog/, "blob"],
      [/dragon|drake|wyvern/, "dragon"],
      [/basilisk|thornback|swampjaw|sobekar|lizard|scaled/, "lizard"],
      [/demon|imp\b|fiend|plaguespawn/, "demon"],
      [/skeleton|grave knight/, "skeleton"],
      [/golem|colossus|sentinel|gargoyle|forgemaster|titan|warden|shrine/, "golem"],
      [/spider|scarab|crab|wasp|blightwing|nibbler|creeper|soulweaver|vexra/, "spider"],
      [/ghost|wraith|spectre|banshee|portal|devil|gaseous|veil|spirit/, "elemental"],
      [/mage|druid|shaman|witch|seraph|maiden|snow queen|scarecrow|pumpkin|akhenon|ysolde/, "caster"],
      [/knight|guard|archer|solarion/, "knight"],
      [/bat\b|harpy/, "bird"],
      [/wolf|hound|bear|boar|cow|beast|prism|fox|stalker|baboon/, "beast"],
      [/tidebreaker|octo|serpent|snake/, "serpent"],
    ];
  for (const [a, r] of t) if (a.test(e)) return r;
  return "warrior";
}
const MA_COL = [
  [/ice|snow|frost/, ["#a8d0f0", "#3a5a7a", "#e8f8ff"]],
  [/fire|flame|magma|pyre|cinder|ember|inferno|hells/, ["#c84a1a", "#3a0e04", "#ffa060"]],
  [/obsidian/, ["#2a2228", "#08060a", "#5a4a58"]],
  [/green|moss|jade|goblin|ork|frog|swamp/, ["#4a8a3a", "#163010", "#8ac870"]],
  [/blue steel/, ["#4a6aa8", "#14203a", "#8aa8e0"]],
  [/blue/, ["#3a6ac8", "#10204a", "#7aa8f0"]],
  [/black|shadow|void|negative|night|sleepless/, ["#2a2a34", "#08080c", "#5a5a6a"]],
  [/red|blood|rending/, ["#a82a2a", "#300808", "#e06a5a"]],
  [/bronze/, ["#b0703a", "#3a2010", "#e0a868"]],
  [/ferrous|iron/, ["#6a6a72", "#202024", "#a8a8b0"]],
  [/steel/, ["#8a94a8", "#2a3040", "#c8d0e0"]],
  [/gold|gilded|sun|solar|halo|astral/, ["#d8a838", "#5a400c", "#f8e090"]],
  [/crystal|prism/, ["#8ad8e8", "#2a5a6a", "#e8ffff"]],
  [/ancient/, ["#5a7a5a", "#1a2a1a", "#9ab89a"]],
  [/volcanic/, ["#7a2a14", "#260a04", "#c86a3a"]],
  [/bone|skeleton|wyvern/, ["#d8ccb0", "#6a5a40", "#f4ecd8"]],
  [/plague|rotting|corrupted|blight|infested|defiled/, ["#6a7a3a", "#20280e", "#a8b870"]],
  [/hill|stone|boulder|rock/, ["#8a7a6a", "#2e2620", "#c0b0a0"]],
  [/chicken|goose/, ["#f4f0e8", "#8a8070", "#ffffff"]],
  [/cow/, ["#e8e0d0", "#4a3a2a", "#ffffff"]],
  [/boar/, ["#6a4a30", "#24160a", "#a07a58"]],
  [/imp|demon/, ["#a82a1a", "#300a06", "#e06040"]],
  [/ghost|spectre|banshee|wraith/, ["#a8b8c8", "#3a4a5a", "#e8f0f8"]],
];
function maPal(a) {
  if (isArenaBoss(a)) return baPal(a);
  const e = maArch(a),
    [t, r, o, l, s] = BA_DEF_PAL[e] || BA_DEF_PAL.warrior,
    i = ((a.name0 || a.name) + " " + a.id).toLowerCase(),
    n = MA_COL.find(([a]) => a.test(i)),
    [c, d, f] = n ? n[1] : [t, r, o];
  return { c: c, d: d, l: f, a: l, e: s };
}
const MA_DEF = {
  fowl: ["#f4f0e8", "#8a8070", "#fff", "#d82a2a", "#2a1a0a"],
  blob: ["#6ac84a", "#1e4a14", "#b0f090", "#3a8a2a", "#ffea4a"],
  knight: ["#8a94a8", "#2a3040", "#c8d0e0", "#6a7488", "#8ad8ff"],
  lizard: ["#5a7a3a", "#1a2a10", "#9ab870", "#c8a040", "#ffd23a"],
};
function maSVG(a) {
  if (isArenaBoss(a)) return baBossSVG(a);
  const e = "m_" + a.id;
  if (BA_CACHE[e]) return BA_CACHE[e];
  const t = { ...a, id: "m" + a.id };
  var r;
  return ((BA_ARCH[t.id] = maArch(a)), (BA_PAL[t.id] = [(r = maPal(a)).c, r.d, r.l, r.a, r.e]), (BA_CACHE[e] = baBossSVG(t)));
}
Object.assign(BA_DEF_PAL, MA_DEF);
const maSize = (a) => (MA_SMALL.test(a.name0 || a.name) ? 0.62 : MA_BIG.test(a.name0 || a.name) ? 1 : 0.84);
VIEWS.combat = ((a) =>
  function () {
    const e = a.apply(this, arguments),
      t = curMon();
    if (!t) return e;
    try {
      return e.replace(
        /(<div class="mon" style="[^"]*">)([\s\S]*?)(<\/div><div class="splats" id="msplat">)/,
        (a, e, r, o) => `${e}<div class="ma" style="--ms:${maSize(t)}">${maSVG(t)}</div>${o}`,
      );
    } catch (a) {
      return e;
    }
  })(VIEWS.combat);
const MAX = { st: null },
  maEl = () => document.querySelector(".b-mon .ma .bz, #mstage .ma .bz, .ma .bz");
function maSet(a) {
  const e = maEl();
  e && (e.classList.remove("w-melee", "w-ranged", "w-magic", "a-melee", "a-ranged", "a-magic"), a && e.classList.add(a));
}
((monsterAttack = ((a) =>
  function () {
    const e = a.apply(this, arguments);
    try {
      if (!OFF && "combat" === UI.view && !arenaOn()) {
        const a = monStyle(curMon());
        (maSet("a-" + a),
          (MAX.st = null),
          setTimeout(() => {
            const e = maEl();
            e?.classList.contains("a-" + a) && maSet(null);
          }, 480));
      }
    } catch (a) {}
    return e;
  })(monsterAttack)),
  (tickCore = ((a) =>
    function (e) {
      const t = a.apply(this, arguments);
      try {
        if (!OFF && "combat" === UI.view) {
          const a = maEl();
          a && a.classList.toggle("dead", !!S.combat.fighting && S.combat.mhp <= 0);
        }
        if (!OFF && "combat" === UI.view && S.combat.fighting && S.combat.mhp > 0) {
          const a = curMon(),
            e = Math.min(0.9, 0.38 * (a.spd || 2.4)),
            t = monStyle(a);
          S.combat.mT <= e && MAX.st !== t + "|" + S.combat.mhp && ((MAX.st = t + "|" + S.combat.mhp), maSet("w-" + t));
        }
      } catch (a) {}
      return t;
    })(tickCore)));
{
  const a = document.createElement("style");
  ((a.textContent =
    "\n.mon .ma{width:150px;height:150px;transform:scale(var(--ms,1));transform-origin:50% 100%;font-size:initial;line-height:0}\n.mon .ma .bz{width:100%;height:100%;overflow:visible}\n.cbx .cbx-dock.cbx-scene .b-mon .mon{font-size:initial;line-height:0}\n.b-mon .mon{animation:none!important}\n"),
    document.head.appendChild(a));
}
//# sourceURL=ext142zzq.js
