// priority: 1000
// 把 minecraft:elytra 追加到创造模式「战斗」标签页，保证创造搜索能检索到该物品。
// 原版 1.21.1 只把鞘翅放在「工具与实用物品」页，本脚本只做追加，不改动原页面。
StartupEvents.modifyCreativeTab('minecraft:combat', (event) => {
  event.add(Item.of('minecraft:elytra'))
})
