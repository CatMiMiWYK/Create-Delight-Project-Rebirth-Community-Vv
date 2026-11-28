// 任务书缺失物品的可复现配方：只补 91_quest_missing_items.js 里仍保留注册、以及改为高版本 id 后仍缺配方的物品
// 1.21.1 已有原生配方的（extendedae 四件、sollimepie:food_book）不再重复注册
// 有等价物的物品统一输出高版本真实 id（createdelightcore:*）
ServerEvents.recipes(event => {
  // ---- createdelight 自建物品（无等价物）----
  event.shaped('createdelight:orbital_telemetry_scanner', [
    ' T ',
    'ACP',
    ' B '
  ], {
    T: 'minecraft:spyglass',
    A: 'northstar:advanced_circuit',
    C: 'create:precision_mechanism',
    P: 'northstar:titanium_sheet',
    B: 'create:brass_casing'
  }).id('createdelight:missing/orbital_telemetry_scanner')

  // 红豆种子：与红豆箱互转（1.20.1 打包配方）
  event.shaped('neapolitan:adzuki_crate', [
    'AAA',
    'AAA',
    'AAA'
  ], {
    A: 'createdelight:adzuki_beans_seed'
  }).id('createdelight:missing/adzuki_crate_packing')

  event.shapeless('9x createdelight:adzuki_beans_seed', ['neapolitan:adzuki_crate'])
    .id('createdelight:missing/adzuki_crate_unpacking')

  // ---- createdelightcore：1.21.1 已有真实物品，但 jar 内没有可合成配方 ----
  event.shaped('createdelightcore:electrolyzer', [
    'AEA',
    'BCB',
    'ADA'
  ], {
    A: '#c:plates/steel',
    B: 'createdieselgenerators:oil_barrel',
    C: '#c:graphite',
    D: 'createaddition:modular_accumulator',
    E: 'northstar:lunar_sapphire_crystal'
  }).id('createdelight:missing/electrolyzer')

  event.shaped('createdelightcore:oxygen_tank', [
    'AAA',
    'BCB',
    'DDD'
  ], {
    A: '#minecraft:wool',
    B: 'create_sa:small_filling_tank',
    C: 'northstar:moon_sand',
    D: 'northstar:titanium_sheet'
  }).id('createdelight:missing/oxygen_tank')

  event.shaped('createdelightcore:sturdy_oxygen_tank', [
    'AAA',
    'BCB',
    'DDD'
  ], {
    A: '#minecraft:wool',
    B: 'create_sa:medium_fueling_tank',
    C: 'northstar:venus_gravel',
    D: 'northstar:martian_steel_sheet'
  }).id('createdelight:missing/sturdy_oxygen_tank')
})
