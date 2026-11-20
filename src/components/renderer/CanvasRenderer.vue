<template>
  <div class="canvas-inner">
    <div v-if="!components.length" class="empty">从左侧拖入组件开始搭建</div>
  
    <!-- 可编辑：组件可拖动 -->
    <!-- :group与物料栏同名才能跨列表互通 -->
    <VueDraggable v-if="editable" v-model="components" class="canvas-list" group="editor" @add="handleAdd">
      <!-- v-if优先级更高，套template让v-if在内部 -->
      <template v-for="item of components" :key="item.id">
        <div class="item">
          <!-- 渲染对应组件 -->
          <component v-if="registry[item.type]" :is="registry[item.type]" v-bind="item.props"/>
        <div v-else class="unknown">未知组件类型：{{ item.type }}</div>
        </div>
      </template>
    </VueDraggable>
    
    <!-- 不可编辑：组件不可拖动 -->
     <template v-else>
      <div v-for="item of components" :key="item.id">
        <div class="item">
          <component v-if="registry[item.type]" :is="registry[item.type]" v-bind="item.props"/>
          <div class="unknown" v-else>未知组件类型：{{item.type}}</div>
        </div>
      </div>
     </template>
  </div>
</template>

<script setup lang="ts">
import type { ComponentSchema,ComponentType } from '../../types/schema';
import { registry } from '../../config/registry';
import { VueDraggable, type SortableEvent } from 'vue-draggable-plus';

// 组件数组可写：由主页面传回editable字段
const components = defineModel<ComponentSchema[]>({ required: true })
  defineProps<{ editable?: boolean }>()

// 触发（调用父组件绑定的监听器）：会发一个component-add事件，携带（type,index）
const emit=defineEmits<{'component-add':[type:ComponentType,index:number]}>()

const handleAdd=(evt:SortableEvent)=>{
  const index=evt.newDraggableIndex // 拖入到components数组中的插入位置
  if(index==undefined) return
  const inserted=components.value[index]
  if(!inserted) return
  emit('component-add',inserted.type,index)
}

</script>

<style scoped>
.canvas-inner{
  flex:1;
  position: relative;
  display: flex;
  flex-direction: column;
}
.canvas-list{
  flex:1;
}
.empty{
   position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    pointer-events: none;
}
</style>