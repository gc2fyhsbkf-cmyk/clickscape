"use strict";
function weaponFx(t) {
  if (!t) return { k: "plain", c: "#ffffff" };
  const e = t.id || "",
    r = t.quality || 0;
  return /dragon|infernal|volcanic|fire|magma|wyrm|dragonbane/.test(e)
    ? { k: "fire", c: "#ff6a1a" }
    : /third_age|celestial|divine|godforged|primordial|starmetal|voidsteel|eternal|exalted|ascended|twisted|scythe|tumeken|zaryte/.test(
          e,
        ) || (t.value || 0) >= 2e7
      ? { k: "arcane", c: t.tint || "#c080ff" }
      : r >= 3
        ? { k: "arcane", c: QUAL[r].c }
        : /voidborn|whip|void/.test(e)
          ? { k: "arcane", c: "#8a3ad8" }
          : { k: "plain", c: "#ffffff" };
}
let HERO_LOOK = null;
function heroSVG() {
  const L = (t) => {
      const e = HERO_LOOK ? HERO_LOOK(t) : lookOf(t);
      return e ? ITEMS[e] : null;
    },
    t = L("head"),
    e = L("body"),
    r = L("legs"),
    s = L("feet"),
    o = L("hands"),
    i = L("cape"),
    n = L("weapon"),
    l = L("shield"),
    a = "#e6b58c",
    h = "#120d08",
    c = e?.tint || "#9a8a62",
    f = r?.tint || "#5a4632",
    p = s?.tint || "#3a2614",
    u = o?.tint || a,
    metal = (t) => t && ["platebody", "platelegs", "full_helm", "kiteshield", "chainbody", "dfs", "defender"].includes(t.kind),
    g = (t, e, r) =>
      `<linearGradient id="h${t}" x1="0" x2="1"><stop offset="0" stop-color="${dshade(e, r ? -0.45 : -0.3)}"/><stop offset=".45" stop-color="${dshade(e, r ? 0.35 : 0.12)}"/><stop offset="1" stop-color="${dshade(e, r ? -0.4 : -0.3)}"/></linearGradient>`,
    k = [
      g("b", c, metal(e)),
      g("l", f, metal(r)),
      g("c", i?.tint || "#8a2a2a"),
      g("hh", t?.tint || "#777", metal(t)),
      g("s", l?.tint || "#888", metal(l)),
    ].join(""),
    $ = [],
    limb = (t, e, r) =>
      `<path d="${t}" stroke="${h}" stroke-width="${e + 3}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${t}" stroke="${r}" stroke-width="${e}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  ($.push('<ellipse cx="58" cy="134" rx="30" ry="5" fill="#000" opacity=".35"/>'),
    i &&
      $.push(
        `<path d="M50 52 Q34 80 26 124 Q40 128 52 122 Q50 90 58 56 Z" fill="url(#hc)" stroke="${h}" stroke-width="1.8" stroke-linejoin="round"/>`,
      ));
  const w = "robe" === e?.kind || "ghostrobe" === e?.kind;
  $.push(limb("M56 58 L64 76 L72 84", 9, w || metal(e) ? "url(#hb)" : a));
  const m = "url(#hl)";
  ("robeskirt" === r?.kind || w
    ? $.push(`<path d="M46 92 L68 92 L76 128 L40 128 Z" fill="${w && !r ? "url(#hb)" : m}" stroke="${h}" stroke-width="1.8"/>`)
    : ($.push(limb("M54 94 L48 112 L44 128", 11, m), limb("M60 94 L66 112 L70 128", 11, m)),
      "platelegs" === r?.kind &&
        $.push(
          `<circle cx="48" cy="112" r="4" fill="${dshade(f, 0.25)}" stroke="${h}"/><circle cx="66" cy="112" r="4" fill="${dshade(f, 0.25)}" stroke="${h}"/>`,
        )),
    $.push(
      `<path d="M37 126 L50 126 L51 133 L36 133 Z" fill="${p}" stroke="${h}" stroke-width="1.5"/><path d="M64 126 L77 126 L80 133 L64 133 Z" fill="${p}" stroke="${h}" stroke-width="1.5"/>`,
    ),
    $.push(`<path d="M47 52 Q58 48 68 54 L67 96 Q57 99 46 95 Z" fill="url(#hb)" stroke="${h}" stroke-width="2" stroke-linejoin="round"/>`),
    "platebody" === e?.kind &&
      $.push(
        `<path d="M50 72 Q58 76 66 72 M49 84 L67 84" stroke="${dshade(c, -0.5)}" stroke-width="1.3" fill="none"/><ellipse cx="58" cy="56" rx="11" ry="7" fill="${dshade(c, 0.2)}" stroke="${h}" stroke-width="1.6"/>`,
      ),
    "chainbody" === e?.kind &&
      $.push(
        `<path d="M49 60 L66 60 M49 66 L66 66 M49 72 L66 72 M49 78 L66 78 M49 84 L66 84" stroke="${dshade(c, -0.45)}" stroke-width="1" stroke-dasharray="1.5 1.5"/>`,
      ),
    "dhidebody" === e?.kind && $.push(`<path d="M50 54 L66 92" stroke="${dshade(c, -0.55)}" stroke-width="3"/>`),
    e || $.push(`<path d="M46 86 L67 86 L67 91 L46 91 Z" fill="#4a3018" stroke="${h}"/>`),
    e?.trim && $.push(`<path d="M47 52 Q58 48 68 54 L67 96 Q57 99 46 95 Z" fill="none" stroke="${e.trim}" stroke-width="1.6"/>`),
    $.push(
      `<rect x="54" y="42" width="9" height="9" fill="${dshade(a, -0.15)}"/><circle cx="59" cy="34" r="12" fill="${a}" stroke="${h}" stroke-width="1.8"/><circle cx="65" cy="33" r="1.6" fill="${h}"/><path d="M70 36 L72 38 L70 39" stroke="${h}" stroke-width="1.2" fill="none"/>`,
    ));
  const b = t?.kind,
    y = (t?.name || "").toLowerCase();
  if (
    (t
      ? "full_helm" === b
        ? $.push(
            `<path d="M46 36 Q45 19 59 19 Q73 19 72 36 L72 44 L46 44 Z" fill="url(#hhh)" stroke="${h}" stroke-width="1.9"/><path d="M62 31 L73 31 L73 35 L62 35 Z" fill="#0c0805"/>${(t.value || 0) > 2e5 || t.trim ? `<path d="M56 19 Q48 6 36 10 Q46 12 52 21 Z" fill="${t.trim || "#c02020"}" stroke="${h}" stroke-width="1.2"/>` : ""}`,
          )
        : "coif" === b || /hood|cowl/.test(y)
          ? $.push(
              `<path d="M45 46 Q42 18 60 18 Q74 18 72 30 L66 30 Q64 24 58 25 Q50 27 52 46 Z" fill="url(#hhh)" stroke="${h}" stroke-width="1.7"/>`,
            )
          : t.matk > 0 || /wizard|mystic|witch|hat/.test(y)
            ? $.push(
                `<path d="M42 28 Q58 32 76 27 Q70 24 66 24 Q60 6 48 -2 Q52 12 50 24 Q44 25 42 28 Z" fill="url(#hhh)" stroke="${h}" stroke-width="1.7"/>`,
              )
            : /crown|tiara/.test(y)
              ? $.push(`<path d="M48 24 L50 14 L55 21 L59 11 L63 21 L68 14 L70 24 Z" fill="#e0b030" stroke="${h}" stroke-width="1.4"/>`)
              : $.push(`<path d="M46 30 Q47 18 59 18 Q71 18 72 28 L76 30 L46 31 Z" fill="url(#hhh)" stroke="${h}" stroke-width="1.6"/>`)
      : $.push(`<path d="M47 33 Q47 20 59 21 Q70 21 70 29 Q62 26 56 30 Q52 36 50 40 Z" fill="#5a3a1e" stroke="${h}" stroke-width="1.4"/>`),
    l)
  ) {
    const t = l.tint || "#888";
    "defender" === l.kind
      ? $.push(`<path d="M70 86 L73 70 L76 86 Z" fill="${t}" stroke="${h}" stroke-width="1.3"/>`)
      : "orb" === l.kind || "lantern" === l.kind
        ? $.push(
            `<circle cx="74" cy="84" r="6" fill="${t}" stroke="${h}" stroke-width="1.5"/><circle cx="74" cy="84" r="10" fill="${t}" opacity=".25"/>`,
          )
        : $.push(
            `<path d="M66 66 Q74 63 82 66 Q83 84 74 96 Q65 84 66 66 Z" fill="url(#hs)" stroke="${h}" stroke-width="1.9"/>${"dfs" === l.kind ? `<path d="M70 74 Q74 70 78 74 L76 79 Q74 81 72 79 Z" fill="#e8501a" stroke="${h}" stroke-width=".9"/>` : `<path d="M74 69 L74 90 M68 76 L80 76" stroke="${l.trim || dshade(t, -0.5)}" stroke-width="2"/>`}`,
          );
  }
  const M = wclass(),
    x = n?.kind || "";
  let v;
  v =
    "ranged" === M
      ? `${limb("M58 58 L72 66 L84 66", 9, w || metal(e) ? "url(#hb)" : a)}<circle cx="85" cy="66" r="4.5" fill="${u}" stroke="${h}" stroke-width="1.5"/><g transform="translate(86 66) ${"crossbow" === x ? "rotate(10)" : "scale(-1 1)"}">${n ? weaponSVG(n, "hw", []).replace(/url\(#hww\)/g, n.tint || "#b8b8c0") : ""}</g>`
      : "magic" === M
        ? `${limb("M58 58 L70 70 L80 62", 9, w || metal(e) ? "url(#hb)" : a)}<g transform="translate(80 62) rotate(8)">${n ? weaponSVG(n, "hw", []).replace(/url\(#hww\)/g, n.tint || "#b8b8c0") : ""}</g><circle cx="80" cy="62" r="4.5" fill="${u}" stroke="${h}" stroke-width="1.5"/>`
        : `${limb("M58 58 L66 74 L78 78", 9, w || metal(e) ? "url(#hb)" : a)}<g transform="translate(78 78) rotate(55)">${n ? weaponSVG(n, "hw", []).replace(/url\(#hww\)/g, "url(#hwg)") : ""}</g><circle cx="78" cy="78" r="4.5" fill="${u}" stroke="${h}" stroke-width="1.5"/>`;
  const Q = n?.tint || "#b8b8c0",
    S = `<linearGradient id="hwg" x1="0" x2="1"><stop offset="0" stop-color="${dshade(Q, -0.4)}"/><stop offset=".45" stop-color="${dshade(Q, 0.45)}"/><stop offset="1" stop-color="${dshade(Q, -0.35)}"/></linearGradient>`;
  return (
    $.push(`<g class="h-arm ${M}" style="transform-origin:58px 58px">${v}</g>`),
    `<svg class="hero-svg" viewBox="20 -6 100 146"><defs>${k}${S}</defs>${$.join("")}</svg>`
  );
}
function petHTML() {
  const t = "function" == typeof follower ? follower() : null,
    e = t && PETS[t.id];
  if (!e) return "";
  return `<div class="b-pet ${"combat" === e.st || /damage|combat|hit/i.test(e.desc || "") ? "fighter" : ""}" title="${e.name}">${e.icon}</div>`;
}
((viewCombat = ((t) =>
  function () {
    return t().replace(
      /<div class="mon" style="([^"]*)">([\s\S]*?)<\/div><div class="splats" id="msplat"><\/div>/,
      (t) => `<div class="b-scene"><div class="b-hero" id="bhero">${heroSVG()}${petHTML()}</div><div class="b-mon">${t}</div></div>`,
    );
  })(viewCombat)),
  (VIEWS.combat = ((t) =>
    function () {
      return rebrand(t());
    })(viewCombat)),
  (viewSig = ((t) =>
    function () {
      return "combat" === UI.view ? t() + "|eq" + JSON.stringify(S.equip) + (S.follow?.id || "") : t();
    })(viewSig)));
