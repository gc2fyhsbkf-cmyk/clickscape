for (const s of new Set(
  Object.values(STATIONS)
    .map((x) => x.tool)
    .filter(Boolean),
)) {
  try {
    TOOL_SLOTS.includes(s) || TOOL_SLOTS.push(s);
  } catch (e) {}
  try {
    CMP_SLOTS.add(s);
  } catch (e) {}
}
function toolShedNeed(id) {
  let n = 0;
  try {
    for (const a of Object.values(ACTIONS)) {
      if (!a || !/^hx_s_/.test(a.id) || !a.inp?.[id]) continue;
      let lv = 0;
      try {
        lv = acLevel(a);
      } catch (e) {}
      lv < a.acN && (n += a.inp[id]);
    }
  } catch (e) {}
  return n;
}
((ocReserved = ((o) =>
  function (id) {
    let r = o.apply(this, arguments);
    try {
      "tool" === ITEMS[id]?.cat && (r += toolShedNeed(id));
    } catch (e) {}
    return r;
  })(ocReserved)),
  (outclassed = ((o) =>
    function () {
      return o.apply(this, arguments).filter((id) => "tool" !== ITEMS[id]?.cat || have(id) > toolShedNeed(id));
    })(outclassed)));
//# sourceURL=tooloc.js
