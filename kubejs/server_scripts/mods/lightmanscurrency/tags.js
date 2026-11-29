// 移植自参考包 Lightmans Currency/tags.js。
// 让 lctech 的电池可以立在工作台/传送带上（upright_on_belt 是 Create 的展示标签）。
if (global.hasMod('create') && global.hasMod('lctech')) {
  ServerEvents.tags('item', (event) => {
    event.add('create:upright_on_belt', ['lctech:battery', 'lctech:battery_large']);
  });
}
