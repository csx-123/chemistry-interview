import { STORAGE_KEYS } from '../config/storageKeys'

export function createEmptyTeachingStep(index = 1) {
  return {
    id: `step_${Date.now()}_${index}`,
    name: index === 1 ? '情境导入' : '',
    duration: 2,
    teacherActivity: '',
    studentActivity: '',
    coreQuestion: '',
    expectedAnswer: '',
    followUpQuestion: '',
    designPurpose: '',
    evaluationMethod: ''
  }
}

export function createEmptyTeachingDesign(material, mode = 'independent') {
  const now = Date.now()
  return {
    id: `design_${now}`,
    materialId: material.id,
    title: material.title,
    stage: material.stage,
    grade: material.grade,
    lessonType: material.lessonType,
    textbookPosition: material.textbookPosition,
    studentAnalysis: '',
    priorKnowledge: '',
    teachingGoals: {
      knowledge: '',
      ability: '',
      coreLiteracy: '',
      processMethod: ''
    },
    keyPoint: {
      content: '',
      reason: '',
      strategy: ''
    },
    difficultPoint: {
      content: '',
      reason: '',
      strategy: ''
    },
    teachingMethods: '',
    teachingSteps: [createEmptyTeachingStep(1)],
    questionChain: '',
    blackboardDesign: '',
    summary: '',
    estimatedDuration: material.estimatedDuration,
    mode,
    status: 'draft',
    createdAt: now,
    updatedAt: now
  }
}

export function getTeachingDesignDrafts() {
  return uni.getStorageSync(STORAGE_KEYS.teachingDesignDrafts) || []
}

export function getCompletedTeachingDesigns() {
  return uni.getStorageSync(STORAGE_KEYS.teachingDesigns) || []
}

export function getAllTeachingDesigns() {
  return [...getTeachingDesignDrafts(), ...getCompletedTeachingDesigns()]
}

export function getTeachingDesignById(id) {
  return getAllTeachingDesigns().find((design) => design.id === id)
}

export function saveTeachingDesignDraft(design) {
  if (!design || !design.id) return design
  const drafts = getTeachingDesignDrafts()
  const nextDesign = {
    ...design,
    status: 'draft',
    updatedAt: Date.now()
  }
  const nextDrafts = [nextDesign, ...drafts.filter((item) => item.id !== design.id)]
  uni.setStorageSync(STORAGE_KEYS.teachingDesignDrafts, nextDrafts)
  return nextDesign
}

export function completeTeachingDesign(design) {
  if (!design || !design.id) return design
  const now = Date.now()
  const completedDesign = {
    ...design,
    status: 'completed',
    completedAt: design.completedAt || now,
    updatedAt: now
  }
  const completed = getCompletedTeachingDesigns()
  const drafts = getTeachingDesignDrafts().filter((item) => item.id !== design.id)
  uni.setStorageSync(STORAGE_KEYS.teachingDesignDrafts, drafts)
  uni.setStorageSync(STORAGE_KEYS.teachingDesigns, [completedDesign, ...completed.filter((item) => item.id !== design.id)])
  return completedDesign
}

export function copyTeachingDesign(design) {
  if (!design) return null
  const now = Date.now()
  const copied = {
    ...design,
    id: `design_${now}`,
    title: `${design.title}（复制）`,
    status: 'draft',
    mode: design.mode || 'independent',
    createdAt: now,
    updatedAt: now,
    completedAt: undefined,
    teachingSteps: (design.teachingSteps || []).map((step, index) => ({
      ...step,
      id: `step_${now}_${index + 1}`
    }))
  }
  return saveTeachingDesignDraft(copied)
}

export function getLatestDraftByMaterial(materialId) {
  return getTeachingDesignDrafts().find((design) => design.materialId === materialId)
}

export function getDesignTotalDuration(design) {
  return (design?.teachingSteps || []).reduce((sum, step) => sum + Number(step.duration || 0), 0)
}

function hasText(value) {
  return String(value || '').trim().length > 0
}

function scoreStep(step) {
  const fields = [
    step.name,
    step.duration,
    step.teacherActivity,
    step.studentActivity,
    step.coreQuestion,
    step.expectedAnswer,
    step.designPurpose,
    step.evaluationMethod
  ]
  return fields.filter(hasText).length / fields.length
}

export function getTeachingDesignCompletion(design) {
  if (!design) return 0

  const coreFields = [
    design.studentAnalysis,
    design.priorKnowledge,
    design.teachingGoals?.knowledge,
    design.teachingGoals?.ability,
    design.teachingGoals?.coreLiteracy,
    design.teachingGoals?.processMethod,
    design.keyPoint?.content,
    design.keyPoint?.reason,
    design.keyPoint?.strategy,
    design.difficultPoint?.content,
    design.difficultPoint?.reason,
    design.difficultPoint?.strategy,
    design.teachingMethods,
    design.questionChain,
    design.blackboardDesign,
    design.summary
  ]
  const fieldScore = coreFields.filter(hasText).length / coreFields.length
  const steps = design.teachingSteps || []
  const stepScore = steps.length ? steps.reduce((sum, step) => sum + scoreStep(step), 0) / steps.length : 0

  return Math.round((fieldScore * 0.72 + stepScore * 0.28) * 100)
}

export function isTeachingDesignReady(design) {
  return getTeachingDesignCompletion(design) >= 70 && (design.teachingSteps || []).length > 0
}

