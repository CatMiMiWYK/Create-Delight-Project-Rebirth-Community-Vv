// Northstar 环境生存标签用的分组常量（对齐参考包 Create Northstar/tag.js）。
// KubeJS 7（Rhino）不允许在顶层 if/try 块内声明 const，所以统一放在文件最外层。
// 命名空间已按本包改名：alexscaves -> alexscavesup、alexsmobs -> alexsmobsup；实体 id 已逐个核对存在。

// 木卫二渊海（沉沦之城周边）水生生物
const europanAbyssalEntities = [
  'alexscavesup:deep_one',
  'alexscavesup:deep_one_knight',
  'alexscavesup:deep_one_mage',
  'alexscavesup:gossamer_worm',
  'alexscavesup:hullbreaker',
  'alexscavesup:lanternfish',
  'alexscavesup:mine_guardian',
  'alexscavesup:sea_pig',
  'alexscavesup:tripodfish',
  'alexsmobsup:giant_squid',
  'minecraft:dolphin',
  'minecraft:squid',
];

// 灾变（Cataclysm）在渊海的水生生物
const cataclysmEuropanAquaticEntities = [
  'cataclysm:deepling',
  'cataclysm:deepling_brute',
  'cataclysm:deepling_angler',
  'cataclysm:deepling_priest',
  'cataclysm:deepling_warlock',
  'cataclysm:coral_golem',
  'cataclysm:coralssus',
  'cataclysm:lionfish',
  'cataclysm:amethyst_crab',
  'cataclysm:the_leviathan',
  'cataclysm:the_baby_leviathan',
];

// 补齐模组追加的渊海水生生物；只给氧气免疫，不给温度抗性
const europanAbyssalOxygenEntities = [
  'alexsmobsup:blobfish',
  'alexsmobsup:cachalot_whale',
  'alexsmobsup:comb_jelly',
  'alexsmobsup:frilled_shark',
  'collectorsreap:clam',
  'collectorsreap:urchin',
  'iceandfire:siren',
  'iceandfire:sea_serpent',
];

// 月球背面
const lunarFarsideEntities = [
  'minecraft:bat',
  'minecraft:warden',
  'alexscavesup:gloomoth',
  'alexscavesup:underzealot',
  'alexscavesup:corrodent',
  'alexscavesup:vesper',
  'alexscavesup:watcher',
  'alexscavesup:forsaken',
];

// 月球古代工厂
const cataclysmLunarFactoryEntities = [
  'cataclysm:the_harbinger',
  'cataclysm:the_prowler',
  'cataclysm:the_watcher',
];

// 火星灵魂锻造厂
const cataclysmMartianBlacksmithEntities = [
  'cataclysm:netherite_ministrosity',
  'cataclysm:netherite_monstrosity',
];

// 水星熔岩竞技场：水星两头都极端，冷热都免疫
const cataclysmMercuryArenaEntities = [
  'cataclysm:ignis',
  'cataclysm:ignited_revenant',
  'minecraft:blaze',
];

// 金星诅咒金字塔：只给热免疫
const cataclysmVenusPyramidEntities = [
  'cataclysm:koboleton',
  'cataclysm:wadjet',
  'cataclysm:kobolediator',
  'cataclysm:ancient_remnant',
];

// 木卫二苦寒监牢
const cataclysmEuropanPrisonEntities = [
  'cataclysm:aptrgangr',
  'cataclysm:draugr',
  'cataclysm:elite_draugr',
  'cataclysm:royal_draugr',
  'cataclysm:maledictus',
];

// 冰火「恐惧」系列
const dreadEntities = [
  'iceandfire:dread_beast',
  'iceandfire:dread_ghoul',
  'iceandfire:dread_horse',
  'iceandfire:dread_knight',
  'iceandfire:dread_lich',
  'iceandfire:dread_lich_skull',
  'iceandfire:dread_scuttler',
  'iceandfire:dread_thrall',
];

