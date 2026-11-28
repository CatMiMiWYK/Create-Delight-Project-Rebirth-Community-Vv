// 商店白名单解锁：对齐参考包 1.20.1 `Lightmans Currency/white_list.js`。
// 任务完成时按「任务 id → 商品」映射，把玩家加入对应交易的白名单。
//
// 1.21.1 / Lightman's Currency 2.3.0.5 适配（签名以 javap 反编译为准）：
//   TraderDataCache.TYPE.get(false)              -> TraderDataCache
//   TraderDataCache.getTrader(java.lang.String)  -> TraderData（持久商店 id 直接查）
//   TraderData.getTradeCount() / getTrade(int)   -> ItemTradeData
//   TradeData.getRules()                          -> List<TradeRule>
//   PlayerListing.addToWhitelist(ServerPlayer)   : boolean（只改内存）
//   落盘+同步：TraderData.markTradesDirty() -> saveTrades 会写入交易级 RuleData；
//   TraderData.markTradeRulesDirty() 只存商店级 Rules，带不出交易级白名单；
//   TradeData.markTradeRulesDirty() 在 2.3.0.5 是空方法。
//   写盘后再调 TraderDataCache.reloadPersistentTraders() 同步客户端。
//
// 事件：ftb-xmod-compat-neoforge-21.1.14.jar 提供的 FTBQuestsEvents.completed。
// 登录时再扫一遍已完成任务，补发离线期间漏掉的白名单（同参考包）。

function cdTradeUnlockStackMatches(stack, target) {
  if (stack == null || stack.isEmpty()) return false
  let targetStack = Item.of(target)
  // 1.21.1 / KubeJS 2101 限制：stack.is(String) 有重载歧义，ItemStackKJS 也没有 hasNBT()。
  // 商店售卖物都是无组件普通物品，直接比 Item 单例引用。
  return stack.getItem() == targetStack.getItem()
}

/**
 * 按持久商店 id 查运行时 TraderData。
 * @returns {Internal.TraderData|null}
 */
function cdTradeUnlockFindTrader(persistentId) {
  let cache = global.CDLightmansCurrencyApi.TraderDataCache.TYPE.get(false)
  if (cache == null) {
    console.info(`[trade_unlock] TraderDataCache 为空，跳过 ${persistentId}`)
    return null
  }
  let trader = cache.getTrader(persistentId)
  if (trader == null) {
    console.info(`[trade_unlock] 未找到持久商店 ${persistentId}`)
  }
  return trader
}

/**
 * 把某条交易上的 player_list 规则加入玩家白名单。
 * @returns {{matched:number, added:number, trades:number, rules:number}}
 */
function cdTradeUnlockForPlayer(player, id, item) {
  if (!(item instanceof Array)) item = [item]
  let result = { matched: 0, added: 0, trades: 0, rules: 0 }
  let dirty = false
  let trader = cdTradeUnlockFindTrader(id)
  if (trader == null) return result

  let count = trader.getTradeCount()
  result.trades = count
  for (let index = 0; index < count; index++) {
    let tradeData = trader.getTrade(index)
    if (tradeData == null) continue
    let rules = tradeData.getRules()
    for (let r = 0; r < rules.size(); r++) {
      let rule = rules.get(r)
      if (!(rule instanceof global.CDLightmansCurrencyApi.PlayerListing)) continue
      result.rules++
      // 逐物品匹配：命中任意一个就在这条交易上加白名单（单次即永久）。
      for (let m = 0; m < item.length; m++) {
        if (
          !cdTradeUnlockStackMatches(tradeData.getSellItem(0), item[m]) &&
          !cdTradeUnlockStackMatches(tradeData.getSellItem(1), item[m])
        ) continue
        result.matched++
        if (rule.addToWhitelist(player)) {
          dirty = true
          result.added++
        }
        break
      }
    }
  }
  if (dirty) trader.markTradesDirty()
  return result
}

function cdTradeUnlockReloadTraders() {
  let cache = global.CDLightmansCurrencyApi.TraderDataCache.TYPE.get(false)
  if (cache != null) cache.reloadPersistentTraders()
}

function cdTradeUnlockQuestCompleted(player, questId) {
  let file = global.CDStartupJavaClasses.$ServerQuestFile.INSTANCE
  if (file == null) return false
  let quest = file.getQuest(file.getID(questId))
  if (quest == null) return false
  // 1.21.1: getOrCreateTeamData 有 Entity/UUID 两个重载，Rhino 解析歧义；getTeamData(Player) 单重载。
  let teamData = file.getTeamData(player)
  if (!teamData.isPresent()) return false
  return teamData.get().isCompleted(quest)
}

// 科技相关物品商店（technology_help_trade，24 条）：
// 已排除无 player_list 规则的 create:blaze_cake、minecraft:chest；
// createnuclear:lead_ingot、rocketnautics_addon:desh_ingot 在本包任务书里没有对应
// 物品任务，无法映射，保持开放不锁。
// [任务 id, 商品 id]
const CD_TRADE_UNLOCK_TECH = [
  ['7D54AF3A775B6E9E', 'create:andesite_alloy'],
  ['7A608C48C3947975', 'create:brass_ingot'],
  ['027EEF0721C497D3', 'createmetallurgy:steel_ingot'],
  ['3A1374A5FCBE5558', 'create:electron_tube'],
  ['2C75BC13E58E3293', 'create:precision_mechanism'],
  ['7794F6910AF7591C', 'createdelightcore:bronze_ingot'],
  ['02FD263E4D2BFD82', 'createmetallurgy:obdurium_ingot'],
  ['256EC76BA5595E4C', 'createutilities:void_steel_ingot'],
  ['52CAEFBED4952D92', 'createaddition:electrum_ingot'],
  ['50B7170A5AAEBA8A', 'ae2:logic_processor'],
  ['1219B75C2EB5BDD3', 'ae2:calculation_processor'],
  ['555915045BD9EEC0', 'megacells:accumulation_processor'],
  ['5B0583F6E1474359', 'ae2:engineering_processor'],
  ['7781E14E3569EDC6', 'ae2:certus_quartz_crystal'],
  ['611F3C0D64351D0F', 'ae2:fluix_crystal'],
  ['6098CD2DFB98E121', 'ae2:annihilation_core'],
  ['3042E8CAEFF3F7CE', 'ae2:formation_core'],
  ['53F8AADD69D02613', 'northstar:titanium_ingot'],
  ['582C8B77BF5BCD41', 'northstar:martian_steel_ingot'],
  ['6F5A9597B7259915', 'createpropulsion:platinum_ingot'],
]

