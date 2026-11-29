// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/pipe.js（Credit to 史莱姆li）。
// 空手右键机械动力流体管道：开/关这个面的接口；按住 Shift 操作对面。
//
// 1.21.1 适配：
//   - 参考包用的 event.block.properties、event.facing、BlockProperties 全局、$Boolean 在 1.21 都不可用
//     这里改成 blockState.getBlock().getStateDefinition().getProperty(name) 取六个方向属性
//   - 落块沿用本包 encase.js 已验证的 /setblock 写法，避开 BlockState.setValue 的泛型重载
//   - 1.21 的 playSound 不再接受字符串 id，改用 SoundEvent 实例（失败也只是没声音，不影响功能）

const cdPipeFaces = ['north', 'east', 'south', 'west', 'up', 'down'];
const cdPipeOpposite = {
  north: 'south',
  south: 'north',
  east: 'west',
  west: 'east',
  up: 'down',
  down: 'up',
};

function cdPipePlaySound(level, pos) {
  try {
    const SoundEvent = Java.loadClass('net.minecraft.sounds.SoundEvent');
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    const SoundSource = Java.loadClass('net.minecraft.sounds.SoundSource');
    const sound = SoundEvent.createVariableRangeEvent(
      ResourceLocation.parse('minecraft:block.copper.place')
    );
    level.playSound(null, pos.x, pos.y, pos.z, sound, SoundSource.BLOCKS, 0.6, 1.2);
  } catch (e) {
    // 音效失败不影响切换逻辑
  }
}

BlockEvents.rightClicked('create:fluid_pipe', (event) => {
  if (event.player == null) return;
  if (event.item.id != 'minecraft:air') return;
  if (String(event.hand) != 'MAIN_HAND') return;

  const blockState = event.block.blockState;
  const pos = event.block.pos;
  const clicked = event.facing;
  if (clicked == null) return;

  let face = String(clicked).toLowerCase();
  if (event.player.isShiftKeyDown()) face = cdPipeOpposite[face];
  if (face == null) return;

  const definition = blockState.getBlock().getStateDefinition();
  const open = {};
  let openCount = 0;

  cdPipeFaces.forEach((name) => {
    const property = definition.getProperty(name);
    const value = property != null && String(blockState.getValue(property)) == 'true';
    open[name] = value;
    if (value) openCount++;
  });

  // 管道至少要保留两个接口，否则等于把管道拆成孤块
  if (openCount <= 2 && open[face]) {
    event.player.setStatusMessage(Text.translate('message.createdelight.pipe').red());
    return;
  }

  open[face] = !open[face];
  const stateString = cdPipeFaces.map((name) => `${name}=${open[name]}`).join(',');

  event.player.swing();
  cdPipePlaySound(event.level, pos);
  event.level.runCommandSilent(
    `/setblock ${pos.x} ${pos.y} ${pos.z} create:fluid_pipe[${stateString}]`
  );
});
