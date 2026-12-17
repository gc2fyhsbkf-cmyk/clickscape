const SW_BAND = [8, 92];
function swSafe(R) {
  if (!R || R.ar32 || R.painted) return !1;
  if (1 !== (R.spots || []).length || R.spots.some((x) => x[2] < SW_BAND[0] + 4 || x[2] > 70)) return !1;
  let L = [];
  try {
    L = ("function" == typeof R.layers && R.layers(null, null)) || [];
  } catch (e) {
    return !1;
  }
  return L.every((l) => !l.box || (l.box[1] >= SW_BAND[0] && l.box[1] + l.box[3] <= SW_BAND[1]));
}
((fieldHTML = ((o) =>
  function (st) {
    let h = o.apply(this, arguments);
    try {
      const R = ROOMS[FIELD[st]?.room];
      if (!R) return h;
      (swSafe(R) && (h = h.replace(/class="sfield room/, 'class="sfield room sw-trim')),
        1 === (R.spots || []).length && (h = h.replace(/(<span class="fn-lab"><b>)[^<]*(<\/b>)/, '$1<i class="at-ic"></i>Active Task$2')));
    } catch (e) {}
    return h;
  })(fieldHTML)),
  (() => {
    const s = document.createElement("style");
    ((s.textContent =
      "\n/* trimmed field: a 2.5:1 window, the stage keeps its own shape and is centred a little low (more sky cut than floor) */\n.fview .sfield.room.sw-trim{aspect-ratio:2.3/1!important;height:auto!important;overflow:hidden;position:relative}\n.fview .sfield.room.sw-trim .rm-stage{inset:auto!important;left:0!important;right:0!important;width:100%!important;height:auto!important;aspect-ratio:2/1;top:50%!important;transform:translateY(-50%)}\n.fview .rm-spot .rm-ins{display:none!important}\n/* Active Task card */\n.fview .rm-spot .fn-lab{background:linear-gradient(180deg,rgba(42,30,16,.95),rgba(18,12,6,.95))!important;border:2px solid #c8963a!important;border-radius:12px!important;padding:4px 8px 5px!important;max-width:150px;box-shadow:0 4px 12px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,220,140,.25)!important;text-align:center}\n.fview .rm-spot .fn-lab>b{display:flex!important;align-items:center;justify-content:center;gap:5px;font-size:.66rem!important;letter-spacing:.04em;color:#ffe2a0!important;border-bottom:1px solid rgba(200,150,58,.45);padding-bottom:2px;margin-bottom:2px}\n.fview .rm-spot .fn-lab>small,.fview .rm-spot .rm-st{white-space:normal!important;line-height:1.15}.fview .rm-spot .fn-lab>small{display:block;font-size:.72rem!important;font-weight:700;color:#fff!important}\n.fview .rm-spot .rm-pg{display:block;height:6px!important;border-radius:3px;background:rgba(0,0,0,.6)!important;overflow:hidden;margin-top:3px}\n.fview .rm-spot .rm-pg i{background:linear-gradient(90deg,#3a9ad8,#8ad8ff)!important}\n.at-ic{display:inline-block;width:13px;height:13px;background:linear-gradient(135deg,transparent 42%,#ffe2a0 42%,#ffe2a0 58%,transparent 58%),linear-gradient(45deg,transparent 42%,#ffe2a0 42%,#ffe2a0 58%,transparent 58%);border-radius:2px}\n/* stat grid: four boxes, the next milestone on its own row */\n.fview .fbar .pf-perks.pk-grid .pk.nx{grid-column:1/-1!important;justify-content:center}\n.fview .fbar .pf-perks.pk-grid .pk.nx i::before{content:'★ ';color:#ffd76a}\n.fview .fb-req>small{font-size:0;white-space:nowrap}.fview .fb-req>small::after{content:'Materials per craft:';font-size:.68rem}\n"),
      document.head.appendChild(s));
  })());
//# sourceURL=skillwin.js
