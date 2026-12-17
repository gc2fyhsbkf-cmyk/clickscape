for (const [a, b] of [
  ["herblore", "brewing"],
  ["firemaking", "dark magic"],
  ["fletching", "woodworking"],
  ["slayer", "boss hunter"],
  ["runecrafting", "spellcraft"],
  ["hitpoints", "health"],
])
  SKN_RULES.push([new RegExp(`(?<=[\\s(])${a}(?=[\\s).,;:!?]|$)`, "g"), b]);
SKN_RULES.push(
  [/(?<!\w)Slayer task(s?)(?!\w)/g, "Boss Hunter task$1"],
  [/(?<!\w)Slayer(?!\w)/g, "Boss Hunter"],
  [/(?<!\w)Firemaking(?!\w)/g, "Dark Magic"],
  [/(?<!\w)Big Bones(?!\w)/g, "Large Bones"],
  [/(?<!\w)Big bones(?!\w)/g, "Large bones"],
  [/(?<!\w)big bones(?!\w)/g, "large bones"],
  [/(?<!\w)rune altar(?!\w)/g, "Spellcraft altar"],
  [/Gems, runes (&amp;|&) crafting/g, "Gems $1 crafting"],
  [/(?<!\w)Grand Exchange(?!\w)/g, "Trading Post"],
  [/(?<!\w)Trading<br>Post(?!\w)/g, "Trading<br>Post"],
  [/(?<!\w)GE flips(?!\w)/g, "Trading Post flips"],
  [/(?<!\w)Hill Giant(?!\w)/g, "Highland Giant"],
  [/(?<!\w)Moss Giant(?!\w)/g, "Mossback Giant"],
  [/(?<!\w)Lesser Demon(?!\w)/g, "Lesser Fiend"],
  [/(?<!\w)Greater Demon(?!\w)/g, "Greater Fiend"],
  [/(?<!\w)Black Demon(?!\w)/g, "Black Fiend"],
  [/(?<!\w)Overload(?!\w)/g, "Overdrive"],
  [/(?<!\w)Dexterous Prayer Scroll(?!\w)/g, "Dexterous Rite Scroll"],
  [/(?<!\w)Arcane Prayer Scroll(?!\w)/g, "Arcane Rite Scroll"],
  [/(?<!\w)Zenyte(?!\w)/g, "Starfire"],
  [/(?<!\w)zenyte(?!\w)/g, "starfire"],
);
for (const [a, b] of [
  ["Air", "Air"],
  ["Water", "Water"],
  ["Earth", "Earth"],
  ["Fire", "Fire"],
  ["Mind", "Thought"],
  ["Body", "Flesh"],
  ["Cosmic", "Star"],
  ["Chaos", "Havoc"],
  ["Astral", "Ether"],
  ["Nature", "Verdant"],
  ["Law", "Order"],
  ["Death", "Doom"],
  ["Blood", "Crimson"],
  ["Soul", "Spirit"],
  ["Wrath", "Fury"],
  ["Rift", "Rift"],
])
  SKN_RULES.push(
    [new RegExp(`(?<!\\w)${a} Runes(?!\\w)`, "g"), `${b} Glyphs`],
    [new RegExp(`(?<!\\w)${a} Rune(?!\\w)`, "g"), `${b} Glyph`],
    [new RegExp(`(?<!\\w)${a.toLowerCase()} runes(?!\\w)`, "g"), `${b.toLowerCase()} glyphs`],
  );
SKN_RULES.push([/(?<!\w)runes(?!\w)/g, "glyphs"], [/(?<!\w)Runes(?!\w)/g, "Glyphs"]);
try {
  for (const it of Object.values(ITEMS)) {
    if (it && "string" == typeof it.name) {
      const n = sknText(it.name);
      n !== it.name && (it.name = n);
    }
    if (it && "string" == typeof it.desc) {
      const d = sknText(it.desc);
      d !== it.desc && (it.desc = d);
    }
  }
} catch (e) {}
try {
  for (const m of Object.values(MONSTERS))
    if (m && "string" == typeof m.name) {
      const n = sknText(m.name);
      n !== m.name && (m.name = n);
    }
} catch (e) {}
try {
  const SKN = (sk) => {
    try {
      return sknText(SKILLS[sk]?.name || sk);
    } catch (e) {
      return sk;
    }
  };
  for (const a of ACHIEVEMENTS) {
    const m = /^lvl(50|99|120)_(\w+)$/.exec(a.id || "");
    if (!m || !SKILLS[m[2]]) continue;
    const n = SKN(m[2]);
    a.name = "50" === m[1] ? `${n} adept` : "99" === m[1] ? `${n} master` : `True ${n.toLowerCase()} master`;
  }
  const fix = {
    titan: ["Titan's might", null],
    purple: ["Raid treasure", null],
    tbow: ["Warped fate", `Own a ${ITEMS.warped_bow?.name || "Warped Bow"}`],
    void_set: ["Warden of the Portal", "Wear a full Warden set"],
    lvl120_bosshunter: [null, null],
  };
  for (const a of ACHIEVEMENTS) {
    const f = fix[a.id];
    f && (f[0] && (a.name = f[0]), f[1] && (a.desc = f[1]));
  }
} catch (e) {}
SKN_RULES.push(
  [/(?<=level \d+ )Bounty(?!\w)/g, "Boss Hunter"],
  [/(?<!\w)Bounty task(s?)(?!\w)/g, "Boss Hunter task$1"],
  [/(?<!\w)the Bounty(?![\w ])/g, "the Boss Hunter"],
  [/(?<!\w)The's Amulet(?!\w)/g, "Maelstrom Amulet"],
  [/(?<!\w)Demonic Trapping Crossbow(?!\w)/g, "Demonslayer Crossbow"],
  [/(?<!\w)Dragon Hunter Crossbow(?!\w)/g, "Demonslayer Crossbow"],
  [/(?<!\w)Demonic Hunter (Crossbow|Lance)(?!\w)/g, "Demonslayer $1"],
);
try {
  for (const id of ["maelstrom_amulet", "dragon_hunter_crossbow", "dragon_hunter_lance"])
    ITEMS[id] && (ITEMS[id].name = sknText(ITEMS[id].name));
} catch (e) {}
try {
  for (const c of CLOG) {
    const keep = c.items.filter((i) => !(ITEMS[i]?.retired || /_dagger$/.test(i)));
    keep.length !== c.items.length && ((c.items.length = 0), c.items.push(...keep));
  }
  (CLOG_ITEMS.clear(), CLOG.flatMap((e) => e.items).forEach((e) => CLOG_ITEMS.add(e)));
} catch (e) {}
//# sourceURL=rsclean.js
