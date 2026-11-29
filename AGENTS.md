# Agent Notes

本仓库是 Create Delight Project Rebirth Community Vv 的本地 packwiz 源码树。

## 关键事实

- Minecraft `1.21.1`，NeoForge `21.1.266`，Java `21`。
- 版本号只写在 `pack.toml` 与 `pack/pack.toml`，两者保持一致。
- PCL 实例独立位于 `E:\整合包任务书\启动器文件\versions\Create-Delight-Project-Rebirth-Community-Vv`，不是本仓库的 Junction。
- GitHub 远程为 `origin`：`https://github.com/CatMiMiWYK/Create-Delight-Project-Rebirth-Community-Vv.git`，默认分支 `main`。

## 硬性规则

- 不提交 `mods/*.jar`、下载的资源包/光影 zip、NeoForge libraries、存档、日志或运行缓存；例外是 `packwiz-files/mods` 下按 CDR 模式托管、供 `url` 描述引用的无平台元数据 jar。
- 模组描述放在 `mods/common/*.pw.toml` 与 `mods/client/*.pw.toml`；`mods/*.pw.toml` 根目录不再使用。
- `packwiz-files/dlc1` 存放 `.disabled` 可选模组，不生成描述、不参与索引。
- 修改后运行 `devtool.bat refresh` 或 `packwiz refresh` 重建 `index.toml`。
- `pack/` 是分发模板（PCL 配置、图标、启动脚本），不要把它当作运行实例。
- `docs/`、`scripts/`、`.agents/`、`.github/` 属于仓库工具链，不参与 packwiz 分发。

## 常用命令

```bat
devtool.bat refresh
python scripts/validate-release-artifacts.py
```

## 移植提醒

- 参考 `Create-Delight-Remake` 时只借鉴结构，不要直接批量拷贝 1.20.1 Forge 的 KubeJS 与配置。
- 新增模组优先补 `mods/client|common/*.pw.toml`，再刷新索引。
