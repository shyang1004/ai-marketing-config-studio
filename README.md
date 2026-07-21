# AI Marketing Config Studio

AI 营销活动配置助手 — 用自然语言生成 Formily Schema 与营销文案的桌面 Demo。

## 功能

- **AI Schema 生成器**：自然语言 → Formily JSON Schema（主进程 IPC，密钥不出渲染进程）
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

密钥只在**主进程**读取（`.env`），不会打进前端包。复制 `.env.example` 为 `.env`：

```env
AI_API_KEY=sk-xxx
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
```

仍兼容旧变量名 `VITE_AI_*`。支持 OpenAI 兼容 API（DeepSeek、通义千问等）。

有 Key 时 DevTools Network **看不到** AI 请求是正常的（请求在主进程）；可看启动终端里的 `[ai] calling ...`。

## 技术栈

| 层级 | 技术 |
|------|------|
| 桌面壳 | Electron 33 |
| 构建 | electron-vite + Vite 5 |
| UI | React 18 + Ant Design 5 |
| 表单引擎 | Formily 2.x |
| AI | OpenAI 兼容 Chat Completions API |

