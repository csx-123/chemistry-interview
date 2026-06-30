import { STORAGE_KEYS } from '../config/storageKeys'
import { getDesignTotalDuration, getTeachingDesignCompletion } from './teachingDesignService'

const DIMENSIONS = [
  '材料理解准确性',
  '教学目标合理性',
  '重难点判断',
  '教学活动设计',
  '问题链设计',
  '化学学科专业性',
  '时间分配',
  '板书与总结'
]

export function getTeachingDesignAiReviews() {
  return uni.getStorageSync(STORAGE_KEYS.teachingDesignAiReviews) || []
}

export function getTeachingDesignAiReview(designId) {
  return getTeachingDesignAiReviews().find((review) => review.designId === designId)
}

export function saveTeachingDesignAiReview(review) {
  const reviews = getTeachingDesignAiReviews()
  uni.setStorageSync(STORAGE_KEYS.teachingDesignAiReviews, [review, ...reviews.filter((item) => item.designId !== review.designId)])
  return review
}

export function generateMockTeachingDesignReview(design, material) {
  const completion = getTeachingDesignCompletion(design)
  const totalDuration = getDesignTotalDuration(design)
  const durationGap = totalDuration - Number(design.estimatedDuration || material?.estimatedDuration || 10)
  const baseScore = Math.max(58, Math.min(92, Math.round(completion * 0.62 + 26)))
  const hasQuestionChain = String(design.questionChain || '').trim().length > 18
  const hasBlackboard = String(design.blackboardDesign || '').trim().length > 10
  const hasExperiment = String(material?.tags?.join('') || '').includes('实验')

  const dimensionScores = DIMENSIONS.map((name, index) => {
    let score = baseScore - (index % 3) * 2
    if (name === '问题链设计' && !hasQuestionChain) score -= 8
    if (name === '板书与总结' && !hasBlackboard) score -= 7
    if (name === '时间分配' && durationGap > 0) score -= Math.min(10, durationGap * 2)
    return {
      name,
      score: Math.max(50, Math.min(95, score)),
      comment: makeDimensionComment(name, score)
    }
  })

  const totalScore = Math.round(dimensionScores.reduce((sum, item) => sum + item.score, 0) / dimensionScores.length)

  return saveTeachingDesignAiReview({
    id: `review_${Date.now()}`,
    designId: design.id,
    materialId: design.materialId,
    generatedAt: Date.now(),
    totalScore,
    dimensionScores,
    strengths: [
      `能围绕“${design.title}”组织片段教学，基本保持面试场景的结构意识。`,
      '教学环节已经拆分为可呈现的步骤，便于后续转化为试讲语言。',
      hasExperiment ? '材料涉及实验时保留了实验观察和安全规范的空间。' : '能够围绕概念或规律进行层层推进。'
    ],
    problems: [
      hasQuestionChain ? '问题链已有雏形，但追问之间还可以更突出递进关系。' : '问题链偏弱，核心问题、追问和预期回答需要更完整。',
      durationGap > 0 ? `当前环节总时长超出目标约 ${durationGap} 分钟，需要压缩导入或活动展开。` : '部分环节的教师活动还可以进一步转化为现场可说的话。',
      '评价方式建议更具体，例如通过现象描述、关键词回答或板书补全进行即时评价。'
    ],
    missingElements: buildMissingElements(design, hasBlackboard),
    improvementSuggestions: [
      '把教学目标改写为“学生能够……”形式，并和活动、评价一一对应。',
      '每个教学环节只保留一个核心问题，追问负责推动学生从现象走向结论。',
      '板书建议采用“问题 -> 证据 -> 结论”的结构，方便评委看到学科逻辑。',
      '试讲前按目标时长朗读一遍，删掉不产生教学推进的说明句。'
    ],
    optimizedDesign: buildOptimizedDesign(design, material),
    interviewQuestions: [
      {
        question: '你为什么把这个内容确定为本节片段教学的重点？',
        answer: '因为它直接对应材料核心概念或核心实验现象，也是学生形成后续化学认识的基础。'
      },
      {
        question: '如果学生不能回答核心问题，你会怎样追问？',
        answer: '我会回到实验现象或已有经验，降低问题坡度，引导学生先描述事实，再归纳结论。'
      },
      {
        question: '你的板书如何体现化学学科思维？',
        answer: '板书将宏观现象、微观解释或符号表达串联起来，体现证据推理和模型建构。'
      }
    ]
  })
}

function makeDimensionComment(name, score) {
  if (score >= 85) return `${name}较完整，可继续打磨现场表达。`
  if (score >= 72) return `${name}基本达标，建议补充更具体的证据或评价方式。`
  return `${name}仍需加强，建议回到材料要求逐项补全。`
}

function buildMissingElements(design, hasBlackboard) {
  const missing = []
  if (!design.studentAnalysis) missing.push('学情分析')
  if (!design.priorKnowledge) missing.push('已有知识基础')
  if (!design.keyPoint?.strategy) missing.push('重点突破策略')
  if (!design.difficultPoint?.strategy) missing.push('难点突破策略')
  if (!design.questionChain) missing.push('递进式问题链')
  if (!hasBlackboard) missing.push('板书结构')
  if (!design.summary) missing.push('课堂小结')
  return missing.length ? missing : ['主要结构已覆盖，下一步重点提升表达精度。']
}

function buildOptimizedDesign(design, material) {
  return {
    title: design.title,
    teachingGoals: [
      `能说出${design.title}的核心概念、性质或规律。`,
      '能根据实验现象或材料信息进行证据推理。',
      '能用规范化学语言表达结论，并形成安全、严谨的学科意识。'
    ],
    teachingSteps: [
      '用生活情境或实验问题导入，提出本片段的核心任务。',
      '围绕核心问题组织观察、分析或讨论，引导学生提取证据。',
      '通过追问完成结论归纳，强调化学语言、实验安全或微观解释。',
      '用板书回扣目标，完成1道即时评价或迁移问题。'
    ],
    blackboardDesign: `课题：${design.title}\n问题：${material?.requirements || '核心任务'}\n证据：实验现象/材料信息\n结论：核心概念或规律\n应用：迁移解释`,
    durationAdvice: `建议控制在 ${design.estimatedDuration || material?.estimatedDuration || 10} 分钟内，导入不超过2分钟。`
  }
}

