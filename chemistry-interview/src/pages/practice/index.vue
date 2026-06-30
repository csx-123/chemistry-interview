<script setup>
import { computed, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import templateTopics from '../../data/templateTopics'
import {
  getTemplateTrainingRecord,
  saveTemplateTrainingRecord
} from '../../services/templateLearningService'
import { openTemplate } from '../../utils/navigation'

const trainingModes = [
  { key: 'imitate', label: '模仿训练' },
  { key: 'transfer', label: '迁移训练' },
  { key: 'breakdown', label: '结构拆解' },
  { key: 'questionChain', label: '问题链训练' },
  { key: 'defense', label: '答辩训练' }
]

const templateId = ref('')
const activeMode = ref('imitate')
const currentStep = ref(1)
const completed = ref(false)
const trainingNotes = ref({})

const topic = computed(() => templateTopics.find((item) => item.id === templateId.value) || templateTopics[0])
const activeModeLabel = computed(() => trainingModes.find((item) => item.key === activeMode.value)?.label || '专项训练')

const reusableStructures = computed(() => {
  if (!topic.value) return []
  return [
    `教学主线：${topic.value.teachingMainLine}`,
    `问题链层级：${topic.value.questionChain.map((item) => item.level).join(' -> ')}`,
    `环节结构：${topic.value.teachingSteps.map((step) => step.name).join(' -> ')}`
  ]
})

const adjustableParts = computed(() => {
  if (!topic.value) return []
  return [
    '替换新课题的核心证据或实验现象。',
    '重写导入问题，避免直接套用原题生活情境。',
    '调整重难点表述，让它贴合新材料的认知障碍。',
    '重新设计板书关键词，保留结构但不照搬内容。'
  ]
})

const modeTasks = computed(() => {
  if (!topic.value) return []
  const map = {
    imitate: [
      `复述模板主线：${topic.value.teachingMainLine}`,
      '仿写一个同类课题导入问题。',
      '选择一个教学环节，改写成自己的面试表达。'
    ],
    transfer: [
      '从可迁移思路中选择一条，替换为新课题。',
      '列出新课题必须更换的证据、问题和板书词。',
      '写出新课题的10分钟片段教学主线。'
    ],
    breakdown: [
      '标出每个教学环节的教师活动和学生活动。',
      '说明每个核心问题对应的设计意图。',
      '找出一个常见错误，并写出追问纠偏方式。'
    ],
    questionChain: [
      '提炼一个能贯穿本课题的核心问题。',
      '把核心问题拆成“现象观察 -> 证据分析 -> 结论表达”三个追问。',
      '为每个追问写出预期回答和学生答不出来时的降坡问题。'
    ],
    defense: [
      '回答：为什么把这里确定为教学重点？',
      '回答：如果学生出现模板中的常见错误，你会怎样追问？',
      '回答：你的活动、问题链和板书怎样共同服务教学目标？'
    ]
  }
  return map[activeMode.value]
})

function loadTrainingRecord() {
  if (!topic.value) return
  const record = getTemplateTrainingRecord(topic.value.id, activeMode.value)
  activeMode.value = record?.mode || activeMode.value
  currentStep.value = Math.max(1, record?.step || 1)
  completed.value = Boolean(record?.completed)
  trainingNotes.value = record?.notes || {}
}

function persistTraining(step = currentStep.value, done = completed.value) {
  const record = saveTemplateTrainingRecord({
    templateId: topic.value.id,
    templateTitle: topic.value.title,
    stage: topic.value.stage,
    lessonType: topic.value.lessonType,
    mode: activeMode.value,
    step,
    completed: done,
    notes: trainingNotes.value
  })
  if (record) {
    currentStep.value = record.step || step
    completed.value = record.completed
  }
}

function selectMode(mode) {
  activeMode.value = mode
  const record = getTemplateTrainingRecord(topic.value.id, mode)
  currentStep.value = Math.max(1, record?.step || 1)
  completed.value = Boolean(record?.completed)
  trainingNotes.value = record?.notes || {}
}

function saveTaskNote(index) {
  currentStep.value = Math.max(currentStep.value, index + 1)
  persistTraining(currentStep.value, false)
  uni.showToast({ title: '训练笔记已保存', icon: 'none' })
}

function finishStep(index) {
  currentStep.value = Math.max(currentStep.value, index + 1)
  persistTraining(currentStep.value, false)
  uni.showToast({ title: '训练进度已保存', icon: 'none' })
}

function finishTraining() {
  currentStep.value = modeTasks.value.length
  completed.value = true
  persistTraining(currentStep.value, true)
  uni.showToast({ title: '专项训练已完成', icon: 'none' })
}

onLoad((query) => {
  templateId.value = query.id || ''
  if (query.mode) activeMode.value = query.mode
  loadTrainingRecord()
})

onShow(loadTrainingRecord)
</script>

<template>
  <view class="page">
    <view class="hero compact">
      <view class="cloud cloud-one"><view class="cloud-core" /></view>
      <view class="mountain">
        <view class="mountain-left"><view class="snowcap" /></view>
        <view class="mountain-right"><view class="snowcap" /></view>
        <view class="meadow" />
      </view>
      <text class="hero-title">专项训练</text>
      <text class="hero-subtitle">按模板结构练模仿、练迁移、练拆解。训练进度会保存在本地。</text>
      <view class="hero-tags">
        <text class="tag">{{ activeModeLabel }}</text>
        <text class="tag-light">{{ completed ? '已完成' : `第 ${currentStep} 步` }}</text>
      </view>
    </view>

    <view v-if="topic" class="section panel">
      <view class="tag-row">
        <text class="tag">{{ topic.stage }}</text>
        <text class="tag-light">{{ topic.designType }}</text>
        <text class="tag-warm">{{ topic.suggestedDuration }} 分钟</text>
      </view>
      <text class="detail-title">{{ topic.title }}</text>
      <text class="card-text">{{ topic.coreTask }}</text>
    </view>

    <view class="section mode-tabs">
      <button
        v-for="mode in trainingModes"
        :key="mode.key"
        :class="activeMode === mode.key ? 'primary-button tab-button' : 'ghost-button tab-button'"
        @click="selectMode(mode.key)"
      >
        {{ mode.label }}
      </button>
    </view>

    <text class="section-title">可复用结构</text>
    <view class="section panel">
      <text v-for="item in reusableStructures" :key="item" class="list-line">· {{ item }}</text>
    </view>

    <text class="section-title">必须调整</text>
    <view class="section panel">
      <text v-for="item in adjustableParts" :key="item" class="list-line">· {{ item }}</text>
    </view>

    <text class="section-title">{{ activeModeLabel }}</text>
    <view v-for="(task, index) in modeTasks" :key="task" class="section panel task-card">
      <view class="row">
        <text class="card-title">任务 {{ index + 1 }}</text>
        <text :class="currentStep > index || completed ? 'tag' : 'tag-light'">
          {{ currentStep > index || completed ? '已保存' : '待完成' }}
        </text>
      </view>
      <text class="task-text">{{ task }}</text>
      <textarea
        v-model="trainingNotes[`${activeMode}_${index}`]"
        class="task-note"
        auto-height
        placeholder="写下你的答案、追问或试讲表达。"
      />
      <button class="ghost-button task-button" @click="saveTaskNote(index)">保存训练笔记</button>
      <button class="secondary-button task-button" @click="finishStep(index)">保存到这一步</button>
    </view>

    <text class="section-title">训练提示</text>
    <view class="section panel">
      <text v-for="idea in topic?.transferIdeas || []" :key="idea" class="list-line">· {{ idea }}</text>
    </view>

    <view class="section action-grid">
      <button class="ghost-button" @click="openTemplate(topic.id)">回到模板</button>
      <button class="primary-button" @click="finishTraining">标记训练完成</button>
    </view>
  </view>
</template>

<style scoped>
.detail-title {
  display: block;
  margin-top: 30rpx;
  color: #17364a;
  font-size: 44rpx;
  font-weight: 800;
}

.mode-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12rpx;
}

.tab-button {
  min-height: 72rpx;
  padding: 0 12rpx;
  font-size: 24rpx;
  line-height: 72rpx;
}

.task-card {
  margin-bottom: 18rpx;
}

.task-text {
  display: block;
  margin-top: 20rpx;
  color: #17364a;
  font-size: 29rpx;
  line-height: 1.65;
}

.task-note {
  width: 100%;
  min-height: 118rpx;
  margin-top: 20rpx;
  padding: 22rpx;
  color: #17364a;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 22rpx;
  font-size: 27rpx;
  line-height: 1.55;
}

.task-button {
  min-height: 74rpx;
  margin-top: 24rpx;
  font-size: 26rpx;
  line-height: 74rpx;
}
</style>
