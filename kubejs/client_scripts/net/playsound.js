// 客户端音效通道，移植自参考包 1.20.1 kubejs/client_scripts/network.js。
// 服务端调用 player.sendData('kubejs_player_playsound', { soundEvent: 'minecraft:xxx' })，
// 客户端收到后只给自己播一次，避免全服广播。
//
// 1.21.1 适配：
//   - KubeJS 2101 的 PlayerKJS 没有 playSound(String) 便利方法，改成
//     SoundEvent.createVariableRangeEvent(ResourceLocation.parse(id)) + Player#playSound(SoundEvent, vol, pitch)
//   - 参考包里有直接写 "block.honey_block.place" 这种省略命名空间的 id，这里补上 minecraft: 前缀

NetworkEvents.dataReceived('kubejs_player_playsound', (event) => {
  try {
    if (event.player == null || event.data == null) return;

    let id = String(event.data.soundEvent == null ? event.data.getString('soundEvent') : event.data.soundEvent);
    if (id == null || id.length === 0) return;
    if (!id.includes(':')) id = 'minecraft:' + id;

    const SoundEvent = Java.loadClass('net.minecraft.sounds.SoundEvent');
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

    event.player.playSound(SoundEvent.createVariableRangeEvent(ResourceLocation.parse(id)), 1.0, 1.0);
  } catch (err) {
    console.warn('[CD-Port] 客户端音效播放失败：' + err);
  }
});
