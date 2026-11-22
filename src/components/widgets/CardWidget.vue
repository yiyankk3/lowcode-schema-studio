<template>
  <div class="card">
    <div class="card-title">{{ title }}</div>
    <div class="card-content">{{ content }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  content?: string;
}>();
</script>

<style scoped>
.card {
  padding: 16px;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
}
.card-title {
  margin-bottom: 8px;
  font-weight: 600;
}
.card-content {
  color: #666;
}
</style>
