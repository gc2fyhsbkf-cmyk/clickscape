"use strict";
!(function () {
  const e = document.getElementById("view");
  if (e) {
    window.scrollTo = function (o, t) {
      const n = "object" == typeof o && o ? o.top : t;
      null != n && (e.scrollTop = n);
    };
    try {
      (Object.defineProperty(window, "scrollY", { configurable: !0, get: () => e.scrollTop }),
        Object.defineProperty(window, "pageYOffset", { configurable: !0, get: () => e.scrollTop }));
    } catch (e) {}
    e.addEventListener("scroll", () => window.dispatchEvent(new Event("scroll")), { passive: !0 });
  }
})();
//# sourceURL=ext28.js
