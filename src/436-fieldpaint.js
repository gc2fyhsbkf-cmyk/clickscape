"use strict";
// v15.11 (31 Dec): LAYERED painted skill rooms. One clean background plate; every object (tool cabinet per tier,
// feature per stage, worker frames) is painted INTO that plate by the edit model, then lifted out as a full-frame
// layer with its own shadow (colour-matched to the plate), and stacked back to front. Nothing is pasted over
// background art; zones are kept apart so no object sits on another. (Was v15.09: painted skill rooms.) The room feature is painted INTO the backdrop at each stage
// (bg, bg_f1..f3, made with the edit model so it sits in the room's perspective and light), the
// tool cabinet shows the tool tier (shed1..4, shed_t4..t17, each drawn, not recoloured), and the
// worker is a 2-frame overlay. Daniel: features must look like they belong in the room.
const FIELD_PAINT = {
  fletching: {
    dir: "art/f/fletch2/",
    feature: "bench",
    shed: "fletching",
    spots: [["fletch", 60, 74, "Fletcher's Bench"]],
  },
  crafting: {
    dir: "art/f/craft3/",
    feature: "flaxloft",
    shed: "crafting",
    spots: [["craft", 28, 72, "Workbench"]],
  },
  brewing: {
    dir: "art/f/brew3/",
    feature: "ledger",
    shed: "brewing",
    spots: [["herb", 27, 60, "Cauldron"]],
  },
};
function fpStage(id) {
  let fl = 0;
  try { fl = fhLvl(id) || 0; } catch (e) {}
  return fl >= 5 ? 3 : fl >= 3 ? 2 : fl >= 1 ? 1 : 0;
}
const FP_FULL = [0, 0, 100, 100];
for (const [sk, C] of Object.entries(FIELD_PAINT)) {
  const R = ROOMS[sk];
  if (!R) continue;
  Object.defineProperty(R, "bg", { configurable: true, get() { return C.dir + "plate.webp"; }, set() {} });
  delete R.bg2;
  delete R.worker;
  R.ar32 = 1;
  if (C.spots) R.spots = C.spots;
  R.layers = () => {
    const out = [];
    let sh = -1;
    try { sh = acShed(C.shed) ?? -1; } catch (e) {}
    if (sh >= 0) out.push({ f: [`${C.dir}cab_t${Math.min(17, sh)}.webp`], box: FP_FULL });
    const s = fpStage(C.feature);
    if (s) out.push({ f: [`${C.dir}feat${s}.webp`], box: FP_FULL });
    out.push({ f: [`${C.dir}wk1.webp`, `${C.dir}wk2.webp`], box: FP_FULL });
    return out;
  };
}
