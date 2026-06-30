# AGENTS.md

## 1. 项目第一性原理

本项目是一个面向个人自用的微信小程序，用于准备 **2026 年福建省厦门市、漳州市中学化学非在编教师招聘面试中的片段教学训练**。

项目本质是：

> 中学化学片段教学设计学习系统。

它的核心不是“快速写出一份教案”，而是帮助用户学会：

> 为什么这样设计一节课，以及如何把这种设计逻辑迁移到新课题。

因此，所有功能、页面、数据和 AI 能力都必须服务这条学习路径：

```text
模板学习
→ 设计拆解
→ 模仿训练
→ 迁移训练
→ 独立设计
→ 模拟面试
```

## 2. 产品边界

### 必须坚持

- 以“模板库 + 设计拆解 + 迁移训练”为主路径。
- 首页必须优先呈现推荐模板、模板库、专项训练、模拟面试、学习记录。
- 模板详情必须引导用户先思考，再看参考设计，再理解设计理由。
- 独立教学设计、教学材料、AI 点评只能作为后置训练能力出现。
- 新功能必须回答一个问题：它是否帮助用户理解“为什么这样设计”并完成迁移训练？

### 禁止事项

- 禁止把空白教学设计表单作为核心功能。
- 禁止把“AI 一键生成完整教案”作为主入口。
- 禁止把项目做成教案编辑器产品形态。
- 禁止在首页把“新建教学设计”做成主按钮或主路径。
- 禁止让 AI 替代用户完成核心思考流程。

## 3. 当前项目结构

实际源码位于：

```text
chemistry-interview/
```

技术栈：

- uni-app
- Vue 3
- 微信小程序构建目标
- 本地存储为主，云开发延后

开发时默认进入 `chemistry-interview/` 目录运行命令：

```bash
npm run dev:mp-weixin
npm run build:mp-weixin
```

不要编辑：

- `chemistry-interview/dist/`
- `chemistry-interview/node_modules/`
- 构建产物或依赖目录

## 4. 核心文件约束

模板学习主数据以此文件为准：

```text
chemistry-interview/src/data/templateTopics.js
```

页面路由以此文件为准：

```text
chemistry-interview/src/pages.json
```

本地存储 key 以此文件为准：

```text
chemistry-interview/src/config/storageKeys.js
```

AI 能力边界以此文件为准：

```text
chemistry-interview/src/services/aiService.js
```

导航封装以此文件为准：

```text
chemistry-interview/src/utils/navigation.js
```

## 5. 页面职责

当前页面结构以 `src/pages.json` 为准，核心职责如下：

- `pages/index/index`：首页，提供推荐模板、今日建议、模板库、专项训练、模拟面试、学习记录入口。
- `pages/topics/index`：模板库列表与筛选。
- `pages/topic-detail/index`：模板分层学习，是主路径核心页面。
- `pages/practice/index`：模仿训练、迁移训练、拆解训练。
- `pages/learning/index`：学习记录与进度看板。
- `pages/mock-interview/index`：模拟面试入口，承接模板学习后的计时试讲与答辩训练。
- `pages/timer/index`：10 分钟、15 分钟试讲及答辩计时。
- `pages/teaching-materials/index`、`pages/teaching-material-detail/index`：后置独立模拟材料入口。
- `pages/teaching-design-editor/index`：后置独立模拟，不是首页主入口。
- `pages/teaching-design-preview/index`：结构预览。
- `pages/teaching-design-ai-review/index`：AI 结构点评结果页。
- `pages/records/index`：训练记录。

## 6. 模板库要求

第一版模板库包含 8 个模板：

初中：

1. 氧气的性质
2. 二氧化碳的性质
3. 质量守恒定律
4. 金属的化学性质
5. 酸和碱的中和反应

高中：

6. 离子反应
7. 氧化还原反应
8. 原电池

新增或修改模板时，必须围绕“片段教学训练”而不是“完整教案归档”。模板内容要能支持用户拆出主线、重难点、问题链、活动设计理由和迁移方式。

## 7. 模板详情学习流程

每个模板必须支持 6 步分层学习：

1. 先思考
   - 用户先回答：会怎么设计、重点是什么、难点是什么、问题链怎么设计。
2. 查看参考设计
   - 包含教材分析、学情分析、教学目标、重难点、教学流程、问题链、板书设计。
3. 设计理由
   - 必须解释为什么这样设定目标、为什么这样确定重难点、为什么这样设计活动、为什么这样提问。
4. 逐环节拆解
   - 每个环节包含教师活动、学生活动、核心问题、追问、设计意图、常见错误、面试表达方式。
5. 迁移训练
   - 说明哪些结构可复用，哪些内容必须按新课题调整。
6. 模拟面试
   - 提供 10 分钟试讲、15 分钟试讲和答辩问题。

不得跳过“先思考”和“设计理由”。这是本项目区别于普通教案工具的关键。

## 8. 模板数据结构

当前模板字段以 `src/data/templateTopics.js` 的实际实现为准。重要字段包括：

