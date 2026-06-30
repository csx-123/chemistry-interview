<script setup>
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import materials from '../../data/teachingMaterials.json'
import {
  copyTeachingDesign,
  getCompletedTeachingDesigns,
  getTeachingDesignDrafts
} from '../../services/teachingDesignService'
import { navigateTo, openTeachingDesignEditor, openTeachingMaterial } from '../../utils/navigation'

const stageOptions = ['全部', '初中', '高中']
const typeOptions = ['全部', '实验探究课', '规律建构课', '概念形成课', '变量探究课']
const stage = ref('全部')
const lessonType = ref('全部')
const drafts = ref([])
const completedDesigns = ref([])

const filteredMaterials = computed(() => {
  return materials.filter((item) => {
    const matchStage = stage.value === '全部' || item.stage === stage.value
    const matchType = lessonType.value === '全部' || item.lessonType === lessonType.value
    return matchStage && matchType
  })
})

const recentDesigns = computed(() => {
  return [...drafts.value, ...completedDesigns.value]
    .sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0))
    .slice(0, 3)
})

function changeStage(event) {
  stage.value = stageOptions[event.detail.value]
}

function changeType(event) {
  lessonType.value = typeOptions[event.detail.value]
}

function refresh() {
  drafts.value = getTeachingDesignDrafts()
  completedDesigns.value = getCompletedTeachingDesigns()
}

function continueDesign(design) {
  openTeachingDesignEditor({ designId: design.id })
}

function copyDesign(design) {
  const copied = copyTeachingDesign(design)
  if (!copied) return
  uni.showToast({ title: '已复制为新草稿', icon: 'none' })
  openTeachingDesignEditor({ designId: copied.id })
}

function formatStatus(design) {
  return design.status === 'completed' ? '已完成' : '草稿'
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
      <text class="hero-title">教学设计训练</text>
      <text class="hero-subtitle">拿到材料后，先自己搭结构，再让 AI 帮你查漏补缺。</text>
    </view>

    <view class="section panel">
      <view class="filter-row">
        <picker :range="stageOptions" @change="changeStage">
          <view class="filter-control">学段：{{ stage }}</view>
        </picker>
        <picker :range="typeOptions" @change="changeType">
          <view class="filter-control">课型：{{ lessonType }}</view>
        </picker>
      </view>
      <text class="count-text">当前共 {{ filteredMaterials.length }} 份材料</text>
    </view>

    <view v-if="recentDesigns.length" class="section">
      <view class="row">
        <text class="section-title compact-title">最近设计</text>
        <text class="records-link" @click="navigateTo('/pages/records/index')">训练记录</text>
      </view>
      <view v-for="design in recentDesigns" :key="design.id" class="panel design-card">
        <view class="row">
          <text class="card-title design-title">{{ design.title }}</text>
          <text :class="design.status === 'completed' ? 'tag' : 'tag-warm'">{{ formatStatus(design) }}</text>
        </view>
        <text class="card-text">{{ design.stage }} · {{ design.grade }} · {{ design.lessonType }}</text>
        <view class="mini-actions">
          <button class="ghost-button mini-button" @click="continueDesign(design)">继续编辑</button>
          <button class="secondary-button mini-button" @click="copyDesign(design)">复制设计</button>
        </view>
      </view>
    </view>

    <text class="section-title">教学材料</text>
    <view
      v-for="material in filteredMaterials"
      :key="material.id"
      class="section panel material-card"
      @click="openTeachingMaterial(material.id)"
    >
      <view class="row">
        <text class="card-title material-title">{{ material.title }}</text>
        <text class="tag">{{ material.estimatedDuration }} 分钟</text>
      </view>
      <text class="card-text">{{ material.stage }} · {{ material.grade }} · {{ material.lessonType }}</text>
      <text class="material-content">{{ material.content }}</text>
      <view class="tag-row material-tags">
        <text v-for="tag in material.tags" :key="tag" class="tag-light">{{ tag }}</text>
      </view>
    </view>
  </view>
</template>

<style scoped>
.filter-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
  margin-bottom: 18rpx;
}

.filter-control {
  min-height: 76rpx;
  padding: 0 22rpx;
  color: #1685c7;
  background: #e8f8ee;
  border: 1rpx solid #d7ecf5;
  border-radius: 999rpx;
  font-size: 26rpx;
  font-weight: 700;
  line-height: 76rpx;
  text-align: center;
}

.count-text,
.records-link {
  display: block;
  color: #6e8796;
  font-size: 26rpx;
}

.records-link {
  color: #1685c7;
  font-weight: 700;
}

.compact-title {
  margin-top: 0;
}

.design-card,
.material-card {
  margin-bottom: 20rpx;
}

.design-title,
.material-title {
  max-width: 430rpx;
}

.material-content {
  display: block;
  margin-top: 20rpx;
  color: #17364a;
  font-size: 28rpx;
  line-height: 1.58;
}

.material-tags,
.mini-actions {
  margin-top: 22rpx;
}

.mini-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
}

.mini-button {
  min-height: 72rpx;
  font-size: 26rpx;
  line-height: 72rpx;
}
</style>
