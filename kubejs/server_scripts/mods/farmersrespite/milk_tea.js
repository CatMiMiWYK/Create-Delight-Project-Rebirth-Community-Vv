// 移植自 Create-Delight-Remake 的奶茶标签与 Create Cafe 奶茶配方。
// 1.21.1 适配：
//   - 标签统一 #c:；#neapolitan / #culturaldelights 仍为模组自带标签
//   - create:mixing 在 Create 6.0.10 的 ingredients 是 either<sized_fluid_ingredient, ingredient>[]，
//     jar 自带配方（data/create/recipe/mixing/tea.json）的流体写法是
//     {"type":"neoforge:single","fluid":"...","amount":250} / {"type":"neoforge:tag","tag":"c:milk","amount":250}。
//     旧脚本用 "200 minecraft:milk" 这种字符串写法，1.21.1 会被当成 Ingredient 解析失败
//     （日志里十几条 Failed to create a 'create:mixing' 就是它），所以这里直接用 event.custom 写原始 JSON。
// 1.21.1 的 c:fruits/* 只有 apple / banana / berry / grape(s) / lemon / coffee 这几个是公共标签，
// 其余全靠这里补；不补的话配方里是空标签，奶茶做不出来。物品 id 逐个按 440 jar 索引核对。
ServerEvents.tags("item", e => {
    const add = (tag, items) => {
        const exist = items.filter((id) => global.itemExists(id));
        if (exist.length > 0) {
            e.add(tag, exist);
        }
    };
    add("c:fruits/durian", ["fruitsdelight:durian_flesh"]);
    add("c:fruits/apple", ["minecraft:apple"]);
    add("c:fruits/pumpkin_slice", ["farmersdelight:pumpkin_slice"]);
    add("c:fruits/sweet_berries", ["minecraft:sweet_berries"]);
    add("c:fruits/melon_slice", ["minecraft:melon_slice"]);
    add("c:fruits/fig", ["fruitsdelight:fig"]);
    add("c:fruits/blood_orange", ["createcafe:blood_orange"]);
    add("c:fruits/pineapple", ["fruitsdelight:pineapple", "pineapple_delight:pineapple"]);
    add("c:fruits/lime", ["collectorsreap:lime"]);
    add("c:fruits/kiwi", ["fruitsdelight:kiwi"]);
    add("c:fruits/orange", ["fruitsdelight:orange", "bountifulfares:orange"]);
    add("c:fruits/persimmon", ["fruitsdelight:persimmon"]);
    add("c:fruits/lychee", ["fruitsdelight:lychee"]);
    add("c:fruits/mango", ["fruitsdelight:mango"]);
    add("c:fruits/peach", ["fruitsdelight:peach"]);
    add("c:fruits/blueberry", ["fruitsdelight:blueberry"]);
    add("c:fruits/cherry", ["vinery:cherry"]);
    add("c:fruits/strawberry", ["neapolitan:strawberries"]);
    add("c:fruits/pomegranate", ["collectorsreap:pomegranate"]);
    add("c:fruits/coconut", ["bountifulfares:coconut", "crabbersdelight:coconut"]);
    add("c:chorus_fruits", ["minecraft:chorus_fruit"]);
    add("c:cafe/oreo_crushed", ["createcafe:oreo_crushed"]);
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
        ["#c:fruits/strawberry", "farmersrespite:black_tea", "createcafe:strawberry_tea"],
        ["#c:fruits/pomegranate", "farmersrespite:black_tea", "createcafe:pomegranate_tea"],
        ["#c:fruits/coconut", "farmersrespite:black_tea", "createcafe:coconut_tea"],
    ]
    milk_teas.forEach(milk_tea => {
        const fluid = milk_tea[2].split(":")[1]
        e.custom({
            type: "create:mixing",
            ingredients: [
                port_ingredient(milk_tea[0]),
                { item: "minecraft:sugar" },
                FluidIngredients("c:milk", 200),
                { type: "neoforge:single", fluid: milk_tea[1], amount: 100 }
            ],
            results: [{ amount: 500, id: milk_tea[2] }]
        }).id(`createcafe:mixing/${fluid}_mixing`)
    })

    // 原参考包还有一条冰沙奶茶（create_central_kitchen:chorus_fruit_milk_tea），
    // 本包没有这个流体（旧日志里有 "Fluid ... does not exist"），确认存在再补。
    if (global.fluidExists("create_central_kitchen:chorus_fruit_milk_tea")) {
        e.custom({
            type: "create:mixing",
            ingredients: [
                port_ingredient("#c:chorus_fruits"),
                { item: "minecraft:sugar" },
                FluidIngredients("c:milk", 200),
                { type: "neoforge:single", fluid: "farmersrespite:black_tea", amount: 100 }
            ],
            results: [{ amount: 500, id: "create_central_kitchen:chorus_fruit_milk_tea" }]
        }).id("createcafe:mixing/chorus_fruit_milk_tea_mixing")
    }
})
