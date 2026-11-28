# 远视主义 · Farsight

一个轻量的 **Google Antigravity** 全局规则插件，引导 Agent 在开发与设计中贯彻「**小步快跑，但顺手留门**」原则：既避免只顾眼前造成的近视返工，也警惕为了想象中的需求过度设计（YAGNI）。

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

安装后可在 Antigravity 的 **Customizations / Plugins** 中看到 **`远视主义 · Farsight`**，可随时独立开启或停用。
