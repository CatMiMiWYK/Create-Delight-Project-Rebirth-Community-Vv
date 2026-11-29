// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/hellow.js。
// 登录欢迎语，语言键沿用 message.createdelight.logIn（本包 lang 已存在）。
PlayerEvents.loggedIn((event) => {
  const { player } = event;
  if (player.username != null) {
    player.tell(Text.translate('message.createdelight.logIn', [player.username]));
  }
});
