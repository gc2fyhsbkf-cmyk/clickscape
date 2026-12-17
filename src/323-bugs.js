fhBuild = ((o) =>
  function (id) {
    const k = fhLvl(id),
      r = o.apply(this, arguments);
    try {
      if (fhLvl(id) > k) {
        const xp = 250 * (k + 1) * (k + 1);
        (gainXP("construction", xp), toast(`🔨 +${fmt(xp)} Carpentry XP`, "pet", 2200));
      }
    } catch (e) {}
    return r;
  })(fhBuild);
for (const it of Object.values(ITEMS))
  if (it?.outfit) {
    ((it.retired = !0), (it.hidden = !0));
    try {
      delete SOURCES[it.id];
    } catch (e) {}
  }
add = ((o) =>
  function (id, n = 1) {
    const it = ITEMS[id];
    if (!(it?.outfit && n > 0) || window.__outfitOK) return o.apply(this, arguments);
    try {
      gainCoins(Math.max(1, it.value || 50) * n);
    } catch (e) {}
  })(add);
try {
  for (const P of CP_PK) "XP bonus" === P[1] && (P[1] = "XP bonus");
} catch (e) {}
try {
  for (const st of ["mine", "forest"]) {
    const A = PA_ART[st];
    A.frames = [A.frames[2], A.frames[1], A.frames[2]];
  }
} catch (e) {}
//# sourceURL=bugs.js
