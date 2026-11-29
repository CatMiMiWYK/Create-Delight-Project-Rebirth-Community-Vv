// 源：参考包 1.20.1 kubejs/server_scripts/Custom/remove.js
// 1.21.1 适配：remove_recipes_mod 已补入 server_scripts/util/recipes.js。
ServerEvents.recipes((event) => {
  remove_recipes_id(event, [
    'create:crafting/materials/rose_quartz',
    'createmetallurgy:belt_grinder',
    'createmetallurgy:sandpaper_belt',
    'minecraft:dispenser',
    'torchmaster:frozen_pearl',
    'torchmaster:feral_flare_lantern',
    // 参考包原本用 kubejs/data 下的 forge:false 禁用桩，这里直接按 id 移除
    'minecraft:beetroot_soup',
    'minecraft:mushroom_stew',
    'minecraft:rabbit_stew_from_brown_mushroom',
    'minecraft:rabbit_stew_from_red_mushroom',
    // Northstar 电解：1.21.1 jar 内仍有 electrolysis/brine.json 与 electrolysis/water.json
    'northstar:electrolysis/brine',
    'northstar:electrolysis/water',
    // more_mod_tetra 里依赖未安装模组（malum / botania / eidolon_repraised）的卷轴配方
    // 其余 mmt_* 已在 mods/tetra/mmt_recipes.js 统一禁用
    'tetra:more_mod_tetra/biomancy/mmt_malum_scythe_scroll',
    'tetra:more_mod_tetra/malum/mmt_malum_scythe_scroll',
    'tetra:more_mod_tetra/botania/mmt_botania_scroll',
    'tetra:more_mod_tetra/eidolon_repraised/mmt_eidolon_reaper_scythe_scroll',
  ]);

  // ftbquests / itemfilters 本地未安装，对应配方本就不存在，这里仅保留原意（空转）。
  remove_recipes_mod(event, ['ftbquests', 'itemfilters']);
});
