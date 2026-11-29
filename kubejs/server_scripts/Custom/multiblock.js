// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/multiblock.js。
// 钢制机壳系列：锻钢机壳 / 钢机壳由物品涂装（item_application）得到，玻璃机壳走合成。
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['createdelightcore', 'create'])) return;
  const create = event.recipes.create;

  create
    .item_application('createdelightcore:forge_steel_casing', [
      'northstar:tungsten_sheetmetal',
      'createdelightcore:forged_steel_ingot',
    ])
    .id('createdelightcore:forge_steel_casing');

  create
    .item_application('createdelightcore:steel_casing', [
      'create:andesite_casing',
      '#c:ingots/steel',
    ])
    .id('createdelightcore:steel_casing');

  event
    .shapeless('createdelightcore:steel_glass_casing', [
      'createdelightcore:steel_casing',
      'create:framed_glass',
    ])
    .id('createdelightcore:shaped/steel_glass_casing');

  event
    .shapeless('createdelightcore:steel_clear_glass_casing', [
      'createdelightcore:steel_glass_casing',
      'create:framed_glass',
    ])
    .id('createdelightcore:shaped/steel_clear_glass_casing');
});
