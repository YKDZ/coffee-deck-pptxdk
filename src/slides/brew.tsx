import {
  Box,
  Image,
  Line,
  P,
  Shape,
  Text,
  blockArc,
  preset,
} from "@officedk/pptxdk/react";

import { BODY_TOP, C, M, SANS, SERIF, img } from "../theme.ts";
import { Card, LightSlide, Strip } from "../ui.tsx";

const BREW_COLS = [156, 128, 124, 120, 112, 160] as const;
const BREW_HEADERS = ["方法", "粉水比", "水温", "时间", "研磨度", "口感"] as const;
const BREW_ROWS = [
  {
    name: "意式浓缩",
    en: "Espresso",
    cells: ["1 : 2", "90–96°C", "25–30 s", "极细", "浓郁，油脂厚"],
  },
  {
    name: "手冲",
    en: "Pour-over",
    cells: ["1 : 15–17", "92–96°C", "2.5–3.5 min", "中细", "干净，层次清晰"],
  },
  {
    name: "法压",
    en: "French press",
    cells: ["1 : 15", "93–96°C", "4 min", "粗", "醇厚，有油脂"],
  },
  {
    name: "摩卡壶",
    en: "Moka pot",
    cells: ["1 : 8–10", "≈ 100°C", "3–5 min", "细", "浓稠，偏苦"],
  },
  {
    name: "冷萃",
    en: "Cold brew",
    cells: ["1 : 8–12", "室温 / 冷水", "12–24 h", "粗", "甜感高，酸度低"],
  },
] as const;

const BREW_TIPS = [
  { title: "研磨度", text: "越细萃取越快；过细易苦涩，过粗易寡淡" },
  { title: "水温", text: "越高萃取越快；浅烘宜高温，深烘宜低温" },
  { title: "粉水比", text: "主要决定浓度，同时影响萃取率" },
] as const;

const colLeft = (index: number) =>
  BREW_COLS.slice(0, index).reduce((sum, w) => sum + w, 0);

