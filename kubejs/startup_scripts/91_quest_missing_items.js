// 任务书缺失物品补齐：只注册 1.21.1 里确实没有对应物、且任务书/配方仍需要的 1.20.1 物品
// 有升级/改名等价物的物品一律改用高版本真实 id，不再注册旧 id：
//   expatternprovider:* -> extendedae:*；solapplepie:food_book -> sollimepie:food_book
//   createdelight:electrolyzer / ncc:oxygen_tank -> createdelightcore:*
// 数据来源：CDR 1.20.1（5.0.17 实例 / Create-Delight-Remake-Repo）

function cd91ItemExists(id) {
  try {
    let registry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM
    return registry.containsKey(Java.loadClass('net.minecraft.resources.ResourceLocation').parse(id))
  } catch (e) {
    return false
  }
}

StartupEvents.registry('item', event => {
  const items = [
    // ---- createdelight：1.21.1 无对应物 ----
    {
      id: 'createdelight:adzuki_beans_seed',
      texture: 'neapolitan:item/adzuki_beans',
      key: 'item.createdelight.adzuki_beans_seed'
    },
    {
      id: 'createdelight:order_seal',
      texture: 'minecraft:item/name_tag',
      key: 'item.createdelight.order_seal',
      tooltips: [
        'tooltip.createdelight.order_seal.empty',
        'tooltip.createdelight.order_seal.use',
        'tooltip.createdelight.order_seal.customer',
        'tooltip.createdelight.order_seal.category'
      ]
    },
    {
      id: 'createdelight:orbital_telemetry_scanner',
      texture: 'northstar:item/telescope',
      key: 'item.createdelight.orbital_telemetry_scanner',
      rarity: 'rare',
      unstackable: true,
      tooltips: [
        'tooltip.createdelight.orbital_telemetry_scanner.1',
        'tooltip.createdelight.orbital_telemetry_scanner.2'
      ]
    },

    // ---- northeast_china_delight：1.21.1 未安装该模组 ----
    {
      id: 'northeast_china_delight:soy_sauce',
      texture: 'minecraft:item/potion',
      key: 'item.northeast_china_delight.soy_sauce'
    },

    // ---- tetra：CDR 自建物品，1.21.1 tetra 无此 id ----
    {
      id: 'tetra:pale_steel_needle',
      texture: 'tetra:item/module/modles/pale_steel_needle/pale_steel_needle',
      key: 'item.tetra.pale_steel_needle'
    }
  ]

  items.forEach(it => {
    if (cd91ItemExists(it.id)) return
    let builder = event.create(it.id).texture(it.texture).translationKey(it.key)
    if (it.unstackable) builder.unstackable()
    if (it.rarity) builder.rarity(it.rarity)
    if (it.tooltips) {
      it.tooltips.forEach(t => {
        builder.tooltip(t.indexOf('.') >= 0 ? Text.translate(t) : t)
      })
    }
  })
})
