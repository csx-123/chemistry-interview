<script setup>
import { computed, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import materials from '../../data/teachingMaterials.json'
import {
  createEmptyTeachingDesign,
  getLatestDraftByMaterial,
  saveTeachingDesignDraft
} from '../../services/teachingDesignService'
import { openTeachingDesignEditor } from '../../utils/navigation'

const materialId = ref('')
const latestDraft = ref(null)

const material = computed(() => materials.find((item) => item.id === materialId.value))

function startDesign(mode) {
  if (!material.value) return
  const draft = saveTeachingDesignDraft(createEmptyTeachingDesign(material.value, mode))
  openTeachingDesignEditor({ designId: draft.id })
}

function continueDraft() {
  if (!latestDraft.value) return
  openTeachingDesignEditor({ designId: latestDraft.value.id })
}

function refreshDraft() {
  latestDraft.value = materialId.value ? getLatestDraftByMaterial(materialId.value) : null
}

onLoad((query) => {
  materialId.value = query.id || ''
  refreshDraft()
})

onShow(refreshDraft)
</script>

<template>
  <view class="page">
    <view v-if="material">
      <view class="hero compact">
        <view class="cloud cloud-one"><view class="cloud-core" /></view>
        <view class="mountain">
          <view class="mountain-left"><view class="snowcap" /></view>
          <view class="mountain-right"><view class="snowcap" /></view>
          <view class="meadow" />
        </view>
        <text class="hero-title">材料详情</text>
        <text class="hero-subtitle">先读清材料，再决定是独立完成还是按提示推进。</text>
      </view>

      <view class="section panel">
        <view class="tag-row">
          <text class="tag">{{ material.stage }}</text>
          <text class="tag-light">{{ material.grade }}</text>
          <text class="tag-warm">{{ material.estimatedDuration }} 分钟</text>
        </view>
        <text class="detail-title">{{ material.title }}</text>
        <text class="card-text">{{ material.lessonType }} · {{ material.textbookPosition }}</text>
      </view>

      <view v-if="latestDraft" class="section soft-panel draft-panel">
        <view>
          <text class="card-title">有一份未完成草稿</text>
          <text class="card-text">上次编辑已自动保存，可以直接继续。</text>
        </view>
        <button class="ghost-button draft-button" @click="continueDraft">继续</button>
      </view>

      <text class="section-title">材料内容</text>
      <view class="section panel">
        <text class="content-text">{{ material.content }}</text>
      </view>

      <text class="section-title">设计任务</text>
      <view class="section panel">
        <text class="content-text">{{ material.requirements }}</text>
        <view class="tag-row task-tags">
          <text v-for="tag in material.tags" :key="tag" class="tag-light">{{ tag }}</text>
        </view>
      </view>

      <text class="section-title">引导提示</text>
      <view class="section panel">
        <text v-for="(question, index) in material.guideQuestions" :key="question" class="list-line">
          {{ index + 1 }}. {{ question }}
        </text>
      </view>

      <view class="section action-grid">
        <button class="primary-button" @click="startDesign('independent')">后置独立模拟</button>
        <button class="secondary-button" @click="startDesign('guided')">结构引导训练</button>
      </view>
    </view>

    <view v-else class="section panel">
      <text class="card-title">未找到材料</text>
      <text class="card-text">请返回教学材料列表重新选择。</text>
    </view>
  </view>
</template>

<style scoped>
.detail-title {
  display: block;
  margin-top: 34rpx;
  color: #17364a;
  font-size: 48rpx;
  font-weight: 800;
  line-height: 1.2;
}

.content-text {
  display: block;
  color: #17364a;
  font-size: 29rpx;
  line-height: 1.7;
}

.task-tags {
  margin-top: 24rpx;
}

.draft-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18rpx;
}

.draft-button {
  flex-shrink: 0;
  min-width: 128rpx;
  min-height: 72rpx;
  font-size: 26rpx;
  line-height: 72rpx;
}
</style>
