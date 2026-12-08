import {
  Box,
  Notes,
  P,
  Shape,
  Slide,
  Text,
  linearGradient,
  preset,
  transitions,
  type BoxProps,
} from "@officedk/pptxdk/react";
import type { ReactNode } from "react";

import {
  BODY_H,
  BODY_TOP,
  C,
  CONTENT_W,
  H,
  M,
  SANS,
  SERIF,
  T,
  W,
  fade,
} from "./theme.ts";

export const FADE = transitions.fade(fade);
export const TOTAL_PAGES = 18;

type BoxStyle = NonNullable<BoxProps["style"]>;

/** 深色页上的双金线框：华丽但克制。 */
export function GoldFrame({ inset = 28 }: { readonly inset?: number }) {
  const inner = inset + 8;
  return (
    <>
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: inset,
          top: inset,
          width: W - inset * 2,
          height: H - inset * 2,
          background: "none",
          border: { color: { color: C.gold, alpha: 0.55 }, width: 1 },
        }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: inner,
          top: inner,
          width: W - inner * 2,
          height: H - inner * 2,
          background: "none",
          border: { color: { color: C.gold, alpha: 0.22 }, width: 1 },
        }}
      />
    </>
  );
}

function SpeakerNotes({ notes }: { readonly notes?: string | readonly string[] }) {
  if (notes === undefined) return null;
  const lines = typeof notes === "string" ? [notes] : notes;
  return (
    <Notes style={{ ...SANS, fontSize: 12, lineHeight: "20px", color: C.text }}>
      {lines.map((line, i) => (
        <P key={i}>{line}</P>
      ))}
    </Notes>
  );
}

/** 浅色内容页：统一的页眉、页脚与正文区。 */
export function LightSlide(props: {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly chapter: string;
  readonly page: number;
  readonly notes?: string | readonly string[];
  readonly children?: ReactNode;
}) {
  return (
    <Slide
      id={props.id}
      background={C.crema}
      transition={FADE}
      style={{ position: "relative", width: W, height: H }}
    >
      <Text
        style={{
          position: "absolute",
          left: M,
          top: 44,
          width: 720,
          height: "auto",
          ...T.kicker,
        }}
      >
        {props.kicker}
      </Text>
      <Text
        style={{
          position: "absolute",
          left: M,
          top: 62,
          width: 900,
          height: "auto",
          ...T.slideTitle,
        }}
      >
        {props.title}
      </Text>
      <Text
        style={{
          position: "absolute",
          left: W - M - 420,
          top: 48,
          width: 420,
          height: "auto",
          ...SANS,
          fontSize: 11,
          letterSpacing: 1.5,
          color: C.muted,
          align: "right",
        }}
      >
        {props.chapter}
      </Text>

      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: M,
          top: 124,
          width: CONTENT_W,
          height: 1,
          background: C.line,
        }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: M,
          top: 123,
          width: 64,
          height: 3,
          background: C.copper,
        }}
      />
      <Shape
        geometry={preset("diamond")}
        style={{
          position: "absolute",
          left: M + CONTENT_W - 4,
          top: 120.5,
          width: 8,
          height: 8,
          background: C.gold,
        }}
      />

      <Box
        style={{
          position: "absolute",
          left: M,
          top: BODY_TOP,
          width: CONTENT_W,
          height: BODY_H,
        }}
      >
        {props.children}
      </Box>

      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: M,
          top: 676,
          width: CONTENT_W,
          height: 1,
          background: C.line,
        }}
      />
      <Text
        style={{
          position: "absolute",
          left: M,
          top: 684,
          width: 600,
          height: "auto",
          ...SANS,
          fontSize: 10,
          letterSpacing: 1.2,
          color: C.muted,
        }}
      >
        一杯咖啡的世界 · 从种子到杯中
      </Text>
      <Text
        style={{
          position: "absolute",
          left: W - M - 240,
          top: 683,
          width: 240,
          height: "auto",
          ...SERIF,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1,
          color: C.copper,
          align: "right",
        }}
      >
        {String(props.page).padStart(2, "0")} / {TOTAL_PAGES}
      </Text>

      <SpeakerNotes notes={props.notes} />
    </Slide>
  );
}

