import {
  Box,
  Image,
  Line,
  Shape,
  Span,
  Text,
  linearGradient,
  preset,
} from "@officedk/pptxdk/react";

import { BODY_TOP, C, M, SANS, SERIF, img } from "../theme.ts";
import { Bullet, Card, LightSlide, Strip } from "../ui.tsx";

const SPECIES_ROWS = [
  ["咖啡因（干重）", "约 1.2% – 1.5%", "约 2.2% – 2.7%"],
  ["染色体", "44 条（四倍体）", "22 条（二倍体）"],
  ["授粉方式", "自花授粉", "异花授粉"],
  ["适宜海拔", "多在 1,200 – 2,000 m", "多在 800 m 以下"],
  ["抗病性", "较弱，易感叶锈病", "较强，耐病虫害"],
  ["风味", "酸质明亮，香气复杂", "醇厚，苦感明显，油脂丰富"],
  ["常见用途", "精品手冲、单一产地", "意式拼配、速溶、罐装"],
] as const;

const COL_LABEL = 140;
const COL_VALUE = 294;
const ROW_H = 52;

/** P.07 阿拉比卡 vs 罗布斯塔 */
export function SpeciesSlide() {
  return (
    <LightSlide
      id="species"
      kicker="02 · Species"
      title="两个物种：阿拉比卡与罗布斯塔"
      chapter="第二章 · 豆子与风土"
      page={7}
      notes={[
        "阿拉比卡占 2025/26 全球产量的 52.8%，罗布斯塔占 47.2%（USDA）；ICO 口径下为 56.9% 与 43.1%。罗布斯塔的份额比多数人的印象更高。",
        "罗布斯塔的咖啡因含量接近阿拉比卡的两倍，这也是它更耐病虫害的原因之一。",
        "阿拉比卡是四倍体、自花授粉；罗布斯塔是二倍体、异花授粉，因此罗布斯塔的遗传多样性更丰富。",
      ]}
    >
      {/* 左栏：配图与产量构成 */}
      <Image
        src={img("species.jpg")}
        alt="两种咖啡豆的对比"
        fit="cover"
        geometry={preset("roundRect", { adj: 5000 })}
        style={{ position: "absolute", left: 0, top: 0, width: 400, height: 248 }}
      />
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 262,
          width: 400,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "17px",
          color: C.muted,
        }}
      >
        左：阿拉比卡（豆形椭圆、中线弯曲）｜右：罗布斯塔（豆形圆小、中线平直）
      </Text>

      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 318,
          width: 400,
          height: "auto",
          ...SANS,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: C.copper,
        }}
      >
        2025/26 产量构成（USDA）
      </Text>
      <Box
        style={{
          position: "absolute",
          left: 0,
          top: 344,
          width: 400,
          height: 20,
          display: "flex",
          flexDirection: "row",
          gap: 2,
        }}
      >
        <Box style={{ width: 211, height: 20, background: C.copper, borderRadius: 4 }} />
        <Box style={{ flex: 1, height: 20, background: C.espresso, borderRadius: 4 }} />
      </Box>
      <Box
        style={{
          position: "absolute",
          left: 0,
          top: 374,
          width: 400,
          display: "flex",
          flexDirection: "row",
          gap: 24,
        }}
      >
        <Box style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Shape geometry={preset("rect")} style={{ width: 10, height: 10, background: C.copper }} />
          <Text style={{ height: "auto", textWrap: "nowrap", ...SANS, fontSize: 12, color: C.text }}>
            阿拉比卡 52.8%
          </Text>
        </Box>
        <Box style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Shape geometry={preset("rect")} style={{ width: 10, height: 10, background: C.espresso }} />
          <Text style={{ height: "auto", textWrap: "nowrap", ...SANS, fontSize: 12, color: C.text }}>
            罗布斯塔 47.2%
          </Text>
        </Box>
      </Box>
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 410,
          width: 400,
          height: "auto",
          ...SANS,
          fontSize: 12,
          lineHeight: "19px",
          color: C.body,
        }}
      >
        罗布斯塔的份额高于常见印象：近年巴西与越南的罗布斯塔产量持续增长。
      </Text>

      {/* 右栏：对比表 */}
      <Box
        style={{
          position: "absolute",
          left: 424,
          top: 0,
          width: 728,
          height: 40 + SPECIES_ROWS.length * ROW_H,
          background: C.paper,
          border: { color: C.line, width: 1 },
          borderRadius: 8,
        }}
      />
      <Shape
        geometry={preset("round2SameRect", { adj1: 20000, adj2: 0 })}
        style={{
          position: "absolute",
          left: 424,
          top: 0,
          width: 728,
          height: 40,
          background: C.espresso,
        }}
      />
      {(["维度", "阿拉比卡  Coffea arabica", "罗布斯塔  Coffea canephora"] as const).map(
        (label, i) => (
          <Text
            key={label}
            style={{
              position: "absolute",
              left: 424 + (i === 0 ? 0 : COL_LABEL + (i - 1) * COL_VALUE),
              top: 0,
              width: i === 0 ? COL_LABEL : COL_VALUE,
              height: 40,
              paddingLeft: 18,
              ...(i === 0 ? SANS : SERIF),
              fontSize: i === 0 ? 11 : 14,
              fontWeight: 700,
              letterSpacing: i === 0 ? 1.5 : 0.3,
              color: i === 0 ? C.gold : C.cream,
              verticalAlign: "middle",
            }}
          >
            {label}
          </Text>
        ),
      )}
      {SPECIES_ROWS.map((row, r) => {
        const top = 40 + r * ROW_H;
        return (
          <Box
            key={row[0]}
            style={{ position: "absolute", left: 424, top, width: 728, height: ROW_H }}
          >
            {r > 0 ? (
              <Shape
                geometry={preset("rect")}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 728,
                  height: 1,
                  background: C.line,
                }}
              />
            ) : null}
            {row.map((cell, c) => (
              <Text
                key={c}
                style={{
                  position: "absolute",
                  left: c === 0 ? 0 : COL_LABEL + (c - 1) * COL_VALUE,
                  top: 0,
                  width: c === 0 ? COL_LABEL : COL_VALUE,
                  height: ROW_H,
                  paddingLeft: 18,
                  ...SANS,
                  fontSize: c === 0 ? 12 : 13,
                  fontWeight: c === 0 ? 700 : 400,
                  color: c === 0 ? C.muted : c === 1 ? C.text : C.body,
                  verticalAlign: "middle",
                }}
              >
                {cell}
              </Text>
            ))}
          </Box>
        );
      })}

      <Text
        style={{
          position: "absolute",
          left: 424,
          top: 424,
          width: 728,
          height: "auto",
          ...SANS,
          fontSize: 12,
          lineHeight: "19px",
          color: C.muted,
        }}
      >
        风味与用途的差异，本质上来自化学组成：罗布斯塔的咖啡因与绿原酸含量更高，阿拉比卡的脂质与糖分更丰富。
      </Text>
    </LightSlide>
  );
}

