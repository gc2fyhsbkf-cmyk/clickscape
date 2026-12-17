"use strict";
const PETPAINT = {
    rock_golem: "mining",
    salamander: "smithing",
    heron: "fishing",
    kitchen_rat: "cooking",
    snail: "farming",
    beaver: "woodcutting",
    phoenix_eggling: "fletching",
    tangle: "crafting",
    herbling: "alchemy",
    golem: "anvil",
    spirit_dove: "prayer",
    rocky: "thieving",
    rift_guardian: "runecraft",
    beaver2: "construction",
    baby_chin: "hunter",
  },
  PET_NAMES = {
    rock_golem: "Nugget the Goblin",
    salamander: "Cinder the Fire Sprite",
    herbling: "Phial the Ghost",
    heron: "Finn the Shark",
    kitchen_rat: "Chef Toque",
    snail: "Strawby the Scarecrow",
    beaver: "Old Stumpy",
    phoenix_eggling: "Splinter",
    tangle: "Gearbit the Tinker",
    golem: "Anvilhead",
    spirit_dove: "Spirit Dove",
    rocky: "Rocky the Raccoon",
    rift_guardian: "Rift Guardian",
    beaver2: "Woody the Beaver",
    baby_chin: "Scout the Beagle",
  };
for (const [k, n] of Object.entries(PET_NAMES)) PETS[k] && (PETS[k].name = n);
for (const [k, a] of Object.entries(PETPAINT))
  PETS[k] && (PETS[k].icon = `<img class="pet-art" src="${artURL(`art/pet/${a}.webp`)}" alt="" onerror="artRetry(this)">`);
petSVG = ((orig) =>
  function (k) {
    const a = PETPAINT[k];
    return a
      ? `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><image href="${artURL(`art/pet/${a}.webp`)}" x="0" y="0" width="64" height="64" onerror="artRetry(this)"/></svg>`
      : orig.apply(this, arguments);
  })(petSVG);
{
  const st = document.createElement("style");
  ((st.textContent = ".pet-art{width:1.7em;height:1.7em;object-fit:contain;vertical-align:middle;display:inline-block}"),
    document.head.appendChild(st));
}
try {
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=petart.js
