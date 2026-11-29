// 移植自参考包 1.20.1 kubejs/client_scripts/network.js 的 Alt 键部分（配合 server_scripts/Custom/encase.js）。
// 1.21.1 适配：
//   - Client.isAltDown() 对应 KubeJS 2101 的 MinecraftClientKJS#isAltDown
//   - 参考包用 forge:block_reach 属性算触及距离，1.21 改名 minecraft:player.block_interaction_range，这里直接给固定 6 格
const Encasable = ['create:shaft', 'create:belt'];
const Uncasingable = [
  'create:brass_encased_shaft',
  'create:andesite_encased_shaft',
  'create:shaft',
  'create:belt',
];
const beltCasingItems = ['create:brass_casing', 'create:andesite_casing'];

let cdWasAltDown = false;

PlayerEvents.tick((event) => {
  let isAltDown = Client.isAltDown();
  if (isAltDown != cdWasAltDown) {
    event.player.sendData('isPlayerAltDown', { Alt: isAltDown });
    cdWasAltDown = isAltDown;
  }

  if (event.level.time % 10 != 0) return;

  let item = event.player.mainHandItem;
  let viewBlock = event.player.rayTrace(6, true).block;
  let isCasing = item != null && beltCasingItems.some((i) => i == item.id);
  let isEncasable = viewBlock != null && Encasable.some((i) => i == viewBlock.id);
  let isUncasingable = viewBlock != null && Uncasingable.some((i) => i == viewBlock.id);

  if (!isAltDown) {
    if (isCasing && isEncasable) {
      event.player.setStatusMessage(Text.translate('message.createdelight.chained_casing'));
      return;
    }
    if (item != null && item.id == 'create:wrench' && isUncasingable) {
      event.player.setStatusMessage(Text.translate('message.createdelight.chained_uncasing'));
    }
  }
});
