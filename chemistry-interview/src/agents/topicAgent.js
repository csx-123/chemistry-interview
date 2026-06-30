const TOPIC_PRESETS = {
  初中: {
    实验探究课: {
      title: '氧气的性质',
      grade: '九年级',
      lessonType: '实验探究课',
      designType: '性质探究型',
      coreTask: '通过实验现象认识氧气支持燃烧的性质。',
      teachingMainLine: '生活经验 -> 实验观察 -> 性质归纳 -> 安全表达'
    },
    规律建构课: {
      title: '质量守恒定律',
      grade: '九年级',
      lessonType: '规律建构课',
      designType: '证据推理型',
      coreTask: '通过实验和微观解释理解反应前后质量守恒。',
      teachingMainLine: '认知冲突 -> 密闭实验 -> 数据分析 -> 微观解释'
    }
  },
  高中: {
    概念形成课: {
      title: '离子反应',
      grade: '高一',
      lessonType: '概念形成课',
      designType: '宏微结合型',
      coreTask: '从溶液反应现象认识离子反应的本质。',
      teachingMainLine: '宏观现象 -> 微粒分析 -> 本质概括 -> 条件判断'
    },
    模型建构课: {
      title: '原电池',
      grade: '高二',
      lessonType: '实验探究课',
      designType: '模型建构型',
      coreTask: '通过实验认识化学能转化为电能的装置条件。',
      teachingMainLine: '实验现象 -> 电子流动 -> 装置条件 -> 模型建构'
    }
  }
}

function normalizeStage(stage) {
  return stage === '高中' ? '高中' : '初中'
}

function pickPreset(stage, topicType) {
  const stagePresets = TOPIC_PRESETS[stage]
  return stagePresets[topicType] || Object.values(stagePresets)[0]
}

export async function run(input = {}) {
  const stage = normalizeStage(input.stage)
  const preset = pickPreset(stage, input.topicType || input.lessonType)
  const now = Date.now()

  return {
    id: input.id || `agent_topic_${now}`,
    title: input.title || preset.title,
    stage,
    grade: input.grade || preset.grade,
    lessonType: input.lessonType || preset.lessonType,
    designType: input.designType || preset.designType,
    suggestedDuration: Number(input.suggestedDuration || (stage === '高中' ? 15 : 10)),
    coreTask: input.coreTask || preset.coreTask,
    teachingMainLine: input.teachingMainLine || preset.teachingMainLine,
    source: 'topic-agent'
  }
}
