// 参考包 Farmer Delight/assembly_line.js：填馅土豆改由序列组装生产。
// 参考包中间物品是 createdelight:potato_stew_beef，本包对应 createdelightcore:potato_stew_beef。
if (global.hasAllMods(['farmersdelight', 'create', 'createdelightcore'])) {
  ServerEvents.recipes((event) => {
    const { create } = event.recipes;
    const transitional = 'createdelightcore:potato_stew_beef';

    create
      .sequenced_assembly('farmersdelight:stuffed_potato', 'minecraft:potato', [
        // 参考包用 #forge:beef/cooked，1.21.1 通用标签是 #c:foods/cooked_beef
        create.deploying(transitional, [transitional, '#c:foods/cooked_beef']),
        // 参考包用 forge:milk，1.21.1 是 c:milk
        create.filling(transitional, [transitional, FluidIngredients('c:milk', 50)]),
      ])
      .loops(1)
      .transitionalItem(transitional)
      .id('createdelightcore:farmersdelight/sequenced_assembly/stuffed_potato');
  });
}
