<template>
  <div class="canvas-inner">
    <!-- v-if优先级更高，套template让v-if在内部 -->
    <template v-for="item of pageSchema.components" :key="item.id">
      <div class="item">
        <!-- 渲染对应组件 -->
        <component v-if="registry[item.type]" :is="registry[item.type]" v-bind="item.props"/>
      <div v-else class="unknown">未知组件类型：{{ item.type }}</div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { PageSchema } from '../../types/schema';
import { registry } from '../../config/registry';
const props=defineProps<{pageSchema:PageSchema}>()
</script>

<style scoped>

</style>