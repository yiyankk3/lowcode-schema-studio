// 组件属性
import type { ComponentSchema } from "../types/schema";

type ComponentType = ComponentSchema["type"];

// 组件属性结构：标签+默认属性
interface ComponentConfigItem {
  label: string;
  defaultProps: Record<string, unknown>;
}

// 出厂设置表
export const componentConfig: Record<ComponentType, ComponentConfigItem> = {
  Text: {
    label: "文本",
    defaultProps: {
      content: "一段文本",
      fontSize: 16,
      color: "#333333",
      align: "left",
    },
  },
  Button: {
    label: "按钮",
    defaultProps: {
      content: "一个按钮",
      color: "#ffffff",
      backgroundColor: "#409eff",
      borderRadius: 8,
      fontSize: 15,
      align: "left",
    },
  },
  Picture: {
    label: "图片",
    defaultProps: {
      url: "",
      width: 240,
      height: 160,
      borderRadius: 12,
      align: "left",
    },
  },
  Card: {
    label: "卡片",
    defaultProps: {
      title: "标题",
      titlecolor: "#000000",
      content: "内容",
      contentcolor: "#666666",
    },
  },
};

export const createComponent = (type: ComponentType): ComponentSchema => {
  return {
    id: crypto.randomUUID(),
    type,
    props: structuredClone(componentConfig[type].defaultProps),
  };
};
