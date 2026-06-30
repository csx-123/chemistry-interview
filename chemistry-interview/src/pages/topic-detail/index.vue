<script setup>
import { computed, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import templateTopics from '../../data/templateTopics'
import {
  getTemplateProgress,
  getTemplateThinkingDraft,
  isTemplateFavorite,
  isTemplateLearned,
  saveRecentTemplateView,
  saveTemplateProgress,
  saveTemplateThinkingDraft,
  toggleTemplateFavorite,
  toggleTemplateLearned
} from '../../services/templateLearningService'
import { navigateTo, openTimer } from '../../utils/navigation'

const templateId = ref('')
const activeStep = ref(1)
const favorite = ref(false)
const learned = ref(false)
const reviewMode = ref('layered')
const thinkingDraft = ref({
  designIdea: '',
  keyPoint: '',
  difficultPoint: '',
  questionChain: ''
})

const topic = computed(() => templateTopics.find((item) => item.id === templateId.value))
const progressPercent = computed(() => Math.round((activeStep.value / 6) * 100))
const canUseReviewMode = computed(() => learned.value || activeStep.value >= 6)
const reusableStructures = computed(() => {
  if (!topic.value) return []
  return [
    `教学主线：${topic.value.teachingMainLine}`,
    `问题链层级：${topic.value.questionChain.map((item) => item.level).join(' -> ')}`,
    `环节结构：${topic.value.teachingSteps.map((step) => step.name).join(' -> ')}`
  ]
})
const adjustableParts = computed(() => [
  '必须替换新课题的核心证据、实验现象或材料信息。',
  '必须重写导入问题，避免直接套用原课题生活情境。',
  '必须调整重难点表达，让它贴合新课题的认知障碍。',
  '必须重设板书关键词，保留结构但不照搬内容。'
])
const comparisonItems = computed(() => {
  if (!topic.value) return []
  return [
    {
      name: '设计思路',
      mine: thinkingDraft.value.designIdea,
      reference: topic.value.teachingMainLine
    },
    {
      name: '重点判断',
      mine: thinkingDraft.value.keyPoint,
      reference: topic.value.keyPoint.content
    },
    {
      name: '难点判断',
      mine: thinkingDraft.value.difficultPoint,
      reference: topic.value.difficultPoint.content
    },
    {
      name: '问题链',
      mine: thinkingDraft.value.questionChain,
      reference: topic.value.questionChain.map((item) => item.question).join(' -> ')
    }
  ]
})
const assessmentRubric = computed(() => [
  {
    name: '目标聚焦度',
    check: `是否围绕“${topic.value?.coreTask || '核心任务'}”设置可展示、可评价的目标`
  },
  {
    name: '重难点准确度',
    check: '重点是否对应核心知识，难点是否对应学生真正容易卡住的位置'
  },
  {
    name: '问题链递进性',
    check: '问题是否从现象、证据走向结论，而不是平铺罗列'
  },
  {
    name: '活动有效性',
    check: '每个活动是否服务目标和重难点，是否能在10-15分钟内说清'
  },
  {
    name: '面试表达感',
    check: '是否能直接转化为现场试讲语言，并自然说明“为什么这样设计”'
  }
])
const transferChallenges = computed(() => {
  if (!topic.value) return []
  return templateTopics
    .filter((item) => item.id !== topic.value.id && item.stage === topic.value.stage)
    .slice(0, 3)
})

function refreshState() {
  if (!templateId.value) return
  activeStep.value = Math.max(1, getTemplateProgress(templateId.value) || 1)
  favorite.value = isTemplateFavorite(templateId.value)
  learned.value = isTemplateLearned(templateId.value)
  thinkingDraft.value = getTemplateThinkingDraft(templateId.value)
  if (!canUseReviewMode.value) reviewMode.value = 'layered'
}

function unlock(step) {
  activeStep.value = Math.max(activeStep.value, step)
  if (templateId.value) saveTemplateProgress(templateId.value, activeStep.value)
}

function saveThinkingAndUnlock(step) {
  saveTemplateThinkingDraft(templateId.value, thinkingDraft.value)
  unlock(step)
  uni.showToast({ title: '你的先思考已保存', icon: 'none' })
}

function handleFavorite() {
  favorite.value = toggleTemplateFavorite(templateId.value)
  uni.showToast({ title: favorite.value ? '已收藏模板' : '已取消收藏', icon: 'none' })
}

function handleLearned() {
  learned.value = toggleTemplateLearned(templateId.value)
  if (learned.value) unlock(6)
  uni.showToast({ title: learned.value ? '已标记学习' : '已取消标记', icon: 'none' })
}

function startTimer(duration = 10) {
  if (!topic.value) return
  openTimer({
    type: 'lesson',
    duration,
    topicId: topic.value.id,
    topicTitle: topic.value.title,
    stage: topic.value.stage,
    regionMode: '模板学习'
  })
}

function setReviewMode(mode) {
  if (mode !== 'layered' && !canUseReviewMode.value) {
    uni.showToast({ title: '完成分层学习后可使用快捷复习', icon: 'none' })
    return
  }
  reviewMode.value = mode
}

onLoad((query) => {
  templateId.value = query.id || ''
  if (topic.value) saveRecentTemplateView(topic.value)
  refreshState()
  if (query.view) setReviewMode(query.view)
})

onShow(refreshState)
</script>

<template>
  <view class="page">
    <view v-if="topic">
      <view class="hero compact">
        <view class="cloud cloud-one"><view class="cloud-core" /></view>
        <view class="mountain">
          <view class="mountain-left"><view class="snowcap" /></view>
          <view class="mountain-right"><view class="snowcap" /></view>
          <view class="meadow" />
        </view>
        <text class="hero-title">模板分层学习</text>
        <text class="hero-subtitle">先想一想，再看参考设计。重点是理解为什么这样设计。</text>
        <view class="hero-tags">
          <text class="tag">{{ progressPercent }}%</text>
          <text class="tag-light">{{ learned ? '已学习' : '学习中' }}</text>
        </view>
      </view>

      <view class="section panel topic-hero-card">
        <view class="tag-row">
          <text class="tag">{{ topic.stage }}</text>
          <text class="tag-light">{{ topic.grade }}</text>
          <text class="tag-warm">{{ topic.suggestedDuration }} 分钟</text>
        </view>
        <text class="detail-title">{{ topic.title }}</text>
        <text class="card-text">{{ topic.lessonType }} · {{ topic.designType }}</text>
        <text class="main-line">{{ topic.teachingMainLine }}</text>
      </view>

      <view class="section action-grid">
        <button class="secondary-button" @click="handleFavorite">{{ favorite ? '取消收藏' : '收藏模板' }}</button>
        <button class="primary-button" @click="handleLearned">{{ learned ? '取消已学' : '标记已学习' }}</button>
      </view>

      <view class="section panel review-panel">
        <text class="card-title">复习视图</text>
        <text class="card-text">
          {{ canUseReviewMode ? '已解锁快捷复习，可按面试复盘需要查看重点内容。' : '新模板先按分层路径学习，完成后解锁快捷复习。' }}
        </text>
        <view class="review-tabs">
          <button :class="reviewMode === 'layered' ? 'primary-button review-button' : 'ghost-button review-button'" @click="setReviewMode('layered')">分层</button>
          <button :class="reviewMode === 'flow' ? 'primary-button review-button' : 'ghost-button review-button'" @click="setReviewMode('flow')">流程</button>
          <button :class="reviewMode === 'reasons' ? 'primary-button review-button' : 'ghost-button review-button'" @click="setReviewMode('reasons')">理由</button>
          <button :class="reviewMode === 'expression' ? 'primary-button review-button' : 'ghost-button review-button'" @click="setReviewMode('expression')">表达</button>
          <button :class="reviewMode === 'transfer' ? 'primary-button review-button' : 'ghost-button review-button'" @click="setReviewMode('transfer')">迁移</button>
        </view>
      </view>

      <view v-if="reviewMode === 'flow'">
        <text class="section-title">只看流程</text>
        <view v-for="step in topic.teachingSteps" :key="`${step.name}-flow`" class="section panel">
          <view class="row">
            <text class="card-title">{{ step.name }}</text>
            <text class="tag">{{ step.duration }} 分钟</text>
          </view>
          <text class="list-line">教师活动：{{ step.teacherActivity }}</text>
          <text class="list-line">学生活动：{{ step.studentActivity }}</text>
          <text class="list-line">核心问题：{{ step.coreQuestion }}</text>
        </view>
      </view>

      <view v-else-if="reviewMode === 'reasons'">
        <text class="section-title">只看设计理由</text>
        <view class="section panel">
          <text v-for="reason in topic.designReasons" :key="reason" class="list-line">· {{ reason }}</text>
        </view>
        <view class="section panel">
          <text class="list-line">重点依据：{{ topic.keyPoint.basis }}</text>
          <text class="list-line">难点原因：{{ topic.difficultPoint.reason }}</text>
          <text class="list-line">突破策略：{{ topic.difficultPoint.breakthroughStrategy }}</text>
        </view>
      </view>

      <view v-else-if="reviewMode === 'expression'">
        <text class="section-title">只看面试表达</text>
        <view v-for="step in topic.teachingSteps" :key="`${step.name}-expression`" class="section panel">
          <text class="card-title">{{ step.name }}</text>
          <text class="list-line">{{ step.interviewExpression }}</text>
          <text class="card-text">常见错误：{{ step.commonMistakes }}</text>
        </view>
      </view>

      <view v-else-if="reviewMode === 'transfer'">
        <text class="section-title">只看迁移与答辩</text>
        <view class="section panel">
          <text class="card-title">可迁移设计思路</text>
          <text v-for="idea in topic.transferIdeas" :key="idea" class="list-line">· {{ idea }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">常见答辩问题</text>
          <text v-for="question in topic.interviewQuestions" :key="question" class="list-line">· {{ question }}</text>
        </view>
      </view>

      <view v-else>
        <text class="section-title">第一步：先思考</text>
        <view class="section panel">
          <text class="card-title">{{ topic.title }}</text>
          <text class="card-text">{{ topic.coreTask }}</text>
          <text class="think-line">你会怎么设计这个课题的片段教学？</text>
          <text class="think-line">本节片段的重点是什么？</text>
          <text class="think-line">学生最可能卡住的难点是什么？</text>
          <text class="think-line">你准备怎样用问题链推进学生思考？</text>
          <textarea v-model="thinkingDraft.designIdea" class="thinking-input" auto-height placeholder="我的设计思路：准备从什么情境或实验切入，怎样推进到结论？" />
          <textarea v-model="thinkingDraft.keyPoint" class="thinking-input" auto-height placeholder="我判断的重点：这节课最应该让评委看见什么？" />
          <textarea v-model="thinkingDraft.difficultPoint" class="thinking-input" auto-height placeholder="我判断的难点：学生可能在哪里只会背，不会解释？" />
          <textarea v-model="thinkingDraft.questionChain" class="thinking-input" auto-height placeholder="我的问题链：核心问题和追问可以先粗写。" />
          <button class="primary-button step-button" @click="saveThinkingAndUnlock(2)">保存并查看参考设计</button>
        </view>

        <view v-if="activeStep >= 2">
        <text class="section-title">第二步：查看参考设计</text>
        <view class="section panel">
          <text class="card-title">我的想法 vs 参考设计</text>
          <view v-for="item in comparisonItems" :key="item.name" class="compare-block">
            <text class="compare-title">{{ item.name }}</text>
            <text class="card-text">我的想法：{{ item.mine || '还没有填写，建议回到第一步先写下判断。' }}</text>
            <text class="list-line">参考设计：{{ item.reference }}</text>
          </view>
        </view>
        <view class="section panel">
          <text class="card-title">教材与学情</text>
          <text class="list-line">教材分析：{{ topic.textbookAnalysis }}</text>
          <text class="list-line">学情分析：{{ topic.studentAnalysis }}</text>
          <text class="card-text">教材位置：{{ topic.textbookPosition }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">核心设计</text>
          <text class="list-line">核心任务：{{ topic.coreTask }}</text>
          <text class="list-line">教学主线：{{ topic.teachingMainLine }}</text>
          <text class="list-line">时间分配：{{ topic.timeAllocation }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">教学目标</text>
          <view v-for="(goal, index) in topic.teachingGoals" :key="goal.content" class="content-block">
            <text class="list-line">{{ index + 1 }}. {{ goal.content }}</text>
            <text class="card-text">依据：{{ goal.basis }}</text>
            <text class="card-text">评价：{{ goal.evaluationMethod }}</text>
          </view>
        </view>
        <view class="section panel">
          <text class="list-line">重点：{{ topic.keyPoint.content }}</text>
          <text class="card-text">依据：{{ topic.keyPoint.basis }}</text>
          <text class="card-text">突出策略：{{ topic.keyPoint.highlightingStrategy }}</text>
          <text class="list-line">难点：{{ topic.difficultPoint.content }}</text>
          <text class="card-text">原因：{{ topic.difficultPoint.reason }}</text>
          <text class="card-text">突破策略：{{ topic.difficultPoint.breakthroughStrategy }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">教学流程</text>
          <text v-for="step in topic.teachingSteps" :key="`${step.name}-summary`" class="list-line">
            {{ step.name }}：{{ step.duration }} 分钟，{{ step.coreQuestion }}
          </text>
        </view>
        <view class="section panel">
          <text class="card-title">问题链</text>
          <text v-for="question in topic.questionChain" :key="question.question" class="list-line">
            {{ question.level }}：{{ question.question }}
          </text>
        </view>
        <view class="section panel">
          <text class="card-title">板书设计</text>
          <text class="board-text">{{ topic.blackboardDesign }}</text>
          <button class="primary-button step-button" @click="unlock(3)">查看设计理由</button>
        </view>
      </view>

      <view v-if="activeStep >= 3">
        <text class="section-title">第三步：设计理由</text>
        <view class="section panel">
          <text class="card-title">为什么这样设定目标、重难点、活动与提问</text>
          <text v-for="reason in topic.designReasons" :key="reason" class="list-line">· {{ reason }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">评价尺子</text>
          <view v-for="item in assessmentRubric" :key="item.name" class="rubric-row">
            <text class="rubric-name">{{ item.name }}</text>
            <text class="card-text">{{ item.check }}</text>
          </view>
        </view>
        <view class="section panel">
          <text class="list-line">目标依据：围绕片段教学中最可展示、最可评价的核心知识设置。</text>
          <text class="list-line">重点依据：{{ topic.keyPoint.basis }}</text>
          <text class="list-line">难点原因：{{ topic.difficultPoint.reason }}</text>
          <text class="list-line">提问价值：通过核心问题和追问，让学生从现象走向证据解释。</text>
          <button class="primary-button step-button" @click="unlock(4)">逐环节拆解</button>
        </view>
      </view>

      <view v-if="activeStep >= 4">
        <text class="section-title">第四步：逐环节拆解</text>
        <view v-for="step in topic.teachingSteps" :key="`${step.name}-analysis`" class="section panel">
          <view class="row">
            <text class="card-title">{{ step.name }}</text>
            <text class="tag">{{ step.duration }} 分钟</text>
          </view>
          <text class="list-line">教师活动：{{ step.teacherActivity }}</text>
          <text class="list-line">学生活动：{{ step.studentActivity }}</text>
          <text class="list-line">核心问题：{{ step.coreQuestion }}</text>
          <text class="list-line">预期回答：{{ step.expectedAnswer }}</text>
          <text class="list-line">追问：{{ step.followUpQuestions.join('；') }}</text>
          <text class="list-line">设计意图：{{ step.designPurpose }}</text>
          <text class="list-line">常见错误：{{ step.commonMistakes }}</text>
          <text class="list-line">面试表达：{{ step.interviewExpression }}</text>
        </view>
        <button class="primary-button section" @click="unlock(5)">进入迁移训练</button>
      </view>

      <view v-if="activeStep >= 5">
        <text class="section-title">第五步：迁移训练</text>
        <view class="section panel">
          <text class="card-title">如何迁移到新课题</text>
          <text v-for="idea in topic.transferIdeas" :key="idea" class="list-line">· {{ idea }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">哪些结构可复用</text>
          <text v-for="item in reusableStructures" :key="item" class="list-line">· {{ item }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">哪些必须调整</text>
          <text v-for="item in adjustableParts" :key="item" class="list-line">· {{ item }}</text>
        </view>
        <view class="section panel">
          <text class="card-title">迁移挑战题</text>
          <view v-for="challenge in transferChallenges" :key="challenge.id" class="challenge-line">
            <text class="list-line">{{ challenge.title }}：保留结构，重换证据、问题链和板书关键词。</text>
          </view>
          <button class="secondary-button step-button" @click="navigateTo(`/pages/practice/index?id=${topic.id}&mode=transfer`)">进入专项迁移训练</button>
          <button class="primary-button step-button" @click="unlock(6)">查看模拟面试</button>
        </view>
      </view>

      <view v-if="activeStep >= 6">
        <text class="section-title">第六步：模拟面试</text>
        <view class="section panel">
          <text class="card-title">10 分钟试讲</text>
          <text v-for="item in topic.tenMinuteOutline" :key="item" class="list-line">· {{ item }}</text>
          <button class="ghost-button step-button" @click="startTimer(10)">开始 10 分钟计时</button>
        </view>
        <view class="section panel">
          <text class="card-title">15 分钟试讲</text>
          <text v-for="item in topic.fifteenMinuteOutline" :key="item" class="list-line">· {{ item }}</text>
          <button class="primary-button step-button" @click="startTimer(15)">开始 15 分钟计时</button>
        </view>
        <view class="section panel">
          <text class="card-title">答辩问题</text>
          <text v-for="question in topic.interviewQuestions" :key="question" class="list-line">· {{ question }}</text>
        </view>
      </view>
      </view>

      <view class="section action-grid">
        <button class="secondary-button" @click="navigateTo(`/pages/practice/index?id=${topic.id}`)">进入模仿训练</button>
        <button class="primary-button" @click="startTimer(topic.suggestedDuration)">进入计时试讲</button>
      </view>
    </view>

    <view v-else class="section panel">
      <text class="card-title">未找到模板</text>
      <text class="card-text">请返回模板库重新选择。</text>
    </view>
  </view>
</template>

<style scoped>
.topic-hero-card {
  margin-top: -10rpx;
}

.detail-title {
  display: block;
  margin-top: 34rpx;
  color: #17364a;
  font-size: 48rpx;
  font-weight: 800;
  line-height: 1.2;
}

.main-line {
  display: block;
  margin-top: 22rpx;
  color: #17364a;
  font-size: 28rpx;
  line-height: 1.55;
}

.step-button {
  margin-top: 26rpx;
}

.think-line {
  display: block;
  margin-top: 16rpx;
  padding: 20rpx;
  color: #17364a;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 22rpx;
  font-size: 28rpx;
  line-height: 1.55;
}

.thinking-input {
  width: 100%;
  min-height: 112rpx;
  margin-top: 18rpx;
  padding: 22rpx;
  color: #17364a;
  background: #ffffff;
  border: 1rpx solid #d7ecf5;
  border-radius: 22rpx;
  font-size: 27rpx;
  line-height: 1.55;
}

.compare-block,
.rubric-row {
  margin-top: 22rpx;
  padding-top: 18rpx;
  border-top: 1rpx solid #e7f3f8;
}

.compare-title,
.rubric-name {
  display: block;
  color: #1685c7;
  font-size: 27rpx;
  font-weight: 800;
}

.challenge-line {
  margin-top: 14rpx;
}

.content-block {
  margin-top: 18rpx;
}

.review-panel {
  margin-bottom: 28rpx;
}

.review-tabs {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10rpx;
  margin-top: 22rpx;
}

.review-button {
  min-height: 66rpx;
  padding: 0 8rpx;
  font-size: 23rpx;
  line-height: 66rpx;
}

.board-text {
  display: block;
  margin-top: 18rpx;
  white-space: pre-line;
  color: #17364a;
  font-size: 30rpx;
  line-height: 1.7;
}
</style>
