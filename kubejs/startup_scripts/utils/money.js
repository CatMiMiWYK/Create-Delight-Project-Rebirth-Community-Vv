// priority: 1050
// 移植自参考包 startup_scripts/utils/money.js。
// 1.21.1 / Lightman's Currency 2.3.0.5 适配：
//   - 参考包的 global.CDLightmansCurrencyApi.CDConfig.moneyChain 已不存在，改用 CoinAPI.MAIN_CHAIN（字符串 "main"）
//   - ForgeRegistries 改为 BuiltInRegistries
//   - calculateFoodValue 未移植：它依赖 OEV$ItemValueManager 与 $QualityConfig.getChance，本包都没有对应绑定
let MoneyUtil = {};

MoneyUtil.getMoneyChain = function () {
  return 'main';
};

MoneyUtil.coinValueFromBase = function (value) {
  let CoinValue = global.CDLightmansCurrencyApi.CoinValue;
  if (CoinValue == null) return null;
  return CoinValue.fromNumber(MoneyUtil.getMoneyChain(), Math.max(0, Math.round(value)));
};

MoneyUtil.coinValueFromItemOrValue = function (item, value) {
  let CoinValue = global.CDLightmansCurrencyApi.CoinValue;
  if (CoinValue == null) return null;
  return CoinValue.fromItemOrValue(Item.of(item).item, value);
};

MoneyUtil.insertPlayerMoney = function (player, moneyValue) {
  global.CDLightmansCurrencyApi.MoneyAPI.getApi()
    .GetPlayersMoneyHandler(player)
    .insertMoney(moneyValue, false);
};

MoneyUtil.playerCanAfford = function (player, value) {
  let coinValue = MoneyUtil.coinValueFromBase(value);
  if (coinValue == null) return false;
  let handler = global.CDLightmansCurrencyApi.MoneyAPI.getApi().GetPlayersMoneyHandler(player);
  return handler.getStoredMoney().containsValue(coinValue);
};

MoneyUtil.extractPlayerMoney = function (player, value) {
  let coinValue = MoneyUtil.coinValueFromBase(value);
  if (coinValue == null) return false;
  let handler = global.CDLightmansCurrencyApi.MoneyAPI.getApi().GetPlayersMoneyHandler(player);
  if (!handler.getStoredMoney().containsValue(coinValue)) return false;
  let extracted = handler.extractMoney(coinValue, false);
  return extracted != null && extracted.containsValue(coinValue);
};

MoneyUtil.getItemId = function (item) {
  return String(global.CDLightmansCurrencyApi.BuiltInRegistries.ITEM.getKey(item));
};

MoneyUtil.getCoinName = function (item) {
  let id = MoneyUtil.getItemId(item);
  return id.substring(id.indexOf(':') + 1).replace('_coin', '');
};

// 核心币种向下兑换：参考包用 CoinAPI 的 core chain 自动生成 shapeless 配方
MoneyUtil.addCoreCoinDownExchangeRecipes = function (e) {
  let CoinAPI = global.CDLightmansCurrencyApi.CoinAPI;
  if (CoinAPI == null) return;
  let chain = CoinAPI.getApi().ChainData(MoneyUtil.getMoneyChain());
  if (chain == null) return;

  chain.getCoreChain().forEach((entry) => {
    let lowerExchange = entry.getLowerExchange();
    if (lowerExchange == null) return;

    let input = entry.getCoin();
    let output = lowerExchange.getFirst().getCoin();
    let count = Number(lowerExchange.getSecond());

    e.shapeless(Item.of(MoneyUtil.getItemId(output), count), [
      MoneyUtil.getItemId(input),
    ]).id(`createdelightcore:${MoneyUtil.getCoinName(input)}_2_${MoneyUtil.getCoinName(output)}`);
  });
};

/**
 * 把以基础钱币计价的价值转成物品形式的钱币列表
 * @param {number} value
 */
MoneyUtil.convertBaseValueToItems = function (value) {
  let coinValue = MoneyUtil.coinValueFromBase(value);
  if (coinValue != null && coinValue.getAsItemList) return coinValue.getAsItemList();
  return [];
};

/**
 * 把价值转成显示字符串
 * @param {number} values
 */
MoneyUtil.convertBaseValueToString = function (values) {
  let component = Component.of('');
  if (values > 0) {
    MoneyUtil.convertBaseValueToItems(values).forEach((item) => {
      let id = String(item.id);
      let glyph = null;
      switch (id) {
        case 'createdelightcore:iron_coin':
          glyph = '\uAA01';
          break;
        case 'createdelightcore:copper_coin':
          glyph = '\uAA02';
          break;
        case 'createdelightcore:gold_coin':
          glyph = '\uAA03';
          break;
        case 'createdelightcore:emerald_coin':
          glyph = '\uAA04';
          break;
        case 'createdelightcore:netherite_coin':
          glyph = '\uAA05';
          break;
      }
      if (glyph == null) return;
      component
        .append(String(item.count))
        .append(Component.of('§f' + glyph + '§r').font('createdelightcore:coin_font'))
        .append(' ');
    });
  } else {
    component = Component.of('§f\uAA01§r').font('createdelightcore:coin_font');
  }
  return component;
};

global.MoneyUtil = MoneyUtil;
