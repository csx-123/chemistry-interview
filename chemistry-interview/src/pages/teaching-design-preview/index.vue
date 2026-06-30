<script setup>
import { computed, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import materials from '../../data/teachingMaterials.json'
import {
  completeTeachingDesign,
  copyTeachingDesign,
  getDesignTotalDuration,
  getTeachingDesignById,
  getTeachingDesignCompletion,
  isTeachingDesignReady
} from '../../services/teachingDesignService'
import { generateMockTeachingDesignReview } from '../../services/mockTeachingDesignAiService'
import { openTeachingDesignAiReview, openTeachingDesignEditor, openTimer } from '../../utils/navigation'

const designId = ref('')
const design = ref(null)
const material = ref(null)

const completion = computed(() => getTeachingDesignCompletion(design.value))
const totalDuration = computed(() => getDesignTotalDuration(design.value))

function refresh() {
  design.value = getTeachingDesignById(designId.value)
  material.value = materials.find((item) => item.id === design.value?.materialId)
}

function editDesign() {
  if (!design.value) return
  openTeachingDesignEditor({ designId: design.value.id })
}

function completeDesign() {
  if (!design.value) return
  design.value = completeTeachingDesign(design.value)
  uni.showToast({ title: '教学设计已保存完成', icon: 'none' })
}

function duplicateDesign() {
  const copied = copyTeachingDesign(design.value)
  if (!copied) return
  uni.showToast({ title: '已复制为新草稿', icon: 'none' })
  openTeachingDesignEditor({ designId: copied.id })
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

function generateReview() {
  if (!design.value) return
  if (!isTeachingDesignReady(design.value)) {
    uni.showModal({
      title: '先补完整设计',
      content: '当前完成度不足，建议至少补齐目标、重难点、教学环节、问题链、板书和总结后再查看 AI 结构点评。',
      showCancel: false,
      confirmText: '继续完善'
    })
    return
  }
  if (design.value.status !== 'completed') {
    design.value = completeTeachingDesign(design.value)
  }
  generateMockTeachingDesignReview(design.value, material.value)
  openTeachingDesignAiReview(design.value.id)
}

onLoad((query) => {
  designId.value = query.id || ''
  refresh()
})

onShow(refresh)
</script>

<template>
  <view class="page">
    <view v-if="design">
      <view class="hero compact">
        <view class="cloud cloud-one"><view class="cloud-core" /></view>
        <view class="mountain">
          <view class="mountain-left"><view class="snowcap" /></view>
          <view class="mountain-right"><view class="snowcap" /></view>
          <view class="meadow" />
        </view>
        <text class="hero-title">教学设计预览</text>
        <text class="hero-subtitle">把结构先看清，再决定是继续打磨还是进入试讲。</text>
        <view class="hero-tags">
          <text class="tag">{{ completion }}% 完成</text>
          <text :class="design.status === 'completed' ? 'tag' : 'tag-warm'">
            {{ design.status === 'completed' ? '已完成' : '草稿' }}
          </text>
        </view>
      </view>

      <view class="section panel">
        <view class="row">
          <text class="detail-title">{{ design.title }}</text>
          <text class="tag">{{ design.estimatedDuration }} 分钟</text>
        </view>
        <text class="card-text">{{ design.stage }} · {{ design.grade }} · {{ design.lessonType }}</text>
        <text class="card-text">{{ design.textbookPosition }}</text>
      </view>

      <view class="section action-grid">
        <button class="ghost-button" @click="editDesign">继续编辑</button>
        <button class="secondary-button" @click="completeDesign">保存完成</button>
      </view>

      <view class="section action-grid">
        <button class="primary-button" @click="generateReview">AI 结构点评</button>
        <button class="secondary-button" @click="startPracticeTimer">进入试讲计时</button>
      </view>

      <button class="ghost-button copy-button" @click="duplicateDesign">复制为新设计</button>

      <text class="section-title">学情与目标</text>
      <view class="section panel">
        <text class="block-title">学情分析</text>
        <text class="block-text">{{ design.studentAnalysis || '未填写' }}</text>
        <text class="block-title">已有知识基础</text>
        <text class="block-text">{{ design.priorKnowledge || '未填写' }}</text>
        <text class="block-title">教学目标</text>
        <text class="block-text">知识：{{ design.teachingGoals.knowledge || '未填写' }}</text>
        <text class="block-text">能力：{{ design.teachingGoals.ability || '未填写' }}</text>
        <text class="block-text">核心素养：{{ design.teachingGoals.coreLiteracy || '未填写' }}</text>
        <text class="block-text">过程方法：{{ design.teachingGoals.processMethod || '未填写' }}</text>
      </view>

      <text class="section-title">重难点</text>
      <view class="section panel">
        <text class="block-title">重点</text>
        <text class="block-text">{{ design.keyPoint.content || '未填写' }}</text>
        <text class="block-text">依据：{{ design.keyPoint.reason || '未填写' }}</text>
        <text class="block-text">策略：{{ design.keyPoint.strategy || '未填写' }}</text>
        <text class="block-title">难点</text>
        <text class="block-text">{{ design.difficultPoint.content || '未填写' }}</text>
        <text class="block-text">依据：{{ design.difficultPoint.reason || '未填写' }}</text>
        <text class="block-text">策略：{{ design.difficultPoint.strategy || '未填写' }}</text>
      </view>

      <text class="section-title">教学环节</text>
      <view class="section panel duration-card">
        <text :class="totalDuration > design.estimatedDuration ? 'time-warning' : 'time-ok'">
          总时长 {{ totalDuration }} / {{ design.estimatedDuration }} 分钟
        </text>
      </view>
      <view v-for="(step, index) in design.teachingSteps" :key="step.id" class="section panel">
        <view class="row">
          <text class="card-title">{{ index + 1 }}. {{ step.name || '未命名环节' }}</text>
          <text class="tag-light">{{ step.duration || 0 }} 分钟</text>
        </view>
        <text class="block-title">教师活动</text>
        <text class="block-text">{{ step.teacherActivity || '未填写' }}</text>
        <text class="block-title">学生活动</text>
        <text class="block-text">{{ step.studentActivity || '未填写' }}</text>
        <text class="block-title">核心问题</text>
        <text class="block-text">{{ step.coreQuestion || '未填写' }}</text>
        <text class="block-title">预期回答与追问</text>
        <text class="block-text">{{ step.expectedAnswer || '未填写' }}</text>
        <text class="block-text">{{ step.followUpQuestion || '未填写追问' }}</text>
        <text class="block-title">设计意图与评价</text>
        <text class="block-text">{{ step.designPurpose || '未填写' }}</text>
        <text class="block-text">{{ step.evaluationMethod || '未填写' }}</text>
      </view>

      <text class="section-title">问题链、板书与总结</text>
      <view class="section panel">
        <text class="block-title">教学方法</text>
        <text class="block-text">{{ design.teachingMethods || '未填写' }}</text>
        <text class="block-title">问题链</text>
        <text class="block-text">{{ design.questionChain || '未填写' }}</text>
        <text class="block-title">板书设计</text>
        <text class="block-text preserve">{{ design.blackboardDesign || '未填写' }}</text>
        <text class="block-title">课堂小结</text>
        <text class="block-text">{{ design.summary || '未填写' }}</text>
      </view>
    </view>

    <view v-else class="section panel">
      <text class="card-title">未找到教学设计</text>
      <text class="card-text">请返回教学材料页重新选择。</text>
    </view>
  </view>
</template>

<style scoped>
.detail-title {
  max-width: 440rpx;
  color: #17364a;
  font-size: 42rpx;
  font-weight: 800;
  line-height: 1.25;
}

.copy-button {
  margin-bottom: 28rpx;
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

.duration-card {
  padding-top: 24rpx;
  padding-bottom: 24rpx;
}

.time-warning,
.time-ok {
  display: inline-flex;
  padding: 10rpx 18rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 700;
}

.time-warning {
  color: #8a6a0a;
  background: #fff4cf;
}

.time-ok {
  color: #1685c7;
  background: #e8f8ee;
}
</style>
