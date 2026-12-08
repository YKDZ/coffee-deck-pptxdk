import { Deck } from "@officedk/pptxdk/react";

import { ProcessingSlide, RoastingSlide, SpeciesSlide } from "./src/slides/beans.tsx";
import { BrewingSlide, ExtractionSlide, FlavorWheelSlide } from "./src/slides/brew.tsx";
import { AgendaSlide, ClosingSlide, CoverSlide } from "./src/slides/cover.tsx";
import { TimelineSlide, WavesSlide } from "./src/slides/origin.tsx";
import { GlobalSlide, HealthSlide, SourcesSlide } from "./src/slides/world.tsx";
import { H, SANS, W, theme } from "./src/theme.ts";
import { ChapterSlide } from "./src/ui.tsx";
import { img } from "./src/theme.ts";

/**
 * 《一杯咖啡的世界》—— 18 页中文演示稿。
 * 章节：起源与传播 / 豆子与风土 / 冲煮与风味 / 产业与健康。
 */
export default (
  <Deck
    width={W}
    height={H}
    title="一杯咖啡的世界：从种子到杯中"
    theme={theme}
    style={{ ...SANS, color: "#2A1D15" }}
  >
    <CoverSlide />
    <AgendaSlide />

    <ChapterSlide
      id="chapter-origin"
      no="01"
      title="起源与传播"
      en="Origin & Spread"
      image={img("ch1-history.jpg")}
      points={[
        "从也门到全世界：六个世纪的传播路径",
        "三次浪潮：大众化、连锁化与精品化",
      ]}
      page={3}
      notes={["第一章：咖啡从哪里来，又如何成为全球商品。"]}
    />
    <TimelineSlide />
    <WavesSlide />

    <ChapterSlide
      id="chapter-beans"
      no="02"
      title="豆子与风土"
      en="Species, Processing & Roasting"
      image={img("ch2-origin.jpg")}
      points={[
        "两个主要栽培种：阿拉比卡与罗布斯塔",
        "三种处理法与五个烘焙度，决定风味底色",
      ]}
      page={6}
      notes={["第二章：决定一杯咖啡风味的三个上游环节。"]}
    />
    <SpeciesSlide />
    <ProcessingSlide />
    <RoastingSlide />

    <ChapterSlide
      id="chapter-brew"
      no="03"
      title="冲煮与风味"
      en="Brewing, Extraction & Flavor"
      image={img("ch3-brew.jpg")}
      points={[
        "五种常见冲煮方法与参数对照",
        "萃取的黄金区间，以及风味轮的读法",
      ]}
      page={10}
      notes={["第三章：从参数到杯中风味。"]}
    />
    <BrewingSlide />
    <ExtractionSlide />
    <FlavorWheelSlide />

    <ChapterSlide
      id="chapter-world"
      no="04"
      title="产业与健康"
      en="Global Market & Health"
      image={img("ch4-world.jpg")}
      points={[
        "全球产量与消费版图：巴西、越南与北欧",
        "健康证据：IARC、BMJ 与 EFSA 的结论",
      ]}
      page={14}
      notes={["第四章：咖啡作为全球产业，以及它与健康的关系。"]}
    />
    <GlobalSlide />
    <HealthSlide />

    <ClosingSlide />
    <SourcesSlide />
  </Deck>
);
