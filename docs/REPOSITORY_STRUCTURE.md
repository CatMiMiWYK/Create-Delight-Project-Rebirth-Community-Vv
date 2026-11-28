# 仓库结构

```
Create-Delight-Project-Rebirth-Community-Vv/
├── pack.toml / index.toml      # packwiz 元数据与索引
├── modpack.toml                # CDR 式版本元数据，与 pack.toml 保持一致
├── mods/
│   ├── client/*.pw.toml        # 客户端模组描述
│   ├── common/*.pw.toml        # 双端模组描述
│   └── *.jar                   # 本地模组，不入库、不进索引
├── config/ defaultconfigs/     # 配置
├── kubejs/                     # KubeJS 脚本
├── hotai/ schematics/ tacz/    # 内容目录
├── resourcepacks/ shaderpacks/ # 资源包与光影
├── pack/                       # PCL 分发模板
├── PCL/                        # 版本图标与 Setup.ini
├── scripts/ docs/ .agents/     # 工具链，不参与分发
└── start.bat start.sh variables.txt
```

## 规则

- `mods/*.jar` 只留在本地，由 `.packwizignore` 排除。
- `index.toml` 由 `packwiz refresh` 生成，包含描述文件与配置，不含 jar。
- `pack/` 与 `PCL/` 是启动器模板，不是运行实例。