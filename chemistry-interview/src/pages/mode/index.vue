<script setup>
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { REGION_MODES } from '../../config/regionModes'
import { getRegionMode, setRegionMode } from '../../services/settingsService'

const currentRegion = ref('厦门')

function chooseMode(region) {
  setRegionMode(region)
  currentRegion.value = region
  uni.showToast({
    title: `已切换为${region}模式`,
    icon: 'none'
  })
}

onShow(() => {
  currentRegion.value = getRegionMode()
})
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
      <text class="hero-title">地区模式</text>
      <text class="hero-subtitle">把地区差异放进配置里，训练时只关心当下这一轮。</text>
    </view>

    <view
      v-for="mode in REGION_MODES"
      :key="mode.region"
      class="section panel mode-panel"
      :class="{ active: currentRegion === mode.region }"
    >
      <view class="row">
        <view>
          <text class="card-title">{{ mode.label }}</text>
          <text class="card-text">备课 {{ mode.prepareDurations.join('/') }} 分钟 · 试讲 {{ mode.lessonDurations.join('/') }} 分钟 · 答辩 {{ mode.defenseDurations.join('/') }} 分钟</text>
        </view>
        <text v-if="currentRegion === mode.region" class="tag">当前</text>
      </view>
      <text class="focus">侧重点：{{ mode.focus }}</text>
      <view class="notes">
        <text v-for="note in mode.notes" :key="note" class="note-line">{{ note }}</text>
      </view>
      <button class="primary-button" @click="chooseMode(mode.region)">选择{{ mode.region }}模式</button>
    </view>
  </view>
</template>

<style scoped>
.mode-panel.active {
  border-color: #35aeeb;
}

.focus {
  display: block;
  margin-top: 24rpx;
  color: #1685c7;
  font-size: 28rpx;
  font-weight: 700;
}

.notes {
  margin: 22rpx 0;
}

.note-line {
  display: block;
  margin-top: 10rpx;
  color: #6e8796;
  font-size: 26rpx;
  line-height: 1.5;
}
</style>
