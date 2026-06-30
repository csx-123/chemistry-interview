<script setup>
import { computed, ref, watch } from 'vue'
import { onLoad, onUnload } from '@dcloudio/uni-app'
import materials from '../../data/teachingMaterials.json'
import {
  createEmptyTeachingDesign,
  createEmptyTeachingStep,
  getDesignTotalDuration,
  getTeachingDesignById,
  getTeachingDesignCompletion,
  saveTeachingDesignDraft
} from '../../services/teachingDesignService'
import { openTeachingDesignPreview } from '../../utils/navigation'

const design = ref(null)
const material = ref(null)
const loaded = ref(false)
const savingText = ref('未保存')
let saveTimer = null

const completion = computed(() => getTeachingDesignCompletion(design.value))
const totalDuration = computed(() => getDesignTotalDuration(design.value))
const durationExceeded = computed(() => totalDuration.value > Number(design.value?.estimatedDuration || 0))
const isGuided = computed(() => design.value?.mode === 'guided')

function readQueryText(value, fallback = '') {
  if (!value) return fallback
  try {
    return decodeURIComponent(value)
  } catch (error) {
    return value
  }
}

function loadDesign(query) {
  const designId = readQueryText(query.designId)
  if (designId) {
    const existing = getTeachingDesignById(designId)
    if (existing) {
      design.value = existing
      material.value = materials.find((item) => item.id === existing.materialId)
      return
    }
  }

  const materialId = readQueryText(query.materialId)
  const foundMaterial = materials.find((item) => item.id === materialId)
  if (!foundMaterial) return
  material.value = foundMaterial
  design.value = createEmptyTeachingDesign(foundMaterial, query.mode || 'independent')
  saveNow()
}

function scheduleSave() {
  if (!loaded.value || !design.value) return
  savingText.value = '保存中...'
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    saveNow()
  }, 600)
}

function saveNow() {
  if (!design.value) return
  saveTeachingDesignDraft(design.value)
  savingText.value = '已自动保存'
}

function addStep() {
  if (!design.value) return
  design.value.teachingSteps.push(createEmptyTeachingStep(design.value.teachingSteps.length + 1))
}

function removeStep(index) {
  if (!design.value || design.value.teachingSteps.length <= 1) {
    uni.showToast({ title: '至少保留一个教学环节', icon: 'none' })
    return
  }
  design.value.teachingSteps.splice(index, 1)
}

function moveStep(index, direction) {
  if (!design.value) return
  const nextIndex = index + direction
  if (nextIndex < 0 || nextIndex >= design.value.teachingSteps.length) return
  const steps = design.value.teachingSteps
  const current = steps[index]
  steps.splice(index, 1)
  steps.splice(nextIndex, 0, current)
}

function previewDesign() {
  if (!design.value) return
  saveNow()
  openTeachingDesignPreview(design.value.id)
}

function formatMode(mode) {
  return mode === 'guided' ? '结构引导训练' : '后置独立模拟'
}

watch(design, scheduleSave, { deep: true })

onLoad((query) => {
  loadDesign(query || {})
  loaded.value = true
  savingText.value = '已自动保存'
})

