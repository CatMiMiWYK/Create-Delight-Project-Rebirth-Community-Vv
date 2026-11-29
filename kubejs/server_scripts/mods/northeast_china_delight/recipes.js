// 参考包 Northeast China Delight/recipes.js。
//
// 1.21.1 依赖核对：
//   ✔ butchercraft / vintagedelight / bakeries / createdieselgenerators / corn_delight 已装
//   ✗ oceanic_delight、mekanism 未装 → 虾仁饺子改写与玉米锯切不移植
//   ✗ youkaishomecoming 4.2.1 没有 KubeJS 集成（jar 内无 kubejs 插件类），
//     参考包的 simple_fermentation / immediate_soup / unordered_cooking 三条链无法重建，
//     因此这些酱油/味噌原配方也不删除，否则删了没有替代
//   ✗ 大缸（vat）在 4.1.0 改成了 kind/verb/seal/fate 新 schema，
//     参考包给 config.liquid 加 serving_container/serving_item 的写法已失效 → 醋的统一暂不处理
//   ✗ 调味瓶 4.1.0 自带 seasoning_bottle_merge 类型，不再需要参考包那 500 条按 Damage 排液的配方
if (global.hasAllMods(['northeast_china_delight', 'create'])) {
  ServerEvents.recipes((event) => {
    const { create, kubejs } = event.recipes;
    const id = (path) => 'createdelightcore:northeast_china_delight/' + path;

    // 参考包用 remove_recipes_id；本包 createdelightcore 开了 STRICT 缺 id 报错，
    // 所以先查存在再删，避免每次加载刷一屏 failed recipes。
    const removeIfPresent = (recipeId) => {
      if (!event.findRecipeIds(recipeId).isEmpty()) {
        event.remove({ id: recipeId });
      }
    };

    // 下面这些随后由本文件重建（产量或流体统一）
    [
      'northeast_china_delight:compacting/peanut_cake',
      'northeast_china_delight:pounding/peanut_cake',
      'northeast_china_delight:compacting/vegetable_oil',
      'northeast_china_delight:mixing/chili_oil',
      'northeast_china_delight:filling/vegetable_oil_bottle',
    ].forEach(removeIfPresent);

    // ── 猪血：屠宰场的血 + 猪肉碎 + 盐 ──────────────────────────────
    // 1.20.1 的 butchercraft:blood_fluid 在 2.6.3 里归到 c:blood 标签下
    create
      .mixing('2x northeast_china_delight:pig_blood', [
        FluidIngredients('c:blood', 500),
        'butchercraft:pork_scraps',
        'vintagedelight:salt_dust',
      ])
      .id(id('mixing/pig_blood'));

    // ── 动物油：两块肥肉熬 250 mB ──────────────────────────────────
    create
      .mixing(Fluid.of('northeast_china_delight:animal_oil', 250), ['2x butchercraft:fat'])
      .id(id('mixing/animal_oil_from_fat'));

    // ── 辣白菜：沿用白菜切叶的刀具条件与产量 ────────────────────────
    cutting(event, 'northeast_china_delight:spicy_cabbage', [
      '2x vintagedelight:kimchi',
      Item.of('vintagedelight:kimchi').withChance(0.3),
    ]);

    // ── 烤花生：两个熟花生米压成一份 ────────────────────────────────
    kubejs
      .shapeless('northeast_china_delight:roasted_peanuts', [
        'vintagedelight:roasted_peanut',
        'vintagedelight:roasted_peanut',
      ])
      .id(id('crafting/roasted_peanuts_from_roasted_peanut'));

    // ── 花生酱装罐 / 倒出（750 mB 一罐）────────────────────────────
    create
      .filling('vintagedelight:nut_mash_mason_jar', [
        'vintagedelight:mason_jar',
        Fluid.of('northeast_china_delight:peanut_butter', 750),
      ])
      .id(id('filling/peanut_butter_jar'));
    create
      .emptying(
        ['vintagedelight:mason_jar', Fluid.of('northeast_china_delight:peanut_butter', 750)],
        'vintagedelight:nut_mash_mason_jar'
      )
      .id(id('emptying/peanut_butter_jar'));

    // ── 豆浆统一到 createdelightcore:soya_milk ─────────────────────
    // 1.21 的 filling 写成 ingredients[1].fluid，emptying 的产物是 results[1].id
    event.forEachRecipe({ id: 'northeast_china_delight:filling/soy_milk_bowl' }, (recipe) => {
      recipe.json
        .getAsJsonArray('ingredients')
        .get(1)
        .getAsJsonObject()
        .addProperty('fluid', 'createdelightcore:soya_milk');
      recipe.save();
    });
    event.forEachRecipe({ id: 'northeast_china_delight:emptying/soy_milk_bowl' }, (recipe) => {
      recipe.json
        .getAsJsonArray('results')
        .get(1)
        .getAsJsonObject()
        .addProperty('id', 'createdelightcore:soya_milk');
      recipe.save();
    });

    // ── 花生酥：原来 2 份烤花生 + 蜂蜜 + 面粉 + 盐 ──────────────────
    create
      .compacting('4x northeast_china_delight:peanut_cake', [
        '2x northeast_china_delight:roasted_peanuts',
        Fluid.of('create:honey', 250),
        'bakeries:flour',
        'vintagedelight:salt_dust',
      ])
      .id(id('compacting/peanut_cake'));

    // ── 榨油：熟花生米压 500 mB 植物油（原配方只有 50 mB）──────────
    create
      .compacting(Fluid.of('createdieselgenerators:plant_oil', 500), 'northeast_china_delight:roasted_peanuts')
      .id(id('compacting/plant_oil_from_roasted_peanuts'));

    // 食用油瓶：玻璃瓶灌 250 mB 植物油
    create
      .filling('northeast_china_delight:cooking_oil', [
        'minecraft:glass_bottle',
        Fluid.of('createdieselgenerators:plant_oil', 250),
      ])
      .id(id('filling/vegetable_oil_bottle'));

    // 辣椒油：植物油 + 两份辣椒（原配方流体替换匹配不上，删了重建）
    create
      .mixing(Fluid.of('northeast_china_delight:chili_oil', 250), [
        Fluid.of('createdieselgenerators:plant_oil', 250),
        '#c:crops/chile_pepper',
        '#c:crops/chile_pepper',
      ])
      .id(id('mixing/chili_oil'));
  });
}
