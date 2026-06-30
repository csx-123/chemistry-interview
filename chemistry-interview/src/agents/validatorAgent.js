function totalDuration(teachingDesign) {
  return (teachingDesign.teachingSteps || []).reduce((sum, step) => sum + Number(step.duration || 0), 0)
}

function hasLectureOnlyStep(teachingDesign) {
  return (teachingDesign.teachingSteps || []).some((step) => {
    const teacher = step.teacherActivity || ''
    const question = step.coreQuestion || ''
    return teacher.includes('讲解') && !question
  })
}

function isQuestionChainProgressive(questionChain = []) {
  const levels = questionChain.map((item) => item.level)
  return ['感知', '分析', '概括'].every((level) => levels.includes(level))
}

export async function run(teachingDesign = {}) {
  if (!teachingDesign.title) {
    throw new Error('Validator Agent requires a teachingDesign.')
  }

  const issues = []
  const suggestions = []
  const duration = totalDuration(teachingDesign)
  const targetDuration = Number(teachingDesign.suggestedDuration || duration || 10)

  if (!teachingDesign.textbookAnalysis) {
    issues.push('缺少教材分析。')
    suggestions.push('补充本课在教材中的位置和承前启后价值。')
  }

  if (!teachingDesign.studentAnalysis) {
    issues.push('缺少学情分析。')
    suggestions.push('说明学生已有经验、常见误区和认知台阶。')
  }

  if (!isQuestionChainProgressive(teachingDesign.questionChain)) {
    issues.push('问题链递进不够清晰。')
    suggestions.push('建议按“感知-分析-概括”组织核心问题。')
  }

  if (hasLectureOnlyStep(teachingDesign)) {
    issues.push('存在偏填鸭式讲授的环节。')
    suggestions.push('为讲授环节补充学生观察、判断或表达任务。')
  }

  if (duration > targetDuration + 3 || duration < targetDuration - 3) {
    issues.push(`教学流程总时长为${duration}分钟，与建议${targetDuration}分钟偏差较大。`)
    suggestions.push('压缩导入或拓展环节，确保核心探究环节时间充足。')
  }

  const score = Math.max(60, 100 - issues.length * 10)

  return {
    score,
    issues,
    suggestions,
    checks: {
      totalDuration: duration,
      questionChainProgressive: isQuestionChainProgressive(teachingDesign.questionChain),
      hasLectureOnlyStep: hasLectureOnlyStep(teachingDesign)
    },
    source: 'validator-agent'
  }
}
