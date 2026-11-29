// priority: 1000

/**
 * 1.21.1 适配：farmersrespite 没有 KubeJS 插件，煮茶与倾倒都用 event.custom。
 * 字段以 farmersrespite-1.21.1-3.0.1.jar 自带配方为准：
 *   farmersrespite:brewing -> { base: {fluid, count}, cookingtime, experience, ingredients, result: {fluid, count} }
 *   brewinandchewin:keg_pouring -> { fluid: {id, amount}, output: {id, count}, unit: "millibuckets" }
 * 3.0.1 已移除 1.20.1 的 kettle_pouring，倾倒统一走啤酒桶 keg_pouring。
 *
 * @param {unknown} event
 * @param {string} base 煮制输入流体，如 "minecraft:water"
 * @param {(string|object)[]} inputs 配料，最多两个，支持 "#c:xxx" 标签
 * @param {string} fluid 产出的流体
 * @param {string} output 倾倒产出的瓶装物品
 * @param {number} [amount] 流体量（mB），默认 1000
 * @param {number} [time] 煮制时间（tick），默认 200
 * @param {number} [exp] 经验，默认 0.35
 */
function brewingAndPouring(event, base, inputs, fluid, output, amount, time, exp) {
  const amt = amount === undefined ? 1000 : amount;
  const ticks = time === undefined ? 200 : time;
  const experience = exp === undefined ? 0.35 : exp;
  const basePath = String(base).split(':')[1];
  const outPath = String(output).split(':')[1];

  event
    .custom({
      type: 'farmersrespite:brewing',
      base: { fluid: String(base), count: amt },
      cookingtime: ticks,
      experience: experience,
      ingredients: inputs.map((entry) => port_ingredient(entry)),
      result: { fluid: String(fluid), count: amt },
    })
    .id(`createdelightcore:brewing/${outPath}_from_${basePath}`);

  event
    .custom({
      type: 'brewinandchewin:keg_pouring',
      fluid: { id: String(fluid), amount: 250 },
      output: { id: String(output), count: 1 },
      unit: 'millibuckets',
    })
    .id(`createdelightcore:pouring/${outPath}_from_${basePath}`);
}

/**
 * 只做倾倒：流体 -> 瓶装物品，走 brewinandchewin:keg_pouring。
 *
 * @param {unknown} event
 * @param {string} output 瓶装物品
 * @param {string} fluid 流体
 * @param {number} [amount] 每次倾倒量（mB），默认 250
 */
function pouring(event, output, fluid, amount) {
  const amt = amount === undefined ? 250 : amount;
  event
    .custom({
      type: 'brewinandchewin:keg_pouring',
      fluid: { id: String(fluid), amount: amt },
      output: { id: String(output), count: 1 },
      unit: 'millibuckets',
    })
    .id(`createdelightcore:keg_pouring/${String(output).split(':')[1]}`);
}
