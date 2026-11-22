<template>
  <div
    :style="{
      color,
      backgroundColor,
      borderRadius: borderRadius + 'px',
      fontSize: fontSize + 'px',
      display: 'inline-block',
      padding: '8px 20px',
      cursor: 'pointer',
    }"
  >
    {{ content }}
  </div>
</template>

<script setup lang="ts">
defineProps<{
  content?: string;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  fontSize?: number;
}>();
</script>

<style scoped></style>
