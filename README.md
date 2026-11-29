# Create Delight Project Rebirth Community Vv

Minecraft 1.21.1 / NeoForge 21.1.266 的 Create Delight 社区整合包源码仓库。

## 仓库定位

- GitHub：https://github.com/CatMiMiWYK/Create-Delight-Project-Rebirth-Community-Vv
- 源码与 packwiz 数据仓库，不包含启动器运行产物。
- Packwiz 元数据：`pack.toml`、`index.toml`、`mods/client/*.pw.toml`、`mods/common/*.pw.toml`。
- 实际模组 jar 与下载来的资源包默认不入 Git；例外是 `packwiz-files/mods` 下按 CDR 的 `packwiz-files + url` 模式托管的少量无平台元数据模组。
- KubeJS、config、defaultconfigs、hotai、tacz、schematics、resourcepacks、shaderpacks 为整合包内容。

## 模组托管与 DLC1

- `packwiz-files/mods`：33 个没有 CurseForge/Modrinth 元数据的模组，对应 `mods/common/*.pw.toml` 使用 `mode = "url"` 指向本仓库 raw 地址。
- `packwiz-files/dlc1`：33 个 `.disabled` 可选模组归档，只作本地保存；不生成描述、不进入 `index.toml`，也不会被 packwiz 安装。

## PCL 实例

PCL 使用独立版本目录：

```
E:\整合包任务书\启动器文件\versions\Create-Delight-Project-Rebirth-Community-Vv
```

该目录是完整实例副本，不由本仓库 Junction 指向；本仓库只作为源码和 packwiz 数据源。

## 维护

```bat
devtool.bat refresh
```

或直接使用 packwiz：

```bat
packwiz refresh
```

修改模组后同步 `mods/*.pw.toml`；不要提交 jar、日志、存档、缓存或启动器运行状态。

## 协议

除第三方声明另有规定外，项目自有源码、KubeJS 脚本、packwiz 元数据、配置文件、数据文件、配方定义、构建脚本和其它文本实现文件允许公开查看、学习、修改和非商业再分发。

商业使用项目代码需要版权持有人事先书面授权。项目自有材质、模型和相关资产文件全部保留所有权利（All Rights Reserved）。第三方内容原样继承其上游协议。
