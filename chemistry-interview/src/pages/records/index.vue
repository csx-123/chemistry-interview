<script setup>
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getPracticeRecords } from '../../services/recordService'
import { navigateTo } from '../../utils/navigation'

const records = ref([])

function typeText(type) {
  const labels = {
    prepare: '备课',
    lesson: '试讲',
    defense: '答辩'
  }
  return labels[type] || '训练'
}

function formatTime(timestamp) {
  const date = new Date(timestamp)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  return `${month}-${day} ${hour}:${minute}`
}

function weaknessText(record) {
  const weaknesses = record?.weaknesses || []
  return weaknesses.length ? weaknesses.map((item) => item.label).join('、') : ''
}

onShow(() => {
  records.value = getPracticeRecords()
})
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
      <text class="hero-title">训练记录</text>
      <text class="hero-subtitle">每一次保存，都是下一次更稳的起点。</text>
    </view>

    <view v-if="records.length === 0" class="section panel empty">
      暂无训练记录。先从题库抽一道题，完成一次备课或试讲吧。
    </view>

    <view v-for="record in records" :key="record.id" class="section panel record-card">
      <view class="row">
        <text class="card-title record-title">{{ record.topicTitle }}</text>
        <text class="time-text">{{ formatTime(record.createdAt) }}</text>
      </view>
      <view class="tag-row record-tags">
        <text class="tag">{{ record.regionMode }}</text>
        <text class="tag-light">{{ record.stage }}</text>
        <text class="tag-warm">{{ typeText(record.practiceType) }}</text>
        <text class="tag-light">{{ record.plannedDuration }} 分钟</text>
      </view>
      <view class="record-footer">
        <text class="card-text">实际用时约 {{ record.actualDuration }} 分钟</text>
        <text :class="record.completed ? 'complete' : 'saved'">{{ record.completed ? '已完成' : '已保存' }}</text>
      </view>
      <view v-if="record.reviewItems?.length" class="review-block">
        <text class="review-title">复盘</text>
        <text class="card-text">
          {{ weaknessText(record) ? `下次先补：${weaknessText(record)}` : '整体比较稳，继续打磨表达节奏。' }}
        </text>
        <text v-if="record.review?.note" class="review-note">“{{ record.review.note }}”</text>
        <button
          v-if="record.nextAction?.url"
          class="secondary-button review-action"
          @click="navigateTo(record.nextAction.url)"
        >
          {{ record.nextAction.action || '继续训练' }}
        </button>
      </view>
    </view>
  </view>
</template>

<style scoped>
.record-card {
  margin-bottom: 22rpx;
}

.record-title {
  max-width: 420rpx;
}

.time-text {
  flex-shrink: 0;
  color: #6e8796;
  font-size: 24rpx;
}

.record-tags {
  margin-top: 24rpx;
}

.record-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20rpx;
}

.review-block {
  margin-top: 22rpx;
  padding: 22rpx;
  background: #f8fcff;
  border: 1rpx solid #d7ecf5;
  border-radius: 22rpx;
}

.review-title {
  display: block;
  color: #17364a;
  font-size: 28rpx;
  font-weight: 800;
}

.review-note {
  display: block;
  margin-top: 14rpx;
  color: #17364a;
  font-size: 25rpx;
  line-height: 1.55;
}

.review-action {
  min-height: 68rpx;
  margin-top: 18rpx;
  font-size: 25rpx;
  line-height: 68rpx;
}

.complete,
.saved {
  font-size: 26rpx;
  font-weight: 800;
}

.complete {
  color: #35aeeb;
}

.saved {
  color: #73cfa4;
}
</style>
