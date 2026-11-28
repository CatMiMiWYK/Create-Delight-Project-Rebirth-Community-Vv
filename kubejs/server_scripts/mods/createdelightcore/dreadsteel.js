// 源：Dreadsteel 1.20.1 1.2.0（mod 自带 data/dreadsteel/recipes）
// 1.21.1 适配：dreadsteel 模组未移植，items 由 createdelightcore 的 DreadsteelFallback 占位注册，
// 因此所有 dreadsteel:* 物品改为 createdelightcore:dreadsteel_placeholder_*。
// 原料 iceandfire:dread_shard / dragonsteel_*_ingot / witherbone 在目标均存在。
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['iceandfire', 'createdelightcore'])) return;

  const id = (path) => `createdelightcore:dreadsteel/${path}`;
  const ingot = 'createdelightcore:dreadsteel_placeholder_ingot';

  // 悚怖钢锭：6 悚怖碎片 + 冰/火/雷龙钢锭各 1 → 3
  event
    .shaped('3x createdelightcore:dreadsteel_placeholder_ingot', ['DDD', 'FIL', 'DDD'], {
      D: 'iceandfire:dread_shard',
      F: 'iceandfire:dragonsteel_fire_ingot',
      I: 'iceandfire:dragonsteel_ice_ingot',
      L: 'iceandfire:dragonsteel_lightning_ingot',
    })
    .id(id('dreadsteel_ingot'));

  event.shaped('createdelightcore:dreadsteel_placeholder_helmet', ['DDD', 'D D', '   '], { D: ingot }).id(id('dreadsteel_helmet'));
  event.shaped('createdelightcore:dreadsteel_placeholder_chestplate', ['D D', 'DDD', 'DDD'], { D: ingot }).id(id('dreadsteel_chestplate'));
  event.shaped('createdelightcore:dreadsteel_placeholder_leggings', ['DDD', 'D D', 'D D'], { D: ingot }).id(id('dreadsteel_leggings'));
  event.shaped('createdelightcore:dreadsteel_placeholder_boots', ['D D', 'D D', '   '], { D: ingot }).id(id('dreadsteel_boots'));

  // 镰刀 / 盾牌额外需要凋灵骨
  event
    .shaped('createdelightcore:dreadsteel_placeholder_scythe', [' DW', ' DS', 'H  '], {
      D: ingot,
      W: 'minecraft:wither_skeleton_skull',
      S: 'minecraft:nether_star',
      H: 'iceandfire:witherbone',
    })
    .id(id('dreadsteel_scythe'));
  event
    .shaped('createdelightcore:dreadsteel_placeholder_shield', [' D ', 'DHD', ' D '], {
      D: ingot,
      H: 'iceandfire:witherbone',
    })
    .id(id('dreadsteel_shield'));

  // 染色套件
  event.shapeless('createdelightcore:dreadsteel_placeholder_kit_default', ['minecraft:book', 'minecraft:purple_dye']).id(id('kit_default'));
  event.shapeless('createdelightcore:dreadsteel_placeholder_kit_white', ['minecraft:book', 'minecraft:white_dye']).id(id('kit_white'));
  event.shapeless('createdelightcore:dreadsteel_placeholder_kit_black', ['minecraft:book', 'minecraft:black_dye']).id(id('kit_black'));
  event.shapeless('createdelightcore:dreadsteel_placeholder_kit_bronze', ['minecraft:book', 'minecraft:brown_dye']).id(id('kit_bronze'));
});
