// 源：参考包 1.20.1 kubejs/server_scripts/Alex's Cave/Biology.js
// 1.21.1 适配：
//   - 命名空间 createdelight -> createdelightcore（本包由 createdelightcore 承载维度数据）。
//   - 只保留实际存在的两个洞穴维度：primordial_caves_dimension、candy_cavity_dimension。
//     magnetic / toxic 两个群系改为挂在北极星水星/金星维度内（northstar:mercury / northstar:venus），
//     不设独立维度，因此不在本列表里，也不会误伤星球原有刷怪。
//   - 实体过滤沿用参考包逻辑：仅对 minecraft / quark 命名空间的敌对生物生效。
(() => {
  const MONSTER_NAMESPACES = ['minecraft', 'quark'];
  const GUARDED_DIMENSIONS = [
    'createdelightcore:primordial_caves_dimension',
    'createdelightcore:candy_cavity_dimension',
  ];

  EntityEvents.spawned((event) => {
    // 防御：非生物实体（掉落物、箭等）也走 spawned，先确认是敌对生物再判断
    if (!event.entity || typeof event.entity.isMonster !== 'function') {
      return;
    }
    if (!event.entity.isMonster()) {
      return;
    }

    const type = String(event.entity.type);
    const matched = MONSTER_NAMESPACES.some(ns => type.startsWith(ns + ':'));
    if (!matched) {
      return;
    }

    if (GUARDED_DIMENSIONS.indexOf(String(event.level.dimension)) !== -1) {
      event.cancel();
    }
  });
})();
