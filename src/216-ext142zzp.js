"use strict";
const BA_ARCH = {
    bone_lord: "skeleton",
    vethor: "skeleton",
    goblin_warchief: "warrior",
    grukk: "warrior",
    deepkin_rex: "beast",
    deepkin_supreme: "beast",
    deepkin_prime: "beast",
    swamp_hag: "caster",
    chaos_fanatic: "caster",
    lyra: "caster",
    solarch: "caster",
    avatar_of_ascension: "caster",
    maelstrom: "caster",
    nyxara: "caster",
    nightmare: "elemental",
    rust_colossus: "golem",
    massive_golem: "golem",
    primeval: "golem",
    magmor: "golem",
    grotesque_guardians: "golem",
    elder_wyrm: "dragon",
    wyrmking: "dragon",
    rimewyrm: "dragon",
    eternal_wyrm: "dragon",
    ursa: "beast",
    threefang: "beast",
    aurelion: "beast",
    behemoth: "beast",
    scorpix: "spider",
    venomira: "spider",
    saraxa: "spider",
    hive_queen: "spider",
    serpenta: "serpent",
    hydra: "serpent",
    brinemaw: "serpent",
    voidborn_leviathan: "serpent",
    voidborn_sire: "serpent",
    kreearra: "bird",
    thermy: "elemental",
    chaos_elemental: "elemental",
    umbra: "elemental",
    the_unmaker: "elemental",
    krazh: "demon",
    pyraxis: "demon",
  },
  BA_ARENA = {
    bone_lord: "throne",
    vethor: "throne",
    goblin_warchief: "camp",
    grukk: "camp",
    swamp_hag: "swamp",
    venomira: "swamp",
    serpenta: "swamp",
    hydra: "swamp",
    rust_colossus: "colosseum",
    massive_golem: "cave",
    scorpix: "wilds",
    chaos_fanatic: "wilds",
    ursa: "wilds",
    elder_wyrm: "volcano",
    wyrmking: "volcano",
    magmor: "volcano",
    pyraxis: "volcano",
    primeval: "volcano",
    rimewyrm: "frost",
    eternal_wyrm: "abyss",
    brinemaw: "deep",
    deepkin_rex: "deep",
    deepkin_supreme: "deep",
    deepkin_prime: "deep",
    voidborn_leviathan: "deep",
    maelstrom: "deep",
    thermy: "cave",
    chaos_elemental: "wilds",
    threefang: "volcano",
    saraxa: "cave",
    grotesque_guardians: "colosseum",
    hive_queen: "hive",
    voidborn_sire: "abyss",
    kreearra: "sky",
    lyra: "divine",
    krazh: "volcano",
    nightmare: "abyss",
    behemoth: "abyss",
    aurelion: "divine",
    nyxara: "abyss",
    the_unmaker: "abyss",
    solarch: "divine",
    umbra: "abyss",
    avatar_of_ascension: "divine",
  },
  BA_PAL = {
    bone_lord: ["#d8ccb0", "#6a5a40", "#f4ecd8", "#7a2a8a", "#6aff8a"],
    vethor: ["#c8bca0", "#5a4a30", "#efe6cf", "#3a6ad8", "#ff5a3a"],
    goblin_warchief: ["#6a9a3a", "#2a4a1a", "#a8d06a", "#8a5a2a", "#ffd23a"],
    grukk: ["#7a8a5a", "#2e3a20", "#b0c088", "#6a6a7a", "#ff3a2a"],
    swamp_hag: ["#4a6a3a", "#1e2e16", "#8ab06a", "#5a3a6a", "#d8ff4a"],
    chaos_fanatic: ["#8a2a2a", "#3a0e0e", "#c85a4a", "#e8b830", "#ffea6a"],
    rust_colossus: ["#a85a2a", "#4a2410", "#d8904a", "#3a6a6a", "#6affe8"],
    massive_golem: ["#7a6a5a", "#2e2620", "#b0a090", "#c88a3a", "#ffb84a"],
    magmor: ["#3a2a2a", "#140a0a", "#6a4a40", "#ff6a1a", "#ffd23a"],
    primeval: ["#5a5a6a", "#1e1e28", "#9a9aaa", "#ff8a2a", "#ffcf5a"],
    grotesque_guardians: ["#7a7a80", "#2a2a30", "#b0b0b8", "#4a8ad8", "#8ad8ff"],
    elder_wyrm: ["#3a7a3a", "#143014", "#7ac06a", "#c8a03a", "#ffd23a"],
    wyrmking: ["#2a2a32", "#0a0a10", "#5a5a6a", "#c82a2a", "#ff4a2a"],
    rimewyrm: ["#8ab8d8", "#2a4a6a", "#d8f0ff", "#4a6a9a", "#aef0ff"],
    eternal_wyrm: ["#5a3a8a", "#1e1030", "#9a7ad0", "#e8c840", "#f0e8ff"],
    ursa: ["#6a4a2a", "#24160a", "#a07a50", "#3a3a3a", "#ff6a2a"],
    threefang: ["#3a2a2a", "#100808", "#6a4a40", "#ff5a1a", "#ffb02a"],
    aurelion: ["#d8a838", "#6a4a10", "#f8dc80", "#fff6c0", "#fff0a0"],
    behemoth: ["#6a8aa8", "#1e2e40", "#a8c8e8", "#e8f0ff", "#ffffff"],
    scorpix: ["#8a3a1a", "#300e04", "#c86a3a", "#2a2a2a", "#ffea4a"],
    venomira: ["#4a5a2a", "#141c08", "#8a9a5a", "#a8d82a", "#ff3a3a"],
    saraxa: ["#5a2a4a", "#1e0a18", "#9a5a8a", "#d8a8c8", "#ff6ad8"],
    hive_queen: ["#a88a3a", "#3e3010", "#e0c070", "#6a5a2a", "#ff9a2a"],
    serpenta: ["#3a8a5a", "#103020", "#7ad09a", "#3a6ad8", "#ffea3a"],
    hydra: ["#4a7a3a", "#162a10", "#8ac06a", "#a83a2a", "#ffea4a"],
    brinemaw: ["#5a3a6a", "#1c1024", "#9a7ab0", "#d86a8a", "#f0ff6a"],
    voidborn_leviathan: ["#1e3a5a", "#08121e", "#4a7aa8", "#4ae8d8", "#8affff"],
    voidborn_sire: ["#4a1e3a", "#160810", "#8a4a70", "#ff4a8a", "#ff8aff"],
    kreearra: ["#6a5a3a", "#241c10", "#b0a070", "#e8e8f0", "#ffd23a"],
    thermy: ["#5a5a5a", "#1e1e1e", "#9a9a9a", "#ff7a2a", "#ffb84a"],
    chaos_elemental: ["#4a3a8a", "#141030", "#8a7ad8", "#e8f0ff", "#ffffff"],
    nightmare: ["#3a2a5a", "#0e0a1c", "#7a5aa8", "#a8ff6a", "#d8ff8a"],
    umbra: ["#14101e", "#000000", "#3a2a5a", "#8a4aff", "#e0c0ff"],
    the_unmaker: ["#1e1a2a", "#050408", "#4a3a6a", "#ff3a6a", "#ff8aa8"],
    krazh: ["#8a1e1e", "#2e0606", "#c84a3a", "#2a2a2a", "#ffd23a"],
    pyraxis: ["#6a1a0a", "#200602", "#c84a1a", "#ffb02a", "#fff06a"],
    lyra: ["#e8e0d0", "#7a6a50", "#ffffff", "#e8c040", "#8ad8ff"],
    solarch: ["#f0c840", "#7a5a10", "#fff0a0", "#ffffff", "#ffffff"],
    avatar_of_ascension: ["#a8d8f0", "#3a5a7a", "#f0ffff", "#e8c840", "#ffffff"],
    maelstrom: ["#2a6a8a", "#0a2030", "#6ab0d0", "#e8f0ff", "#aef0ff"],
    nyxara: ["#5a2a8a", "#1a0a2e", "#9a6ad0", "#2a2a2a", "#ff6aff"],
    deepkin_rex: ["#5a6a4a", "#1e2416", "#9aaa80", "#3a3a2a", "#ff8a2a"],
    deepkin_supreme: ["#4a6a7a", "#16242a", "#88aab8", "#3a3a2a", "#ffd23a"],
    deepkin_prime: ["#6a4a7a", "#22162a", "#a888b8", "#3a3a2a", "#8affff"],
  },
  BA_KEYS = [
    [/skelet|bone|lich|undead/, "skeleton"],
    [/dragon|wyrm|drake|wyvern/, "dragon"],
    [/golem|colossus|statue|forge|titan/, "golem"],
    [/spider|scorp|queen|beetle|broodmother/, "spider"],
    [/serpent|snake|hydra|kraken|leviathan|eel/, "serpent"],
    [/demon|infernal|inferno/, "demon"],
    [/bird|raven|hawk|sky/, "bird"],
    [/spirit|ghost|wraith|storm|smoke|shade|void|star/, "elemental"],
    [/mage|witch|hag|zealot|priest|seraph|queen/, "caster"],
    [/bear|lion|hound|wolf|beast|behemoth/, "beast"],
  ],
  baArch = (a) => BA_ARCH[a.id] || (BA_KEYS.find(([e]) => e.test((a.name0 || a.name).toLowerCase())) || [0, "warrior"])[1],
  BA_ARCH_ARENA = {
    skeleton: "throne",
    warrior: "camp",
    caster: "divine",
    golem: "colosseum",
    dragon: "volcano",
    beast: "wilds",
    spider: "cave",
    serpent: "deep",
    bird: "sky",
    elemental: "abyss",
    demon: "volcano",
  },
  baArena = (a) => BA_ARENA[a.id] || BA_ARCH_ARENA[baArch(a)] || "colosseum",
  BA_DEF_PAL = {
    skeleton: ["#d8ccb0", "#6a5a40", "#f4ecd8", "#5a3a6a", "#6aff8a"],
    warrior: ["#7a6a5a", "#2a221a", "#b0a090", "#8a2a2a", "#ffd23a"],
    caster: ["#5a3a7a", "#1c1028", "#9a7ab8", "#e8c840", "#aef0ff"],
    golem: ["#7a7a80", "#2a2a30", "#b0b0b8", "#ff8a2a", "#ffcf5a"],
    dragon: ["#8a2a2a", "#2e0a0a", "#c85a4a", "#e8b830", "#ffea4a"],
    beast: ["#6a4a2a", "#24160a", "#a07a50", "#e8e0d0", "#ffb02a"],
    spider: ["#3a3a3a", "#101010", "#7a7a7a", "#a82a2a", "#ff3a3a"],
    serpent: ["#3a6a5a", "#10241e", "#7ab09a", "#d8c040", "#ffea4a"],
    bird: ["#5a4a3a", "#1e1810", "#a8987a", "#e8e8f0", "#ffd23a"],
    elemental: ["#4a4a7a", "#141428", "#8a8ad0", "#e8f0ff", "#ffffff"],
    demon: ["#8a1e1e", "#2e0606", "#c84a3a", "#2a2a2a", "#ffd23a"],
  },
  baPal = (a) => {
    const [e, t, r, l, o] = BA_PAL[a.id] || BA_DEF_PAL[baArch(a)] || BA_DEF_PAL.warrior;
    return { c: e, d: t, l: r, a: l, e: o };
  },
  BA_PAT = {
    bone_lord: ["melee", "melee", "magic"],
    goblin_warchief: ["melee", "melee", "ranged"],
    swamp_hag: ["magic", "magic", "ranged"],
    rust_colossus: ["melee", "melee", "melee", "magic"],
  };
