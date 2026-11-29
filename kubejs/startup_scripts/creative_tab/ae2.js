StartupEvents.modifyCreativeTab("ae2:main", e => {
  e.add([
    'createdelightcore:universal_press',
    'createdelightcore:bleak_electron_tube',
    'createdelightcore:redstone_paste',
    'createdelightcore:glowstone_paste',
    'createdelightcore:initial_processing_of_printed_engineering_processor',
    'createdelightcore:initial_processing_of_printed_calculation_processor',
    'createdelightcore:initial_processing_of_printed_logic_processor',
    'createdelightcore:engineering_processor_inscribed',
    'createdelightcore:calculation_processor_inscribed',
    'createdelightcore:logic_processor_inscribed',
    'createdelightcore:item_cell_housing_blank',
    'createdelightcore:fluid_cell_housing_blank',
    'createdelightcore:initial_processing_of_item_cell_housing',
    'createdelightcore:initial_processing_of_fluid_cell_housing',
    'createdelightcore:unformed_item_cell_housing',
    'createdelightcore:unformed_fluid_cell_housing',
    'createdelightcore:quartz_glass_parts',
    'createdelightcore:quartz_vibrant_glass_parts',
    'createdelightcore:cell_housing_curving_head',
  ])
})

// 源：CDR 1.20.1 kubejs/startup_scripts/creative_tab/ae2.js
// 与参考包一致：extendedae_plus:main 隐藏无限核心、无限大整数元件、4 个装配矩阵核心、
// 湮灭奇点，以及基础/存储/空间核心。
// 1.21.1 的 extendedae_plus 1.6.4.1 不再注册 entity_speed_ticker 与 entity_speed_card，
// 这 5 项在目标版本无物品可隐藏，故不列出。
StartupEvents.modifyCreativeTab('extendedae_plus:main', (e) => {
  e.remove([
    'extendedae_plus:infinity_core',
    'extendedae_plus:infinity_biginteger_cell',
    'extendedae_plus:assembler_matrix_upload_core',
    'extendedae_plus:assembler_matrix_speed_plus',
    'extendedae_plus:assembler_matrix_crafter_plus',
    'extendedae_plus:assembler_matrix_pattern_plus',
    'extendedae_plus:oblivion_singularity',
    'extendedae_plus:basic_core',
    'extendedae_plus:storage_core',
    'extendedae_plus:spatial_core',
  ]);
});