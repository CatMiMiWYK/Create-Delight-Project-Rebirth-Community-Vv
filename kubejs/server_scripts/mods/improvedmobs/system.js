// priority: 100
// 源：参考包 1.20.1 kubejs/server_scripts/Improved Mobs/system.js
// 1.21.1 适配：
//   - KubeJS 2101 只允许 startup 写 global；Difficulty / UpdateRank / 缓存 setter
//     已迁到 startup_scripts/custom/improvedmobs_difficulty.js，这里只做事件注册与调用。
//   - 客户端与脚本的 global 不互通：服务端算出的难度必须经 sendData 下发，
//     客户端在 render_difficulty_gui.js 里用 NetworkEvents.dataReceived 接收。

const CD_DIFFICULTY_CHANNEL = 'cd_difficulty'
// 每个玩家上次下发的数值，避免每秒重复发包
let cdLastSentDifficulty = {}
// 诊断用：每个玩家只打印一次“确实已下发”，便于与客户端日志对账
let cdDifficultyLoggedPlayers = {}

function cdReadDifficulty(player) {
  if (global.Difficulty == null) return null
  let value = Number(global.Difficulty.getPlayerRawValue(player))
  return isNaN(value) ? null : value
}

function cdSyncDifficulty(player, force) {
  let value = cdReadDifficulty(player)
  if (value == null) return
  let key = String(player.uuid)
  if (!force && cdLastSentDifficulty[key] === value) return
  cdLastSentDifficulty[key] = value
  if (!cdDifficultyLoggedPlayers[key]) {
    cdDifficultyLoggedPlayers[key] = true
    console.info(`[difficulty] 首次下发 ${player.username}: ${value}`)
  }
  player.sendData(CD_DIFFICULTY_CHANNEL, { value: value })
}

if (global.hasMod('improvedmobs')) {
  PlayerEvents.loggedIn((event) => {
    cdSyncDifficulty(event.player, true)
  });

  // /improvedmobs difficulty set 直接写 attachment，不经过 KubeJS 的 UpdateRank，
  // 因此用低频轮询把 attachment 的当前值同步给客户端（最多 1 秒延迟）。
  let cdDifficultySyncTicks = 0
  ServerEvents.tick((event) => {
    if (++cdDifficultySyncTicks % 20 != 0) return
    event.server.players.forEach((player) => cdSyncDifficulty(player, false))
  })
}
