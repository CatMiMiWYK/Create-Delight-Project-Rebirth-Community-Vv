// priority: 0
// 移植自 Create-Delight-Remake 的咖啡链
// 1.21.1 适配说明：
//   - createdelightcore 未注册 americano_fluid，原 1.20.1 的美式咖啡搅拌配方跳过
//   - ratatouille 无 KubeJS 插件，原 baking 配方改由 blast_and_smelting 承担
ServerEvents.recipes(e => {
    remove_recipes_id(e, [
        "create_central_kitchen:mixing/coffee",
        "create_central_kitchen:filling/coffee",
        "farmersrespite:brewing/coffee_from_water",
        "farmersrespite:filling/coffee",
        "farmersrespite:filling/long_coffee",
        "farmersrespite:brewing/long_coffee_from_coffee",
        "farmersrespite:filling/strong_coffee",
        "farmersrespite:brewing/strong_coffee_from_coffee",
        "farmersrespite:emptying/coffee",
        "farmersrespite:emptying/long_coffee",
        "farmersrespite:emptying/strong_coffee",
        "farmersrespite:milling/coffee_beans",
        "farmersrespite:coffee_beans_sack"
    ])

    // 袋装咖啡豆
    e.shapeless("farmersrespite:coffee_beans_sack", ["9x createcafe:roasted_coffee_beans"])
        .id("createdelightcore:coffee_beans_sack")
    e.shapeless("9x createcafe:roasted_coffee_beans", ["farmersrespite:coffee_beans_sack"])
        .id("createdelightcore:coffee_beans")

    // 焙烧咖啡豆
    blast_and_smelting(e, 'createcafe:coffee_beans', 'createcafe:roasted_coffee_beans', 0.7, 100)
})
