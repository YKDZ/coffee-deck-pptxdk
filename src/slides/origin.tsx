import { Box, P, Shape, Text, preset } from "@officedk/pptxdk/react";

import { C, CONTENT_W, SANS, SERIF } from "../theme.ts";
import { Bullet, Card, LightSlide, Strip } from "../ui.tsx";

const MILESTONES = [
  {
    year: "15 世纪",
    place: "也门",
    text: "苏菲派僧侣为夜间祈祷饮用咖啡，是最早的可信记载",
  },
  {
    year: "1554",
    place: "伊斯坦布尔",
    text: "咖啡馆在奥斯曼首都出现，咖啡成为公共社交饮品",
  },
  {
    year: "1650s",
    place: "英国",
    text: "1650 年牛津出现英国首家咖啡馆，1652 年伦敦跟进",
  },
  {
    year: "1720s",
    place: "美洲",
    text: "1720 年咖啡苗被带到马提尼克，1727 年传入巴西",
  },
  {
    year: "1938",
    place: "瑞士",
    text: "雀巢推出速溶咖啡，咖啡进入工业化与大众化时代",
  },
  {
    year: "1971",
    place: "西雅图",
    text: "星巴克在派克市场开业，意式咖啡文化开始扩散",
  },
  {
    year: "2002",
    place: "美国",
    text: "Trish Rothgeb 提出“第三波”，精品咖啡走向产地",
  },
] as const;

const AXIS_Y = 256;
const FIRST_X = 60;
const STEP_X = 172;

/** P.04 咖啡简史时间轴 */
export function TimelineSlide() {
  return (
    <LightSlide
      id="timeline"
      kicker="01 · Origin & Spread"
      title="六个世纪：从也门到全世界"
      chapter="第一章 · 起源与传播"
      page={4}
      notes={[
        "咖啡作为饮品的最早可信记载出现在 15 世纪的也门，苏菲派僧侣用它保持夜间祈祷时的清醒。",
        "1554 年伊斯坦布尔出现咖啡馆，咖啡从宗教仪式饮品变成公共社交饮品。",
        "17 世纪进入欧洲，18 世纪随殖民种植园扩散到美洲；20 世纪的速溶与连锁咖啡馆让它成为全球商品。",
        "卡迪与山羊的传说直到 1671 年才被写下来，比也门的记载晚了两个多世纪，只能当作传说。",
      ]}
    >
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 0,
          top: AXIS_Y,
          width: CONTENT_W,
          height: 1,
          background: C.line,
        }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 0,
          top: AXIS_Y - 1,
          width: 48,
          height: 3,
          background: C.copper,
        }}
      />

      {MILESTONES.map((item, i) => {
        const cx = FIRST_X + i * STEP_X;
        const up = i % 2 === 0;
        return (
          <Box key={item.year} style={{ position: "absolute", left: 0, top: 0, width: CONTENT_W, height: 516 }}>
            <Shape
              geometry={preset("rect")}
              style={{
                position: "absolute",
                left: cx,
                top: up ? AXIS_Y - 52 : AXIS_Y + 8,
                width: 1,
                height: 44,
                background: C.gold,
              }}
            />
            <Shape
              geometry={preset("ellipse")}
              style={{
                position: "absolute",
                left: cx - 12,
                top: AXIS_Y - 12,
                width: 24,
                height: 24,
                background: C.crema,
                border: { color: C.gold, width: 1 },
              }}
            />
            <Shape
              geometry={preset("ellipse")}
              style={{
                position: "absolute",
                left: cx - 5,
                top: AXIS_Y - 5,
                width: 10,
                height: 10,
                background: C.copper,
              }}
            />
            <Box
              style={{
                position: "absolute",
                left: cx - 82,
                top: up ? AXIS_Y - 52 - 128 : AXIS_Y + 52,
                width: 164,
                height: 128,
                display: "flex",
                flexDirection: "column",
                justifyContent: up ? "flex-end" : "flex-start",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SERIF,
                  fontSize: 22,
                  fontWeight: 700,
                  color: C.text,
                  align: "center",
                }}
              >
                {item.year}
              </Text>
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SANS,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: C.copper,
                  align: "center",
                }}
              >
                {item.place}
              </Text>
              <Text
                style={{
                  width: 160,
                  height: "auto",
                  ...SANS,
                  fontSize: 12,
                  lineHeight: "19px",
                  color: C.body,
                  align: "center",
                }}
              >
                {item.text}
              </Text>
            </Box>
          </Box>
        );
      })}

      <Strip top={436} height={64} label="一句话">
        咖啡的传播史，是一部植物的全球迁移史：也门 → 奥斯曼 → 欧洲 → 美洲，种植园的扩张让它从夜祷饮品变成世界商品。
      </Strip>
    </LightSlide>
  );
}

