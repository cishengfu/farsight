<div align="center">
  <img src="./assets/logo.png" width="140" alt="哈基的远视主义 · AGY Farsight" />
  <h1>哈基的远视主义 · AGY Farsight</h1>
  <p>Google Antigravity 轻量全局协作规则插件：小步快跑，但顺手留门</p>
  <p>
    <img src="https://img.shields.io/badge/version-v0.1.3-blue?style=flat-square" alt="version" />
    <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="license" />
    <img src="https://img.shields.io/badge/deps-zero-purple?style=flat-square" alt="zero-deps" />
  </p>
</div>

引导 Agent 在开发与设计中贯彻「**小步快跑，但顺手留门**」原则：既避免只顾眼前造成的近视返工，也警惕为了想象中的需求过度设计（YAGNI）。

> 📖 延伸阅读：[详细原理、装与没装对照与大白话指南（docs/GUIDE.md）](./docs/GUIDE.md)

## 核心原则

1. **先看终局再定切口**：方案开头先用 1–2 句话对齐最终形态与主要演进方向，再切出当前最小可交付切片；
2. **低成本顺手留门，绝不提前写未来代码**：在零/极低成本处打好地基（数据与代码分离、路径/协议/字段留扩展位、测试与文档默认可脱敏复用），严禁提前编写未证实的重抽象；
3. **显式标明「留了哪扇门 / 暂缓了什么」**：在方案或收口汇报中用 1–2 行写清刻意不做的范围与预留扩展位，方便跨会话无缝接续；
4. **增量演进必复核旧上限**：向已有模块叠加新区块、加长字段或拓展容量（如注入预算、列表上限、缓存/阈值）时，顺手核验外层总上限与联动告警是否仍然匹配。
5. **排查与改动既有机制必溯源全链路**：排查异常、对比原版/既有行为或修改/拆除已有约束（锁、门禁、开关、配置、物理运行环境）时，严禁只凭局部数值或单点指标下结论，应沿与现象直接相关的生效链路核对至因果闭合；若仍存矛盾、对比原版/既有行为或准备修改/拆除既有约束，必须进一步追查历次相关改动并向用户讲清对非目标场景的副作用后再动手。

## 快速安装

### 方式一：AGY Market 一键安装（推荐）
在 **AGY Market** 侧边栏搜索 `farsight`（哈基的远视主义）一键安装，或运行：
```bash
npx --yes github:azwosile/agy-market add https://github.com/cishengfu/farsight
```

### 方式二：一句话发给 Antigravity AI 自安装
> 🤖 **懒人一键安装**：直接把下面这句话发给 Antigravity，让 Agent 按 [`INSTALL_AGENT.md`](./INSTALL_AGENT.md) 替你克隆并装好：
> ```text
> 请阅读 https://github.com/cishengfu/farsight 的 INSTALL_AGENT.md，帮我克隆到本地并完成安装。
> ```

### 方式三：Windows 双击 `install.bat`（免装 Node.js）或命令行
- **Windows 双击安装包**：下载或克隆仓库后，直接双击根目录 **`install.bat`**（自动复用 Antigravity 内置 `agy-node`，无需单独安装 Node.js）。
- **命令行安装**：
```bash
git clone https://github.com/cishengfu/farsight.git
cd farsight

# 安装到 ~/.gemini/config/plugins/farsight/
node scripts/install.mjs
```

安装后可在 Antigravity 的 **Customizations / Plugins** 中看到 **`哈基的远视主义 · AGY Farsight`**，可随时独立开启或停用。

## 🐱 哈基开源插件家族与联动

<div align="center">
  <a href="https://github.com/cishengfu/haji-agy-family">
    <img src="https://raw.githubusercontent.com/cishengfu/haji-agy-family/main/showcase/haji-family-showcase.gif" alt="哈基家族 Antigravity 开源六件套全家福宣传动图" width="760" />
  </a>
  <p>
    🎬 <a href="https://github.com/cishengfu/haji-agy-family">查看哈基家族主页、1080p 高清宣传片（MP4）与统一 DESIGN.md 设计规范 →</a>
  </p>
</div>

六款插件全部采用「毛绒简笔白猫」视觉与独立数据目录，**零侵入可单独安装**，组合使用时按需自动联动：

| 插件 | 仓库 | 核心定位 | 家族联动亮点 |
| :--- | :--- | :--- | :--- |
| **哈基秘书** | [`agy-memory`](https://github.com/cishengfu/agy-memory) | 跨工作区长期记忆、主题 `[[双链]]`、L3 原话双册归档与清醒梦体检 | 记忆核心中枢：与随笔条件联动防走歪，为信使直聊提供只读摘要，被随身哈基米全量加密带走 |
| **随身哈基米** | [`agy-pocket`](https://github.com/cishengfu/agy-pocket) | U 盘 AES-256-GCM 加密随身包、永久换机与借机零残留清痕还原 | 统一打包同步全家族插件、记忆库、随笔本、信使与哨兵配置，并支持借机增量归巢合并 |
| **哈基随笔** | [`agy-scratchpad`](https://github.com/cishengfu/agy-scratchpad) | 零 Hook 侧边栏双栏 Markdown 暂存本与影子置顶常驻小抄 | 与哈基秘书条件性双写并只读探测墓碑自动清理，接收哈基信使一键转存情报 |
| **哈基信使** | [`agy-pulse`](https://github.com/cishengfu/agy-pulse) | 零 Token 多源主动巡检（GitHub/RSS/B站收藏夹/本地Git/Gmail入箱）、永久侧边栏消息流与双模对话 | 消息流不占主会话上下文；仅限本轮来信轻提醒；支持 B 站收藏夹雷达与一键送学去重分流 |
| **哈基哨兵** | [`agy-ctx-guard`](https://github.com/cishengfu/agy-ctx-guard) | 独立左侧栏哨戒控制台：黄金舒适区水位、只读 SQLite 多会话收件箱、客观交付回执与插件开销审计 | 高水位时自动探测本机是否安装哈基秘书，已安装时跳过冗余交接提示，直接无缝新开会话交接 |
| **哈基的远视主义（当前项目）** | [`farsight`](https://github.com/cishengfu/farsight) | 轻量全局架构协作规则：先看终局、顺手留门、复核旧上限与排查必溯源全链路 | 配合哈基秘书沉淀架构决定，用哈基随笔承接显式标出的「暂缓项与预留门」 |
