<template>
  <div :style="{ fontSize: fontSize + 'px', color, textAlign: align }">
    {{ content }}
  </div>
</template>

<script setup lang="ts">
defineProps<{
  content?: string;
  fontSize?: number;
  color?: string;
  align?: "left" | "center" | "right";
}>();
</script>

<style scoped></style>
