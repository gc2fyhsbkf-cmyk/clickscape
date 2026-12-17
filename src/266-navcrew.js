const NAVC_MQ = "(min-width:1000px) and (orientation:landscape)";
function navcSet(open) {
  document.body.classList.toggle("navo", !!open);
}
{
  document.body.classList.add("navc");
  const b = document.createElement("button");
  ((b.id = "navc-btn"),
    (b.type = "button"),
    (b.title = "Menu"),
    (b.innerHTML = "☰"),
    document.body.appendChild(b),
    b.addEventListener("click", (e) => {
      (e.stopPropagation(), navcSet(!document.body.classList.contains("navo")));
    }),
    document.addEventListener(
      "click",
      (e) => {
        if (!document.body.classList.contains("navo") || !matchMedia(NAVC_MQ).matches) return;
        const nav = document.getElementById("nav");
        e.target.closest?.("#navc-btn") ||
          (nav && nav.contains(e.target) ? e.target.closest("button") && setTimeout(() => navcSet(!1), 120) : navcSet(!1));
      },
      !0,
    ));
  const s = document.createElement("style");
  ((s.textContent = `\n#navc-btn{display:none}\n@media ${NAVC_MQ}{\n  body.navc #nav{transform:translateX(-105%);transition:transform .2s ease;z-index:60!important;box-shadow:6px 0 24px rgba(0,0,0,.7)!important}\n  body.navc.navo #nav{transform:none}\n  body.navc #view{padding-left:14px!important}\n  body.navc #feed{left:64px!important}\n  #navc-btn{display:grid;place-items:center;position:fixed;left:10px;bottom:calc(12px + var(--safe-b,0px));z-index:61;width:44px;height:44px;border-radius:12px;\n    border:2px solid #c89a3a;background:linear-gradient(#2a2216,#17120b);color:#ffd86a;font-size:1.4rem;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.6)}\n  body.navo #navc-btn{left:200px;background:linear-gradient(#ffd86a,#e8a020);color:#2a1a04}\n}`),
    document.head.appendChild(s));
}
const CB_SHORT = [
  [/Workshop\s*([\d/]+)\s*·\s*(×[\d.]+)/, (m) => `🏠 ${m[1]} <small>${m[2]}</small>`],
  [/Specialists\s*([\d/]+)/, (m) => `⭐ ${m[1]}`],
  [/Outfit\s*([\d/]+)/, (m) => `👕 ${m[1]}`],
];
VIEWS.skill = ((o) =>
  function () {
    const h = o.apply(this, arguments);
    try {
      const t = document.createElement("template");
      t.innerHTML = h;
      const c = t.content,
        wr = c.querySelector(".worker-row"),
        chips = c.querySelector(".sk-chips");
      if (!wr || !chips || !c.querySelector(".fview")) return h;
      const st = wr.querySelector('[data-act="hire"]')?.dataset.st || UI.curStation,
        who = wr.querySelector(".w-main b")?.textContent || "",
        n = parseInt(who) || 0,
        role = who.replace(/^\d+\s*/, "");
      let cap = "";
      const out = [];
      for (const b of chips.querySelectorAll(".skc")) {
        const full = b.textContent.replace(/\s+/g, " ").trim(),
          k = b.dataset.id || b.dataset.act;
        if ("work" === k) {
          try {
            cap = String(workerCap(st));
          } catch (e) {
            cap = (full.match(/(\d+)/) || [])[1] || "";
          }
          continue;
        }
        if ("outfit" === k) continue;
        if ("prog" === k && !("function" == typeof rankOf && rankOf(UI.skill) > 0)) continue;
        let lab = null;
        for (const [re, f] of CB_SHORT) {
          const m = full.match(re);
          if (m) {
            lab = f(m);
            break;
          }
        }
        if ("tool" === k) {
          const svg = b.querySelectorAll("svg");
          lab = svg.length ? svg[svg.length - 1].outerHTML : "🔨";
        }
        (null == lab && (lab = b.innerHTML), (b.innerHTML = lab), (b.title = full), b.classList.add("cb-chip"), out.push(b.outerHTML));
      }
      const rate = wr.querySelector("[data-rate]")?.outerHTML || "",
        wage = wr.querySelector(".wage")?.innerHTML.replace(/^wages\s*/, "") || "",
        bar = `<div class="panel crew-bar">\n      <div class="cb-who" ${cap ? `data-act="sk-drawer" data-id="work" title="Workers up to ${cap} — tap for ways to raise it"` : ""}><span class="cb-ic">👷</span><span><b>${n}${cap && n < +cap ? `<i>/${cap}</i>` : ""}</b> ${role}<small>${rate} power/s${wage ? ` · ${wage}` : ""}</small></span></div>\n      <div class="cb-hire">${[...wr.querySelectorAll(".w-btns button")].map((b) => b.outerHTML).join("")}</div><div class="cb-chips">${out.join("")}</div></div>`,
        rest = wr.closest(".f-rest") || wr;
      return (rest.insertAdjacentHTML("beforebegin", bar), rest.remove(), chips.remove(), t.innerHTML);
    } catch (e) {
      return h;
    }
  })(VIEWS.skill);
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.crew-bar{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;padding:6px 10px!important;margin:8px 0!important}\n.cb-who[data-act]{cursor:pointer}.cb-who{display:flex;align-items:center;gap:8px;min-width:0}\n.cb-ic{font-size:1.5rem}\n.cb-who b{color:#ffd86a;font-size:1rem}.cb-who b i{font-style:normal;color:var(--muted);font-size:.8rem}\n.cb-who small{display:block;font-size:.7rem;color:var(--muted)}\n.cb-hire{display:flex;gap:4px}.cb-hire .btn{padding:3px 8px!important;font-size:.78rem!important;min-width:0!important}.cb-hire .btn small{font-size:.62rem!important}\n.cb-chips{display:flex;gap:4px;flex-wrap:wrap;margin-left:auto}\n.cb-chip{padding:4px 8px!important;font-size:.78rem!important;min-height:0!important;display:inline-flex;align-items:center;gap:3px}\n.cb-chip small{color:var(--muted)}\n.cb-chip svg,.cb-chip .ico{width:20px!important;height:20px!important}"),
    document.head.appendChild(s));
}
//# sourceURL=navcrew.js