const PROCESSES = [
  {
    name: "水洗",
    en: "WASHED",
    steps: "去皮 → 发酵 → 水洗 → 干燥",
    points: ["酸质干净，风味清晰明亮", "耗水量大，设备投入高"],
    origins: "常见于：埃塞俄比亚、肯尼亚、哥伦比亚",
    image: "process-washed.jpg",
  },
  {
    name: "日晒",
    en: "NATURAL",
    steps: "整果直接干燥 → 去壳",
    points: ["果香与甜感饱满，层次浓郁", "干燥期长，发酵风险高"],
    origins: "常见于：埃塞俄比亚、巴西、也门",
    image: "process-natural.jpg",
  },
  {
    name: "蜜处理",
    en: "HONEY",
    steps: "去皮 → 保留部分果胶 → 干燥",
    points: ["甜感与醇厚度居中", "按果胶保留量分级"],
    origins: "常见于：哥斯达黎加、巴西、巴拿马",
    image: "process-honey.jpg",
  },
] as const;

/** P.08 三种处理法 */
export function ProcessingSlide() {
  return (
    <LightSlide
      id="processing"
      kicker="02 · Processing"
      title="处理法：风味的第二道工序"
      chapter="第二章 · 豆子与风土"
      page={8}
      notes={[
        "处理法指的是从咖啡果到生豆的加工方式，核心是“何时去掉果肉与果胶”以及“如何干燥”。",
        "水洗风味干净、日晒果香浓郁、蜜处理介于两者之间；同一支豆子换一种处理法，杯中风味可以判若两杯。",
        "处理法不是优劣之分，而是风味取向的选择；近年也有厌氧发酵等实验性处理。",
      ]}
    >
      {PROCESSES.map((p, i) => (
        <Card
          key={p.en}
          width={368}
          height={420}
          padding={12}
          gap={0}
          style={{ position: "absolute", left: i * 392, top: 0 }}
        >
          <Image
            src={img(p.image)}
            alt={`${p.name}处理${p.en}`}
            fit="cover"
            geometry={preset("roundRect", { adj: 6000 })}
            style={{ width: 344, height: 176 }}
          />
          <Box
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              padding: [16, 10, 8, 10],
              flex: 1,
            }}
          >
            <Box
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "baseline",
                gap: 12,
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
                }}
              >
                {p.name}
              </Text>
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SANS,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: C.copper,
                }}
              >
                {p.en}
              </Text>
            </Box>
            <Text
              style={{
                height: "auto",
                ...SANS,
                fontSize: 12,
                lineHeight: "18px",
                color: C.muted,
              }}
            >
              {p.steps}
            </Text>
            <Shape
              geometry={preset("rect")}
              style={{ width: "100%", height: 1, background: C.line }}
            />
            <Box style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              {p.points.map((point) => (
                <Bullet key={point}>{point}</Bullet>
              ))}
            </Box>
            <Text
              style={{
                height: "auto",
                ...SANS,
                fontSize: 11,
                color: C.muted,
              }}
            >
              {p.origins}
            </Text>
          </Box>
        </Card>
      ))}

      <Strip top={452} height={64} label="一句话">
        处理法改变的是“发酵与干燥”的路径——它与品种、产地一起，写下生豆风味的前半段。
      </Strip>
    </LightSlide>
  );
}

