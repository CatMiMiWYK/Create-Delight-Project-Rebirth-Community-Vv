// 参考包 Northeast China Delight/crop_climate.js：
// 给东北乐事的作物在节气（EclipticSeasons）里指定适种季节与土壤湿度。
// 物品标签只影响种植提示，方块标签才是实际生长判定。
// 格式：[种植物品, 作物方块, 季节标签后缀, 湿度标签后缀]
const eclipticSeasonsCrops = [
  // 青椒
  ['green_pepper_seeds', 'green_pepper_crop', 'spring_autumn', 'average_moist'],
  // 豆角
  ['green_beans_seeds', 'green_beans_crop', 'spring_summer_autumn', 'average_moist'],
  // 雪里蕻
  ['snow_mustard_seeds', 'snow_mustard_crop', 'spring_autumn_winter', 'moist_moist'],
  // 青萝卜
  ['green_radish_seeds', 'green_radish_crop', 'spring_autumn', 'moist_moist'],
  // 人参
  ['ginseng_seeds', 'ginseng_crop', 'spring_summer_autumn', 'average_moist'],
  // 桔梗
  ['bellflower_seeds', 'bellflower_crop', 'spring_autumn', 'average_moist'],
  // 地瓜
  ['sweet_potato', 'sweet_potato_crop', 'spring_summer', 'average_moist'],
  // 荞麦
  ['buckwheat', 'buckwheat_crop', 'spring_autumn', 'average_moist'],
  // 榛子
  ['hazelnut', 'hazelnut_bush', 'spring_autumn', 'average_moist'],
  // 木耳
  ['wood_ear', 'wood_ear_crop', 'spring_autumn', 'moist_humid'],
];

if (global.hasAllMods(['northeast_china_delight', 'eclipticseasons'])) {
  ['item', 'block'].forEach((registry) => {
    ServerEvents.tags(registry, (event) => {
      eclipticSeasonsCrops.forEach((crop) => {
        // 物品标签挂种子，方块标签挂作物本体
        const id = 'northeast_china_delight:' + crop[registry === 'item' ? 0 : 1];
        event.add('eclipticseasons:crops/' + crop[2], id);
        event.add('eclipticseasons:crops/' + crop[3], id);
      });

      // 榛蘑与菌落只限定湿度，季节沿用模组默认规则
      event.add('eclipticseasons:crops/moist_humid', [
        'northeast_china_delight:hazel_mushroom',
        'northeast_china_delight:hazel_mushroom_colony',
      ]);
    });
  });
}
