// 源：CDR 1.20.1 各食物模组里的 Create 序列装配配方
//   Bakeries/recipe.js、Collectors Reap/recipes.js、Fruits Delight/recipes.js、
//   Youkai's Homecoming/recipe.js、Farmer Delight/assembly_line.js
// 1.21.1 适配：
//   - 命名空间 createdelight → createdelightcore
//   - forge: 标签统一换成 c:（#forge:cream→c:creams、#forge:cheese→c:cheese、
//     #forge:fruits/strawberry→c:foods/strawberry、#forge:crops/rice→c:crops/rice）；
//     1.21.1 里 forge: 只剩少数模组为兼容附带的别名，不能当公共标签用
//   - 牛奶流体标签只有 c:milk，改用 neoforge:tag；熟牛肉用 c:beef/cooked
//   - adzuki_beans_seed 在目标不存在，替换为 neapolitan:adzuki_beans
//   - #alexscaves:sweet_berries → #alexscavesup:sweet_berries
// 不搬：
//   - mould_pound_cake_paste：animal_oil 在 1.21.1 无提供者（东北菜模组缺失）
//   - melon_popsicle_mold_filled：create_central_kitchen 没有 melon_juice 流体
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['create'])) return;

  const id = (path) => `createdelightcore:sequenced/${path}`;
  const ingredient = (value) => (value.startsWith('#') ? { tag: value.slice(1) } : { item: value });
  const fluid = (name, amount) => ({ type: 'neoforge:single', fluid: name, amount: amount });
  const fluidTag = (tag, amount) => ({ type: 'neoforge:tag', tag: tag, amount: amount });
  const withMods = (mods, action) => {
    if (global.hasAllMods(mods)) action();
  };
  // Create 6 的流体栈在序列装配里必须显式写 type
  const assembly = (path, input, transition, result, steps, loops) => {
    event
      .custom({
        type: 'create:sequenced_assembly',
        ingredient: ingredient(input),
        transitional_item: { id: transition },
        results: result,
        loops: loops,
        sequence: steps.map((step) => ({
          type: step[0],
          ingredients: [{ item: transition }].concat(
            step.slice(1).map((value) => (typeof value === 'string' ? ingredient(value) : value))
          ),
          results: [{ id: transition }],
        })),
      })
      .id(id(path));
  };

  withMods(['bakeries', 'ratatouille'], () => {
    assembly(
      'bakeries/tiramisu',
      'bakeries:soak_coffee_cut_cake_base',
      'bakeries:soak_coffee_cut_cake_base',
      [{ id: 'bakeries:tiramisu' }],
      [
        ['create:deploying', 'bakeries:cheese_cream'],
        ['create:deploying', 'bakeries:soak_coffee_cut_cake_base'],
        ['create:deploying', 'bakeries:cheese_cream'],
        ['create:deploying', 'ratatouille:cocoa_powder'],
      ],
      1
    );
    assembly(
      'bakeries/dirty_choco_croissant',
      'bakeries:croissant',
      'bakeries:croissant',
      [{ id: 'bakeries:dirty_choco_croissant' }],
      [
        ['create:deploying', '#c:creams'],
        ['create:deploying', 'ratatouille:cocoa_powder'],
      ],
      1
    );
  });

  withMods(['bakeries', 'ratatouille', 'cosmopolitan'], () => {
    assembly(
      'bakeries/dirty_choco_croissant_2',
      'bakeries:croissant',
      'bakeries:croissant',
      [{ id: 'bakeries:dirty_choco_croissant' }],
      [
        ['create:filling', fluid('cosmopolitan:cream', 250)],
        ['create:deploying', 'ratatouille:cocoa_powder'],
      ],
      1
    );
  });

  withMods(['bakeries', 'cosmopolitan', 'alexscavesup'], () => {
    assembly(
      'bakeries/cream_cake',
      'bakeries:cut_cake_base',
      'bakeries:cut_cake_base',
      [{ id: 'bakeries:cream_cake' }],
      [
        ['create:filling', fluid('cosmopolitan:cream', 250)],
        ['create:deploying', 'bakeries:cut_cake_base'],
        ['create:filling', fluid('cosmopolitan:cream', 250)],
        ['create:deploying', '#alexscavesup:sweet_berries'],
      ],
      1
    );
  });

  withMods(['bakeries'], () => {
    assembly(
      'bakeries/pineapple_oil',
      'bakeries:pineapple_bun',
      'bakeries:pineapple_bun',
      [{ id: 'bakeries:pineapple_oil' }],
      [
        // Create 6 的 cutting 只接受 1 个输入，不能再补第二项
        ['create:cutting'],
        ['create:deploying', 'createdelightcore:butter'],
      ],
      1
    );
    assembly(
      'bakeries/mould_basque_cake_paste',
      'bakeries:mould_two',
      'bakeries:mould_two',
      [{ id: 'bakeries:mould_basque_cake_paste' }],
      [
        ['create:filling', fluid('createdelightcore:cake_batter', 500)],
        ['create:deploying', '#c:cheese'],
      ],
      1
    );
  });

  withMods(['collectorsreap', 'youkaishomecoming'], () => {
    assembly(
      'collectorsreap/tropical_shaved_ice',
      'minecraft:bowl',
      'minecraft:bowl',
      [{ id: 'collectorsreap:tropical_shaved_ice' }],
      [
        ['create:deploying', '#c:foods/strawberry'],
        ['create:deploying', 'collectorsreap:pink_dragon_fruit'],
        ['create:deploying', 'youkaishomecoming:ice_cube'],
        ['create:filling', fluidTag('c:milk', 250)],
      ],
      1
    );
  });

  withMods(['fruitsdelight', 'youkaishomecoming'], () => {
    assembly(
      'fruitsdelight/hamimelon_shaved_ice',
      'minecraft:glass_bottle',
      'minecraft:glass_bottle',
      [{ id: 'fruitsdelight:hamimelon_shaved_ice' }],
      [
        ['create:deploying', 'fruitsdelight:hamimelon_slice'],
        ['create:deploying', 'youkaishomecoming:ice_cube'],
        ['create:filling', fluidTag('c:milk', 250)],
      ],
      1
    );
  });

  withMods(['youkaishomecoming', 'farmersdelight', 'neapolitan'], () => {
    assembly(
      'youkaishomecoming/shaved_ice_over_rice',
      'minecraft:glass_bottle',
      'minecraft:glass_bottle',
      [{ id: 'youkaishomecoming:shaved_ice_over_rice' }],
      [
        ['create:deploying', '#c:crops/rice'],
        ['create:deploying', 'neapolitan:adzuki_beans'],
        ['create:deploying', 'farmersdelight:cod_roll'],
        ['create:deploying', 'youkaishomecoming:ice_cube'],
      ],
      1
    );
  });

  withMods(['farmersdelight'], () => {
    assembly(
      'farmersdelight/stuffed_potato',
      'minecraft:potato',
      'createdelightcore:potato_stew_beef',
      [{ id: 'farmersdelight:stuffed_potato' }],
      [
        ['create:deploying', '#c:beef/cooked'],
        ['create:filling', fluidTag('c:milk', 50)],
      ],
      1
    );
  });
});
