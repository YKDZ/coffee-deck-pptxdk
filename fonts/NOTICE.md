# 字体来源与许可

本目录的四个字体文件是 **Noto Serif CJK SC** 与 **Noto Sans CJK SC**（Regular / Bold）的子集，
取自 Ubuntu 软件包 `fonts-noto-cjk`（版本 1:20230817+repack1-3，上游 https://github.com/notofonts/noto-cjk）。

- 版权：Noto Serif CJK SC © 2017-2023 Adobe (http://www.adobe.com/)；Noto Sans CJK SC © 2014-2021 Adobe (http://www.adobe.com/)。
- 许可：SIL Open Font License 1.1，全文见同目录 `OFL.txt`。
- 商标：Noto 是 Google Inc. 的商标。

## 子集说明

- 用 fontTools 4.46.0 的 subset 模块从系统 TTC 集合中抽出 SC 字体并裁剪，未改动字形。
- 字符集：ASCII、常用标点与符号、GB2312 一级汉字（3,755 字），以及演示稿源码中出现的全部字符，共 4,600 个字符。
- 保留了原字体的家族名（Noto Serif CJK SC / Noto Sans CJK SC）和内嵌的版权、许可信息；未使用上游声明的保留字体名 "Source"。
- 保留了全部 OpenType 排版特性。

OFL 1.1 允许修改与再分发，条件是随附版权声明与许可文本，本目录即为此而设。
