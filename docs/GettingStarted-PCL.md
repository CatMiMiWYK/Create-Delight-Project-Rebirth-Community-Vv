# PCL 接入说明

## 目录

- 仓库：`D:\CDPR-git-dev\Create-Delight-Project-Rebirth-Community-Vv`
- PCL 实例：`E:\整合包任务书\启动器文件\versions\Create-Delight-Project-Rebirth-Community-Vv`

实例是完整副本，不是指向仓库的 Junction。PCL 直接按版本目录名识别，版本 JSON 的 `id` 与目录名一致。

## 启动

1. 打开 PCL，版本列表选择 `Create-Delight-Project-Rebirth-Community-Vv`。
2. 版本为 Minecraft `1.21.1` + NeoForge `21.1.266`，Java 21。
3. 启动前确认 `mods` 为 438 个 jar。

## 更新

- 改 KubeJS/配置：改仓库，再同步到实例对应目录。
- 改模组：在仓库补 `mods/client|common/*.pw.toml`，运行 `packwiz refresh`，再把 jar 拷进实例。
- 不要把实例里的 `logs`、`saves`、`cache`、版本 JSON 带进仓库。