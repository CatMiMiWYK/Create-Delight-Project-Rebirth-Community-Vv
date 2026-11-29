// 移植自参考包 1.20.1 kubejs/server_scripts/Seasonals/recipe.js。
//
// 1.21.1 适配：
//   - 三张蛋糕的原版配方 id 仍然是 seasonals:crafting/*，可直接按 id 移除
//   - 甜菜蛋糕的原版输入在本包是 seasonals:roasted_beetroot（参考包写的是
//     some_assembly_required:chopped_beetroot，那个物品在 1.21 已经不用在这条配方里）
//   - seasonals:pumpkin_puree 在本包只有物品、没有同名标签，这里直接用物品
//   - 参考包会移掉 create_central_kitchen 的两种蛋糕切片，但本包 central kitchen
//     不再注册这两个物品（jar 内无对应资产），故不写这两条移除，避免 STRICT 模式报错
//   - #alexscaves:sweet_berries -> #alexscavesup:sweet_berries（命名空间改名）
if (global.hasAllMods(['seasonals', 'create', 'neapolitan'])) {
  ServerEvents.recipes((event) => {
    remove_recipes_id(event, [
      'seasonals:crafting/pumpkin_cake',
      'seasonals:crafting/beetroot_cake',
      'seasonals:crafting/sweet_berry_cake',
    ]);

    // 面粉统一改用 Create 面团
    event.replaceInput({ mod: 'seasonals' }, 'minecraft:wheat', 'create:dough');

    make_cake(event, 'seasonals:pumpkin_puree', 'seasonals:pumpkin_cake');
    make_cake(event, 'seasonals:roasted_beetroot', 'seasonals:beetroot_cake');

    // 1.21.1 的 KubeJS create 集成会把 deploying 的 "#tag" 字符串判成流体，
    // 导致 DeployerApplicationRecipe 校验失败，这里改用 event.custom 注册原生 JSON。
    event
      .custom({
        type: 'create:deploying',
        ingredients: [
          { item: 'neapolitan:chocolate_cake' },
          { tag: 'alexscavesup:sweet_berries' },
        ],
        results: [{ id: 'seasonals:sweet_berry_cake' }],
      })
      .id('createdelightcore:deploying/sweet_berry_cake');

    event.recipes.create
      .filling('seasonals:glazed_sweet_berries', [
        'minecraft:sweet_berries',
        FluidIngredients('c:honey', 50),
      ])
      .id('seasonals:filling/glazed_sweet_berries');
  });
}
