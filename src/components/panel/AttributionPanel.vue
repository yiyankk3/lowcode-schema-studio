<template>
  <div v-if="selectedComponent">
    <p>{{ componentConfig[selectedComponent.type].label }}</p>
    <TextPanel
      v-if="selectedComponent.type === 'Text'"
      :id="selectedComponent.id"
    />
    <ButtonPanel
      v-else-if="selectedComponent.type === 'Button'"
      :id="selectedComponent.id"
    />
    <PicturePanel
      v-else-if="selectedComponent.type === 'Picture'"
      :id="selectedComponent.id"
    />
    <CardPanel
      v-else-if="selectedComponent.type === 'Card'"
      :id="selectedComponent.id"
    />
  </div>
  <p v-else>未选中组件</p>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useEditorStore } from "../../stores/editor";
import { componentConfig } from "../../config/componentConfig";
import TextPanel from "./TextPanel.vue";
import ButtonPanel from "./ButtonPanel.vue";
import PicturePanel from "./PicturePanel.vue";
import CardPanel from "./CardPanel.vue";

const editorStore = useEditorStore();

const selectedComponent = computed(() => {
  return editorStore.schema.components.find(
    (c) => c.id === editorStore.selectedId,
  );
});
const handleUpdate = (key: string, raw: string) => {
  const component = selectedComponent.value;
  if (!component) return;
  const current = component.props[key];
  const value = typeof current === "number" ? Number(raw) : raw;
  editorStore.updateComponentProps(component.id, { [key]: value });
};
</script>

<style scoped></style>
