// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/fluid_transporter.js。
// 多流体储罐：普通储罐 + 竖直容器，用熔融黄铜灌注得到。
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['fluidlogistics', 'create', 'createmetallurgy'])) return;
  const create = event.recipes.create;

  create
    .filling('fluidlogistics:multi_fluid_tank', [
      'create:fluid_tank',
      Fluid.of('createmetallurgy:molten_brass', 270),
    ])
    .id('createdelightcore:multi_fluid_tank');

  create
    .filling('fluidlogistics:horizontal_multi_fluid_tank', [
      'create_connected:fluid_vessel',
      Fluid.of('createmetallurgy:molten_brass', 270),
    ])
    .id('createdelightcore:horizontal_multi_fluid_tank');
});
