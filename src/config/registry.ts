// 组件映射：不同type映射对应的组件
import TextWidget from "../components/renderer/widgets/TextWidget.vue";
import ButtonWidget from "../components/renderer/widgets/ButtonWidget.vue";
import PictureWidget from "../components/renderer/widgets/PictureWidget.vue";
import CardWidget from "../components/renderer/widgets/CardWidget.vue";
import type { ComponentType } from "../types/schema";
import type { Component } from "vue";

export const registry:Record<ComponentType,Component>={
  Text:TextWidget,
  Button:ButtonWidget,
  Picture:PictureWidget,
  Card:CardWidget
}