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
import { navigateTo, openTemplate } from '../../utils/navigation'

const recentRecords = ref([])
const recentTemplates = ref([])
const favoriteIds = ref([])
const learnedIds = ref([])
const learningProgress = ref({})
const trainingRecords = ref([])
const practiceRecords = ref([])

const recommendedTemplate = computed(() => {
  return templateTopics.find((item) => !learnedIds.value.includes(item.id)) || templateTopics[0]
})

const learnedCount = computed(() => learnedIds.value.length)
const favoriteCount = computed(() => favoriteIds.value.length)
const latestLessonReview = computed(() => getLatestLessonReview(practiceRecords.value))
const coreTrainingModes = ['transfer', 'questionChain', 'defense']
const todayAdvice = computed(() => {
  const unfinished = templateTopics.find((item) => (learningProgress.value[item.id] || 1) < 6)
  if (unfinished) {
    const step = learningProgress.value[unfinished.id] || 1
    return {
      title: `继续拆：${unfinished.title}`,
      text: `你已学到第 ${step} 步，建议先完成“为什么这样设计”和迁移训练。`,
      action: '继续学习',
      url: `/pages/topic-detail/index?id=${unfinished.id}`
    }
  }
  const trainedIds = trainingRecords.value
    .filter((item) => item.completed && coreTrainingModes.includes(item.mode))
    .map((item) => item.templateId)
  const untrained = templateTopics.find((item) => !trainedIds.includes(item.id))
  if (untrained) {
    return {
      title: `做迁移：${untrained.title}`,
      text: '模板已基本学完，下一步用专项训练把结构迁移到新课题。',
      action: '进入训练',
      url: `/pages/practice/index?id=${untrained.id}&mode=transfer`
    }
  }
  if (latestLessonReview.value?.weaknesses?.length) {
    return buildNextAction(latestLessonReview.value)
  }
  return {
    title: '进入模拟面试',
    text: '模板学习和训练已经有基础了，今天适合做一次10分钟或15分钟计时试讲。',
    action: '开始模拟',
    url: '/pages/mock-interview/index'
  }
})

function refreshHome() {
  practiceRecords.value = getPracticeRecords()
  recentRecords.value = practiceRecords.value.filter((item) => item.practiceType === 'lesson').slice(0, 2)
  recentTemplates.value = getRecentTemplateViews().slice(0, 3)
  favoriteIds.value = getFavoriteTemplates()
  learnedIds.value = getLearnedTemplates()
  learningProgress.value = getTemplateLearningProgress()
  trainingRecords.value = getTemplateTrainingRecords()
}

onShow(refreshHome)
</script>