function baPattern(a) {
  if (BA_PAT[a.id]) return BA_PAT[a.id];
  const e = monStyle(a),
    t = svHash(a.id + "pat");
  if (t < 0.4) return [e];
  const r = ["melee", "ranged", "magic"].filter((a) => a !== e)[Math.floor(2 * svHash(a.id + "o"))];
  return t < 0.75 ? [e, e, r] : [e, r, e, r];
}
const BA_ST = { melee: "#ff4a2a", ranged: "#5aff5a", magic: "#4ab0ff" };
function baDefs(a, e) {
  return (
    `<defs><linearGradient id="${a}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e.l}"/><stop offset=".5" stop-color="${e.c}"/><stop offset="1" stop-color="${e.d}"/></linearGradient><radialGradient id="${a}r" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${e.l}"/><stop offset=".6" stop-color="${e.c}"/><stop offset="1" stop-color="${e.d}"/></radialGradient><linearGradient id="${a}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(e.a, 0.3)}"/><stop offset="1" stop-color="${shade(e.a, -0.35)}"/></linearGradient><radialGradient id="${a}i" cx=".45" cy=".42" r=".7"><stop offset="0" stop-color="#fff8d0"/><stop offset=".35" stop-color="${e.e}"/><stop offset="1" stop-color="${shade(e.e, -0.55)}"/></radialGradient><radialGradient id="${a}e"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${e.e}"/><stop offset="1" stop-color="${e.e}" stop-opacity="0"/></radialGradient>` +
    Object.entries(BA_ST)
      .map(
        ([e, t]) =>
          `<radialGradient id="${a}o${e}"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${t}"/><stop offset="1" stop-color="${t}" stop-opacity="0"/></radialGradient>`,
      )
      .join("") +
    "</defs>"
  );
}
const baEye = (a, e, t, r = 4, l = 2) => {
    if (!l)
      return `<circle class="bz-eye" cx="${e}" cy="${t}" r="${2.2 * r}" fill="url(#${a}e)" opacity=".8"/><circle cx="${e}" cy="${t}" r="${0.55 * r}" fill="#fff" opacity=".9"/>`;
    const i = 1.15 * r;
    return `<circle class="bz-eye" cx="${e}" cy="${t}" r="${2.4 * i}" fill="url(#${a}e)" opacity=".45"/><g transform="translate(${e} ${t}) rotate(${1 === l ? 14 : -1 === l ? -14 : -12})"><ellipse rx="${1.95 * i}" ry="${1.3 * i}" fill="#0a0604" opacity=".7"/><path d="M${1.65 * -i} 0 Q0 ${1.15 * -i} ${1.65 * i} 0 Q0 ${0.95 * i} ${1.65 * -i} 0 Z" fill="url(#${a}i)"/><ellipse rx="${0.26 * i}" ry="${0.78 * i}" fill="#120404"/><circle cx="${0.55 * -i}" cy="${0.32 * -i}" r="${0.24 * i}" fill="#fff" opacity=".85"/><path d="M${2.2 * -i} ${1.25 * -i} Q0 ${2.1 * -i} ${2.2 * i} ${1.35 * -i}" fill="none" stroke="#140a06" stroke-width="${0.75 * i}" stroke-linecap="round" opacity=".85"/></g>`;
  },
  baOL = (a, e = 2.2) => `stroke="${a.d}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,
  BA_DRAW = {
    skeleton: (a, e) =>
      `<g class="bz-al" style="transform-origin:128px 92px"><path d="M128 92 L150 128 L146 162" fill="none" stroke="${e.d}" stroke-width="11" stroke-linecap="round"/><path d="M128 92 L150 128 L146 162" fill="none" stroke="url(#${a}g)" stroke-width="7" stroke-linecap="round"/></g><g class="bz-b"><path d="M92 188 L98 150 M116 188 L112 150" stroke="${e.d}" stroke-width="10" stroke-linecap="round"/><path d="M92 188 L98 150 M116 188 L112 150" stroke="url(#${a}g)" stroke-width="6" stroke-linecap="round"/><path d="M104 150 L104 96" stroke="${e.d}" stroke-width="9"/><path d="M104 150 L104 96" stroke="${e.l}" stroke-width="5" stroke-dasharray="5 2"/><path d="M80 98 Q104 88 128 98 L124 140 Q104 148 84 140 Z" fill="${e.d}" opacity=".5"/>` +
      [0, 1, 2, 3, 4]
        .map(
          (t) =>
            `<path d="M${84 + t} ${104 + 8 * t} Q104 ${98 + 8 * t} ${124 - t} ${104 + 8 * t}" fill="none" ${baOL(e, 4)}/><path d="M${84 + t} ${104 + 8 * t} Q104 ${98 + 8 * t} ${124 - t} ${104 + 8 * t}" fill="none" stroke="url(#${a}g)" stroke-width="2.4"/>`,
        )
        .join("") +
      `<path d="M88 146 Q104 156 120 146 L116 158 Q104 162 92 158 Z" fill="url(#${a}g)" ${baOL(e)}/><path d="M70 60 L58 40 M138 60 L150 40" stroke="${e.a}" stroke-width="3" opacity=".0"/></g>` +
      `<g class="bz-h" style="transform-origin:104px 92px"><path d="M78 62 Q78 30 104 28 Q130 30 130 62 Q130 78 120 84 L118 94 L90 94 L88 84 Q78 78 78 62 Z" fill="url(#${a}r)" ${baOL(e)}/>` +
      `<path d="M82 34 L86 16 L94 28 L104 10 L114 28 L122 16 L126 34 Z" fill="url(#${a}a)" ${baOL(e)}/><path d="M86 52 Q94 46 100 54 Q98 64 90 64 Q84 62 86 52 Z M108 54 Q114 46 122 52 Q124 62 118 64 Q110 64 108 54 Z" fill="#100a06"/>` +
      `${baEye(a, 93, 56, 3, 0)}${baEye(a, 115, 56, 3, 0)}<path d="M101 66 L104 74 L107 66 Z" fill="#100a06"/><path d="M90 84 L118 84 M94 84 L94 92 M100 84 L100 93 M106 84 L106 93 M112 84 L112 92" stroke="${e.d}" stroke-width="2"/></g>` +
      `<g class="bz-ar" style="transform-origin:82px 94px"><path d="M82 94 L60 120 L46 104" fill="none" stroke="${e.d}" stroke-width="11" stroke-linecap="round"/><path d="M82 94 L60 120 L46 104" fill="none" stroke="url(#${a}g)" stroke-width="7" stroke-linecap="round"/>` +
      `<g class="bz-wpn"><path d="M44 130 L40 40" stroke="${e.d}" stroke-width="9" stroke-linecap="round"/><path d="M44 130 L40 40" stroke="${e.l}" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="36" r="11" fill="url(#${a}r)" ${baOL(e)}/><path d="M34 32 Q40 26 46 32 Q44 42 40 42 Q36 42 34 32 Z" fill="#100a06"/></g><circle class="bz-orb" cx="40" cy="36" r="16" fill="url(#${a}o)"/></g>`,
    warrior: (a, e) =>
      `<g class="bz-al" style="transform-origin:136px 84px"><path d="M126 80 Q150 78 156 100 Q160 120 152 134 L140 132 Q144 112 132 100 Z" fill="url(#${a}g)"/><path d="M140 128 Q156 126 158 140 Q160 156 148 160 Q136 160 136 146 Z" fill="url(#${a}r)"/><path d="M122 74 Q146 66 156 84 Q150 92 136 90 Q126 88 122 74 Z" fill="url(#${a}a)"/></g><g class="bz-b"><path d="M84 140 Q80 166 78 184 L100 186 Q102 166 104 146 Z M110 146 Q112 166 114 186 L136 184 Q132 160 128 140 Z" fill="${shade(e.a, -0.35)}"/><path d="M74 180 Q76 192 104 190 L102 180 Z M112 180 L112 190 Q134 194 140 180 Z" fill="#2a1e14"/><path d="M70 92 Q72 70 100 66 Q132 64 140 88 Q146 112 138 136 Q120 150 100 150 Q78 148 70 132 Q64 112 70 92 Z" fill="url(#${a}r)"/><path d="M84 116 Q104 108 124 116 Q126 134 104 140 Q86 138 84 116 Z" fill="${e.l}" opacity=".3"/><path d="M78 92 Q104 80 132 92 L128 112 Q104 104 82 112 Z" fill="url(#${a}a)"/><path d="M86 96 Q104 90 124 96" stroke="${e.d}" stroke-width="1.6" fill="none" opacity=".6"/><path d="M72 130 Q104 142 138 130 L136 140 Q104 152 74 140 Z" fill="#2a1e14"/><circle cx="104" cy="141" r="5" fill="#d8b040"/><path d="M94 146 L114 146 L110 172 L98 172 Z" fill="${shade(e.a, -0.2)}"/></g><g class="bz-h" style="transform-origin:100px 76px"><path d="M80 66 Q76 44 96 38 Q118 36 122 56 Q124 72 112 80 Q96 86 84 78 Q80 74 80 66 Z" fill="url(#${a}r)"/><path d="M82 58 Q66 50 58 38 Q72 44 84 52 Z M118 52 Q130 44 138 34 Q132 50 120 58 Z" fill="url(#${a}g)"/><path d="M82 50 Q84 32 100 30 Q118 30 122 46 Q104 40 82 50 Z" fill="url(#${a}a)"/><path d="M83 56 Q98 48 118 52 Q116 58 100 57 Q88 59 83 56 Z" fill="${e.d}" opacity=".55"/>${baEye(a, 92, 61, 2.6, 1)}${baEye(a, 109, 59, 2.6, -1)}<path d="M99 62 Q96 68 101 71" stroke="${e.d}" stroke-width="1.6" fill="none"/><path d="M87 72 Q100 69 114 69 Q111 80 101 81 Q91 80 87 72 Z" fill="#3a0c08"/><path d="M92 71 l2 4 l2 -4 M98 70 l2 4 l2 -4 M104 70 l2 4 l2 -4" fill="#e8dcc0"/><path d="M89 74 L86 62 L95 71 Z M108 70 L111 59 L114 70 Z" fill="#f4ecd8"/></g><g class="bz-ar" style="transform-origin:72px 84px"><path d="M66 88 Q54 100 52 116 L66 120 Q68 104 80 96 Z" fill="url(#${a}g)"/><path d="M50 112 Q44 128 50 140 L64 138 Q66 124 66 116 Z" fill="url(#${a}g)"/><g class="bz-wpn"><path d="M56 166 L56 40" stroke="#4a2e16" stroke-width="6" stroke-linecap="round"/><path d="M56 46 Q22 36 14 70 Q24 66 32 72 Q26 86 18 90 Q40 98 56 84 Z" fill="#b8bcc8"/><path d="M20 70 Q32 70 50 76" stroke="#fff" stroke-width="1.4" opacity=".6" fill="none"/></g><circle cx="56" cy="138" r="9" fill="url(#${a}r)"/><path d="M58 82 Q64 64 86 70 Q90 84 80 92 Q66 94 58 82 Z" fill="url(#${a}a)"/><circle class="bz-orb" cx="34" cy="66" r="16" fill="url(#${a}o)"/></g>`,
    caster: (a, e) =>
      `<g class="bz-float"><g class="bz-al" style="transform-origin:130px 96px"><path d="M130 96 Q150 112 146 130" fill="none" stroke="${e.d}" stroke-width="16" stroke-linecap="round"/><path d="M130 96 Q150 112 146 130" fill="none" stroke="url(#${a}g)" stroke-width="12" stroke-linecap="round"/><circle cx="146" cy="134" r="7" fill="${e.l}" ${baOL(e)}/></g><g class="bz-b"><path d="M104 70 Q140 90 150 186 Q104 198 58 186 Q68 90 104 70 Z" fill="url(#${a}g)" ${baOL(e)}/><path d="M104 74 Q92 130 96 192 M104 74 Q118 130 114 192" fill="none" stroke="${e.d}" stroke-width="2" opacity=".5"/><path d="M60 182 Q70 176 80 184 Q90 176 100 186 Q110 176 120 186 Q130 176 140 184 Q146 178 150 184" fill="none" stroke="${e.a}" stroke-width="3"/><path d="M88 100 L120 100 L116 110 L92 110 Z" fill="url(#${a}a)" ${baOL(e)}/></g><g class="bz-h" style="transform-origin:104px 84px"><path d="M78 74 Q76 30 104 22 Q132 30 130 74 Q118 86 104 86 Q90 86 78 74 Z" fill="url(#${a}g)" ${baOL(e)}/><path d="M88 70 Q88 46 104 42 Q120 46 120 70 Q112 78 104 78 Q96 78 88 70 Z" fill="#0c0810"/>${baEye(a, 97, 60, 2.6, 1)}${baEye(a, 111, 60, 2.6, -1)}<path d="M104 22 Q110 12 116 14 Q110 20 108 28" fill="url(#${a}g)" ${baOL(e)}/></g><g class="bz-ar" style="transform-origin:78px 96px"><path d="M78 96 Q56 108 52 124" fill="none" stroke="${e.d}" stroke-width="16" stroke-linecap="round"/><path d="M78 96 Q56 108 52 124" fill="none" stroke="url(#${a}g)" stroke-width="12" stroke-linecap="round"/><g class="bz-wpn"><path d="M50 176 L46 44" stroke="#4a2e16" stroke-width="6" stroke-linecap="round"/><path d="M46 44 Q34 34 40 22 Q48 30 46 44 Q58 32 52 20 Q62 34 46 44" fill="url(#${a}a)" ${baOL(e, 1.6)}/><circle cx="46" cy="40" r="6" fill="${e.e}"/></g><circle cx="51" cy="126" r="7" fill="${e.l}" ${baOL(e)}/><circle class="bz-orb" cx="46" cy="40" r="18" fill="url(#${a}o)"/></g></g>`,
    golem: (a, e) =>
      `<g class="bz-al" style="transform-origin:150px 80px"><path d="M140 70 Q164 64 170 84 Q170 100 154 102 Q142 98 140 70 Z" fill="url(#${a}r)"/><path d="M150 98 Q166 108 166 128 L150 132 Q146 116 146 104 Z" fill="url(#${a}g)"/><path d="M144 126 Q160 120 172 132 Q176 150 162 156 Q146 158 142 146 Z" fill="url(#${a}r)"/></g><g class="bz-b"><path d="M76 150 L72 172 Q72 186 90 186 L102 186 L100 152 Z M112 152 L112 186 L128 186 Q142 186 140 170 L136 150 Z" fill="url(#${a}g)"/><path d="M64 84 Q60 66 82 60 L132 58 Q154 64 152 88 L148 132 Q146 150 120 152 L88 152 Q66 150 66 130 Z" fill="url(#${a}r)"/><path d="M70 82 Q80 68 104 66 L100 96 Q80 100 70 82 Z M118 70 Q140 70 146 88 L128 100 Z M72 120 L96 116 L92 144 Q74 140 72 120 Z" fill="${e.l}" opacity=".18"/><path d="M80 74 L92 84 L88 96 M126 76 L120 90 L130 98 M84 132 L96 124 L102 140 M132 120 L124 132" stroke="${e.a}" stroke-width="1.6" fill="none" opacity=".75"/><circle class="bz-core" cx="108" cy="106" r="15" fill="url(#${a}e)"/><circle cx="108" cy="106" r="7" fill="${e.a}"/><path d="M84 60 Q96 54 110 60 Q100 64 84 60 Z" fill="#4a7a3a" opacity=".6"/></g><g class="bz-h" style="transform-origin:106px 64px"><g transform="translate(106 64) scale(1.35) translate(-106 -64)"><path d="M86 60 Q84 38 104 36 Q126 38 126 58 Q118 66 106 66 Q92 66 86 60 Z" fill="url(#${a}r)"/><path d="M88 48 Q106 42 124 48 L122 54 Q106 50 90 54 Z" fill="${e.d}" opacity=".6"/><path d="M92 54 L101 52 M111 52 L120 54" stroke="${e.e}" stroke-width="3" stroke-linecap="round"/>${baEye(a, 97, 54, 2, 1)}${baEye(a, 115, 54, 2, -1)}<path d="M97 62 Q106 58 115 62" stroke="#0a0604" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></g><g class="bz-ar" style="transform-origin:64px 78px"><path d="M70 66 Q48 62 42 82 Q44 98 60 100 Q70 94 70 66 Z" fill="url(#${a}r)"/><path d="M56 96 Q42 108 40 126 L56 130 Q60 114 64 104 Z" fill="url(#${a}g)"/><g class="bz-wpn"><path d="M36 124 Q52 116 64 128 Q66 148 52 154 Q36 156 32 142 Z" fill="url(#${a}r)"/><path d="M40 132 L50 136 L46 146" stroke="${e.a}" stroke-width="1.4" fill="none" opacity=".7"/></g><circle class="bz-orb" cx="48" cy="140" r="18" fill="url(#${a}o)"/></g>`,
    dragon: (a, e) =>
      `<g class="bz-al" style="transform-origin:130px 98px"><path d="M128 96 Q150 40 188 22 Q182 46 194 58 Q176 60 182 80 Q164 78 166 98 Q150 92 140 108 Z" fill="url(#${a}a)" opacity=".95"/><path d="M128 96 L188 24 M132 100 L192 58 M138 104 L180 80 M146 106 L164 96" stroke="${e.d}" stroke-width="2.2" fill="none" opacity=".7"/><path d="M140 140 Q160 146 158 170 L166 186 L146 188 L144 172 Q132 160 140 140 Z" fill="url(#${a}g)"/></g><g class="bz-b"><path d="M150 150 Q178 156 188 172 Q194 184 182 188 Q186 176 172 168 Q158 162 146 164 Z" fill="url(#${a}g)"/><path d="M78 128 Q76 104 100 98 Q132 92 154 112 Q166 132 152 154 Q132 168 104 164 Q80 158 78 128 Z" fill="url(#${a}r)"/><path d="M86 132 Q100 156 142 156" stroke="${e.l}" stroke-width="12" fill="none" opacity=".3"/><path d="M84 116 Q66 100 68 80 Q70 64 82 56 L96 64 Q86 74 88 88 Q92 104 106 108 Z" fill="url(#${a}g)"/><path d="M74 84 Q80 96 92 102" stroke="${e.l}" stroke-width="6" fill="none" opacity=".3"/>${[
        [86, 58],
        [80, 72],
        [84, 88],
        [104, 98],
        [122, 96],
        [140, 102],
      ]
        .map(([a, t]) => `<path d="M${a - 4} ${t + 2} L${a + 2} ${t - 9} L${a + 6} ${t + 3} Z" fill="${e.a}"/>`)
        .join(
          "",
        )}</g><g class="bz-h" style="transform-origin:78px 60px"><path d="M86 58 Q84 42 70 40 Q54 40 44 48 Q34 52 26 54 Q22 60 30 64 Q44 66 52 70 Q64 76 78 72 Q88 68 86 58 Z" fill="url(#${a}r)"/><path d="M30 64 Q46 70 56 72 Q48 80 34 76 Z" fill="${e.d}" opacity=".8"/><path d="M76 44 Q88 30 106 28 Q94 38 84 50 Z M68 42 Q74 24 90 16 Q82 32 76 46 Z" fill="url(#${a}a)"/>${baEye(a, 62, 52, 2.6)}<path d="M54 48 Q62 44 70 48" stroke="${e.d}" stroke-width="2.2" fill="none"/><path d="M34 64 l2 5 l2 -5 M40 66 l2 5 l2 -5 M46 67 l2 4 l2 -4" fill="#fff"/><circle cx="30" cy="56" r="1.6" fill="${e.d}"/></g><g class="bz-ar" style="transform-origin:100px 140px"><path d="M96 140 Q86 150 82 166 L76 182 L92 186 L96 170 Q104 156 110 146 Z" fill="url(#${a}g)"/><g class="bz-wpn"><path d="M74 184 l-6 4 M80 186 l-4 6 M86 186 l-1 6" stroke="#f4ecd8" stroke-width="2.6" stroke-linecap="round"/></g><circle class="bz-orb" cx="26" cy="58" r="18" fill="url(#${a}o)"/></g>`,
    beast: (a, e) =>
      `<g class="bz-al" style="transform-origin:140px 140px"><path d="M138 140 Q150 150 150 170 L154 186 L136 188 L134 168 Q126 156 130 142 Z M156 136 Q170 148 170 168 L174 186 L158 188 L156 166 Q150 154 150 142 Z" fill="url(#${a}g)"/></g><g class="bz-b"><path d="M58 118 Q56 90 84 78 Q104 70 126 76 Q160 80 172 104 Q182 128 166 148 Q150 158 120 156 L84 154 Q60 148 58 118 Z" fill="url(#${a}r)"/><path d="M174 110 Q188 108 190 96 Q184 112 176 118 Z" fill="url(#${a}g)"/><path d="M76 92 Q104 74 160 92" stroke="${e.l}" stroke-width="9" fill="none" opacity=".25"/>${Array.from({ length: 9 }, (a, t) => `<path d="M${74 + 11 * t} ${86 - 8 * Math.sin(t / 2.6)} q3 -7 7 -2" stroke="${e.l}" stroke-width="1.6" fill="none" opacity=".55"/>`).join("")}<path d="M80 140 Q110 152 150 146" stroke="${e.d}" stroke-width="2" fill="none" opacity=".5"/></g><g class="bz-h" style="transform-origin:70px 100px"><path d="M74 96 Q72 78 56 76 Q38 76 30 88 Q22 94 18 104 Q16 114 28 116 Q40 122 56 118 Q76 112 74 96 Z" fill="url(#${a}r)"/><path d="M60 80 Q62 66 72 70 Q72 78 66 84 Z M44 78 Q42 66 52 66 Q54 74 50 80 Z" fill="url(#${a}g)"/><path d="M18 104 Q22 96 34 98 Q38 108 30 114 Q20 114 18 104 Z" fill="${e.l}" opacity=".55"/><ellipse cx="20" cy="102" rx="4" ry="3" fill="#1a0e08"/>${baEye(a, 42, 91, 2.2, 1)}${baEye(a, 56, 89, 2.2, -1)}<path d="M38 86 Q44 84 48 88 M52 86 Q58 82 62 86" stroke="${e.d}" stroke-width="2" fill="none"/><path d="M22 112 Q32 118 44 114" stroke="#1a0e08" stroke-width="2" fill="none"/><path d="M26 113 l1 5 l2 -4 M34 115 l1 5 l2 -5" fill="#fff"/></g><g class="bz-ar" style="transform-origin:88px 136px"><path d="M80 136 Q70 150 70 170 L66 186 L86 188 L88 170 Q92 154 96 144 Z M98 140 Q94 160 96 186 L112 186 L110 160 Q112 150 112 142 Z" fill="url(#${a}g)"/><g class="bz-wpn"><path d="M64 188 l-4 3 M70 189 l-2 4 M76 189 l0 4" stroke="#f4ecd8" stroke-width="2.4" stroke-linecap="round"/></g><circle class="bz-orb" cx="22" cy="106" r="18" fill="url(#${a}o)"/></g>`,
    spider: (a, e) => {
      const legs = (t) =>
        [0, 1, 2, 3]
          .map((r) => {
            const l = 104 + t * (5 * r - 6),
              o = 124 + 2 * r,
              i = 104 + t * (30 + 14 * r),
              s = 84 + 10 * r,
              n = 104 + t * (46 + 18 * r);
            return `<path d="M${l} ${o} L${i} ${s} L${n} 188" fill="none" stroke="${e.d}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M${l} ${o} L${i} ${s} L${n} 188" fill="none" stroke="url(#${a}g)" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${i}" cy="${s}" r="3.4" fill="${e.d}"/>`;
          })
          .join("");
      return `<g class="bz-al" style="transform-origin:110px 124px">${legs(1)}</g><g class="bz-b"><ellipse cx="148" cy="124" rx="38" ry="30" fill="url(#${a}r)" ${baOL(e)}/><path d="M126 110 Q148 100 172 112 M124 126 Q148 116 176 128 M132 142 Q150 134 170 142" fill="none" stroke="${e.a}" stroke-width="4.5" opacity=".75"/><path class="bz-tail" d="M178 114 Q200 84 186 50 Q180 68 170 74 Q184 86 172 108 Z" fill="url(#${a}g)" ${baOL(e)} opacity="${a.includes("scorpix") ? 1 : 0}"/><ellipse cx="104" cy="126" rx="22" ry="17" fill="url(#${a}r)" ${baOL(e)}/></g><g class="bz-ar" style="transform-origin:100px 124px">${legs(-1)}<g class="bz-wpn"><path d="M66 118 Q44 100 32 108 Q42 112 40 120 Q52 114 62 124" fill="url(#${a}a)" ${baOL(e)} opacity="${a.includes("scorpix") ? 1 : 0}"/></g><circle class="bz-orb" cx="56" cy="124" r="16" fill="url(#${a}o)"/></g><g class="bz-h" style="transform-origin:92px 126px"><ellipse cx="78" cy="128" rx="17" ry="14" fill="url(#${a}r)" ${baOL(e)}/>${baEye(a, 70, 122, 2.2, 1)}${baEye(a, 80, 120, 2.2, -1)}<circle cx="74" cy="130" r="1.6" fill="${e.e}"/><circle cx="66" cy="128" r="1.6" fill="${e.e}"/><path d="M64 136 Q58 146 64 150 M74 138 Q72 148 78 150" fill="none" stroke="${e.d}" stroke-width="3.2" stroke-linecap="round"/></g>`;
    },
    serpent: (a, e) =>
      `<g class="bz-al" style="transform-origin:150px 150px"><path d="M150 186 Q180 150 166 120 Q160 106 170 96" fill="none" stroke="${e.d}" stroke-width="16" stroke-linecap="round"/><path d="M150 186 Q180 150 166 120 Q160 106 170 96" fill="none" stroke="url(#${a}g)" stroke-width="11" stroke-linecap="round"/><path d="M166 98 Q176 86 186 92 Q178 98 172 104 Z" fill="url(#${a}r)" ${baOL(e)}/></g><g class="bz-b"><path d="M60 186 Q60 160 96 160 Q140 160 140 186 Z" fill="url(#${a}r)" ${baOL(e)}/><path d="M120 186 Q118 120 96 104 Q80 92 82 64" fill="none" stroke="${e.d}" stroke-width="30" stroke-linecap="round"/><path d="M120 186 Q118 120 96 104 Q80 92 82 64" fill="none" stroke="url(#${a}g)" stroke-width="25" stroke-linecap="round"/><path d="M116 180 Q114 124 94 110 Q84 100 86 80" fill="none" stroke="${e.l}" stroke-width="8" stroke-dasharray="4 4" opacity=".55"/></g><g class="bz-h" style="transform-origin:82px 70px"><path d="M100 64 Q100 40 76 38 Q50 40 42 56 Q40 66 50 70 Q66 72 76 78 Q96 82 100 64 Z" fill="url(#${a}r)" ${baOL(e)}/><path d="M64 40 Q76 22 92 26 Q84 34 80 42 Z" fill="url(#${a}a)" ${baOL(e)}/>${baEye(a, 66, 52, 2.8)}<path d="M44 64 Q54 68 64 66" stroke="${e.d}" stroke-width="2" fill="none"/><path d="M46 66 l1 6 l2 -6" fill="#fff"/><path class="bz-tongue" d="M42 62 L32 64 L28 60 M32 64 L28 68" stroke="#d82a4a" stroke-width="1.8" fill="none"/></g><g class="bz-ar" style="transform-origin:66px 170px"><path d="M66 186 Q30 170 36 140 Q40 124 30 116" fill="none" stroke="${e.d}" stroke-width="13" stroke-linecap="round"/><path d="M66 186 Q30 170 36 140 Q40 124 30 116" fill="none" stroke="url(#${a}g)" stroke-width="9" stroke-linecap="round"/><g class="bz-wpn"><circle cx="30" cy="114" r="4" fill="${e.a}"/></g><circle class="bz-orb" cx="44" cy="60" r="18" fill="url(#${a}o)"/></g>`,
    bird: (a, e) =>
      `<g class="bz-float"><g class="bz-al" style="transform-origin:120px 96px"><path d="M120 96 Q160 40 198 30 Q190 60 196 76 Q178 74 176 94 Q160 88 154 108 Q140 100 126 114 Z" fill="url(#${a}g)" ${baOL(e)}/><path d="M130 100 L190 38 M140 106 L186 72" stroke="${e.d}" stroke-width="2" opacity=".5"/></g><g class="bz-b"><path d="M84 96 Q110 82 128 104 Q134 140 112 160 Q94 170 82 150 Q70 124 84 96 Z" fill="url(#${a}r)" ${baOL(e)}/><path d="M90 108 Q104 102 118 112 M88 122 Q104 116 120 126 M90 136 Q104 130 116 140" fill="none" stroke="${e.l}" stroke-width="3" opacity=".55"/><path d="M96 160 L90 184 L82 186 M90 184 L96 188 M108 160 L112 184 L104 188 M112 184 L120 186" stroke="#e8b830" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M112 160 Q130 176 140 186 Q126 182 116 176" fill="url(#${a}g)" ${baOL(e)}/></g><g class="bz-h" style="transform-origin:90px 92px"><path d="M100 90 Q100 64 82 62 Q66 64 64 80 Q66 94 82 98 Q96 98 100 90 Z" fill="url(#${a}a)" ${baOL(e)}/><path d="M66 74 Q52 76 46 84 Q58 84 66 86 Z" fill="#e8b830" ${baOL(e)}/>${baEye(a, 76, 74, 2.4)}<path d="M70 66 Q82 58 96 64" fill="none" stroke="${e.d}" stroke-width="3"/></g><g class="bz-ar" style="transform-origin:88px 100px"><path d="M88 100 Q46 60 10 54 Q22 80 14 96 Q34 94 38 112 Q54 104 62 122 Q74 110 86 118 Z" fill="url(#${a}g)" ${baOL(e)}/><path d="M80 104 L18 60 M70 112 L22 92" stroke="${e.d}" stroke-width="2" opacity=".5"/><g class="bz-wpn"></g><circle class="bz-orb" cx="40" cy="84" r="16" fill="url(#${a}o)"/></g></g>`,
    elemental: (a, e) =>
      `<g class="bz-float"><g class="bz-al" style="transform-origin:132px 100px"><path d="M132 100 Q160 96 164 120 Q160 136 150 140 Q156 124 144 116" fill="url(#${a}g)" ${baOL(e)} opacity=".9"/></g><g class="bz-b"><path class="bz-swirl" d="M104 186 Q70 180 76 156 Q60 140 74 120 Q64 96 90 86 Q96 64 120 70 Q146 72 144 98 Q164 116 148 138 Q158 164 132 172 Q120 188 104 186 Z" fill="url(#${a}r)" ${baOL(e)}/><path d="M84 160 Q104 150 126 162 M80 132 Q104 122 136 134 M88 104 Q108 96 132 106" fill="none" stroke="${e.l}" stroke-width="3" opacity=".5"/><circle class="bz-core" cx="108" cy="134" r="12" fill="url(#${a}e)"/>${[0, 1, 2].map((a) => `<path class="sc-tw" style="animation-delay:-${0.7 * a}s" d="M${84 + 22 * a} ${192 - 4 * a} q4 -8 0 -14 q-4 -6 0 -12" stroke="${e.a}" stroke-width="2" fill="none" opacity=".7"/>`).join("")}</g><g class="bz-h" style="transform-origin:110px 92px"><path d="M84 84 Q84 52 110 50 Q136 52 136 84 Q130 100 110 102 Q90 100 84 84 Z" fill="url(#${a}r)" ${baOL(e)}/>${baEye(a, 100, 80, 3.4, 1)}${baEye(a, 122, 80, 3.4, -1)}<path d="M98 92 L102 98 L106 93 L110 99 L114 93 L118 98 L122 92 Q110 90 98 92 Z" fill="#0a0610" opacity=".85"/></g><g class="bz-ar" style="transform-origin:84px 104px"><path d="M84 104 Q56 100 50 124 Q52 142 64 146 Q58 128 70 120" fill="url(#${a}g)" ${baOL(e)} opacity=".9"/><g class="bz-wpn"><path d="M48 140 l-8 6 l6 2 l-8 8" stroke="${e.a}" stroke-width="2.4" fill="none"/></g><circle class="bz-orb" cx="52" cy="126" r="18" fill="url(#${a}o)"/></g></g>`,
    demon: (a, e) =>
      `<g class="bz-wings"><path d="M96 94 Q40 30 6 40 Q30 70 22 100 Q48 92 60 118 Q72 100 90 112 Z M118 94 Q170 30 198 40 Q176 70 184 100 Q160 92 150 118 Q138 100 120 112 Z" fill="${shade(e.c, -0.35)}" stroke="${e.d}" stroke-width="2.2" opacity=".95"/></g>` +
      BA_DRAW.warrior(a, e).replace(
        '<g class="bz-h" style="transform-origin:104px 78px">',
        '<g class="bz-h" style="transform-origin:104px 78px"><path d="M86 44 Q70 30 72 10 Q82 26 92 34 Z M124 44 Q140 30 138 10 Q128 26 118 34 Z" fill="#2a2420" stroke="#0a0806" stroke-width="2"/>',
      ),
  },
  BA_PAINT = (a, e) =>
    `<filter id="${a}F" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="dil"/><feFlood flood-color="${shade(e.d, -0.55)}"/><feComposite in2="dil" operator="in" result="ol"/><feGaussianBlur in="SourceAlpha" stdDeviation="4.2" result="bl"/><feDiffuseLighting in="bl" surfaceScale="7" diffuseConstant="1" lighting-color="#fff" result="li"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting><feComponentTransfer in="li" result="li2"><feFuncR type="linear" slope="1.32" intercept="0"/><feFuncG type="linear" slope="1.32" intercept="0"/><feFuncB type="linear" slope="1.3" intercept="0"/></feComponentTransfer><feBlend in="SourceGraphic" in2="li2" mode="multiply" result="sh0"/><feComposite in="sh0" in2="SourceAlpha" operator="in" result="sh"/><feSpecularLighting in="bl" surfaceScale="7" specularConstant=".55" specularExponent="22" lighting-color="${shade(e.l, 0.4)}" result="sp"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spm"/><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="3" result="no"/><feColorMatrix in="no" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.9 .26" result="gr"/><feComposite in="gr" in2="SourceAlpha" operator="in" result="grm"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="rb"/><feOffset in="rb" dx="1.8" dy="-1.4" result="ro"/><feComposite in="SourceAlpha" in2="ro" operator="out" result="rim"/><feFlood flood-color="${shade(e.l, 0.55)}" flood-opacity=".55"/><feComposite in2="rim" operator="in" result="rimc"/><feMerge><feMergeNode in="ol"/><feMergeNode in="sh"/><feMergeNode in="grm"/><feMergeNode in="spm"/><feMergeNode in="rimc"/></feMerge></filter>`,
  BA_CACHE = {},
  BA_PNG = new Map(),
  BA_VER = "v" + ((document.querySelector('script[src*="app.js?v="]')?.getAttribute("src") || "").match(/v=([\d.]+)/)?.[1] || "0"),
  baCk = (a, e) => `${BA_VER}|${a}|${e}`;
