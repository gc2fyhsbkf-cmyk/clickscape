const GB_SHELF = [
  ["witch", "The Witch of Punish", 1],
  ["tower", "It Lurks in the Tower", 0, "A tower that was never there. Doors that lead somewhere new each climb."],
  ["hell", "Dead End in Hell", 0, "You lost the fight. You woke up somewhere hot. Now break out."],
  ["goats", "Wild Goats?", 0, "No monsters. Just goats, grudges and one bad hoe."],
  ["beast1", "The Beast that Plays in the Dark", 0, "Something stalks the streets when the moon is up."],
  ["beast2", "The Beast from the Dark: Boundless", 0, "You know who he is now. Finish it."],
  ["butcher", "The Butcher's Leviathan", 0, "People vanish. Something moves under the cobbles."],
  ["circus", "The Circus is in Town", 0, "Roll up, roll up. Go in loud, or go in quiet."],
  ["chalice", "The Golden Chalice", 0, "A treasure hunt, and you are not the only one hunting."],
  ["gravekeeper", "The Gravekeeper's Price", 0, "Death has a ledger, and it does not balance."],
];
function gbShelfHTML() {
  let g, r;
  try {
    ((g = gbS()), (r = g.run));
  } catch (e) {
    g = null;
  }
  return `<div class="gb-shelf">${GB_SHELF.map(([k, n, live, blurb]) => `<button class="gb-bk ${live ? "" : "soon"}" data-act="${live ? "gb-open" : "gbsoon"}" data-id="${k}" aria-label="${n}"><img src="art/gb/${k}.webp" alt="${n}" loading="lazy" onerror="this.remove()"><span class="gb-bkt">${n}</span><small>${live && g ? (r ? `In progress · ❤️ ${r.stam}/${r.stam0}` : `${Object.keys(g.codex.seen).length}/${GB_TOTAL} sections · ${Object.keys(g.codex.ends).length}/3 endings`) : "Coming soon"}</small></button>`).join("")}</div>`;
}
((VIEWS.combat = ((o) =>
  function () {
    let h = o.apply(this, arguments);
    try {
      UI.cbxEv &&
        (h = h.replace(
          /<button class="gb-card" data-act="gb-open">[\s\S]*?<\/button>(<p class="muted small">More adventures are on the way\.<\/p>)?/,
          gbShelfHTML(),
        ));
    } catch (e) {}
    return h;
  })(VIEWS.combat)),
  (gbLobbyHTML = ((o) =>
    function () {
      return o
        .apply(this, arguments)
        .replace(
          '<div class="gb-cover">',
          '<div class="gb-cover"><img class="gb-cvimg" src="art/gb/witch.webp" alt="" onerror="this.remove()">',
        );
    })(gbLobbyHTML)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest && e.target.closest('[data-act="gbsoon"]');
      if (!b) return;
      const s = GB_SHELF.find((x) => x[0] === b.dataset.id);
      s &&
        openModal(
          `<div class="item-modal"><img src="art/gb/${s[0]}.webp" alt="" style="width:100%;max-width:260px;border-radius:8px;display:block;margin:0 auto 8px" onerror="this.remove()"><h2>${s[1]}</h2><p>${s[3]}</p><p class="muted small">Coming in a future update.</p></div>`,
        );
    },
    !0,
  ),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      ".gb-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px;margin-bottom:8px}\n.gb-bk{display:flex;flex-direction:column;align-items:stretch;padding:0;border:0;background:none;color:#fff1d6;font:inherit;text-align:center;cursor:pointer;min-width:0}\n.gb-bk img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.5);border:1px solid #c9a46a}\n.gb-bk .gb-bkt{display:none}.gb-bk img:not([src]),.gb-bk:not(:has(img)) .gb-bkt{display:block}\n.gb-bk small{color:#e0c898;font-size:.68rem;margin-top:4px;line-height:1.2}\n.gb-bk.soon img{filter:grayscale(.75) brightness(.6)}.gb-bk.soon small{color:#9a8a70}\n.gb-cvimg{width:120px;border-radius:6px;display:block;margin:0 auto 6px;box-shadow:0 3px 10px rgba(0,0,0,.4)}"),
      document.head.appendChild(s));
  })());
//# sourceURL=shelf.js
