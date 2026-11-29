// 移植自参考包 Lightmans Currency/entity_loot.js。
// 击杀怪物按「血量 / 攻击力 / 护甲」折算金钱掉落。
//
// 1.21.1 适配与差异：
//   - 参考包用 `entity instanceof $Mob` + `mob.spawnType` + `mob.monster/aggressive`，
//     这里改为 `$Monster`（hostile 怪）判定，刷怪笼产物同样跳过；中立生物不掉钱
//   - 参考包的 Tetra「贪婪」词条加成依赖 TetraUtil.itemHasEffect，本包无该 KubeJS 绑定，未移植
//   - 掉落物由全局 MoneyUtil.convertBaseValueToItems 转换（CoinValue.getAsItemList）
const DamageFallback = {
  'minecraft:ender_dragon': 10,
  'minecraft:wither': 8,
};

function cdAttrValue(mob, attribute, fallback) {
  try {
    let instance = mob.getAttribute(attribute);
    return instance == null ? fallback : instance.getValue();
  } catch (err) {
    return fallback;
  }
}

EntityEvents.drops((e) => {
  if (!global.MoneyUtil) return;
  const entity = e.entity;
  const player = e.source == null ? null : e.source.player;
  if (player == null) return;

  let Monster = global.CDStartupJavaClasses.$Monster;
  let MobSpawnType = global.CDStartupJavaClasses.$MobSpawnType;
  if (Monster == null || !(entity instanceof Monster)) return;
  // 刷怪笼生成的怪不掉钱，避免刷怪塔刷钱
  if (MobSpawnType != null && entity.spawnType == MobSpawnType.SPAWNER) return;

  const baseHealth = 20;
  const baseDmg = 4.5;
  const fallback = DamageFallback[String(entity.type)];

  let dmg = cdAttrValue(entity, 'generic.attack_damage', fallback == null ? baseDmg : fallback);
  let armor =
    cdAttrValue(entity, 'generic.armor', 0) / 2 + cdAttrValue(entity, 'generic.armor_toughness', 0);
  let maxhp = entity.maxHealth;

  // 血量乘算 → 伤害乘算 → 护甲乘算，最后按参考包除 2
  let multiplier = Math.sqrt(maxhp / baseHealth);
  multiplier *= dmg / baseDmg;
  multiplier *= Math.sqrt(armor + 1);
  multiplier /= 2;

  if (!(multiplier > 0)) return;

  global.MoneyUtil.convertBaseValueToItems(multiplier).forEach((item) => {
    if (item != null && !item.isEmpty()) e.addDrop(item);
  });
});
