<template>
  <img
    v-if="url"
    :src="url"
    :style="{
      objectFit: 'cover',
      width: width + 'px',
      height: height + 'px',
      borderRadius: borderRadius + 'px',
    }"
    alt=""
  />
  <div
    v-else
    class="pic-empty"
    :style="{
      width: width + 'px',
      height: height + 'px',
      borderRadius: borderRadius + 'px',
    }"
  >
    图片
  </div>
</template>

<script setup lang="ts">
defineProps<{
  url?: string;
  width?: number;
  height?: number;
  borderRadius?: number;
}>();
</script>

<style scoped>
.pic-empty {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  background: #f5f5f5;
  border: 1px dashed #bbb;
}
</style>
