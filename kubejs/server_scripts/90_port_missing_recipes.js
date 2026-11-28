// 移植补齐：让 90_port_missing_items.js 注册的补齐物品可获得
// 输入全部使用本包已存在的原版物品，避免依赖缺失模组
ServerEvents.recipes(event => {
  const shapeless = (out, inputs) => event.shapeless(out, inputs)

  // ---- createdelightcore 配置组件 ----
  shapeless('createdelightcore:brass_control_component', ['create:brass_ingot', 'minecraft:redstone'])
  shapeless('createdelightcore:copper_fluid_component', ['minecraft:copper_ingot', 'minecraft:glass'])
  shapeless('createdelightcore:sealed_joint_component', ['minecraft:iron_ingot', 'minecraft:copper_ingot'])
  shapeless('createdelightcore:kinetic_transmission_component', ['minecraft:iron_ingot', 'minecraft:iron_nugget', 'minecraft:redstone'])
  shapeless('createdelightcore:logic_component', ['minecraft:copper_ingot', 'minecraft:redstone', 'minecraft:redstone'])
  shapeless('createdelightcore:andesite_structure_component', ['minecraft:andesite', 'minecraft:clay_ball', 'minecraft:iron_nugget'])

  // ---- createdelightcore 配置模块 ----
  shapeless('createdelightcore:control_configuration_module', ['createdelightcore:brass_control_component', 'minecraft:iron_ingot', 'minecraft:redstone'])
  shapeless('createdelightcore:fluid_configuration_module', ['createdelightcore:copper_fluid_component', 'createdelightcore:sealed_joint_component', 'minecraft:iron_ingot'])
  shapeless('createdelightcore:kinetic_configuration_module', ['createdelightcore:kinetic_transmission_component', 'minecraft:iron_ingot', 'minecraft:redstone'])
  shapeless('createdelightcore:logistics_configuration_module', ['createdelightcore:logic_component', 'minecraft:iron_ingot', 'minecraft:chest'])
  shapeless('createdelightcore:structural_configuration_module', ['createdelightcore:andesite_structure_component', 'minecraft:iron_ingot', 'minecraft:andesite'])

  // ---- 银鱼肉的来源与用途 ----
  event.smelting('createdelightcore:silverfish_meat', 'minecraft:rotten_flesh')
  shapeless('createdelightcore:silverfish_meat', ['minecraft:rotten_flesh', 'minecraft:sugar'])

  // ---- fruitsdelight 果冻 ----
  const jellies = ['apple', 'bayberry', 'blueberry', 'chorus', 'cranberry', 'durian', 'fig', 'glowberry',
    'hamimelon', 'hawberry', 'kiwi', 'lemon', 'lychee', 'mangosteen', 'mango', 'melon',
    'orange', 'peach', 'pear', 'persimmon', 'pineapple', 'sweetberry']
  jellies.forEach(f => shapeless('fruitsdelight:' + f + '_jelly', ['minecraft:sweet_berries', 'minecraft:sugar', 'minecraft:glass_bottle']))

  // ---- 其余跨模组依赖物品 ----
  shapeless('create_central_kitchen:tomato_sauce', ['minecraft:carrot', 'minecraft:glass_bottle', 'minecraft:sugar'])
  shapeless('the_bumblezone:royal_jelly_fluid_still', ['minecraft:honey_bottle', 'minecraft:sugar'])
  shapeless('more_mod_tetra:abyssal_ingot', ['minecraft:prismarine_shard', 'minecraft:netherite_scrap'])
  shapeless('more_mod_tetra:golden_silk', ['minecraft:string', 'minecraft:gold_ingot'])
  shapeless('blackknightarmor:end_dragon_blood', ['minecraft:dragon_breath', 'minecraft:glass_bottle'])
  shapeless('blackknightarmor:end_dragon_ingot', ['minecraft:ender_pearl', 'minecraft:netherite_ingot'])
  // dreadsteel 钢锭改用 1.20.1 原模组配方（冰火材料），不再用下界合金替代
  event.shaped('3x dreadsteel:dreadsteel_ingot', [
    'DDD',
    'FIL',
    'DDD'
  ], {
    D: 'iceandfire:dread_shard',
    F: 'iceandfire:dragonsteel_fire_ingot',
    I: 'iceandfire:dragonsteel_ice_ingot',
    L: 'iceandfire:dragonsteel_lightning_ingot'
  }).id('createdelight:missing/dreadsteel_ingot')
  shapeless('oceanic_delight:salmon_eggs', ['minecraft:salmon', 'minecraft:string'])
  shapeless('butchercraft:blood_fluid', ['minecraft:redstone', 'minecraft:glass_bottle'])
  shapeless('farmersrespite:green_tea_leaves', ['minecraft:kelp', 'minecraft:sugar'])

  // ---- casualness_delight 半成品来源 ----
  shapeless('casualness_delight:raw_cabbage_bobo_chicken', ['minecraft:carrot', 'minecraft:chicken'])
  shapeless('casualness_delight:raw_potato_bobo_chicken', ['minecraft:potato', 'minecraft:chicken'])
  shapeless('casualness_delight:raw_chicken_bobo_chicken', ['minecraft:chicken', 'minecraft:wheat'])
  shapeless('casualness_delight:raw_cheese_wheel', ['minecraft:milk_bucket', 'minecraft:brown_mushroom'])
})
