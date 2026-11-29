// 参考包 Kinetic Pixel/tag.js：把两种硫酸并进酸液标签，供火药棉一类配方取用。
// 1.21.1 已没有 forge: 命名空间；本包的酸液标签由 alexscavesup 定义成 c:acid。
// 说明：Kinetic Pixel 本体（kinetic_pixel:）未装在本包，同模块 recipes.js 通篇是
// kinetic_pixel + tacz 的枪械/配件/子弹内容，无法移植；这里只保留与模组无关的标签。
ServerEvents.tags('fluid', (event) => {
  event.add('c:acid', ['vintageimprovements:sulfuric_acid', 'northstar:sulfuric_acid']);
});
