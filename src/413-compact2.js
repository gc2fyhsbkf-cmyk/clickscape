// v14.69: compact pass on the Bank: tool belt tiles, jewellery bar, empty-bank note.
{
  const s = document.createElement("style");
  s.textContent = `
.gp-belt .gp-tg{gap:4px!important}
.gp-belt .gp-t{padding:3px 2px!important;min-height:0!important;gap:0!important}
.gp-belt .gp-t .gp-ti{width:26px!important;height:26px!important;margin:0 auto!important}
.gp-belt .gp-t .gp-ti svg,.gp-belt .gp-t .gp-ti img{width:26px!important;height:26px!important}
.gp-belt .gp-t .gp-ti .emo{font-size:18px!important}
.gp-belt .gp-t b{font-size:.6rem!important;line-height:1.1}
.gp-belt .gp-t small{font-size:.52rem!important;line-height:1.1}
.gp-belt .gp-t.empty small{display:none}
.jw-bar{display:flex!important;align-items:center;gap:8px;padding:6px 8px!important}
.jw-bar>.btn{flex:none;padding:4px 10px!important;min-height:0!important;font-size:.8rem!important}
.jw-bar>small{flex:1 1 0!important;width:auto!important;min-width:0;display:block!important;font-size:.66rem;line-height:1.2;margin:0!important}
.jw-bar>.btn{white-space:nowrap;display:inline-flex!important;flex-direction:row!important;align-items:center;gap:4px}
.bank-grid>p.pad{grid-column:1/-1}
.panel.eq-fold .gp>:not(.gp-belt){display:none!important}
.panel.eq-fold .eq-strip{display:flex!important}
.panel.eq-fold .eq-head{cursor:pointer}
.panel.eq-fold .eq-head::after{content:' ▸';color:var(--muted)}
.panel:not(.eq-fold) .eq-head::after{content:' ▾';color:var(--muted)}
`;
  document.head.appendChild(s);
}
//# sourceURL=compact2.js
