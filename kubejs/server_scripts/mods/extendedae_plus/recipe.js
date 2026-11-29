// priority: 0
// 源：CDR 1.20.1 kubejs/server_scripts/ExtendedAE Plus/recipe.js
// 目的：禁用 ExtendedAE Plus 的高阶核心与无限元件，保留可正常游玩的装配矩阵 / 加速卡升级链。
// 1.21.1 适配说明：
//   - 标签与 id 无变化，物品均在 extendedae_plus 1.6.4.1 中存在
//   - 该版本已移除实体加速器与实体加速卡，对应配方 id 不存在，
//     remove_recipes_id 会跳过，保留条目以对齐参考包
//   - core/spatial_core_4 与 core/storage_core_4 是 1.21.1 新增档位，参考包无对应条目；
//     两者都需要 oblivion_singularity，其配方在下方按输出移除后自然不可合成
ServerEvents.recipes((e) => {
    if (!global.hasMod('extendedae_plus')) {
        return;
    }

    // 按输出移除：无限核心 / 无限大整数元件 / 装配矩阵核心 / 实体加速器 / 奇点 / 各级核心
    remove_recipes_output(e, [
        'extendedae_plus:infinity_core',
        'extendedae_plus:infinity_biginteger_cell',
        'extendedae_plus:assembler_matrix_upload_core',
        'extendedae_plus:assembler_matrix_speed_plus',
        'extendedae_plus:assembler_matrix_crafter_plus',
        'extendedae_plus:assembler_matrix_pattern_plus',
        'extendedae_plus:entity_speed_ticker',
        'extendedae_plus:oblivion_singularity',
        'extendedae_plus:basic_core',
        'extendedae_plus:storage_core',
        'extendedae_plus:spatial_core',
    ]);

    // 按 id 移除：实体加速卡与各级核心的升级配方
    remove_recipes_id(e, [
        'extendedae_plus:entity_speed_card_2x',
        'extendedae_plus:entity_speed_card_4x',
        'extendedae_plus:entity_speed_card_8x',
        'extendedae_plus:entity_speed_card_16x',
        'extendedae_plus:core/spatial_core_1',
        'extendedae_plus:core/spatial_core_2',
        'extendedae_plus:core/spatial_core_3',
        'extendedae_plus:core/storage_core_1',
        'extendedae_plus:core/storage_core_2',
        'extendedae_plus:core/storage_core_3',
    ]);
});
