import { componentConfig } from "../config/componentConfig";
import type {
  ComponentSchema,
  ComponentType,
  PageSchema,
} from "../types/schema";

// 不信任外部提供的schema，需统一schema
export const normalizePageSchema = (raw: unknown) => {
  // 被丢弃的组件
  const dropped: string[] = [];
  // raw为对象取值（断言有components属性）否则置为空对象
  const obj =
    raw && typeof raw === "object" ? (raw as { components?: unknown }) : {};
  // obj.components为数组取值，否则置空数组
  const list = Array.isArray(obj.components) ? obj.components : [];
  const components: ComponentSchema[] = [];

  // 遍历每个原始组件
  for (const item of list) {
    // 校验item必须为对象，否则非法
    if (!item || typeof item !== "object") {
      dropped.push("(invalid)");
      continue;
    }
    // 断言有type和props属性
    const c = item as { type?: unknown; props?: unknown };

    const type = c.type as ComponentType;
    // 校验type必须为字符串，且有该组件注册，否则非法
    if (typeof type !== "string" || !componentConfig[type]) {
      dropped.push(String(c.type));
      continue;
    }
    // props必须为对象才取值，否则置空
    const src =
      c.props && typeof c.props === "object"
        ? (c.props as Record<string, unknown>)
        : {};

    // 统一重新生成uuid，防止冲突
    components.push({
      id: crypto.randomUUID(),
      type,
      props: { ...structuredClone(componentConfig[type].defaultProps), ...src },
    });
  }

  // 校验是否符合 PageSchema + 非法组件丢弃日志
  return { schema: { version: "1", components } satisfies PageSchema, dropped };
};
