// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/encase.js（Credit to 史莱姆li）。
// 按住 Alt 时，用外壳/扳手右键可以沿整条传送带或传动杆连锁套壳 / 拆壳。
//
// 1.21.1 / Create 6.0.10 适配：
//   - global.CDServerJavaClasses.* 改成本包 01_java_classes.js 里的 $BeltBlock / $BeltBlockEntity / $ShaftBlock / $BeltCasingType
//   - 枚举比较统一转大写，避免 BeltPart / BeltSlope 常量大小写差异
//   - 客户端 Alt 状态由 client_scripts/encase.js 发来（通道 isPlayerAltDown）
const beltCasing = ['create:brass_casing', 'create:andesite_casing', 'create:wrench'];

const shaftCasingType = {
  'create:brass_casing': 'create:brass_encased_shaft',
  'create:andesite_casing': 'create:andesite_encased_shaft',
};
const beltCasingType = {
  'create:brass_casing': 'BRASS',
  'create:andesite_casing': 'ANDESITE',
  'create:wrench': 'NONE',
};

function cdEnumName(value) {
  return String(value).toUpperCase();
}

function cdApplyBeltCasing(beltBlock, casingName) {
  let CasingType = global.CDStartupJavaClasses.$BeltCasingType;
  let BeltBlockEntity = global.CDStartupJavaClasses.$BeltBlockEntity;
  if (CasingType == null || BeltBlockEntity == null) return;
  if (!(beltBlock.entity instanceof BeltBlockEntity)) return;
  beltBlock.entity.setCasingType(CasingType[casingName]);
}

NetworkEvents.dataReceived('isPlayerAltDown', (event) => {
  event.player.persistentData.Alt = event.data.Alt;
});

// 传送带连锁套壳 / 拆壳
BlockEvents.rightClicked('create:belt', (event) => {
  if (event.player == null) return;
  if (event.player.isShiftKeyDown()) return;
  if (!event.player.persistentData.Alt) return;

  let heldId = event.item.id;
  if (!beltCasing.some((i) => i == heldId)) return;

  let BeltBlock = global.CDStartupJavaClasses.$BeltBlock;
  if (BeltBlock == null) return;

  event.player.swing();
  let limit = 32;
  let block = event.block;
  let blockState = block.blockState;

  let part = cdEnumName(blockState.getValue(BeltBlock.PART));
  let facing = String(blockState.getValue(BeltBlock.HORIZONTAL_FACING));
  let slope = cdEnumName(blockState.getValue(BeltBlock.SLOPE));

  let vertical = slope == 'VERTICAL';
  let toEndVec = [0, 0, 0];
  let toStartVec = [0, 0, 0];

  if (vertical) {
    toEndVec[1] = 1;
    toStartVec[1] = -1;
  } else {
    switch (facing) {
      case 'east':
        toEndVec[0] = 1;
        toStartVec[0] = -1;
        break;
      case 'west':
        toEndVec[0] = -1;
        toStartVec[0] = 1;
        break;
      case 'south':
        toEndVec[2] = 1;
        toStartVec[2] = -1;
        break;
      case 'north':
        toEndVec[2] = -1;
        toStartVec[2] = 1;
        break;
    }
    if (slope != 'HORIZONTAL') {
      if (slope == 'UPWARD') {
        toEndVec[1] = 1;
        toStartVec[1] = -1;
      } else if (slope == 'DOWNWARD') {
        toEndVec[1] = -1;
        toStartVec[1] = 1;
      }
    }
  }

  let casingName = beltCasingType[heldId];

  // 往末端方向走
  if (part != 'END') {
    let pos = [0, 0, 0];
    for (let i = 0; i < limit; i++) {
      pos[0] += toEndVec[0];
      pos[1] += toEndVec[1];
      pos[2] += toEndVec[2];
      let next = block.offset(pos[0], pos[1], pos[2]);
      if (next.id != 'create:belt') break;
      cdApplyBeltCasing(next, casingName);
      if (cdEnumName(next.blockState.getValue(BeltBlock.PART)) == 'END') break;
    }
  }

  // 往起始端方向走
  if (part != 'START') {
    let pos = [0, 0, 0];
    for (let i = 0; i < limit; i++) {
      pos[0] += toStartVec[0];
      pos[1] += toStartVec[1];
      pos[2] += toStartVec[2];
      let next = block.offset(pos[0], pos[1], pos[2]);
      if (next.id != 'create:belt') break;
      cdApplyBeltCasing(next, casingName);
      if (cdEnumName(next.blockState.getValue(BeltBlock.PART)) == 'START') break;
    }
  }
});

