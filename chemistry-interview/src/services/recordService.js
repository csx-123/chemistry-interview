import { STORAGE_KEYS } from '../config/storageKeys'

export const REVIEW_ITEM_DEFINITIONS = [
  {
    key: 'goal',
    label: '目标',
    prompt: '目标是否说清楚，活动是否能回扣目标？',
    actionMode: 'breakdown',
    actionLabel: '结构拆解'
  },
  {
    key: 'keyPoint',
    label: '重点',
    prompt: '重点是否突出，评委能否听出主线？',
    actionMode: 'defense',
    actionLabel: '答辩训练'
  },
  {
    key: 'difficultPoint',
    label: '难点',
    prompt: '难点是否被追问或活动真正突破？',
    actionMode: 'defense',
    actionLabel: '答辩训练'
  },
  {
    key: 'questionChain',
    label: '问题链',
    prompt: '问题是否从现象、证据走向结论？',
    actionMode: 'questionChain',
    actionLabel: '问题链训练'
  },
  {
    key: 'timeControl',
    label: '时间',
    prompt: '导入、探究、收束的时间是否稳？',
    actionMode: 'imitate',
    actionLabel: '模仿训练'
  }
]

export function getPracticeRecords() {
  return uni.getStorageSync(STORAGE_KEYS.practiceRecords) || []
}

export function savePracticeRecord(record) {
  const records = getPracticeRecords()
  const now = Date.now()
  const nextRecord = {
    id: record.id || `record_${now}`,
    createdAt: record.createdAt || now,
    updatedAt: now,
    ...record
  }

  uni.setStorageSync(STORAGE_KEYS.practiceRecords, [nextRecord, ...records])
  return nextRecord
}

export function buildReviewItems(reviewState = {}) {
  return REVIEW_ITEM_DEFINITIONS.map((item) => ({
    key: item.key,
    label: item.label,
    prompt: item.prompt,
    status: reviewState[item.key] || 'steady'
  }))
}

export function getReviewWeaknesses(reviewItems = []) {
  return reviewItems
    .filter((item) => item?.status === 'needsWork')
    .map((item) => {
      const definition = REVIEW_ITEM_DEFINITIONS.find((definitionItem) => definitionItem.key === item.key)
      return {
        key: item.key,
        label: item.label || definition?.label || '复盘项',
        actionMode: definition?.actionMode || 'questionChain',
        actionLabel: definition?.actionLabel || '专项训练'
      }
    })
}

export function buildNextAction(record = {}) {
  const firstWeakness = (record.weaknesses || [])[0]
  if (firstWeakness) {
    const queryPrefix = record.topicId ? `id=${record.topicId}&` : ''
    return {
      title: `补一补${firstWeakness.label}`,
      text: `这次试讲卡在“${firstWeakness.label}”，下一次先做${firstWeakness.actionLabel}。`,
      action: firstWeakness.actionLabel,
      url: `/pages/practice/index?${queryPrefix}mode=${firstWeakness.actionMode || 'questionChain'}`
    }
  }

  return {
    title: '再做一次计时试讲',
    text: '这次复盘比较稳，可以继续用计时训练打磨表达节奏。',
    action: '计时试讲',
    url: record.topicId
      ? `/pages/topic-detail/index?id=${record.topicId}&view=expression`
      : '/pages/mock-interview/index'
  }
}

export function getLatestLessonReview(records = getPracticeRecords()) {
  return records.find((record) => {
    return record?.practiceType === 'lesson' && (record.reviewItems?.length || record.weaknesses?.length || record.review)
  }) || null
}
