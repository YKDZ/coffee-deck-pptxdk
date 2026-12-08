![逐页预览](preview/contact-sheet.jpg)

# 一杯咖啡的世界

## 简介

用 [pptxdk](https://github.com/officedk/pptxdk) 0.4.0（React API）制作的 18 页简体中文演示稿，内容是咖啡的起源与传播、豆子与风土、冲煮与风味、产业与健康，目标渲染引擎是 LibreOffice。成片是 `coffee.pptx`，LibreOffice 导出的 PDF 在 `preview/coffee.pdf`；源码在 `deck.tsx` 与 `src/`，配图在 `assets/`（13 张，均由 AI 图像模型生成）。

复现：`pnpm install && pnpm build` 生成 `coffee.pptx`；`pnpm render` 会再调用 LibreOffice 导出 PDF 和逐页 PNG，并更新 `preview/`。需要 Node.js ≥ 24.11 和 pnpm；字体子集已随仓库放在 `fonts/`，构建不依赖系统字体。`pnpm render` 另需 LibreOffice、poppler-utils 和 ImageMagick，LibreOffice 的命令可用环境变量 `SOFFICE` 指定。

许可：代码与配图以 MIT 发布（`LICENSE`）；`fonts/` 下的字体子集遵循 SIL Open Font License 1.1（`fonts/OFL.txt`、`fonts/NOTICE.md`）。

## 本次会话统计

这份演示稿由一次 one-shot 会话完成。数字从会话日志汇总，截至推送完成，不含最后一条回复。

| 项目 | 数值 |
| --- | --- |
| 模型 | MiniMax-M4 |
| 制作演示稿（第一轮） | 85 次模型请求，30.5 分钟，17,479,419 token |
| 提交仓库与字体入库（后续三轮） | 20 次模型请求，8.7 分钟，7,634,444 token |
| 模型请求合计 | 105 次 |
| 输入 token | 629,367 |
| 输出 token | 183,812 |
| 缓存读取 token | 24,300,684 |
| token 合计 | 25,113,863 |
| 实际运行时间 | 约 39 分钟（墙钟约 48 分钟，含等待回复） |
| 工具调用 | run_code 101 次、skill 2 次、ask_user 1 次 |
| 生成配图 | 13 张 |
| LibreOffice 渲染校验 | 6 轮 |
