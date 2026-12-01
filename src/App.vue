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
          <el-button type="primary" @click="showAi = true"> AI生成 </el-button>
        </template>
        <el-switch
          v-model="previewing"
          size="large"
          active-text="预览"
          inactive-text="编辑"
          width="64"
          @change="onPreviewToggle"
        />
        <el-button @click="exportJson">导出JSON</el-button>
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
    <AiGenerateDialog v-model="showAi" />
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
import { usePersistence } from "./composables/usePersistence.ts";
import AiGenerateDialog from "./components/ai/AiGenerateDialog.vue";

const editorStore = useEditorStore();
const showAi = ref(false);

// 读档
usePersistence();

const materialList = ref(
  (Object.keys(componentConfig) as ComponentType[]).map((type) => ({
    type,
    label: componentConfig[type].label,
  })),
);

const previewing = ref(false);
// 把未完成的属性修改flush
const onPreviewToggle = (val: string | number | boolean) => {
  if (val === true) editorStore.flush();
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

const exportJson = () => {
  // schema对象->JSON文本->浏览器中的二进制Blob对象->生成临时本地链接
  const data = JSON.stringify(editorStore.schema, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  // 创造一个<a>标签
  const a = document.createElement("a");
  a.href = url;
  a.download = "page-schema.json";
  // 模拟点击a标签，触发浏览器下载弹窗
  a.click();
  URL.revokeObjectURL(url);
};
</script>

<style scoped>
.all {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--workspace);
}
.topbar {
  flex: 0 0 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 20px;
  background: var(--paper);
  border-bottom: 1px solid var(--line);
  box-shadow: 0 1px 2px rgba(31, 35, 41, 0.04);
  z-index: 1;
}
.actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.content {
  display: flex;
  flex: 1;
  min-height: 0;
}
.material {
  flex: 0 0 232px;
  width: 232px;
  overflow: auto;
  padding: 18px 14px;
  background: var(--paper);
  border-right: 1px solid var(--line);
}
.material > p {
  margin: 0 4px 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--ink-muted);
}
.materialItem {
  padding: 11px 14px;
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--ink);
  background: #fafbfc;
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: grab;
  user-select: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.15s ease,
    background 0.15s ease;
}
.materialItem:hover {
  background: var(--paper);
  border-color: var(--el-color-primary-light-5);
  box-shadow: 0 4px 12px rgba(47, 111, 237, 0.12);
  transform: translateY(-1px);
}
.materialItem:active {
  cursor: grabbing;
}
.attribute {
  flex: 0 0 280px;
  width: 280px;
  overflow: auto;
  padding: 18px 16px;
  background: var(--paper);
  border-left: 1px solid var(--line);
}
.canva {
  flex: 1;
  min-width: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  padding: 28px 36px 48px;
  background-color: var(--workspace);
  background-image: radial-gradient(#d6d9de 1px, transparent 1px);
  background-size: 16px 16px;
}
.canva.preview {
  padding: 0;
  background: var(--paper);
  background-image: none;
}
.canva.preview :deep(.canvas-inner) {
  max-width: none;
  border-radius: 0;
  box-shadow: none;
}
</style>
