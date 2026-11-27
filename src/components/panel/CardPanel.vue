<template>
  <div class="card-panel">
    <div class="row">
      <label>标题</label>
      <el-input v-model="title" />
    </div>
    <div class="row">
      <label>标题颜色</label>
      <el-color-picker v-model="titlecolor" />
    </div>
    <div>
      <label>内容</label>
      <el-input v-model="content" />
    </div>
    <div class="row">
      <label>内容颜色</label>
      <el-color-picker v-model="contentcolor" />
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

const title = computed({
  get: () => component.value?.props.title as string,
  set: (v: string) => update("title", v),
});
const titlecolor = computed({
  get: () => component.value?.props.titlecolor as string,
  set: (v: string | null) => {
    if (v) update("titlecolor", v);
  },
});
const content = computed({
  get: () => component.value?.props.content as string,
  set: (v: string) => update("content", v),
});
const contentcolor = computed({
  get: () => component.value?.props.contentcolor as string,
  set: (v: string | null) => {
    if (v) update("contentcolor", v);
  },
});
</script>

<style scoped></style>
