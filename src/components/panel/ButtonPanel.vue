<template>
  <div class="button-panel">
    <div class="row">
      <label>文本</label>
      <el-input v-model="content" />
    </div>
    <div class="row">
      <label>字体颜色</label>
      <el-color-picker v-model="color" />
    </div>
    <div class="row">
      <label>背景颜色</label>
      <el-color-picker v-model="backgroundColor" />
    </div>
    <div class="row">
      <label>圆角</label>
      <el-input-number v-model="borderRadius" :min="0" :max="100" />
    </div>
    <div class="row">
      <label>字号</label>
      <el-input-number v-model="fontSize" :min="12" :max="72" />
    </div>
    <div class="row">
      <label>对齐</label>
      <el-select v-model="align">
        <el-option label="左对齐" value="left" />
        <el-option label="居中对齐" value="center" />
        <el-option label="右对齐" value="right" />
      </el-select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useEditorStore } from "../../stores/editor";

const props = defineProps<{ id: string }>();
const editorStore = useEditorStore();

const component = computed(() => {
  return editorStore.schema.components.find((c) => c.id === props.id);
});
const update = (key: string, value: unknown) => {
  if (component.value) {
    editorStore.updateComponentProps(props.id, { [key]: value });
  }
};
const content = computed({
  get: () => component.value?.props.content as string,
  set: (v: string) => update("content", v),
});
const color = computed({
  get: () => component.value?.props.color as string,
  set: (v: string | null) => {
    if (v) update("color", v);
  },
});
const backgroundColor = computed({
  get: () => component.value?.props.backgroundColor as string,
  set: (v: string | null) => {
    if (v) update("backgroundColor", v);
  },
});
const borderRadius = computed({
  get: () => component.value?.props.borderRadius as number,
  set: (v: number | undefined) => {
    if (v == null) return;
    update("borderRadius", v);
  },
});
const fontSize = computed({
  get: () => component.value?.props.fontSize as number,
  set: (v: number | undefined) => {
    if (v == null) return;
    update("fontSize", v);
  },
});
const align = computed({
  get: () => component.value?.props.align as "left" | "center" | "right",
  set: (v: "left" | "center" | "right") => update("align", v),
});
</script>

<style scoped></style>
