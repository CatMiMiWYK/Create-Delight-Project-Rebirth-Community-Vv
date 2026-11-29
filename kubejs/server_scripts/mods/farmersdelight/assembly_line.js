// 参考包 Farmer Delight/assembly_line.js：填馅土豆改由序列组装生产。
// 参考包中间物品是 createdelight:potato_stew_beef，本包对应 createdelightcore:potato_stew_beef。
// 1.21.1 的 KubeJS create 集成会把 deploying 里的 "#tag" 字符串判成流体，
// 导致 DeployerApplicationRecipe 校验失败，这里改用 event.custom 直接注册原生 JSON。
if (global.hasAllMods(['farmersdelight', 'create', 'createdelightcore'])) {
  ServerEvents.recipes((event) => {
    const transitional = 'createdelightcore:potato_stew_beef';

    event
      .custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'minecraft:potato' },
        loops: 1,
        results: [{ id: 'farmersdelight:stuffed_potato' }],
        sequence: [
          {
            type: 'create:deploying',
            ingredients: [
              { item: transitional },
              // 参考包用 #forge:beef/cooked，1.21.1 通用标签是 #c:foods/cooked_beef
              { tag: 'c:foods/cooked_beef' },
            ],
            results: [{ id: transitional }],
          },
          {
            type: 'create:filling',
            ingredients: [
              { item: transitional },
              // 参考包用 forge:milk，1.21.1 是 c:milk
              { type: 'neoforge:tag', amount: 50, tag: 'c:milk' },
            ],
            results: [{ id: transitional }],
          },
        ],
        transitional_item: { id: transitional },
      })
      .id('createdelightcore:farmersdelight/sequenced_assembly/stuffed_potato');
  });
}
