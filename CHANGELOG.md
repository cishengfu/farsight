# Changelog

All notable changes to `farsight` (哈基的远视主义 · AGY Farsight) are documented in this file.

## [0.1.5] - 2026-12-31

### Fixed
- **安装目标参数校验与豁免边界收敛**：支持 `--target` 空格与等号两种写法，仅无参时落盘默认插件目录，非法参数写前拒绝；进一步限定低风险单步指令豁免边界，补充错误参数拒写与安装落点回归测试。
