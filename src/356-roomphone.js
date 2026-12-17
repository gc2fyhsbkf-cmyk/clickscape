((() => {
  const s = document.createElement("style");
  ((s.textContent =
    "\n@media (max-width: 640px) {\n  .field-scroll:has(.sfield.room:not(.painted)){overflow:hidden}\n  .sfield.room:not(.painted){min-width:0!important;width:100%!important;height:auto!important;aspect-ratio:2/1!important}\n  .sfield.room .fn-lab{padding:1px 6px!important;transform:scale(.8);transform-origin:top center;max-width:none}\n  .sfield.room .fn-lab small{font-size:.6rem!important}\n  .sfield.room .rm-spot > :first-child:not(.fn-lab){transform:scale(.85)}\n}"),
    document.head.appendChild(s));
})(),
  (cpFit = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        if (innerWidth <= 640) {
          const sf = document.querySelector(".fview .sfield.room:not(.painted)");
          sf && sf.style.removeProperty("height");
        }
      } catch (e) {}
      return r;
    })(cpFit)));
//# sourceURL=roomphone.js
