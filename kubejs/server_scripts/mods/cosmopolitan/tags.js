// 移植自参考包 Cosmopolitan/tags.js。
if (global.hasMod('cosmopolitan')) {
  ServerEvents.tags('block', (event) => {
    // 参考包里的 createdelightcore:snowman_cooler 在本包不存在（jar 内无此方块），故略去
    event.add('cosmopolitan:cooling_sources', [
      'ratatouille:frozen_block',
      'iceandfire:dragonscale_blue',
      'brewinandchewin:ice_crate',
    ]);
  });

  ServerEvents.tags('item', (event) => {
    // 参考包清单里有若干本包未安装模组的物品，统一按存在性过滤
    const existing = (ids) => ids.filter((id) => id.startsWith('#') || global.itemExists(id));

    event.add('cosmopolitan:carotene_sources', existing(['createdelightcore:enchanted_golden_carrot']));

    // 1.20.1 的 #forge:cookies 在 1.21.1 是 #c:foods/cookie
    event.add(
      'c:foods/cookie',
      existing([
        'ends_delight:chorus_cookie',
        'farmersdelight:sweet_berry_cookie',
        'farmersdelight:honey_cookie',
        'farmersrespite:green_tea_cookie',
        'fruitsdelight:persimmon_cookie',
        'fruitsdelight:lemon_cookie',
        'fruitsdelight:cranberry_cookie',
        'fruitsdelight:bayberry_cookie',
        'vintagedelight:oatmeal_cookie',
        'collectorsreap:lime_cookie',
        'cavedelight:star_cookie',
        'minersdelight:bat_cookie',
        'cosmopolitan:arbutus_berry_cookie',
        'cosmopolitan:birch_cookie',
        'cosmopolitan:howling_cookie',
        'cosmopolitan:molasses_cookie',
        'cosmopolitan:paw_cookie',
        'cosmopolitan:herbal_cookie',
      ])
    );

    event.removeAllTagsFrom(['cosmopolitan:sugarcane_pieces']);
  });
}
