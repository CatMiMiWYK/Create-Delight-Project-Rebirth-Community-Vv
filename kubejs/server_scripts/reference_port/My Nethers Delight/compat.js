ServerEvents.recipes(e => {
    const cutting = (input, outputs, path) => {
        e.recipes.farmersdelight.cutting(input, '#c:tools/knife',
            outputs.map((o) => typeof o === 'string'
                ? { id: o.replace(/^\d+x /, ''), count: parseInt((o.match(/^(\d+)x /) || [null, 1])[1]) }
                : { id: o.id, count: o.count || 1, chance: o.chance === undefined ? 1 : o.chance }))
            .id(`createdelightcore:mynethersdelight/compat/${path || input.split(':')[1]}`)
    }
    remove_recipes_id(e, [
        "mynethersdelight:cutting/ghasmati",
        "mynethersdelight:cutting/minced_strider"
    ])
    cutting("mynethersdelight:ghasta", [
        "mynethersdelight:ghasmati",
        { id: "mynethersdelight:ghasmati", count: 1, chance: 0.05 }
    ])
    cutting("mynethersdelight:strider_slice", [
        "2x mynethersdelight:minced_strider",
        "minecraft:string",
        { id: "minecraft:string", count: 2, chance: 0.5 }
    ])
})

BlockEvents.rightClicked(e => {
    const { player, block } = e;
    if (player.mainHandItem.hasTag("forge:tools/knives")) {
        if (block.id === "mynethersdelight:bread_loaf_block") {
            let prop = block.properties
            let bites = parseInt(prop.get("bites"))
            if (bites != 4) {
                prop.put("bites", (bites + 1).toString())
                block.set(block.id, prop)
            }
            else
                block.set("air")
            block.popItem("bakeries:sliced_toast")
            e.cancel()
        }
        else if (block.id === "mynethersdelight:bread_loaf_block") {
            let prop = block.properties
            let servings = parseInt(prop.get("servings"))
            if (servings != 0) {
                prop.put("servings", (servings - 1).toString())
                block.set(block.id, prop)
            }
            else
                block.set("air")
            block.popItem("bakeries:sliced_toast")
            e.cancel()
        }
    }
})