<template>
  <view class="page">
    <view class="hero">
      <view class="cloud cloud-one"><view class="cloud-core" /></view>
      <view class="cloud cloud-two"><view class="cloud-core" /></view>
      <view class="mountain">
        <view class="mountain-left"><view class="snowcap" /></view>
        <view class="mountain-right"><view class="snowcap" /></view>
        <view class="meadow" />
      </view>
      <text class="hero-title">化学片段教学模板库</text>
      <text class="hero-subtitle">看模板，拆理由，练迁移。先理解为什么这样设计，再进入模拟面试。</text>
      <view class="hero-tags">
        <text class="tag">模板学习</text>
        <text class="tag-light">设计拆解</text>
      </view>
    </view>

    <view v-if="recommendedTemplate" class="section panel recommended-card" @click="openTemplate(recommendedTemplate.id)">
      <view class="row">
        <text class="card-title">推荐模板</text>
        <text class="tag-warm">{{ recommendedTemplate.stage }}</text>
      </view>
      <text class="recommend-title">{{ recommendedTemplate.title }}</text>
      <text class="card-text">{{ recommendedTemplate.lessonType }} · {{ recommendedTemplate.designType }}</text>
      <text class="topic-desc">{{ recommendedTemplate.coreTask }}</text>
    </view>

    <view class="section panel advice-card" @click="navigateTo(todayAdvice.url)">
      <view class="row">
        <text class="card-title">今日建议</text>
        <text class="tag">{{ todayAdvice.action }}</text>
      </view>
      <text class="advice-title">{{ todayAdvice.title }}</text>
      <text class="card-text">{{ todayAdvice.text }}</text>
    </view>

    <view class="section entry-grid">
      <view class="panel entry-card primary-entry" @click="navigateTo('/pages/topics/index')">
        <text class="entry-title">模板库</text>
        <text class="entry-text">8 个短版 Mock 模板</text>
      </view>
      <view class="panel entry-card" @click="navigateTo('/pages/practice/index')">
        <text class="entry-title">专项训练</text>
        <text class="entry-text">模仿与迁移练习</text>
      </view>
      <view class="panel entry-card" @click="navigateTo('/pages/mock-interview/index')">
        <text class="entry-title">模拟面试</text>
        <text class="entry-text">计时试讲 · 答辩训练</text>
      </view>
      <view class="panel entry-card" @click="navigateTo('/pages/learning/index')">
        <text class="entry-title">学习记录</text>
        <text class="entry-text">已学 {{ learnedCount }} · 收藏 {{ favoriteCount }}</text>
      </view>
    </view>

    <view class="section panel mock-entry">
      <view>
        <text class="card-title">模拟面试入口</text>
        <text class="card-text">完成模板学习和迁移训练后，再进入计时试讲、答辩和后置独立模拟。</text>
      </view>
      <view class="mini-actions">
        <button class="primary-button mini-button" @click="navigateTo('/pages/mock-interview/index')">进入模拟面试</button>
      </view>
    </view>

    <view class="row">
      <text class="section-title records-heading">最近学习</text>
      <text class="records-link" @click="navigateTo('/pages/learning/index')">全部</text>
    </view>
    <view v-if="recentTemplates.length === 0" class="section soft-panel empty">
      暂无模板浏览记录。先从推荐模板开始，轻轻拆一节课。
    </view>
    <view v-for="item in recentTemplates" :key="item.id" class="record-line" @click="openTemplate(item.id)">
      <text class="record-title">{{ item.title }}</text>
      <text class="record-meta">{{ item.stage }} · {{ item.lessonType }}</text>
    </view>

    <view v-if="recentRecords.length" class="section">
      <text class="section-title">最近试讲</text>
      <view v-for="record in recentRecords" :key="record.id" class="record-line" @click="navigateTo('/pages/records/index')">
        <text class="record-title">{{ record.topicTitle }}</text>
        <text class="record-meta">{{ record.plannedDuration }} 分钟</text>
      </view>
    </view>
  </view>
</template>

<style scoped>
.recommended-card {
  margin-top: -4rpx;
}

.recommend-title {
  display: block;
  margin-top: 26rpx;
  color: #17364a;
  font-size: 46rpx;
  font-weight: 800;
  line-height: 1.2;
}

.topic-desc {
  display: block;
  margin-top: 20rpx;
  color: #17364a;
  font-size: 28rpx;
  line-height: 1.55;
}

.advice-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fcff 56%, #e8f8ee 100%);
}

.advice-title {
  display: block;
  margin-top: 22rpx;
  color: #17364a;
  font-size: 34rpx;
  font-weight: 800;
  line-height: 1.3;
}

.entry-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18rpx;
}

.entry-card {
  min-height: 164rpx;
  padding: 28rpx;
}

.primary-entry {
  background: linear-gradient(135deg, #ffffff 0%, #f4fbff 50%, #e8f8ee 100%);
}

.entry-title {
  display: block;
  color: #17364a;
  font-size: 32rpx;
  font-weight: 800;
}

.entry-text {
  display: block;
  margin-top: 14rpx;
  color: #6e8796;
  font-size: 24rpx;
  line-height: 1.45;
}

.mock-entry {
  display: grid;
  gap: 22rpx;
}

.mini-actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16rpx;
}

.mini-button {
  min-height: 74rpx;
  font-size: 26rpx;
  line-height: 74rpx;
}

.records-heading {
  margin-bottom: 18rpx;
}

.records-link {
  color: #1685c7;
  font-size: 26rpx;
  font-weight: 700;
}

.record-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 88rpx;
  margin-bottom: 16rpx;
  padding: 0 28rpx;
  background: #ffffff;
  border: 1rpx solid #d7ecf5;
  border-radius: 24rpx;
}

.record-title {
  max-width: 390rpx;
  color: #17364a;
  font-size: 28rpx;
  font-weight: 700;
}

.record-meta {
  color: #6e8796;
  font-size: 24rpx;
}
</style>
