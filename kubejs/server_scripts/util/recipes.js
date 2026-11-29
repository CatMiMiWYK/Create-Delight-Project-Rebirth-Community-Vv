// priority: 1000

/**
 * 按配方 id 批量移除配方。
 * Removes recipes by exact recipe id.
 *
 * @param {unknown} event
 * @param {string[]} ids
 */
function remove_recipes_id(event, ids) {
  ids.forEach((id) => {
    if (!event.findRecipeIds(id).isEmpty()) {
      event.remove({ id: id });
    }
  });
}

/**
 * 按输出批量移除配方。
 * Removes recipes by output item or output item list.
 *
 * @param {unknown} event
 * @param {string|string[]} outputs
 */
function remove_recipes_output(event, outputs) {
  event.remove({ output: outputs });
}

/**
 * 按模组批量移除配方（参考包 Custom 脚本依赖）。
 * Removes recipes by mod id.
 *
 * @param {unknown} event
 * @param {string[]} mods
 */
function remove_recipes_mod(event, mods) {
  mods.forEach((mod) => {
    event.remove({ mod: mod });
  });
}

/**
 * 按输入批量移除配方。
 * Removes recipes by input item or input item list.
 *
 * @param {unknown} event
 * @param {string|string[]} inputs
 */
function remove_recipes_input(event, inputs) {
  event.remove({ input: inputs });
}

/**
 * 按配方类型批量移除配方。
 * Removes recipes by recipe type.
 *
 * @param {unknown} event
 * @param {string[]} types
 */
function remove_recipes_type(event, types) {
  types.forEach((type) => {
    event.remove({ type: type });
  });
}

/**
 * 构造当前 KubeJS 可写入的流体 tag ingredient。
 * Creates a fluid tag ingredient JSON object for recipe schemas that accept it.
 *
 * @param {string} tag
 * @param {number} amount
 * @param {object=} nbt
 * @returns {object}
 */
function fluid_tag_ingredient(tag, amount, nbt) {
  // 1.21.1 NeoForge 的流体原料用 neoforge:tag / neoforge:single，
  // 1.20.1 的 fluid_tag 已经不认（写成老格式配方会被静默丢弃）。
  // 参考包里的 forge:xxx 标签在本包要换成 c:xxx，调用处自行传对命名空间。
  const ingredient = {
    type: 'neoforge:tag',
    tag: String(tag).replace(/^#/, ''),
    amount: Number(amount || 1000) | 0,
  };

  if (nbt) {
    ingredient.components = nbt;
  }

  return ingredient;
}

/**
 * 单个流体（非标签）的原料 JSON。
 *
 * @param {string} fluid
 * @param {number} amount
 * @returns {object}
 */
function fluidStack(fluid, amount) {
  return {
    type: 'neoforge:single',
    fluid: String(fluid).replace(/^#/, ''),
    amount: Number(amount || 1000) | 0,
  };
}

// ---------------------------------------------------------------------------
// 1.21.1 适配层
// farmersdelight、farmersrespite 在 1.21.1 没有提供 KubeJS 配方插件，
// 因此它们的配方类型只能用 event.custom 写原版 JSON，字段以模组 jar 内自带配方为准。
// 需要 FluidIngredients(...) 的旧脚本一律走 fluid_tag_ingredient。
// ---------------------------------------------------------------------------

function FluidIngredients(fluidTag, amount, nbt) {
  return fluid_tag_ingredient(fluidTag, amount, nbt);
}

/**
 * 把字符串或 ItemStack 规整成原版 ingredient JSON。
 * "#c:tools/knives" -> { tag: "c:tools/knives" }，"minecraft:apple" -> { item: "minecraft:apple" }
 */
function port_ingredient(value) {
  const raw = String(value).trim();
  if (raw.startsWith('#')) {
    return { tag: raw.slice(1) };
  }
  return { item: raw };
}

/**
 * 冒烟烧炼：同时注册 blasting 与 smelting 两条配方。
 * @param {unknown} event
 * @param {string} input
 * @param {string} output
 * @param {number} [xp] 默认 0.7
 * @param {number} [time] 默认 100 tick（smelting 取两倍）
 */
function blast_and_smelting(event, input, output, xp, time) {
  const exp = xp === undefined ? 0.7 : xp;
  const ticks = time === undefined ? 100 : time;
  const out = String(output).split(':')[1];
  const inp = String(input).split(':')[1];

  event.recipes.minecraft
    .blasting(output, input, exp, ticks)
    .id(`createdelightcore:blasting/${out}_from_blasting_${inp}`);
  event.recipes.minecraft
    .smelting(output, input, exp, 2 * ticks)
    .id(`createdelightcore:smelting/${out}_from_melting_${inp}`);
}

/**
 * 刀切割：按 1.21.1 farmersdelight:cutting 的 schema 写原版 JSON。
 * tool 现在是数组，result 的条目是 { item: { id, count }, chance }。
 * @param {unknown} event
 * @param {string} input 支持 "ns:item"，不支持 tag
 * @param {string|string[]|object|object[]} outputs 支持 Item.of、withChance、字符串与数组
 */
function cutting(event, input, outputs) {
  event.remove({ type: 'farmersdelight:cutting', input: input });

  const list = outputs instanceof Array ? outputs : [outputs];
  const result = [];

  list.forEach((output) => {
    const stack = output && typeof output.getItem === 'function' ? output : Item.of(output);
    let chance = 1;
    if (output && typeof output.getChance === 'function') {
      chance = output.getChance();
    } else if (output && typeof output.chance === 'number') {
      chance = output.chance;
    }

    const entry = {
      item: { count: stack.getCount(), id: String(stack.getItem().getId()) },
    };
    if (chance < 1) {
      entry.chance = chance;
    }
    result.push(entry);
  });

  const raw = String(input);
  const path = raw.split(':')[1] || raw;
  event
    .custom({
      type: 'farmersdelight:cutting',
      ingredients: [port_ingredient(raw)],
      result: result,
      tool: [{ tag: 'c:tools/knife' }],
    })
    .id(`createdelightcore:knives_cutting/${path}`);
}

/**
 * 蛋糕装饰：Create 部署器把材料压到蛋糕上。
 */
function make_cake(event, input, output) {
  event.recipes.create
    .deploying(output, ['minecraft:cake', input])
    .id(`createdelightcore:deploying/${String(output).split(':')[1]}`);
}

/**
 * 矿石破碎：主产物 + 概率副产物 + 经验粒 + 碎石。
 */
function crushing_ore(event, input, output, number, stone) {
  const id = String(input).split(':')[1];
  event.recipes.create
    .crushing(
      [
        Item.of(`${number}x ${output}`),
        Item.of(output).withChance(0.75),
        Item.of('create:experience_nugget').withChance(0.75),
        Item.of(stone).withChance(0.12),
      ],
      input
    )
    .id(`createdelightcore:crushing_${id}`);
}

