{
  const U = (n) => ("function" == typeof artURL ? artURL(`art/i/${n}.webp`) : `art/i/${n}.webp`),
    s = document.createElement("style");
  ((s.textContent = `\n.rand-event{background:url("${U("ch_bubble")}") center/contain no-repeat!important;font-size:0!important;color:transparent!important;border:0!important;box-shadow:none!important}\n.rand-event>*{display:none!important}\n.cc-card:not(.up){background:none!important;border:0!important;box-shadow:none!important;padding:0!important}.cc-back{display:block;width:92px;height:132px;font-size:0!important;background:url("${U("ch_card_back")}") center/contain no-repeat}\n.cc-back .emo-i{display:none!important}\n.cc-card.up{background:url("${U("ch_card_front")}") center/100% 100% no-repeat!important;border:0!important;color:#3a2410}\n.cc-card.up b,.cc-card.up small{color:#3a2410!important;text-shadow:none!important}\n.cg-face{font-size:0!important;background:center/contain no-repeat!important;border:0!important}\n.cg-face.h{background-image:url("${U("ch_heads")}")!important}.cg-face.t{background-image:url("${U("ch_tails")}")!important}\n.cg-cups{position:relative;padding-bottom:10px;background:radial-gradient(ellipse 46% 14px at 50% calc(100% - 8px),rgba(0,0,0,.45),transparent)}\n.cg-cupb{clip-path:none!important;background:url("${U("ch_cup")}") center bottom/contain no-repeat!important;border-radius:0!important}\n.cg-under.gold{background:url("${U("ch_heads")}") center/contain no-repeat!important}.cg-under.silver{background:url("${U("ch_silver")}") center/contain no-repeat!important}\n.cg-box{border:0!important;background:url("${U("ch_box")}") center/contain no-repeat!important;width:120px!important;height:104px!important}\n.cg-box .cg-lid{display:none!important}.cg-box{font-size:0!important;color:transparent!important}\n.cg-box.open.empty{background-image:url("${U("ch_box_empty")}")!important}.cg-box.open.full{background-image:url("${U("ch_box_full")}")!important}\n.cg-box .cg-loot{inset:8px 20px 34px!important}\n.cg-m h2 .emo-i{height:1.3em!important}\n`),
    document.head.appendChild(s));
  try {
    ITEMS.xp_lamp && (ITEMS.xp_lamp.img = "i/ch_card_back");
  } catch (e) {}
  itemIcon = ((o) =>
    function (id) {
      return "xp_lamp" === id ? `<img class="ico" src="${U("ch_card_back")}" alt="Chance Card">` : o.apply(this, arguments);
    })(itemIcon);
}
//# sourceURL=chanceart.js
