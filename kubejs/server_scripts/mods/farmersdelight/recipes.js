if (global.hasAllMods(['farmersdelight', 'create'])) {
  ServerEvents.recipes((event) => {
    remove_recipes_id(event, [
      'farmersdelight:cutting/tag_dough',
      // 参考包 Farmer Delight/bug_fix.js 里要移除的甘蔗替代配方（1.21.1 jar 内已无此 id，留着不影响）
      'farmersdelight:cutting/sugar_cane_alt',
      'farmersdelight:wheat_dough_from_egg',
      'farmersdelight:wheat_dough_from_water',
      'create:emptying/compat/neapolitan/milk_bottle',
      'create:filling/compat/farmersdelight/milk_bottle',
    ]);
    remove_recipes_type(event, ['farmersdelight:dough']);

    // 参考包 Farmer Delight/bug_fix.js：甘蔗改切成甘蔗段 + 半概率糖
    if (global.hasMod('cosmopolitan') && global.itemExists('cosmopolitan:sugarcane_pieces')) {
      cutting(event, 'minecraft:sugar_cane', [
        '2x cosmopolitan:sugarcane_pieces',
        Item.of('minecraft:sugar').withChance(0.5),
      ]);
    }

    event.recipes.create
      .filling('farmersdelight:milk_bottle', [
        'minecraft:glass_bottle',
        Fluid.of('minecraft:milk', 250),
      ])
      .id('createdelightcore:farmersdelight/filling/milk_bottle');
  });
}

ServerEvents.compostableRecipes((event) => {
  [
    // 呃呃啊啊: createdelightcore:adzuki_beans_seed is missing for now.
    // ['createdelightcore:adzuki_beans_seed', 0.3],
    ['dumplings_delight:eggplant_seeds', 0.3],
    ['dumplings_delight:chinese_cabbage_seeds', 0.3],
    ['dumplings_delight:garlic_chive_seeds', 0.3],
    ['dumplings_delight:fennel_seeds', 0.3],
    // ['createdelightcore:artemisia_argyi_seed', 0.3],
    ['dumplings_delight:chinese_cabbage', 0.65],
    ['dumplings_delight:garlic_chive', 0.65],
    ['dumplings_delight:fennel', 0.65],
    ['dumplings_delight:eggplant', 0.65],
    // 呃呃啊啊: dumplings_delight:mugwort is missing for now.
    // ['dumplings_delight:mugwort', 0.5],
    ['dumplings_delight:garlic', 0.5],
    ['dumplings_delight:greenonion', 0.5],
    ['dumplings_delight:chinese_cabbage_leaf', 0.5],
    // 呃呃啊啊: dumplings_delight:jujube is missing for now.
    // ['dumplings_delight:jujube', 0.5],
    ['culturaldelights:corn_cob', 0.3],
    ['culturaldelights:eggplant', 0.3],
    ['createcafe:cassava_root', 0.3],
  ].forEach((compostable) => {
    event.add(compostable[0], compostable[1]);
  });
});
