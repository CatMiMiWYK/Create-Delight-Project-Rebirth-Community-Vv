//糖果洞穴
StartupEvents.modifyCreativeTab("alexscaves:candy_cavity", e => {
  e.remove([
    'alexscavesup:hot_chocolate_bottle'
  ])
})
StartupEvents.modifyCreativeTab("alexscaves:toxic_caves", e => {
  e.remove([
   'alexscavesup:nuclear_furnace_component',
  ])
})