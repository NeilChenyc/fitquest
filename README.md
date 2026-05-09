# FitQuest 校园运动冒险

移动端优先的游戏化运动激励 Web App MVP。

## 本地开发

```bash
npm install
npm run dev
```

默认地址：

```text
http://localhost:5173/
```

## 检查与构建

```bash
npm run lint
npm run build
```

## 部署

项目是 Vite 单页前端应用，可以部署到 Vercel、Netlify、Cloudflare Pages 或 GitHub Pages。构建命令为：

```bash
npm run build
```

构建产物目录：

```text
dist
```

## AI 推荐说明

当前 MVP 使用前端确定性推荐引擎，严格从固定训练库中选择任务，不会把 API Key 写入前端或仓库。实现细节见：

```text
docs/ai-recommendation-implementation.md
```