/** P.11 五种常见冲煮方法 */
export function BrewingSlide() {
  const rowH = 60;
  const headH = 38;
  return (
    <LightSlide
      id="brewing"
      kicker="03 · Brewing"
      title="五种常见冲煮方法"
      chapter="第三章 · 冲煮与风味"
      page={11}
      notes={[
        "不同方法的差别，本质上是压力、温度、接触时间与过滤方式的不同组合。",
        "意式浓缩用高压在几十秒内完成萃取；冷萃用长时间低温换取低酸与高甜。",
        "表中参数是常见推荐范围，不是硬性标准：豆种、烘焙度与个人口味都会改变最佳参数。",
      ]}
    >
      {/* 左：参数对照表 */}
      <Box
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 800,
          height: headH + BREW_ROWS.length * rowH,
          background: C.paper,
          border: { color: C.line, width: 1 },
          borderRadius: 8,
        }}
      />
      <Shape
        geometry={preset("round2SameRect", { adj1: 21053, adj2: 0 })}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 800,
          height: headH,
          background: C.espresso,
        }}
      />
      {BREW_HEADERS.map((label, i) => (
        <Text
          key={label}
          style={{
            position: "absolute",
            left: colLeft(i),
            top: 0,
            width: BREW_COLS[i],
            height: headH,
            paddingLeft: 16,
            ...SANS,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: C.gold,
            verticalAlign: "middle",
          }}
        >
          {label}
        </Text>
      ))}
      {BREW_ROWS.map((row, r) => {
        const top = headH + r * rowH;
        return (
          <Box key={row.name} style={{ position: "absolute", left: 0, top, width: 800, height: rowH }}>
            {r > 0 ? (
              <Shape
                geometry={preset("rect")}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 800,
                  height: 1,
                  background: C.line,
                }}
              />
            ) : null}
            <Box
              style={{
                position: "absolute",
                left: colLeft(0),
                top: 0,
                width: BREW_COLS[0],
                height: rowH,
                paddingLeft: 16,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 3,
              }}
            >
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SERIF,
                  fontSize: 16,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                {row.name}
              </Text>
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SANS,
                  fontSize: 10,
                  letterSpacing: 0.5,
                  color: C.muted,
                }}
              >
                {row.en}
              </Text>
            </Box>
            {row.cells.map((cell, c) => (
              <Text
                key={c}
                style={{
                  position: "absolute",
                  left: colLeft(c + 1),
                  top: 0,
                  width: BREW_COLS[c + 1],
                  height: rowH,
                  paddingLeft: 16,
                  ...SANS,
                  fontSize: 13,
                  color: C.body,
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
          left: 0,
          top: 352,
          width: 800,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "17px",
          color: C.muted,
        }}
      >
        参数为常见推荐范围，实际以豆种、烘焙度与个人口味为准。
      </Text>

      {/* 右：配图与三个变量 */}
      <Image
        src={img("brew-methods.jpg")}
        alt="五种冲煮器具"
        fit="cover"
        geometry={preset("roundRect", { adj: 6000 })}
        style={{ position: "absolute", left: 824, top: 0, width: 328, height: 196 }}
      />
      {BREW_TIPS.map((tip, i) => (
        <Card
          key={tip.title}
          width={328}
          height={92}
          padding={[14, 16]}
          gap={6}
          style={{ position: "absolute", left: 824, top: 212 + i * 104 }}
        >
          <Text
            style={{
              height: "auto",
              ...SERIF,
              fontSize: 15,
              fontWeight: 700,
              color: C.copperDeep,
            }}
          >
            {tip.title}
          </Text>
          <Text
            style={{
              height: "auto",
              ...SANS,
              fontSize: 12,
              lineHeight: "19px",
              color: C.body,
            }}
          >
            {tip.text}
          </Text>
        </Card>
      ))}

      <Strip top={392} height={64} width={800} label="共通点">
        所有方法都在控制同一组变量：研磨度、水温、粉水比——它们共同决定萃取率与浓度。
      </Strip>
    </LightSlide>
  );
}

const PLOT_LEFT = 56;
const PLOT_TOP = 24;
const PLOT_W = 624;
const PLOT_H = 380;
/** 形状与文字使用正文区坐标；Line 的端点使用整页坐标。 */
const plotX = (yieldPct: number) => PLOT_LEFT + ((yieldPct - 14) / 12) * PLOT_W;
const plotY = (tds: number) => PLOT_TOP + PLOT_H - (tds - 0.8) * PLOT_H;
const lineX = (yieldPct: number) => M + plotX(yieldPct);
const lineY = (tds: number) => BODY_TOP + plotY(tds);

const EXTRACTION_STATS = [
  { v: "1 : 18", k: "粉水比（约 55 g/L）" },
  { v: "90–96 °C", k: "冲煮水温" },
  { v: "18–22 %", k: "萃取率" },
  { v: "1.15–1.35 %", k: "浓度 TDS" },
] as const;

/** P.12 萃取的黄金区间 */
export function ExtractionSlide() {
  return (
    <LightSlide
      id="extraction"
      kicker="03 · Extraction"
      title="萃取的黄金区间"
      chapter="第三章 · 冲煮与风味"
      page={12}
      notes={[
        "萃取率指从咖啡粉中溶出的物质占粉重的比例；浓度（TDS）指咖啡液中溶解物的占比。",
        "SCA 的 Golden Cup 标准建议：粉水比约 1:18、水温 90–96°C、萃取率 18–22%、浓度 1.15–1.35%。",
        "萃取不足偏酸、偏涩；萃取过度偏苦、偏杂。粉水比主要改变浓度，研磨度与水温主要改变萃取率。",
        "计算示例：15 g 粉、250 g 咖啡液、TDS 1.30%，萃取率 = 1.30% × 250 ÷ 15 ≈ 21.7%。",
      ]}
    >
      {/* 左：冲煮控制图 */}
      <Box
        style={{
          position: "absolute",
          left: plotX(14),
          top: PLOT_TOP,
          width: plotX(18) - plotX(14),
          height: PLOT_H,
          background: "#F3E6D4",
        }}
      />
      <Box
        style={{
          position: "absolute",
          left: plotX(18),
          top: PLOT_TOP,
          width: plotX(22) - plotX(18),
          height: PLOT_H,
          background: "#EBD9BC",
        }}
      />
      <Box
        style={{
          position: "absolute",
          left: plotX(22),
          top: PLOT_TOP,
          width: plotX(26) - plotX(22),
          height: PLOT_H,
          background: "#F3E6D4",
        }}
      />
      {[
        [lineX(18), lineY(1.8), lineX(18), lineY(0.8)],
        [lineX(22), lineY(1.8), lineX(22), lineY(0.8)],
        [lineX(14), lineY(1.15), lineX(26), lineY(1.15)],
        [lineX(14), lineY(1.35), lineX(26), lineY(1.35)],
      ].map(([x1, y1, x2, y2], i) => (
        <Line
          key={i}
          from={{ x: x1!, y: y1! }}
          to={{ x: x2!, y: y2! }}
          stroke={{ color: C.muted, width: 1, style: "dashed" }}
        />
      ))}
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: plotX(18),
          top: plotY(1.35),
          width: plotX(22) - plotX(18),
          height: plotY(1.15) - plotY(1.35),
          background: { color: C.gold, alpha: 0.5 },
          border: { color: C.copper, width: 1.5 },
        }}
      />
      <Line
        from={{ x: lineX(14.4), y: lineY(0.8) }}
        to={{ x: lineX(26), y: lineY(26 / 18) }}
        stroke={{ color: C.copperDeep, width: 1.5 }}
      />
      <Line
        from={{ x: lineX(14), y: lineY(14 / 15) }}
        to={{ x: lineX(26), y: lineY(26 / 15) }}
        stroke={{ color: C.copperDeep, width: 1.5 }}
      />
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: PLOT_LEFT,
          top: PLOT_TOP,
          width: PLOT_W,
          height: PLOT_H,
          background: "none",
          border: { color: C.muted, width: 1 },
        }}
      />

      {[
        { cx: (plotX(14) + plotX(18)) / 2, title: "萃取不足", sub: "酸 · 涩 · 生青" },
        { cx: (plotX(18) + plotX(22)) / 2, title: "黄金区间", sub: "甜 · 酸 · 苦 平衡" },
        { cx: (plotX(22) + plotX(26)) / 2, title: "萃取过度", sub: "苦 · 杂 · 木质" },
      ].map((zone) => (
        <Box
          key={zone.title}
          style={{
            position: "absolute",
            left: zone.cx - 100,
            top: PLOT_TOP + 14,
            width: 200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Text
            style={{
              height: "auto",
              ...SERIF,
              fontSize: 16,
              fontWeight: 700,
              color: C.text,
              align: "center",
            }}
          >
            {zone.title}
          </Text>
          <Text
            style={{
              height: "auto",
              textWrap: "nowrap",
              ...SANS,
              fontSize: 11,
              color: C.body,
              align: "center",
            }}
          >
            {zone.sub}
          </Text>
        </Box>
      ))}
      {[
        { ey: 14, tds: 14 / 15, label: "1 : 15" },
        { ey: 14.4, tds: 0.8, label: "1 : 18" },
      ].map((ratio) => (
        <Text
          key={ratio.label}
          style={{
            position: "absolute",
            left: plotX(ratio.ey) + 8,
            top: plotY(ratio.tds) - 26,
            width: 56,
            height: "auto",
            textWrap: "nowrap",
            ...SANS,
            fontSize: 11,
            fontWeight: 700,
            color: C.copperDeep,
          }}
        >
          {ratio.label}
        </Text>
      ))}
      {[14, 18, 22, 26].map((ey) => (
        <Text
          key={ey}
          style={{
            position: "absolute",
            left: plotX(ey) - 30,
            top: PLOT_TOP + PLOT_H + 6,
            width: 60,
            height: "auto",
            ...SANS,
            fontSize: 10,
            color: C.muted,
            align: "center",
          }}
        >
          {ey}%
        </Text>
      ))}
      {[0.8, 1.15, 1.35, 1.8].map((tds) => (
        <Text
          key={tds}
          style={{
            position: "absolute",
            left: 4,
            top: plotY(tds) - 8,
            width: 44,
            height: "auto",
            ...SANS,
            fontSize: 10,
            color: C.muted,
            align: "right",
          }}
        >
          {tds.toFixed(2)}
        </Text>
      ))}
      <Text
        style={{
          position: "absolute",
          left: PLOT_LEFT,
          top: 2,
          width: 300,
          height: "auto",
          ...SANS,
          fontSize: 11,
          color: C.muted,
        }}
      >
        浓度 TDS（%）
      </Text>
      <Text
        style={{
          position: "absolute",
          left: PLOT_LEFT + PLOT_W / 2 - 150,
          top: PLOT_TOP + PLOT_H + 26,
          width: 300,
          height: "auto",
          ...SANS,
          fontSize: 11,
          color: C.muted,
          align: "center",
        }}
      >
        萃取率（%）
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 462,
          width: 700,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "17px",
          color: C.muted,
        }}
      >
        冲煮控制图（示意）：斜线为固定粉水比，同一粉水比下，萃取率越高，浓度也越高。
      </Text>

      {/* 右：关键参数与公式 */}
      {EXTRACTION_STATS.map((stat, i) => (
        <Card
          key={stat.k}
          width={202}
          height={100}
          padding={[16, 18]}
          gap={8}
          style={{
            position: "absolute",
            left: 724 + (i % 2) * 226,
            top: Math.floor(i / 2) * 124,
          }}
        >
          <Text
            style={{
              height: "auto",
              ...SERIF,
              fontSize: 26,
              fontWeight: 700,
              color: C.text,
            }}
          >
            {stat.v}
          </Text>
          <Text
            style={{
              height: "auto",
              ...SANS,
              fontSize: 11,
              color: C.muted,
            }}
          >
            {stat.k}
          </Text>
        </Card>
      ))}
      <Card
        width={428}
        height={140}
        padding={[18, 20]}
        gap={10}
        style={{ position: "absolute", left: 724, top: 248 }}
      >
        <Text
          style={{
            height: "auto",
            ...SERIF,
            fontSize: 16,
            fontWeight: 700,
            color: C.text,
          }}
        >
          怎么算萃取率
        </Text>
        <Text
          style={{
            height: "auto",
            ...SERIF,
            fontSize: 15,
            fontWeight: 700,
            color: C.copperDeep,
          }}
        >
          萃取率 = 浓度 × 咖啡液重 ÷ 粉重
        </Text>
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 12,
            lineHeight: "19px",
            color: C.muted,
          }}
        >
          例：15 g 粉 → 250 g 咖啡液，TDS 1.30% → 萃取率 ≈ 21.7%
        </Text>
      </Card>
      <Card
        width={428}
        height={112}
        padding={[16, 20]}
        gap={8}
        background={C.sand}
        style={{ position: "absolute", left: 724, top: 404 }}
      >
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: C.copperDeep,
          }}
        >
          不在图上的意式浓缩
        </Text>
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 12,
            lineHeight: "19px",
            color: C.body,
          }}
        >
          它的浓度通常在 8%–12% TDS，萃取率却同样落在 18%–22% 附近。
        </Text>
      </Card>
    </LightSlide>
  );
}

