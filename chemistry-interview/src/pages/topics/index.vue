<script setup>
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import templateTopics from '../../data/templateTopics'
import {
  getFavoriteTemplates,
  getLearnedTemplates
} from '../../services/templateLearningService'
import { openTemplate } from '../../utils/navigation'

const stageOptions = ['全部', '初中', '高中']
const lessonTypeOptions = ['全部', '实验探究课', '规律建构课', '概念形成课']
const designTypeOptions = ['全部', '性质探究型', '证据推理型', '宏微结合型', '模型建构型']
const statusOptions = ['全部', '已学习', '未学习']
const favoriteOptions = ['全部', '已收藏', '未收藏']

const stage = ref('全部')
const lessonType = ref('全部')
const designType = ref('全部')
const learnedStatus = ref('全部')
const favoriteStatus = ref('全部')
const keyword = ref('')
const favoriteIds = ref([])
const learnedIds = ref([])

const filteredTemplates = computed(() => {
  const key = keyword.value.trim()
  return templateTopics.filter((topic) => {
    const isLearned = learnedIds.value.includes(topic.id)
    const isFavorite = favoriteIds.value.includes(topic.id)
    const matchStage = stage.value === '全部' || topic.stage === stage.value
    const matchLessonType = lessonType.value === '全部' || topic.lessonType === lessonType.value
    const matchDesignType = designType.value === '全部' || topic.designType === designType.value
    const matchKeyword = !key || topic.title.includes(key)
    const matchLearned = learnedStatus.value === '全部' || (learnedStatus.value === '已学习' ? isLearned : !isLearned)
    const matchFavorite = favoriteStatus.value === '全部' || (favoriteStatus.value === '已收藏' ? isFavorite : !isFavorite)
    return matchStage && matchLessonType && matchDesignType && matchKeyword && matchLearned && matchFavorite
  })
})

function changeStage(event) {
  stage.value = stageOptions[event.detail.value]
}

function changeLessonType(event) {
  lessonType.value = lessonTypeOptions[event.detail.value]
}

function changeDesignType(event) {
  designType.value = designTypeOptions[event.detail.value]
}

function changeLearnedStatus(event) {
  learnedStatus.value = statusOptions[event.detail.value]
}

function changeFavoriteStatus(event) {
  favoriteStatus.value = favoriteOptions[event.detail.value]
}

function refreshState() {
  favoriteIds.value = getFavoriteTemplates()
  learnedIds.value = getLearnedTemplates()
}

onShow(refreshState)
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
      <text class="hero-title">教学设计模板库</text>
      <text class="hero-subtitle">先筛课题，再拆结构。这里不是空白表单，而是学习模板。</text>
    </view>

    <view class="section panel">
      <input v-model="keyword" class="search-input" placeholder="搜索课题名称，如 氧气 / 离子反应" />
      <view class="filter-grid">
        <picker :range="stageOptions" @change="changeStage">
          <view class="filter-control">学段：{{ stage }}</view>
        </picker>
        <picker :range="lessonTypeOptions" @change="changeLessonType">
          <view class="filter-control">课型：{{ lessonType }}</view>
        </picker>
        <picker :range="designTypeOptions" @change="changeDesignType">
          <view class="filter-control">设计：{{ designType }}</view>
        </picker>
        <picker :range="statusOptions" @change="changeLearnedStatus">
          <view class="filter-control">学习：{{ learnedStatus }}</view>
        </picker>
        <picker :range="favoriteOptions" @change="changeFavoriteStatus">
          <view class="filter-control">收藏：{{ favoriteStatus }}</view>
        </picker>
      </view>
      <text class="count-text">当前共 {{ filteredTemplates.length }} 个模板</text>
    </view>

    <view
      v-for="topic in filteredTemplates"
      :key="topic.id"
      class="section panel topic-item"
      @click="openTemplate(topic.id)"
    >
      <view class="row">
        <text class="card-title topic-title">{{ topic.title }}</text>
        <text :class="learnedIds.includes(topic.id) ? 'tag' : 'tag-light'">
          {{ learnedIds.includes(topic.id) ? '已学习' : '未学习' }}
        </text>
      </view>
      <text class="card-text">{{ topic.stage }} · {{ topic.grade }} · {{ topic.lessonType }} · {{ topic.designType }}</text>
      <text class="core-task">{{ topic.coreTask }}</text>
      <view class="tag-row topic-tags">
        <text class="tag-light">{{ topic.suggestedDuration }} 分钟</text>
        <text :class="favoriteIds.includes(topic.id) ? 'tag-warm' : 'tag-light'">
          {{ favoriteIds.includes(topic.id) ? '已收藏' : '可收藏' }}
        </text>
      </view>
    </view>

    <view v-if="filteredTemplates.length === 0" class="section panel empty">
      当前筛选没有模板。换一个条件试试。
    </view>
  </view>
</template>

<style scoped>
.search-input {
  width: 100%;
  min-height: 82rpx;
  margin-bottom: 18rpx;
  padding: 0 24rpx;
  color: #17364a;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 24rpx;
  font-size: 27rpx;
}

.filter-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14rpx;
}

.filter-control {
  min-height: 72rpx;
  padding: 0 18rpx;
  color: #1685c7;
  background: #e8f8ee;
  border: 1rpx solid #d7ecf5;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 700;
  line-height: 72rpx;
  text-align: center;
}

.count-text {
  display: block;
  margin-top: 18rpx;
  color: #6e8796;
  font-size: 26rpx;
  text-align: center;
}

.topic-item {
  margin-bottom: 20rpx;
}

.topic-title {
  max-width: 430rpx;
}

.core-task {
  display: block;
  margin-top: 20rpx;
  color: #17364a;
  font-size: 28rpx;
  line-height: 1.55;
}

.topic-tags {
  margin-top: 22rpx;
}
</style>
