// 源：参考包 1.20.1 kubejs/server_scripts/Custom/vanilla.js
// 1.21.1 适配：
//   - createdelight: -> createdelightcore:
//   - #forge:cobblestone -> #c:cobblestone，#forge:slimeballs -> #c:slime_balls
//   - cosmopolitan 本包已安装，补回糖蜜相关条目
//   - 参考包 3 条 `create.compacting(Fluid.of("cosmopolitan:molasses"), ...)` 未移植：
//     Create 的 compacting 结果只接受物品（jar 内 schema 实证，流体只能出现在 ingredients），
//     流体产物会被静默丢弃，属于参考包里的无效配方；糖蜜改由加压配方产出
//   - create_new_age 未安装：晶洞催生与附魔金苹果的 energising 步骤已移除
//   - make_growing_cluster 由参考包 AE2/processor&cellcasing.js 内联到此（原为跨文件函数）
//   - vintageimprovements.pressurizing / createmetallurgy.casting_in_basin 在 1.21.1 存在
ServerEvents.recipes((e) => {
  const { vintageimprovements, create, createmetallurgy } = e.recipes;

  const makeGrowingCluster = (transitionItems, fluid, amount) => {
    const fluidIngredient =
      typeof fluid === 'string'
        ? fluid.startsWith('#')
          ? { fluidTag: fluid.substring(1), amount: amount, tag: {} }
          : Fluid.of(fluid, amount)
        : fluid;

    for (let index = 1; index < transitionItems.length; index++) {
      const item = transitionItems[index];
      const lastItem = transitionItems[index - 1];
      e.recipes.create
        .sequenced_assembly(item, lastItem, [create.filling(lastItem, [lastItem, fluidIngredient])])
        .loops(4)
        .transitionalItem(lastItem)
        .id(`createdelightcore:filling/${item.split(':')[1]}`);
    }
  };

  remove_recipes_output(e, ['minecraft:enchanted_golden_apple']);

  // 糖蜜不再直接煮成糖（cosmopolitan 1.21.1 仍有该配方）
  remove_recipes_id(e, ['cosmopolitan:farmersdelight/sugar_from_molasses_bottle']);

  vintageimprovements
    .pressurizing('minecraft:glowstone_dust', 'minecraft:glow_berries')
    .heated()
    .id('createdelightcore:pressurizing/glowstone_dust');

  create
    .filling('minecraft:golden_apple', ['minecraft:apple', Fluid.of('createmetallurgy:molten_gold', 450)])
    .id('createdelightcore:filling/golden_apple');
  create
    .filling('minecraft:golden_carrot', ['minecraft:carrot', Fluid.of('createmetallurgy:molten_gold', 30)])
    .id('createdelightcore:filling/golden_carrot');

  createmetallurgy
    .casting_in_basin(
      'cratedelight:golden_carrot_crate',
      ['farmersdelight:carrot_crate', Fluid.of('createmetallurgy:molten_gold', 450)],
      100,
      true
    )
    .id('createdelightcore:casting_in_basin/golden_carrot_crate');

  vintageimprovements
    .pressurizing(['minecraft:deepslate'], [Fluid.lava(50), '#c:cobblestone'])
    .heated()
    .id('createdelightcore:pressurizing/deepslate');

  create
    .sequenced_assembly(
      [
        CreateItem.of('minecraft:budding_amethyst', 0.1),
        CreateItem.of('minecraft:amethyst_block', 0.9),
      ],
      'minecraft:amethyst_block',
      [
        create.filling('minecraft:amethyst_block', [
          'minecraft:amethyst_block',
          Fluid.of('createdelightcore:spent_liquor', 1000),
        ]),
        // 本包未安装 create_new_age，原 energising 步骤无法解析为嵌套配方，已移除
      ]
    )
    .transitionalItem('minecraft:amethyst_block')
    .loops(1)
    .id('createdelightcore:sequenced_assembly/budding_amethyst_from_amethyst_block');

  makeGrowingCluster(
    [
      'minecraft:amethyst_shard',
      'minecraft:small_amethyst_bud',
      'minecraft:medium_amethyst_bud',
      'minecraft:large_amethyst_bud',
      'minecraft:amethyst_cluster',
    ],
    'minecraft:water',
    50
  );

  // 本包未安装 create_new_age，其 incomplete_enchanted_golden_apple 不存在，
  // 中间物品改用 minecraft:apple；energising 步骤一并移除。
  const iner1 = 'minecraft:apple';
  create
    .sequenced_assembly('minecraft:enchanted_golden_apple', 'minecraft:apple', [
      create.filling(iner1, [iner1, Fluid.of('create_enchantment_industry:experience', 120)]),
      create.deploying(iner1, [iner1, 'minecraft:gold_block']),
      create.deploying(iner1, [iner1, 'minecraft:gold_block']),
    ])
    .loops(4)
    .transitionalItem(iner1)
    .id('minecraft:enchanted_golden_apple');

  vintageimprovements
    .vacuumizing('minecraft:blaze_rod', [
      'minecraft:blaze_powder',
      'minecraft:blaze_powder',
      'minecraft:blaze_powder',
      'minecraft:blaze_powder',
      'minecraft:stick',
    ])
    .id('createdelightcore:vacuumizing/blaze_rod');

  // 基础糖浆 + 水加压出糖蜜（参考包用 secondaryFluidOutput，这里按 jar 内 schema 写原始 JSON）
  e.custom({
    type: 'vintageimprovements:pressurizing',
    ingredients: [
      { type: 'neoforge:single', fluid: 'createdelightcore:base_syrup', amount: 500 },
      { type: 'neoforge:single', fluid: 'minecraft:water', amount: 500 },
    ],
    results: [],
    secondary_fluid_output: { id: 'cosmopolitan:molasses', amount: 1000 },
    processing_time: 100,
    heat_requirement: 'heated',
  }).id('createdelightcore:pressurizing/melted_sugar');

  e.replaceInput({ id: 'minecraft:sticky_piston' }, 'minecraft:slime_ball', '#c:slime_balls');
});

ServerEvents.tags('minecraft:item', (e) => {
  e.add('create:upright_on_belt', [
    'minecraft:small_amethyst_bud',
    'minecraft:medium_amethyst_bud',
    'minecraft:large_amethyst_bud',
    'minecraft:amethyst_cluster',
  ]);
});
