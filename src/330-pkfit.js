(() => {
  const s = document.createElement("style");
  ((s.textContent =
    "\n.fview .fbar .pf-perks.pk-grid{gap:4px}\n.fview .pk{padding:3px 7px;justify-content:flex-start}\n.fview .pk i{white-space:normal!important;overflow:hidden!important;font-size:.58rem;line-height:1.1;max-height:2.2em}\n.fview .pk b{font-size:.8rem}\n.fview .pk:not(.nx):not(:has(> i)){grid-column:span 2;justify-content:center}\n.fview .pk:not(.nx):not(:has(> i)) b{font-size:.74rem}\n.fview .pk.nx b{font-size:.7rem}"),
    document.head.appendChild(s));
})();
try {
  const L = STATION_ACTIONS.anvil;
  for (const gid of GT_GOLD) {
    const A = ACTIONS[`a_${gid}`];
    if (!A || L.includes(A)) continue;
    const fe =
        AC_TIERS &&
        Object.values(AC_TIERS)
          .flat()
          .find((t) => t && ITEMS[gid] && t !== ITEMS[gid] && t.slot === ITEMS[gid].slot && /^iron_|_1$/.test(t.id)),
      at = L.findIndex((a) => a && fe && a.out?.[fe.id]);
    at >= 0 ? L.splice(at + 1, 0, A) : L.push(A);
  }
} catch (e) {
  console.warn("gold tools list", e);
}
//# sourceURL=pkfit.js
