// 移植自参考包 One Enough Value/base_value.js。
// 1.21.1 适配：
//   - 事件仍为 OEVEvents.addItemValue，valueManager / baseValueMap / addBaseItemValue 都在
//   - 额外价值走 OEVEvents.addExtraItemValue，事件对象上的方法在 1.21.1 叫 addExtraValue（本文件未用到）
//   - 价值表里的物品按注册表过滤，避免把未安装模组的 id 写进价值表（startup 阶段拿不到注册表，故放在这里做）
if (global.hasMod('oneenoughvalue') && global.FoodIngredientValueDict) {
  OEVEvents.addItemValue((event) => {
    // 清空 OEV 自带的基础价值表，完全改用参考包的价值体系
    event.getValueManager().baseValueMap.clear();

    let added = 0;
    let skipped = 0;

    global.FoodIngredientValueDict.forEach((value, id) => {
      // 标签（如 #quality_food:material_whitelist）直接透传，物品 id 按存在性过滤
      if (String(id).startsWith('#') || global.itemExists(id)) {
        event.addBaseItemValue(id, value);
        added++;
      } else {
        skipped++;
      }
    });

    console.info(`[CD-Port] OneEnoughValue 基础价值写入 ${added} 条，跳过未注册物品 ${skipped} 条`);
  });
}