const WHEEL_CX = 280;
const WHEEL_CY = 258;
const INNER_R = 150;
const OUTER_R = 226;
const INNER_THICKNESS = (INNER_R - 84) / (INNER_R * 2);
const OUTER_THICKNESS = (OUTER_R - INNER_R) / (OUTER_R * 2);

const CATEGORIES = [
  { name: "水果", color: "#B5483A", fg: "#FFF4E6", items: ["柑橘", "莓果", "热带水果"] },
  { name: "花香", color: "#C2748A", fg: "#FFF4E6", items: ["茉莉", "橙花", "玫瑰"] },
  { name: "甜感", color: "#D2A85C", fg: "#2A1D15", items: ["蜂蜜", "焦糖", "香草"] },
  { name: "坚果可可", color: "#8A5A3C", fg: "#FFF4E6", items: ["杏仁", "榛果", "黑巧"] },
  { name: "香料", color: "#A8572F", fg: "#FFF4E6", items: ["肉桂", "丁香", "胡椒"] },
  { name: "烘焙", color: "#4A3328", fg: "#FFF4E6", items: ["烟熏", "焦苦", "麦芽"] },
  { name: "植物", color: "#5E7150", fg: "#FFF4E6", items: ["青草", "茶叶", "雪松"] },
  { name: "酸质发酵", color: "#C9963A", fg: "#2A1D15", items: ["柠檬酸", "酒香", "发酵果香"] },
  { name: "其他", color: "#8C8A86", fg: "#FFF4E6", items: ["纸味", "橡胶", "化学味"] },
] as const;

