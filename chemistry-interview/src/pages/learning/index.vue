<script setup>
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import templateTopics from '../../data/templateTopics'
import {
  buildNextAction,
  getLatestLessonReview,
  getPracticeRecords
} from '../../services/recordService'
import {
  getFavoriteTemplates,
  getLearnedTemplates,
  getRecentTemplateViews,
  getTemplateLearningProgress,
  getTemplateTrainingRecords
} from '../../services/templateLearningService'
import { navigateTo, openTemplate, openTimer } from '../../utils/navigation'

const favoriteIds = ref([])
const learnedIds = ref([])
const recentViews = ref([])
const progress = ref({})
const trainingRecords = ref([])
const practiceRecords = ref([])
const coreTrainingModes = ['transfer', 'questionChain', 'defense']

const learnedCount = computed(() => learnedIds.value.length)
const favoriteCount = computed(() => favoriteIds.value.length)
const trainedCount = computed(() => trainingRecords.value.filter((item) => item.completed).length)
const mockCount = computed(() => practiceRecords.value.filter((item) => item.practiceType === 'lesson').length)
const latestLessonReview = computed(() => getLatestLessonReview(practiceRecords.value))
const latestReviewAction = computed(() => latestLessonReview.value ? buildNextAction(latestLessonReview.value) : null)
const latestReviewWeaknessText = computed(() => {
  const weaknesses = latestLessonReview.value?.weaknesses || []
  return weaknesses.length ? weaknesses.map((item) => item.label).join('、') : '整体节奏较稳'
})
function getCoreTrainingRecord(templateId) {
  return trainingRecords.value.find((item) => {
    return item.templateId === templateId && item.completed && coreTrainingModes.includes(item.mode)
  }) || null
}

function getAnyTrainingRecord(templateId) {
  return trainingRecords.value.find((item) => item.templateId === templateId) || null
}

const nextAdvice = computed(() => {
  const nextTemplate = templateCards.value.find((item) => item.progressStep < 6)
  if (nextTemplate) {
    return {
      title: `继续完成 ${nextTemplate.title}`,
      text: `当前停在第 ${nextTemplate.progressStep} 步，先补齐分层学习，再做迁移。`,
      action: '继续学习',
      url: `/pages/topic-detail/index?id=${nextTemplate.id}`
    }
  }
  const nextTraining = templateCards.value.find((item) => !item.coreTraining?.completed)
  if (nextTraining) {
    return {
      title: `训练 ${nextTraining.title}`,
      text: '建议优先做问题链训练和答辩训练，把“看懂”转成“说得出”。',
      action: '进入训练',
      url: `/pages/practice/index?id=${nextTraining.id}&mode=questionChain`
    }
  }
  if (latestReviewAction.value) {
    return latestReviewAction.value
  }
  return {
    title: '做一次计时模拟',
    text: '学习与训练基础已经够了，适合用10分钟试讲检验表达节奏。',
    action: '模拟面试',
    url: '/pages/mock-interview/index'
  }
})

const templateCards = computed(() => {
  return templateTopics.map((template) => {
    const training = getAnyTrainingRecord(template.id)
    const coreTraining = getCoreTrainingRecord(template.id)
    return {
      ...template,
      progressStep: progress.value[template.id] || 1,
      learned: learnedIds.value.includes(template.id),
      favorite: favoriteIds.value.includes(template.id),
      training,
      coreTraining
    }
  })
})

function refresh() {
  favoriteIds.value = getFavoriteTemplates()
  learnedIds.value = getLearnedTemplates()
  recentViews.value = getRecentTemplateViews()
  progress.value = getTemplateLearningProgress()
  trainingRecords.value = getTemplateTrainingRecords()
  practiceRecords.value = getPracticeRecords()
}

function openReview(template, view) {
  navigateTo(`/pages/topic-detail/index?id=${template.id}&view=${view}`)
}

function openPractice(template) {
  navigateTo(`/pages/practice/index?id=${template.id}`)
}

function startTimer(template) {
  openTimer({
    type: 'lesson',
    duration: template.suggestedDuration,
    topicId: template.id,
    topicTitle: template.title,
    stage: template.stage,
    regionMode: '学习记录'
  })
}

onShow(refresh)
</script>