onUnload(() => {
  if (saveTimer) clearTimeout(saveTimer)
  saveNow()
})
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
        <text class="hero-title">后置独立模拟</text>
        <text class="hero-subtitle">{{ formatMode(design.mode) }} · 自动保存当前填写进度</text>
        <view class="hero-tags">
          <text class="tag">{{ completion }}% 完成</text>
          <text class="tag-light">{{ savingText }}</text>
        </view>
      </view>

      <view class="section panel progress-panel">
        <view class="row">
          <view>
            <text class="card-title">{{ design.title }}</text>
            <text class="card-text">{{ design.stage }} · {{ design.grade }} · {{ design.lessonType }}</text>
          </view>
          <view class="progress-number">
            <text class="mini-stat">{{ completion }}</text>
            <text class="mini-label">%</text>
          </view>
        </view>
        <view class="progress-track"><view class="progress-fill" :style="`width:${completion}%;`" /></view>
        <text :class="durationExceeded ? 'time-warning' : 'time-ok'">
          环节总时长 {{ totalDuration }} / {{ design.estimatedDuration }} 分钟
        </text>
      </view>

      <view v-if="isGuided && material" class="section soft-panel guide-panel">
        <text class="card-title">引导问题</text>
        <text v-for="question in material.guideQuestions" :key="question" class="guide-line">{{ question }}</text>
      </view>

      <text class="section-title">基本信息</text>
      <view class="section panel form-panel">
        <text class="field-label">教材位置</text>
        <input v-model="design.textbookPosition" class="field-input" />
        <text class="field-label">学情分析</text>
        <textarea v-model="design.studentAnalysis" class="field-textarea" auto-height />
        <text class="field-label">已有知识基础</text>
        <textarea v-model="design.priorKnowledge" class="field-textarea" auto-height />
      </view>

      <text class="section-title">教学目标</text>
      <view class="section panel form-panel">
        <text class="field-label">知识目标</text>
        <textarea v-model="design.teachingGoals.knowledge" class="field-textarea" auto-height />
        <text class="field-label">能力目标</text>
        <textarea v-model="design.teachingGoals.ability" class="field-textarea" auto-height />
        <text class="field-label">核心素养目标</text>
        <textarea v-model="design.teachingGoals.coreLiteracy" class="field-textarea" auto-height />
        <text class="field-label">过程与方法</text>
        <textarea v-model="design.teachingGoals.processMethod" class="field-textarea" auto-height />
      </view>

      <text class="section-title">重难点</text>
      <view class="section panel form-panel">
        <text class="field-label">教学重点</text>
        <textarea v-model="design.keyPoint.content" class="field-textarea" auto-height />
        <text class="field-label">重点依据</text>
        <textarea v-model="design.keyPoint.reason" class="field-textarea" auto-height />
        <text class="field-label">重点突破策略</text>
        <textarea v-model="design.keyPoint.strategy" class="field-textarea" auto-height />
        <text class="field-label">教学难点</text>
        <textarea v-model="design.difficultPoint.content" class="field-textarea" auto-height />
        <text class="field-label">难点依据</text>
        <textarea v-model="design.difficultPoint.reason" class="field-textarea" auto-height />
        <text class="field-label">难点突破策略</text>
        <textarea v-model="design.difficultPoint.strategy" class="field-textarea" auto-height />
      </view>

      <text class="section-title">方法与问题链</text>
      <view class="section panel form-panel">
        <text class="field-label">教学方法</text>
        <textarea v-model="design.teachingMethods" class="field-textarea" auto-height />
        <text class="field-label">问题链</text>
        <textarea v-model="design.questionChain" class="field-textarea" auto-height />
      </view>

      <view class="row">
        <text class="section-title">教学环节</text>
        <button class="ghost-button add-button" @click="addStep">添加环节</button>
      </view>

      <view v-for="(step, index) in design.teachingSteps" :key="step.id" class="section panel step-card">
        <view class="row">
          <text class="card-title">环节 {{ index + 1 }}</text>
          <view class="step-actions">
            <button class="tiny-button" @click="moveStep(index, -1)">上移</button>
            <button class="tiny-button" @click="moveStep(index, 1)">下移</button>
            <button class="tiny-button danger" @click="removeStep(index)">删除</button>
          </view>
        </view>
        <text class="field-label">环节名称</text>
        <input v-model="step.name" class="field-input" />
        <text class="field-label">时长（分钟）</text>
        <input v-model="step.duration" type="number" class="field-input" />
        <text class="field-label">教师活动</text>
        <textarea v-model="step.teacherActivity" class="field-textarea" auto-height />
        <text class="field-label">学生活动</text>
        <textarea v-model="step.studentActivity" class="field-textarea" auto-height />
        <text class="field-label">核心问题</text>
        <textarea v-model="step.coreQuestion" class="field-textarea" auto-height />
        <text class="field-label">预期回答</text>
        <textarea v-model="step.expectedAnswer" class="field-textarea" auto-height />
        <text class="field-label">追问</text>
        <textarea v-model="step.followUpQuestion" class="field-textarea" auto-height />
        <text class="field-label">设计意图</text>
        <textarea v-model="step.designPurpose" class="field-textarea" auto-height />
        <text class="field-label">评价方式</text>
        <textarea v-model="step.evaluationMethod" class="field-textarea" auto-height />
      </view>

      <text class="section-title">板书与总结</text>
      <view class="section panel form-panel">
        <text class="field-label">板书设计</text>
        <textarea v-model="design.blackboardDesign" class="field-textarea large" auto-height />
        <text class="field-label">课堂小结</text>
        <textarea v-model="design.summary" class="field-textarea" auto-height />
      </view>

      <button class="primary-button preview-button" @click="previewDesign">保存并预览</button>
    </view>

    <view v-else class="section panel">
      <text class="card-title">未找到设计</text>
      <text class="card-text">请返回教学材料页重新开始。</text>
    </view>
  </view>
</template>

<style scoped>
.progress-panel {
  margin-top: -10rpx;
}

.progress-number {
  min-width: 100rpx;
  text-align: center;
}

.progress-track {
  height: 16rpx;
  margin-top: 24rpx;
  overflow: hidden;
  background: #e8f8ee;
  border-radius: 999rpx;
}

.progress-fill {
  height: 100%;
  background: #35aeeb;
  border-radius: 999rpx;
}

.time-warning,
.time-ok {
  display: inline-flex;
  margin-top: 20rpx;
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

.guide-line {
  display: block;
  margin-top: 14rpx;
  color: #17364a;
  font-size: 26rpx;
  line-height: 1.55;
}

.form-panel {
  padding-bottom: 20rpx;
}

.field-label {
  display: block;
  margin: 22rpx 0 10rpx;
  color: #17364a;
  font-size: 26rpx;
  font-weight: 800;
}

.field-input,
.field-textarea {
  width: 100%;
  min-height: 78rpx;
  padding: 18rpx 22rpx;
  color: #17364a;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 22rpx;
  font-size: 28rpx;
  line-height: 1.55;
}

.field-textarea {
  min-height: 132rpx;
}

.field-textarea.large {
  min-height: 190rpx;
}

.add-button {
  width: 168rpx;
  min-height: 68rpx;
  font-size: 24rpx;
  line-height: 68rpx;
}

.step-card {
  margin-bottom: 22rpx;
}

.step-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10rpx;
  max-width: 330rpx;
}

.tiny-button {
  min-width: 82rpx;
  min-height: 52rpx;
  padding: 0 14rpx;
  color: #1685c7;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 999rpx;
  font-size: 22rpx;
  line-height: 52rpx;
}

.tiny-button.danger {
  color: #8a6a0a;
  background: #fff4cf;
}

.preview-button {
  margin-top: 12rpx;
}
</style>