const SEGMENT = 360 / CATEGORIES.length;

function mixWithCream(hex: string, ratio: number): string {
  const base = [0xf6, 0xef, 0xe4];
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const mixed = rgb.map((v, i) => Math.round(v * (1 - ratio) + base[i]! * ratio));
  return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** P.13 风味轮 */
export function FlavorWheelSlide() {
  return (
    <LightSlide
      id="flavor-wheel"
      kicker="03 · Flavor"
      title="风味轮：如何描述一杯咖啡"
      chapter="第三章 · 冲煮与风味"
      page={13}
      notes={[
        "风味轮把咖啡中常见的风味描述词按家族排列：内圈是大类，外圈是具体描述。",
        "它是一套共同语言：帮助不同的人对同一杯咖啡给出可比较的描述，而不是评判好坏。",
        "“其他”一类通常指缺陷风味，如纸味、橡胶味、化学味。",
        "杯测时常用的描述方式：先说大类，再补充具体描述与强度。",
      ]}
    >
      {/* 左：原生矢量风味轮 */}
      {CATEGORIES.map((cat, i) => {
        const start = -90 + i * SEGMENT;
        const end = start + SEGMENT;
        const mid = ((start + end) / 2) * (Math.PI / 180);
        return (
          <Box key={cat.name} style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0 }}>
            <Shape
              geometry={blockArc({
                startAngle: start + 0.8,
                endAngle: end - 0.8,
                thickness: INNER_THICKNESS,
              })}
              style={{
                position: "absolute",
                left: WHEEL_CX - INNER_R,
                top: WHEEL_CY - INNER_R,
                width: INNER_R * 2,
                height: INNER_R * 2,
                background: cat.color,
              }}
            />
            {cat.items.map((item, j) => {
              const sub = SEGMENT / cat.items.length;
              return (
                <Shape
                  key={item}
                  geometry={blockArc({
                    startAngle: start + j * sub + 0.5,
                    endAngle: start + (j + 1) * sub - 0.5,
                    thickness: OUTER_THICKNESS,
                  })}
                  style={{
                    position: "absolute",
                    left: WHEEL_CX - OUTER_R,
                    top: WHEEL_CY - OUTER_R,
                    width: OUTER_R * 2,
                    height: OUTER_R * 2,
                    background: mixWithCream(cat.color, 0.32 + j * 0.16),
                  }}
                />
              );
            })}
            <Text
              style={{
                position: "absolute",
                left: WHEEL_CX + Math.cos(mid) * 117 - 34,
                top: WHEEL_CY + Math.sin(mid) * 117 - 11,
                width: 68,
                height: 22,
                ...SERIF,
                fontSize: 13,
                fontWeight: 700,
                color: cat.fg,
                align: "center",
                verticalAlign: "middle",
              }}
            >
              {cat.name}
            </Text>
          </Box>
        );
      })}
      <Shape
        geometry={preset("ellipse")}
        style={{
          position: "absolute",
          left: WHEEL_CX - 84,
          top: WHEEL_CY - 84,
          width: 168,
          height: 168,
          background: C.crema,
          border: { color: C.gold, width: 1.5 },
          ...SERIF,
          fontSize: 22,
          fontWeight: 700,
          color: C.text,
          verticalAlign: "middle",
        }}
      >
        <P style={{ align: "center" }}>风味轮</P>
        <P
          style={{
            align: "center",
            ...SANS,
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: 2,
            color: C.copper,
            spacingAfter: 0,
          }}
        >
          FLAVOR WHEEL
        </P>
      </Shape>

      {/* 右：图例与说明 */}
      {CATEGORIES.map((cat, i) => (
        <Box
          key={cat.name}
          style={{
            position: "absolute",
            left: 592,
            top: i * 42,
            width: 560,
            height: 42,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Shape
            geometry={preset("roundRect", { adj: 30000 })}
            style={{ width: 14, height: 14, flexShrink: 0, background: cat.color }}
          />
          <Text
            style={{
              width: 96,
              height: "auto",
              ...SERIF,
              fontSize: 15,
              fontWeight: 700,
              color: C.text,
            }}
          >
            {cat.name}
          </Text>
          <Text
            style={{
              flex: 1,
              height: "auto",
              ...SANS,
              fontSize: 13,
              color: C.body,
            }}
          >
            {cat.items.join(" · ")}
          </Text>
          {i < CATEGORIES.length - 1 ? (
            <Shape
              geometry={preset("rect")}
              style={{
                position: "absolute",
                left: 0,
                top: 41,
                width: 560,
                height: 1,
                background: C.line,
              }}
            />
          ) : null}
        </Box>
      ))}
      <Card
        width={560}
        height={120}
        padding={[18, 22]}
        gap={12}
        background={C.sand}
        style={{ position: "absolute", left: 592, top: 396 }}
      >
        <Text
          style={{
            height: "auto",
            ...SERIF,
            fontSize: 15,
            lineHeight: "24px",
            color: C.text,
          }}
        >
          风味轮是一套共同语言：它不评判好坏，只帮助我们说清楚“喝到了什么”。
        </Text>
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 11,
            lineHeight: "17px",
            color: C.muted,
          }}
        >
          参考：SCA 与世界咖啡研究会（WCR）2016 年发布的 Tasters Wheel。
        </Text>
      </Card>
    </LightSlide>
  );
}