/** 章节页：满版配图 + 左侧渐变遮罩 + 大号章节序号。 */
export function ChapterSlide(props: {
  readonly id: string;
  readonly no: string;
  readonly title: string;
  readonly en: string;
  readonly image: Uint8Array;
  readonly points: readonly string[];
  readonly page: number;
  readonly notes?: string | readonly string[];
}) {
  return (
    <Slide
      id={props.id}
      background={{ image: props.image, fit: "cover" }}
      transition={FADE}
      style={{ position: "relative", width: W, height: H }}
    >
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: H,
          background: { color: C.night, alpha: 0.28 },
        }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 860,
          height: H,
          background: linearGradient(
            90,
            { color: "#120B07F2", position: 0 },
            { color: "#120B07B8", position: 0.55 },
            { color: "#120B0700", position: 1 },
          ),
        }}
      />
      <GoldFrame />

      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 178,
          width: 400,
          height: "auto",
          ...SANS,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 4,
          color: C.gold,
        }}
      >
        CHAPTER {props.no} / 04
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 92,
          top: 198,
          width: 176,
          height: "auto",
          ...SERIF,
          fontSize: 112,
          fontWeight: 700,
          lineHeight: "124px",
          color: C.gold,
        }}
      >
        {props.no}
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 272,
          top: 214,
          width: 600,
          height: "auto",
          ...SERIF,
          fontSize: 54,
          fontWeight: 700,
          lineHeight: "64px",
          color: C.cream,
        }}
      >
        {props.title}
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 274,
          top: 288,
          width: 600,
          height: "auto",
          ...SERIF,
          fontSize: 18,
          letterSpacing: 2,
          color: C.gold,
        }}
      >
        {props.en}
      </Text>
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 96,
          top: 350,
          width: 72,
          height: 2,
          background: C.gold,
        }}
      />

      <Box
        style={{
          position: "absolute",
          left: 96,
          top: 380,
          width: 540,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        {props.points.map((point) => (
          <Box
            key={point}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <Shape
              geometry={preset("diamond")}
              style={{
                width: 7,
                height: 7,
                marginTop: 9,
                flexShrink: 0,
                background: C.gold,
              }}
            />
            <Text
              style={{
                flex: 1,
                height: "auto",
                ...SANS,
                fontSize: 15,
                lineHeight: "24px",
                color: "#E3D0B4",
              }}
            >
              {point}
            </Text>
          </Box>
        ))}
      </Box>

      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 628,
          width: 300,
          height: "auto",
          ...SERIF,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2,
          color: C.creamMuted,
        }}
      >
        {String(props.page).padStart(2, "0")} / {TOTAL_PAGES}
      </Text>

      <SpeakerNotes notes={props.notes} />
    </Slide>
  );
}

/** 浅色卡片。 */
export function Card(props: {
  readonly width?: number | string;
  readonly height?: number | string;
  readonly padding?: number | readonly number[];
  readonly background?: string;
  readonly gap?: number;
  readonly style?: BoxStyle;
  readonly children?: ReactNode;
}) {
  return (
    <Box
      style={{
        width: props.width,
        height: props.height,
        padding: props.padding ?? 20,
        background: props.background ?? C.paper,
        border: { color: C.line, width: 1 },
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        gap: props.gap ?? 10,
        ...props.style,
      }}
    >
      {props.children}
    </Box>
  );
}

/** 菱形项目符号 + 正文。 */
export function Bullet(props: {
  readonly children: ReactNode;
  readonly color?: string;
  readonly size?: number;
  readonly textColor?: string;
}) {
  const size = props.size ?? 13;
  return (
    <Box
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
      }}
    >
      <Shape
        geometry={preset("diamond")}
        style={{
          width: 7,
          height: 7,
          marginTop: Math.round(size * 0.62),
          flexShrink: 0,
          background: props.color ?? C.copper,
        }}
      />
      <Text
        style={{
          flex: 1,
          height: "auto",
          ...SANS,
          fontSize: size,
          lineHeight: `${Math.round(size * 1.62)}px`,
          color: props.textColor ?? C.body,
        }}
      >
        {props.children}
      </Text>
    </Box>
  );
}

/** 页面底部的结论条。 */
export function Strip(props: {
  readonly top: number;
  readonly height?: number;
  readonly width?: number;
  readonly label: string;
  readonly children: ReactNode;
}) {
  return (
    <Box
      style={{
        position: "absolute",
        left: 0,
        top: props.top,
        width: props.width ?? CONTENT_W,
        height: props.height ?? 60,
        padding: [0, 24],
        background: C.sand,
        border: { color: C.line, width: 1 },
        borderRadius: 8,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 18,
      }}
    >
      <Text
        style={{
          height: "auto",
          textWrap: "nowrap",
          ...SANS,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2,
          color: C.copperDeep,
        }}
      >
        {props.label}
      </Text>
      <Shape
        geometry={preset("rect")}
        style={{ width: 1, height: 26, background: C.gold, flexShrink: 0 }}
      />
      <Text
        style={{
          flex: 1,
          height: "auto",
          ...SERIF,
          fontSize: 15,
          lineHeight: "24px",
          color: C.text,
        }}
      >
        {props.children}
      </Text>
    </Box>
  );
}
