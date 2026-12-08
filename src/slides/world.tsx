import { Box, Image, Shape, Text, preset } from "@officedk/pptxdk/react";

import { C, SANS, SERIF, img } from "../theme.ts";
import { Bullet, Card, LightSlide } from "../ui.tsx";

const PRODUCERS = [
  { name: "巴西", value: 63.0 },
  { name: "越南", value: 31.7 },
  { name: "哥伦比亚", value: 12.5 },
  { name: "印度尼西亚", value: 12.4 },
  { name: "埃塞俄比亚", value: 11.6 },
] as const;

const PER_CAPITA = [
  { name: "芬兰", kg: 12.0 },
  { name: "挪威", kg: 9.9 },
  { name: "冰岛", kg: 9.0 },
  { name: "丹麦", kg: 8.7 },
  { name: "荷兰", kg: 8.4 },
] as const;

const BAR_SCALE = 6;

/** P.15 全球产量与消费 */
export function GlobalSlide() {
  return (
    <LightSlide
      id="global"
      kicker="04 · Global"
      title="全球咖啡版图：产量与消费"
      chapter="第四章 · 产业与健康"
      page={15}
      notes={[
        "2025/26 全球产量 1.836 亿袋、消费 1.806 亿袋（ICO），供需差 +300 万袋，为四年来首次过剩。",
        "USDA 口径的 2025/26 产量为 1.788 亿袋，并预计 2026/27 达 1.897 亿袋；两套口径略有差异。",
        "巴西一国约占全球产量的三分之一以上，且存在明显的“大小年”周期。",
        "人均消费最高的不是意大利，而是北欧：芬兰约 12 kg/年。图中人均数据为 ICO 口径，经行业资料转引。",
        "咖啡是约 1,250 万个种植家庭的主要收入来源，产地价格波动直接影响他们的生计。",
      ]}
    >
      {/* 左：产量前五 */}
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 320,
          height: "auto",
          ...SERIF,
          fontSize: 17,
          fontWeight: 700,
          color: C.text,
        }}
      >
        2025/26 产量前五
      </Text>
      <Text
        style={{
          position: "absolute",
          left: 300,
          top: 5,
          width: 340,
          height: "auto",
          ...SANS,
          fontSize: 11,
          color: C.muted,
          align: "right",
        }}
      >
        百万袋（60 kg/袋）· USDA
      </Text>
      <Shape
        geometry={preset("rect")}
        style={{
          position: "absolute",
          left: 123,
          top: 44,
          width: 1,
          height: 356,
          background: C.line,
        }}
      />
      {PRODUCERS.map((p, i) => {
        const top = 44 + i * 72;
        const width = Math.round(p.value * BAR_SCALE);
        return (
          <Box key={p.name} style={{ position: "absolute", left: 0, top, width: 640, height: 72 }}>
            <Text
              style={{
                position: "absolute",
                left: 0,
                top: 9,
                width: 112,
                height: 26,
                ...SANS,
                fontSize: 14,
                fontWeight: 700,
                color: C.text,
                align: "right",
                verticalAlign: "middle",
              }}
            >
              {p.name}
            </Text>
            <Shape
              geometry={preset("roundRect", { adj: 16000 })}
              style={{
                position: "absolute",
                left: 124,
                top: 9,
                width,
                height: 26,
                background: i === 0 ? C.copperDeep : C.copper,
              }}
            />
            <Text
              style={{
                position: "absolute",
                left: 124 + width + 12,
                top: 9,
                width: 80,
                height: 26,
                ...SERIF,
                fontSize: 18,
                fontWeight: 700,
                color: C.text,
                verticalAlign: "middle",
              }}
            >
              {p.value.toFixed(1)}
            </Text>
          </Box>
        );
      })}
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 416,
          width: 640,
          height: "auto",
          ...SANS,
          fontSize: 12,
          lineHeight: "19px",
          color: C.body,
        }}
      >
        USDA 口径全球合计 178.8 百万袋，巴西约占 35%；ICO 口径为 183.6 百万袋。
      </Text>

      {/* 右：供需、人均消费与种植者 */}
      <Card
        width={488}
        height={176}
        padding={[18, 22]}
        gap={12}
        style={{ position: "absolute", left: 664, top: 0 }}
      >
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: C.copper,
          }}
        >
          全球供需（2025/26 · ICO）
        </Text>
        <Box style={{ display: "flex", flexDirection: "row", gap: 24 }}>
          {[
            { v: "183.6", k: "产量 · 百万袋" },
            { v: "180.6", k: "消费 · 百万袋" },
          ].map((stat) => (
            <Box key={stat.k} style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
              <Text
                style={{
                  height: "auto",
                  ...SERIF,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                {stat.v}
              </Text>
              <Text style={{ height: "auto", ...SANS, fontSize: 12, color: C.body }}>
                {stat.k}
              </Text>
            </Box>
          ))}
        </Box>
        <Text style={{ height: "auto", ...SANS, fontSize: 12, color: C.body }}>
          供需差 +3.0 百万袋，四年来首次转为过剩
        </Text>
      </Card>

      <Card
        width={488}
        height={204}
        padding={[18, 22]}
        gap={0}
        style={{ position: "absolute", left: 664, top: 192 }}
      >
        <Box
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <Text
            style={{
              height: "auto",
              ...SANS,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: C.copper,
            }}
          >
            人均年消费前五
          </Text>
          <Text style={{ height: "auto", textWrap: "nowrap", ...SANS, fontSize: 10, color: C.muted }}>
            kg 生豆当量 · ICO 数据
          </Text>
        </Box>
        <Box style={{ display: "flex", flexDirection: "column", marginTop: 12 }}>
          {PER_CAPITA.map((c) => (
            <Box
              key={c.name}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                height: 28,
                gap: 12,
              }}
            >
              <Text
                style={{
                  width: 72,
                  height: "auto",
                  ...SANS,
                  fontSize: 13,
                  color: C.text,
                }}
              >
                {c.name}
              </Text>
              <Shape
                geometry={preset("roundRect", { adj: 25000 })}
                style={{
                  width: Math.round(c.kg * 18),
                  height: 12,
                  background: C.gold,
                }}
              />
              <Text
                style={{
                  height: "auto",
                  textWrap: "nowrap",
                  ...SERIF,
                  fontSize: 14,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                {c.kg.toFixed(1)}
              </Text>
            </Box>
          ))}
        </Box>
      </Card>

      <Card
        width={488}
        height={104}
        padding={[16, 22]}
        gap={6}
        background={C.sand}
        style={{ position: "absolute", left: 664, top: 412 }}
      >
        <Text
          style={{
            height: "auto",
            ...SERIF,
            fontSize: 32,
            fontWeight: 700,
            color: C.copperDeep,
          }}
        >
          1,250 万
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
          个咖啡种植家庭以咖啡为主要收入来源（ICO）
        </Text>
      </Card>
    </LightSlide>
  );
}

