// priority: 2000
// 齿轮盛宴 1.21.1 × Create-Delight-Remake 1.20.1 移植层
// 仅存放全局常量与工具函数，不注册任何游戏内容。

global.CDPort = {
    // 参考包的自定义命名空间。1.21.1 中该内容已由 createdelightcore 原生注册。
    refNamespace: 'createdelight',
    coreNamespace: 'createdelightcore',

    // 参考包存在、目标包未安装的模组：相关魔改一律不移植
    absentMods: [
        'ad_astra', 'advancements_tracker', 'alex_cave_addon', 'alexsmobs',
        'appbot', 'appliede', 'ars_nouveau', 'atmospheric',
        'attributeslib', 'bc_particle', 'beefix', 'biome_replacer',
        'blackknightarmor', 'boatload', 'botanypots', 'botarium',
        'buzzier_bees', 'byepregen', 'catalogue', 'cavedelight',
        'centralvintage', 'citadel', 'cobblefordays', 'collections_of_optimizations',
        'colorwheel', 'colorwheel_patcher', 'create_oppenheimered', 'createbiggerstoragetocreate6',
        'createidlx', 'createrailwaysnavigator', 'createtransmission', 'culllessleaves',
        'curiouslanterns', 'customportalapi', 'customskinloader', 'dawnoftimebuilder',
        'delight', 'delightful', 'dreadsteel', 'endergetic',
        'endersdelight', 'euphoria_patcher', 'expatternprovider', 'fancymenu_video',
        'festival_delicacies', 'fmextension_audio', 'fmextension_video', 'frequency',
        'frycooks_delight', 'ftbquestlocalizer', 'ftbxaerocompat', 'futurevillagertradesvisible',
        'hangglider', 'harium', 'hauntedharvest', 'iafdragonfix',
        'ias', 'icterine', 'incendium', 'itemfilters',
        'ixeris', 'jei_optimize', 'jeitetra', 'just_enough_couriers',
        'kinetic_pixel', 'l2harvester', 'l2library', 'ldlib',
        'letfishlove', 'letmorefishlove', 'lightmansdiscord', 'lucent',
        'mae2', 'map_atlases', 'mcwdoors', 'miners_delight',
        'minestuck', 'moestweaks', 'morecraft', 'nethersdelight',
        'nullscape', 'oceanic_delight', 'oculus', 'paraglider',
        'powerfuljs', 'presencefootsteps', 'productivebees', 'puzzlesaccessapi',
        'quality_food_fluids', 'quarkoddities', 'questsadditions', 'radiantgear',
        'rats', 'regions_unexplored', 'resourcefulbees', 'resourcify',
        'rrls', 'rubidium', 'ryoamiclights', 'salwayseat',
        'sereneseasons', 'serverwarashi', 'smrb', 'smsn',
        'solapplepie', 'solardimensionaddon', 'sophisticatedbackpackscreateintegration',
        'sqlite_jdbc', 'structureessentials', 'taczjs', 'textrues_embeddium_options',
        'tflostblocks', 'thingamajigs', 'tide', 'twilightdelight',
        'twilightforest', 'upgrade_aquatic', 'vanillabackport', 'vanillin',
        'vintage_kubejs', 'woodworks', 'xaerobetterpvp', 'youkaishomecoming_curios'
    ],

    log(message) {
        console.info('[CD-Port] ' + message)
    },

    warn(message) {
        console.warn('[CD-Port] ' + message)
    },

    // createdelight:xxx -> createdelightcore:xxx
    coreId(id) {
        return id.replace(/^createdelight:/, this.coreNamespace + ':')
    },

    // 判断某个 id 是否属于目标包缺失的模组
    isAbsent(id) {
        var ns = String(id).split(':')[0]
        return this.absentMods.indexOf(ns) !== -1
    }
}

// 上游 mbd2 脚本使用的模组存在性工具。KubeJS 2101 的 Platform 提供 isLoaded。
global.hasMod = function (modId) {
    return Platform.isLoaded(modId)
}

global.hasAllMods = function (modIds) {
    return modIds.every((modId) => global.hasMod(modId))
}
