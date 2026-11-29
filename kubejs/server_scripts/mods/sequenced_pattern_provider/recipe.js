// 移植自参考包 1.20.1 kubejs/server_scripts/Sequenced Pattern Provider/recipe.js。
// 主控与子供应器成套使用，统一在火星阶段解锁：
//   - 子供应器需要批量铺设，阶段门槛只用一张火星钢板；
//   - 主控数量少，核心沿用黄铜样板供应器。
if (global.hasAllMods(['sequenced_pattern_provider', 'create', 'ae2', 'northstar', 'appliedcreate'])) {
  ServerEvents.recipes((event) => {
    event.replaceInput(
      { id: 'sequenced_pattern_provider:child_pattern_provider' },
      'create:andesite_alloy',
      'northstar:martian_steel_sheet'
    );

    event.replaceInput(
      { id: 'sequenced_pattern_provider:master_pattern_provider' },
      'ae2:pattern_provider',
      'appliedcreate:brass_pattern_provider'
    );
  });
}
