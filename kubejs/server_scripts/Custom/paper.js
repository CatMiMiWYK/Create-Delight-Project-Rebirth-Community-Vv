// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/paper.js。
// 造纸链：竹子替代甘蔗做纸，纸浆走搅拌 → 发酵 → 真空脱水 → 压板。
//
// 1.21.1 适配：
//   - createdelight: -> createdelightcore:（流体 paper_pulp / unfermented_paper_pulp 本包都有）
//   - #forge:papers_raw_material 改为自定义标签 createdelightcore:papers_raw_material
//   - createdieselgenerators 的发酵用原始 JSON（basin_fermenting），VI 的真空脱水同理
//   - 参考包的 fermenting() 辅助函数定义在 misc.js 的 recipes 回调内，跨文件不可见，这里直接写 JSON
ServerEvents.tags('item', (event) => {
  event.add('createdelightcore:papers_raw_material', [
    'farmersdelight:tree_bark',
    'farmersdelight:straw',
    'createdieselgenerators:wood_chip',
  ]);
});

ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['createdelightcore', 'create'])) return;
  const create = event.recipes.create;

  // 竹子替代甘蔗造纸
  event.replaceInput({ id: 'minecraft:paper' }, 'minecraft:sugar_cane', 'minecraft:bamboo');

  // 待发酵的纸浆
  create
    .mixing(Fluid.of('createdelightcore:unfermented_paper_pulp', 1000), [
      'minecraft:bamboo',
      Fluid.of('minecraft:water', 1000),
    ])
    .heated()
    .id('createdelightcore:mixing/unfermented_paper_pulp');

  create
    .mixing(Fluid.of('createdelightcore:unfermented_paper_pulp', 500), [
      '#createdelightcore:papers_raw_material',
      Fluid.of('minecraft:water', 500),
    ])
    .id('createdelightcore:mixing/unfermented_paper_pulp/papers_raw_material');

  // 发酵成纸浆
  if (global.hasMod('createdieselgenerators')) {
    event
      .custom({
        type: 'createdieselgenerators:basin_fermenting',
        ingredients: [
          { type: 'neoforge:single', fluid: 'createdelightcore:unfermented_paper_pulp', amount: 1000 },
        ],
        processing_time: 200,
        results: [
          { type: 'neoforge:single', fluid: 'createdelightcore:paper_pulp', amount: 1000 },
        ],
      })
      .id('createdelightcore:turning/paper_pulp');
  }

  // 真空脱水：湿纸 + 少量水 → 纸浆
  if (global.hasMod('vintageimprovements')) {
    event
      .custom({
        type: 'vintageimprovements:vacuumizing',
        ingredients: [
          { item: 'createdelightcore:incomplete_paper' },
          { type: 'neoforge:single', fluid: 'minecraft:water', amount: 50 },
        ],
        results: [],
        secondary_fluid_output: { id: 'createdelightcore:paper_pulp', amount: 50 },
        processing_time: 100,
        heat_requirement: 'heated',
      })
      .id('createdelightcore:vacuumizing/incomplete_paper');
  }

  // 压板成纸
  create
    .pressing('minecraft:paper', 'createdelightcore:incomplete_paper')
    .id('createdelightcore:pressing/paper');
});