const EVIDENCE = [
  {
    tag: "致癌性 · IARC 2016",
    title: "从“可能致癌”改为“无法归类”",
    text: "国际癌症研究机构审阅 1,000 余项研究后，将饮用咖啡从 2B 类（可能致癌）调整为 3 类（无法归类为致癌物）。",
  },
  {
    tag: "长期风险 · BMJ 2017",
    title: "每天 3–4 杯与更低的死亡风险相关",
    text: "伞状综述显示，每天 3–4 杯咖啡与最低的全因死亡风险相关（RR ≈ 0.85），2 型糖尿病、肝硬化、肝癌等风险亦呈负相关。属观察性证据，不能证明因果。",
  },
  {
    tag: "咖啡因 · EFSA 2015",
    title: "健康成人每天不超过 400 mg",
    text: "每天不超过 400 mg（约 2–3 杯），单次不超过 200 mg，孕期不超过 200 mg。体内半衰期约 3–7 小时，下午饮用可能影响睡眠。",
  },
] as const;

const CAUTIONS = [
  "未过滤咖啡（法压、煮咖啡）含咖啡醇，可能升高 LDL 胆固醇",
  "加糖与奶油会显著提高热量",
  "孕期、哺乳期及心律失常人群应遵医嘱限制",
] as const;

