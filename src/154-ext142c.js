"use strict";
let COS_HERE = !1;
((cosmeticPanel = ((e) =>
  function () {
    return COS_HERE ? e.apply(this, arguments) : "";
  })(cosmeticPanel)),
  (VIEWS.wardrobe = ((e) =>
    function () {
      let t = e();
      COS_HERE = !0;
      let o = "";
      try {
        o = cosmeticPanel();
      } finally {
        COS_HERE = !1;
      }
      return (
        (o = o
          .replace(/<button class="btn small fr" data-act="hub" data-id="wardrobe">[^<]*<\/button>/, "")
          .replace("🎨 Cosmetic shop", "🛒 Cosmetic shop")),
        (t = t.replace(/in your house's shop/g, "in the shop below")),
        t + ("function" == typeof rebrand ? rebrand(o) : o)
      );
    })(VIEWS.wardrobe)),
  (VIEWS.upgrades = ((e) =>
    function () {
      return e().replace(/Estate &amp; cosmetic shop|Estate & cosmetic shop/g, "Your house & Estate");
    })(VIEWS.upgrades)),
  (viewSig = ((e) =>
    function () {
      return "wardrobe" === UI.view ? e() + "|c" + Math.floor(Math.log10(1 + (S.coins || 0))) : e();
    })(viewSig)));
{
  const e = document.createElement("style");
  ((e.textContent = ".hs-h{margin:14px 4px 6px;font-size:1rem}"), document.head.appendChild(e));
}
//# sourceURL=ext142c.js
