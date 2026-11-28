// 移植补齐：参考包数据包依赖、但 1.21.1 对应模组中已移除或不存在的物品
// 由 reference -> 1.21.1 数据移植流程生成，仅新增，不影响原有注册

// 注册前先查注册表：已存在的 id 直接跳过。
// 2026-11-22 启动崩溃原因：more_mod_tetra 恢复后已自带 abyssal_ingot / golden_silk，
// 脚本再次注册触发 “Adding duplicate key”，Registry 回滚后 createdelightcore 读配置崩溃。
function cdItemExists(id) {
  try {
    let registry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM
    return registry.containsKey(Java.loadClass('net.minecraft.resources.ResourceLocation').parse(id))
  } catch (e) {
    return false
  }
}

StartupEvents.registry('item', event => {
  const items = [
    // createdelightcore 配置模块链路
    'createdelightcore:brass_control_component',
    'createdelightcore:control_configuration_module',
    'createdelightcore:copper_fluid_component',
    'createdelightcore:fluid_configuration_module',
    'createdelightcore:sealed_joint_component',
    'createdelightcore:kinetic_transmission_component',
    'createdelightcore:kinetic_configuration_module',
    'createdelightcore:logic_component',
    'createdelightcore:logistics_configuration_module',
    'createdelightcore:andesite_structure_component',
    'createdelightcore:structural_configuration_module',
    'createdelightcore:silverfish_meat',

    // fruitsdelight 果冻（1.21.1 版本已移除）
    'fruitsdelight:apple_jelly',
    'fruitsdelight:bayberry_jelly',
    'fruitsdelight:blueberry_jelly',
    'fruitsdelight:chorus_jelly',
    'fruitsdelight:cranberry_jelly',
    'fruitsdelight:durian_jelly',
    'fruitsdelight:fig_jelly',
    'fruitsdelight:glowberry_jelly',
    'fruitsdelight:hamimelon_jelly',
    'fruitsdelight:hawberry_jelly',
    'fruitsdelight:kiwi_jelly',
    'fruitsdelight:lemon_jelly',
    'fruitsdelight:lychee_jelly',
    'fruitsdelight:mangosteen_jelly',
    'fruitsdelight:mango_jelly',
    'fruitsdelight:melon_jelly',
    'fruitsdelight:orange_jelly',
    'fruitsdelight:peach_jelly',
    'fruitsdelight:pear_jelly',
    'fruitsdelight:persimmon_jelly',
    'fruitsdelight:pineapple_jelly',
    'fruitsdelight:sweetberry_jelly',

    // 其余跨模组依赖物品
    'create_central_kitchen:tomato_sauce',
    'the_bumblezone:royal_jelly_fluid_still',
    'blackknightarmor:end_dragon_blood',
    'blackknightarmor:end_dragon_ingot',
    'dreadsteel:dreadsteel_ingot',
    'oceanic_delight:salmon_eggs',
    'butchercraft:blood_fluid',
    'farmersrespite:green_tea_leaves',

    // casualness_delight（1.21.1 无对应模组，按参考包烹饪配方补齐产出物）
    'casualness_delight:beef_noodles',
    'casualness_delight:bobo_chicken',
    'casualness_delight:fish_and_chips',
    'casualness_delight:raw_cabbage_bobo_chicken',
    'casualness_delight:raw_potato_bobo_chicken',
    'casualness_delight:raw_chicken_bobo_chicken',
    'casualness_delight:raw_cheese_wheel'
  ]
  items.forEach(id => {
    if (cdItemExists(id)) return
    event.create(id)
  })
})
