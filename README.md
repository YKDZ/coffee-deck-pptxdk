![逐页预览](preview/contact-sheet.jpg)

# 一杯咖啡的世界

## 简介

用 [pptxdk](https://github.com/officedk/pptxdk) 0.4.0（React API）制作的 18 页简体中文演示稿，内容是咖啡的起源与传播、豆子与风土、冲煮与风味、产业与健康，目标渲染引擎是 LibreOffice。成片是 `coffee.pptx`，LibreOffice 导出的 PDF 在 `preview/coffee.pdf`；源码在 `deck.tsx` 与 `src/`，配图在 `assets/`（13 张，均由 AI 图像模型生成）。

复现：`pnpm install && pnpm build` 生成 `coffee.pptx`；`pnpm render` 会再调用 LibreOffice 导出 PDF 和逐页 PNG，并更新 `preview/`。需要 Node.js ≥ 24.11 和 pnpm；字体子集已随仓库放在 `fonts/`，构建不依赖系统字体。`pnpm render` 另需 LibreOffice、poppler-utils 和 ImageMagick，LibreOffice 的命令可用环境变量 `SOFFICE` 指定。

许可：代码与配图以 MIT 发布（`LICENSE`）；`fonts/` 下的字体子集遵循 SIL Open Font License 1.1（`fonts/OFL.txt`、`fonts/NOTICE.md`）。

## 本次会话统计

这份演示稿由一次 one-shot 会话完成。以下数字只统计制作演示稿的那一轮（2026-12-08 08:51–09:22），从会话日志汇总。

| 项目 | 数值 |
| --- | --- |
| 模型 | MiniMax-M4 |
| 模型请求 | 85 次 |
| 输入 token | 211,649 |
| 输出 token | 144,594 |
| 缓存读取 token | 17,123,176 |
| token 合计 | 17,479,419 |
| 总耗时 | 30.5 分钟 |
| 工具调用 | run_code 82 次、skill 2 次 |
| 生成配图 | 13 张 |
| LibreOffice 渲染校验 | 5 轮 |
