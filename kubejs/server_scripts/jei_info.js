// 源：CDR 1.20.1 client_scripts/info.js
// 1.21.1 适配：KubeJS 7 不再提供 JEIEvents，改用 RecipeViewerEvents（服务端事件），
// 从客户端脚本拆出；展示文本仍用 Text.translate(key)，对应 key 由 client_scripts/info.js 注册。
let info = [["createdelightcore:fragment_of_border", "使用边界碎块右击边界碎块召唤瞻远者", "TEST"]];

RecipeViewerEvents.addInformation("item", (event) => {
  info.forEach(([key]) => {
    event.add(key, Text.translate(key));
  });
});
