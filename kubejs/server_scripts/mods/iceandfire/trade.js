// 抄写员（iceandfire:scribe）2 级交易改造（来源：CDR 1.20.1 kubejs/server_scripts/Ice and Fire/trade.js）。
//
// 原文件是 TradeUtil 写法：第一句 typeof TradeUtil === 'undefined' 直接 return，
// 在 1.21.1 的 morejs 0.16 上整段等于没执行。这里换成事件式 API。
// 语义：2 级只卖四种炼金材料——三种龙百合与 tetra 的纯净紫水晶，换本包硬币。
if (global.hasAllMods(['morejs', 'iceandfire', 'createdelightcore'])) {
  MoreJSEvents.villagerTrades((event) => {
    const scribe = 'iceandfire:scribe';
    const copper = 'createdelightcore:copper_coin';
    const gold = 'createdelightcore:gold_coin';

    try {
      if (typeof event.removeModdedTypedTrades === 'function') {
        event.removeModdedTypedTrades([scribe], 2);
      }
    } catch (err) {
      console.warn(`[iceandfire] 清理抄写员 2 级默认交易失败，保留默认交易：${err}`);
    }

    event.addTrade(scribe, 2, ['8x iceandfire:fire_lily'], copper);
    event.addTrade(scribe, 2, ['7x iceandfire:frost_lily'], copper);
    event.addTrade(scribe, 2, ['8x iceandfire:lightning_lily'], copper);
    if (global.hasMod('tetra')) {
      event.addTrade(scribe, 2, ['tetra:pristine_amethyst'], `2x ${gold}`);
    }
  });
}
