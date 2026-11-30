import { componentConfig } from "../config/componentConfig";
import type { PageSchema } from "../types/schema";
import { normalizePageSchema } from "../utils/schemaNormalize";

const MOCK_PAGE: PageSchema = {
  version: "1",
  components: [
    {
      id: "mock1",
      type: "Picture",
      props: {
        url: "https://news.scnu.edu.cn/media/image/2024/06/20240626_847800.jpeg.v",
        width: 1000,
        height: 161,
        borderRadius: 12,
        align: "right",
      },
    },
    {
      id: "mock2",
      type: "Text",
      props: {
        content: "2026-2027学年 期末考试安排",
        fontSize: 19,
        color: "#333333",
        align: "center",
      },
    },
    {
      id: "mock3",
      type: "Text",
      props: {
        content: "共4门",
        fontSize: 14,
        color: "#aaa3a3",
        align: "center",
      },
    },
    {
      id: "mock4",
      type: "Card",
      props: {
        title: "图形学",
        titlecolor: "#000000",
        content: "2027.1.5 下午14：30-16：30",
        contentcolor: "#666666",
      },
    },
    {
      id: "mock5",
      type: "Card",
      props: {
        title: "计算机网络",
        titlecolor: "#000000",
        content: "2027.1.6 下午14：30-16：30",
        contentcolor: "#666666",
      },
    },
    {
      id: "mock6",
      type: "Card",
      props: {
        title: "物联网基础",
        titlecolor: "#000000",
        content: "2027.1.12 上午 8：30-11：00",
        contentcolor: "#666666",
      },
    },
    {
      id: "mock7",
      type: "Card",
      props: {
        title: "计算机体系结构",
        titlecolor: "#000000",
        content: "2027.1.13 上午8：30-11：00",
        contentcolor: "#666666",
      },
    },
  ],
};

// 自动生成系统提示词
// Object.entries把对象转为[key,value]的数组（...展开字符串数组）
const buildSystemPrompt = () =>
  [
    "你是一个低代码页面生成器，只需要输出JSON，不要解释，不要markdown围挡",
    '结构：{"version":1,"components":[{"type":"xxx,"props":{...}}]}',
    "可用组件：",
    ...Object.entries(componentConfig).map(
      ([type, cfg]) =>
        `-${type}(${cfg.label}:props形如${JSON.stringify(cfg.defaultProps)})`,
    ),
  ].join("\n");

// 防止生成md围挡：剥md开头的```json或``` + 结尾的```
const strip = (text: string) =>
  text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

// 系统prompt+用户输入prompt
const callModel = async (system: string, user: string) => {
  const res = await fetch(
    `${import.meta.env.VITE_AI_BASE_URL}/chat/completions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_AI_KEY}`,
      },
      body: JSON.stringify({
        model: import.meta.env.VITE_AI_MODEL,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    },
  );
  if (!res.ok)
    throw new Error(`模型调用失败：${res.status} ${await res.text()}`);
  const data = await res.json();
  return (data.choices?.[0]?.message?.content as string) ?? "";
};

// 主入口：调用ai生成PageSchema
export const generatePageSchema = async (description: string) => {
  // 断网状态，导入MOCK_APGE
  if (import.meta.env.VITE_AI_MODEL == 1) {
    return normalizePageSchema(MOCK_PAGE);
  }
  const system = buildSystemPrompt();
  const text = await callModel(system, description);
  let json: unknown;
  try {
    json = JSON.parse(strip(text));
  } catch {
    // JSON解析失败：让大模型重试一次
    const repaired = await callModel(
      system,
      `上次输出不是合法JSON，请制输出修正后的JSON：\n${text}`,
    );
    json = JSON.parse(strip(repaired));
  }
  const result = normalizePageSchema(json);
  if (!result.schema.components.length) throw new Error("为生成有效组件");
  return result;
};