let BA_DB = null;
const BA_TODO = [];
function baDb() {
  return (
    BA_DB ||
    ((BA_DB = new Promise((a, e) => {
      try {
        const t = indexedDB.open("clickscape_art", 1);
        ((t.onupgradeneeded = () => t.result.createObjectStore("p")), (t.onsuccess = () => a(t.result)), (t.onerror = () => e(t.error)));
      } catch (a) {
        e(a);
      }
    })),
    BA_DB)
  );
}
try {
  baDb()
    .then((a) => {
      const t = a.transaction("p").objectStore("p").openCursor();
      t.onsuccess = () => {
        const a = t.result;
        a && (String(a.key).startsWith(BA_VER + "|") && BA_PNG.set(a.key, a.value.u), a.continue());
      };
    })
    .catch(() => {});
} catch (a) {}
function baKeep(a, e) {
  if ((BA_TODO.push([a, e]), BA_TODO.length > 1)) return;
  const step = () => {
      const a = BA_TODO.shift();
      if (!a) return;
      const [e, t] = a,
        r = new Image();
      ((r.onload = () => {
        try {
          const a = document.createElement("canvas");
          ((a.width = a.height = 360), a.getContext("2d").drawImage(r, 0, 0, 360, 360));
          const t = a.toDataURL("image/png");
          baDb()
            .then((a) => {
              const r = a.transaction("p", "readwrite").objectStore("p");
              r.put({ u: t, t: Date.now() }, e);
              const l = r.getAllKeys();
              l.onsuccess = () => {
                const a = l.result.filter((a) => !String(a).startsWith(BA_VER + "|"));
                for (const e of a) r.delete(e);
              };
            })
            .catch(() => {});
        } catch (a) {}
        next();
      }),
        (r.onerror = next),
        (r.src = t));
    },
    next = () => (window.requestIdleCallback || ((a) => setTimeout(a, 200)))(step);
  next();
}
function baBossSVG(a) {
  if (BA_CACHE[a.id]) return BA_CACHE[a.id];
  const e = "bz" + a.id.replace(/\W/g, ""),
    t = baPal(a),
    r = baArch(a),
    o = "dragon" === r || "golem" === r || "beast" === r || "serpent" === r,
    i = (BA_DRAW[r] || BA_DRAW.warrior)(e, t).replace(
      /<circle class="bz-orb" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="[^"]*"\/>/,
      (a, t, r, l) =>
        `<g class="bz-orb" style="transform-origin:${t}px ${r}px">${Object.keys(BA_ST)
          .map((a) => `<circle class="o-${a}" cx="${t}" cy="${r}" r="${l}" fill="url(#${e}o${a})"/>`)
          .join("")}</g>`,
    ),
    s = baDefs(e, t);
  let n = `<svg class="bz bz-${r}${"caster" === r || "bird" === r || "elemental" === r ? " fly" : ""}" viewBox="0 0 200 200" style="color:${t.e}">${s}<ellipse cx="108" cy="190" rx="${o ? 66 : 48}" ry="7" fill="#000" opacity=".4"/><g class="bz-all">${i}</g></svg>`;
  try {
    const a = "http://www.w3.org/2000/svg",
      r = new DOMParser().parseFromString(n.replace("<svg ", `<svg xmlns="${a}" `), "image/svg+xml"),
      l = r.documentElement,
      o = new XMLSerializer()
        .serializeToString(l.querySelector("defs"))
        .replace(/<\/defs>$/, BA_PAINT(e, t) + "</defs>")
        .replace(/ xmlns="[^"]*"/, "");
    let i = 0;
    for (const t of [...l.querySelectorAll(".bz-al,.bz-b,.bz-h,.bz-ar,.bz-wings")]) {
      const l = [...t.querySelectorAll(":scope > .bz-orb")];
      l.forEach((a) => a.remove());
      const s = [...t.childNodes]
          .map((a) => new XMLSerializer().serializeToString(a))
          .join("")
          .replace(/ xmlns="[^"]*"/g, ""),
        n = `<svg xmlns="${a}" viewBox="-20 -20 240 240" width="480" height="480">${o}<g filter="url(#${e}F)">${s}</g></svg>`;
      for (; t.firstChild;) t.removeChild(t.firstChild);
      const f = baCk(e, i++),
        c = BA_PNG.get(f) || "data:image/svg+xml;charset=utf-8," + encodeURIComponent(n);
      BA_PNG.has(f) || baKeep(f, c);
      const d = r.createElementNS(a, "image");
      (d.setAttribute("href", c),
        d.setAttribute("x", "-20"),
        d.setAttribute("y", "-20"),
        d.setAttribute("width", "240"),
        d.setAttribute("height", "240"),
        t.appendChild(d),
        l.forEach((a) => t.appendChild(a)));
    }
    n = new XMLSerializer().serializeToString(l);
  } catch (a) {
    console.warn("baPaint", a);
  }
  return (BA_CACHE[a.id] = n);
}
const BA_AR = {
    throne: () =>
      '<defs><linearGradient id="arT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0c12"/><stop offset="1" stop-color="#2a2430"/></linearGradient><radialGradient id="arTl" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#6a4aa8" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="400" height="220" fill="url(#arT)"/>' +
      [40, 120, 280, 360]
        .map(
          (a) =>
            `<path d="M${a - 26} 170 L${a - 26} 60 Q${a} 26 ${a + 26} 60 L${a + 26} 170" fill="#14121a" stroke="#3a3440" stroke-width="3"/><path d="M${a - 18} 168 L${a - 18} 66 Q${a} 40 ${a + 18} 66 L${a + 18} 168" fill="#08070c"/>`,
        )
        .join("") +
      '<rect width="400" height="220" fill="url(#arTl)"/>' +
      [80, 320]
        .map(
          (a) =>
            `<rect x="${a - 10}" y="40" width="20" height="140" fill="#2e2a34" stroke="#14121a" stroke-width="2"/><path d="M${a - 10} 90 l8 6 l-6 10 l10 4" stroke="#14121a" stroke-width="1.4" fill="none"/><path class="ar-banner" d="M${a - 16} 52 h32 v58 l-16 -10 l-16 10 Z" fill="#6a1a2a" stroke="#2a0a10" stroke-width="1.5"/><path d="M${a - 9} 66 h18 M${a} 60 v26" stroke="#c8a040" stroke-width="2" opacity=".7"/>`,
        )
        .join("") +
      '<g transform="translate(200 120)"><path d="M-30 52 L-30 -10 Q0 -40 30 -10 L30 52 Z" fill="#3a2a3a" stroke="#14101a" stroke-width="3"/><path d="M-22 52 L-22 0 Q0 -24 22 0 L22 52 Z" fill="#5a1a2a"/><path d="M-40 52 h80 v8 h-80 Z" fill="#2a2430"/><circle cx="0" cy="-22" r="7" fill="#d8ccb0"/><path d="M-3 -24 h2 M1 -24 h2" stroke="#000" stroke-width="2"/></g>' +
      [
        [60, 120],
        [340, 120],
      ]
        .map(
          ([a, e], t) =>
            `<path d="M${a} ${e} l-5 18 h10 Z" fill="#3a2a1a"/><g class="sc-flick" style="animation-delay:-${0.4 * t}s"><circle cx="${a}" cy="${e - 4}" r="16" fill="#ff9a3a" opacity=".22"/><path d="M${a - 5} ${e} Q${a} ${e - 18} ${a + 5} ${e} Z" fill="#ffc860"/></g>`,
        )
        .join("") +
      '<path d="M0 170 L400 170 L400 220 L0 220 Z" fill="#1e1a22"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((a) => `<path d="M${54 * a - 10} 220 L${54 * a + 20} 170" stroke="#2e2834" stroke-width="2"/>`)
        .join("") +
      '<path d="M0 186 h400 M0 202 h400" stroke="#2e2834" stroke-width="2"/><path d="M0 0 Q30 20 20 50 M0 0 Q40 6 60 26 M400 0 Q370 20 380 50" stroke="#9a9aa8" stroke-width=".7" fill="none" opacity=".35"/>',
    colosseum: () =>
      '<defs><linearGradient id="arC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a860"/><stop offset=".6" stop-color="#ffd8a0"/><stop offset="1" stop-color="#ffe8c0"/></linearGradient></defs><rect width="400" height="220" fill="url(#arC)"/><circle cx="320" cy="44" r="22" fill="#fff6d0" opacity=".9"/><path d="M-20 150 Q200 70 420 150 L420 30 Q200 -30 -20 30 Z" fill="#c8a070"/>' +
      [0, 1, 2]
        .map((a) =>
          Array.from({ length: 14 }, (e, t) => {
            const r = 31 * t - 10,
              l = 52 + 30 * a + 30 * Math.pow((r - 200) / 200, 2) - 10;
            return `<path d="M${r} ${l + 22} L${r} ${l + 8} Q${r + 10} ${l} ${r + 20} ${l + 8} L${r + 20} ${l + 22} Z" fill="#6a4a2a" opacity="${0.6 + 0.15 * a}"/>`;
          }).join(""),
        )
        .join("") +
      Array.from(
        { length: 40 },
        (a, e) =>
          `<circle cx="${(37 * e) % 400}" cy="${44 + ((13 * e) % 24) + 30 * Math.pow((((37 * e) % 400) - 200) / 200, 2)}" r="2.2" fill="${["#8a3a2a", "#2a4a8a", "#e8d8a0", "#3a6a3a"][e % 4]}" opacity=".8"/>`,
      ).join("") +
      '<path d="M-20 150 Q200 120 420 150 L420 160 Q200 132 -20 160 Z" fill="#8a6a40"/><path d="M0 158 Q200 134 400 158 L400 220 L0 220 Z" fill="#e8c890"/><path d="M40 190 q30 -4 60 0 M240 200 q40 -6 90 0 M150 178 q20 -2 40 0" stroke="#c8a060" stroke-width="2" fill="none" opacity=".7"/>' +
      [30, 370]
        .map(
          (a) =>
            `<rect x="${a - 9}" y="70" width="18" height="96" fill="#e8dcc0" stroke="#8a7a5a" stroke-width="2"/><rect x="${a - 13}" y="64" width="26" height="8" fill="#d8ccb0" stroke="#8a7a5a" stroke-width="2"/><path class="ar-banner" d="M${a - 8} 76 h16 v40 l-8 -6 l-8 6 Z" fill="#a82a2a"/>`,
        )
        .join(""),
    swamp: () =>
      '<defs><linearGradient id="arS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a1e"/><stop offset=".7" stop-color="#3a4a2e"/><stop offset="1" stop-color="#2a3a22"/></linearGradient></defs><rect width="400" height="220" fill="url(#arS)"/><circle cx="90" cy="40" r="16" fill="#d8e8a0" opacity=".35"/>' +
      [
        [30, 150, 1],
        [370, 150, 1.2],
        [300, 160, 0.7],
        [130, 150, 0.6],
      ]
        .map(
          ([a, e, t]) =>
            `<g transform="translate(${a} ${e}) scale(${t})"><path d="M-6 30 Q-4 -40 -16 -80 M-4 -20 Q-30 -40 -44 -36 M-2 -50 Q20 -70 36 -66 M-10 -66 Q-20 -90 -12 -110" stroke="#120e0a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-30 -38 v20 M30 -66 v24 M-14 -100 v18" stroke="#4a6a3a" stroke-width="2" opacity=".7"/></g>`,
        )
        .join("") +
      '<rect y="150" width="400" height="70" fill="#1e3a2a"/><path class="sc-wave" d="M-40 158 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#6a9a5a" stroke-width="1.4" fill="none" opacity=".5"/>' +
      [
        [60, 190],
        [180, 176],
        [330, 196],
      ]
        .map(
          ([a, e]) =>
            `<ellipse cx="${a}" cy="${e}" rx="14" ry="4" fill="#3a6a2a"/><path d="M${a} ${e} l10 -3" stroke="#1e3a1a" stroke-width="2"/>`,
        )
        .join("") +
      '<rect class="ar-fog" x="-100" y="120" width="600" height="60" fill="#c8e0c0" opacity=".12"/>' +
      [0, 1, 2, 3, 4, 5]
        .map(
          (a) =>
            `<circle class="sc-tw" style="animation-delay:-${0.5 * a}s" cx="${40 + 64 * a}" cy="${90 + ((23 * a) % 50)}" r="1.8" fill="#e8ff6a"/>`,
        )
        .join(""),
    camp: () =>
      `<defs><linearGradient id="arK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a2a"/><stop offset=".6" stop-color="#a84a2a"/><stop offset="1" stop-color="#e88a3a"/></linearGradient></defs><rect width="400" height="220" fill="url(#arK)"/><path d="M0 130 ${Array.from({ length: 41 }, (a, e) => `L${10 * e} ${118 + (e % 2) * 6} L${10 * e + 5} ${100 + (e % 3) * 4}`).join(" ")} L400 160 L0 160 Z" fill="#2a1a10"/>` +
      [
        [60, 150],
        [340, 156],
      ]
        .map(
          ([a, e]) =>
            `<path d="M${a - 40} ${e} L${a} ${e - 50} L${a + 40} ${e} Z" fill="#6a4a2a" stroke="#2a1a0a" stroke-width="2"/><path d="M${a - 6} ${e} L${a} ${e - 30} L${a + 6} ${e} Z" fill="#1a0e06"/>`,
        )
        .join("") +
      '<path d="M0 156 L400 156 L400 220 L0 220 Z" fill="#4a3220"/><g transform="translate(200 170)"><path d="M-18 10 L18 -2 M-18 -2 L18 10" stroke="#3a2210" stroke-width="5"/><g class="sc-flick"><circle cx="0" cy="-10" r="30" fill="#ff8a2a" opacity=".2"/><path d="M-12 4 Q-8 -26 0 -34 Q6 -20 12 4 Z" fill="#ff9a2a"/><path d="M-6 4 Q-2 -16 2 -20 Q6 -10 6 4 Z" fill="#ffe06a"/></g></g>' +
      [
        [130, 150],
        [270, 150],
      ]
        .map(
          ([a, e]) =>
            `<path d="M${a} ${e} v-46" stroke="#3a2210" stroke-width="4"/><circle cx="${a}" cy="${e - 50}" r="8" fill="#e8dcc0" stroke="#3a2a1a" stroke-width="2"/><path d="M${a - 3} ${e - 52} h2 M${a + 1} ${e - 52} h2" stroke="#000" stroke-width="2"/>`,
        )
        .join(""),
    cave: () =>
      `<rect width="400" height="220" fill="#100c0a"/><path d="M0 0 L400 0 L400 40 ${Array.from({ length: 20 }, (a, e) => `L${400 - 20 * e} ${30 + (e % 3) * 14} L${390 - 20 * e} ${60 + (e % 4) * 10}`).join(" ")} L0 40 Z" fill="#1e1814"/><path d="M0 60 Q60 40 100 80 L100 220 L0 220 Z M400 70 Q330 50 300 90 L300 220 L400 220 Z" fill="#1a1410"/>` +
      [
        [50, 140, "#6ad8ff"],
        [350, 130, "#b06aff"],
        [320, 170, "#6ad8ff"],
        [80, 176, "#b06aff"],
      ]
        .map(
          ([a, e, t], r) =>
            `<g class="sc-tw" style="animation-delay:-${0.6 * r}s"><circle cx="${a}" cy="${e}" r="18" fill="${t}" opacity=".18"/><path d="M${a - 6} ${e + 8} L${a - 2} ${e - 14} L${a + 4} ${e + 8} Z M${a + 2} ${e + 8} L${a + 8} ${e - 6} L${a + 10} ${e + 8} Z" fill="${t}" opacity=".85"/></g>`,
        )
        .join("") +
      '<path d="M0 168 Q200 150 400 168 L400 220 L0 220 Z" fill="#2a221c"/><path d="M150 196 l10 -4 l8 4 M240 186 q6 -6 12 0" stroke="#d8ccb0" stroke-width="2.4" fill="none" opacity=".6"/>',
    volcano: () =>
      '<defs><linearGradient id="arV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0806"/><stop offset=".7" stop-color="#6a1a0a"/><stop offset="1" stop-color="#c8401a"/></linearGradient></defs><rect width="400" height="220" fill="url(#arV)"/><path d="M0 140 L60 70 L110 120 L170 50 L230 120 L290 60 L350 110 L400 80 L400 170 L0 170 Z" fill="#1e0c08"/><path d="M170 50 L180 62 L164 64 Z M290 60 L300 72 L282 72 Z" fill="#ff6a1a" opacity=".7"/><path d="M0 166 L400 166 L400 220 L0 220 Z" fill="#2a120a"/><path class="ar-lava" d="M-10 196 Q60 184 120 194 Q200 206 260 190 Q330 178 410 192 L410 206 Q330 192 260 204 Q200 218 120 208 Q60 198 -10 210 Z" fill="#ff6a1a"/>' +
      Array.from(
        { length: 10 },
        (a, e) =>
          `<circle class="ar-ember" style="animation-delay:-${(0.37 * e) % 3}s;left:0" cx="${20 + 40 * e}" cy="200" r="1.6" fill="#ffb84a"/>`,
      ).join(""),
    frost: () =>
      '<defs><linearGradient id="arF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a4a"/><stop offset=".7" stop-color="#6a9ac8"/><stop offset="1" stop-color="#c8e8ff"/></linearGradient></defs><rect width="400" height="220" fill="url(#arF)"/><path d="M0 150 L50 90 L90 130 L150 70 L210 140 L270 80 L330 130 L400 90 L400 170 L0 170 Z" fill="#a8c8e8"/><path d="M150 70 L165 90 L140 92 Z M270 80 L285 98 L258 100 Z" fill="#fff"/><path d="M0 166 L400 166 L400 220 L0 220 Z" fill="#e0f0ff"/>' +
      Array.from(
        { length: 14 },
        (a, e) => `<path d="M${30 * e} 0 l5 ${14 + (e % 3) * 8} l5 ${-14 - (e % 3) * 8}" fill="#e8f8ff" opacity=".85"/>`,
      ).join("") +
      Array.from(
        { length: 16 },
        (a, e) =>
          `<circle class="ar-snow" style="animation-delay:-${(0.53 * e) % 6}s" cx="${(47 * e) % 400}" cy="-4" r="${1 + (e % 3) * 0.6}" fill="#fff"/>`,
      ).join(""),
    sky: () =>
      '<defs><linearGradient id="arY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a8ad8"/><stop offset="1" stop-color="#c8e8ff"/></linearGradient></defs><rect width="400" height="220" fill="url(#arY)"/>' +
      [
        [60, 60, 1.4],
        [300, 40, 1.8],
        [200, 100, 1],
      ]
        .map(([a, e, t], r) => scCloud(a, e, t, 40 + 14 * r))
        .join("") +
      '<path d="M0 176 Q100 160 200 172 Q300 160 400 176 L400 220 L0 220 Z" fill="#fff" opacity=".9"/><path d="M40 176 h320 l-10 12 h-300 Z" fill="#e8dcc0" stroke="#a89870" stroke-width="2"/>' +
      [70, 150, 250, 330]
        .map((a) => `<rect x="${a - 6}" y="110" width="12" height="66" fill="#f4ecd8" stroke="#a89870" stroke-width="1.5"/>`)
        .join("") +
      '<path d="M56 110 h288 l-20 -16 h-248 Z" fill="#e8dcc0" stroke="#a89870" stroke-width="2"/>',
    abyss: () =>
      `<defs><radialGradient id="arA" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#3a1a5a"/><stop offset=".6" stop-color="#120a20"/><stop offset="1" stop-color="#040208"/></radialGradient></defs><rect width="400" height="220" fill="url(#arA)"/>${scStars(40)}<g class="ar-rift" style="transform-origin:200px 80px"><ellipse cx="200" cy="80" rx="70" ry="24" fill="none" stroke="#8a4aff" stroke-width="3" opacity=".5"/><ellipse cx="200" cy="80" rx="46" ry="14" fill="none" stroke="#ff6ad8" stroke-width="2" opacity=".5"/></g><path d="M40 180 L360 180 L330 196 L70 196 Z" fill="#1e1430" stroke="#6a4aa8" stroke-width="2"/><path d="M70 196 L330 196 L300 220 L100 220 Z" fill="#0e0a18"/>` +
      [
        [60, 120],
        [340, 110],
        [300, 160],
      ]
        .map(
          ([a, e], t) =>
            `<path class="sc-tw" style="animation-delay:-${t}s" d="M${a} ${e} l8 -10 l6 12 l-10 6 Z" fill="#4a3a6a" stroke="#8a6ad8" stroke-width="1"/>`,
        )
        .join(""),
    deep: () =>
      '<defs><linearGradient id="arD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2a3a"/><stop offset=".55" stop-color="#1a5a7a"/><stop offset="1" stop-color="#0a2030"/></linearGradient></defs><rect width="400" height="220" fill="url(#arD)"/><path d="M300 40 L306 180 M280 70 L340 64" stroke="#3a2a1a" stroke-width="5"/><path d="M286 72 L336 66 L330 110 Q312 100 292 112 Z" fill="#c8b890" opacity=".5"/><path d="M0 140 L400 140 L400 220 L0 220 Z" fill="#0a3a5a" opacity=".8"/>' +
      [0, 1, 2]
        .map(
          (a) =>
            `<path class="sc-wave" style="animation-delay:-${1.3 * a}s" d="M-40 ${142 + 16 * a} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#8ad8ff" stroke-width="1.6" fill="none" opacity="${0.5 - 0.12 * a}"/>`,
        )
        .join("") +
      Array.from(
        { length: 8 },
        (a, e) =>
          `<circle class="ar-bub" style="animation-delay:-${(0.7 * e) % 5}s" cx="${30 + 48 * e}" cy="210" r="${2 + (e % 3)}" fill="none" stroke="#aef0ff" stroke-width="1"/>`,
      ).join(""),
    hive: () =>
      '<rect width="400" height="220" fill="#3a2a10"/>' +
      Array.from(
        { length: 60 },
        (a, e) =>
          `<path d="M${(e % 10) * 44 + (Math.floor(e / 10) % 2) * 22} ${38 * Math.floor(e / 10) + 10} l12 -10 h16 l12 10 l-12 12 h-16 Z" fill="#5a4214" stroke="#2a1e08" stroke-width="2" opacity=".85"/>`,
      ).join("") +
      '<path d="M0 166 Q200 150 400 166 L400 220 L0 220 Z" fill="#4a3410"/>' +
      [
        [80, 40],
        [300, 30],
        [200, 20],
      ]
        .map(
          ([a, e], t) =>
            `<path class="ar-drip" style="animation-delay:-${1.1 * t}s" d="M${a} ${e} q3 8 0 12 q-3 -4 0 -12" fill="#e8b830"/>`,
        )
        .join(""),
    divine: () =>
      `<defs><linearGradient id="arG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#e8c878"/></linearGradient></defs><rect width="400" height="220" fill="url(#arG)"/><g class="ar-rays" style="transform-origin:200px 0px">${Array.from({ length: 9 }, (a, e) => `<path d="M200 -10 L${50 * e - 10} 230 L${50 * e + 10} 230 Z" fill="#fff" opacity=".18"/>`).join("")}</g>` +
      [40, 110, 290, 360]
        .map(
          (a) =>
            `<rect x="${a - 12}" y="40" width="24" height="132" fill="#fffaf0" stroke="#c8a858" stroke-width="2"/><path d="M${a - 6} 44 v124 M${a + 6} 44 v124" stroke="#e8d8b0" stroke-width="2"/><rect x="${a - 16}" y="32" width="32" height="10" fill="#f4e4b8" stroke="#c8a858" stroke-width="2"/>`,
        )
        .join("") +
      '<path d="M20 32 L200 0 L380 32 Z" fill="#f4e4b8" stroke="#c8a858" stroke-width="2"/><path d="M0 172 L400 172 L400 220 L0 220 Z" fill="#f0e0b0"/><path d="M0 186 h400 M0 202 h400" stroke="#d8c088" stroke-width="2"/>',
    wilds: () =>
      '<defs><linearGradient id="arW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0a0a"/><stop offset=".6" stop-color="#8a2a1a"/><stop offset="1" stop-color="#c86a3a"/></linearGradient></defs><rect width="400" height="220" fill="url(#arW)"/><circle cx="300" cy="70" r="26" fill="#ff8a4a" opacity=".55"/><path d="M0 150 Q100 130 200 146 Q300 130 400 150 L400 220 L0 220 Z" fill="#2a1a12"/><path d="M0 170 L400 170 L400 220 L0 220 Z" fill="#3a2418"/>' +
      [
        [40, 160],
        [90, 166],
        [330, 160],
        [370, 168],
      ]
        .map(([a, e]) => `<path d="M${a} ${e} v-24 M${a - 14} ${e - 18} h28" stroke="#1a0e08" stroke-width="3"/>`)
        .join("") +
      '<path d="M120 60 q6 -4 12 0 q6 -4 12 0 M250 40 q5 -3 10 0 q5 -3 10 0" stroke="#1a0a0a" stroke-width="2" fill="none"/><path d="M60 200 l14 -6 l10 6 M260 194 q8 -6 16 0" stroke="#d8ccb0" stroke-width="2.4" fill="none" opacity=".5"/>',
  },
  baArenaSVG = (a) =>
    `<svg class="ar-bg" viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice">${(BA_AR[baArena(a)] || BA_AR.colosseum)()}</svg>`;
