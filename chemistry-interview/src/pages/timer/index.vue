<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import {
  REVIEW_ITEM_DEFINITIONS,
  buildNextAction,
  buildReviewItems,
  getReviewWeaknesses,
  savePracticeRecord
} from '../../services/recordService'

const timerType = ref('prepare')
const plannedDuration = ref(30)
const topicId = ref('')
const topicTitle = ref('未选择题目')
const stage = ref('初中')
const regionMode = ref('厦门')
const remainingSeconds = ref(30 * 60)
const elapsedSeconds = ref(0)
const running = ref(false)
const saved = ref(false)
const reviewVisible = ref(false)
const reviewCompleted = ref(false)
const reviewState = ref({})
const reviewNote = ref('')
let timerId = null

function readQueryText(value, fallback) {
  if (!value) return fallback
  try {
    return decodeURIComponent(value)
  } catch (error) {
    return value
  }
}

const typeLabel = computed(() => {
  const labels = {
    prepare: '备课',
    lesson: '试讲',
    defense: '答辩'
  }
  return labels[timerType.value] || '训练'
})

const stageHint = computed(() => {
  const hints = {
    prepare: '目标 · 重难点 · 导入 · 实验安全 · 板书',
    lesson: '导入 · 探究 · 归纳 · 练习 · 小结',
    defense: '追问理解 · 教学设计 · 实验安全 · 学科表达'
  }
  return hints[timerType.value] || '保持节奏，表达清楚'
})

const timeText = computed(() => {
  const minutes = Math.floor(remainingSeconds.value / 60)
  const seconds = remainingSeconds.value % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
})

const progressPercent = computed(() => {
  const total = plannedDuration.value * 60
  if (!total) return 0
  return Math.min(100, Math.round(((total - remainingSeconds.value) / total) * 100))
})

const ringStyle = computed(() => {
  const degree = Math.max(8, progressPercent.value * 3.6)
  return `background: conic-gradient(#35aeeb 0deg ${degree}deg, #d7ecf5 ${degree}deg 360deg);`
})

const shouldReviewLesson = computed(() => timerType.value === 'lesson')
const durationUsedSeconds = computed(() => {
  const total = plannedDuration.value * 60
  return Math.max(0, Math.min(total, elapsedSeconds.value))
})

const durationUsedMinutes = computed(() => Math.max(1, Math.ceil(durationUsedSeconds.value / 60)))

function clearTimer() {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
}

function start() {
  if (running.value) return
  if (saved.value) {
    uni.showToast({ title: '本次已保存，重置后可重新计时', icon: 'none' })
    return
  }
  if (reviewVisible.value) {
    uni.showToast({ title: '先保存复盘，或重置计时', icon: 'none' })
    return
  }
  running.value = true
  timerId = setInterval(() => {
    if (remainingSeconds.value <= 0) {
      finish(true)
      return
    }
    remainingSeconds.value -= 1
    elapsedSeconds.value += 1
    if (remainingSeconds.value === 60) {
      uni.showToast({ title: '还剩 1 分钟，稳住节奏', icon: 'none' })
    }
  }, 1000)
}

function pause() {
  running.value = false
  clearTimer()
}

function reset() {
  pause()
  remainingSeconds.value = plannedDuration.value * 60
  elapsedSeconds.value = 0
  saved.value = false
  reviewVisible.value = false
  reviewCompleted.value = false
  reviewState.value = {}
  reviewNote.value = ''
}

function finish(completed = false) {
  pause()
  if (saved.value) {
    uni.showToast({ title: '本次记录已保存', icon: 'none' })
    return
  }
  if (shouldReviewLesson.value && !reviewVisible.value) {
    reviewCompleted.value = completed
    reviewVisible.value = true
    uni.showToast({ title: '先做一次试讲复盘', icon: 'none' })
    return
  }
  if (shouldReviewLesson.value && reviewVisible.value) {
    uni.showToast({ title: '请保存复盘完成记录', icon: 'none' })
    return
  }
  saveBasicRecord(completed)
}

function buildBaseRecord(completed = false) {
  return {
    topicId: topicId.value,
    topicTitle: topicTitle.value,
    stage: stage.value,
    regionMode: regionMode.value,
    practiceType: timerType.value,
    plannedDuration: plannedDuration.value,
    actualDuration: durationUsedMinutes.value,
    durationUsedSeconds: durationUsedSeconds.value,
    completed
  }
}

function saveBasicRecord(completed = false) {
  savePracticeRecord(buildBaseRecord(completed))
  saved.value = true
  uni.showToast({ title: '训练记录已保存', icon: 'none' })
}

function setReviewStatus(key, status) {
  reviewState.value = {
    ...reviewState.value,
    [key]: status
  }
}

function saveReviewRecord() {
  if (saved.value) {
    uni.showToast({ title: '本次记录已保存', icon: 'none' })
    return
  }
  const reviewItems = buildReviewItems(reviewState.value)
  const weaknesses = getReviewWeaknesses(reviewItems)
  const recordDraft = {
    ...buildBaseRecord(reviewCompleted.value),
    review: {
      note: reviewNote.value,
      summary: weaknesses.length
        ? `这次先补：${weaknesses.map((item) => item.label).join('、')}`
        : '这次试讲整体比较稳，下一次继续打磨表达节奏。'
    },
    reviewItems,
    weaknesses
  }
  const nextAction = buildNextAction(recordDraft)
  savePracticeRecord({
    ...recordDraft,
    nextAction
  })
  saved.value = true
  uni.showToast({ title: '复盘已保存', icon: 'none' })
}

