{
  const TC = () => {
    const c = ACTIONS.h_swift;
    c && ((c.name = "Stray cattle"), (c.out = { cowhide: 1 }), (c.icon = "cowhide"));
    const h = ACTIONS.h_heron;
    h && h.out?.feather && (h.out = { feather: 5 });
  };
  (TC(),
    setTimeout(TC, 0),
    setTimeout(TC, 150),
    (recalc = ((o) =>
      function () {
        const r = o.apply(this, arguments);
        try {
          TC();
        } catch (e) {}
        return r;
      })(recalc)));
}
(() => {
  const s = document.createElement("style");
  ((s.textContent =
    ".wkb{flex:0 0 auto!important}.fam-wrap{flex:0 0 auto!important;width:auto!important;min-width:0!important}.fam-wrap>.fam-ib{flex:none!important;width:auto!important}.fam-ib .emo-i{width:1.1em!important;height:1.1em!important}"),
    document.head.appendChild(s));
})();
//# sourceURL=trapcow.js
