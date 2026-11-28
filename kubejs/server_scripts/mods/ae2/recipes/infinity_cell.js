// 源：CDR 1.20.1 kubejs/server_scripts/AE2/infinity_cell.js
// 1.21.1 适配：
// 1) expatternprovider 已由 ExtendedAE 取代，无限元件改为
//    startup_scripts/mods/ae2/eae/inf_cells.js 注册的动态物品 createdelightcore:<fluid>_cell，
//    流体类型已固化在物品上，不再需要 expatternprovider 的 NBT record。
// 2) create:sequenced_assembly 的流体原料使用 1.21.1 的 neoforge:single 显式流体栈。
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['create', 'extendedae', 'ae2'])) return;

  const transition = 'createdelightcore:incomplete_infinity_cell';

  global.INFINITE_SOURCE_FLUIDS.forEach((fluid) => {
    if (!global.fluidExists(fluid)) return;

    const cellId = `createdelightcore:${fluid.replace(':', '_')}_cell`;
    if (!global.itemExists(cellId)) return;

    event
      .custom({
        type: 'create:sequenced_assembly',
        ingredient: { item: 'ae2:cell_component_256k' },
        transitional_item: { id: transition },
        results: [{ id: cellId }],
        loops: 4096,
        sequence: [
          {
            type: 'create:filling',
            ingredients: [
              { item: transition },
              { type: 'neoforge:single', fluid: fluid, amount: 1000 },
            ],
            results: [{ id: transition }],
          },
        ],
      })
      .id(`createdelightcore:ae2/infinity_cell/${fluid.replace(':', '_')}`);
  });
});
