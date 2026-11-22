// 组件类型
export type ComponentType = "Text" | "Button" | "Picture" | "Card";
// 单个组件信息
export interface ComponentSchema {
  id: string;
  type: ComponentType;
  props: Record<string, unknown>; // 组件属性
}
// 整个页面=一个ComponentSchema数组
export interface PageSchema {
  version: string; // 数据兼容逻辑：版本一样，正常加载
  components: ComponentSchema[];
}
