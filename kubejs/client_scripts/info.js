let info = [["createdelightcore:fragment_of_border", "使用边界碎块右击边界碎块召唤瞻远者", "TEST"]];

// 1.21.1 中 JEI 信息改用服务端 RecipeViewerEvents，已拆分到 server_scripts/jei_info.js
info.forEach(([key, zh_cn, en_us]) => {
  // 添加简体中文本地化
  ClientEvents.lang("zh_cn", (event) => {
    event.add(key, zh_cn);
  });

  // 添加英文本地化
  ClientEvents.lang("en_us", (event) => {
    event.add(key, en_us);
  });
});
