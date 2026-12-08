import {
  Box,
  Notes,
  P,
  Shape,
  Slide,
  Text,
  linearGradient,
  preset,
} from "@officedk/pptxdk/react";

import { C, H, SANS, SERIF, W, img } from "../theme.ts";
import { FADE, GoldFrame, TOTAL_PAGES } from "../ui.tsx";

const COVER_STATS = [
  { v: "178.8 百万袋", k: "2025/26 全球产量（USDA）" },
  { v: "≈ 12 kg", k: "芬兰人均年消费（ICO）" },
  { v: "18–22 %", k: "推荐萃取率区间（SCA）" },
] as const;

const AGENDA = [
  {
    no: "01",
    title: "起源与传播",
    desc: "从也门的苏菲僧侣到全球商品，六个世纪的旅程",
    pages: "P.04 – 05",
  },
  {
    no: "02",
    title: "豆子与风土",
    desc: "物种、处理法与烘焙，决定一杯咖啡的底色",
    pages: "P.07 – 09",
  },
  {
    no: "03",
    title: "冲煮与风味",
    desc: "萃取的科学，以及风味轮的读法",
    pages: "P.11 – 13",
  },
  {
    no: "04",
    title: "产业与健康",
    desc: "全球产量与消费版图，以及健康证据",
    pages: "P.15 – 16",
  },
] as const;

const TAKEAWAYS = [
  { no: "01", title: "历史", text: "从也门到全球，六个世纪的传播与演变" },
  { no: "02", title: "风土", text: "物种、产地、处理法与烘焙，共同决定杯中风味" },
  { no: "03", title: "科学", text: "研磨、水温与粉水比，决定一杯咖啡的平衡" },
] as const;

/** P.01 封面 */
export function CoverSlide() {
  return (
    <Slide
      id="cover"
      background={{ image: img("cover.jpg"), fit: "cover" }}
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
          background: { color: C.night, alpha: 0.22 },
        }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 880,
          height: H,
          background: linearGradient(
            90,
            { color: "#120B07F0", position: 0 },
            { color: "#120B07B0", position: 0.55 },
            { color: "#120B0700", position: 1 },
          ),
        }}
      />
      <GoldFrame />

      <Box
        style={{
          position: "absolute",
          left: 80,
          top: 86,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Shape
          geometry={preset("diamond")}
          style={{ width: 9, height: 9, background: C.gold }}
        />
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 4,
            color: C.gold,
          }}
        >
          COFFEE · 咖啡风物志
        </Text>
      </Box>

      <Text
        style={{
          position: "absolute",
          left: 78,
          top: 212,
          width: 800,
          height: "auto",
          ...SERIF,
          fontSize: 76,
          fontWeight: 700,
          lineHeight: "92px",
          letterSpacing: 2,
          color: C.cream,
        }}
      >
        一杯咖啡的世界
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 80,
          top: 322,
          width: 720,
          height: "auto",
          ...SERIF,
          fontSize: 24,
          lineHeight: "36px",
          color: "#E3D0B4",
        }}
      >
        从种子到杯中：历史、风土、烘焙与冲煮
      </Text>
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 80,
          top: 382,
          width: 88,
          height: 2,
          background: C.gold,
        }}
      />
      <Text
        style={{
          position: "absolute",
          left: 80,
          top: 406,
          width: 660,
          height: "auto",
          ...SANS,
          fontSize: 14,
          lineHeight: "24px",
          letterSpacing: 0.5,
          color: C.creamMuted,
        }}
      >
        六个世纪的传播 · 两个主要栽培种 · 三种处理法 · 一杯黄金萃取
      </Text>

      <Box
        style={{
          position: "absolute",
          left: 80,
          top: 540,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {COVER_STATS.map((stat, i) => (
          <Box
            key={stat.k}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {i > 0 ? (
              <Shape
                geometry={preset("rect")}
                style={{
                  width: 1,
                  height: 52,
                  marginLeft: 30,
                  marginRight: 30,
                  background: { color: C.gold, alpha: 0.4 },
                }}
              />
            ) : null}
            <Box style={{ width: 200, display: "flex", flexDirection: "column", gap: 8 }}>
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SERIF,
                  fontSize: 28,
                  fontWeight: 700,
                  color: C.cream,
                }}
              >
                {stat.v}
              </Text>
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SANS,
                  fontSize: 11,
                  letterSpacing: 0.5,
                  color: C.creamMuted,
                }}
              >
                {stat.k}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>

      <Text
        style={{
          position: "absolute",
          left: 80,
          top: 640,
          width: 640,
          height: "auto",
          ...SANS,
          fontSize: 10,
          letterSpacing: 1.5,
          color: "#9C8871",
        }}
      >
        资料截至 2026 年 12 月 · 数据来源见第 {TOTAL_PAGES} 页
      </Text>

      <Notes style={{ ...SANS, fontSize: 12, color: C.text }}>
        <P>
          开场：咖啡是世界上最被广泛饮用的饮品之一，但它从种子到杯中的旅程远比想象的长。
        </P>
        <P>
          这份演示分四章：起源与传播、豆子与风土、冲煮与风味、产业与健康。全程约 20 分钟。
        </P>
      </Notes>
    </Slide>
  );
}

