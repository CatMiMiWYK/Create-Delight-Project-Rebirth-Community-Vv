// 源：参考包 1.20.1 kubejs/server_scripts/Alex's Mobs/prevent_summon.js
// 1.21.1 适配：
//   - 本包没有 alexsmobs 本体，装的是非官方移植 alexsmobsup 0.2.8，
//     实体命名空间为 alexsmobsup（已核对 lang：fly / centipede_head / murmur 均存在），
//     因此参考包的 alexsmobs:* 全部改写为 alexsmobsup:*。
//   - 参考包“苍蝇仅主世界”保留；蜈蚣头、轻语灵仍然全局屏蔽。
// 注意：KubeJS 2101 的 Rhino 不允许脚本顶层块语句里出现 const
//（if/for/while/裸块会抛 redeclaration of var <name>），因此整体包进 IIFE。
(() => {
  if (!global.hasAllMods(['alexsmobsup'])) {
    return;
  }

  const BLOCKED_ANYWHERE = [
    'alexsmobsup:centipede_head',
    'alexsmobsup:murmur',
  ];
  const OVERWORLD_ONLY = [
    'alexsmobsup:fly',
  ];
  const OVERWORLD = 'minecraft:overworld';

  EntityEvents.spawned((event) => {
    const type = String(event.entity.type);

    if (BLOCKED_ANYWHERE.indexOf(type) !== -1) {
      event.cancel();
      return;
    }

    if (OVERWORLD_ONLY.indexOf(type) !== -1
        && String(event.level.dimension) !== OVERWORLD) {
      event.cancel();
    }
  });
})();
