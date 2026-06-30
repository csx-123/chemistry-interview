function goal(content, basis) {
  return {
    content,
    basis,
    evaluationMethod: '通过问题回答、现象解释和课堂表达进行评价。'
  }
}

function step(name, duration, coreQuestion, designPurpose) {
  return {
    name,
    duration,
    teacherActivity: `围绕“${coreQuestion}”提供情境、实验现象或材料，引导学生观察和分析。`,
    studentActivity: '观察材料，回答问题，尝试用化学语言说明理由。',
    coreQuestion,
    expectedAnswer: '能基于证据说出核心结论，并说明理由。',
    followUpQuestions: ['你的证据是什么？', '这个结论还能迁移到什么情境？'],
    designPurpose,
    commonMistakes: '只说结论，不说明证据；或把生活经验直接当成化学解释。',
    interviewExpression: `我通过“${coreQuestion}”组织学生从现象走向概念理解。`
  }
}

function question(questionText, level, purpose) {
  return {
    question: questionText,
    level,
    purpose,
    expectedAnswer: '学生能围绕证据、概念或规律作出回应。',
    followUp: '你能进一步说明判断依据吗？'
  }
}

export async function run(topic = {}) {
  if (!topic.title) {
    throw new Error('Design Generator requires a topic with title.')
  }

  const isHighSchool = topic.stage === '高中'
  const keyPoint = isHighSchool ? `${topic.title}的本质理解与条件判断。` : `${topic.title}的核心现象与结论表达。`
  const difficultPoint = isHighSchool ? '从宏观现象抽象到微观或模型层面。' : '从实验现象归纳出规范化学结论。'

  return {
    topicId: topic.id,
    title: topic.title,
    stage: topic.stage,
    grade: topic.grade,
    lessonType: topic.lessonType,
    designType: topic.designType,
    suggestedDuration: topic.suggestedDuration,
    coreTask: topic.coreTask,
    teachingMainLine: topic.teachingMainLine,
    textbookAnalysis: `${topic.title}承接学生已有经验，是训练“证据-解释-表达”的典型课题。`,
    studentAnalysis: '学生具备一定生活经验或旧知基础，但容易停留在现象描述，需要通过追问建立化学解释。',
    teachingGoals: [
      goal(`理解${topic.title}的核心知识。`, '围绕课题核心概念和片段教学可评价目标设置。'),
      goal('能基于证据解释现象并完成规范表达。', '面试片段需要展示学科思维和课堂组织能力。')
    ],
    keyPoint: {
      content: keyPoint,
      basis: '该内容直接对应课题核心任务，是课堂主线必须凸显的知识。',
      breakthrough: '通过问题链、对比分析和板书结构反复强化。'
    },
    difficultPoint: {
      content: difficultPoint,
      reason: '学生容易从现象直接跳到结论，缺少中间推理过程。',
      breakthrough: '用“现象是什么-说明什么-为什么”的追问拆解认知过程。'
    },
    teachingSteps: [
      step('情境导入', 2, `${topic.title}可以从哪个熟悉现象切入？`, '唤醒经验，形成学习任务。'),
      step('探究建构', Math.max(5, Number(topic.suggestedDuration || 10) - 4), `哪些证据能支持${topic.title}的核心结论？`, '用证据推理形成核心理解。'),
      step('归纳迁移', 2, `这个设计还能迁移到哪些相似课题？`, '收束知识结构，建立迁移意识。')
    ],
    questionChain: [
      question(`${topic.title}对应的真实情境是什么？`, '感知', '引出课题。'),
      question(`哪些现象或材料可以作为${topic.title}的证据？`, '分析', '建立证据意识。'),
      question(`如何用一句规范的话概括本课结论？`, '概括', '训练面试表达。')
    ],
    blackboardDesign: `${topic.title}\n情境 -> 证据 -> 解释 -> 结论 -> 迁移`,
    source: 'design-agent'
  }
}