arenaView = ((a) =>
  function () {
    let e = a.apply(this, arguments);
    const t = arenaMon();
    if (!t) return e;
    const r = `<div class="ba-stage ar-${baArena(t)}">${baArenaSVG(t)}<div class="ba-hero" id="ba-hero">${"function" == typeof heroSVG ? heroSVG() : ""}</div><div class="ba-boss" id="ba-boss">${baBossSVG(t)}</div><div class="ba-tele" id="ba-tele"></div><div class="ba-proj" id="ba-proj"></div><div id="msplat" class="a-spl"></div></div>`;
    return e.replace(/<div id="msplat" class="a-spl"><\/div><div class="a-ic"[^>]*>[\s\S]*?<\/div>/, r);
  })(arenaView);
const BAX = { i: 0, wind: null, mon: null };
let baNext = (a) => {
  const e = baPattern(a);
  return e[BAX.i % e.length];
};
const baEl = (a) => document.getElementById(a);
function baSetClass(a) {
  const e = baEl("ba-boss")?.querySelector(".bz");
  if (e) {
    e.classList.remove("w-melee", "w-ranged", "w-magic", "a-melee", "a-ranged", "a-magic", "w-big", "dead");
    for (const t of a) e.classList.add(t);
  }
}
function baTele(a) {
  const e = baEl("ba-tele");
  if (e) {
    if (!a) return ((e.className = "ba-tele"), void (e.innerHTML = ""));
    ((e.className = "ba-tele on t-" + a), (e.innerHTML = { melee: "⚔️", ranged: "🏹", magic: "🔮" }[a]));
  }
}
((monsterAttack = ((a) =>
  function () {
    const e = curMon();
    if (!arenaOn() || e?.id !== ARENA.id) return a.apply(this, arguments);
    BAX.mon !== e.id && ((BAX.mon = e.id), (BAX.i = 0));
    const t = baNext(e),
      r = e.atype;
    e.atype = t;
    try {
      return a.apply(this, arguments);
    } finally {
      if (((e.atype = r), BAX.i++, (BAX.wind = null), !OFF))
        try {
          (baSetClass(["a-" + t]), baTele(null));
          const a = baEl("ba-proj");
          (a && "melee" !== t && ((a.className = "ba-proj"), a.offsetWidth, (a.className = "ba-proj fly p-" + t)),
            setTimeout(() => {
              const a = baEl("ba-boss")?.querySelector(".bz");
              a?.classList.contains("a-" + t) && baSetClass([]);
            }, 520));
        } catch (a) {}
    }
  })(monsterAttack)),
  (playerAttack = ((a) =>
    function () {
      const e = a.apply(this, arguments);
      try {
        if (!OFF && arenaOn()) {
          const a = baEl("ba-hero");
          if (a) {
            const e = "hit-" + wclass();
            (a.classList.remove("hit-melee", "hit-ranged", "hit-magic"), a.offsetWidth, a.classList.add(e));
          }
        }
      } catch (a) {}
      return e;
    })(playerAttack)),
  (arenaPaint = ((a) =>
    function () {
      const e = a.apply(this, arguments);
      try {
        const a = arenaMon(),
          t = S.combat;
        if (!a || "boss" !== UI.view) return e;
        const r = baEl("ba-boss")?.querySelector(".bz");
        if (!r) return e;
        if ((BAX.mon !== a.id && ((BAX.mon = a.id), (BAX.i = 0)), "won" === ARENA.state || (t.fighting && t.mhp <= 0)))
          return (r.classList.contains("dead") || baSetClass(["dead"]), baTele(null), e);
        if (!t.fighting || "fight" !== ARENA.state) return (r.className.baseVal.match(/ (w|a)-/) && baSetClass([]), baTele(null), e);
        if (ARENA.warn && !ARENA.dodged) return (r.classList.contains("w-big") || baSetClass(["w-big"]), e);
        const l = Math.min(1.1, 0.45 * (a.spd || 3)),
          o = baNext(a);
        t.mT <= l && BAX.wind !== o + BAX.i
          ? ((BAX.wind = o + BAX.i), baSetClass(["w-" + o]), baTele(o))
          : t.mT > l && r.className.baseVal.match(/ w-/) && (baSetClass([]), baTele(null));
      } catch (a) {}
      return e;
    })(arenaPaint)));
{
  const a = document.createElement("style");
  ((a.textContent =
    "\n.a-warn[hidden]{display:none!important}\n.barena{position:relative}.barena .a-warn{position:absolute;left:10px;right:10px;top:150px;z-index:6;box-shadow:0 6px 24px rgba(0,0,0,.6)}\n.ba-stage{position:relative;height:250px;border-radius:14px;overflow:hidden;border:2px solid #000;box-shadow:inset 0 0 40px rgba(0,0,0,.6),0 4px 14px rgba(0,0,0,.5)}\n.ba-stage .ar-bg{position:absolute;inset:0;width:100%;height:100%}\n.ba-boss{position:absolute;right:2%;bottom:6px;width:58%;max-width:260px;aspect-ratio:1}\n.ba-boss .bz{width:100%;height:100%;overflow:visible}\n.ba-hero{position:absolute;left:4%;bottom:10px;width:28%;max-width:110px}\n.ba-hero svg{width:100%;height:auto;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}\n.ba-stage .a-spl{position:absolute;inset:0;pointer-events:none}\n.bz .bz-all{transform-origin:100px 190px;animation:bzBreath 3.4s ease-in-out infinite}\n.bz.fly .bz-float{animation:bzFloat 3s ease-in-out infinite}\n.bz .bz-h{animation:bzHead 4.2s ease-in-out infinite}\n.bz .bz-al{animation:bzSwayA 3.6s ease-in-out infinite}\n.bz .bz-ar{animation:bzSwayB 3.4s ease-in-out infinite;transition:transform .35s}\n.bz .bz-wings{transform-origin:104px 100px;animation:bzWing 2.6s ease-in-out infinite}\n.bz .bz-eye{animation:bzEye 2.2s ease-in-out infinite}\n.bz .bz-core{animation:bzEye 1.6s ease-in-out infinite}\n.bz .bz-orb{opacity:0;transition:opacity .25s,transform .25s}.bz .bz-orb circle{display:none}.bz.w-melee .o-melee,.bz.w-big .o-melee,.bz.w-ranged .o-ranged,.bz.w-magic .o-magic{display:inline}\n.bz .bz-tongue{animation:bzTongue 2.4s steps(2) infinite}\n.bz .bz-tail{transform-origin:170px 108px;animation:bzSwayB 2.4s ease-in-out infinite}\n@keyframes bzBreath{50%{transform:scale(1.012,1.028)}}\n@keyframes bzFloat{50%{transform:translateY(-7px)}}\n@keyframes bzHead{0%,100%{transform:rotate(0)}30%{transform:rotate(-3deg)}70%{transform:rotate(2deg)}}\n@keyframes bzSwayA{50%{transform:rotate(4deg)}}\n@keyframes bzSwayB{50%{transform:rotate(-5deg)}}\n@keyframes bzWing{50%{transform:scaleY(.9) translateY(4px)}}\n@keyframes bzEye{50%{opacity:.35}}\n@keyframes bzTongue{50%{opacity:0}}\n/* wind-ups: the telegraph */\n.bz.w-melee .bz-ar{animation:none;transform:rotate(38deg) translate(10px,-6px)}\n.bz.w-melee .bz-all{animation:none;transform:translateX(8px) rotate(3deg);transition:transform .4s}\n.bz.w-melee .bz-ar image{filter:drop-shadow(0 0 5px #ff3a2a) drop-shadow(0 0 10px #ff3a2a)}\n.bz.w-ranged .bz-all{animation:none;transform:translateY(6px) scale(1.02,.94);transition:transform .4s}\n.bz.w-ranged .bz-ar{animation:none;transform:rotate(16deg)}\n.bz.w-ranged .bz-orb{opacity:.9;transform:scale(.7)}\n.bz.w-magic .bz-ar,.bz.w-magic .bz-al{animation:none;transform:rotate(-22deg)}\n.bz.w-magic .bz-orb{opacity:1;animation:bzOrb .3s ease-in-out infinite alternate}\n.bz.w-magic .bz-all{animation:none;transform:translateY(-6px);transition:transform .4s}\n@keyframes bzOrb{from{transform:scale(1)}to{transform:scale(1.35)}}\n/* the blow */\n.bz.a-melee .bz-all{animation:bzLunge .45s ease-out}\n.bz.a-melee .bz-ar{animation:none;transform:rotate(-30deg)}\n.bz.a-ranged .bz-all,.bz.a-magic .bz-all{animation:bzRecoil .4s ease-out}\n@keyframes bzLunge{35%{transform:translateX(-46px) scale(1.06)}}\n@keyframes bzRecoil{30%{transform:translateX(8px)}}\n/* the big hit */\n.bz.w-big .bz-all{animation:bzRage .12s linear infinite alternate;filter:drop-shadow(0 0 10px #ff2a2a) drop-shadow(0 0 22px #ff2a6a)}\n.bz.w-big .bz-orb{opacity:1;transform:scale(1.6)}.bz.w-melee .bz-orb{opacity:.6}\n@keyframes bzRage{from{transform:scale(1.05) translateX(-2px)}to{transform:scale(1.08) translateX(2px)}}\n.bz.dead .bz-all{animation:none;transform:translateY(16px) rotate(6deg) scale(.96);opacity:.35;filter:grayscale(1);transition:all .8s}\n.ba-tele{position:absolute;right:40%;top:10px;font-size:22px;opacity:0;transform:scale(.6);transition:all .2s;pointer-events:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center}\n.ba-tele.on{opacity:1;transform:scale(1)}\n.ba-tele.t-melee{background:rgba(255,60,40,.35);box-shadow:0 0 14px #ff3a2a}.ba-tele.t-ranged{background:rgba(80,255,80,.3);box-shadow:0 0 14px #5aff5a}.ba-tele.t-magic{background:rgba(70,170,255,.35);box-shadow:0 0 14px #4ab0ff}\n.ba-proj{position:absolute;width:18px;height:18px;border-radius:50%;right:42%;bottom:120px;opacity:0;pointer-events:none}\n.ba-proj.fly{animation:baFly .42s ease-in forwards}\n.ba-proj.p-ranged{width:26px;height:4px;border-radius:2px;background:linear-gradient(90deg,#d8ffd0,#5aff5a);box-shadow:0 0 8px #5aff5a}\n.ba-proj.p-magic{background:radial-gradient(circle,#fff,#4ab0ff 45%,transparent 70%);box-shadow:0 0 16px #4ab0ff;width:26px;height:26px}\n@keyframes baFly{0%{opacity:1;transform:translateX(0)}100%{opacity:.9;transform:translateX(-170px) translateY(30px)}}\n.ba-hero.hit-melee{animation:heroLunge .4s ease-out}.ba-hero.hit-ranged,.ba-hero.hit-magic{animation:heroCast .35s ease-out}\n@keyframes heroLunge{35%{transform:translateX(40px)}}@keyframes heroCast{35%{transform:translateX(-5px) scale(1.04)}}\n.ar-banner{animation:arWave 4s ease-in-out infinite;transform-box:fill-box;transform-origin:top}\n@keyframes arWave{50%{transform:skewX(4deg)}}\n.ar-fog{animation:arFog 14s linear infinite}@keyframes arFog{to{transform:translateX(100px)}}\n.ar-lava{animation:arLava 3s ease-in-out infinite alternate}@keyframes arLava{to{opacity:.75}}\n.ar-ember{animation:arEmber 3s linear infinite}@keyframes arEmber{to{transform:translateY(-190px);opacity:0}}\n.ar-snow{animation:arSnow 6s linear infinite}@keyframes arSnow{to{transform:translate(-20px,230px)}}\n.ar-bub{animation:arBub 5s linear infinite}@keyframes arBub{to{transform:translateY(-120px);opacity:0}}\n.ar-rift{animation:arRift 9s linear infinite}@keyframes arRift{to{transform:rotate(360deg)}}\n.ar-rays{animation:arRays 7s ease-in-out infinite alternate}@keyframes arRays{to{opacity:.55}}\n.ar-drip{animation:arDrip 3.2s ease-in infinite}@keyframes arDrip{80%{transform:translateY(120px);opacity:1}100%{transform:translateY(130px);opacity:0}}\n@media (prefers-reduced-motion:reduce){.bz *,.ba-stage *{animation:none!important}}\n"),
    document.head.appendChild(a));
}
//# sourceURL=ext142zzp.js
