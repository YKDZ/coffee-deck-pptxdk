import { readFileSync } from "node:fs";

import { defineTheme, font } from "@officedk/pptxdk/react";

/** 画布：16:9，CSS 像素。 */
export const W = 1280;
export const H = 720;
/** 左右页边距。 */
export const M = 64;
export const CONTENT_W = W - M * 2;

/** 正文区（LightSlide 的 body）在页面中的位置与尺寸。 */
export const BODY_TOP = 148;
export const BODY_H = 516;

function fontBytes(name: string): Uint8Array {
  return new Uint8Array(
    readFileSync(new URL(`../fonts/${name}`, import.meta.url)),
  );
}

/**
 * 标题用思源宋体，正文用思源黑体。
 * 字体子集随仓库分发（fonts/，SIL OFL 1.1），构建不依赖系统字体。
 */
const serifFont = font("Noto Serif CJK SC", [
  { data: fontBytes("NotoSerifCJKsc-Regular.otf") },
  { data: fontBytes("NotoSerifCJKsc-Bold.otf") },
]);
const sansFont = font("Noto Sans CJK SC", [
  { data: fontBytes("NotoSansCJKsc-Regular.otf") },
  { data: fontBytes("NotoSansCJKsc-Bold.otf") },
]);

export const SERIF = {
  fontFamily: serifFont,
  eastAsianFontFamily: serifFont,
} as const;
export const SANS = {
  fontFamily: sansFont,
  eastAsianFontFamily: sansFont,
} as const;

/** 配色：深焙夜色 + 奶油纸，铜金点缀。 */
export const C = {
  ink: "#1A110C",
  espresso: "#24160F",
  roast: "#33211A",
  crema: "#F6EFE4",
  paper: "#FCF8F2",
  sand: "#EFE4D3",
  copper: "#B8733A",
  copperDeep: "#8E5326",
  gold: "#D2A85C",
  cherry: "#9B3A2B",
  leaf: "#5E7150",
  text: "#2A1D15",
  body: "#5B4A3E",
  muted: "#8C7A69",
  line: "#E2D5C1",
  lineDark: "#4A362B",
  cream: "#F3E7D3",
  creamMuted: "#B9A48D",
  night: "#120B07",
} as const;

export const theme = defineTheme({
  name: "Coffee Monograph",
  colors: {
    dk1: C.text,
    lt1: C.crema,
    dk2: C.espresso,
    lt2: C.sand,
    accent1: C.copper,
    accent2: C.gold,
    accent3: C.cherry,
    accent4: C.leaf,
    accent5: "#8A5A3C",
    accent6: C.muted,
    hlink: C.copper,
    folHlink: C.copperDeep,
  },
  fonts: {
    major: serifFont,
    minor: sansFont,
    majorEastAsian: serifFont,
    minorEastAsian: sansFont,
  },
});

/** 读取 assets/ 下的配图字节。 */
export function img(name: string): Uint8Array {
  return new Uint8Array(
    readFileSync(new URL(`../assets/${name}`, import.meta.url)),
  );
}

/** 常用文字样式。 */
export const T = {
  kicker: {
    ...SANS,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 2.4,
    textTransform: "uppercase",
    color: C.copper,
  },
  slideTitle: {
    ...SERIF,
    fontSize: 32,
    fontWeight: 700,
    lineHeight: "44px",
    color: C.text,
  },
  cardTitle: { ...SERIF, fontSize: 20, fontWeight: 700, color: C.text },
  body: { ...SANS, fontSize: 13, lineHeight: "21px", color: C.body },
  small: { ...SANS, fontSize: 11, lineHeight: "17px", color: C.muted },
  note: { ...SANS, fontSize: 10, lineHeight: "16px", color: C.muted },
} as const;

/** 全篇统一的淡入淡出切换。 */
export const fade = { duration: 500 } as const;
