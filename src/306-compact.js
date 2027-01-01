const CP_ON = () => innerWidth <= 640 && innerHeight > innerWidth;
((VIEWS.skill = ((o) =>
  function () {
    let h = String(o.apply(this, arguments));
    try {
      if (
        ((h = h
          .replace(/ to 99 with this crew</g, " to 99<")
          .replace(/<\/b> power\/s</g, "</b>/s<")
          .replace(/(<div class="fb-stats">[\s\S]*?)<\/b> XP\/min</, "$1</b>/min<")
          .replace(/(<div class="fb-stats">[\s\S]*?)<\/b> wages</, "$1</b><")
          .replace(/<span class="fb-you"[^>]*>[\s\S]*?<\/span>/, "")
          .replace(/<button class="btn[^"]*" data-act="hire" data-st="[^"]+" data-k="(?:10|max)">[\s\S]*?<\/button>/g, "")
          .replace(/(<button class="fb-go">)([\s\S]*?)(<\/button>)/, '$1<span class="fb-go-l">$2</span>$3')),
        CP_ON())
      ) {
        const m = /<div class="fb-stats">((?:<span>[\s\S]*?<\/span>){4})/.exec(h);
        m &&
          ((h = h.replace(m[0], '<div class="fb-stats fb-rest">').replace(/<div class="fb-stats fb-rest">\s*<\/div>/, "")),
          (h = h.replace(/(<div class="fh-xp">\s*<div class="xpbar">[\s\S]*?<\/div>)/, `$1<div class="fh-stats">${m[1].replace(/~/g, "").replace(/\s*(<small>)?to 99(<\/small>)?/, "")}</div>`)));
        const per = /fr-split/.test(h) ? 6 : 8;
        h = UI.frAll
          ? h.replace(/(<div class="fr-grid">[\s\S]*?)(<\/div><\/div>)/, '$1<button class="fr-tile fr-more" data-act="fr-all">−</button>$2')
          : h.replace(/(<div class="fr-grid">)([\s\S]*?)(<\/div><\/div>)/g, (all, a, tiles, b) => {
              const T = tiles.match(/<button class="fr-tile[\s\S]*?<\/button>/g) || [];
              if (T.length <= per) return all;
              const cur = T.findIndex((t) => /fr-tile cur/.test(t)),
                keep = T.slice(0, per - 1);
              return (
                cur >= per - 1 && (keep[per - 2] = T[cur]),
                a + keep.join("") + `<button class="fr-tile fr-more" data-act="fr-all">+${T.length - keep.length}</button>` + b
              );
            });
      }
    } catch (e) {}
    return h;
  })(VIEWS.skill)),
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest?.('[data-act="fr-all"]');
      b && (e.stopImmediatePropagation(), (UI.frAll = !UI.frAll), (UI.force = !0), render());
    },
    !0,
  ));
