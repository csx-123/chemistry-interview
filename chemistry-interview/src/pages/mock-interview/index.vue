<script setup>
import templateTopics from '../../data/templateTopics'
import { navigateTo, openTimer } from '../../utils/navigation'

const recommended = templateTopics[0]
const rhythmCards = [
  '开场30秒：点明课题、情境和本节核心任务。',
  '中段6-10分钟：围绕核心问题推进观察、证据分析和追问。',
  '收束1-2分钟：用板书回扣目标，说清现象、证据和结论。',
  '答辩准备：优先解释重难点依据、活动理由和学生答不出时的追问。'
]

function startLesson(duration) {
  openTimer({
    type: 'lesson',
    duration,
    topicId: recommended.id,
    topicTitle: recommended.title,
    stage: recommended.stage,
    regionMode: '模拟面试'
  })
}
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
      <text class="hero-title">模拟面试</text>
      <text class="hero-subtitle">先完成模板学习、设计拆解和迁移训练，再做计时试讲与后置独立模拟。</text>
    </view>

    <view class="section panel">
      <text class="card-title">计时试讲</text>
      <text class="card-text">默认使用推荐模板“{{ recommended.title }}”，也可以从模板详情页进入对应课题试讲。</text>
      <view class="mini-actions">
        <button class="ghost-button mini-button" @click="startLesson(10)">10 分钟</button>
        <button class="primary-button mini-button" @click="startLesson(15)">15 分钟</button>
      </view>
    </view>

    <view class="section panel">
      <text class="card-title">试讲节奏提醒</text>
      <text v-for="item in rhythmCards" :key="item" class="list-line">· {{ item }}</text>
    </view>

    <view class="section panel">
      <text class="card-title">答辩问题</text>
      <text v-for="question in recommended.interviewQuestions" :key="question" class="list-line">· {{ question }}</text>
    </view>

    <view class="section panel">
      <text class="card-title">完成模板学习后的独立模拟</text>
      <text class="card-text">这里保留教学设计页面作为后置训练，不作为首页主入口，也不提供主路径生成能力。</text>
      <button class="secondary-button step-button" @click="navigateTo('/pages/teaching-materials/index')">进入后置独立模拟</button>
    </view>
  </view>
</template>

<style scoped>
.mini-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
  margin-top: 24rpx;
}

.mini-button {
  min-height: 74rpx;
  font-size: 26rpx;
  line-height: 74rpx;
}

.step-button {
  margin-top: 26rpx;
}
</style>