onLoad((query) => {
  timerType.value = query.type || 'prepare'
  plannedDuration.value = Number(query.duration || 30)
  topicId.value = query.topicId || ''
  topicTitle.value = readQueryText(query.topicTitle, '未选择题目')
  stage.value = readQueryText(query.stage, '初中')
  regionMode.value = readQueryText(query.regionMode, '厦门')
  remainingSeconds.value = plannedDuration.value * 60
})

onUnmounted(clearTimer)
</script>

<template>
  <view class="page timer-page">
    <view class="hero compact timer-hero">
      <view class="cloud cloud-one"><view class="cloud-core" /></view>
      <view class="mountain">
        <view class="mountain-left"><view class="snowcap" /></view>
        <view class="mountain-right"><view class="snowcap" /></view>
        <view class="meadow" />
      </view>
      <text class="hero-title timer-hero-title">{{ typeLabel }}训练</text>
      <text class="hero-subtitle timer-hero-subtitle">课题：{{ topicTitle }}</text>
      <view class="hero-tags">
        <text class="tag">{{ plannedDuration }} 分钟{{ typeLabel }}</text>
        <text class="tag-light">{{ regionMode }}模式</text>
      </view>
    </view>

    <view class="section panel timer-panel">
      <view class="timer-ring" :style="ringStyle">
        <view class="timer-inner">
          <text class="timer-text">{{ timeText }}</text>
          <text class="timer-caption">距离结束还有 {{ Math.ceil(remainingSeconds / 60) }} 分钟</text>
        </view>
      </view>
      <text class="near-end">{{ remainingSeconds <= 60 ? '临近结束，收束语言' : '临近结束会轻提醒' }}</text>
    </view>

    <view class="section action-grid">
      <button class="secondary-button" @click="running ? pause() : start()">{{ running ? '暂停' : '开始 / 继续' }}</button>
      <button class="primary-button" @click="finish(false)">{{ shouldReviewLesson ? '结束并复盘' : '结束并记录' }}</button>
    </view>

    <button class="ghost-button reset-button" @click="reset">重置计时</button>

    <view v-if="reviewVisible" class="section panel review-panel">
      <view class="row">
        <text class="card-title">试讲复盘</text>
        <text class="tag-light">{{ durationUsedMinutes }} 分钟</text>
      </view>
      <text class="card-text">哪里还不稳，就让下一次训练有方向。</text>

      <view v-for="item in REVIEW_ITEM_DEFINITIONS" :key="item.key" class="review-item">
        <view>
          <text class="review-label">{{ item.label }}</text>
          <text class="review-prompt">{{ item.prompt }}</text>
        </view>
        <view class="review-actions">
          <button
            :class="reviewState[item.key] === 'needsWork' ? 'ghost-button review-button' : 'primary-button review-button'"
            @click="setReviewStatus(item.key, 'steady')"
          >
            稳
          </button>
          <button
            :class="reviewState[item.key] === 'needsWork' ? 'secondary-button review-button' : 'ghost-button review-button'"
            @click="setReviewStatus(item.key, 'needsWork')"
          >
            再练
          </button>
        </view>
      </view>

      <textarea
        v-model="reviewNote"
        class="review-note"
        auto-height
        placeholder="一句话记下这次最想改的地方。"
      />

      <button class="primary-button review-save" @click="saveReviewRecord">
        保存复盘
      </button>
    </view>

    <view class="section panel checklist">
      <view class="row">
        <text class="card-title">当前{{ typeLabel }}清单</text>
        <text class="progress-text">{{ progressPercent }}%</text>
      </view>
      <text class="card-text">{{ stageHint }}</text>
    </view>
  </view>
</template>

<style scoped>
.timer-page {
  text-align: left;
}

.timer-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.timer-hero-title,
.timer-hero-subtitle {
  width: 100%;
  text-align: left;
}

.timer-hero .hero-tags {
  align-self: flex-start;
}

.timer-panel {
  padding: 54rpx 28rpx 46rpx;
  text-align: center;
}

.timer-ring {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 464rpx;
  height: 464rpx;
  margin: 0 auto;
  border-radius: 50%;
}

.timer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 380rpx;
  height: 380rpx;
  background: #ffffff;
  border-radius: 50%;
}

.timer-text {
  color: #17364a;
  font-size: 92rpx;
  font-weight: 800;
  line-height: 1;
}

.timer-caption {
  margin-top: 18rpx;
  color: #6e8796;
  font-size: 26rpx;
}

.near-end {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52rpx;
  margin-top: 36rpx;
  padding: 0 24rpx;
  color: #8a6a0a;
  background: #fff4cf;
  border: 1rpx solid #f5df91;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 700;
}

.reset-button {
  margin-bottom: 28rpx;
  text-align: center;
}

.review-panel {
  text-align: left;
}

.review-item {
  display: grid;
  grid-template-columns: 1fr 190rpx;
  gap: 18rpx;
  align-items: center;
  margin-top: 24rpx;
  padding: 22rpx;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 24rpx;
}

.review-label {
  display: block;
  color: #17364a;
  font-size: 28rpx;
  font-weight: 800;
}

.review-prompt {
  display: block;
  margin-top: 8rpx;
  color: #6e8796;
  font-size: 24rpx;
  line-height: 1.45;
}

.review-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8rpx;
}

.review-button {
  min-height: 58rpx;
  padding: 0 8rpx;
  font-size: 22rpx;
  line-height: 58rpx;
}

.review-note {
  width: 100%;
  min-height: 104rpx;
  margin-top: 24rpx;
  padding: 22rpx;
  color: #17364a;
  background: #ffffff;
  border: 1rpx solid #d7ecf5;
  border-radius: 22rpx;
  font-size: 27rpx;
  line-height: 1.55;
}

.review-save {
  margin-top: 24rpx;
}

.checklist {
  text-align: left;
}

.progress-text {
  color: #35aeeb;
  font-size: 34rpx;
  font-weight: 800;
}
</style>