// 传动杆连锁套壳
BlockEvents.rightClicked('create:shaft', (event) => {
  if (event.player == null) return;
  if (event.player.isShiftKeyDown()) return;
  if (!event.player.persistentData.Alt) return;

  let heldId = event.item.id;
  if (!beltCasing.some((i) => i == heldId)) return;
  let targetId = shaftCasingType[heldId];
  if (targetId == null) return;

  let ShaftBlock = global.CDStartupJavaClasses.$ShaftBlock;
  if (ShaftBlock == null) return;

  event.player.swing();
  let limit = 64;
  let block = event.block;
  let axis = cdEnumName(block.blockState.getValue(ShaftBlock.AXIS));

  let vec = [0, 0, 0];
  switch (axis) {
    case 'X':
      vec[0] = 1;
      break;
    case 'Y':
      vec[1] = 1;
      break;
    case 'Z':
      vec[2] = 1;
      break;
  }

  cdChainShaft(event, block, vec, -1, axis, ['create:shaft', targetId], targetId, limit);
  cdChainShaft(event, block, vec, 1, axis, ['create:shaft', targetId], targetId, limit);
});

// 传动杆连锁拆壳（黄铜）
blockUncase('create:brass_encased_shaft');
// 传动杆连锁拆壳（安山）
blockUncase('create:andesite_encased_shaft');

// 沿一个方向把整条传动杆换成 targetId。
// acceptIds：链条上允许出现的方块 id（套壳时同时接受裸杆和已套壳杆，拆壳时只接受同种已套壳杆）
function cdChainShaft(event, block, vec, sign, axis, acceptIds, placeId, limit) {
  let ShaftBlock = global.CDStartupJavaClasses.$ShaftBlock;
  let pos = [0, 0, 0];
  for (let i = 0; i < limit; i++) {
    pos[0] += vec[0] * sign;
    pos[1] += vec[1] * sign;
    pos[2] += vec[2] * sign;
    let next = block.offset(pos[0], pos[1], pos[2]);
    if (!acceptIds.some((id) => id == next.id)) break;
    if (cdEnumName(next.blockState.getValue(ShaftBlock.AXIS)) != axis) break;
    event.level.runCommandSilent(
      `/setblock ${next.pos.x} ${next.pos.y} ${next.pos.z} ${placeId}[axis=${axis.toLowerCase()}]`
    );
  }
}

function blockUncase(encasedId) {
  BlockEvents.rightClicked(encasedId, (event) => {
    if (event.player == null) return;
    if (!event.player.isShiftKeyDown()) return;
    if (event.item.id != 'create:wrench') return;
    if (!event.player.persistentData.Alt) return;

    let ShaftBlock = global.CDStartupJavaClasses.$ShaftBlock;
    if (ShaftBlock == null) return;

    event.player.swing();
    let limit = 64;
    let block = event.block;
    let axis = cdEnumName(block.blockState.getValue(ShaftBlock.AXIS));

    let vec = [0, 0, 0];
    switch (axis) {
      case 'X':
        vec[0] = 1;
        break;
      case 'Y':
        vec[1] = 1;
        break;
      case 'Z':
        vec[2] = 1;
        break;
    }

    cdChainShaft(event, block, vec, -1, axis, [encasedId], 'create:shaft', limit);
    cdChainShaft(event, block, vec, 1, axis, [encasedId], 'create:shaft', limit);
  });
}
