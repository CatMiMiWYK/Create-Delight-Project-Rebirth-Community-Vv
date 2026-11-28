// KubeJS 2101 已移除 ServerEvents.customCommand，改用原版指令注册事件
ServerEvents.commandRegistry(event => {
  event.register(
    event.commands.literal('openholo').executes(ctx => {
      const player = ctx.source.player
      if (!player) return 0
      if (player.inventory.countItem('tetra:holo') == 0) return 0
      player.sendData('openholo', {})
      return 1
    })
  )
})
