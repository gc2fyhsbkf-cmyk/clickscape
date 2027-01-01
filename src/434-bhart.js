"use strict";
// v15.08 (31 Dec): Boss Hunter ability + ultimate icons are painted art (art/ui/bh_*.webp), not glyphs.
// Strike and Split change name by style, so they have one icon per style.
const BHART_PER_STYLE = new Set(["strike", "split"]);
const bhArtImg = (f) => `<img class="bh-aimg" src="${artURL(`art/ui/${f}.webp`)}" alt="" draggable="false">`;
try {
  for (const k in BH_ABIL) {
    const A = BH_ABIL[k], glyph = A.ic;
    Object.defineProperty(A, "ic", {
      configurable: true,
      get() {
        let st = "melee";
        try { st = bhStyle(); } catch (e) {}
        return bhArtImg(BHART_PER_STYLE.has(k) ? `bh_${k}_${st}` : `bh_${k}`);
      },
      set() {},
    });
    A.glyph = glyph;
  }
  for (const st in BH_ULTS) {
    const U = BH_ULTS[st];
    U.glyph = U.ic;
    U.ic = bhArtImg(`bh_ult_${st}`);
  }
} catch (e) { console.warn("bhart", e); }
(function () {
  const s = document.createElement("style");
  s.textContent = `.bh-aimg{width:100%;height:100%;max-width:44px;max-height:44px;object-fit:contain;display:block;margin:auto;pointer-events:none}
.bh-abi:has(.bh-aimg){width:36px;height:36px;background:none}.bh-abi .bh-aimg{width:36px!important;height:36px!important;max-width:none;max-height:none}.bhf-b span .bh-aimg{width:34px;height:34px}.bhf-ult span .bh-aimg{width:40px;height:40px}`;
  document.head.appendChild(s);
})();
// Phase art: the boss picture changes at phase 2 and 3 (same character, drawn over the base art).
try {
  BH_BOSSES.warden.phaseArt = [null, BH_BOSSES.warden.art, "art/m/bh_warden_p2.webp", "art/m/bh_warden_p3.webp"];
  bhPhase = ((o) => function (F, p) {
    const r = o.apply(this, arguments);
    try {
      const bo = BH_BOSSES[F.boss || "warden"] || BH_BOSSES.warden, src = bo.phaseArt && bo.phaseArt[p];
      const img = document.querySelector(".bhf-art");
      if (src && img) { img.src = artURL(src); img.classList.remove("bh-phfx"); void img.offsetWidth; img.classList.add("bh-phfx"); }
    } catch (e) {}
    return r;
  })(bhPhase);
  const s2 = document.createElement("style");
  s2.textContent = `@keyframes bhPhFx{0%{filter:brightness(2.2) saturate(1.4);transform:scale(1.06)}100%{filter:none;transform:none}}.bh-phfx{animation:bhPhFx .7s ease-out}`;
  document.head.appendChild(s2);
} catch (e) { console.warn("bhphase", e); }
try { BH_BOSSES.warden.bg = "art/bk/bh_warden.webp"; } catch (e) {}
