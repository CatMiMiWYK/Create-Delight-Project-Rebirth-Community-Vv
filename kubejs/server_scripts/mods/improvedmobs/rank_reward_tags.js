// 难度事件化：对齐参考包 1.20.1 `Improved Mobs/quest.js`。
// 参考包用 FTBQuestsEvents.customReward 读取奖励标签并增减难度；本包由
// ftb-xmod-compat-neoforge-21.1.14.jar 提供同一个 FTBQuestsEvents 桥接。
// 难度读写走本包 startup_scripts/custom/improvedmobs_difficulty.js 暴露的
// global.Difficulty / global.UpdateRank（tenshilib attachment），不再使用已删除的
// CrossPlatformStuff#getPlayerDifficultyData。
//
// 标签语义与参考包一致：
//   rank_N / rank_<命名档>        → 难度 +N
//   unrank_N / unrank_<命名档>    → 难度 -N
//   change_rank_change_state      → 开关玩家难度变化
//   第二段为 unrepeatable 的标签不做进度重置，其余标签触发后重置任务进度，
//   使可重复任务能再次提交（对应参考包 mid != "unrepeatable" 的判断）。

const CD_RANK_TAG_VALUE_MAP = {
  small: 1,
  medium: 3,
  large: 5,
  massive: 10,
  enormous: 15,
}

// 把单个标签解析成难度增量；返回 true 表示已处理。
function cdRankTagApply(player, tag) {
  const parts = tag.split('_')
  const start = parts[0]
  const end = parts[parts.length - 1]

  if (start === 'rank' || start === 'unrank') {
    let value = CD_RANK_TAG_VALUE_MAP[end]
    if (value == null) value = parseInt(end, 10)
    if (isNaN(value)) {
      console.warn(`[rank_tag] 无法解析的数值档位: ${tag}`)
      return false
    }
    if (typeof global.UpdateRank !== 'function') {
      console.warn('[rank_tag] global.UpdateRank 不存在，improvedmobs 可能未加载')
      return false
    }
    global.UpdateRank(player, start === 'rank' ? value : -value, 'quest')
    return true
  }

  if (tag === 'change_rank_change_state') {
    const disabled = player.persistentData.getBoolean('disableRankChange')
    player.persistentData.putBoolean('disableRankChange', !disabled)
    player.tell(disabled ? '已开启难度变化！' : '已关闭难度变化！')
    return true
  }

  console.warn(`[rank_tag] 未知奖励标签: ${tag}`)
  return false
}

// 任务进度重置：可重复任务提交后清空，便于下次再次触发。
function cdRankTagResetQuest(player, quest) {
  let code = null
  try {
    if (quest != null && typeof quest.getCodeString === 'function') code = quest.getCodeString()
  } catch (err) {
    code = null
  }
  if (code == null && quest != null) code = String(quest)
  if (code == null) return
  player.server.runCommandSilent(
    `execute as ${player.uuid} run ftbquests change_progress @s reset ${code}`
  )
}

if (typeof FTBQuestsEvents !== 'undefined' && FTBQuestsEvents.customReward) {
  FTBQuestsEvents.customReward((e) => {
    const player = e.player
    const reward = e.reward
    if (player == null || reward == null) return

    // 2101 的 QuestObjectBase.tags 是 private，必须走 public 的 getTags()（返回 Set<String>）。
    let tags = null
    if (typeof reward.getTags === 'function') tags = reward.getTags()
    else tags = reward.tags
    if (tags == null) return

    let needReset = false
    let it = tags.iterator()
    while (it.hasNext()) {
      const tag = String(it.next())
      cdRankTagApply(player, tag)
      // 与参考包一致：第二段不是 unrepeatable 时重置任务进度。
      if (tag.split('_')[1] !== 'unrepeatable') needReset = true
    }

    if (needReset) {
      const quest = typeof reward.getQuest === 'function' ? reward.getQuest() : reward.quest
      cdRankTagResetQuest(player, quest)
    }
  })
} else {
  console.warn('[rank_tag] FTBQuestsEvents.customReward 不可用，任务难度标签不会生效')
}
