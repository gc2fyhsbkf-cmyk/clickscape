const dbAdd = () => {
  for (const t of MONSTERS) {
    if (!t?.drops) continue;
    const dem = hsIsDemon(t),
      drg = hsIsDragon(t) || /dragon|wyrm|drake|vorkath/.test(t.id);
    if (!dem && !drg) continue;
    const has = (id) => t.drops.some((d) => d[0] === id);
    if ((has("demonic_skull") || t.drops.push(["demonic_skull", t.boss ? 0.1 : 0.02, 1, 1]), dem && !has("demonic_bones"))) {
      const n = t.boss ? 5 : 1;
      t.drops.push(["demonic_bones", 1, n, n]);
    }
    t._mtDrops = t.drops;
  }
};
mtRemap = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      dbAdd();
    } catch (e) {}
    return r;
  })(mtRemap);
try {
  dbAdd();
} catch (e) {
  console.warn("demonbones", e);
}
//# sourceURL=demonbones.js