<template>
  <view class="page">
    <view class="hero compact">
      <view class="cloud cloud-one"><view class="cloud-core" /></view>
      <view class="cloud cloud-two"><view class="cloud-core" /></view>
      <view class="mountain">
        <view class="mountain-left"><view class="snowcap" /></view>
        <view class="mountain-right"><view class="snowcap" /></view>
        <view class="meadow" />
      </view>
      <text class="hero-title">学习记录</text>
      <text class="hero-subtitle">看模板、拆设计、做迁移、再试讲。这里记录你的学习闭环。</text>
    </view>

    <view class="section stats-grid">
      <view class="panel stat-card">
        <text class="mini-stat">{{ learnedCount }}</text>
        <text class="mini-label">已学习</text>
      </view>
      <view class="panel stat-card">
        <text class="mini-stat">{{ favoriteCount }}</text>
        <text class="mini-label">已收藏</text>
      </view>
      <view class="panel stat-card">
        <text class="mini-stat">{{ trainedCount }}</text>
        <text class="mini-label">已训练</text>
      </view>
      <view class="panel stat-card">
        <text class="mini-stat">{{ mockCount }}</text>
        <text class="mini-label">试讲</text>
      </view>
    </view>

    <view class="section panel advice-card" @click="navigateTo(nextAdvice.url)">
      <view class="row">
        <text class="card-title">下一步建议</text>
        <text class="tag">{{ nextAdvice.action }}</text>
      </view>
      <text class="advice-title">{{ nextAdvice.title }}</text>
      <text class="card-text">{{ nextAdvice.text }}</text>
    </view>

    <view class="section action-grid">
      <button class="secondary-button" @click="navigateTo('/pages/topics/index')">继续学模板</button>
      <button class="ghost-button" @click="navigateTo('/pages/records/index')">试讲记录</button>
    </view>

    <view v-if="latestLessonReview" class="section panel review-card">
      <view class="row">
        <text class="card-title">最近试讲复盘</text>
        <text class="tag-light">{{ latestLessonReview.plannedDuration }} 分钟</text>
      </view>
      <text class="review-topic">{{ latestLessonReview.topicTitle }}</text>
      <text class="card-text">这次重点看：{{ latestReviewWeaknessText }}</text>
      <text v-if="latestLessonReview.review?.note" class="review-note">“{{ latestLessonReview.review.note }}”</text>
      <button class="secondary-button review-button" @click="navigateTo(latestReviewAction.url)">
        {{ latestReviewAction.action }}
      </button>
    </view>

    <text class="section-title">最近浏览</text>
    <view v-if="recentViews.length === 0" class="section panel empty">暂无浏览记录。</view>
    <view v-for="item in recentViews" :key="item.id" class="section panel record-card" @click="openTemplate(item.id)">
      <view class="row">
        <text class="card-title record-title">{{ item.title }}</text>
        <text class="tag-light">第 {{ progress[item.id] || 1 }} 步</text>
      </view>
      <text class="card-text">{{ item.stage }} · {{ item.lessonType }}</text>
    </view>

    <text class="section-title">模板学习看板</text>
    <view v-for="item in templateCards" :key="item.id" class="section panel board-card">
      <view class="row">
        <text class="card-title record-title">{{ item.title }}</text>
        <text :class="item.learned ? 'tag' : 'tag-light'">{{ item.learned ? '已学习' : `第 ${item.progressStep} 步` }}</text>
      </view>
      <text class="card-text">{{ item.stage }} · {{ item.lessonType }} · {{ item.designType }}</text>
      <view class="tag-row board-tags">
        <text :class="item.favorite ? 'tag-warm' : 'tag-light'">{{ item.favorite ? '已收藏' : '未收藏' }}</text>
        <text :class="item.coreTraining?.completed ? 'tag' : 'tag-light'">
          {{ item.coreTraining?.completed ? '核心训练完成' : item.training ? `训练第 ${item.training.step} 步` : '未训练' }}
        </text>
      </view>
      <view class="quick-actions">
        <button class="ghost-button quick-button" @click.stop="openReview(item, item.learned ? 'flow' : 'layered')">继续学习</button>
        <button class="secondary-button quick-button" @click.stop="openPractice(item)">继续训练</button>
        <button class="primary-button quick-button" @click.stop="startTimer(item)">计时试讲</button>
      </view>
    </view>
  </view>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14rpx;
}

.stat-card {
  padding: 24rpx 12rpx;
  text-align: center;
}

.advice-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fcff 56%, #e8f8ee 100%);
}

.advice-title {
  display: block;
  margin-top: 20rpx;
  color: #17364a;
  font-size: 34rpx;
  font-weight: 800;
  line-height: 1.3;
}

.review-card {
  background: #ffffff;
}

.review-topic {
  display: block;
  margin-top: 20rpx;
  color: #17364a;
  font-size: 30rpx;
  font-weight: 800;
  line-height: 1.35;
}

.review-note {
  display: block;
  margin-top: 18rpx;
  padding: 20rpx;
  color: #17364a;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 20rpx;
  font-size: 26rpx;
  line-height: 1.55;
}

.review-button {
  min-height: 72rpx;
  margin-top: 22rpx;
  font-size: 26rpx;
  line-height: 72rpx;
}

.record-card,
.board-card {
  margin-bottom: 18rpx;
}

.record-title {
  max-width: 420rpx;
}

.board-tags {
  margin-top: 20rpx;
}

.quick-actions {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12rpx;
  margin-top: 24rpx;
}

.quick-button {
  min-height: 68rpx;
  padding: 0 10rpx;
  font-size: 23rpx;
  line-height: 68rpx;
}
</style>