// 资源交易商店（resource_trader，10 条）：三个矿簇任务分别解锁一组商品。
// [任务 id, [商品 id...]]
const CD_TRADE_UNLOCK_RES = [
  [
    '63356DE1A41FB7E0',
    [
      'minecraft:copper_ingot',
      'minecraft:iron_ingot',
      'minecraft:coal',
      'createdelightcore:tin_ingot',
      'create:zinc_ingot',
    ],
  ],
  ['441F72B76AC3D7AC', ['minecraft:gold_ingot', 'minecraft:diamond', 'iceandfire:silver_ingot']],
  ['36114A8D5283E6E5', ['createmetallurgy:tungsten_ingot', 'minecraft:ancient_debris']],
]

// 诊断：一次性输出「任务 id → Quest 对象」的解析成功率。
let cdTradeUnlockResolveReported = false
function cdTradeUnlockReportResolve() {
  if (cdTradeUnlockResolveReported) return
  let file = global.CDStartupJavaClasses.$ServerQuestFile.INSTANCE
  if (file == null) return
  cdTradeUnlockResolveReported = true
  let all = []
  for (let i = 0; i < CD_TRADE_UNLOCK_TECH.length; i++) all.push(CD_TRADE_UNLOCK_TECH[i][0])
  for (let i = 0; i < CD_TRADE_UNLOCK_RES.length; i++) all.push(CD_TRADE_UNLOCK_RES[i][0])
  let ok = 0
  let failed = []
  for (let i = 0; i < all.length; i++) {
    if (file.getQuest(file.getID(all[i])) != null) ok++
    else failed.push(all[i])
  }
  console.info(
    `[trade_unlock] 任务映射解析 ${ok}/${all.length}` +
      (failed.length > 0 ? `，失败: ${failed.join(', ')}` : '')
  )
}

function cdTradeUnlockReconcile(player, verbose) {
  cdTradeUnlockReportResolve()
  let summary = { matched: 0, added: 0, trades: 0, rules: 0 }

  for (let i = 0; i < CD_TRADE_UNLOCK_TECH.length; i++) {
    let v = CD_TRADE_UNLOCK_TECH[i]
    if (!cdTradeUnlockQuestCompleted(player, v[0])) continue
    let r = cdTradeUnlockForPlayer(player, 'technology_help_trade', v[1])
    summary.matched += r.matched
    summary.added += r.added
    summary.trades = Math.max(summary.trades, r.trades)
    summary.rules += r.rules
  }

  for (let i = 0; i < CD_TRADE_UNLOCK_RES.length; i++) {
    let v = CD_TRADE_UNLOCK_RES[i]
    if (!cdTradeUnlockQuestCompleted(player, v[0])) continue
    let r = cdTradeUnlockForPlayer(player, 'resource_trader', v[1])
    summary.matched += r.matched
    summary.added += r.added
    summary.trades = Math.max(summary.trades, r.trades)
    summary.rules += r.rules
  }

  if (summary.added > 0) cdTradeUnlockReloadTraders()
  if (verbose || summary.added > 0) {
    console.info(
      `[trade_unlock] ${player.username}: 扫描交易 ${summary.trades} 条 / player_list 规则 ${summary.rules} 个 / 命中 ${summary.matched} / 新写入 ${summary.added}`
    )
  }
  return summary
}

// 事件注册放在函数体内：KubeJS 2101 的 Rhino 不允许脚本顶层块语句里出现 const，
// 函数体（含箭头函数体）不受限制。
function cdTradeUnlockRegisterEvents() {
  if (typeof FTBQuestsEvents === 'undefined' || !FTBQuestsEvents.completed) {
    console.warn('[trade_unlock] FTBQuestsEvents.completed 不可用，仅登录时补发白名单')
    return
  }
  // 科技店：每个任务解锁一件商品。
  CD_TRADE_UNLOCK_TECH.forEach((v) => {
    FTBQuestsEvents.completed(v[0], (e) => {
      let r = cdTradeUnlockForPlayer(e.player, 'technology_help_trade', v[1])
      if (r.added > 0) cdTradeUnlockReloadTraders()
    })
  })
  // 资源店：一个任务解锁一组商品。
  CD_TRADE_UNLOCK_RES.forEach((v) => {
    FTBQuestsEvents.completed(v[0], (e) => {
      let r = cdTradeUnlockForPlayer(e.player, 'resource_trader', v[1])
      if (r.added > 0) cdTradeUnlockReloadTraders()
    })
  })
}

cdTradeUnlockRegisterEvents()

// 登录补发：离线期间完成的任务在这里补齐。
PlayerEvents.loggedIn((e) => {
  cdTradeUnlockReconcile(e.player, true)
})
