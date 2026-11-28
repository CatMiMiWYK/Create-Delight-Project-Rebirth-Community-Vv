// 洞穴传送门：改用 Custom Portal API ReForged（cpapireforged-neo-1.21.1-1.2.2）
// 参照参考包 Create-Delight-Remake/kubejs/startup_scripts/custom_portal.js；
// 1.21.1 续作保持原包名与类名：net.kyrptonaught.customportalapi.api.CustomPortalBuilder
// 原始洞穴：create:limestone 框架 + minecraft:bone 点亮 + tint(161,119,51)
// 糖果龋洞：alexscavesup:candy_cane_block 框架 + create_confectionery:caramel 流体点亮 + tint(216,131,51)
StartupEvents.postInit(() => {
  const RL = Java.loadClass('net.minecraft.resources.ResourceLocation');
  const Registry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const CustomPortalBuilder = Java.loadClass(
    'net.kyrptonaught.customportalapi.api.CustomPortalBuilder'
  );

  CustomPortalBuilder.beginPortal()
    .frameBlock(RL.fromNamespaceAndPath('create', 'limestone'))
    .destDimID(RL.fromNamespaceAndPath('createdelightcore', 'primordial_caves_dimension'))
    .lightWithItem(Registry.ITEM.get(RL.fromNamespaceAndPath('minecraft', 'bone')))
    .tintColor(161, 119, 51)
    .registerPortal();

  CustomPortalBuilder.beginPortal()
    .frameBlock(RL.fromNamespaceAndPath('alexscavesup', 'candy_cane_block'))
    .destDimID(RL.fromNamespaceAndPath('createdelightcore', 'candy_cavity_dimension'))
    .lightWithFluid(Registry.FLUID.get(RL.fromNamespaceAndPath('create_confectionery', 'caramel')))
    .tintColor(216, 131, 51)
    .registerPortal();
});