if (global.hasMod('northstar')) {
  ServerEvents.tags('minecraft:worldgen/biome', (event) => {
    event.add('northstar:venus_biomes', [
      'northstar:venus_fungal_caverns',
      'northstar:venus_fungal_forest',
      'northstar:venus_lava_caves',
      'northstar:venus_sulfuric_caverns',
      'northstar:venusian_plains',
      'northstar:venusian_wastes',
    ]);
    event.add('northstar:mars_biomes', [
      'northstar:martian_crimsite_caverns',
      'northstar:martian_dunes',
      'northstar:martian_highlands',
      'northstar:martian_magmatic_caves',
      'northstar:martian_overgrown_caverns',
      'northstar:martian_peaks',
    ]);
    event.add('northstar:mercury_biomes', [
      'northstar:mercury_basins',
      'northstar:mercury_hills',
      'northstar:mercury_icy_caverns',
      'northstar:mercury_magmatic_caverns',
    ]);
  });

  ServerEvents.tags('block', (event) => {
    event.removeAll('northstar:tier_1_heat_resistance');
    event.removeAll('northstar:tier_2_heat_resistance');
    event.removeAll('northstar:tier_3_heat_resistance');

    event.add('northstar:tier_1_heat_resistance', [
      'northstar:tungsten_block',
      'northstar:tungsten_sheetmetal',
      'northstar:tungsten_plating',
      'northstar:tungsten_pillar',
    ]);

    event.add('northstar:tier_2_heat_resistance', [
      'northstar:titanium_sheetmetal',
      'northstar:titanium_plating',
      'northstar:titanium_pillar',
    ]);

    event.add('northstar:tier_3_heat_resistance', [
      'northstar:martian_steel_sheetmetal',
      'northstar:martian_steel_plating',
      'northstar:martian_steel_pillar',
      'northstar:martian_steel_blue_lamp',
      'northstar:martian_steel_lamp',
      'northstar:martian_steel_large_plating',
    ]);
  });

  ServerEvents.tags('item', (event) => {
    event.add('northstar:heat_resistant', [
      'minecraft:netherite_helmet',
      'minecraft:netherite_chestplate',
      'minecraft:netherite_boots',
      'create_jetpack:netherite_jetpack',
      'create_sa:netherite_jetpack_chestplate',
      'iceandfire:dragonsteel_ice_helmet',
      'iceandfire:dragonsteel_ice_chestplate',
      'iceandfire:dragonsteel_ice_leggings',
      'iceandfire:dragonsteel_ice_boots',
    ]);

    event.add('northstar:insulating', [
      'iceandfire:dragonsteel_fire_helmet',
      'iceandfire:dragonsteel_fire_chestplate',
      'iceandfire:dragonsteel_fire_leggings',
      'iceandfire:dragonsteel_fire_boots',
    ]);
  });

  ServerEvents.tags('entity_type', (event) => {
    event.add('northstar:can_survive_cold', '#createdelightcore:can_survive_northstar');
    event.add('northstar:can_survive_heat', '#createdelightcore:can_survive_northstar');
    event.add('northstar:doesnt_require_oxygen', '#createdelightcore:can_survive_northstar');

    event.add('createdelightcore:can_survive_northstar', [
      'iceandfire:mob_skull',
      'iceandfire:cyclops',
      'minecraft:sheep',
      'minecraft:chicken',
      'iceandfire:gorgon',
      'iceandfire:deathworm',
      'iceandfire:cockatrice',
      'iceandfire:myrmex_egg',
      'iceandfire:myrmex_queen',
      'iceandfire:myrmex_royal',
      'iceandfire:myrmex_sentinel',
      'iceandfire:myrmex_soldier',
      'iceandfire:myrmex_swarmer',
      'iceandfire:myrmex_worker',
      'iceandfire:dragon_egg',
      'iceandfire:dragon_skull',
      'iceandfire:fire_dragon',
      'iceandfire:ice_dragon',
      'iceandfire:lightning_dragon',
      'iceandfire:stymphalian_bird',
      'iceandfire:amphithere',
      'iceandfire:hydra',
      'alexsmobsup:cosmic_cod',
      'alexscavesup:teletor',
      'alexscavesup:magnetron',
      'alexscavesup:boundroid',
      'alexscavesup:boundroid_winch',
      'alexscavesup:ferrouslime',
      'alexscavesup:notor',
      'alexscavesup:nucleeper',
      'alexscavesup:radgill',
      'alexscavesup:brainiac',
      'alexscavesup:raycat',
      'alexscavesup:gammaroach',
      'alexscavesup:tremorzilla',
    ]);

    // 按「这个生物在哪个星球的哪个结构出现」补齐环境免疫。
    // 参考包原来只给了基础汇总标签，导致下列结构里的怪在各自星球照常吃温度/缺氧伤害。
    event.add('northstar:can_survive_cold', europanAbyssalEntities);
    event.add('northstar:can_survive_cold', cataclysmEuropanAquaticEntities);
    event.add('northstar:can_survive_cold', lunarFarsideEntities);
    event.add('northstar:can_survive_cold', cataclysmLunarFactoryEntities);
    event.add('northstar:can_survive_cold', cataclysmMartianBlacksmithEntities);
    event.add('northstar:can_survive_cold', cataclysmMercuryArenaEntities);
    event.add('northstar:can_survive_cold', cataclysmEuropanPrisonEntities);
    event.add('northstar:can_survive_cold', dreadEntities);

    event.add('northstar:can_survive_heat', cataclysmMercuryArenaEntities);
    event.add('northstar:can_survive_heat', cataclysmVenusPyramidEntities);

    event.add('northstar:doesnt_require_oxygen', europanAbyssalEntities);
    event.add('northstar:doesnt_require_oxygen', europanAbyssalOxygenEntities);
    event.add('northstar:doesnt_require_oxygen', cataclysmEuropanAquaticEntities);
    event.add('northstar:doesnt_require_oxygen', lunarFarsideEntities);
    event.add('northstar:doesnt_require_oxygen', cataclysmLunarFactoryEntities);
    event.add('northstar:doesnt_require_oxygen', cataclysmMartianBlacksmithEntities);
    event.add('northstar:doesnt_require_oxygen', cataclysmMercuryArenaEntities);
    event.add('northstar:doesnt_require_oxygen', cataclysmVenusPyramidEntities);
    event.add('northstar:doesnt_require_oxygen', cataclysmEuropanPrisonEntities);
    event.add('northstar:doesnt_require_oxygen', dreadEntities);
  });
}
