<template>
  <el-dialog v-model="visible" title="AI生成页面" width="600px">
    <el-input
      v-model="prompt"
      type="textarea"
      :rows="5"
      placeholder="描述你想生成的页面,如:做一个少儿编程秋季班招生落地页:居中大标题和课程封面图,三张课程卡片(课程名/描述/价格),底部报名按钮..."
    />
    <p v-if="error" class="error">{{ error }}</p>
    <template #footer>
      <el-button :disabled="loading" @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        :disabled="!prompt.trim()"
        :loading="loading"
        @click="onGenerate"
        >生成</el-button
      >
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { generatePageSchema } from "../../services/aiGenerate";
import { useEditorStore } from "../../stores/editor";
import { ElMessage } from "element-plus";

const editorStore = useEditorStore();
const prompt = ref("");
const error = ref("");
// 弹窗状态
const visible = defineModel<boolean>({ required: true });
// 请求状态
const loading = ref(false);

const onGenerate = async () => {
  loading.value = true;
  error.value = "";
  try {
    const { schema, dropped } = await generatePageSchema(prompt.value.trim());
    editorStore.applySchema(schema);
    visible.value = false;
    if (dropped.length)
      ElMessage.warning(`已忽略 ${dropped.length} 个不合法组件`);
    else ElMessage.success("生成完成");
  } catch (e) {
    if (e instanceof DOMException && e.name === "TimeoutError") {
      error.value = "生成超时，请重试";
    } else {
      error.value = "生成失败,请重试";
    }
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped></style>