```ts
interface Topic {
  id: string
  title: string
  stage: '初中' | '高中'
  grade: string
  lessonType: string
  designType: string
  suggestedDuration: number

  coreTask: string
  teachingMainLine: string

  textbookAnalysis: string
  textbookPosition: string
  studentAnalysis: string
  priorKnowledge: string
  followUpKnowledge: string
  commonMisconceptions: string
  learningDifficulties: string

  teachingGoals: {
    content: string
    basis: string
    evaluationMethod?: string
  }[]

  keyPoint: {
    content: string
    basis: string
    highlightingStrategy: string
  }

  difficultPoint: {
    content: string
    reason: string
    breakthroughStrategy: string
  }

  teachingSteps: TeachingStep[]
  questionChain: Question[]
  blackboardDesign: string
  teachingEvaluation: string

  tenMinuteOutline: string[]
  fifteenMinuteOutline: string[]
  interviewQuestions: string[]
  transferIdeas: string[]
  designReasons: string[]
}
```

注意：

- 当前重点策略字段是 `keyPoint.highlightingStrategy`，不要误写成 `strategy`。
- 当前难点突破字段是 `difficultPoint.breakthroughStrategy`，不要误写成 `breakthrough`。
- `designReasons`、`tenMinuteOutline`、`fifteenMinuteOutline` 是模板详情的重要学习字段，新增模板时必须维护。

教学步骤结构：

```ts
interface TeachingStep {
  name: string
  duration: number

  teacherActivity: string
  studentActivity: string

  coreQuestion: string
  expectedAnswer: string
  followUpQuestions: string[]

  designPurpose: string
  commonMistakes: string
  interviewExpression: string
}
```

## 9. AI 定位

AI 只能作为辅助工具，用于：

- 解释设计
- 对比方案
- 迁移建议
- 问题链优化
- 结构点评
- 答辩追问

AI 不作为主路径生成完整教案。

AI 调用规范：

```js
callAI({
  provider: 'deepseek',
  task: 'analyzeTeachingDesign',
  payload: {}
})
```

允许任务以 `src/services/aiService.js` 中的 `ALLOWED_TASKS` 为准：

- `analyzeTeachingDesign`
- `compareDesignIdeas`
- `suggestTransferIdeas`
- `optimizeQuestionChain`
- `suggestDefenseQuestions`

如需扩展 AI 能力，必须优先判断它是否仍然是“辅助理解与训练”，而不是“替用户生成完整结果”。

## 10. 本地存储

当前以本地存储为主，key 统一维护在：

```text
chemistry-interview/src/config/storageKeys.js
```

已有存储包括：

- 地区模式
- 训练记录
- 教学设计草稿与完成稿
- AI 结构点评结果
- 收藏模板
- 已学模板
- 模板学习进度
- 先思考草稿
- 最近浏览模板
- 模板训练记录

新增存储项必须先扩展 `STORAGE_KEYS`，不要在页面中散落硬编码 key。

## 11. UI 风格

统一为治愈自然风：

- 天青蓝主题
- 大圆角卡片
- 低压视觉
- 清爽学习体验
- 面向个人备考，语气要像陪练，不像后台系统

界面表达应强调：

- 先想一想
- 为什么这样设计
- 结构怎么迁移
- 面试时怎么表达

不要把页面做成表单管理、文档管理或教案归档工具。

## 12. 开发优先级

第一优先级：

- 模板库
- 模板详情分层学习
- 教学设计拆解
- 迁移训练

第二优先级：

- 专项训练
- 学习记录
- 模拟面试
- 计时训练

第三优先级：

- 后置独立模拟
- AI 结构点评
- 教学材料训练

最低优先级：

- AI 生成完整内容
- 云开发
- 复杂账号系统

## 13. 验收标准

每次涉及产品能力调整时，至少检查：

- 首页是否仍能进入模板库。
- 首页是否没有把“新建教学设计”作为主入口。
- 模板详情是否仍支持 6 步分层学习。
- 是否保留“为什么这样设计”的解释。
- 是否支持迁移训练。
- 是否支持模拟面试或计时训练入口。
- AI 是否仍被限制为辅助点评与建议。
- 新功能是否没有把项目带偏成教案编辑器。

## 14. 编码与中文文件

本项目大量使用中文内容。读写中文文件时按 UTF-8 处理。

如果 PowerShell 直接 `Get-Content` 显示乱码，先用 Node.js 按 UTF-8 读取确认：

```bash
node -e "const fs=require('fs'); console.log(fs.readFileSync('AGENTS.md','utf8').slice(0,800))"
```

终端显示乱码不等于文件损坏。

## 15. 修改与验证建议

修改文档或代码后，建议执行：

```bash
cd chemistry-interview
npm run build:mp-weixin
```

如果只改 `AGENTS.md`，构建不是功能必要条件，但可以用来确认文档调整没有伴随误改源码。

最终判断标准：

> 这个项目要持续帮助用户学会中学化学片段教学的设计逻辑，而不是替用户跳过设计思考。
