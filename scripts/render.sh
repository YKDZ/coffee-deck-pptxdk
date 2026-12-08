#!/usr/bin/env bash
# 构建 → LibreOffice 转 PDF → 逐页 PNG → 预览 PDF 与逐页拼图
# 依赖：pnpm、LibreOffice（可用 SOFFICE 环境变量指定命令）、poppler-utils、ImageMagick
set -euo pipefail
cd "$(dirname "$0")/.."

pnpm exec pptxdk build deck.tsx -o coffee.pptx

SOFFICE="${SOFFICE:-flatpak run org.libreoffice.LibreOffice}"
rm -rf out/lo && mkdir -p out/lo preview
$SOFFICE --headless --convert-to pdf --outdir out/lo coffee.pptx >/dev/null
pdftoppm -r 96 -png out/lo/coffee.pdf out/lo/p

cp out/lo/coffee.pdf preview/coffee.pdf
montage out/lo/p-*.png -thumbnail 960x540 -tile 3x6 -geometry +0+0 -quality 90 preview/contact-sheet.jpg

echo "done: coffee.pptx, preview/coffee.pdf, preview/contact-sheet.jpg"
