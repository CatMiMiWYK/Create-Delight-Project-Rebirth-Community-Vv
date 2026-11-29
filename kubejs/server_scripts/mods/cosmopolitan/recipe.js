// 移植自参考包 Cosmopolitan/recipe.js（499 行）。
// 1.21.1 适配要点：
//   - createdelight: -> createdelightcore:，alexscaves: -> alexscavesup:，#forge: -> #c:
//   - 口味变体从旧 NBT 改成数据组件（minecraft:custom_data），见 Item.of 的第二参数
//   - create_new_age、create_dragons_plus、create_confectionery、create_bic_bit 本包未安装，
//     对应步骤或配方按不可用处理（详见各处注释）
//   - farmersdelight 在 1.21.1 没有 KubeJS 插件，厨锅配方走 event.custom 原始 JSON
if (global.hasMod('cosmopolitan') && global.hasMod('create')) {
  ServerEvents.recipes((event) => {
    const { create } = event.recipes;

    // 厨锅配方：1.21.1 字段为 ingredients / result{count,id} / experience / cookingtime / container{id,count}
    // 原始 JSON 不认 "2x xxx" 这种数量写法，先拆成 { item, count } / { tag, count }
    const fdIngredient = (value) => {
      const raw = String(value).trim();
      const matched = raw.match(/^(\d+)x\s+(.+)$/);
      const count = matched ? parseInt(matched[1], 10) : 1;
      const target = matched ? matched[2] : raw;
      const base = target.startsWith('#') ? { tag: target.slice(1) } : { item: target };
      if (count > 1) base.count = count;
      return base;
    };

    const fdCooking = (output, ingredients, experience, cookingtime, container, id) => {
      const json = {
        type: 'farmersdelight:cooking',
        experience: experience,
        ingredients: ingredients.map(fdIngredient),
        result: { count: 1, id: output },
      };
      if (cookingtime) json.cookingtime = cookingtime;
      if (container) json.container = { count: 1, id: container };
      event.custom(json).id(id);
    };

    // ------------------------------------------------------------------
    // 一、移除参考包列出的原配方
    // ------------------------------------------------------------------
    remove_recipes_id(event, [
      'cosmopolitan:create/pressing/wafer_cone',
      'cosmopolitan:farmersdelight/frying/potato_pancakes_from_deep_frying',
      'cosmopolitan:farmersdelight/cutting/fern',
      'cosmopolitan:lush_confiture_bottle_from_glass_bottle',
      'cosmopolitan:general/gulime',
      'cosmopolitan:farmersdelight/jelly_roll',
      'cosmopolitan:farmersdelight/chocolate_roll_from_chocolate',
      'cosmopolitan:farmersdelight/ink_roll',
      'cosmopolitan:neapolitan/classic_ice_cream_from_apple',
      'cosmopolitan:neapolitan/classic_ice_cream',
      'neapolitan:mixed/neapolitan_ice_cream',
      'neapolitan:mixed/neapolitan_ice_cream_from_vanilla',
      'collectorsreap:food/sunny_ice_cream_from_vanilla',
      'collectorsreap:food/sunny_ice_cream',
      'cosmopolitan:neapolitan/seasonals/seasonal_ice_cream',
      'cosmopolitan:neapolitan/seasonals/seasonal_ice_cream_from_pumpkin',
      'cosmopolitan:neapolitan/neapolitan_ice_cream_sandwich',
      'cosmopolitan:neapolitan/classic_ice_cream_sandwich',
      'cosmopolitan:neapolitan/seasonals/seasonal_ice_cream_sandwich',
      'cosmopolitan:general/wafer',
      'cosmopolitan:neapolitan/xfarmersdelight/ice_cream_float',
      'cosmopolitan:filling/create/ice_cream_float',
      'cosmopolitan:general/snow_cone',
      'cosmopolitan:farmersdelight/cooking/lush_confiture_bottle',
      'createdelightcore:mixing/flowing_lush_confiture_jello',
      'cosmopolitan:farmersdelight/chocolate_roll',
      'cosmopolitan:brewinandchewin/fermenting/saccharine_rum_from_molasses',
      'cosmopolitan:organic_compost_from_dirt',
      'cosmopolitan:general/block/copper_frozen_dessert_tub',
      'cosmopolitan:general/block/iron_frozen_dessert_tub',
      'cosmopolitan:general/smithing/netherite_frozen_dessert_tub_from_copper',
      'cosmopolitan:general/smithing/netherite_frozen_dessert_tub_from_iron',
    ]);
    remove_recipes_type(event, ['cosmopolitan:tub_injecting']);

    // ------------------------------------------------------------------
    // 二、输入 / 输出替换
    // ------------------------------------------------------------------
    event.replaceInput({ mod: 'cosmopolitan' }, '#c:crops/wheat', '#c:flour');
    event.replaceInput({ id: 'minecraft:paper' }, 'cosmopolitan:bagasse', 'minecraft:bamboo');
    // 糖蜜瓶与甜菜汤厨锅配方都是 3x 甜菜根，容器不同仍会互相抢配方
    event.replaceInput(
      { id: 'cosmopolitan:farmersdelight/cooking/molasses_bottle_from_beetroot' },
      '#c:crops/beetroot',
      'someassemblyrequired:chopped_beetroot'
    );
    event.replaceOutput(
      { mod: 'cosmopolitan' },
      'cosmopolitan:chorus_fruit_popsicle',
      'ends_delight:chorus_fruit_popsicle'
    );

    event.remove({
      type: 'create:sequenced_assembly',
      output: [
        'cosmopolitan:classic_ice_cream',
        'cosmopolitan:seasonal_ice_cream',
        'neapolitan:neapolitan_ice_cream',
      ],
    });
    event.remove({
      output: [
        'cosmopolitan:bagel',
        'createdelightcore:lucuma_ice_cream_cone',
        'createdelightcore:pink_dragon_fruit_ice_cream_cone',
        'createdelightcore:sunny_ice_cream_sandwich',
        'cosmopolitan:collective_ice_cream',
        'cosmopolitan:collective_ice_cream_sandwich',
        'cosmopolitan:delightful_ice_cream',
        'cosmopolitan:delightful_ice_cream_sandwich',
        'cosmopolitan:exquisite_ice_cream',
        'cosmopolitan:exquisite_ice_cream_sandwich',
        'cosmopolitan:lucuma_ice_cream_cone',
        'cosmopolitan:pink_dragon_fruit_ice_cream_cone',
        'cosmopolitan:sunny_ice_cream_sandwich',
        'cosmopolitan:neapolitan_ice_cream_bagel',
      ],
    });

    // ------------------------------------------------------------------
    // 三、混合冰淇淋（碗 / 三明治）
    // ------------------------------------------------------------------
    const mixedIceCream = (bowl, sandwich, scoop1, scoop2, scoop3) => {
      // 参考包里存在但本包未定义的冰淇淋球，跳过整组，避免产出无法合成的物品
      if (![bowl, sandwich, scoop1, scoop2, scoop3].every((id) => global.itemExists(id))) {
        return;
      }

      const bowlPath = bowl.split(':')[1];
      const sandwichPath = sandwich.split(':')[1];

      const bowlIner = 'minecraft:bowl';
      create
        .sequenced_assembly(bowl, bowlIner, [
          create.deploying(bowlIner, [bowlIner, scoop1]),
          create.deploying(bowlIner, [bowlIner, scoop2]),
          create.deploying(bowlIner, [bowlIner, scoop3]),
        ])
        .loops(1)
        .transitionalItem(bowlIner)
        .id(`createdelightcore:create/sequenced_assembly/${bowlPath}`);
      event
        .shapeless(bowl, ['minecraft:bowl', scoop1, scoop2, scoop3])
        .id(`createdelightcore:shapeless/${bowlPath}`);

      const waferIner = 'cosmopolitan:wafer';
      create
        .sequenced_assembly(`2x ${sandwich}`, waferIner, [
          create.deploying(waferIner, [waferIner, scoop1]),
          create.deploying(waferIner, [waferIner, scoop2]),
          create.deploying(waferIner, [waferIner, scoop3]),
          create.deploying(waferIner, [waferIner, waferIner]),
          create.cutting(waferIner, waferIner),
        ])
        .loops(1)
        .transitionalItem(waferIner)
        .id(`createdelightcore:create/sequenced_assembly/${sandwichPath}`);
      event
        .shaped(sandwich, [' A ', 'BCD', ' A '], { A: waferIner, B: scoop1, C: scoop2, D: scoop3 })
        .id(`createdelightcore:shaped/${sandwichPath}`);
      event
        .shapeless(sandwich, [bowl, 'cosmopolitan:wafer', 'cosmopolitan:wafer'])
        .id(`createdelightcore:shapeless/${sandwichPath}_from_bowl`)
        .replaceIngredient(bowl, 'minecraft:bowl');
    };

    mixedIceCream(
      'cosmopolitan:classic_ice_cream',
      'cosmopolitan:classic_ice_cream_sandwich',
      'createdelightcore:glow_berry_ice_cream_scoop',
      'createdelightcore:apple_ice_cream_scoop',
      'createdelightcore:carrot_ice_cream_scoop'
    );
    mixedIceCream(
      'cosmopolitan:seasonal_ice_cream',
      'cosmopolitan:seasonal_ice_cream_sandwich',
      'alexscavesup:sweetberry_ice_cream_scoop',
      'createdelightcore:pumpkin_ice_cream_scoop',
      'createdelightcore:beetroot_ice_cream_scoop'
    );
    mixedIceCream(
      'neapolitan:neapolitan_ice_cream',
      'cosmopolitan:neapolitan_ice_cream_sandwich',
      'alexscavesup:vanilla_ice_cream_scoop',
      'createdelightcore:strawberry_ice_cream_scoop',
      'alexscavesup:chocolate_ice_cream_scoop'
    );
    mixedIceCream(
      'collectorsreap:sunny_ice_cream',
      'cosmopolitan:sunny_ice_cream_sandwich',
      'createdelightcore:strawberry_ice_cream_scoop',
      'alexscavesup:vanilla_ice_cream_scoop',
      'createdelightcore:lucuma_ice_cream_scoop'
    );
    mixedIceCream(
      'cosmopolitan:collective_ice_cream',
      'cosmopolitan:collective_ice_cream_sandwich',
      'createdelightcore:lime_ice_cream_scoop',
      'createdelightcore:pomegranate_ice_cream_scoop',
      'createdelightcore:pink_dragon_fruit_ice_cream_scoop'
    );
    mixedIceCream(
      'cosmopolitan:delightful_ice_cream',
      'cosmopolitan:delightful_ice_cream_sandwich',
      'cosmopolitan:source_berry_pips',
      'cosmopolitan:kabloom_pips',
      'youkaishomecoming:matcha'
    );
    mixedIceCream(
      'cosmopolitan:exquisite_ice_cream',
      'cosmopolitan:exquisite_ice_cream_sandwich',
      'minecraft:chorus_fruit',
      'cosmopolitan:aurora_kohakutou',
      'cosmopolitan:slabfish_jelly_popsicle'
    );

    // ------------------------------------------------------------------
    // 四、糖浆口味变体（5 档）
    // 1.21.1 用 minecraft:custom_data 组件承载 berrySyrupFlavor
    // ------------------------------------------------------------------
    const flavored = (id, flavor) =>
      Item.of(id, { 'minecraft:custom_data': { berrySyrupFlavor: flavor } });

    [
      ['sweet', 'cosmopolitan:berry_syrup'],
      ['spicy', 'cosmopolitan:berry_syrup_spicy'],
      ['sour', 'cosmopolitan:berry_syrup_sour'],
      ['bitter', 'cosmopolitan:berry_syrup_bitter'],
      ['strange', 'cosmopolitan:berry_syrup_strange'],
    ].forEach(([flavor, syrup]) => {
      create
        .sequenced_assembly(flavored('cosmopolitan:jelly_roll', flavor), 'bakeries:cut_cake_base', [
          create.filling('bakeries:cut_cake_base', [
            'bakeries:cut_cake_base',
            Fluid.of(syrup, 250),
          ]),
          create.pressing('bakeries:cut_cake_base', 'bakeries:cut_cake_base'),
        ])
        .loops(1)
        .transitionalItem('bakeries:cut_cake_base')
        .id(`createdelightcore:sequenced_assembly/jelly_roll_${flavor}`);

      create
        .sequenced_assembly(flavored('cosmopolitan:toffee_apple', flavor), 'minecraft:apple', [
          create.filling('minecraft:apple', ['minecraft:apple', Fluid.of(syrup, 250)]),
          create.deploying('minecraft:apple', ['minecraft:apple', 'minecraft:stick']),
        ])
        .loops(1)
        .transitionalItem('minecraft:apple')
        .id(`createdelightcore:sequenced_assembly/toffee_apple_${flavor}`);

      create
        .sequenced_assembly(
          flavored('cosmopolitan:toffee_golden_apple', flavor),
          'minecraft:golden_apple',
          [
            create.filling('minecraft:golden_apple', [
              'minecraft:golden_apple',
              Fluid.of(syrup, 250),
            ]),
            create.deploying('minecraft:golden_apple', ['minecraft:golden_apple', 'minecraft:stick']),
          ]
        )
        .loops(1)
        .transitionalItem('minecraft:golden_apple')
        .id(`createdelightcore:sequenced_assembly/toffee_golden_apple_${flavor}`);

      create
        .sequenced_assembly(
          // 用 withCount 而不是字符串拼 "2x"，否则组件会在字符串化时丢掉
          flavored('cosmopolitan:berry_cheesecake_bar', flavor).withCount(2),
          'bakeries:cut_cake_base',
          [
            create.filling('bakeries:cut_cake_base', [
              'bakeries:cut_cake_base',
              Fluid.of(syrup, 250),
            ]),
            create.deploying('bakeries:cut_cake_base', [
              'bakeries:cut_cake_base',
              'bakeries:foamed_cream',
            ]),
            create.cutting('bakeries:cut_cake_base', 'bakeries:cut_cake_base'),
          ]
        )
        .loops(1)
        .transitionalItem('bakeries:cut_cake_base')
        .id(`createdelightcore:sequenced_assembly/berry_cheesecake_bar_${flavor}`);
    });

    // ------------------------------------------------------------------
    // 五、奶油、南瓜冻、面包、糖浆块等
    // ------------------------------------------------------------------
    create
      .filling('cosmopolitan:cream_bun', ['#c:foods/bread', Fluid.of('cosmopolitan:cream', 250)])
      .id('createdelightcore:filling/cream_bun');
    create
      .deploying('cosmopolitan:cream_bun', ['#c:foods/bread', 'cosmopolitan:cream'])
      .id('createdelightcore:deploying/cream_bun');

    create
      .mixing('cosmopolitan:gulime', [
        Fluid.of('createdelightcore:slime', 270),
        'minecraft:carved_pumpkin',
      ])
      .id('createdelightcore:mixing/gulime');
    event
      .shapeless('cosmopolitan:gulime', ['minecraft:carved_pumpkin', 'minecraft:slime_block'])
      .id('createdelightcore:general/gulime');

    create
      .filling('cosmopolitan:cream', ['minecraft:bowl', Fluid.of('cosmopolitan:cream', 250)])
      .id('createdelightcore:filling/cream');
    create
      .filling('cosmopolitan:cream_bucket', [
        'minecraft:bucket',
        Fluid.of('cosmopolitan:cream', 1000),
      ])
      .id('createdelightcore:filling/cream_bucket');

    create
      .compacting(
        [
          Fluid.of('cosmopolitan:birch_sap', 10),
          '4x createdieselgenerators:wood_chip',
          CreateItem.of('farmersdelight:tree_bark', 0.5),
        ],
        'minecraft:birch_log'
      )
      .heated()
      .id('createdelightcore:compacting/birch_sap');

    [
      ['spicy', 'cosmopolitan:berry_syrup_spicy', 'cosmopolitan:spicy_berry_syrup_block'],
      ['sour', 'cosmopolitan:berry_syrup_sour', 'cosmopolitan:sour_berry_syrup_block'],
      ['bitter', 'cosmopolitan:berry_syrup_bitter', 'cosmopolitan:bitter_berry_syrup_block'],
      ['strange', 'cosmopolitan:berry_syrup_strange', 'cosmopolitan:strange_berry_syrup_block'],
      ['sweet', 'cosmopolitan:berry_syrup', 'cosmopolitan:berry_syrup_block'],
    ].forEach(([flavor, fluid, block]) => {
      create
        .compacting(block, Fluid.of(fluid, 1000))
        .id(`createdelightcore:compacting/${flavor}_berry_syrup_block`);
    });

    // 果酱冻（jelly / jello）
    create
      .mixing(Fluid.of('createdelightcore:lush_confiture_jello', 125), [
        '#c:gelatin',
        Fluid.of('createdelightcore:lush_confiture_jelly', 125),
      ])
      .heated()
      .id('createdelightcore:mixing/lush_confiture_jello');

    create
      .compacting(
        'createdelightcore:lush_confiture_jelly',
        Fluid.of('createdelightcore:lush_confiture_jelly', 1000)
      )
      .id('createdelightcore:compacting/lush_confiture_jelly');
    // 参考包的 lush_confiture_jello_block 在本包叫 lush_confiture_jello
    create
      .compacting(
        'createdelightcore:lush_confiture_jello',
        Fluid.of('createdelightcore:lush_confiture_jello', 1000)
      )
      .id('createdelightcore:compacting/lush_confiture_jello');

    fdCooking(
      'createdelightcore:lush_confiture_jelly_bottle',
      ['2x minecraft:glow_berries', '2x cosmopolitan:arbutus_berries', 'minecraft:sugar'],
      0.5,
      600,
      'minecraft:glass_bottle',
      'createdelightcore:farmersdelight/cooking/lush_confiture_bottle'
    );

    // ------------------------------------------------------------------
    // 六、四季饮品：混合 -> 灌瓶 -> 倒空
    // ------------------------------------------------------------------
    [
      {
        key: 'spring_soda',
        ingredients: [
          Fluid.of('cosmopolitan:birch_sap', 250),
          '2x cosmopolitan:wheatgrass',
          'minecraft:pink_petals',
        ],
      },
      {
        key: 'summer_cordial',
        ingredients: [
          Fluid.of('create:honey', 250),
          '2x minecraft:melon_slice',
          'minecraft:flowering_azalea_leaves',
        ],
      },
      {
        key: 'autumn_tea',
        ingredients: [Fluid.of('create:honey', 250), '2x #c:flour', 'minecraft:cornflower'],
      },
      {
        key: 'winter_glogg',
        ingredients: [
          Fluid.of('cosmopolitan:birch_sap', 250),
          '2x minecraft:sweet_berries',
          'farmersdelight:tree_bark',
        ],
      },
    ].forEach(({ key, ingredients }) => {
      const fluid = `createdelightcore:${key}`;
      const bottle = `cosmopolitan:${key}`;

      create.mixing(Fluid.of(fluid, 250), ingredients).heated().id(`createdelightcore:mixing/${key}`);
      create
        .filling(bottle, [Fluid.of(fluid, 250), 'minecraft:glass_bottle'])
        .id(`createdelightcore:filling/${key}`);
      create
        .emptying([Fluid.of(fluid, 250), 'minecraft:glass_bottle'], bottle)
        .id(`createdelightcore:emptying/${key}`);
    });

    // ------------------------------------------------------------------
    // 七、金杨梅（附魔版去掉 create_new_age 的 energising 步骤，本包未装该模组）
    // ------------------------------------------------------------------
    create
      .sequenced_assembly(
        'cosmopolitan:enchanted_golden_arbutus_berries',
        'cosmopolitan:arbutus_berries',
        [
          create.filling('cosmopolitan:arbutus_berries', [
            'cosmopolitan:arbutus_berries',
            Fluid.of('create_enchantment_industry:experience', 120),
          ]),
          create.deploying('cosmopolitan:arbutus_berries', [
            'cosmopolitan:arbutus_berries',
            'minecraft:gold_block',
          ]),
          create.deploying('cosmopolitan:arbutus_berries', [
            'cosmopolitan:arbutus_berries',
            'minecraft:gold_block',
          ]),
        ]
      )
      .loops(4)
      .transitionalItem('cosmopolitan:arbutus_berries')
      .id('createdelightcore:sequenced_assembly/enchanted_golden_arbutus_berries');

    create
      .filling('cosmopolitan:golden_arbutus_berries', [
        'cosmopolitan:arbutus_berries',
        Fluid.of('createmetallurgy:molten_gold', 450),
      ])
      .id('createdelightcore:filling/golden_arbutus_berries');

    // ------------------------------------------------------------------
    // 八、蕨类切割
    // ------------------------------------------------------------------
    cutting(event, 'minecraft:fern', [
      'minecraft:wheat_seeds',
      Item.of('alexscavesup:fiddlehead').withChance(0.75),
      Item.of('alexscavesup:fiddlehead').withChance(0.25),
    ]);
    cutting(event, 'minecraft:large_fern', [
      'minecraft:wheat_seeds',
      'alexscavesup:fiddlehead',
      Item.of('alexscavesup:fiddlehead').withChance(0.25),
    ]);
    cutting(event, 'alexscavesup:curly_fern', [
      'minecraft:wheat_seeds',
      'alexscavesup:fiddlehead',
      Item.of('alexscavesup:fiddlehead').withChance(0.25),
    ]);

    // ------------------------------------------------------------------
    // 九、蛋糕卷系列
    // ------------------------------------------------------------------
    event
      .shapeless('cosmopolitan:jelly_roll', ['bakeries:cut_cake_base', 'cosmopolitan:berry_syrup_bottle'])
      .id('createdelightcore:farmersdelight/jelly_roll');

    // 参考包用 create_confectionery 的黑/白/红宝石巧克力，本包未装该模组，只保留原版巧克力
    create
      .sequenced_assembly('cosmopolitan:chocolate_roll', 'bakeries:cut_cake_base', [
        create.filling('bakeries:cut_cake_base', [
          'bakeries:cut_cake_base',
          Fluid.of('create:chocolate', 250),
        ]),
        create.pressing('bakeries:cut_cake_base', 'bakeries:cut_cake_base'),
      ])
      .loops(1)
      .transitionalItem('bakeries:cut_cake_base')
      .id('createdelightcore:sequenced_assembly/chocolate_roll_from_chocolate');

    event
      .shapeless('cosmopolitan:chocolate_roll', [
        'bakeries:cut_cake_base',
        'create:bar_of_chocolate',
      ])
      .id('createdelightcore:farmersdelight/chocolate_roll_from_chocolate_manual_only');

    // 参考包的墨鱼汁卷需要 create_dragons_plus 的黑色染料流体，本包未装该模组，
    // 只保留手工合成路径
    event
      .shapeless('cosmopolitan:ink_roll', [
        'bakeries:cut_cake_base',
        'minecraft:ink_sac',
        'minecraft:glow_ink_sac',
      ])
      .id('createdelightcore:farmersdelight/ink_roll_manual_only');

    // ------------------------------------------------------------------
    // 十、土豆泥、威化、冰淇淋浮、雪锥
    // ------------------------------------------------------------------
    create
      .filling('cosmopolitan:tuber_puree_with_confiture', [
        'cosmopolitan:tuber_puree',
        Fluid.of('createdelightcore:lush_confiture_jelly', 125),
      ])
      .id('createdelightcore:filling/tuber_puree_with_confiture');
    create
      .filling('cosmopolitan:tuber_puree_cone_with_confiture', [
        'cosmopolitan:tuber_puree_cone',
        Fluid.of('createdelightcore:lush_confiture_jelly', 50),
      ])
      .id('createdelightcore:filling/tuber_puree_cone_with_confiture');

    event
      .shaped('alexscavesup:wafer_cookie_block', ['AA', 'AA'], { A: 'cosmopolitan:wafer' })
      .id('createdelightcore:wafer_cookie_block');

    create
      .pressing('createdelightcore:raw_potato_pancake', 'minecraft:potato')
      .id('createdelightcore:pressing/raw_potato_pancake');

    event
      .shapeless('createdelightcore:wafer_dough', [
        'farmersdelight:wheat_dough',
        'ratatouille:cocoa_powder',
      ])
      .id('createdelightcore:general/wafer');

    baking(event, 'createdelightcore:wafer_dough', 'cosmopolitan:wafer', 1.0, 'food', 100);

    fdCooking(
      'cosmopolitan:jello_salad',
      ['#fruitsdelight:jello', 'minecraft:sugar', '#c:vegetables'],
      1.0,
      200,
      'minecraft:bowl',
      'createdelightcore:farmersdelight/cooking/jello_salad'
    );

    event
      .shapeless('cosmopolitan:ice_cream_float', [
        'neapolitan:vanilla_ice_cream',
        'cosmopolitan:spring_soda',
        'minecraft:glass_bottle',
      ])
      .id('createdelightcore:shapeless/ice_cream_float');
    create
      .deploying('cosmopolitan:ice_cream_float', [
        'cosmopolitan:spring_soda',
        'alexscavesup:vanilla_ice_cream_scoop',
      ])
      .id('createdelightcore:filling/ice_cream_float');

    event
      .shapeless('cosmopolitan:snow_cone', [
        'cosmopolitan:wafer_cone',
        'minecraft:snowball',
        'minecraft:honey_bottle',
        '#c:dyes',
        '#c:dyes',
      ])
      .id('createdelightcore:shapeless/snow_cone');
    create
      .sequenced_assembly('cosmopolitan:snow_cone', 'cosmopolitan:wafer_cone', [
        create.deploying('cosmopolitan:wafer_cone', ['cosmopolitan:wafer_cone', 'minecraft:snowball']),
        create.filling('cosmopolitan:wafer_cone', [
          'cosmopolitan:wafer_cone',
          Fluid.of('create:honey', 250),
        ]),
        create.deploying('cosmopolitan:wafer_cone', ['cosmopolitan:wafer_cone', '#c:dyes']),
        create.deploying('cosmopolitan:wafer_cone', ['cosmopolitan:wafer_cone', '#c:dyes']),
      ])
      .loops(1)
      .transitionalItem('cosmopolitan:wafer_cone')
      .id('createdelightcore:sequenced_assembly/snow_cone');
  });
}