const ROAST_LEVELS = [
  { name: "极浅", sub: "一爆前后", color: "#B98E5E" },
  { name: "浅烘", sub: "一爆后", color: "#9A6B3F" },
  { name: "中烘", sub: "一爆结束", color: "#7A4E2D" },
  { name: "中深", sub: "二爆前", color: "#5A3620" },
  { name: "深烘", sub: "二爆后", color: "#3A2216" },
] as const;

const RIGHT_X = 424;
const CHART_X0 = RIGHT_X + 56;
const CHART_W = 640;
const CHART_Y_BOTTOM = 354;
const CHART_H = 190;

/** 形状与文字使用正文区坐标；Line 的端点使用整页坐标。 */
const chartX = (minute: number) => CHART_X0 + (minute / 12) * CHART_W;
const chartY = (temp: number) => CHART_Y_BOTTOM - (temp / 250) * CHART_H;
const lineX = (minute: number) => M + chartX(minute);
const lineY = (temp: number) => BODY_TOP + chartY(temp);

const ROAST_CURVE = [
  [0, 190],
  [0.8, 120],
  [1.5, 92],
  [3, 125],
  [5, 160],
  [7, 185],
  [8, 196],
  [9.5, 210],
  [10.5, 224],
  [11.5, 232],
] as const;