const WAVES = [
  {
    roman: "I",
    era: "19 世纪末 – 20 世纪中",
    title: "第一波 · 大众化",
    points: [
      "咖啡从奢侈品变成日常饮品，速溶与罐装推动普及",
      "烘焙偏深，强调提神与方便，而非风味",
      "价格与便利性是竞争核心，风味尚未成为话题",
    ],
    tag: "速溶 · 真空包装 · 大众商品",
  },
  {
    roman: "II",
    era: "20 世纪中 – 20 世纪末",
    title: "第二波 · 连锁与意式",
    points: [
      "意式浓缩与拿铁走向全球，连锁咖啡馆重塑城市生活",
      "深烘拼配与“咖啡体验”成为卖点",
      "咖啡馆成为“第三空间”，消费从饮品延伸到体验",
    ],
    tag: "espresso · 拿铁 · 连锁品牌",
  },
  {
    roman: "III",
    era: "2000 年代至今",
    title: "第三波 · 精品与产地",
    points: [
      "单一产地、浅烘焙与手冲，像葡萄酒一样讨论品种与风土",
      "直接贸易与产地透明，烘焙师与种植者建立长期关系",
      "杯测、评分与风味轮成为行业通用语言",
    ],
    tag: "单一产地 · 浅烘 · 直接贸易",
  },
] as const;

/** P.05 三次浪潮 */
export function WavesSlide() {
  return (
    <LightSlide
      id="waves"
      kicker="01 · Three Waves"
      title="三次浪潮：咖啡如何被重新定义"
      chapter="第一章 · 起源与传播"
      page={5}
      notes={[
        "“第三波”一词由 Trish Rothgeb 在 2002 年提出，用来描述把咖啡当作手工农产品的运动。",
        "三次浪潮对应三种价值主张：方便、体验、产地与风味。",
        "强调：浪潮不是替代关系，速溶与连锁咖啡今天仍占全球消费的多数。",
      ]}
    >
      {WAVES.map((wave, i) => (
        <Card
          key={wave.roman}
          width={368}
          height={372}
          padding={24}
          gap={18}
          style={{ position: "absolute", left: i * 392, top: 0 }}
        >
          <Box
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Shape
              geometry={preset("ellipse")}
              style={{
                width: 52,
                height: 52,
                flexShrink: 0,
                background: C.espresso,
                ...SERIF,
                fontSize: 20,
                fontWeight: 700,
                color: C.gold,
                verticalAlign: "middle",
              }}
            >
              <P style={{ align: "center" }}>{wave.roman}</P>
            </Shape>
            <Box style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
              <Text
                style={{
                  height: "auto",
                  ...SANS,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: C.copper,
                }}
              >
                {wave.era}
              </Text>
              <Text
                style={{
                  height: "auto",
                  ...SERIF,
                  fontSize: 21,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                {wave.title}
              </Text>
            </Box>
          </Box>
          <Shape
            geometry={preset("rect")}
            style={{ width: 40, height: 2, background: C.copper }}
          />
          <Box style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            {wave.points.map((point) => (
              <Bullet key={point}>{point}</Bullet>
            ))}
          </Box>
          <Text
            style={{
              height: "auto",
              ...SANS,
              fontSize: 11,
              letterSpacing: 0.5,
              color: C.muted,
            }}
          >
            关键词：{wave.tag}
          </Text>
        </Card>
      ))}

      <Strip top={396} height={64} label="一句话">
        三次浪潮不是替代关系：今天的市场里，速溶、连锁与精品咖啡同时存在，各自服务不同的人群。
      </Strip>
    </LightSlide>
  );
}