/** P.02 目录 */
export function AgendaSlide() {
  return (
    <Slide
      id="agenda"
      transition={FADE}
      style={{
        position: "relative",
        width: W,
        height: H,
        background: linearGradient(
          135,
          { color: "#1C120C", position: 0 },
          { color: "#2B1B13", position: 0.6 },
          { color: "#170F0A", position: 1 },
        ),
      }}
    >
      <GoldFrame />

      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 196,
          width: 300,
          height: "auto",
          ...SANS,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 4,
          color: C.gold,
        }}
      >
        CONTENTS
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 92,
          top: 214,
          width: 320,
          height: "auto",
          ...SERIF,
          fontSize: 88,
          fontWeight: 700,
          lineHeight: "104px",
          color: C.cream,
        }}
      >
        目录
      </Text>
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 96,
          top: 344,
          width: 72,
          height: 2,
          background: C.gold,
        }}
      />
      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 372,
          width: 372,
          height: "auto",
          ...SANS,
          fontSize: 15,
          lineHeight: "26px",
          color: C.creamMuted,
        }}
      >
        四个章节，十八页。从历史到科学，完整认识一杯咖啡。
      </Text>

      {AGENDA.map((item, i) => {
        const top = 150 + i * 108;
        return (
          <Box key={item.no} style={{ position: "absolute", left: 520, top, width: 640, height: 108 }}>
            {i > 0 ? (
              <Shape
                geometry={preset("rect")}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 640,
                  height: 1,
                  background: C.lineDark,
                }}
              />
            ) : null}
            <Text
              style={{
                position: "absolute",
                left: 0,
                top: 22,
                width: 90,
                height: "auto",
                ...SERIF,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: "52px",
                color: C.gold,
              }}
            >
              {item.no}
            </Text>
            <Text
              style={{
                position: "absolute",
                left: 96,
                top: 20,
                width: 380,
                height: "auto",
                ...SERIF,
                fontSize: 26,
                fontWeight: 700,
                lineHeight: "34px",
                color: C.cream,
              }}
            >
              {item.title}
            </Text>
            <Text
              style={{
                position: "absolute",
                left: 96,
                top: 60,
                width: 400,
                height: "auto",
                ...SANS,
                fontSize: 13,
                lineHeight: "20px",
                color: C.creamMuted,
              }}
            >
              {item.desc}
            </Text>
            <Text
              style={{
                position: "absolute",
                left: 500,
                top: 28,
                width: 140,
                height: "auto",
                ...SANS,
                fontSize: 12,
                letterSpacing: 1,
                color: C.gold,
                align: "right",
              }}
            >
              {item.pages}
            </Text>
          </Box>
        );
      })}

      <Text
        style={{
          position: "absolute",
          left: 520,
          top: 604,
          width: 640,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "18px",
          color: "#8C7A69",
          align: "right",
        }}
      >
        P.01 封面 · P.02 目录 · P.03 / 06 / 10 / 14 章节页 · P.17 结语 · P.18 资料来源
      </Text>

      <Notes style={{ ...SANS, fontSize: 12, color: C.text }}>
        <P>四个章节彼此独立，可以按听众兴趣调整顺序或只讲其中一章。</P>
      </Notes>
    </Slide>
  );
}

/** P.17 结语 */
export function ClosingSlide() {
  return (
    <Slide
      id="closing"
      background={{ image: img("closing.jpg"), fit: "cover" }}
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
          background: { color: C.night, alpha: 0.3 },
        }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 900,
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
          top: 150,
          width: 300,
          height: "auto",
          ...SANS,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 4,
          color: C.gold,
        }}
      >
        EPILOGUE
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 94,
          top: 178,
          width: 700,
          height: "auto",
          ...SERIF,
          fontSize: 50,
          fontWeight: 700,
          lineHeight: "64px",
          color: C.cream,
        }}
      >
        一杯咖啡，值得被认真对待
      </Text>
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 96,
          top: 266,
          width: 72,
          height: 2,
          background: C.gold,
        }}
      />
      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 290,
          width: 620,
          height: "auto",
          ...SANS,
          fontSize: 16,
          lineHeight: "26px",
          color: "#E3D0B4",
        }}
      >
        它既是六个世纪的历史，也是风土与科学的结晶。
      </Text>

      <Box
        style={{
          position: "absolute",
          left: 96,
          top: 366,
          width: 640,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {TAKEAWAYS.map((item) => (
          <Box
            key={item.no}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "baseline",
              gap: 18,
            }}
          >
            <Text
              style={{
                width: 40,
                height: "auto",
                ...SERIF,
                fontSize: 24,
                fontWeight: 700,
                color: C.gold,
              }}
            >
              {item.no}
            </Text>
            <Text
              style={{
                width: 64,
                height: "auto",
                ...SERIF,
                fontSize: 20,
                fontWeight: 700,
                color: C.cream,
              }}
            >
              {item.title}
            </Text>
            <Text
              style={{
                flex: 1,
                height: "auto",
                ...SANS,
                fontSize: 14,
                lineHeight: "22px",
                color: C.creamMuted,
              }}
            >
              {item.text}
            </Text>
          </Box>
        ))}
      </Box>

      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 584,
          width: 500,
          height: "auto",
          ...SERIF,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 2,
          color: C.gold,
        }}
      >
        谢谢聆听 · Q & A
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 96,
          top: 628,
          width: 500,
          height: "auto",
          ...SANS,
          fontSize: 11,
          letterSpacing: 1,
          color: "#9C8871",
        }}
      >
        资料来源与配图说明见下一页
      </Text>

      <Notes style={{ ...SANS, fontSize: 12, color: C.text }}>
        <P>收束：三个 takeaways——历史、风土、科学。</P>
        <P>留出提问时间；常见问题可围绕冲煮参数、健康与产地展开。</P>
      </Notes>
    </Slide>
  );
}
