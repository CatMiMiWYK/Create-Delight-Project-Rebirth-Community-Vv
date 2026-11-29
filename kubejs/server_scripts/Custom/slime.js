// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/slime.js。
// 黏液：物品↔流体的压缩/混合互转，另加一条肠衣压缩与超级胶水。
// 1.21.1 适配：createdelight: -> createdelightcore:；pressurizing 按 jar 内 schema 走原始 JSON。
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['createdelightcore', 'create'])) return;
  const create = event.recipes.create;

  create
    .compacting('ratatouille:sausage_casing', Fluid.of('createdelightcore:slime', 30))
    .id('createdelightcore:compacting/sausage_casing');

  create
    .compacting('minecraft:slime_block', Fluid.of('createdelightcore:slime', 810))
    .id('createdelightcore:compacting/slime_block');

  create
    .compacting('minecraft:slime_ball', Fluid.of('createdelightcore:slime', 90))
    .id('createdelightcore:compacting/slime_ball');

  create
    .mixing(Fluid.of('createdelightcore:slime', 90), 'minecraft:slime_ball')
    .heated()
    .id('createdelightcore:mixing/slime_fluid_1');

  create
    .mixing(Fluid.of('createdelightcore:slime', 810), 'minecraft:slime_block')
    .heated()
    .id('createdelightcore:mixing/slime_fluid_2');

  create
    .filling('create:super_glue', [
      'create:iron_sheet',
      Fluid.of('createdelightcore:slime', 90),
    ])
    .id('createdelightcore:filling/super_glue');

  // 海带加压出黏液（vintageimprovements:pressurizing，schema 以 jar 内 json 为准）
  if (global.hasMod('vintageimprovements')) {
    event
      .custom({
        type: 'vintageimprovements:pressurizing',
        ingredients: [{ item: 'minecraft:kelp' }],
        results: [],
        secondary_fluid_output: { id: 'createdelightcore:slime', amount: 30 },
        processing_time: 100,
        heat_requirement: 'heated',
      })
      .id('createdelightcore:pressurizing/slime_fluid');
  }
});
