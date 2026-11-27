import { watch } from "vue";
import { useEditorStore } from "../stores/editor";
import type { PageSchema } from "../types/schema";

// 浏览器localStorage对应数据的key值
const STORAGE_KEY = "lowcode-page-schema";

export const usePersistence = () => {
  const editorStore = useEditorStore();
  // 取出对应的value
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      // JSON字符串转JS对象
      const parse = JSON.parse(raw) as PageSchema;
      editorStore.loadSchema(parse);
    } catch (err) {
      console.warn("存档解析失败", err);
    }
  }

  // 防抖自动保存
  let timer: number | undefined;
  // 侦听器
  watch(
    () => editorStore.schema,
    // schema发生变化，触发防抖逻辑写入localStorage
    () => {
      if (timer != null) clearTimeout(timer);
      timer = window.setTimeout(() => {
        // 防抖定时器定为800ms
        localStorage.setItem(STORAGE_KEY, JSON.stringify(editorStore.schema));
      }, 800);
    },
    // 深层监听：schema内部属性修改也要监听
    { deep: true },
  );
};
