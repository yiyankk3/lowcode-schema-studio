import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { PageSchema, ComponentType } from "../types/schema";
import { componentConfig, createComponent } from "../config/componentConfig";
import { normalizePageSchema } from "../utils/schemaNormalize";

export const useEditorStore = defineStore("editor", () => {
  const schema = ref<PageSchema>({
    version: "1",
    components: [],
  });
  const selectedId = ref<string>();
  const history = ref<{
    past: PageSchema[];
    future: PageSchema[];
  }>({
    past: [],
    future: [],
  });

  // 本次连续属性修改的起点快照
  const pendingBefore = ref<PageSchema | null>(null);
  // 防抖计时器
  let timer: number | undefined;

  // 500ms没走完就结束防抖会话
  const flush = () => {
    if (!pendingBefore.value) return;
    if (timer != undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    history.value.past.push(pendingBefore.value);
    history.value.future.length = 0;
    pendingBefore.value = null;
  };

  const cancel = () => {
    if (timer != undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    pendingBefore.value = null;
  };

  // 深拷贝走 JSON：PageSchema,能穿透任意层 Proxy
  const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
  // 修改前保存快照,深拷贝保证历史数据不被污染
  const snapshot = () => clone(schema.value);
  // 修改前存快照到history
  const commit = (before: PageSchema) => {
    history.value.past.push(before);
    history.value.future.length = 0;
  };
  // 页面渲染新PageSchema
  const restore = (snap: PageSchema) => {
    schema.value = clone(snap);
    // 快照中的选中的组件没了->取消选中
    if (
      selectedId.value &&
      !schema.value.components.some((c) => c.id === selectedId.value)
    ) {
      selectedId.value = undefined;
    }
  };

  const addComponent = (type: ComponentType, index?: number) => {
    flush();
    const list = schema.value.components;
    // 非拖放：直接插入数组
    if (index == undefined) {
      // 插入前的PageSchema
      const before = snapshot();
      list.push(createComponent(type));
      commit(before);
      return;
    }
    // 拖放组件：会自动插入不完整的对象，需要先从数组中删除，再重新插入
    list.splice(index, 1);
    const before = snapshot();
    list.splice(index, 0, createComponent(type));
    commit(before);
  };

  const removeComponent = (id: string | undefined = selectedId.value) => {
    flush();
    if (!id) return;
    const list = schema.value.components;
    const index = list.findIndex((c) => c.id === id);
    if (index == -1) return;
    const before = snapshot();
    list.splice(index, 1);
    // 取消选中
    if (selectedId.value === id) selectedId.value = undefined;
    commit(before);
  };

  const moveComponent = (from: number, to: number) => {
    flush();
    const list = schema.value.components;
    const before = snapshot();
    const [moved] = list.splice(from, 1);
    list.splice(to, 0, moved);
    commit(before);
  };

  const updateComponentProps = (id: string, patch: Record<string, unknown>) => {
    const component = schema.value.components.find((c) => c.id === id);
    if (!component) return;
    // 首次修改拍快照+清future
    if (!pendingBefore.value) {
      pendingBefore.value = snapshot();
      history.value.future.length = 0;
    }
    // 更新组件属性
    Object.assign(component.props, patch);
    // 清除超时
    if (timer != undefined) clearTimeout(timer);
    // 500ms内没有发生新的属性改动,触发flush
    timer = window.setTimeout(flush, 500);
  };

  // 撤销：从past取，撤销前的快照加入future
  const undo = () => {
    flush();
    if (!history.value.past.length) return;
    history.value.future.push(snapshot());
    restore(history.value.past.pop()!);
  };

  // 恢复：从future取，撤销前的快照加入past
  const redo = () => {
    flush();
    if (!history.value.future.length) return;
    history.value.past.push(snapshot());
    restore(history.value.future.pop()!);
  };

  // pendingBefore待入栈但已经生效->可撤销
  const canUndo = computed(
    () => history.value.past.length > 0 || pendingBefore.value != null,
  );
  const canRedo = computed(() => history.value.future.length > 0);

  const loadSchema = (page: PageSchema) => {
    if (page.version !== schema.value.version) return;
    if (!Array.isArray(page.components)) return;

    // 停止防抖操作
    cancel();

    history.value.past.length = 0;
    history.value.future.length = 0;

    // 补充组件默认属性
    const next = clone(page);
    for (const comp of next.components) {
      const defaults = componentConfig[comp.type].defaultProps;
      if (!defaults) return;
      // 只补充缺失键
      comp.props = { ...defaults, ...comp.props };
    }

    schema.value = normalizePageSchema(page).schema;
    selectedId.value = undefined;
  };

  // 把拿到的Schema渲染到画布上
  const applySchema = (next: PageSchema) => {
    flush();
    const before = snapshot();
    schema.value = next;
    selectedId.value = undefined;
    commit(before);
  };
  return {
    schema,
    selectedId,
    history,
    canUndo,
    canRedo,
    addComponent,
    removeComponent,
    moveComponent,
    updateComponentProps,
    applySchema,
    undo,
    redo,
    flush,
    cancel,
    loadSchema,
  };
});
