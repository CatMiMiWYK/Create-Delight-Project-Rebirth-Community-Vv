// 制图师 5 级交易改造（来源：CDR 1.20.1 kubejs/server_scripts/Kinetic Pixel/trade.js）。
//
// 原文件是 TradeUtil 写法，第一句 typeof TradeUtil === 'undefined' 直接 return，
// 在 1.21.1 的 morejs 0.16 上整段等于没执行。这里换成事件式 API：
//   morejs 0.16 的 VillagerTradingEventJS 只有 removeVanillaTypedTrades(List<Holder>, IntRange)
//   和 removeModdedTypedTrades(...)，旧文档里的 removeVanillaTrades 已不存在，
//   所以清默认交易这一步用「有就清、失败就保留」的写法，不影响新增交易落地。
if (global.hasAllMods(['morejs', 'createdelightcore'])) {
  MoreJSEvents.villagerTrades((event) => {
    const cartographer = 'minecraft:cartographer';
    const coin = 'createdelightcore:copper_coin';

    try {
      if (typeof event.removeVanillaTypedTrades === 'function') {
        event.removeVanillaTypedTrades([cartographer], 5);
      }
    } catch (err) {
      console.warn(`[cartographer] 清理 5 级默认交易失败，保留默认交易：${err}`);
    }

    event.addTrade(cartographer, 5, [`8x ${coin}`], 'minecraft:globe_banner_pattern');
    if (global.hasMod('supplementaries')) {
      event.addTrade(cartographer, 5, [`8x ${coin}`], 'supplementaries:antique_ink');
    }
  });
}
