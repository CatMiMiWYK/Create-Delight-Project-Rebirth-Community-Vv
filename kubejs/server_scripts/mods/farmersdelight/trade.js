// 参考包 Farmer Delight/trade.js：农民交易改成铜币体系。
// 1.21.1 的 morejs 0.16 已移除 TradeUtil.replaceVillageTradeIndex，
// 改用事件式 API：清掉原版该等级的农民交易后，按参考包清单重新写入。
if (global.hasAllMods(['morejs', 'createdelightcore'])) {
  MoreJSEvents.villagerTrades((event) => {
    const farmer = 'minecraft:farmer';
    const coin = 'createdelightcore:copper_coin';
    const add = (level, inputs, output) => event.addTrade(farmer, level, inputs, output);

    // 1 级：对应参考包 replaceVillageTradeIndex(..., 1)
    event.removeVanillaTrades([farmer], 1);
    [
      ['32x minecraft:wheat'],
      ['32x vintagedelight:oat'],
      ['32x farmersdelight:rice_panicle'],
      ['32x culturaldelights:corn_cob'],
      ['32x minecraft:potato'],
      ['32x minecraft:carrot'],
      ['32x minecraft:beetroot'],
      ['32x vintagedelight:peanut'],
      ['16x vintagedelight:cucumber'],
      ['16x culturaldelights:eggplant'],
      ['16x farmersdelight:tomato'],
      ['16x farmersdelight:onion'],
      ['16x vintagedelight:ghost_pepper'],
    ].forEach((input) => add(1, input, coin));
    add(1, [coin], '8x minecraft:bread');

    // 2 级：对应参考包 addVillageTradeIndex(..., 2)
    // 参考包此处是 festival_delicacies:chinese_cabbage，本包未装该模组，改用同类的 dumplings_delight
    add(2, ['16x dumplings_delight:chinese_cabbage'], coin);

    // 3 级：对应参考包 replaceVillageTradeIndex(..., 3)
    event.removeVanillaTrades([farmer], 3);
    add(3, ['4x minecraft:melon'], `2x ${coin}`);
    add(3, ['8x neapolitan:banana'], `2x ${coin}`);
    add(3, ['22x supplementaries:flax_seeds'], coin);
    add(3, [`3x ${coin}`], '18x minecraft:cookie');
    add(3, [`3x ${coin}`], '12x neapolitan:strawberry_scones');
  });
}
