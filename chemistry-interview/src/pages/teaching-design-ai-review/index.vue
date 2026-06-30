<script setup>
import { ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import materials from '../../data/teachingMaterials.json'
import { getTeachingDesignById } from '../../services/teachingDesignService'
import {
  generateMockTeachingDesignReview,
  getTeachingDesignAiReview
} from '../../services/mockTeachingDesignAiService'
import { openTeachingDesignEditor, openTimer } from '../../utils/navigation'

const designId = ref('')
const design = ref(null)
const material = ref(null)
const review = ref(null)

function refresh() {
  design.value = getTeachingDesignById(designId.value)
  material.value = materials.find((item) => item.id === design.value?.materialId)
  review.value = getTeachingDesignAiReview(designId.value)
  if (!review.value && design.value) {
    review.value = generateMockTeachingDesignReview(design.value, material.value)
  }
}

function editDesign() {
  if (!design.value) return
  openTeachingDesignEditor({ designId: design.value.id })
}

function startPracticeTimer() {
  if (!design.value) return
  openTimer({
    type: 'lesson',
    duration: design.value.estimatedDuration || 10,
    topicId: design.value.id || design.value.materialId,
    topicTitle: design.value.title,
    stage: design.value.stage,
    regionMode: '教学设计'
  })
}

onLoad((query) => {
  designId.value = query.id || ''
  refresh()
})

onShow(refresh)
</script>

<template>
  <view class="page">
    <view v-if="design && review">
      <view class="hero compact">
        <view class="cloud cloud-one"><view class="cloud-core" /></view>
        <view class="mountain">
          <view class="mountain-left"><view class="snowcap" /></view>
          <view class="mountain-right"><view class="snowcap" /></view>
          <view class="meadow" />
        </view>
        <text class="hero-title">AI 结构点评结果</text>
        <text class="hero-subtitle">这是本地 Mock 辅助点评，只用于结构检查、迁移建议和面试追问。</text>
        <view class="hero-tags">
          <text class="tag">辅助工具</text>
          <text class="tag-light">不生成完整教案</text>
        </view>
      </view>

      <view class="section panel score-card">
        <text class="score-number">{{ review.totalScore }}</text>
        <text class="score-label">综合评分</text>
        <text class="card-text">{{ design.title }} · {{ design.stage }} · {{ design.estimatedDuration }} 分钟</text>
      </view>

      <view class="section action-grid">
        <button class="ghost-button" @click="editDesign">按建议修改</button>
        <button class="primary-button" @click="startPracticeTimer">进入试讲计时</button>
      </view>

      <text class="section-title">维度评分</text>
      <view class="section panel">
        <view v-for="item in review.dimensionScores" :key="item.name" class="dimension-row">
          <view class="row">
            <text class="dimension-name">{{ item.name }}</text>
            <text class="dimension-score">{{ item.score }}</text>
          </view>
          <view class="score-track"><view class="score-fill" :style="`width:${item.score}%;`" /></view>
          <text class="card-text">{{ item.comment }}</text>
        </view>
      </view>

      <text class="section-title">优点</text>
      <view class="section panel">
        <text v-for="item in review.strengths" :key="item" class="list-line">{{ item }}</text>
      </view>

      <text class="section-title">主要问题</text>
      <view class="section panel">
        <text v-for="item in review.problems" :key="item" class="list-line">{{ item }}</text>
      </view>

      <text class="section-title">缺失要素</text>
      <view class="section panel">
        <view class="tag-row">
          <text v-for="item in review.missingElements" :key="item" class="tag-warm">{{ item }}</text>
        </view>
      </view>

      <text class="section-title">改进建议</text>
      <view class="section panel">
        <text v-for="item in review.improvementSuggestions" :key="item" class="list-line">{{ item }}</text>
      </view>

      <text class="section-title">优化方向建议</text>
      <view class="section panel">
        <text class="block-title">教学目标</text>
        <text v-for="goal in review.optimizedDesign.teachingGoals" :key="goal" class="list-line">{{ goal }}</text>
        <text class="block-title">环节建议</text>
        <text v-for="step in review.optimizedDesign.teachingSteps" :key="step" class="list-line">{{ step }}</text>
        <text class="block-title">板书建议</text>
        <text class="block-text preserve">{{ review.optimizedDesign.blackboardDesign }}</text>
        <text class="block-title">时间建议</text>
        <text class="block-text">{{ review.optimizedDesign.durationAdvice }}</text>
      </view>

      <text class="section-title">面试追问</text>
      <view v-for="item in review.interviewQuestions" :key="item.question" class="section panel">
        <text class="block-title">{{ item.question }}</text>
        <text class="block-text">{{ item.answer }}</text>
      </view>
    </view>

    <view v-else class="section panel">
      <text class="card-title">未找到点评结果</text>
      <text class="card-text">请先完成后置独立模拟，再从预览页查看 AI 结构点评。</text>
    </view>
  </view>
</template>

<style scoped>
.score-card {
  text-align: center;
}

.score-number {
  display: block;
  color: #35aeeb;
  font-size: 104rpx;
  font-weight: 800;
  line-height: 1;
}

.score-label {
  display: block;
  margin-top: 12rpx;
  color: #17364a;
  font-size: 30rpx;
  font-weight: 800;
}

.dimension-row {
  margin-top: 26rpx;
}

.dimension-row:first-child {
  margin-top: 0;
}

.dimension-name {
  color: #17364a;
  font-size: 28rpx;
  font-weight: 800;
}

.dimension-score {
  color: #35aeeb;
  font-size: 34rpx;
  font-weight: 800;
}

.score-track {
  height: 14rpx;
  margin-top: 12rpx;
  overflow: hidden;
  background: #e8f8ee;
  border-radius: 999rpx;
}

.score-fill {
  height: 100%;
  background: #35aeeb;
  border-radius: 999rpx;
}

.block-title {
  display: block;
  margin: 22rpx 0 8rpx;
  color: #1685c7;
  font-size: 26rpx;
  font-weight: 800;
}

.block-text {
  display: block;
  color: #17364a;
  font-size: 28rpx;
  line-height: 1.6;
}

.preserve {
  white-space: pre-wrap;
}
</style>