/** P.16 咖啡与健康 */
export function HealthSlide() {
  return (
    <LightSlide
      id="health"
      kicker="04 · Health"
      title="咖啡与健康：证据怎么说"
      chapter="第四章 · 产业与健康"
      page={16}
      notes={[
        "2016 年 IARC 把咖啡从 2B 类调整为 3 类，这是对“咖啡致癌”误解的一次权威更正。",
        "2017 年 BMJ 伞状综述汇总了多项 meta 分析：每天 3–4 杯与最低的全因死亡风险相关，但这是观察性证据。",
        "咖啡因的安全上限：健康成人每天 400 mg（约 2–3 杯 355 ml 的咖啡，FDA）；孕期 200 mg。个体代谢差异很大，睡眠受影响者应减少下午的摄入。",
        "强调：健康效应来自咖啡本身，加糖加奶油会改变结论。",
      ]}
    >
      {/* 左：配图与注意事项 */}
      <Image
        src={img("health.jpg")}
        alt="一杯黑咖啡"
        fit="cover"
        geometry={preset("roundRect", { adj: 4300 })}
        style={{ position: "absolute", left: 0, top: 0, width: 420, height: 280 }}
      />
      <Text
        style={{
          position: "absolute",
          left: 0,
          top: 294,
          width: 420,
          height: "auto",
          ...SANS,
          fontSize: 11,
          lineHeight: "17px",
          color: C.muted,
        }}
      >
        按 FDA 的说法，400 mg 咖啡因约相当于 2–3 杯 355 ml 的咖啡。
      </Text>
      <Card
        width={420}
        height={190}
        padding={[18, 20]}
        gap={12}
        background={C.sand}
        style={{ position: "absolute", left: 0, top: 326 }}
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
          需要留意
        </Text>
        <Box style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {CAUTIONS.map((item) => (
            <Bullet key={item} size={12}>
              {item}
            </Bullet>
          ))}
        </Box>
      </Card>

      {/* 右：三条证据 */}
      {EVIDENCE.map((item, i) => (
        <Card
          key={item.tag}
          width={708}
          height={156}
          padding={[18, 24]}
          gap={8}
          style={{ position: "absolute", left: 444, top: i * 174 }}
        >
          <Text
            style={{
              height: "auto",
              ...SANS,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: C.copper,
            }}
          >
            {item.tag}
          </Text>
          <Text
            style={{
              height: "auto",
              ...SERIF,
              fontSize: 19,
              fontWeight: 700,
              color: C.text,
            }}
          >
            {item.title}
          </Text>
          <Text
            style={{
              height: "auto",
              ...SANS,
              fontSize: 13,
              lineHeight: "21px",
              color: C.body,
            }}
          >
            {item.text}
          </Text>
        </Card>
      ))}
    </LightSlide>
  );
}

const DATA_SOURCES = [
  "USDA FAS. Coffee: World Markets and Trade. July 2026.（产量、消费量）",
  "International Coffee Organization（ICO）. Coffee Market Report 及 ico.org 官网数据。（消费量、种植家庭数）",
  "IARC. Press Release No. 244, 15 June 2016: IARC Monographs evaluate drinking coffee, maté, and very hot beverages.",
  "Poole R, et al. Coffee consumption and health: umbrella review of meta-analyses of multiple health outcomes. BMJ 2017;359:j5024.",
  "EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on the safety of caffeine. EFSA Journal 2015;13(5):4102.",
  "U.S. FDA. Spilling the Beans: How Much Caffeine is Too Much?",
  "Specialty Coffee Association（SCA）. Golden Cup Standard.（冲煮参数）",
  "Wikipedia: History of coffee / Coffee roasting / Coffee extraction / Coffea arabica / Robusta coffee.（时间点与基础数据的交叉参考）",
] as const;

const PRODUCTION_NOTES = [
  "配图：13 张，均由 AI 图像模型生成（2026 年 12 月），统一为深色静物摄影风格；未使用第三方版权图片。",
  "图表：时间轴、烘焙曲线、冲煮控制图、风味轮与条形图均为 PPTX 原生矢量形状，可在 PowerPoint / LibreOffice 中直接编辑。",
  "字体：Noto Serif CJK SC（标题）、Noto Sans CJK SC（正文），均为本机已安装字体。",
  "制作：pptxdk 0.4.0（React API）生成，LibreOffice 26.8 渲染校验。",
] as const;

/** P.18 资料来源与说明 */
export function SourcesSlide() {
  return (
    <LightSlide
      id="sources"
      kicker="Appendix"
      title="资料来源与说明"
      chapter="附录"
      page={18}
      notes={["所有数据均标注来源与年份；引用时请以原始报告为准。"]}
    >
      <Box
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 552,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <Text
          style={{
            height: "auto",
            ...SERIF,
            fontSize: 17,
            fontWeight: 700,
            color: C.copperDeep,
          }}
        >
          数据与研究
        </Text>
        {DATA_SOURCES.map((source) => (
          <Bullet key={source} size={11.5}>
            {source}
          </Bullet>
        ))}
      </Box>

      <Box
        style={{
          position: "absolute",
          left: 600,
          top: 0,
          width: 552,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <Text
          style={{
            height: "auto",
            ...SERIF,
            fontSize: 17,
            fontWeight: 700,
            color: C.copperDeep,
          }}
        >
          配图与制作
        </Text>
        {PRODUCTION_NOTES.map((note) => (
          <Bullet key={note} size={11.5}>
            {note}
          </Bullet>
        ))}
      </Box>

      <Card
        width={1152}
        height={92}
        padding={[16, 22]}
        gap={8}
        background={C.sand}
        style={{ position: "absolute", left: 0, top: 424 }}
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
          说明
        </Text>
        <Text
          style={{
            height: "auto",
            ...SANS,
            fontSize: 12,
            lineHeight: "20px",
            color: C.body,
          }}
        >
          不同机构统计口径不同（USDA 以 60 kg/袋计，ICO 另有口径），数值以原始报告为准；冲煮参数为常见推荐范围，而非强制标准。数据截至 2026 年 12 月。
        </Text>
      </Card>
    </LightSlide>
  );
}
