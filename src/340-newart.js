{
  const ic = (n) => `<img class="nx-ic" src="${artURL(`art/i/${n}.webp`)}" alt="">`,
    W = {
      p_s: "sp_loose",
      p_m: "sp_purse",
      p_l: "sp_strongbox",
      p_x: "sp_hoard",
      res: "sp_crate",
      gen: "sp_basket",
      xp: "sp_xpscroll",
      bless: "sp_bless",
      trink: "sp_trinket",
      rpot: "sp_rpot",
      kit: "sp_kit",
      pelt: "sp_pelts",
      dud: "sp_rock",
      nada: "sp_nothing",
      surge: "sp_bright",
      mega: "sp_mega",
    };
  for (const x of GW_TABLE)
    W[x[0]]
      ? (x[1] = ic(W[x[0]]))
      : "horn" === x[0]
        ? (x[1] = itemIcon("cv_horn"))
        : "card" === x[0]
          ? (x[1] = itemIcon("xp_lamp"))
          : /^box/.test(x[0]) && (x[1] = itemIcon("box" === x[0] ? "casket_easy" : "casket_hard"));
  for (const x of GW_MEGA) "m_pouch" === x[0] && (x[1] = ic("sp_hoard"));
  for (const id of ["gb_ration", "gb_ration2", "gb_ration3", "gb_bedroll2", "gb_rope", "gb_brooch_1", "gb_brooch_2", "gb_brooch_3"])
    ITEM_ART[id] = { v: 1 };
  ITEM_ART.gb_portion = { v: 1, as: "gb_ration" };
  try {
    for (const k in _iconCache) delete _iconCache[k];
  } catch (e) {}
  ((CBX_SEC.monsters[0] = ic("tab_monsters")), (CBX_SEC.setup[0] = ic("tab_loadout")), (CBX_SEC.events[0] = ic("tab_adventures")));
}
const PDF_MELEE = { dusksteel: 1, dragon: 1, primal: 1 },
  PDF_CASTER = { bronze: 1, iron: 1, gold: 1, steel: 1, bluesteel: 1 };
function pdFull() {
  const pose = "function" == typeof pdPose ? pdPose() : "melee",
    id = ("function" == typeof pdLook ? pdLook("body") : null) || S?.equip?.body;
  if (!id) return null;
  if ("caster" === pose) {
    const m = /^rm_([a-z]+)_m_robe$/.exec(id)?.[1];
    return m && PDF_CASTER[m] ? ["caster", m] : null;
  }
  if ("archer" === pose) return null;
  const m = /^([a-z]+)_(platebody|chainbody)$/.exec(id)?.[1];
  return m && PDF_MELEE[m] ? ["melee", m] : null;
}
((pdSVG = ((o) =>
  function (cls = "") {
    let F = null;
    try {
      F = pdFull();
    } catch (e) {}
    if (!F) return o.apply(this, arguments);
    const [pose, m] = F,
      u = pdURL(`full/${pose}_${m}`);
    if ("melee" === pose)
      return `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg"><image href="${u}" width="${PD_W}" height="${PD_H}" onerror="artRetry(this)"/></svg>`;
    const sx = PD_W / 760,
      sy = PD_H / 1358,
      Y = -3 * sy,
      W = 1024 * sx,
      H = 1536 * sy;
    return `<svg class="pd-hero ${cls}" viewBox="0 0 ${PD_W} ${PD_H}" xmlns="http://www.w3.org/2000/svg"><image href="${u}" x="${(-134 * sx).toFixed(2)}" y="${Y.toFixed(2)}" width="${W.toFixed(2)}" height="${H.toFixed(2)}" onerror="artRetry(this)"/></svg>`;
  })(pdSVG)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".nx-ic{width:1.6em;height:1.6em;object-fit:contain;vertical-align:middle}\n.sp-t>span .nx-ic,.sp-t>span .ico{width:52px;height:52px}"),
      document.head.appendChild(s));
  })());
//# sourceURL=newart.js
