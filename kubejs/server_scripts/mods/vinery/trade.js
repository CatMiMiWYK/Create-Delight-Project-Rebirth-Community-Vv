// 酒农交易（来源：参考包无此文件，Vv 早期快照 reference_port/Vinery/trade.js 的死代码）。
//
// 为什么要写：
//   mods/vinery/bug_fix.js 删掉了酒农套装（帽子/围裙/裤子/靴子）的手工配方，
//   设计上只能靠酒农交易获得；旧脚本第一句是 typeof TradeUtil === 'undefined' 直接 return，
//   等于套装与标准酒具在当前版本完全拿不到。
//
// 1.21.1 的 morejs 0.16 已经没有 TradeUtil，事件类 com.almostreliable.morejs.features.villager
// .events.VillagerTradingEventJS 暴露的方法是：
//   addTrade(Holder<VillagerProfession>, int, TradeItem[], TradeItem)
//   removeVanillaTypedTrades(List<Holder>, IntRange) / removeModdedTypedTrades(List<Holder>, IntRange)
// 旧文档里的 removeVanillaTrades / TradeUtil.replaceVillageTradeIndex 都不存在，所以移除默认交易
// 这一步用「有就用、没有就保留」的写法，失败只影响是否清掉默认交易，不影响新增交易。
if (global.hasAllMods(['morejs', 'vinery'])) {
  MoreJSEvents.villagerTrades((event) => {
    const winemaker = 'vinery:winemaker';
    const gold = 'createdelightcore:gold_coin';
    const netherite = 'createdelightcore:netherite_coin';

    const tryRemove = (level) => {
      try {
        if (typeof event.removeModdedTypedTrades === 'function') {
          event.removeModdedTypedTrades([winemaker], level);
        }
      } catch (err) {
        console.warn(`[vinery] 清理酒农 ${level} 级默认交易失败，保留默认交易：${err}`);
      }
    };

    // 4 级：酒农套装，一件一金币
    tryRemove(4);
    ['vinery:straw_hat', 'vinery:winemaker_apron', 'vinery:winemaker_leggings', 'vinery:winemaker_boots'].forEach(
      (item) => event.addTrade(winemaker, 4, [gold], item)
    );

    // 5 级：三款成品酒 + 标准酒具（下界合金币）
    tryRemove(5);
    ['vinery:clark_wine', 'vinery:lilitu_wine', 'vinery:jellie_wine'].forEach((item) =>
      event.addTrade(winemaker, 5, [gold], item)
    );
    event.addTrade(winemaker, 5, [netherite], 'vinery:vinery_standard');
  });
}
