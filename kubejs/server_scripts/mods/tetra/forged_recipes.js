// 锻造相关配方 —— 移植自 CDR 的 Tetra/recipe.js（该文件其余部分已由 recipes.js 覆盖）。
if (global.hasAllMods(['tetra', 'create', 'vintageimprovements', 'createaddition', 'createmetallurgy'])) {
  ServerEvents.recipes((event) => {
    const { create, createaddition, vintageimprovements } = event.recipes
    const forgedIngot = 'createdelightcore:forged_steel_ingot'
    const forgedSheet = 'createdelightcore:forged_steel_sheet'

    vintageimprovements
      .hammering('tetra:forged_mesh', forgedSheet)
      .id('createdelightcore:tetra/hammering/forged_mesh')

    // createaddition 的 rolling schema 在目标包里没有被其他脚本使用过，单独兜底，
    // 即使签名不匹配也不影响后面的配方注册。
    try {
      createaddition
        .rolling(forgedIngot, '2x tetra:forged_beam')
        .id('createdelightcore:tetra/rolling/forged_beam')
    } catch (err) {
      console.warn('[CD-Port] createaddition 滚压配方注册失败：' + err)
    }

    create
      .deploying('2x tetra:forged_bolt', ['tetra:forged_beam', forgedSheet])
      .id('createdelightcore:tetra/deploying/forged_bolt')

    create
      .crushing('2x tetra:metal_scrap', forgedIngot)
      .id('createdelightcore:tetra/crushing/metal_scrap_from_forged_steel')

    event
      .shaped('tetra:forged_container', ['AAA', 'A A', 'AAA'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_container')

    event
      .shaped('3x tetra:forged_pillar', ['A', 'A', 'A'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_pillar')

    event
      .shaped('2x tetra:forged_platform', ['AAA', 'AAA'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_platform')

    event
      .shaped('3x tetra:forged_platform_slab', ['AAA'], { A: 'tetra:forged_platform' })
      .id('createdelightcore:tetra/crafting/forged_platform_slab')

    event
      .shaped('4x tetra:forged_wall', ['AA', 'AA'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_wall')
  })
}
