<div align="center">
  <img src="./assets/logo.png" width="140" alt="哈基的远视主义 · AGY Farsight" />
  <h1>哈基的远视主义 · AGY Farsight</h1>
  <p>Google Antigravity 轻量全局协作规则插件：小步快跑，但顺手留门</p>
  <p>
    <img src="https://img.shields.io/badge/version-v0.1.0-blue?style=flat-square" alt="version" />
    <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="license" />
    <img src="https://img.shields.io/badge/deps-zero-purple?style=flat-square" alt="zero-deps" />
  </p>
</div>

引导 Agent 在开发与设计中贯彻「**小步快跑，但顺手留门**」原则：既避免只顾眼前造成的近视返工，也警惕为了想象中的需求过度设计（YAGNI）。

> 📖 延伸阅读：[详细原理、装与没装对照与大白话指南（docs/GUIDE.md）](./docs/GUIDE.md)

## 核心原则

1. **先看终局再定切口**：方案开头先用 1–2 句话对齐最终形态与主要演进方向，再切出当前最小可交付切片；
2. **低成本顺手留门，绝不提前写未来代码**：在零/极低成本处打好地基（数据与代码分离、路径/协议/字段留扩展位、测试与文档默认可脱敏复用），严禁提前编写未证实的重抽象；
3. **显式标明「留了哪扇门 / 暂缓了什么」**：在方案或收口汇报中用 1–2 行写清刻意不做的范围与预留扩展位，方便跨会话无缝接续。

## 快速安装

```bash
git clone https://github.com/cishengfu/farsight.git
cd farsight

# 安装到 ~/.gemini/config/plugins/farsight/
node scripts/install.mjs
```

安装后可在 Antigravity 的 **Customizations / Plugins** 中看到 **`哈基的远视主义 · AGY Farsight`**，可随时独立开启或停用。

## Antigravity 开源插件家族与联动

- [`agy-ctx-guard`](https://github.com/cishengfu/agy-ctx-guard)：哈基的上下文哨兵 · 上下文保护与无缝续接守卫（自动检测并协同 `agy-memory` 提示收口）
- [`farsight`](https://github.com/cishengfu/farsight)：哈基的远视主义 · 小步快跑但先看终局的架构协作约束（**本项目**，为多阶段架构留白并配合 `agy-memory` / `agy-scratchpad` 接续未竟事项）
- [`agy-memory`](https://github.com/cishengfu/agy-memory)：哈基秘书 · 跨工作区长期记忆、跨区主题双链与清醒梦体检（与 `agy-scratchpad` 支持条件性双写与遗忘同步清理，向 `agy-pulse` 提供只读摘要）
- [`agy-pocket`](https://github.com/cishengfu/agy-pocket)：随身哈基米 · U 盘端到端加密便携随身包与借机清痕还原（支持打包同步家族插件配置与数据）
- [`agy-scratchpad`](https://github.com/cishengfu/agy-scratchpad)：哈基随笔 · 零 Hook 侧边栏灵感暂存本与影子置顶小抄（承接「暂缓项」与延后待办，支持接收 `agy-pulse` 情报转存）
- [`agy-pulse`](https://github.com/cishengfu/agy-pulse)：哈基信使 · 零 Token 主动情报巡检、永久侧边栏消息流与双模对话（直聊可只读参考 `agy-memory` / `agy-scratchpad` 摘要，严格跳过影子小抄）
