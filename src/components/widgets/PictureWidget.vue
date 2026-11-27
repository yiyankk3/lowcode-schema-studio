<template>
  <div class="pic-block" :style="{ justifyContent: justify }">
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
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  url?: string;
  width?: number;
  height?: number;
  borderRadius?: number;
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
.pic-block {
  display: flex;
  width: 100%;
}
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
