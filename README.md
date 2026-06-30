# 阿bui的化学片段教学小程序

一个面向个人备考的微信小程序，用于准备 2026 年福建省厦门市、漳州市中学化学非在编教师招聘面试中的片段教学训练。

项目核心不是替用户快速生成完整教案，而是帮助用户理解：

- 为什么这样设计一节课；
- 如何拆解模板中的教学主线、重难点、问题链和活动设计；
- 如何把已有设计逻辑迁移到新课题；
- 如何在片段教学和模拟面试中表达出来。

## 学习主线

```text
模板学习
→ 设计拆解
→ 模仿训练
→ 迁移训练
→ 独立设计
→ 模拟面试
```

## 当前功能

- 首页学习入口：推荐模板、模板库、专项训练、模拟面试、学习记录。
- 模板库：内置 8 个中学化学片段教学模板。
- 模板详情：支持“先思考、参考设计、设计理由、逐环节拆解、迁移训练、模拟面试”六步学习。
- 专项训练：围绕模仿、迁移、拆解进行训练。
- 学习记录：记录模板学习进度、最近浏览和训练情况。
- 模拟面试：承接模板学习后的 10 分钟、15 分钟试讲与答辩训练。
- 后置独立模拟：教学材料、教学设计结构预览和 AI 结构点评。

## 内置模板

初中：

1. 氧气的性质
2. 二氧化碳的性质
3. 质量守恒定律
4. 金属的化学性质
5. 酸和碱的中和反应

高中：

1. 离子反应
2. 氧化还原反应
3. 原电池

## 技术栈

- uni-app
- Vue 3
- Vite
- 微信小程序构建目标
- 本地存储为主，云开发暂缓

## 目录结构

```text
.
├── AGENTS.md
├── project.config.json
├── project.private.config.json
└── chemistry-interview/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── data/
        │   ├── templateTopics.js
        │   ├── teachingMaterials.json
        │   └── topics.json
        ├── pages/
        ├── services/
        ├── config/
        ├── utils/
        └── styles/
```

关键文件：

- `chemistry-interview/src/data/templateTopics.js`：模板学习主数据。
- `chemistry-interview/src/pages.json`：页面路由。
- `chemistry-interview/src/config/storageKeys.js`：本地存储 key。
- `chemistry-interview/src/services/aiService.js`：AI 能力边界。
- `chemistry-interview/src/utils/navigation.js`：页面导航封装。

## 本地开发

进入源码目录：

```bash
cd chemistry-interview
```

安装依赖：

```bash
npm install
```

开发微信小程序：

```bash
npm run dev:mp-weixin
```

构建微信小程序：

```bash
npm run build:mp-weixin
```

构建完成后，用微信开发者工具导入：

```text
chemistry-interview/dist/build/mp-weixin
```

H5 预览：

```bash
npm run dev:h5
```

## 产品边界

必须坚持：

- 以“模板库 + 设计拆解 + 迁移训练”为主路径。
- 模板详情必须引导用户先思考，再看参考设计，再理解设计理由。
- 独立教学设计、教学材料、AI 点评只能作为后置训练能力。
- AI 只用于解释设计、对比方案、迁移建议、问题链优化、结构点评和答辩追问。

避免偏离：

- 不把空白教学设计表单作为核心入口。
- 不把“AI 一键生成完整教案”作为主路径。
- 不把项目做成教案编辑器或教案归档工具。
- 不让 AI 替代用户完成核心思考流程。

## 开发约定

- 不提交 `chemistry-interview/dist/`。
- 不提交 `chemistry-interview/node_modules/`。
- 新增本地存储项时，先维护 `STORAGE_KEYS`。
- 新增或修改模板时，必须维护设计理由、迁移训练、10 分钟/15 分钟试讲提纲和答辩问题。
- 涉及产品能力调整后，至少执行一次：

```bash
cd chemistry-interview
npm run build:mp-weixin
```

## Git

当前远程仓库：

```text
git@github.com:csx-123/chemistry-interview.git
```

常用提交流程：

```bash
git status
git add .
git commit -m "feat: describe your change"
git push
```

