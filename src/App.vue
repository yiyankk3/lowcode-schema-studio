<template>
  <div class="all">
    <aside class="material">
      <p>物料</p>
      <!-- :group和物料栏同名editor -->
      <!-- pull:clone拖出的是副本 -->
      <!-- put:禁止被拖回物料栏 -->
      <VueDraggable
        v-model="materialList"
        :group="{ name: 'editor', pull: 'clone', put: false }"
        :sort="false"
      >
        <div class="materialItem" v-for="item in materialList" :key="item.type">
          {{ item.label }}
        </div>
      </VueDraggable>
    </aside>
    <main class="canva">
      <CanvasRenderer
        v-model="editorStore.schema.components"
        v-model:selected-id="editorStore.selectedId"
        :editable="true"
        @component-add="(type, index) => editorStore.addComponent(type, index)"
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
</template>

<script setup lang="ts">
import CanvasRenderer from "./components/renderer/CanvasRenderer.vue";
import { componentConfig } from "./config/componentConfig.ts";
import type { ComponentType } from "./types/schema.ts";
import { useEditorStore } from "./stores/editor";
import { ref } from "vue";
import { VueDraggable } from "vue-draggable-plus";
import AttributionPanel from "./components/panel/AttributionPanel.vue";

const editorStore = useEditorStore();

const materialList = ref(
  (Object.keys(componentConfig) as ComponentType[]).map((type) => ({
    type,
    label: componentConfig[type].label,
  })),
);
</script>

<style scoped>
.all {
  display: flex;
  height: 100vh; /* 占满视口高度 */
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
</style>
