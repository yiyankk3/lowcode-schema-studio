# lowcode-schema-studio

![演示](./docs/demo.gif)

面向有制作简易信息页需求的用户，基于 Vue 3 + TypeScript 构建，覆盖组件拖拽、属性编辑、撤销重做、自动保存、预览、JSON导出、AI生成等完整搭建流程。

- 在线演示：https://lowcode-schema-studio-bx9nz18r6-iskra5.vercel.app/
  （境外服务器，访问需代理，演示版本点击**AI生成**按钮仅渲染模板页面）

## 功能

- **物料栏组件拖拽**：从物料栏拖拽任意数量的组件（包括文本、按钮、图片、卡片）进入画布
- **画布组件排布**：画布区可拖拽组件变换排布方式
- **属性栏修改组件属性**：选中后可在属性栏修改属性，并实时渲染
- **撤销/重做**：可通过快捷键或按钮，对结构变更和属性修改进行撤销和重做操作
- **预览模式**：按最终效果呈现页面
- **localStorage自动保存**：页面自动存入浏览器localStorage，刷新后自动回复
- **JSON导出**：可将页面导出为 schema JSON 文件
- **AI生成页面**：在弹窗中输入prompt，AI根据需求生成页面，生成结果可撤销

## 技术栈

- Vue 3（组合式 API） + TypeScript
- Vite · Pinia · Element Plus · vue-draggable-plus
- AI 接口（OpenAI 兼容 / DeepSeek）

## 项目结构

```
src/
├── main.ts                    # 应用入口
├── App.vue                    # 整体布局：物料栏 / 画布 / 属性栏，编辑与预览切换
├── style.css                  # 全局样式
├── types/
│   └── schema.ts              # PageSchema / ComponentSchema 类型定义（页面唯一数据源）
├── config/
│   ├── componentConfig.ts     # 组件出厂配置：标签 + 默认属性，createComponent 工厂
│   └── registry.ts            # 组件类型 → 渲染组件的映射表
├── stores/
│   └── editor.ts              # Pinia store：schema 唯一写入入口、选中态、撤销重做、load/applySchema
├── composables/
│   └── usePersistence.ts      # localStorage 自动保存与恢复
├── services/
│   └── aiGenerate.ts          # AI 服务：拼系统提示词、调用模型、JSON 修复重试、mock 开关
├── utils/
│   └── schemaNormalize.ts     # schema 归一化：过滤非法组件、补默认属性、重建 id
└── components/
    ├── renderer/
    │   └── CanvasRenderer.vue # 按 schema 渲染组件列表，编辑/预览共用
    ├── widgets/               # 渲染器：只负责把 props 渲染成视图
    │   ├── TextWidget.vue
    │   ├── ButtonWidget.vue
    │   ├── PictureWidget.vue
    │   └── CardWidget.vue
    ├── panel/                 # 属性编辑面板
    │   ├── AttributionPanel.vue  # 分发器：按选中组件类型渲染对应面板
    │   ├── TextPanel.vue
    │   ├── ButtonPanel.vue
    │   ├── PicturePanel.vue
    │   └── CardPanel.vue
    └── ai/
        └── AiGenerateDialog.vue  # AI 生成弹窗：prompt → 服务 → applySchema（可撤销）
```

## 本地开发

要求 Node.js ≥ 22。

```bash
npm install
npm run dev
```

开发服务器默认运行在 http://localhost:5173。

## 配置 AI 生成

在项目根目录新建 `.env.local`

```bash
VITE_AI_BASE_URL=https://api.deepseek.com/v1
VITE_AI_KEY=你的key
VITE_AI_MODEL=deepseek-flash
VITE_AI_MOCK=0
```

没有key也能体验：设VITE_AI_MOCK=1，AI 生成走内置模板，不调用大模型。
修改 .env.local 后需重启 dev server 才生效。

## 构建与部署

```bash
npm run build      # 类型检查 + 生产构建
```

线上部署于 Vercel：

1. Settings → Environment Variables 添加 VITE_AI_MOCK =1 （走内置模板，不调用大模型）
2. 修改环境变量需手动 Redeploy 重构项目
