import { STORAGE_KEYS } from '../config/storageKeys'

function readArray(key) {
  return uni.getStorageSync(key) || []
}

function writeArray(key, value) {
  uni.setStorageSync(key, value)
  return value
}

function uniqueIds(ids) {
  return Array.from(new Set((ids || []).filter(Boolean)))
}

export function getFavoriteTemplates() {
  return readArray(STORAGE_KEYS.favoriteTemplates)
}

export function isTemplateFavorite(templateId) {
  return getFavoriteTemplates().includes(templateId)
}

export function toggleTemplateFavorite(templateId) {
  const favorites = getFavoriteTemplates()
  const next = favorites.includes(templateId)
    ? favorites.filter((id) => id !== templateId)
    : uniqueIds([templateId, ...favorites])
  writeArray(STORAGE_KEYS.favoriteTemplates, next)
  return next.includes(templateId)
}

export function getLearnedTemplates() {
  return readArray(STORAGE_KEYS.learnedTemplates)
}

export function isTemplateLearned(templateId) {
  return getLearnedTemplates().includes(templateId)
}

export function toggleTemplateLearned(templateId) {
  const learned = getLearnedTemplates()
  const next = learned.includes(templateId)
    ? learned.filter((id) => id !== templateId)
    : uniqueIds([templateId, ...learned])
  writeArray(STORAGE_KEYS.learnedTemplates, next)
  return next.includes(templateId)
}

export function getTemplateLearningProgress() {
  return uni.getStorageSync(STORAGE_KEYS.templateLearningProgress) || {}
}

export function getTemplateProgress(templateId) {
  return getTemplateLearningProgress()[templateId] || 0
}

export function saveTemplateProgress(templateId, step) {
  const progress = getTemplateLearningProgress()
  const nextStep = Math.max(Number(progress[templateId] || 0), Number(step || 0))
  const next = {
    ...progress,
    [templateId]: nextStep
  }
  uni.setStorageSync(STORAGE_KEYS.templateLearningProgress, next)
  return nextStep
}

export function getTemplateThinkingDrafts() {
  return uni.getStorageSync(STORAGE_KEYS.templateThinkingDrafts) || {}
}

export function getTemplateThinkingDraft(templateId) {
  return getTemplateThinkingDrafts()[templateId] || {
    designIdea: '',
    keyPoint: '',
    difficultPoint: '',
    questionChain: ''
  }
}

export function saveTemplateThinkingDraft(templateId, draft) {
  if (!templateId) return null
  const drafts = getTemplateThinkingDrafts()
  const nextDraft = {
    designIdea: draft?.designIdea || '',
    keyPoint: draft?.keyPoint || '',
    difficultPoint: draft?.difficultPoint || '',
    questionChain: draft?.questionChain || '',
    updatedAt: Date.now()
  }
  uni.setStorageSync(STORAGE_KEYS.templateThinkingDrafts, {
    ...drafts,
    [templateId]: nextDraft
  })
  return nextDraft
}

export function getRecentTemplateViews() {
  return readArray(STORAGE_KEYS.recentTemplateViews)
}

export function saveRecentTemplateView(template) {
  if (!template?.id) return getRecentTemplateViews()
  const now = Date.now()
  const recent = getRecentTemplateViews().filter((item) => item.id !== template.id)
  const next = [
    {
      id: template.id,
      title: template.title,
      stage: template.stage,
      lessonType: template.lessonType,
      viewedAt: now
    },
    ...recent
  ].slice(0, 10)
  return writeArray(STORAGE_KEYS.recentTemplateViews, next)
}

export function getTemplateTrainingRecords() {
  return readArray(STORAGE_KEYS.templateTrainingRecords)
}

export function getTemplateTrainingRecord(templateId, mode = '') {
  return getTemplateTrainingRecords().find((item) => {
    return item.templateId === templateId && (!mode || item.mode === mode)
  }) || null
}

export function saveTemplateTrainingRecord(record) {
  if (!record?.templateId) return null
  const now = Date.now()
  const records = getTemplateTrainingRecords()
  const existing = records.find((item) => item.templateId === record.templateId && item.mode === record.mode)
  const nextRecord = {
    id: existing?.id || `training_${record.mode || 'imitate'}_${now}`,
    templateId: record.templateId,
    templateTitle: record.templateTitle,
    stage: record.stage,
    lessonType: record.lessonType,
    mode: record.mode || existing?.mode || 'imitate',
    step: Math.max(Number(existing?.step || 0), Number(record.step || 0)),
    completed: Boolean(record.completed || existing?.completed),
    notes: record.notes || existing?.notes || {},
    updatedAt: now,
    createdAt: existing?.createdAt || now
  }
  const next = [nextRecord, ...records.filter((item) => !(item.templateId === record.templateId && item.mode === nextRecord.mode))]
  writeArray(STORAGE_KEYS.templateTrainingRecords, next)
  return nextRecord
}
