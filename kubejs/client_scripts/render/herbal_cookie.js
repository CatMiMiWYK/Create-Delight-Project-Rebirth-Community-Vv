// 源：CDR 1.20.1 kubejs/client_scripts/render/herbal_cookie.js
// 1.21.1 适配：
//   - cosmopolitan 的草药曲奇改用原版 minecraft:suspicious_stew_effects 组件（1.20.1 是自定义 NBT Effects）
//   - createdelight:herbal_cookie_dough 在目标不存在，只注册 cosmopolitan:herbal_cookie
//   - 组件读取与贴图绘制全部容错，读不到效果时直接不画，不影响物品渲染
const CD_HERBAL_EFFECTS = {
  1: 'minecraft:speed',
  2: 'minecraft:slowness',
  3: 'minecraft:haste',
  4: 'minecraft:mining_fatigue',
  5: 'minecraft:strength',
  6: 'minecraft:instant_health',
  7: 'minecraft:instant_damage',
  8: 'minecraft:jump_boost',
  9: 'minecraft:nausea',
  10: 'minecraft:regeneration',
  11: 'minecraft:resistance',
  12: 'minecraft:fire_resistance',
  13: 'minecraft:water_breathing',
  14: 'minecraft:invisibility',
  15: 'minecraft:blindness',
  16: 'minecraft:night_vision',
  17: 'minecraft:hunger',
  18: 'minecraft:weakness',
  19: 'minecraft:poison',
  20: 'minecraft:wither',
  21: 'minecraft:health_boost',
  22: 'minecraft:absorption',
  23: 'minecraft:saturation',
  24: 'minecraft:glowing',
  25: 'minecraft:levitation',
  26: 'minecraft:luck',
  27: 'minecraft:unluck',
  28: 'minecraft:slow_falling',
  29: 'minecraft:conduit_power',
  30: 'minecraft:dolphins_grace',
  31: 'minecraft:bad_omen',
  32: 'minecraft:hero_of_the_village',
  33: 'minecraft:darkness'
}

function cdHerbalEffectId(stack) {
  // 1) 优先走组件 API
  try {
    let component = stack.get('minecraft:suspicious_stew_effects')
    if (component != null) {
      let effects = component.effects ? component.effects() : null
      if (effects != null && !effects.isEmpty()) {
        let entry = effects.get(0)
        let holder = entry.effect ? entry.effect() : null
        if (holder != null) {
          let key = holder.unwrapKey ? holder.unwrapKey() : null
          if (key != null && key.isPresent && key.isPresent()) return `${key.get().location()}`
          if (holder.value && holder.value().getDescriptionId) return holder.value().getDescriptionId()
        }
        let id = entry.id ? entry.id() : null
        if (id != null) return String(id)
      }
    }
  } catch (ignored) {
  }

  // 2) 退回序列化字符串解析（兼容组件被序列化成 NBT 的情况）
  try {
    let raw = `${stack.nbt}`
    let match = raw.match(/"minecraft:suspicious_stew_effects"\s*:\s*\{[\s\S]*?effects\s*:\s*\[\s*\{[^}]*?"id"\s*:\s*"([^"]+)"/)
    if (match) return match[1]
    match = raw.match(/EffectId\s*:\s*(\d+)/)
    if (match && CD_HERBAL_EFFECTS[match[1]]) return CD_HERBAL_EFFECTS[match[1]]
  } catch (ignored) {
  }

  return ''
}

function cdHerbalEffectTexture(effectId) {
  if (!effectId || effectId.indexOf(':') < 0) return null
  let parts = effectId.split(':')
  try {
    return new global.CDClientJavaClasses.$ResourceLocation(parts[0], `textures/mob_effect/${parts[1]}.png`)
  } catch (ignored) {
  }
  try {
    return global.CDClientJavaClasses.$ResourceLocation.fromNamespaceAndPath(parts[0], `textures/mob_effect/${parts[1]}.png`)
  } catch (ignored) {
    return null
  }
}

RenderJSEvents.RegisterItemDecorations((e) => {
  e.register('cosmopolitan:herbal_cookie', (c) => {
    try {
      let icon = cdHerbalEffectTexture(cdHerbalEffectId(c.itemStack))
      if (icon == null) return

      c.pushPose()
      c.translate(c.xOffset + 7, c.yOffset + 7, 200)
      c.scale(0.5, 0.5)
      global.CDClientJavaClasses.$Lighting.setupForFlatItems()
      try {
        c.blit(icon, 0, 0, 0, 0, 18, 18, 18, 18)
      } catch (ignored) {
        c.drawTexture(icon, 0, 0, 18, 18, 0, 0, 18, 18)
      }
      global.CDClientJavaClasses.$Lighting.setupFor3DItems()
      c.popPose()
    } catch (err) {
      console.warn(`[CD-Port] herbal cookie render skipped: ${err}`)
    }
  })
})
