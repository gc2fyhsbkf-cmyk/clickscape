"use strict";
const FOUNDER_CUTOFF = 1 / 0,
  SVGd = (e) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 120" preserveAspectRatio="none">${e}</svg>`,
  lfs = (e, t, n, a = 1) => `<ellipse cx="${e}" cy="${t}" rx="${7 * a}" ry="${3.2 * a}" transform="rotate(${n} ${e} ${t})" fill="#fff"/>`,
  laurel = (e) => {
    const n = ['<path d="M4 118 C 12 96, 30 70, 70 52" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'];
    [
      [8, 112],
      [14, 96],
      [24, 82],
      [36, 70],
      [50, 60],
      [66, 54],
    ].forEach(([e, t], a) => {
      n.push(lfs(e - 5, t - 3, -40 - 6 * a, 0.9), lfs(e + 4, t + 4, 20 - 6 * a, 0.9));
    });
    const a = n.join("");
    return e ? `<g transform="translate(400 120) scale(-1 -1)">${a}</g>` : a;
  };
DECO.laurels = SVGd(
  laurel(!1) +
    laurel(!0) +
    '<path d="M200 2 L208 10 L200 22 L192 10 Z" fill="#fff"/><path d="M180 6 L220 6" stroke="#fff" stroke-width="1.6"/><circle cx="200" cy="11" r="2.6" fill="#000"/><path d="M150 118 L250 118" stroke="#fff" stroke-width="1.4"/>',
);
const web = (e) => {
  const a = `<path d="${[0, 18, 36, 54, 72, 90]
    .map((e) => {
      const t = (e * Math.PI) / 180;
      return `M0 0 L${(70 * Math.cos(t)).toFixed(1)} ${(70 * Math.sin(t)).toFixed(1)}`;
    })
    .join(" ")} ${[18, 34, 52]
    .map(
      (e) =>
        `M${e} 0 ` +
        [18, 36, 54, 72, 90]
          .map((t) => {
            const n = (t * Math.PI) / 180,
              a = ((t - 9) * Math.PI) / 180;
            return `Q${(Math.cos(a) * e * 0.82).toFixed(1)} ${(Math.sin(a) * e * 0.82).toFixed(1)} ${(Math.cos(n) * e).toFixed(1)} ${(Math.sin(n) * e).toFixed(1)}`;
          })
          .join(" "),
    )
    .join(" ")}" fill="none" stroke="#fff" stroke-width="1.6"/>`;
  return e ? `<g transform="translate(400 0) scale(-1 1)">${a}</g>` : a;
};
((DECO.cobwebs = SVGd(
  web(!1) +
    web(!0) +
    '<path d="M330 0 L330 46" stroke="#fff" stroke-width="1"/><ellipse cx="330" cy="52" rx="5" ry="6" fill="#fff"/><path d="M325 50 l-6 -4 M325 54 l-6 2 M335 50 l6 -4 M335 54 l6 2" stroke="#fff" stroke-width="1.2"/><path d="M120 100 q8 -10 16 -2 q4 -6 8 0 q4 -6 8 0 q8 -8 16 2 q-10 0 -16 6 q-4 -4 -8 0 q-4 -4 -8 0 q-6 -6 -16 -6 z" fill="#fff"/>',
)),
  (SKINFX.founders = {
    deco: "laurels",
    c: "#f0cc60",
    anim: "shimmer",
    tap: { n: 12, shape: "star", cols: ["#ffe27a", "#f0cc60", "#ffffff"] },
  }),
  (SKINFX.haunted = { deco: "cobwebs", c: "#e8dcff", anim: "sway", tap: { n: 7, shape: "bat", cols: ["#1a0a24", "#ff8a1a", "#2a1238"] } }));
const SKIN_LABELS = { founders: "Founder's", haunted: "Haunted" };
try {
  Object.assign(EV_SKINS, SKIN_LABELS);
} catch (e) {}
function founderCheck() {
  S?.lifetime &&
    ((S.lifetime.firstSeen ||= S.stats?.started || now()),
    S.lifetime.firstSeen < 1 / 0 && !ownsSkin("founders") && grantSkin("founders", "thank you for playing before launch"));
}
load = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      (founderCheck(), applySkin());
    } catch (e) {}
    return t;
  })(load);