/** P.09 烘焙 */
export function RoastingSlide() {
  return (
    <LightSlide
      id="roasting"
      kicker="02 · Roasting"
      title="烘焙：风味在时间里生成"
      chapter="第二章 · 豆子与风土"
      page={9}
      notes={[
        "生豆几乎没有咖啡香：香气物质主要在烘焙中由梅纳反应、焦糖化等反应生成。",
        "约 196°C 出现“一爆”，豆体膨胀开裂；约 224°C 出现“二爆”，此时油脂开始渗出。",
        "烘焙越深，酸质越低、苦感与醇厚度越高；浅烘保留更多产地风味。",
        "曲线为示意，实际曲线随豆种、含水率与烘焙机而变化。",
      ]}
    >
      {/* 左栏：配图与三个阶段 */}
      <Image
        src={img("roast.jpg")}
        alt="烘焙机冷却盘中的咖啡豆"
        fit="cover"
        geometry={preset("roundRect", { adj: 4500 })}
        style={{ position: "absolute", left: 0, top: 0, width: 400, height: 300 }}
      />
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 314,
          width: 400,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "17px",
          color: C.muted,
        }}
      >
        烘焙机冷却盘：豆子出炉后被迅速降温，把风味停在最佳位置。
      </Text>
      <Box
        style={{
          position: "absolute",
          left: 0,
          top: 372,
          width: 400,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <Bullet size={12}>
          <Span style={{ fontWeight: 700, color: C.text }}>脱水期　</Span>
          水分蒸发，豆体由青转黄
        </Bullet>
        <Bullet size={12}>
          <Span style={{ fontWeight: 700, color: C.text }}>梅纳反应　</Span>
          氨基酸与还原糖反应，产生坚果与麦芽香气
        </Bullet>
        <Bullet size={12}>
          <Span style={{ fontWeight: 700, color: C.text }}>焦糖化　</Span>
          糖类受热焦糖化，甜感与苦感此消彼长
        </Bullet>
      </Box>

      {/* 右栏：烘焙度光谱 */}
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: RIGHT_X,
          top: 0,
          width: 728,
          height: 6,
          borderRadius: 3,
          background: linearGradient(
            90,
            { color: "#C9A26B", position: 0 },
            { color: "#8A5A3C", position: 0.5 },
            { color: "#2E1B12", position: 1 },
          ),
        }}
      />
      {ROAST_LEVELS.map((level, i) => {
        const cx = RIGHT_X + 72 + i * 146;
        return (
          <Box key={level.name} style={{ position: "absolute", left: cx - 60, top: 20, width: 120 }}>
            <Shape
              geometry={preset("ellipse")}
              style={{
                position: "absolute",
                left: 37,
                top: 0,
                width: 46,
                height: 32,
                background: level.color,
                rotate: -18,
              }}
            />
            <Text
              style={{
                position: "absolute",
                left: 0,
                top: 42,
                width: 120,
                height: "auto",
                ...SANS,
                fontSize: 12,
                fontWeight: 700,
                color: C.text,
                align: "center",
              }}
            >
              {level.name}
            </Text>
            <Text
              style={{
                position: "absolute",
                left: 0,
                top: 61,
                width: 120,
                height: "auto",
                ...SANS,
                fontSize: 10,
                color: C.muted,
                align: "center",
              }}
            >
              {level.sub}
            </Text>
          </Box>
        );
      })}
      {[
        { x: RIGHT_X + 145, label: "一爆 ≈ 196°C" },
        { x: RIGHT_X + 583, label: "二爆 ≈ 224°C" },
      ].map((mark) => (
        <Box key={mark.label} style={{ position: "absolute", left: mark.x - 80, top: 104, width: 160 }}>
          <Shape
            geometry={preset("rect")}
            style={{ position: "absolute", left: 79.5, top: 0, width: 1, height: 10, background: C.copper }}
          />
          <Text
            style={{
              position: "absolute",
              left: 0,
              top: 14,
              width: 160,
              height: "auto",
              ...SANS,
              fontSize: 11,
              fontWeight: 700,
              color: C.copper,
              align: "center",
            }}
          >
            {mark.label}
          </Text>
        </Box>
      ))}

      {/* 右栏：烘焙曲线示意 */}
      <Text
        style={{
          position: "absolute",
          left: RIGHT_X,
          top: 146,
          width: 500,
          height: "auto",
          ...SANS,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: C.copper,
        }}
      >
        烘焙曲线示意：豆温随时间变化
      </Text>
      {[100, 200].map((temp) => (
        <Line
          key={temp}
          from={{ x: lineX(0), y: lineY(temp) }}
          to={{ x: lineX(12), y: lineY(temp) }}
          stroke={{ color: C.line, width: 1, style: "dashed" }}
        />
      ))}
      <Line
        from={{ x: lineX(0), y: lineY(0) }}
        to={{ x: lineX(12), y: lineY(0) }}
        stroke={{ color: C.muted, width: 1 }}
      />
      <Line
        from={{ x: lineX(0), y: lineY(250) }}
        to={{ x: lineX(0), y: lineY(0) }}
        stroke={{ color: C.muted, width: 1 }}
      />
      {[0, 3, 6, 9, 12].map((minute) => (
        <Text
          key={minute}
          style={{
            position: "absolute",
            left: chartX(minute) - 30,
            top: CHART_Y_BOTTOM + 6,
            width: 60,
            height: "auto",
            ...SANS,
            fontSize: 10,
            color: C.muted,
            align: "center",
          }}
        >
          {minute === 12 ? "12 min" : minute}
        </Text>
      ))}
      {[0, 100, 200].map((temp) => (
        <Text
          key={temp}
          style={{
            position: "absolute",
            left: CHART_X0 - 52,
            top: chartY(temp) - 8,
            width: 44,
            height: "auto",
            ...SANS,
            fontSize: 10,
            color: C.muted,
            align: "right",
          }}
        >
          {temp === 0 ? "0°C" : temp}
        </Text>
      ))}
      {ROAST_CURVE.slice(0, -1).map((point, i) => {
        const next = ROAST_CURVE[i + 1]!;
        return (
          <Line
            key={point[0]}
            from={{ x: lineX(point[0]), y: lineY(point[1]) }}
            to={{ x: lineX(next[0]), y: lineY(next[1]) }}
            stroke={{ color: C.copper, width: 2.25 }}
          />
        );
      })}
      {[
        { minute: 1.5, temp: 92, label: "回温点", color: C.gold, dx: -74, dy: 6 },
        { minute: 8, temp: 196, label: "一爆", color: C.copper, dx: -66, dy: -30 },
        { minute: 10.5, temp: 224, label: "二爆", color: C.cherry, dx: -30, dy: -30 },
      ].map((mark) => (
        <Box key={mark.label} style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0 }}>
          <Shape
            geometry={preset("ellipse")}
            style={{
              position: "absolute",
              left: chartX(mark.minute) - 5,
              top: chartY(mark.temp) - 5,
              width: 10,
              height: 10,
              background: mark.color,
              border: { color: C.crema, width: 1.5 },
            }}
          />
          <Text
            style={{
              position: "absolute",
              left: chartX(mark.minute) + mark.dx,
              top: chartY(mark.temp) + mark.dy,
              width: 60,
              height: "auto",
              ...SANS,
              fontSize: 11,
              fontWeight: 700,
              color: mark.color === C.gold ? C.copperDeep : mark.color,
              align: "center",
            }}
          >
            {mark.label}
          </Text>
        </Box>
      ))}

      <Box
        style={{
          position: "absolute",
          left: RIGHT_X,
          top: 400,
          width: 728,
          display: "flex",
          flexDirection: "row",
          gap: 24,
        }}
      >
        <Box style={{ width: 352 }}>
          <Bullet size={12}>烘焙越深，酸质越低，苦感与醇厚度越高</Bullet>
        </Box>
        <Box style={{ width: 352 }}>
          <Bullet size={12}>浅烘保留更多产地风味，深烘强调烘焙味</Bullet>
        </Box>
      </Box>
      <Text
        style={{
          position: "absolute",
          left: RIGHT_X,
          top: 462,
          width: 728,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "17px",
          color: C.muted,
        }}
      >
        一爆与二爆的温度会随豆种、含水率与烘焙机而变化，图中曲线仅作示意。
      </Text>
    </LightSlide>
  );
}
