# AI Marketing Config Studio

AI 营销活动配置助手 — 用自然语言生成 Formily Schema 与营销文案的桌面 Demo。

## 功能

- **AI Schema 生成器**：自然语言 → Formily JSON Schema
- **营销文案生成**：自动生成活动标题、副标题、CTA、规则
- **实时表单预览**：Schema 即时渲染为可编辑配置表单
- **Mock 演示模式**：无需 API Key 即可完整体验

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式（Electron 桌面应用）
npm run dev

# 构建
npm run build
```

## 配置 AI（可选）

复制 `.env.example` 为 `.env`，填入 API Key：

```env
VITE_AI_API_KEY=sk-xxx
VITE_AI_BASE_URL=https://api.openai.com/v1
VITE_AI_MODEL=gpt-4o-mini
```

支持 OpenAI 兼容 API（DeepSeek、通义千问等）。

## 技术栈

| 层级 | 技术 |
|------|------|
| 桌面壳 | Electron 33 |
| 构建 | electron-vite + Vite 5 |
| UI | React 18 + Ant Design 5 |
| 表单引擎 | Formily 2.x |
| AI | OpenAI 兼容 Chat Completions API |

## 文档

详细技术文档见 [docs/PROJECT_GUIDE.md](./docs/PROJECT_GUIDE.md)，包含：

- Electron 零基础入门
- 项目架构与核心模块
- 面试可讲的技术亮点
- 后续扩展建议

## 简历描述参考

> 独立开发 AI 营销活动配置助手桌面 Demo，基于 Electron + Formily 实现自然语言到 JSON Schema 的自动生成与实时预览，集成 OpenAI 兼容 API 生成营销文案，覆盖优惠券/抽奖/报名等典型增长场景。
