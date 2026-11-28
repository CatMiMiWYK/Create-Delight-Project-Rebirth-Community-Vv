// 源：参考包 1.20.1 kubejs/server_scripts/Ice and Fire/prevent_summon.js
// 1.21.1 适配说明：
//   - 悚怖怪：Northstar 1.21.1 没有 europa 维度，原脚本允许清单里的 northstar:europa 无法落地，
//     只保留 northstar:mars（该维度在本包真实存在）。
//   - 塞壬/海蛇：参考包写法是“只允许 northstar:europa 生成，其余维度 cancel”。
//     核对参考包 Northstar-0.6.4+1.20.1.jar 后确认，它也只有
//     data/northstar/northstar/planet/europa.json（行星元数据），没有 data/northstar/dimension/europa.json，
//     即 northstar:europa 在参考包里同样不是一个可进入的 dimension；该规则在参考包中的实际效果是“任何维度都不生成”。
//     本包按“换成实际存在的等价维度”的口径，落点选 createdelightcore:enceladus_dimension：
//       · 土卫二 Enceladus 是冰卫星，冰壳下有全球性海洋，与参考包选木卫二 Europa（冰下海洋）的意图一致；
//       · 该维度在本包真实注册（createdelightcore jar 内 dimension/enceladus_dimension.json
//         与 dimension_type/alexscaves_dimension.json 均存在），登录后可见于维度列表。
//     注意：该维度唯一群系 alexscavesup:abyssal_chasm 目前没有打 #minecraft:is_ocean 标签，
//     而海蛇的 iceandfire:spawn_sea_serpent 特征、塞壬岛的 structure_set 都按 #minecraft:is_ocean 投放，
//     所以不额外补标签时，两者在土卫二也不会自然生成——净效果与参考包一致（全域不生成）。
// 注意：KubeJS 2101 的 Rhino 不允许脚本顶层块语句里出现 const
//（if/for/while/裸块会抛 redeclaration of var <name>），因此整体包进 IIFE。
(() => {
  if (!global.hasAllMods(['iceandfire', 'northstar'])) {
    return;
  }

  const DREAD_MONSTERS = [
    'iceandfire:dread_beast',
    'iceandfire:dread_ghoul',
    'iceandfire:dread_horse',
    'iceandfire:dread_knight',
    'iceandfire:dread_lich',
    'iceandfire:dread_lich_skull',
    'iceandfire:dread_scuttler',
    'iceandfire:dread_thrall',
  ];
  const DREAD_DIMENSIONS = ['northstar:mars'];

  // 替代参考包的 northstar:europa（该维度在两包的 Northstar 里都不存在）
  const MERFOLK_DIMENSIONS = ['createdelightcore:enceladus_dimension'];
  const MERFOLK_MONSTERS = [
    'iceandfire:siren',
    'iceandfire:sea_serpent',
  ];

  EntityEvents.spawned((event) => {
    const type = String(event.entity.type);
    const dimension = String(event.level.dimension);

    if (DREAD_MONSTERS.indexOf(type) !== -1
        && DREAD_DIMENSIONS.indexOf(dimension) === -1) {
      event.cancel();
      return;
    }

    if (MERFOLK_MONSTERS.indexOf(type) !== -1
        && MERFOLK_DIMENSIONS.indexOf(dimension) === -1) {
      event.cancel();
    }
  });
})();
