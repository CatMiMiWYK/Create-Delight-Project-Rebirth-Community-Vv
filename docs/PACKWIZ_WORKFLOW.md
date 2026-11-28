# Packwiz 工作流

## 刷新索引

```bat
packwiz refresh
```

或：

```bat
devtool.bat refresh
```

## 新增模组

1. 把 jar 放到 `mods/`（本地，不提交）。
2. 在 `mods/client/` 或 `mods/common/` 增加同名 `.pw.toml`，写入 `name`、`filename`、`side`、下载信息和哈希。
3. 运行 `packwiz refresh`。
4. 确认 `index.toml` 出现该描述文件，且没有 jar 条目。

## 版本

- 版本号只改 `pack.toml` 与 `pack/pack.toml`，保持一致。
- Minecraft `1.21.1`，NeoForge `21.1.266`。