<template>
  <div class="card-panel">
    <div class="row">
      <label>标题</label>
      <el-input v-model="title" />
    </div>
    <div>
      <label>内容</label>
      <el-input v-model="content" />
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
const content = computed({
  get: () => component.value?.props.content as string,
  set: (v: string) => update("content", v),
});
</script>

<style scoped></style>