try {
  founderCheck();
} catch (e) {}
(item("ev_haunted_skin", "Haunted station skin", 1, {
  cat: "misc",
  emoji: "🕸️",
  open: !0,
  untradeable: !0,
  desc: "Open to unlock the Haunted station skin forever (cobwebs, a hanging spider and bats). Wear it from the Wardrobe.",
}),
  (SOURCES.ev_haunted_skin ||= []).push("Halloween shop: 250 pumpkins", "Trick-or-treat bags (1 in 40) during Halloween"));
try {
  const e = SEASONS.find((e) => "halloween" === e.id);
  e && !e.shop.some((e) => "ev_haunted_skin" === e[0]) && e.shop.unshift(["ev_haunted_skin", 250]);
} catch (e) {}
((openItem = ((e) =>
  function (t, n = 1) {
    if ("ev_haunted_skin" === t) {
      if (have(t) <= 0) return;
      return (
        remove(t, 1),
        grantSkin("haunted", "Halloween") ||
          (add("pumpkin", 250), toast("🕸️ You already own the Haunted skin: here are your 250 pumpkins back.", "warn", 4e3)),
        void (UI.force = !0)
      );
    }
    if ("trick_bag" === t) {
      const a = Math.min(n, have(t)),
        r = e.apply(this, arguments);
      for (let e = 0; e < a; e++) !ownsSkin("haunted") && rnd() < 1 / 40 && grantSkin("haunted", "from a Trick-or-treat bag");
      return r;
    }
    return e.apply(this, arguments);
  })(openItem)),
  (SKIN_SRC = ((e) =>
    function () {
      const t = e();
      return (
        t.unshift([
          "🏅 Founder's",
          [{ k: "founders", n: "Founder's", own: ownsSkin("founders"), how: "For everyone who played before launch" }],
        ]),
        t.push([
          "🎃 Seasonal",
          [{ k: "haunted", n: "Haunted", own: ownsSkin("haunted"), how: "Halloween: shop (250 🎃) or Trick-or-treat bags (1 in 40)" }],
        ]),
        t
      );
    })(SKIN_SRC)));
const css120 = document.createElement("style");
((css120.textContent =
  "\n.skinchip-founders{--msc:#f0cc60}.skinchip-haunted{--msc:#ff8a1a}\nbody.skin-founders .stage{--s1:#e8c060;--s2:#0f1e3c;--s3:rgba(30,60,130,.42);--sg:rgba(240,204,96,.6);--sgw:16px}\nbody.skin-founders .stage-bg::after{background:radial-gradient(ellipse 95% 130% at 70% 20%,rgba(40,80,170,.55),transparent 75%),radial-gradient(ellipse 60% 80% at 20% 100%,rgba(240,204,96,.2),transparent 70%)}\nbody.skin-founders .stage::before{content:'';position:absolute;inset:3px;z-index:2;pointer-events:none;border-radius:inherit;border:1px solid rgba(240,204,96,.45);box-shadow:inset 0 0 0 3px rgba(15,30,60,.6)}\nbody.skin-haunted .stage{--s1:#ff8a1a;--s2:#2a1238;--s3:rgba(110,40,150,.42);--sg:rgba(255,138,26,.55);--sgw:16px}\nbody.skin-haunted .stage-bg::after{background:radial-gradient(ellipse 90% 120% at 75% 15%,rgba(120,40,170,.55),transparent 70%),radial-gradient(ellipse 50% 70% at 15% 100%,rgba(255,138,26,.28),transparent 70%)}\nbody.skin-haunted .stage-bg::before{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;background-image:radial-gradient(1.6px 1.6px at 18px 24px,#ffb060,transparent),radial-gradient(1.2px 1.2px at 64px 70px,#c890ff,transparent),radial-gradient(1.8px 1.8px at 90px 30px,#ff8a1a,transparent);background-size:110px 96px;opacity:.8}\n.tapfx.tf-bat i{position:absolute;width:14px;height:7px;background:var(--c);clip-path:polygon(0 30%,20% 0,35% 40%,50% 20%,65% 40%,80% 0,100% 30%,75% 100%,50% 70%,25% 100%);animation:tfFly .8s ease-out forwards}\n@keyframes tfFly{from{transform:translate(-50%,-50%) rotate(var(--a)) translateX(0) scale(.6);opacity:1}to{transform:translate(-50%,-50%) rotate(var(--a)) translateX(var(--d)) translateY(-14px) scale(1.1);opacity:0}}\n"),
  document.head.appendChild(css120));
try {
  (applySkin(), (UI.force = !0), render());
} catch (e) {}
//# sourceURL=ext120.js