const CP_PK = [
  [/^\+(\d+%) XP$/, "XP bonus"],
  [/^(\d+%) chance of an extra item$/, "Extra item"],
  [/^(\d+%) (?:chance of )?bonus (\w+)$/, (m) => `+${m[2]}`],
  [/^(\d+%) chance to come out as a bar$/, "As a bar"],
  [/^(×[\d.]+) rare finds$/, "Rare finds"],
  [/^(\d+%) chance to save materials?$/, "Save mats"],
];
function cpPerks() {
  const el = document.querySelector(".fview .pf-perks");
  if (!el || el.dataset.cp === el.innerHTML.length + "") return;
  const out = el.innerHTML
    .split(" · ")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((p) => {
      const nx = /^<em>next (.*)<\/em>$/.exec(p);
      if (nx)
        return `<span class="pk nx"><i>${nx[1].replace(/:.*/, "").replace("Lv ", "At Lv ")}</i><b>${nx[1]
          .replace(/^[^:]*:\s*/, "")
          .replace(/ chance of an extra item/, " extra item")
          .replace(/ chance to come out as a bar/, " as a bar")
          .replace(/ chance of bonus /, " bonus ")}</b></span>`;
      const t = p.replace(/<[^>]+>/g, "");
      for (const [re, lab] of CP_PK) {
        const m = re.exec(t);
        if (m) return `<span class="pk"><i>${"function" == typeof lab ? lab(m) : lab}</i><b>${m[1]}</b></span>`;
      }
      return `<span class="pk"><b>${t}</b></span>`;
    })
    .join("");
  let head = "";
  try {
    ACTIONS[el.closest(".pf-box")?.dataset.pf];
    const sm = el.closest(".fb-info")?.querySelector(":scope>small"),
      m = /Lv (\d+) · ([\d.,]+) XP/.exec(sm?.textContent || "");
    m &&
      ((head = `<span class="pk"><i>Needs</i><b>Lv ${m[1]}</b></span><span class="pk"><i>XP each</i><b>${m[2]}</b></span>`),
      (sm.style.display = "none"));
  } catch (e) {}
  let body = head + out;
  (/<i>Extra item<\/i>/.test(body) ||
    (body = body.replace(/(<span class="pk nx">|$)/, '<span class="pk"><i>Extra item</i><b>0%</b></span>$1')),
    (el.innerHTML = body),
    (el.dataset.cp = el.innerHTML.length + ""),
    el.classList.add("pk-grid"));
}
let CP_FIT = 0;
function cpFit() {
  if ("skill" !== UI.view || !CP_ON()) return void document.body.classList.remove("cp");
  document.body.classList.add("cp");
  const sf = document.querySelector(".fview .sfield"),
    v = document.getElementById("view"),
    nav = document.getElementById("nav");
  if (!sf || !v || !nav) return;
  if (sf.classList.contains("painted")) return (sf.style.removeProperty("height"), void sf.style.setProperty("width", "100%", "important"));
  const kids = [...v.children].filter((e) => e.offsetHeight > 0 && !e.classList.contains("skh-spacer")),
    last = kids[kids.length - 1];
  if (!last) return;
  const trk = document.getElementById("trk"),
    limit = (trk ? trk.getBoundingClientRect().top : nav.getBoundingClientRect().top) - 6,
    bottom = last.getBoundingClientRect().bottom + v.scrollTop,
    cur = (v.getBoundingClientRect().top, sf.getBoundingClientRect().height),
    want = Math.round(Math.max(170, Math.min(420, cur + (limit - (bottom - v.scrollTop)) + (v.scrollTop, 0))));
  if (Math.abs(want - cur) > 2) {
    sf.style.setProperty("height", want + "px", "important");
    const sc = sf.parentElement,
      on = sf.querySelector(".fn.on");
    sc && on && sc.scrollWidth > sc.clientWidth && (sc.scrollLeft = on.offsetLeft + on.offsetWidth / 2 - sc.clientWidth / 2);
  }
}
((render = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (cpPerks(), cpFit());
    } catch (e) {}
    return r;
  })(render)),
  addEventListener("resize", () => {
    try {
      cpFit();
    } catch (e) {}
  }),
  setInterval(() => {
    try {
      "skill" === UI.view && (cpPerks(), cpFit());
    } catch (e) {}
  }, 1e3));
{
  const s = document.createElement("style");
  ((s.textContent =
    '\n/* numbers in a clean sans font everywhere (titles stay gold serif) */\n.tb-lv b,.fh-lv,.fh-lv b,.hx-cap b,.fb-you{font-family:"Trebuchet MS","Segoe UI",system-ui,sans-serif!important;font-variant-numeric:tabular-nums;letter-spacing:0}\nbody{font-variant-numeric:tabular-nums}.tb-lv{white-space:nowrap}\n\n/* bottom menu: only as tall as it needs; the home-indicator gap is capped */\n#nav{padding-bottom:max(4px, min(env(safe-area-inset-bottom, 0px), 18px))!important}\nbody.cp .skh-spacer{height:0!important}body.cp #view{padding-bottom:60px!important}\n\n@media (max-width:640px) and (orientation:portrait){\n  .fview,.fview>*,.fview .f-body,.fview .f-main{min-width:0;max-width:100%}\n  /* header: one row + XP strip */\n  .fview .fhead{display:grid!important;grid-template-columns:auto auto 1fr auto auto auto;align-items:center;gap:2px 6px;padding:3px 8px!important;margin-bottom:4px!important;border-width:1px!important}\n  .fview .fhead .back{width:32px;height:32px;min-height:0}\n  .fview .fhead .fh-t h1{font-size:1.05rem;margin:0}\n  .fview .fhead .fh-lv{height:26px}.fview .fhead .pin-btn{height:26px;min-height:0}.fview .fhead .sh-icon{width:26px;height:26px}\n  .fview .fhead .fh-xp{grid-column:1/-1;display:flex!important;align-items:center;gap:8px;height:16px!important;min-height:0!important;margin:0!important;padding:0!important}\n  .fview .fhead .fh-xp .xpbar{flex:1;min-width:70px}.fview .fhead .fh-xp .next-unlock{display:none!important}\n  .fview .fh-stats{display:flex;gap:7px;flex:none;font-size:.62rem!important;white-space:nowrap;color:var(--muted)}.fview .fh-stats span{line-height:16px!important}.fview .fh-stats b{color:var(--yellow);font-size:.68rem!important;line-height:16px!important}\n  .fview .fbar .fb-rest:empty{display:none}.fview .fview .fbar .fb-rest,.fview .fbar .fb-stats.fb-rest{border:0!important;padding:0!important;margin:0!important}\n  .fview .fhead .fh-xp .xpbar{height:15px!important;display:flex;align-items:center}.fview .fhead .fh-xp .xpbar span{font-size:.6rem!important;line-height:15px!important;top:0!important;transform:none!important}\n  .fview .fhead .fh-xp .bar,.fview .fhead .fh-xp>div{height:12px!important;min-height:0!important}\n  .fview .fhead .guide-btn{width:32px;height:32px;min-height:0}\n  /* tabs: one row */\n  .fview .f-tabs{margin-bottom:4px!important;gap:6px;flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}.fview .f-tabs::-webkit-scrollbar{display:none}\n  .fview .f-tabs .chip{flex:none;height:32px;min-height:0;padding:0 10px;font-size:.8rem;white-space:nowrap;display:inline-flex!important;flex-direction:row!important;align-items:center;gap:4px}.fview .f-tabs .chip *{display:inline!important;margin:0!important}\n  /* field: height set by cpFit, painting keeps its shape */\n  .fview .field-scroll{height:auto!important;max-height:none!important}\n  .fview .sfield{height:260px;width:auto!important;max-width:none!important}\n  /* resource card: flat, no nested frames */\n  .fview .fbar{display:grid!important;grid-template-columns:50px minmax(0,1fr);gap:3px 10px;padding:6px 10px!important;margin-top:5px!important;border-width:1px!important}\n  .fview .fbar .fb-ico{width:50px;height:50px;align-self:start}.fview .fbar .fb-ico svg{width:50px;height:50px}\n  .fview .fbar .fb-info h2{font-size:1.1rem;margin:0}\n  .fview .fbar .fb-info>small{font-size:.7rem;line-height:1.2}.fview .fbar .fb-info h2{line-height:1.15}\n  .fview .fbar .fb-stats .fb-req{grid-column:1/-1;justify-content:flex-start;margin-top:3px}\n  .fview .fbar .fs-sws{grid-column:1/-1}\n  .fview .fbar .pf-box{margin-top:2px;row-gap:3px}\n  .fview .fbar .pf-perks.pk-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;grid-column:1/-1}\n  .fview .pk{display:flex;flex-direction:column;padding:1px 6px;border-radius:6px;background:rgba(159,208,255,.07);line-height:1.15;min-width:0}\n  .fview .pk i{white-space:nowrap;overflow:hidden;text-overflow:clip;font-style:normal;font-size:.56rem;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}.fview .pk b{font-size:.74rem;color:#9fd0ff;overflow-wrap:anywhere}\n  .fview .pk.nx{grid-column:1/-1;flex-direction:row;gap:6px;align-items:baseline;background:rgba(255,216,106,.07)}.fview .pk.nx b{color:#ffe7a0;font-size:.64rem;line-height:1.1}\n  .fview .fbar .fb-stats{grid-column:1/-1;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;padding:5px 0!important;margin:2px 0 0!important;border:0!important;border-top:1px solid rgba(255,255,255,.08)!important;font-size:.62rem;white-space:nowrap;text-align:center}\n  .fview .fbar .fb-stats span{display:flex;justify-content:center;align-items:center;gap:3px;min-width:0}.fview .fbar .fb-stats b{font-size:.78rem}\n  /* main button with its progress bar inside */\n  .fview .fbar .fb-go{grid-column:1/-1;position:relative;overflow:hidden;height:40px;min-height:0;margin-top:2px;font-size:.92rem;width:100%}\n  .fview .fbar .fb-go{display:flex!important;align-items:center;justify-content:center;padding:0 10px!important;line-height:1!important}\n  .fview .fbar .fb-go-l{position:relative;z-index:2;line-height:1.1;white-space:nowrap}\n  .fview .fbar{position:relative!important}\n  .fview .fbar>.fb-prog{position:absolute!important;left:16px!important;right:16px!important;bottom:9px!important;margin:0!important;z-index:3;pointer-events:none}\n  .fview .fbar>.fb-prog .bar{height:4px!important;min-height:0!important;border-radius:2px;margin:0!important;background:rgba(0,0,0,.25)!important;border:0!important;box-shadow:none!important}.fview .fbar>.fb-prog .stage-sub{display:none}\n  .fview .fbar .fb-go .fb-prog{position:absolute!important;left:6px;right:6px;bottom:3px;margin:0!important;z-index:1;pointer-events:none}\n  .fview .fbar .fb-go .fb-prog .bar{height:4px!important;min-height:0!important;border-radius:2px;margin:0!important;background:rgba(0,0,0,.25)!important;border:0!important;box-shadow:none!important}\n  .fview .fbar .fb-go .fb-prog .bar i{border-radius:2px}.fview .fbar .fb-go .fb-prog .stage-sub{display:none}\n  /* resources: wrap, never slide */\n  .fview .fres{padding:6px 8px!important;margin-top:6px!important;border-width:1px!important}\n  .fview .fres>h3{display:none}\n  .fview .fres.fr-split{display:flex;flex-direction:column;gap:4px}.fview .fres .fr-sec{display:grid;grid-template-columns:52px minmax(0,1fr);gap:4px;align-items:start}\n  .fview .fres .fr-sec h4{margin:0;font-size:.68rem;line-height:1.1;padding-top:4px}.fview .fres .fr-sec h4 small{display:block;font-size:.55rem;color:var(--muted)}\n  .fview .fres .fr-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:4px}\n  .fview .fres .fr-tile{width:auto;height:40px;aspect-ratio:auto}.fview .fres .fr-tile svg{width:30px;height:30px}.fview .fres .fr-tile b{font-size:.6rem}.fview .fres .fr-more{font-weight:700;color:var(--yellow);font-size:.85rem}\n  /* crew: two rows */\n  .crew-bar{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 8px;padding:5px 8px!important;margin-top:5px!important;border-width:1px!important}\n  .crew-bar .cb-who{min-width:0}.crew-bar .cb-hire{display:flex;gap:4px}\n  .crew-bar .cb-hire .btn{min-height:36px;padding:2px 12px;font-size:.78rem}.crew-bar .cb-who small{display:block}\n  .crew-bar .cb-chips{grid-column:1/-1;display:grid!important;grid-template-columns:repeat(4,minmax(0,auto));justify-content:space-between;gap:4px;margin:0!important}\n  .crew-bar .cb-chips>*{min-height:24px;padding:1px 6px;font-size:.68rem;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}\n}'),
    document.head.appendChild(s));
}
//# sourceURL=compact.js
