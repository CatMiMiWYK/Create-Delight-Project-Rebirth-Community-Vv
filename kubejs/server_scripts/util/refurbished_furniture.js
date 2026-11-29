// 移植自参考包 util/refurbished_furniture.js 的 baking()。
// 1.21.1 适配：
//   - refurbished_furniture 的 result 从 { item } 改成 { id, count }
//   - ratatouille 1.21.1 已没有 baking 配方类型（jar 内只有 mixing/filling/squeezing 等），第二段去掉
function baking(event, input, output, count, category, time) {
  const path = (id) => String(id).split(':').pop();

  event
    .custom({
      type: 'refurbished_furniture:oven_baking',
      category: category || 'food',
      ingredient: { item: input },
      result: { count: count || 1, id: output },
      time: time || 200,
    })
    .id(`createdelightcore:baking/${path(output)}_from_${path(input)}`);
}
