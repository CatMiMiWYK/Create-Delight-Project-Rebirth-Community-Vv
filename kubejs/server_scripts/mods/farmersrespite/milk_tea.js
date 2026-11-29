// priority: 0
// 移植自 Create-Delight-Remake 的奶茶标签与 Create Cafe 奶茶配方
// 1.21.1 适配：标签统一 #c:；#neapolitan / #culturaldelights 仍为模组自带标签
ServerEvents.tags("item", e => {
    e.add("c:fruits/durian", [
        "fruitsdelight:durian_flesh"
    ])
    e.add("c:fruits/apple", [
        "minecraft:apple"
    ])
    e.add("c:fruits/pumpkin_slice", [
        "farmersdelight:pumpkin_slice"
    ])
    e.add("c:fruits/sweet_berries", [
        "minecraft:sweet_berries"
    ])
    e.add("c:fruits/melon_slice", [
        "minecraft:melon_slice"
    ])
    e.add("c:cafe/oreo_crushed", [
        "createcafe:oreo_crushed"
    ])
})

ServerEvents.recipes(e => {
    remove_recipes_id(e, [
        "createcafe:mixing/vanilla_tea_mixing2",
        "createcafe:mixing/avocado_tea_mixing3"
    ])
    let milk_teas = [
        ["#c:fruits/fig", "farmersrespite:green_tea", "createcafe:fig_tea"],
        ["#c:fruits/grape", "farmersrespite:green_tea", "createcafe:grape_tea"],
        ["#c:fruits/blood_orange", "farmersrespite:green_tea", "createcafe:blood_tea"],
        ["#c:fruits/pineapple", "farmersrespite:green_tea", "createcafe:pineapple_tea"],
        ["#c:fruits/apple", "farmersrespite:green_tea", "createcafe:apple_tea"],
        ["#c:fruits/lemon", "farmersrespite:green_tea", "createcafe:lemon_tea"],
        ["#c:fruits/melon_slice", "farmersrespite:green_tea", "createcafe:watermelon_tea"],
        ["#c:fruits/lime", "farmersrespite:green_tea", "createcafe:lime_tea"],
        ["#c:fruits/pumpkin_slice", "farmersrespite:yellow_tea", "createcafe:pumpkin_tea"],
        ["#c:fruits/kiwi", "farmersrespite:yellow_tea", "createcafe:kiwi_tea"],
        ["#c:fruits/orange", "farmersrespite:yellow_tea", "createcafe:orange_tea"],
        ["#c:fruits/persimmon", "farmersrespite:yellow_tea", "createcafe:persimmon_tea"],
        ["#c:fruits/lychee", "farmersrespite:yellow_tea", "createcafe:lychee_tea"],
        ["#c:fruits/durian", "farmersrespite:yellow_tea", "createcafe:durian_tea"],
        ["#neapolitan:vanilla", "farmersrespite:black_tea", "createcafe:vanilla_tea"],
        ["#culturaldelights:avocados", "farmersrespite:black_tea", "createcafe:avocado_tea"],
        ["#c:fruits/mango", "farmersrespite:black_tea", "createcafe:mango_tea"],
        ["#c:fruits/peach", "farmersrespite:black_tea", "createcafe:peach_tea"],
        ["#c:fruits/blueberry", "farmersrespite:black_tea", "createcafe:blueberry_tea"],
        ["#c:fruits/sweet_berries", "farmersrespite:black_tea", "createcafe:sweetberry_tea"],
        ["#c:fruits/banana", "farmersrespite:black_tea", "createcafe:banana_tea"],
        ["#c:fruits/cherry", "farmersrespite:black_tea", "createcafe:cherry_tea"],
        ["#c:cafe/oreo_crushed", "farmersrespite:black_tea", "createcafe:oreo_tea"],
        ["#c:chorus_fruits", "farmersrespite:black_tea", "create_central_kitchen:chorus_fruit_milk_tea"],
        ["#c:fruits/strawberry", "farmersrespite:black_tea", "createcafe:strawberry_tea"],
        ["#c:fruits/pomegranate", "farmersrespite:black_tea", "createcafe:pomegranate_tea"],
        ["#c:fruits/coconut", "farmersrespite:black_tea", "createcafe:coconut_tea"],
    ]
    milk_teas.forEach(milk_tea => {
        e.recipes.create.mixing(
            Fluid.of(milk_tea[2], 500),
            [
                milk_tea[0],
                "minecraft:sugar",
                FluidIngredients("c:milk", 200),
                Fluid.of(milk_tea[1], 100)
            ]
        ).id(`createcafe:mixing/${milk_tea[2].split(":")[1]}_mixing`)
    })
})
