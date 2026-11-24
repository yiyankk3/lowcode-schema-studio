<template>
  <div class="all">
    <header class="topbar">
      <div class="actions">
        <template v-if="!previewing">
          <el-button
            :disabled="!editorStore.canUndo"
            @click="editorStore.undo()"
            >撤销</el-button
          >
          <el-button
            :disabled="!editorStore.canRedo"
            @click="editorStore.redo()"
            >重做</el-button
          >
        </template>
        <el-switch
          v-model="previewing"
          size="large"
          active-text="预览"
          inactive-text="编辑"
          width="64"
          @change="onPreviewToggle"
        />
      </div>
    </header>
    <div class="content">
      <aside v-if="!previewing" class="material">
        <p>物料</p>
        <!-- :group和物料栏同名editor -->
        <!-- pull:clone拖出的是副本 -->
        <!-- put:禁止被拖回物料栏 -->
        <VueDraggable
          v-model="materialList"
          :group="{ name: 'editor', pull: 'clone', put: false }"
          :sort="false"
        >
          <div
            class="materialItem"
            v-for="item in materialList"
            :key="item.type"
          >
            {{ item.label }}
          </div>
        </VueDraggable>
      </aside>
      <main class="canva" :class="{ preview: previewing }">
        <CanvasRenderer
          v-model="editorStore.schema.components"
          v-model:selected-id="editorStore.selectedId"
          :editable="!previewing"
          @component-add="
            (type, index) => editorStore.addComponent(type, index)
          "
          @component-move="
            (from, to) => {
              editorStore.moveComponent(from, to);
            }
          "
        />
      </main>
      <aside class="attribute">
        <AttributionPanel />
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import CanvasRenderer from "./components/renderer/CanvasRenderer.vue";
import { componentConfig } from "./config/componentConfig.ts";
import type { ComponentType } from "./types/schema.ts";
import { useEditorStore } from "./stores/editor";
import { ref, onBeforeUnmount, onMounted } from "vue";
import { VueDraggable } from "vue-draggable-plus";
import AttributionPanel from "./components/panel/AttributionPanel.vue";

const editorStore = useEditorStore();
const materialList = ref(
  (Object.keys(componentConfig) as ComponentType[]).map((type) => ({
    type,
    label: componentConfig[type].label,
  })),
);
const previewing = ref(false);
// 把未完成的属性修改flush
const onPreviewToggle = (val: string | number | boolean) => {
  if (!previewing.value || val === true) editorStore.flush();
};

const isTyping = (e: KeyboardEvent) => {
  const el = e.target as HTMLElement | null;
  // 判断焦点是否在以下情况下
  return (
    !!el &&
    (el.tagName === "INPUT" ||
      el.tagName === "TEXTAREA" ||
      el.isContentEditable)
  );
};

const onKeydown = (e: KeyboardEvent) => {
  if (isTyping(e)) return;
  // 删除选中组件
  if (e.key === "Delete") {
    editorStore.removeComponent();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLocaleLowerCase() === "z") {
    e.preventDefault();
    if (e.shiftKey) editorStore.redo();
    else editorStore.undo();
  }
};

// 监听
onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<style scoped>
.all {
  display: flex;
  flex-direction: column;
  height: 100vh; /* 占满视口高度 */
}
.topbar {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 8px;
  border-bottom: 1px solid #000;
}
.actions {
  display: flex;
  gap: 8px;
}
.content {
  display: flex;
  flex: 1;
  min-height: 0;
}
.material {
  width: 240px;
  overflow: auto;
  background: #aaa;
}
.attribute {
  width: 280px;
  overflow: auto;
  border-left: 1px solid #000;
}
.canva {
  flex: 1;
  min-width: 0;
  overflow: auto;
  background: #999;
  display: flex;
  flex-direction: column;
}
.canva.preview {
  background: #fff;
}
</style>
