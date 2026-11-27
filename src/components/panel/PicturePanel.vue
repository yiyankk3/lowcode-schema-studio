<template>
  <div class="picture-panel">
    <div class="row">
      <label>图片地址</label>
      <el-input v-model="url" placeholder="https://..." />
    </div>
    <div class="row">
      <label>宽度</label>
      <el-input-number v-model="width" :min="40" :max="1000" />
    </div>
    <div class="row">
      <label>高度</label>
      <el-input-number v-model="height" :min="40" :max="1000" />
    </div>
    <div class="row">
      <label>圆角</label>
      <el-input-number v-model="borderRadius" :min="0" :max="100" />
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

const editorStore = useEditorStore();
const props = defineProps<{ id: string }>();
const component = computed(() => {
  return editorStore.schema.components.find((c) => c.id === props.id);
});
const update = (key: string, value: unknown) => {
  if (component.value) {
    editorStore.updateComponentProps(props.id, { [key]: value });
  }
};
const url = computed({
  get: () => component.value?.props.url as string,
  set: (v: string) => update("url", v),
});
const width = computed({
  get: () => component.value?.props.width as number,
  set: (v: number | undefined) => {
    if (v == null) return;
    update("width", v);
  },
});
const height = computed({
  get: () => component.value?.props.height as number,
  set: (v: string | undefined) => {
    if (v == null) return;
    update("height", v);
  },
});
const borderRadius = computed({
  get: () => component.value?.props.borderRadius as number,
  set: (v: number | undefined) => {
    if (v == null) return;
    update("borderRadius", v);
  },
});
const align = computed({
  get: () => component.value?.props.align as "left" | "right" | "center",
  set: (v: "left" | "right" | "center") => update("align", v),
});
</script>

<style scoped></style>
