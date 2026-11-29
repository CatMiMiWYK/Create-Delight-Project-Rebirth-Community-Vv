// 参考包 Northeast China Delight/tag.js：
// 把调味品流体从配方查看器里藏起来，只保留成品瓶/罐与酱油流体。
// 1.21.1 差异：forge: 命名空间整体改为 c:；本包未装 quality_food_fluids，
// 参考包里的 quality_fluids 标签无对应载体，已略过。
if (global.hasMod('northeast_china_delight')) {
  ServerEvents.tags('item', (event) => {
    // 海水桶只是酿造中间物，不进配方查看器
    event.add('c:hidden_from_recipe_viewers', 'northeast_china_delight:sea_water_bucket');
  });

  ServerEvents.tags('fluid', (event) => {
    event.add(
      'c:hidden_from_recipe_viewers',
      [
        'northeast_china_delight:vinegar',
        'northeast_china_delight:vegetable_oil',
        'northeast_china_delight:soy_milk',
        'northeast_china_delight:chili_oil',
        'northeast_china_delight:animal_oil',
        'northeast_china_delight:soy_paste',
      ].filter((id) => global.fluidExists(id))
    );

    // 酱油流体保留可见：大缸产物与灌瓶都直接用它
    event.remove('c:hidden_from_recipe_viewers', 'northeast_china_delight:soy_sauce');
  });
}
