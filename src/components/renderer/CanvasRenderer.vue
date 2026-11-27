<template>
  <div class="canvas-inner" @click="editable && (selectedId = undefined)">
    <div v-if="!components.length && editable" class="empty">
      从左侧拖入组件开始搭建
    </div>

    <!-- 可编辑：组件可拖动 -->
    <!-- :group与物料栏同名才能跨列表互通 -->
    <VueDraggable
      v-if="editable"
      v-model="components"
      class="canvas-list"
      group="editor"
      @add="handleAdd"
      :custom-update="handleMove"
    >
      <!-- v-if优先级更高，套template让v-if在内部 -->
      <template v-for="item of components" :key="item.id">
        <!-- 选中：item.active -->
        <div
          class="item"
          :class="{ active: selectedId === item.id }"
          @click.stop="selectedId = item.id"
        >
          <!-- 渲染对应组件 -->
          <component
            v-if="registry[item.type]"
            :is="registry[item.type]"
            v-bind="item.props"
          />
          <div v-else class="unknown">未知组件类型：{{ item.type }}</div>
        </div>
      </template>
    </VueDraggable>

    <!-- 不可编辑：组件不可拖动 -->
    <template v-else>
      <div v-for="item of components" :key="item.id">
        <div class="item">
          <component
            v-if="registry[item.type]"
            :is="registry[item.type]"
            v-bind="item.props"
          />
          <div class="unknown" v-else>未知组件类型：{{ item.type }}</div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { ComponentSchema, ComponentType } from "../../types/schema";
import { registry } from "../../config/registry";
import {
  VueDraggable,
  type DraggableEvent,
  type SortableEvent,
} from "vue-draggable-plus";

// 组件数组可写：由主页面传回editable字段
const components = defineModel<ComponentSchema[]>({ required: true });
// 选中高亮
const selectedId = defineModel<string | undefined>("selectedId");
defineProps<{ editable?: boolean }>();

// 触发（调用父组件绑定的监听器）：会发一个component-add事件，携带（type,index）
const emit = defineEmits<{
  "component-add": [type: ComponentType, index: number];
  "component-move": [from: number, to: number];
}>();

const handleAdd = (evt: DraggableEvent) => {
  const index = evt.newDraggableIndex; // 拖入到components数组中的插入位置
  if (index == undefined) return;
  const type = (evt.data ?? evt.clonedData)?.type as ComponentType | undefined;
  if (!type) return;
  emit("component-add", type, index);
};

const handleMove = (evt: SortableEvent) => {
  const from = evt.oldDraggableIndex;
  const to = evt.newDraggableIndex;
  if (from == undefined || to == undefined || from == to) return;
  emit("component-move", from, to);
};
</script>

<style scoped>
.canvas-inner {
  flex: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 32px;
  background: var(--paper);
  border-radius: 10px;
  box-shadow:
    0 1px 2px rgba(31, 35, 41, 0.05),
    0 12px 32px rgba(31, 35, 41, 0.08);
}
.canvas-list {
  flex: 1;
}
.item {
  position: relative;
  border-radius: 6px;
}
.canvas-list .item:hover {
  outline: 1px dashed var(--el-color-primary-light-5);
  outline-offset: -1px;
}
.canvas-list .item.active,
.canvas-list .item.active:hover {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}
.empty {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(340px, 80%);
  padding: 36px 20px;
  text-align: center;
  font-size: 13px;
  color: var(--ink-muted);
  background: #fafbfc;
  border: 1px dashed var(--line);
  border-radius: 10px;
  pointer-events: none;
}
.unknown {
  padding: 10px 12px;
  font-size: 13px;
  color: #b26a00;
  background: #fff8e6;
  border: 1px dashed #f0c36d;
  border-radius: 6px;
}
</style>
