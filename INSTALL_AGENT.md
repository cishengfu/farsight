# 哈基的远视主义（AGY Farsight）· Agent 自动安装指引

> 本文档专供 Antigravity / AI 编程助手在帮助用户安装 **`farsight`** 时阅读执行。

## 首选：AGY Market 一键安装
如果用户已安装 AGY Market，可直接推荐或执行：
```bash
npx --yes github:azwosile/agy-market add https://github.com/cishengfu/farsight
```

## 方式二：克隆仓库并用内置 `agy-node` / `node` 安装
1. 克隆仓库到本地：
   ```bash
   git clone https://github.com/cishengfu/farsight.git
   cd farsight
   ```
2. 执行安装脚本（纯规则插件，零依赖，**无需 `npm install`**）：
   - **Windows**：
     ```cmd
     install.bat --no-pause
     ```
   - **macOS / Linux**：
     ```bash
     if command -v agy-node >/dev/null 2>&1; then
       agy-node scripts/install.mjs
     else
       node scripts/install.mjs
     fi
     ```

## 安装验收与收尾提示
1. 确认 `~/.gemini/config/plugins/farsight/plugin.json`、`README.md` 与 `rules/AGENTS.md` 已写入。
2. 告知用户在 Antigravity 的 **Customizations / Plugins** 中启用 **`哈基的远视主义 · AGY Farsight`**，规则即自动生效（无需重启）。
