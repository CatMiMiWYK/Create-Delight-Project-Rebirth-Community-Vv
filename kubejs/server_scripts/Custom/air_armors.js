// 移植自参考包 1.20.1 kubejs/server_scripts/Custom/air_armors.js。
// 空气护甲：皮革护甲 + 量子纠缠奇点，走 vintageimprovements 加压锅（superheated）。
// 1.21.1 适配：
//   - createdelight:air_* -> createdelightcore:air_*
//   - 参考包给输出挂 {Damage:0, Unbreakable:1}，1.21 里 Unbreakable 已从 NBT 改成组件，直接不写
//   - pressurizing 用原始 JSON（schema 以 jar 内 json 为准），避免 builder 参数顺序歧义
ServerEvents.recipes((event) => {
  if (!global.hasAllMods(['createdelightcore', 'vintageimprovements', 'ae2'])) return;

  ['helmet', 'chestplate', 'leggings', 'boots'].forEach((slot) => {
    event
      .custom({
        type: 'vintageimprovements:pressurizing',
        ingredients: [
          { item: `minecraft:leather_${slot}` },
          { item: 'ae2:quantum_entangled_singularity' },
          { item: 'ae2:quantum_entangled_singularity' },
        ],
        results: [{ id: `createdelightcore:air_${slot}`, count: 1 }],
        processing_time: 400,
        heat_requirement: 'superheated',
      })
      .id(`createdelightcore:air_${slot}`);
  });
});
