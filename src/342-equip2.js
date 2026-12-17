for (const id of Object.keys(ITEMS))
  /^rm_[a-z]+_armguard(_w\d)?$/.test(id) && (ITEMS[id].name = ITEMS[id].name.replace(/Arm ?guard/i, "Quiver"));
const EQ_OFF = { melee: ["bronze_kiteshield", "Shield"], ranged: ["rm_bronze_armguard", "Quiver"], magic: ["rm_bronze_tome", "Spellbook"] },
  eqSk = (k) => SKILLS[k]?.icon || "",
  EQ_STAT = [
    ["atk", "attack", "Accuracy"],
    ["str", "strength", "Melee damage"],
    ["ratk", "ranged", "Accuracy"],
    ["rstr", "ranged", "Power"],
    ["matk", "magic", "Accuracy"],
    ["mdmg", "magic", "Spell power"],
    ["def", "defence", "Defence"],
    ["prayer", "prayer", "Prayer"],
  ],
  eqStats = (it) =>
    EQ_STAT.filter(([k]) => it?.[k] >= 0.05)
      .map(([k, e, n]) => `<span title="${n}">${eqSk(e)} ${fmt(Math.round(10 * it[k]))}</span>`)
      .join(""),
  eqPips = (k) => `<span class="eqp">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= k ? "on wk" + i : ""}"></i>`).join("")}</span>`;
function eqCard(kind, id, style, live) {
  const it = id && ITEMS[id],
    k = it ? (SETS[id]?.k ?? WORKS[id]?.k ?? 0) : 0,
    lab =
      "body" === kind
        ? [{ melee: "bronze_platebody", ranged: "rm_bronze_r_body", magic: "rm_bronze_m_robe" }[style], "Armour"]
        : "weapon" === kind
          ? [{ melee: "bronze_scimitar", ranged: "rm_bronze_rbow", magic: "rm_bronze_mstaff" }[style], "Weapon"]
          : EQ_OFF[style],
    sk = "melee" === style && "offx" !== kind ? "smithing" : "crafting",
    workable = it && (SETS[id] || WORKS[id] || ACTIONS[`work_${id}_w1`]) && k < 5;
  if (!it) {
    const hint =
      "body" === kind
        ? "Make the 5 pieces, then bind them " + ("melee" === style ? "at the anvil" : "at the crafting table")
        : "Nothing equipped";
    return `<div class="eqc empty"><span class="eqc-ic ghost">${itemIcon(lab[0])}</span><span class="eqc-m"><small>${lab[1]}</small><b>Empty</b><em>${hint}</em></span>${"body" === kind ? `<button class="btn small ghost" data-act="skill" data-id="${"melee" === style ? "smithing" : "crafting"}">Go</button>` : ""}</div>`;
  }
  return `<div class="eqc"><button class="eqc-ic" ${live ? `data-act="item-eq" data-slot="${kind}"` : ""}>${itemIcon(id)}</button><span class="eqc-m"><small>${lab[1]}</small><b>${esc(it.name)}</b>${eqPips(k)}<span class="eqc-s">${eqStats(it) || '<span class="muted">no combat stats</span>'}</span></span>${workable ? `<button class="eqc-w" data-act="skill" data-id="${sk}" title="Work it to +${k + 1}">${itemIcon("gt_hammer_1")}<small>+${k + 1}</small></button>` : ""}</div>`;
}
((gearPreviewHTML = ((o) =>
  function (belt, n) {
    const rest = o.apply(this, arguments),
      tail = rest.slice(rest.indexOf('<div class="gp-acc">')),
      act = kitActive(),
      view = KIT_STYLES.some((t) => t[0] === UI.gpView) ? UI.gpView : act,
      live = view === act,
      set = live ? S.equip : kitOf(view);
    let doll = "";
    {
      const keep = S.equip,
        e2 = { ...keep };
      if (!live) for (const s of KIT_SLOTS) e2[s] = set[s] || null;
      S.equip = e2;
      try {
        doll = dollSVG();
      } catch (e) {
      } finally {
        S.equip = keep;
      }
    }
    const tabs = `<div class="eqt">${KIT_STYLES.map(([k, e, nm]) => `<button class="eqt-b ${k === view ? "on" : ""}" data-act="gp-view" data-id="${k}"><span>${itemIcon({ melee: "bronze_scimitar", ranged: "rm_bronze_rbow", magic: "rm_bronze_mstaff" }[k])}</span><b>${nm}</b>${k === act ? "<i>wearing</i>" : ""}</button>`).join("")}</div>`,
      sum = (() => {
        const t = {};
        for (const s of ["body", "weapon", "shield"]) {
          const it = ITEMS[set[s]];
          if (it) for (const [k] of EQ_STAT) it[k] > 0 && (t[k] = (t[k] || 0) + it[k]);
        }
        return eqStats(t);
      })();
    return (
      tabs +
      `<div class="eqh ${live ? "live" : ""}"><div class="eqh-doll">${doll}</div><div class="eqh-side">\n    ${eqCard("body", set.body, view, live)}${eqCard("weapon", set.weapon, view, live)}${eqCard("shield", set.shield, view, live)}\n    <div class="eqh-sum">${sum || '<span class="muted">No gear on</span>'}</div>\n    ${live ? '<button class="btn small ghost" data-nav="character">Character & loadouts ›</button>' : `<button class="btn small" data-act="kit-sw" data-id="${view}">Switch to ${KIT_STYLES.find((t) => t[0] === view)[2]}</button>`}</div></div>` +
      tail
    );
  })(gearPreviewHTML)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n.eqt{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}\n.eqt-b{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 4px;border-radius:12px;border:1px solid rgba(255,216,106,.25);background:rgba(255,255,255,.03);color:var(--text);font:inherit;cursor:pointer}\n.eqt-b.on{background:linear-gradient(rgba(255,216,106,.22),rgba(255,216,106,.06));border-color:#ffd86a;box-shadow:0 0 10px rgba(255,216,106,.25)}\n.eqt-b span{width:24px;height:24px;display:inline-flex}.eqt-b span .ico{width:100%;height:100%}.eqc-ic.ghost{opacity:.35;filter:grayscale(1)}.eqc-w .ico{width:20px;height:20px}.eqc-s .gi{width:14px;height:14px;vertical-align:-2px}.eqt-b b{font-size:.85rem}.eqt-b i{position:absolute;top:-7px;right:6px;font-style:normal;font-size:.58rem;font-weight:800;background:#3fbf4f;color:#06240a;padding:1px 6px;border-radius:8px}\n.eqh{display:grid;grid-template-columns:40% 1fr;gap:8px;padding:10px;border-radius:16px;background:radial-gradient(ellipse at 25% 40%,rgba(255,216,106,.12),transparent 65%),linear-gradient(160deg,#232a3c,#161b27);border:1px solid rgba(255,216,106,.25);margin-bottom:10px}\n.eqh.live{border-color:rgba(255,216,106,.5)}\n.eqh-doll{display:flex;align-items:flex-end;justify-content:center;min-height:300px}.eqh-doll svg{width:100%;height:auto;max-height:340px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.5))}\n.eqh-side{display:flex;flex-direction:column;gap:6px;min-width:0}\n.eqt{margin-top:8px}.eqc{position:relative;display:flex;align-items:center;gap:8px;padding:6px;border-radius:12px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.08);min-width:0}\n.eqc.empty{opacity:.75;border-style:dashed}\n.eqc-ic{flex:none;width:48px;height:48px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;padding:2px;cursor:pointer}\n.eqc-ic .ico,.eqc-ic .wkb,.eqc-ic svg{width:100%!important;height:100%!important}.eqc-ic .emo{font-size:1.4rem;opacity:.6}\n.eqc-m{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}\n.eqc-m small{font-size:.6rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}\n.eqc-m b{font-size:.78rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;padding-right:30px}.eqc-m em{font-style:normal;font-size:.66rem;color:var(--muted)}\n.eqc-s{display:flex;flex-wrap:wrap;gap:2px 7px;font-size:.68rem;margin-top:2px}\n.eqc>.btn{flex:none;padding:4px 7px;font-size:.7rem}.eqc-w{position:absolute;top:4px;right:4px;width:30px;height:34px;border-radius:8px;border:1px solid rgba(255,216,106,.5);background:rgba(255,216,106,.12);color:#ffd86a;font:inherit;font-size:.85rem;line-height:1;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}.eqc-w small{font-size:.55rem;font-weight:800}\n.eqp{display:flex;gap:3px;margin-top:2px}.eqp i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.12)}\n.eqp i.wk1{background:#3fbf4f}.eqp i.wk2{background:#3f8fef}.eqp i.wk3{background:#a65ff0}.eqp i.wk4{background:#e0403a}.eqp i.wk5{background:#ff9a1f}\n.eqh-sum{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 10px;padding:6px;border-radius:10px;background:rgba(255,216,106,.07);font-size:.78rem;font-weight:700}\n.eqh-side>.btn{align-self:stretch}\n@media (max-width:380px){.eqh{grid-template-columns:40% 1fr}.eqc-ic{width:40px;height:40px}}"),
      document.head.appendChild(s));
  })());
//# sourceURL=equip2.js
