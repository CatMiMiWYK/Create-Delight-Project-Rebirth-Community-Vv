// 酒农交易（来源：Vv 初始快照 reference_port/Vinery/trade.js，参考包无此文件）。
// 形态换成 1.21.1 的 morejs 0.16 事件式 API：TradeUtil.replaceVillageTradeIndex 已被移除。
//
// 为什么要搬：
//   mods/vinery/bug_fix.js 删掉了酒农套装（帽子/围裙/裤子/靴子）的手工配方，
//   设计上只能靠酒农交易获得；而旧脚本第一句就是 typeof TradeUtil === 'undefined' 直接 return，
//   等于套装与标准酒具在当前版本完全拿不到。
if (global.hasAllMods(['morejs', 'vinery'])) {
  MoreJSEvents.villagerTrades((event) => {
    const winemaker = 'vinery:winemaker';
    const gold = 'createdelightcore:gold_coin';
    const netherite = 'createdelightcore:netherite_coin';
    const add = (level, inputs, output) => event.addTrade(winemaker, level, inputs, output);

    // 4 级：酒农套装，一件一金币
    event.removeVanillaTrades([winemaker], 4);
    [
      'vinery:straw_hat',
      'vinery:winemaker_apron',
      'vinery:winemaker_leggings',
      'vinery:winemaker_boots',
    ].forEach((item) => add(4, [gold], item));

    // 5 级：三款成品酒 + 标准酒具（下界合金币）
    event.removeVanillaTrades([winemaker], 5);
    ['vinery:clark_wine', 'vinery:lilitu_wine', 'vinery:jellie_wine'].forEach((item) =>
      add(5, [gold], item)
    );
    add(5, [netherite], 'vinery:vinery_standard');
  });
}
