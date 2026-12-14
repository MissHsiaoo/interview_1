# Building Personalized Collaborative Agents

CoWork 的交互式研究介绍页，使用原生 HTML、CSS 和 JavaScript。小林明晚要参加项目评审，也答应去看女儿的演出。切换「帮我协调」和「听我说说」，可以看到关于第二排空座位的同一段记忆怎样影响工作安排和私人对话。

默认打开工作流全景，对话和四个节点同时可见。用户视角聚焦对话，开发者视角在对话上方浮出跨会话记忆库，展示「对话 → 抽取 → 记忆库 → 召回 → 本轮上下文 → 任务回复 / 个性化共情」。点选记忆条目可查看来源与适用范围。切换场景时，记忆示例、研究问题和回复分支同步变化。

点节点下的研究问题可以单独翻卡，也可统一切换工程实现与模型研究视角。用右上角的「相关研究」可直接打开项目目录。桌面版按窗口缩放，窄屏改为纵向阅读。

## GitHub Pages

本项目通过 `.github/workflows/pages.yml` 发布 `dist/`。在仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，推送到 `main` 后会自动发布。也可以在 Actions 中手动运行 **Deploy GitHub Pages**。

发布在 [CoWork](https://misshsiaoo.github.io/interview_1/)。网页和资源使用相对路径，可部署在仓库子路径下，不依赖 ChatGPT 登录、运行环境或 API。

## 本地预览

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

打开 `http://127.0.0.1:4173/`。

## 更新内容

- `dist/content.js` 完整对话、记忆节点与工程／模型研究两种视角
- `dist/evidence.js` 对话依据、历史记忆、上下文与共情示例
- `dist/projects.js` 研究项目内容与配图
- `dist/style.css` 全局样式、导航和信息流控制
- `dist/refinements.css` 项目目录、研究阅读窗和图片放大
- `dist/assets/flow-*.svg` 四个流程节点的矢量插图
- `dist/presentation.css` 一屏布局、双视角卡片与响应式样式
- `dist/presentation.js` 桌面窗口适配和全屏演示
- `dist/app.js` 用户／开发者聚焦、对话切换、四卡统一／独立翻面、弹窗、信息流与键盘交互
- `FIGURE-SOURCES.md` 论文与配图出处
- `UNSLOP-REVIEW.md` 视觉精修记录与 Unslop 来源说明

场景为示意，不连接真实应用或调用在线模型。项目配图保持原始颜色，小艺项目仅展示定性方法与案例。
