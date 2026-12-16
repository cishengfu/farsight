<div align="center">
  <img src="./assets/logo.png" width="140" alt="哈基的远视主义 · AGY Farsight" />
  <h1>哈基的远视主义 · AGY Farsight</h1>
  <p>Google Antigravity 轻量全局协作规则插件：以终为始，分步打牢地基</p>
  <p>
    <img src="https://img.shields.io/badge/version-v0.1.4-blue?style=flat-square" alt="version" />
    <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="license" />
    <img src="https://img.shields.io/badge/deps-zero-purple?style=flat-square" alt="zero-deps" />
  </p>
</div>

引导 Agent 在开发与设计中贯彻「**以终为始，分步打牢地基**」原则：所有设计与实施步骤都为最终目标服务，既避免只顾眼前凑合打最小补丁造成的近视返工，也拒绝为未经证实的假想需求堆砌空架子。

> 📖 延伸阅读：[详细原理、装与没装对照与大白话指南（docs/GUIDE.md）](./docs/GUIDE.md)

## 核心原则

1. **先看终局再定步子**：开头 1–2 句对齐终局目标，所有步骤服务终局；遇多方案或结构短板时摊开快速止血、普通工程解与长远治本解的利弊代价由用户拍板，绝不默认缩水成最小补丁；
2. **打牢地基不做空壳**：围绕终局做好结构地基与必要通用化（数据代码分离、留扩展位、默认可脱敏复用、不写死单机假设），不把合理地基误判为过度设计，但严禁为假想需求堆砌重抽象或空壳；
3. **显式标明暂缓与预留接口**：在方案或收口汇报中用 1–2 行写清暂缓范围与预留扩展位，便于跨会话无缝接续；
4. **增量复核旧上限**：向已有模块叠加新区块、加长字段或扩容时，顺手核验外层总上限与联动告警，避免顶爆预算或让告警失真；
5. **排障与改动约束必溯源全链路**：排查异常、对比既有行为或改动/拆除约束（锁、门禁、开关、配置、运行环境）时，禁凭局部数值下结论，沿生效链路核对至因果闭合；若仍存矛盾或涉及上述对比与改动，必追查历次改动并讲清对非目标场景的副作用后再动手。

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
    <img src="https://raw.githubusercontent.com/cishengfu/haji-agy-family/main/showcase/haji-family-showcase.gif" alt="哈基家族 Antigravity 开源七件套全家福宣传动图" width="760" />
  </a>
  <p>
    🎬 <a href="https://github.com/cishengfu/haji-agy-family">查看哈基家族主页、1080p 高清宣传片（MP4）与统一 DESIGN.md 设计规范 →</a>
  </p>
</div>

七款插件全部采用「毛绒简笔白猫」视觉与独立数据目录，**零侵入可单独安装**，组合使用时按需自动联动：

| 插件 | 仓库 | 核心定位 | 家族联动亮点 |
| :--- | :--- | :--- | :--- |
| **哈基秘书** | [`agy-memory`](https://github.com/cishengfu/agy-memory) | 跨工作区长期记忆、主题 `[[双链]]`、L3 原话双册归档与清醒梦体检 | 记忆核心中枢：与随笔条件联动防走歪，为信使直聊提供只读摘要，被随身哈基米全量加密带走 |
| **随身哈基米** | [`agy-pocket`](https://github.com/cishengfu/agy-pocket) | U 盘 AES-256-GCM 加密随身包、永久换机与借机零残留清痕还原 | 统一打包同步全家族插件、记忆库、随笔本、信使、哨兵与搬运工账本（强排凭据与暂存区），支持借机增量归巢合并 |
| **哈基随笔** | [`agy-scratchpad`](https://github.com/cishengfu/agy-scratchpad) | 零 Hook 侧边栏双栏 Markdown 暂存本与影子置顶常驻小抄 | 与哈基秘书条件性双写并只读探测墓碑自动清理，接收哈基信使一键转存情报 |
| **哈基信使** | [`agy-pulse`](https://github.com/cishengfu/agy-pulse) | 零 Token 多源主动巡检（GitHub/RSS/B站收藏夹·合集·视频列表/本地Git/Gmail入箱）、永久侧边栏消息流与双模对话 | 消息流不占主会话上下文；仅限本轮来信轻提醒；支持白名单 `autoPorter` 与气泡一键交给搬运工 |
| **哈基哨兵** | [`agy-ctx-guard`](https://github.com/cishengfu/agy-ctx-guard) | 独立左侧栏哨戒控制台：黄金舒适区水位、只读 SQLite 多会话收件箱、客观交付回执与插件开销审计 | 高水位时自动探测本机是否安装哈基秘书，已安装时跳过冗余交接提示，直接无缝新开会话交接 |
| **哈基的远视主义（当前项目）** | [`farsight`](https://github.com/cishengfu/farsight) | 轻量全局架构协作规则：以终为始、分步打牢地基、复核旧上限与排障溯源全链路 | 配合哈基秘书沉淀架构决定，用哈基随笔承接显式标出的「暂缓范围与预留扩展位」 |
| **哈基搬运工** | [`agy-porter`](https://github.com/cishengfu/agy-porter) | 与哈基信使双层解耦的本地素材搬运、多盘只读存量认领防重下与个人图书馆入库执行中枢 | 接收哈基信使派单并回推批量完工摘要；支持独立无头 Worker、B 站最高画质无硬上限与跨盘原子落盘 |
