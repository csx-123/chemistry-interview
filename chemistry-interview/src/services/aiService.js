const ALLOWED_TASKS = [
  'analyzeTeachingDesign',
  'compareDesignIdeas',
  'suggestTransferIdeas',
  'optimizeQuestionChain',
  'suggestDefenseQuestions'
]

export function callAI({ provider = 'deepseek', task, payload = {} }) {
  if (!ALLOWED_TASKS.includes(task)) {
    return Promise.resolve({
      provider,
      task,
      blocked: true,
      message: 'AI 仅作为结构点评、方案对比、迁移建议和答辩追问辅助，不生成完整教案。'
    })
  }

  return Promise.resolve({
    provider,
    task,
    payload,
    message: '当前为本地辅助模式，可在后续接入 DeepSeek API。',
    suggestions: buildLocalSuggestions(task)
  })
}

function buildLocalSuggestions(task) {
  const suggestions = {
    analyzeTeachingDesign: ['检查目标、活动、评价是否一致。', '检查重难点是否来自学生真实认知障碍。'],
    compareDesignIdeas: ['先看核心任务是否一致，再比较问题链坡度。', '保留能服务目标的活动，删掉只增加热闹感的活动。'],
    suggestTransferIdeas: ['保留教学主线，替换核心证据、实验现象和板书关键词。', '迁移后重新判断学生会卡在哪里。'],
    optimizeQuestionChain: ['核心问题只保留一个，追问按现象、证据、结论递进。', '为答不出来的节点准备降坡问题。'],
    suggestDefenseQuestions: ['为什么这样确定重难点？', '学生答不出来时如何追问？', '板书如何体现化学学科思维？']
  }
  return suggestions[task] || []
}
