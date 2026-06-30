export async function run(teachingDesign = {}) {
  if (!teachingDesign.title || !Array.isArray(teachingDesign.teachingSteps)) {
    throw new Error('Explanation Agent requires a teachingDesign with teachingSteps.')
  }

  return {
    title: teachingDesign.title,
    goalReasons: (teachingDesign.teachingGoals || []).map((goal) => ({
      content: goal.content,
      reason: goal.basis || '该目标服务于核心知识理解和片段教学可评价性。'
    })),
    keyPointReason: teachingDesign.keyPoint?.basis || '重点来自课题核心知识和课堂主线。',
    difficultPointReason: teachingDesign.difficultPoint?.reason || '难点来自学生从现象到解释的认知跨越。',
    stepExplanations: teachingDesign.teachingSteps.map((step, index) => ({
      stepName: step.name,
      order: index + 1,
      whyThisActivity: step.designPurpose,
      whyThisQuestion: `核心问题“${step.coreQuestion}”用于推动学生完成本环节的思维任务。`,
      teacherStudentLogic: '教师提供支架，学生完成观察、表达和归纳。',
      reusableStructure: `${step.name}可迁移为同类课题中的“任务驱动-证据分析-表达反馈”结构。`
    })),
    transferLogic: [
      '保留“情境-证据-解释-迁移”的学习结构。',
      '替换课题时重新选择核心证据和关键追问。',
      '面试表达中要突出为什么这样安排，而不是只复述流程。'
    ],
    source: 'explanation-agent'
  }
}