let lastAnim = 0,
  petCount = 0,
  FXC = "#fff";
const restart = (t, e) => {
  t && (t.classList.remove(e), t.offsetWidth, t.classList.add(e));
};
function fxSpawn(t, e, r, s, o, i, n = 500) {
  const l = $("#mstage");
  if (!l) return;
  const a = document.createElement("div");
  ((a.className = "b-fx " + t),
    (a.innerHTML = e || ""),
    (a.style.left = r + "px"),
    (a.style.top = s + "px"),
    a.style.setProperty("--fxc", FXC),
    a.style.setProperty("--dx", o + "px"),
    a.style.setProperty("--dy", i + "px"),
    l.appendChild(a),
    setTimeout(() => a.remove(), n));
}
function attackAnim(t) {
  if ("combat" !== UI.view || document.hidden) return;
  const e = performance.now();
  if (e - lastAnim < 140) return;
  lastAnim = e;
  const r = $("#mstage"),
    s = $("#bhero"),
    o = $("#mstage .mon");
  if (!r || !s || !o) return;
  const i = r.getBoundingClientRect(),
    n = s.getBoundingClientRect(),
    l = o.getBoundingClientRect(),
    a = n.left - i.left + 0.78 * n.width,
    d = n.top - i.top + 0.45 * n.height,
    h = l.left - i.left + l.width / 2,
    c = l.top - i.top + l.height / 2,
    f = wclass(),
    u = weaponFx(ITEMS[S.equip.weapon]);
  ((FXC = u.c),
    restart(s.querySelector(".h-arm"), "atk"),
    restart(s, "lunge"),
    "ranged" === f
      ? fxSpawn(`arrow ${u.k}`, "", a, d, h - a, c - d, 420)
      : "magic" === f && fxSpawn(`spell ${u.k}`, "", a, d - 10, h - a, c - d + 10, 480));
  setTimeout(
    () => {
      if (
        t > 0 &&
        (restart(o, "hit"),
        "melee" === f
          ? fxSpawn(
              `slash ${u.k}`,
              '<svg viewBox="0 0 100 100"><path d="M15 80 Q50 10 88 22" style="stroke:var(--fxc)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M15 80 Q50 10 88 22" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/></svg>',
              h - 40,
              c - 40,
              0,
              0,
              380,
            )
          : fxSpawn(`burst ${u.k}`, "", h - 20, c - 20, 0, 0, 380),
        "fire" === u.k)
      )
        for (let t = 0; t < 5; t++)
          fxSpawn(
            "ember",
            "",
            h - 6 + 50 * (Math.random() - 0.5),
            c + 40 * (Math.random() - 0.5),
            30 * (Math.random() - 0.5),
            -30 - 30 * Math.random(),
            650,
          );
      const e = s.querySelector(".b-pet.fighter");
      e &&
        ++petCount % 3 == 0 &&
        (restart(e, "pounce"), setTimeout(() => fxSpawn("claw", "<span>💥</span>", h - 12, c - 4, 0, 0, 400), 220));
    },
    "melee" === f ? 90 : 330,
  );
}
function hurtAnim(t) {
  if ("combat" !== UI.view) return;
  const e = $("#bhero");
  e && restart(e, t > 0 ? "hurt" : "dodge");
}
function boot50() {
  (boot49(), (UI.force = !0), render());
}
splat = ((t) =>
  function (e, r) {
    t(e, r);
    try {
      "m" === e ? attackAnim(r) : hurtAnim(r);
    } catch (t) {}
  })(splat);
//# sourceURL=ext50.js
