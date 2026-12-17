"use strict";
const AR3_SPIRIT = {
    spirit_shield: "spirit",
    blessed_spirit_shield: "blessed",
    spectral_spirit_shield: "spectral",
    seraphic_spirit_shield: "seraphic",
    mirror_shield: "mirror",
    elidinis_ward: "ward",
    bastion_bulwark: "bulwark",
    warped_buckler: "twist",
    anti_dragon_shield: "dragon",
    dragonfire_shield: "dragon",
  },
  AR3_HELM = {
    helm_of_neitiznot: ["forged", 1],
    neitiznot_faceguard: ["fluted", 3],
    bosshunter_helmet: ["shadow", 6, "#ff3a3a"],
    serpentine_helm: ["ancient", 4],
    crown_of_ascension: ["regal", 8],
    warden_melee_helm: ["fluted", 3],
  },
  AR3_BODY = {
    warden_knight_top: ["fluted", 3],
    elite_warden_top: ["fluted", 3],
    gladiator_torso: ["ancient", 4],
    dragon_chainbody: ["demonic", 7, "#ff3a26"],
    dragon_chainbody_hivequeen: ["demonic", 7, "#ff3a26"],
  };
function ar3Emblem(e) {
  const t = e.S,
    r = e.emCol || t.acc,
    a = t.glow;
  switch (e.emblem) {
    case "dragon":
      return (
        `<path d="M135 138 Q132 124 142 117 L147 106 L151 115 Q161 114 165 123 L157 125 L161 131 L151 130 Q147 140 135 138 Z" fill="${r}" ${AR_K(1.4)}/><circle cx="152" cy="120" r="1.8" fill="#1a0a04"/><path d="M146 116 L140 108" stroke="${AR_O}" stroke-width="1.6"/>` +
        e.glow("M160 128 Q168 132 166 142", a || "#ff9a2a", 1.2)
      );
    case "bane":
      return `<path d="M137 113 Q146 126 139 143 M148 110 Q157 126 150 146 M159 113 Q167 126 161 143" stroke="${AR_O}" stroke-width="5.2" fill="none" stroke-linecap="round"/><path d="M137 113 Q146 126 139 143 M148 110 Q157 126 150 146 M159 113 Q167 126 161 143" stroke="${r}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    case "mirror":
      return `<circle cx="148" cy="128" r="12" fill="${e.g("mir", "#e8f0f8")}" ${AR_K(1.6)}/><path d="M141 122 Q146 117 152 118" stroke="#fff" stroke-width="2" fill="none" opacity=".9"/>`;
    case "ward":
      return e.glow("M148 114 L158 128 L148 142 L138 128 Z", a, 1.6) + '<path d="M148 120 L153 128 L148 136 L143 128 Z" fill="#e8ffff"/>';
    case "bulwark":
      return `<path d="M134 114 L162 114 M134 122 L162 122 M134 140 L162 140" stroke="${dshade(t.base, -0.5)}" stroke-width="3"/><rect x="140" y="127" width="16" height="5" rx="1.5" fill="#0a0a0a" ${AR_K(1)}/>`;
    case "twist":
      return `<path d="M148 128 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a8 8 0 1 1 16 0 a11 11 0 1 1 -22 0" stroke="${dshade(t.base, 0.45)}" stroke-width="2.2" fill="none"/>`;
    default: {
      const r = `<circle cx="148" cy="128" r="11" fill="${dshade(t.base, -0.35)}" ${AR_K(1.4)}/><circle cx="148" cy="128" r="8" fill="none" stroke="${dshade(t.base, 0.5)}" stroke-width="1.2"/>`;
      return "blessed" === e.emblem
        ? r +
            `<path d="M148 119 L150.6 125.4 L157 128 L150.6 130.6 L148 137 L145.4 130.6 L139 128 L145.4 125.4 Z" fill="#ffd84a" ${AR_K(0.9)}/>`
        : "spectral" === e.emblem
          ? r +
            `<path d="M140 128 Q148 121 156 128 Q148 135 140 128 Z" fill="#1a0e2a" ${AR_K(0.9)}/><circle cx="148" cy="128" r="3" fill="${a}"/>` +
            e.glow("M147 128 L149 128", a, 2)
          : "seraphic" === e.emblem
            ? e.glow("M148 115 L148 141 M135 128 L161 128 M139 119 L157 137 M157 119 L139 137", a, 1.4) +
              `<circle cx="148" cy="128" r="5" fill="#fffbe0" ${AR_K(1)}/>`
            : r +
              `<circle cx="148" cy="128" r="2.6" fill="${dshade(t.base, 0.6)}"/><circle cx="148" cy="122" r="1.4" fill="${dshade(t.base, 0.6)}"/><circle cx="148" cy="134" r="1.4" fill="${dshade(t.base, 0.6)}"/>`;
    }
  }
}
(["claws", "blowpipe", "scythe"].forEach((e) => AR_W2.add(e)),
  (arInfo = ((e) =>
    function (t) {
      const r = e(t);
      if (r || !t?.id) return r;
      const i = qBase(t.id),
        l = t.quality || 0,
        a = l ? QUAL[l].c : null,
        d = t.slot,
        own = (e, r, i, l) => ({ m: e, v: r, own: 1, ...arPalette(t.tint, t.trim), ...(i ? { glow: i } : {}), ...(l || {}) }),
        mk = (e, t, r = {}) => ({ fam: "own", st: e, piece: t, q: l, tr: a, gold: 4 === l, ...r });
      if ("shield" === d) {
        const e = i.match(/^([a-z]+)_(dfward|dbward)$/);
        if (e) {
          return mk(AR_ST[e[1]] || own("forged", 2), "kiteshield", { emblem: "dfward" === e[2] ? "dragon" : "bane", emCol: t.trim });
        }
        if (AR3_SPIRIT[i]) {
          const e = AR3_SPIRIT[i];
          return mk(
            "dragonfire_shield" === i
              ? AR_ST.dragon
              : own(
                  "seraphic" === e || "ward" === e ? "ethereal" : "forged",
                  "seraphic" === e ? 10 : 2,
                  "seraphic" === e ? "#fff2a8" : "ward" === e ? "#7af8ff" : "spectral" === e ? "#b48aff" : null,
                ),
            "kiteshield",
            { emblem: e, emCol: t.trim || "#ff7a1a" },
          );
        }
        if ("avernic_defender" === i) return mk(own("demonic", 7, "#ff3a26"), "defender");
      }
      if ("head" === d && AR3_HELM[i]) {
        const [e, t, r] = AR3_HELM[i];
        return mk(own(e, t, r, "crown_of_ascension" === i ? { gem: "#e83a3a" } : null), "full_helm");
      }
      if ("body" === d && AR3_BODY[i]) {
        const [e, t, r] = AR3_BODY[i];
        return mk(own(e, t, r), "platebody");
      }
      if ("hands" === d && /bracelet|momentum/.test(i)) return mk(own("regal", 8, /tormented/.test(i) ? "#ff8a2a" : null), "gauntlets");
      if ("weapon" === d) {
        if ("voidborn_dagger" === i) return mk(own("shadow", 6, "#8a6aff"), "dagger");
        if ("claws" === t.kind) return mk(own("demonic", 7, "#ff3a26"), "claws");
        if ("blowpipe" === t.kind) return mk(own("ancient", 4, "#8aff5a"), "blowpipe");
        if (/^scythe/.test(t.kind || "")) return mk(own("ethereal", 9, "#c83a3a"), "scythe");
      }
      return null;
    })(arInfo)),
  (arShieldFront = ((e) =>
    function (t) {
      if (!t.emblem || "kiteshield" !== t.piece) return e(t);
      const r = t.S,
        i = [
          `<path d="${AR_KITE}" fill="${t.metal}" ${AR_K(2.4)}/>`,
          `<path d="${AR_KITE_IN}" fill="none" stroke="${t.tr || r.lite}" stroke-width="${t.tr ? 2.4 : 1.6}"/>`,
        ];
      return (
        r.glow && r.v >= 8 && i.push(t.glow(AR_KITE_IN, r.glow, 0.8)),
        i.push(ar3Emblem(t)),
        t.gold && i.push(arFil(148, 146, 0.55, "#ffcc33")),
        i.join("")
      );
    })(arShieldFront)),
  (arWeapon = ((e) =>
    function (t) {
      const r = t.piece,
        i = t.S;
      if (!["claws", "blowpipe", "scythe"].includes(r)) return e(t);
      const l = t.g("w3", i.base),
        a = t.tr || i.acc,
        d = "#2a1a14";
      if ("claws" === r) {
        const blade = (e) => `<path d="M${e - 3} -6 Q${e - 8} -26 ${e + 4} -48 Q${e + 2} -28 ${e + 3} -6 Z" fill="${l}" ${AR_K(1.4)}/>`;
        return (
          `<rect x="-12" y="-8" width="24" height="9" rx="3" fill="${dshade(i.base, -0.35)}" ${AR_K(1.4)}/>${blade(-8)}${blade(0)}${blade(8)}<rect x="-3" y="0" width="6" height="12" rx="2" fill="${d}" ${AR_K(1.2)}/>` +
          (i.glow ? t.glow("M-6 -20 Q-6 -34 2 -44", i.glow, 0.8) : "")
        );
      }
      return "blowpipe" === r
        ? `<rect x="-3.4" y="-58" width="6.8" height="66" rx="3" fill="${l}" ${AR_K(1.5)}/><path d="M-3.4 -40 L3.4 -36 M-3.4 -28 L3.4 -24 M-3.4 -16 L3.4 -12" stroke="${dshade(i.base, -0.45)}" stroke-width="1.2"/><path d="M-6 -50 L-12 -44 L-5 -44 Z M6 -50 L12 -44 L5 -44 Z" fill="#f2ecd8" ${AR_K(1)}/><rect x="-4.6" y="4" width="9.2" height="8" rx="2" fill="${d}" ${AR_K(1.2)}/><circle cx="0" cy="-60" r="3" fill="${i.glow || a}" ${AR_K(1)}/>`
        : `<rect x="-2.4" y="-58" width="4.8" height="70" rx="2" fill="${dshade(i.base, -0.45)}" ${AR_K(1.3)}/><path d="M-2 -10 L2 -8 M-2 -4 L2 -2" stroke="${a}" stroke-width="1.2"/><path d="M0 -58 Q-34 -66 -46 -38 Q-30 -54 0 -50 Z" fill="${l}" ${AR_K(1.6)}/><path d="M-4 -56 Q-28 -60 -40 -42" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>` +
            (i.glow ? t.glow("M-6 -53 Q-28 -58 -42 -40", i.glow, 1) : "") +
            `<circle cx="0" cy="-56" r="3.6" fill="${a}" ${AR_K(1)}/>`;
    })(arWeapon)));
try {
  for (const e in _iconCache) delete _iconCache[e];
  ((UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext130.js
