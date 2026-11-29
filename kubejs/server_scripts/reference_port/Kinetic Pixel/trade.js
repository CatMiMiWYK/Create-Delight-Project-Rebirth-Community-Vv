// 参考包 Kinetic Pixel/trade.js：制图师 5 级只换成两笔买卖——地球仪旗帜图案、古墨水。
// 1.21.1 的 morejs 0.16 删掉了 TradeUtil.replaceVillageTradeIndex，改事件式 API；
// 旧写法第一句就因 TradeUtil 不存在而 return，等于这条改动一直没生效。
if (global.hasMod('morejs')) {
  MoreJSEvents.villagerTrades((event) => {
    const cartographer = 'minecraft:cartographer';
    const coin = 'createdelightcore:copper_coin';

    event.removeVanillaTrades([cartographer], 5);
    event.addTrade(cartographer, 5, [`8x ${coin}`], 'minecraft:globe_banner_pattern');
    event.addTrade(cartographer, 5, [`8x ${coin}`], 'supplementaries:antique_ink');
  });
}
