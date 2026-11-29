# DLC1 可选禁用模组

本目录存放当前默认禁用的模组，只是本地归档，不参与 packwiz 索引。

## 收录范围

- 实例 `mods/` 下所有 `*.disabled`
- 实例 `moonlight-global-datapacks/` 下所有 `*.disabled`（被放进数据包目录的禁用模组，实际不会加载）

## 目录说明

- 根目录：归档的 jar，统一保留 `.disabled` 后缀
- `meta/`：这些模组原属主包的 `.pw.toml`。已从 `mods/` 与 `index.toml` 中移除，避免 packwiz 把它们重新装回实例

## 启用方式

1. 把需要的文件复制到实例的 `mods` 目录。
2. 去掉文件名末尾的 `.disabled`。
3. 若 `meta/` 下有对应 `.pw.toml`，把它复制回 `mods/common/`，并在 `index.toml` 末尾补回对应的 `[[files]]` 条目（file + hash）。
4. 重启游戏。

这些文件不写入 `index.toml`，也不会被 packwiz 安装。
