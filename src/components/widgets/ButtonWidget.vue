<template>
  <div class="btn-block" :style="{ justifyContent: justify }">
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
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{
  content?: string;
  color?: string;
  backgroundColor?: string;
  borderRadius?: number;
  fontSize?: number;
  align?: "left" | "center" | "right";
}>();

const ALIGN: Record<"left" | "center" | "right", string> = {
  left: "flex-start",
  center: "center",
  right: "flex-end",
};
const justify = computed(() => ALIGN[props.align ?? "left"]);
</script>

<style scoped>
.btn-block {
  display: flex;
  width: 100%;
}
</style>
