function makeGoal(content, basis = '依据课程标准、教材内容和片段教学时间限制确定。') {
  return {
    content,
    basis,
    evaluationMethod: '通过课堂追问、现象解释和片段表达进行观察评价。'
  }
}

function makeStep(name, duration, coreQuestion, designPurpose) {
  return {
    name,
    duration,
    teacherActivity: `围绕“${coreQuestion}”组织情境、实验或材料分析，引导学生观察、比较、归纳。`,
    studentActivity: '观察现象，回答问题，尝试用化学语言解释并形成结论。',
    coreQuestion,
    expectedAnswer: '能基于现象或材料说出关键结论，并尝试解释原因。',
    followUpQuestions: ['你判断的证据是什么？', '如果换一个材料或条件，结论还成立吗？'],
    designPurpose,
    commonMistakes: '容易只描述现象，不说明现象与结论之间的关系。',
    interviewExpression: `本环节我通过“${coreQuestion}”推动学生从感性观察走向理性概括。`
  }
}

function makeTemplate({
  id,
  title,
  stage,
  grade,
  lessonType,
  designType,
  coreTask,
  teachingMainLine,
  keyPoint,
  difficultPoint,
  firstQuestion,
  secondQuestion
}) {
  return {
    id,
    title,
    stage,
    grade,
    lessonType,
    designType,
    suggestedDuration: stage === '高中' ? 15 : 10,
    coreTask,
    teachingMainLine,
    goals: ['明确核心概念', '能基于证据解释现象', '形成规范表达'],
    timeAllocation: '导入2分钟，探究6-8分钟，归纳2-3分钟，迁移1-2分钟。',
    textbookAnalysis: `${title}是${stage}化学中连接实验现象与概念理解的重要内容。`,
    textbookPosition: `${grade}化学核心课题，适合作为片段教学训练模板。`,
    studentAnalysis: '学生已有相关生活经验和部分实验观察经验，但常停留在现象描述或结论记忆层面，需要通过问题链和证据分析建立“现象—解释—结论”的思维路径。',
    followUpKnowledge: '后续可迁移到同类性质、概念建构或规律探究课题。',
    priorKnowledge: '学生已有生活经验和部分实验观察经验，但化学表达仍不稳定。',
    commonMisconceptions: '把现象当结论，或只背结论而忽略证据来源。',
    learningDifficulties: '难点在于把宏观现象、微观解释和化学语言连起来。',
    teachingGoals: [
      makeGoal(`说出${title}的核心内容或关键规律。`),
      makeGoal('能结合实验现象或材料证据进行解释。')
    ],
    keyPoint: {
      content: keyPoint,
      basis: '这是本课最能体现学科核心知识和片段教学主线的内容。',
      highlightingStrategy: '用核心问题链和板书主线反复强化。'
    },
    difficultPoint: {
      content: difficultPoint,
      reason: '学生容易停留在记忆层面，缺少证据推理和迁移解释。',
      breakthroughStrategy: '通过对比、追问和结构化板书降低理解难度。'
    },
    teachingSteps: [
      makeStep('情境导入', 2, firstQuestion, '唤醒经验，形成学习任务。'),
      makeStep('探究归纳', stage === '高中' ? 9 : 6, secondQuestion, '让学生基于证据建立核心结论。')
    ],
    questionChain: [
      {
        question: firstQuestion,
        level: '感知',
        purpose: '引出课题和认知冲突。',
        expectedAnswer: '能说出现象或已有经验。',
        followUp: '这个现象能说明什么，不能说明什么？'
      },
      {
        question: secondQuestion,
        level: '分析',
        purpose: '推动学生从现象走向概念或规律。',
        expectedAnswer: '能用化学语言表达核心结论。',
        followUp: '你能换一个例子说明吗？'
      }
    ],
    blackboardDesign: `${title}\n一、核心现象/材料\n二、证据分析\n三、结论表达\n四、迁移应用`,
    teachingEvaluation: '关注学生是否能说清证据、结论和二者关系。',
    tenMinuteOutline: ['30秒导入', '2分钟提出任务', '5分钟探究归纳', '2分钟板书总结', '30秒迁移'],
    fifteenMinuteOutline: ['2分钟情境导入', '8分钟探究分析', '3分钟归纳提升', '2分钟迁移表达'],
    interviewQuestions: ['为什么把这里确定为教学重点？', '学生答不出来时你如何追问？'],
    transferIdeas: [
      '保留“情境导入-证据分析-结论表达-迁移应用”的结构。',
      '更换课题时必须重设核心证据、问题链和板书关键词。'
    ],
    designReasons: [
      '目标围绕片段教学中最可展示、最可评价的核心知识设置。',
      '重难点来自学生从现象到解释的认知台阶。',
      '活动设计服务于“看见证据，再说结论”，避免直接灌输。',
      '追问用于检查学生是否真正理解证据与结论的关系。'
    ]
  }
}

function withDetails(template, details) {
  return {
    ...template,
    ...details
  }
}

export default [
  withDetails(
    makeTemplate({
      id: 'template_oxygen_properties',
      title: '氧气的性质',
      stage: '初中',
      grade: '九年级',
      lessonType: '实验探究课',
      designType: '性质探究型',
      coreTask: '通过实验现象认识氧气支持燃烧的性质。',
      teachingMainLine: '生活经验 -> 实验观察 -> 性质归纳 -> 安全表达',
      keyPoint: '氧气支持燃烧及现象与结论的对应。',
      difficultPoint: '从实验现象归纳氧气性质。',
      firstQuestion: '为什么很多燃烧现象都离不开氧气？',
      secondQuestion: '带火星木条复燃能说明氧气具有什么性质？'
    }),
    {
      textbookAnalysis: '“氧气的性质”是初中化学从空气组成走向物质性质学习的关键课题，适合用实验现象训练学生“观察-描述-归纳”的学科表达。',
      textbookPosition: '人教版九年级上册第二单元“我们周围的空气”，承接空气成分，后续支撑燃烧、氧化反应和气体制取学习。',
      followUpKnowledge: '后续可迁移到氧气制取、二氧化碳性质、金属与氧气反应等实验探究课。',
      priorKnowledge: '学生知道燃烧需要空气，也见过供氧、灭火等生活情境，但不一定能准确区分“燃烧现象”和“氧气性质”。',
      commonMisconceptions: '容易把“氧气可以燃烧”说成结论；也容易只说木条复燃，不说明该现象证明氧气支持燃烧。',
      learningDifficulties: '从实验现象抽象出“支持燃烧”的性质，并用规范语言表达证据链。',
      teachingGoals: [
        makeGoal('认识氧气能支持燃烧，能用带火星木条复燃等现象说明氧气的化学性质。', '目标直接对应教材核心实验和片段教学最可展示的知识点。'),
        makeGoal('能按照“现象-分析-结论”的顺序描述实验，形成基于证据归纳性质的意识。', '面试片段需要呈现学生科学探究过程，而不是只给结论。')
      ],
      keyPoint: {
        content: '氧气支持燃烧及典型实验现象与结论的对应。',
        basis: '这是本课最核心的性质，也是后续学习氧化反应和燃烧条件的基础。',
        highlightingStrategy: '用“带火星木条复燃说明什么”作为核心问题，并在板书中固定“现象 -> 结论”。'
      },
      difficultPoint: {
        content: '从实验现象归纳氧气性质，避免把现象和结论混为一谈。',
        reason: '九年级学生刚接触化学实验表达，常会描述现象但不会提炼性质。',
        breakthroughStrategy: '教师用追问把表达拆成三步：看到什么、说明什么、为什么不能说氧气本身燃烧。'
      },
      teachingSteps: [
        {
          name: '生活情境导入',
          duration: 2,
          teacherActivity: '展示急救供氧、潜水供氧或燃烧需要空气的情境，提出“氧气为什么重要”。',
          studentActivity: '联系生活经验，说出呼吸、燃烧等与氧气有关的现象。',
          coreQuestion: '为什么很多燃烧现象都离不开氧气？',
          expectedAnswer: '氧气与燃烧有关，可能能帮助物质燃烧。',
          followUpQuestions: ['“帮助燃烧”和“自己燃烧”一样吗？', '我们需要什么证据来判断？'],
          designPurpose: '用熟悉情境降低进入难度，同时埋下“性质需要证据证明”的学习任务。',
          commonMistakes: '把生活经验直接当作结论，说成“氧气能燃烧”。',
          interviewExpression: '我从供氧和燃烧情境切入，是为了让学生先产生问题，再自然过渡到实验验证。'
        },
        {
          name: '实验观察与证据分析',
          duration: 6,
          teacherActivity: '演示带火星木条伸入氧气集气瓶复燃，引导学生规范描述实验现象。',
          studentActivity: '观察木条复燃现象，并尝试判断该现象说明氧气的什么性质。',
          coreQuestion: '带火星木条复燃能说明氧气具有什么性质？',
          expectedAnswer: '说明氧气能支持燃烧，但氧气本身不是可燃物。',
          followUpQuestions: ['如果是空气，复燃现象会一样明显吗？', '为什么不能说氧气燃烧了？'],
          designPurpose: '把核心性质建立在可观察证据上，训练学生从现象到结论的表达。',
          commonMistakes: '只说“木条亮了”，没有说出“氧气支持燃烧”的结论。',
          interviewExpression: '我用带火星木条复燃实验作为核心证据，引导学生完成由现象到性质的归纳。'
        },
        {
          name: '归纳表达与安全提醒',
          duration: 2,
          teacherActivity: '板书“现象-结论-表达”，提醒氧气助燃实验中的火源控制与集气瓶操作。',
          studentActivity: '用一句规范话复述氧气性质，并说明实验安全注意点。',
          coreQuestion: '面试中如何准确表达氧气的性质？',
          expectedAnswer: '氧气能支持燃烧，可使带火星木条复燃，实验时要注意火源安全。',
          followUpQuestions: ['这个表达能迁移到二氧化碳性质学习吗？', '板书中最关键的词是什么？'],
          designPurpose: '把知识结论转化为面试可说、板书可呈现的教学语言。',
          commonMistakes: '小结时只背性质，忽略实验安全和证据来源。',
          interviewExpression: '最后我引导学生用规范语言收束，是为了体现片段教学的完整性和安全意识。'
        }
      ],
      questionChain: [
        {
          question: '生活中哪些现象提示氧气与燃烧有关？',
          level: '感知',
          purpose: '调动经验，建立学习情境。',
          expectedAnswer: '燃烧、供氧、急救等都与氧气有关。',
          followUp: '经验能不能直接作为化学结论？'
        },
        {
          question: '带火星木条复燃这一现象说明了什么？',
          level: '分析',
          purpose: '引导学生把实验现象转化为性质判断。',
          expectedAnswer: '说明氧气支持燃烧。',
          followUp: '为什么不是说明氧气可以燃烧？'
        },
        {
          question: '请用“现象-结论”的方式概括氧气的性质。',
          level: '概括',
          purpose: '训练面试中的规范表达。',
          expectedAnswer: '带火星木条在氧气中复燃，说明氧气能支持燃烧。',
          followUp: '这个表达是否包含证据和结论？'
        }
      ],
      blackboardDesign: '氧气的性质\n一、实验现象：带火星木条复燃\n二、性质结论：氧气支持燃烧\n三、表达结构：现象 -> 分析 -> 结论\n四、安全提醒：控制火源，规范操作',
      teachingEvaluation: '重点观察学生能否区分现象与结论，能否准确说出“支持燃烧”而非“氧气燃烧”。',
      tenMinuteOutline: ['1分钟生活情境导入', '1分钟提出验证任务', '5分钟观察复燃实验并追问', '2分钟归纳性质和板书', '1分钟安全提醒与迁移'],
      fifteenMinuteOutline: ['2分钟情境导入', '2分钟预测与提出证据需求', '7分钟实验观察与问题链追问', '2分钟性质归纳', '2分钟迁移到其他气体性质学习'],
      interviewQuestions: ['为什么本节课选择带火星木条复燃作为核心实验？', '学生说“氧气能燃烧”时你如何纠正？', '如何在片段教学中体现实验安全意识？'],
      transferIdeas: [
        '迁移到二氧化碳性质时，保留“现象-结论”结构，把复燃实验换成蜡烛熄灭或石灰水变浑浊。',
        '迁移到金属性质时，保留“对比实验-现象描述-性质归纳”结构。',
        '必须调整核心证据，不能把氧气的助燃证据直接套到其他物质。'
      ],
      designReasons: [
        '目标不追求罗列氧气全部性质，而聚焦片段教学最能展示的“支持燃烧”。',
        '重点设在现象与结论对应，因为这是学生形成化学实验表达的关键。',
        '难点设在归纳性质，是因为学生常把实验现象、用途和性质混在一起。',
        '导入用生活情境，是为了让实验验证显得有必要，而不是突然演示实验。',
        '追问“氧气是燃烧还是支持燃烧”，可以有效暴露并纠正常见错误。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_co2_properties',
      title: '二氧化碳的性质',
      stage: '初中',
      grade: '九年级',
      lessonType: '实验探究课',
      designType: '性质应用型',
      coreTask: '通过灭火和检验实验理解二氧化碳性质。',
      teachingMainLine: '用途情境 -> 实验证据 -> 性质归纳 -> 应用解释',
      keyPoint: '二氧化碳不燃烧、不支持燃烧及与石灰水反应。',
      difficultPoint: '建立性质与用途之间的联系。',
      firstQuestion: '为什么二氧化碳可以用于灭火？',
      secondQuestion: '哪些实验现象能证明二氧化碳的性质？'
    }),
    {
      textbookAnalysis: '“二氧化碳的性质”承接氧气性质学习，是学生继续用实验认识物质性质、理解性质决定用途的重要课题。',
      textbookPosition: '人教版九年级上册第六单元“碳和碳的氧化物”，前接氧气性质，后续支撑二氧化碳制取和碳循环学习。',
      followUpKnowledge: '后续可迁移到气体检验、实验室制取二氧化碳、温室效应等内容。',
      priorKnowledge: '学生知道二氧化碳存在于呼出气体和灭火器中，也已学过氧气支持燃烧。',
      commonMisconceptions: '容易只记“二氧化碳能灭火”，但说不清灭火与不燃烧、不支持燃烧、密度较大的关系。',
      learningDifficulties: '把多个实验现象整合成性质，并进一步解释用途。',
      teachingGoals: [
        makeGoal('能说出二氧化碳不燃烧、不支持燃烧，能使澄清石灰水变浑浊等性质。', '目标对应教材典型实验和面试高频展示内容。'),
        makeGoal('能用性质解释灭火、检验二氧化碳等应用。', '性质应用型课题需要体现“性质决定用途”的化学观念。')
      ],
      keyPoint: {
        content: '二氧化碳不燃烧、不支持燃烧以及二氧化碳的检验方法。',
        basis: '这两组性质分别对应用途解释和气体检验，是本课最核心的知识结构。',
        highlightingStrategy: '用“蜡烛熄灭”和“石灰水变浑浊”两条证据线并列呈现。'
      },
      difficultPoint: {
        content: '用性质解释用途，尤其是把灭火现象与气体性质建立联系。',
        reason: '学生容易背诵用途，但不会说明“为什么可以灭火”。',
        breakthroughStrategy: '通过倾倒二氧化碳灭火实验追问“先灭下面还是上面”“说明了哪些性质”。'
      },
      teachingSteps: [
        {
          name: '用途情境导入',
          duration: 2,
          teacherActivity: '展示二氧化碳灭火器或碳酸饮料情境，提出“二氧化碳为什么能灭火”。',
          studentActivity: '结合生活经验猜测二氧化碳可能具有的性质。',
          coreQuestion: '为什么二氧化碳可以用于灭火？',
          expectedAnswer: '可能与二氧化碳不支持燃烧、能覆盖在火焰上有关。',
          followUpQuestions: ['只知道用途够不够？', '我们要通过什么实验来证明？'],
          designPurpose: '从用途反推性质，让学生意识到性质学习有真实解释价值。',
          commonMistakes: '直接说“二氧化碳能灭火”，没有说明性质依据。',
          interviewExpression: '我从灭火器情境导入，是为了引出“性质决定用途”的学习主线。'
        },
        {
          name: '灭火实验探究',
          duration: 5,
          teacherActivity: '演示向高低蜡烛烧杯中倾倒二氧化碳，引导学生观察蜡烛熄灭顺序。',
          studentActivity: '观察低处蜡烛先熄灭，分析二氧化碳与燃烧、密度之间的关系。',
          coreQuestion: '蜡烛熄灭顺序说明二氧化碳具有什么性质？',
          expectedAnswer: '二氧化碳不燃烧、不支持燃烧，且密度比空气大。',
          followUpQuestions: ['为什么低处蜡烛先熄灭？', '这个实验能否说明二氧化碳有毒？'],
          designPurpose: '用一个现象同时连接灭火用途、助燃性判断和密度信息。',
          commonMistakes: '把“使蜡烛熄灭”简单等同于“二氧化碳有毒”。',
          interviewExpression: '我让学生观察熄灭顺序，是为了让他们从现象中提取多个性质信息。'
        },
        {
          name: '检验方法归纳',
          duration: 3,
          teacherActivity: '演示或呈现二氧化碳通入澄清石灰水变浑浊的现象，板书检验方法。',
          studentActivity: '描述石灰水变浑浊现象，说出可用澄清石灰水检验二氧化碳。',
          coreQuestion: '如何证明某气体是二氧化碳？',
          expectedAnswer: '通入澄清石灰水，若变浑浊，说明该气体可能是二氧化碳。',
          followUpQuestions: ['检验方法和灭火性质属于同一类性质吗？', '表达检验方法时应包含哪些关键词？'],
          designPurpose: '补齐二氧化碳性质学习中的检验线索，形成“性质-用途-检验”的结构。',
          commonMistakes: '只说“石灰水”，没有说“澄清石灰水变浑浊”。',
          interviewExpression: '最后补充检验方法，是为了让学生从用途解释走向气体鉴别表达。'
        }
      ],
      questionChain: [
        {
          question: '二氧化碳灭火器利用了什么性质？',
          level: '感知',
          purpose: '由用途引出性质探究。',
          expectedAnswer: '可能利用二氧化碳不支持燃烧。',
          followUp: '这个判断需要什么实验现象支持？'
        },
        {
          question: '向阶梯蜡烛倾倒二氧化碳，为什么下面的蜡烛先熄灭？',
          level: '分析',
          purpose: '从实验现象提炼二氧化碳的性质。',
          expectedAnswer: '说明二氧化碳密度比空气大，且不支持燃烧。',
          followUp: '这和灭火用途有什么关系？'
        },
        {
          question: '怎样用实验检验二氧化碳？',
          level: '概括',
          purpose: '形成规范检验表达。',
          expectedAnswer: '通入澄清石灰水，石灰水变浑浊。',
          followUp: '描述检验方法时哪些词不能省略？'
        }
      ],
      blackboardDesign: '二氧化碳的性质\n一、灭火实验：蜡烛熄灭\n结论：不燃烧、不支持燃烧、密度比空气大\n二、检验实验：澄清石灰水变浑浊\n三、性质 -> 用途：灭火、检验',
      teachingEvaluation: '评价学生能否从蜡烛熄灭顺序提取性质，能否用“性质决定用途”解释灭火。',
      tenMinuteOutline: ['1分钟灭火器情境', '1分钟提出性质猜想', '5分钟倾倒二氧化碳灭火实验', '2分钟石灰水检验归纳', '1分钟用途解释'],
      fifteenMinuteOutline: ['2分钟用途导入', '2分钟预测性质', '6分钟灭火实验与追问', '3分钟石灰水检验', '2分钟迁移到气体性质学习'],
      interviewQuestions: ['为什么从灭火器情境导入二氧化碳性质？', '如何引导学生从蜡烛熄灭顺序得出密度较大的结论？', '学生只说“石灰水变白”时如何纠正？'],
      transferIdeas: [
        '迁移到氧气性质时，将“用途反推性质”换成“燃烧现象验证助燃性”。',
        '迁移到气体检验类课题时，保留“现象-检验方法-规范表达”的结构。',
        '必须调整实验安全提醒和现象关键词，避免所有气体性质都套用灭火逻辑。'
      ],
      designReasons: [
        '目标围绕“性质、用途、检验”三点展开，符合二氧化碳课题的知识结构。',
        '重点放在灭火和检验，是因为它们最适合片段教学中用实验快速呈现。',
        '难点不是记住性质，而是解释性质如何支撑用途。',
        '问题链从“为什么能灭火”到“怎样检验”，能自然形成性质应用闭环。',
        '追问熄灭顺序能让学生主动发现密度信息，而不是由教师直接告知。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_mass_conservation',
      title: '质量守恒定律',
      stage: '初中',
      grade: '九年级',
      lessonType: '规律建构课',
      designType: '证据推理型',
      coreTask: '通过实验和微观解释理解反应前后质量守恒。',
      teachingMainLine: '认知冲突 -> 密闭实验 -> 数据分析 -> 微观解释',
      keyPoint: '质量守恒定律的内容和适用条件。',
      difficultPoint: '用微观观点解释质量守恒。',
      firstQuestion: '化学反应后物质变了，质量也一定变了吗？',
      secondQuestion: '为什么密闭体系中反应前后总质量不变？'
    }),
    {
      textbookAnalysis: '“质量守恒定律”是学生从定性认识化学反应走向定量认识化学反应的关键内容，适合展示认知冲突、实验验证和微观解释。',
      textbookPosition: '人教版九年级上册第五单元“化学方程式”，前接化学反应现象，后续支撑化学方程式配平和计算。',
      followUpKnowledge: '后续可迁移到化学方程式书写、配平、根据化学方程式计算等内容。',
      priorKnowledge: '学生已经知道化学反应会生成新物质，也接触过称量和实验观察，但对开放体系中质量变化的原因理解不足。',
      commonMisconceptions: '认为有气体生成或逸出时质量就“不守恒”；也可能把实验装置中测得的质量变化直接等同于反应规律本身。',
      learningDifficulties: '理解宏观质量守恒背后的微观原因：原子种类、数目、质量在反应前后不变。',
      teachingGoals: [
        makeGoal('理解质量守恒定律的内容，能说明化学反应前后参加反应的各物质质量总和等于生成物质量总和。', '这是化学方程式学习的基础概念，也是规律建构课的核心结论。'),
        makeGoal('能从密闭体系实验和原子观点解释质量守恒。', '片段教学需要体现证据推理和宏微结合，而不是只背定律表述。')
      ],
      keyPoint: {
        content: '质量守恒定律的内容及密闭体系实验验证。',
        basis: '该内容直接支撑化学方程式配平，是本单元最核心的定量规律。',
        highlightingStrategy: '用“反应前后总质量是否改变”制造冲突，再用密闭实验数据强化结论。'
      },
      difficultPoint: {
        content: '从微观原子角度解释质量守恒，区分装置质量变化与反应规律。',
        reason: '学生容易受蜡烛燃烧、气体逸出等表面现象影响，误以为质量消失。',
        breakthroughStrategy: '将开放体系和密闭体系对比，追问“少掉的质量去了哪里”。'
      },
      teachingSteps: [
        {
          name: '认知冲突导入',
          duration: 2,
          teacherActivity: '提出蜡烛燃烧后变短、铁生锈后质量可能增加等现象，引导学生判断反应前后质量是否改变。',
          studentActivity: '根据生活经验作出猜想，发现不同现象会带来不同判断。',
          coreQuestion: '化学反应后物质变了，质量也一定变了吗？',
          expectedAnswer: '学生可能出现“变小、变大、不变”等不同猜想。',
          followUpQuestions: ['你判断的依据是什么？', '质量变化是反应本身导致的，还是物质进出体系导致的？'],
          designPurpose: '用矛盾经验形成探究需求，避免直接给出定律。',
          commonMistakes: '把眼睛看到的物质变少直接判断为质量不守恒。',
          interviewExpression: '我先制造认知冲突，是为了让学生带着问题进入实验验证。'
        },
        {
          name: '密闭实验验证',
          duration: 5,
          teacherActivity: '呈现密闭装置中反应前后称量数据，引导学生比较总质量是否变化。',
          studentActivity: '读取数据，比较反应前后质量，归纳质量守恒定律。',
          coreQuestion: '密闭体系中反应前后总质量有什么变化？',
          expectedAnswer: '反应前后总质量不变。',
          followUpQuestions: ['为什么要强调密闭体系？', '如果装置打开，数据可能怎样变化？'],
          designPurpose: '用可测量数据支撑规律建构，突出实验条件对结论判断的重要性。',
          commonMistakes: '忽略“参加反应”和“生成”的限定，把所有物质质量都混在一起说。',
          interviewExpression: '我把密闭体系作为实验条件重点强调，是为了帮助学生排除气体逸散造成的干扰。'
        },
        {
          name: '微观解释提升',
          duration: 3,
          teacherActivity: '用原子重新组合的图示或语言，引导学生解释质量为什么守恒。',
          studentActivity: '从原子种类、数目、质量不变三个角度解释宏观质量不变。',
          coreQuestion: '为什么化学反应前后质量总和不变？',
          expectedAnswer: '反应前后原子种类、数目、质量不变，只是重新组合。',
          followUpQuestions: ['分子变了吗？原子变了吗？', '这个解释如何帮助我们配平化学方程式？'],
          designPurpose: '把实验规律提升到微观本质，为化学方程式学习搭桥。',
          commonMistakes: '只说“物质没有消失”，没有落实到原子层面。',
          interviewExpression: '最后我用原子观点解释，是为了完成从宏观实验到微观本质的提升。'
        }
      ],
      questionChain: [
        {
          question: '化学反应后质量可能变大、变小还是不变？',
          level: '感知',
          purpose: '引出认知冲突和探究任务。',
          expectedAnswer: '学生会基于不同经验提出多种猜想。',
          followUp: '这些判断需要怎样的实验来验证？'
        },
        {
          question: '密闭体系中反应前后称量数据说明什么？',
          level: '分析',
          purpose: '用实验数据支持规律建构。',
          expectedAnswer: '反应前后总质量不变。',
          followUp: '为什么开放体系可能测得质量变化？'
        },
        {
          question: '从原子角度看，质量为什么守恒？',
          level: '概括',
          purpose: '建立宏微结合解释。',
          expectedAnswer: '原子种类、数目、质量不变，原子只是重新组合。',
          followUp: '这对化学方程式配平有什么启发？'
        }
      ],
      blackboardDesign: '质量守恒定律\n一、问题：反应前后质量变吗？\n二、证据：密闭体系称量 -> 总质量不变\n三、内容：参加反应的各物质质量总和 = 生成物质量总和\n四、本质：原子种类、数目、质量不变',
      teachingEvaluation: '评价学生能否说清“密闭体系”的意义，能否从原子角度解释质量守恒。',
      tenMinuteOutline: ['2分钟认知冲突', '5分钟密闭实验数据分析', '2分钟定律表述', '1分钟微观解释'],
      fifteenMinuteOutline: ['3分钟开放/密闭现象对比', '6分钟实验验证', '3分钟定律归纳', '3分钟微观解释和方程式迁移'],
      interviewQuestions: ['为什么质量守恒定律教学要强调密闭体系？', '学生认为蜡烛燃烧质量减少时如何引导？', '如何体现宏观实验和微观解释的结合？'],
      transferIdeas: [
        '迁移到化学方程式配平时，保留“原子种类和数目不变”的解释线。',
        '迁移到气体生成反应时，重点调整实验条件，引导学生关注体系边界。',
        '规律建构课都可采用“冲突-证据-规律-解释”的结构。'
      ],
      designReasons: [
        '目标聚焦定律内容和微观解释，符合规律建构课的核心任务。',
        '导入采用质量变大/变小的冲突，是为了让学生意识到经验判断不可靠。',
        '重点强调密闭实验，因为它能排除气体逸出等干扰，支撑规律得出。',
        '难点设为微观解释，是因为学生常能背定律但说不出为什么守恒。',
        '问题链从猜想到数据再到原子观点，符合学生认知递进。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_metal_properties',
      title: '金属的化学性质',
      stage: '初中',
      grade: '九年级',
      lessonType: '实验探究课',
      designType: '规律归纳型',
      coreTask: '比较金属反应现象，归纳金属活动性差异。',
      teachingMainLine: '生活现象 -> 对比实验 -> 活动性判断 -> 规律迁移',
      keyPoint: '金属与酸、盐溶液反应及活动性比较。',
      difficultPoint: '由实验现象推断金属活动性顺序。',
      firstQuestion: '为什么有的金属容易生锈，有的却比较稳定？',
      secondQuestion: '不同金属与酸反应快慢能说明什么？'
    }),
    {
      textbookAnalysis: '“金属的化学性质”是初中化学从单一物质性质学习走向物质比较和规律归纳的重要内容，适合训练对比实验和证据推理。',
      textbookPosition: '人教版九年级下册第八单元“金属和金属材料”，前接常见物质性质，后续支撑金属活动性顺序和置换反应应用。',
      followUpKnowledge: '后续可迁移到金属活动性顺序应用、置换反应判断、金属资源保护等内容。',
      priorKnowledge: '学生知道铁会生锈、铜较稳定，也学过酸和部分盐溶液，但不一定能从反应现象比较活动性。',
      commonMisconceptions: '容易认为反应越剧烈就一定越好，忽略变量控制；也容易把颜色变化、气泡多少等现象描述得不规范。',
      learningDifficulties: '将不同金属的反应现象转化为活动性强弱判断，并说明判断依据。',
      teachingGoals: [
        makeGoal('能通过金属与酸或盐溶液反应现象，认识常见金属化学性质。', '目标对应教材核心实验和金属活动性规律形成。'),
        makeGoal('能基于对比实验现象初步判断金属活动性强弱。', '规律归纳型片段教学需要展示学生从现象到规律的推理过程。')
      ],
      keyPoint: {
        content: '金属与酸、盐溶液反应现象及金属活动性比较。',
        basis: '这是理解金属活动性顺序和置换反应的基础。',
        highlightingStrategy: '用对比实验表格记录“是否反应、反应快慢、现象证据”，再归纳活动性。'
      },
      difficultPoint: {
        content: '由实验现象推断金属活动性顺序，并注意变量控制。',
        reason: '学生容易只看单个现象，缺少同条件比较意识。',
        breakthroughStrategy: '固定酸的浓度、金属大小等条件，用并列实验帮助学生公平比较。'
      },
      teachingSteps: [
        {
          name: '生活现象导入',
          duration: 2,
          teacherActivity: '呈现铁生锈、铜制品较稳定、铝制品耐腐蚀等生活现象，引出金属活泼性差异。',
          studentActivity: '根据生活经验猜测不同金属化学性质可能不同。',
          coreQuestion: '为什么有的金属容易生锈，有的却比较稳定？',
          expectedAnswer: '不同金属的化学性质、活动性可能不同。',
          followUpQuestions: ['生活现象能否直接说明活动性顺序？', '怎样设计公平的比较？'],
          designPurpose: '用真实情境引出比较任务，让学生意识到需要实验验证。',
          commonMistakes: '把耐腐蚀简单等同于“不反应”，忽略氧化膜等因素。',
          interviewExpression: '我用生活中的金属差异导入，是为了自然引出金属活动性比较的问题。'
        },
        {
          name: '对比实验探究',
          duration: 6,
          teacherActivity: '组织或呈现金属镁、锌、铁、铜与稀酸反应现象，引导学生比较气泡产生快慢。',
          studentActivity: '记录是否产生气泡、反应快慢，尝试排序金属活动性。',
          coreQuestion: '不同金属与酸反应快慢能说明什么？',
          expectedAnswer: '能反映金属活动性强弱，反应越明显通常活动性越强。',
          followUpQuestions: ['比较时哪些条件必须相同？', '铜几乎不反应说明什么？'],
          designPurpose: '通过对比实验建立“现象-活动性”的推理路径。',
          commonMistakes: '忽略金属大小、酸浓度等变量对反应快慢的影响。',
          interviewExpression: '我采用对比实验，是为了让学生在同条件比较中归纳金属活动性差异。'
        },
        {
          name: '规律归纳与迁移',
          duration: 2,
          teacherActivity: '板书活动性比较结论，并引导学生迁移到金属与盐溶液反应判断。',
          studentActivity: '用活动性强弱解释能否发生置换反应。',
          coreQuestion: '活动性强弱可以帮助我们判断哪些反应？',
          expectedAnswer: '可判断金属能否与酸反应、能否把较不活泼金属从盐溶液中置换出来。',
          followUpQuestions: ['铁能否置换硫酸铜中的铜？', '为什么不能只背顺序而不看证据？'],
          designPurpose: '把实验规律迁移到反应判断，体现规律学习价值。',
          commonMistakes: '机械背活动性顺序，不会用证据解释反应能否发生。',
          interviewExpression: '最后我把实验结论迁移到反应判断，是为了体现规律归纳后的应用价值。'
        }
      ],
      questionChain: [
        {
          question: '生活中不同金属稳定性为什么不同？',
          level: '感知',
          purpose: '从生活现象引出活动性差异。',
          expectedAnswer: '可能因为不同金属化学性质不同。',
          followUp: '这个猜想如何通过实验验证？'
        },
        {
          question: '同条件下不同金属与酸反应快慢说明什么？',
          level: '分析',
          purpose: '从对比现象推断活动性强弱。',
          expectedAnswer: '反应越明显，金属活动性通常越强。',
          followUp: '哪些实验条件要保持一致？'
        },
        {
          question: '金属活动性强弱能怎样用于判断反应？',
          level: '概括',
          purpose: '迁移到置换反应和盐溶液反应判断。',
          expectedAnswer: '活动性强的金属可置换活动性弱的金属。',
          followUp: '请举一个金属与盐溶液反应的例子。'
        }
      ],
      blackboardDesign: '金属的化学性质\n一、生活现象：稳定性不同\n二、对比实验：金属 + 酸 -> 气泡快慢\n三、活动性判断：Mg、Zn、Fe、Cu差异\n四、迁移：金属 + 盐溶液 -> 置换判断',
      teachingEvaluation: '评价学生是否能用实验现象说明活动性强弱，是否知道比较实验需要控制变量。',
      tenMinuteOutline: ['2分钟生活导入', '6分钟金属与酸对比实验', '1分钟活动性归纳', '1分钟迁移判断'],
      fifteenMinuteOutline: ['2分钟情境导入', '7分钟对比实验记录', '3分钟活动性顺序归纳', '3分钟迁移到盐溶液置换反应'],
      interviewQuestions: ['为什么金属性质适合用对比实验设计？', '学生只看气泡多少不考虑变量时如何引导？', '如何把活动性顺序讲得不是机械记忆？'],
      transferIdeas: [
        '迁移到酸碱中和反应时，可保留“现象证据-结论判断”，但要把对比快慢换成指示剂证据。',
        '迁移到氧气性质时，可保留实验现象归纳结构，但不需要活动性排序。',
        '规律归纳型课题要保留表格记录和对比分析，避免教师直接公布结论。'
      ],
      designReasons: [
        '目标设置强调对比实验和活动性判断，因为这是金属性质课题的核心能力。',
        '重点放在反应现象与活动性比较，能体现实验探究和规律归纳。',
        '难点设为由现象推断顺序，是因为学生常缺少控制变量和比较意识。',
        '导入用生活金属差异，可以让“为什么要比较金属”更自然。',
        '最后迁移到置换反应判断，能让规律不止停留在实验现象层面。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_neutralization',
      title: '酸和碱的中和反应',
      stage: '初中',
      grade: '九年级',
      lessonType: '实验探究课',
      designType: '证据寻找型',
      coreTask: '借助指示剂证明酸和碱发生反应。',
      teachingMainLine: '生活应用 -> 无明显现象 -> 指示剂证据 -> 本质表达',
      keyPoint: '中和反应的概念和证据寻找。',
      difficultPoint: '理解无明显现象反应如何寻找证据。',
      firstQuestion: '胃酸过多为什么可以服用含碱性成分的药物？',
      secondQuestion: '没有沉淀或气体时，怎样证明酸和碱反应了？'
    }),
    {
      textbookAnalysis: '“酸和碱的中和反应”是初中酸碱盐学习中由性质走向反应类型的重要内容，典型价值在于训练学生面对“无明显现象”时主动寻找证据。',
      textbookPosition: '人教版九年级下册第十单元“酸和碱”，前接酸和碱的性质，后续支撑盐的形成、酸碱应用和实验探究设计。',
      followUpKnowledge: '后续可迁移到无明显现象反应证明、酸碱滴定思想、生活中酸碱中和应用等内容。',
      priorKnowledge: '学生已了解酸碱能使指示剂变色，也知道胃酸过多、改良酸性土壤等生活情境。',
      commonMisconceptions: '认为没有气体、沉淀或明显颜色变化就没有反应；或把指示剂变色误认为指示剂参与生成盐和水。',
      learningDifficulties: '理解指示剂只是帮助观察酸碱性变化的证据工具，而不是中和反应的本质。',
      teachingGoals: [
        makeGoal('理解酸和碱反应生成盐和水，能说出中和反应的基本含义。', '该目标对应本课核心概念，是后续酸碱应用的基础。'),
        makeGoal('能借助指示剂变化证明酸碱发生反应，形成寻找证据的实验意识。', '无明显现象反应是面试中很能体现探究设计能力的内容。')
      ],
      keyPoint: {
        content: '中和反应的概念，以及用指示剂寻找反应证据。',
        basis: '概念本身和证据寻找共同构成本课的教学核心。',
        highlightingStrategy: '围绕“没有明显现象如何证明反应发生”组织问题链和实验。'
      },
      difficultPoint: {
        content: '理解无明显现象反应的证据设计，区分现象、证据和反应本质。',
        reason: '学生常依赖沉淀、气体等显性现象判断反应，对酸碱性变化证据认识不足。',
        breakthroughStrategy: '先制造“看不见”的困惑，再用酚酞颜色变化作为证据支架。'
      },
      teachingSteps: [
        {
          name: '生活应用导入',
          duration: 2,
          teacherActivity: '呈现胃酸过多服用含碱性成分药物、熟石灰改良酸性土壤等情境，引出酸和碱能否反应的问题。',
          studentActivity: '联系生活经验，猜测酸和碱之间可能发生反应。',
          coreQuestion: '胃酸过多为什么可以服用含碱性成分的药物？',
          expectedAnswer: '碱性物质可能与胃酸发生反应，使酸性减弱。',
          followUpQuestions: ['酸和碱混合一定能看见明显现象吗？', '怎样证明它们真的发生了反应？'],
          designPurpose: '从真实应用出发，让中和反应的学习有问题来源。',
          commonMistakes: '只说“酸碱抵消”，不能用化学语言说明反应。',
          interviewExpression: '我从胃酸过多情境导入，是为了让学生先感受到中和反应的生活价值。'
        },
        {
          name: '指示剂证据探究',
          duration: 6,
          teacherActivity: '向氢氧化钠溶液中滴加酚酞，再逐滴加入稀盐酸，引导学生观察红色逐渐褪去。',
          studentActivity: '观察颜色变化，分析酸碱性变化与反应发生之间的关系。',
          coreQuestion: '没有沉淀或气体时，怎样证明酸和碱反应了？',
          expectedAnswer: '可借助酚酞等指示剂，颜色变化说明溶液酸碱性发生改变，从而证明反应发生。',
          followUpQuestions: ['酚酞的作用是什么？', '颜色褪去能直接等同于生成盐和水吗？'],
          designPurpose: '让学生体验“借助工具寻找证据”的实验思路。',
          commonMistakes: '把酚酞当作反应物，或只说颜色变化不解释证据意义。',
          interviewExpression: '我用酚酞颜色变化作为证据，是为了突破无明显现象反应难以判断的问题。'
        },
        {
          name: '概念归纳与应用迁移',
          duration: 2,
          teacherActivity: '归纳酸和碱反应生成盐和水，板书中和反应表达，并回到生活应用解释。',
          studentActivity: '用“酸 + 碱 -> 盐 + 水”概括中和反应，并解释生活实例。',
          coreQuestion: '中和反应的本质结论怎样表达？',
          expectedAnswer: '酸和碱作用生成盐和水的反应叫中和反应。',
          followUpQuestions: ['所有酸碱混合都刚好中性吗？', '生活应用中利用的是哪个反应思路？'],
          designPurpose: '把证据探究收束为概念表达，并完成从课堂到生活的迁移。',
          commonMistakes: '误以为中和反应后溶液一定呈中性。',
          interviewExpression: '最后我回扣生活情境，是为了体现从应用到概念再回到应用的闭环。'
        }
      ],
      questionChain: [
        {
          question: '生活中为什么会用碱性物质处理酸性问题？',
          level: '感知',
          purpose: '引出酸碱反应的真实需求。',
          expectedAnswer: '碱性物质可能减弱酸性。',
          followUp: '这是不是说明酸和碱发生了反应？'
        },
        {
          question: '酸和碱混合没有明显现象时，怎样寻找证据？',
          level: '分析',
          purpose: '建立指示剂作为证据工具的思路。',
          expectedAnswer: '借助酚酞等指示剂观察酸碱性变化。',
          followUp: '指示剂变化说明了什么，不说明什么？'
        },
        {
          question: '如何用化学语言概括中和反应？',
          level: '概括',
          purpose: '形成规范概念表达。',
          expectedAnswer: '酸和碱作用生成盐和水的反应叫中和反应。',
          followUp: '反应后溶液一定中性吗？'
        }
      ],
      blackboardDesign: '酸和碱的中和反应\n一、问题：无明显现象，如何证明反应？\n二、证据：酚酞变红 -> 滴加酸后褪色\n三、概念：酸 + 碱 -> 盐 + 水\n四、应用：胃酸处理、改良酸性土壤',
      teachingEvaluation: '评价学生能否说清指示剂的证据作用，能否避免“中和后一定中性”的误解。',
      tenMinuteOutline: ['2分钟生活情境导入', '6分钟酚酞证据实验', '1分钟概念归纳', '1分钟生活应用迁移'],
      fifteenMinuteOutline: ['2分钟生活问题', '3分钟提出无明显现象困惑', '6分钟指示剂实验和追问', '2分钟概念归纳', '2分钟应用迁移和误区澄清'],
      interviewQuestions: ['为什么中和反应教学要突出“寻找证据”？', '学生说没有现象就是没反应时如何引导？', '如何解释中和反应后不一定呈中性？'],
      transferIdeas: [
        '迁移到二氧化碳与水反应时，可保留“无明显现象-借助指示剂-证据判断”的结构。',
        '迁移到离子反应时，可把指示剂证据换成沉淀、气体或弱电解质生成证据。',
        '必须调整证据工具，不能把所有无明显现象都简单套用酚酞。'
      ],
      designReasons: [
        '目标同时关注概念和证据寻找，因为本课难点不在背定义，而在证明反应发生。',
        '导入使用胃酸情境，能让中和反应从生活需求自然进入化学解释。',
        '重点设置为指示剂证据，是因为它最能体现实验探究课的教学价值。',
        '难点设置为无明显现象判断，符合学生“看见才算反应”的常见认知。',
        '追问“指示剂说明什么、不说明什么”，能防止学生把现象直接当成本质。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_ion_reaction',
      title: '离子反应',
      stage: '高中',
      grade: '高一',
      lessonType: '概念形成课',
      designType: '宏微结合型',
      coreTask: '从溶液反应现象认识离子反应的本质。',
      teachingMainLine: '宏观现象 -> 微粒分析 -> 本质概括 -> 条件判断',
      keyPoint: '离子反应的本质和发生条件。',
      difficultPoint: '从宏观沉淀现象抽象到离子层面。',
      firstQuestion: '两种澄清溶液混合后为什么会产生沉淀？',
      secondQuestion: '真正发生变化的是哪些微粒？'
    }),
    {
      textbookAnalysis: '“离子反应”是高中化学从宏观反应现象走向微观粒子观的重要概念课，能集中体现宏观辨识、微观探析和证据推理。',
      textbookPosition: '人教版高中化学必修第一册离子反应相关内容，前接电解质、电离，后续支撑离子方程式书写和离子共存判断。',
      followUpKnowledge: '后续可迁移到离子方程式、离子共存、酸碱盐反应本质和溶液中微粒分析。',
      priorKnowledge: '学生已学过初中复分解反应、酸碱盐性质，并初步了解电解质在水溶液中能电离。',
      commonMisconceptions: '容易把化学方程式中的所有物质都看作实际反应微粒；也容易认为所有离子混合都会发生反应。',
      learningDifficulties: '从沉淀、气体等宏观现象抽象到实际参加反应的离子，并理解旁观离子不发生变化。',
      teachingGoals: [
        makeGoal('理解离子反应是在溶液中离子之间发生的反应，能从宏观现象追溯到微观粒子变化。', '该目标体现高中化学宏微结合的核心要求。'),
        makeGoal('能初步判断离子反应发生的条件，如生成沉淀、气体或弱电解质。', '发生条件是后续离子方程式和离子共存判断的基础。')
      ],
      keyPoint: {
        content: '离子反应的本质和发生条件。',
        basis: '本质理解决定学生能否正确书写离子方程式和判断离子共存。',
        highlightingStrategy: '用“哪些离子变了，哪些离子没变”作为核心追问。'
      },
      difficultPoint: {
        content: '从宏观沉淀现象抽象到离子层面，识别实际参加反应的离子。',
        reason: '学生初学时容易停留在物质名称和化学方程式层面，不会分析溶液中的真实微粒。',
        breakthroughStrategy: '用硫酸钠与氯化钡反应，逐步列出混合前后离子，圈出真正变化的Ba2+和SO4 2-。'
      },
      teachingSteps: [
        {
          name: '宏观现象导入',
          duration: 3,
          teacherActivity: '呈现硫酸钠溶液与氯化钡溶液混合产生白色沉淀的实验现象，引导学生提出微观问题。',
          studentActivity: '观察两种澄清溶液混合后出现沉淀，思考沉淀来自哪里。',
          coreQuestion: '两种澄清溶液混合后为什么会产生沉淀？',
          expectedAnswer: '溶液中的某些微粒结合生成了难溶物。',
          followUpQuestions: ['混合前溶液中有哪些微粒？', '沉淀可能由哪些离子结合形成？'],
          designPurpose: '用强烈宏观现象引出微观粒子分析需求。',
          commonMistakes: '只说两种物质反应了，不分析溶液中的离子。',
          interviewExpression: '我先呈现沉淀现象，是为了让学生从宏观事实自然追问微观本质。'
        },
        {
          name: '微粒变化分析',
          duration: 8,
          teacherActivity: '引导学生写出混合前的Na+、SO4 2-、Ba2+、Cl-，再分析混合后BaSO4沉淀生成。',
          studentActivity: '比较反应前后离子变化，识别Ba2+和SO4 2-实际参加反应，Na+和Cl-为旁观离子。',
          coreQuestion: '真正发生变化的是哪些微粒？',
          expectedAnswer: 'Ba2+和SO4 2-结合生成BaSO4沉淀，Na+和Cl-没有发生本质变化。',
          followUpQuestions: ['Na+和Cl-为什么可以删去？', '这和完整化学方程式有什么区别？'],
          designPurpose: '帮助学生从化学方程式层面过渡到离子方程式层面。',
          commonMistakes: '把所有离子都写进净反应，不能区分参加反应离子和旁观离子。',
          interviewExpression: '我通过圈画真正变化的离子，帮助学生理解离子反应的本质。'
        },
        {
          name: '条件归纳与迁移',
          duration: 4,
          teacherActivity: '归纳离子反应发生条件：生成沉淀、气体或弱电解质，并提供新情境让学生判断。',
          studentActivity: '根据是否生成沉淀、气体或水等弱电解质判断离子反应是否发生。',
          coreQuestion: '什么情况下溶液中的离子能发生反应？',
          expectedAnswer: '当离子结合生成沉淀、气体或弱电解质时，反应可以发生。',
          followUpQuestions: ['如果混合后没有沉淀、气体或弱电解质生成，会怎样？', '这个判断能用于离子共存吗？'],
          designPurpose: '把个例上升为发生条件，为后续离子方程式和离子共存学习铺垫。',
          commonMistakes: '机械背条件，不会回到具体离子进行判断。',
          interviewExpression: '最后我把个例提升为发生条件，是为了完成从现象到本质再到迁移应用的闭环。'
        }
      ],
      questionChain: [
        {
          question: '两种澄清溶液混合后出现白色沉淀，宏观上说明什么？',
          level: '感知',
          purpose: '引出离子反应现象。',
          expectedAnswer: '有新物质生成，可能发生了反应。',
          followUp: '这个新物质由哪些微粒形成？'
        },
        {
          question: '混合前后哪些离子真正发生了变化？',
          level: '分析',
          purpose: '识别实际参加反应的离子。',
          expectedAnswer: 'Ba2+和SO4 2-结合生成BaSO4沉淀。',
          followUp: 'Na+和Cl-为什么叫旁观离子？'
        },
        {
          question: '离子反应发生的一般条件是什么？',
          level: '概括',
          purpose: '从个例上升到规律。',
          expectedAnswer: '生成沉淀、气体或弱电解质。',
          followUp: '这个规律如何用于判断离子共存？'
        }
      ],
      blackboardDesign: '离子反应\n一、宏观：澄清溶液混合 -> 白色沉淀\n二、微观：Ba2+ + SO4 2- -> BaSO4↓\n三、旁观离子：Na+、Cl-\n四、发生条件：沉淀、气体、弱电解质',
      teachingEvaluation: '评价学生能否从完整反应中识别真正变化的离子，能否说出旁观离子和发生条件。',
      tenMinuteOutline: ['2分钟沉淀现象导入', '5分钟离子变化分析', '2分钟净离子表达', '1分钟发生条件归纳'],
      fifteenMinuteOutline: ['3分钟宏观实验现象', '7分钟微粒变化拆解', '2分钟旁观离子辨析', '3分钟发生条件和迁移判断'],
      interviewQuestions: ['为什么离子反应教学要从宏观现象进入微观分析？', '学生不会区分旁观离子时如何引导？', '如何避免把离子方程式教学变成机械删减？'],
      transferIdeas: [
        '迁移到酸碱中和本质时，可保留“宏观现象-微粒变化-本质表达”，把核心微粒换成H+和OH-。',
        '迁移到离子共存题时，保留“是否生成沉淀、气体、弱电解质”的判断结构。',
        '必须调整离子组合和证据现象，不能只套用BaSO4沉淀例子。'
      ],
      designReasons: [
        '目标突出宏微结合，因为离子反应的难点不在现象，而在真实微粒变化。',
        '选择沉淀实验作为导入，是因为现象明显，便于学生产生微观追问。',
        '重点设为本质和条件，直接服务于后续离子方程式和离子共存。',
        '难点设为旁观离子辨析，是因为学生容易把完整方程式机械删改。',
        '问题链从沉淀现象到微粒变化再到发生条件，体现高中化学的认知递进。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_redox',
      title: '氧化还原反应',
      stage: '高中',
      grade: '高一',
      lessonType: '概念形成课',
      designType: '概念辨析型',
      coreTask: '从化合价变化理解氧化还原反应。',
      teachingMainLine: '旧知回顾 -> 化合价变化 -> 电子转移 -> 概念判断',
      keyPoint: '氧化还原反应与化合价升降的关系。',
      difficultPoint: '电子转移方向与化合价变化的对应。',
      firstQuestion: '铁生锈和铜被加热变黑有什么共同点？',
      secondQuestion: '化合价变化怎样帮助判断氧化还原反应？'
    }),
    {
      textbookAnalysis: '“氧化还原反应”是高中化学从得氧失氧表层认识走向化合价变化和电子转移本质认识的关键概念，是元素观和反应观的重要支点。',
      textbookPosition: '人教版高中化学必修第一册氧化还原反应相关内容，前接初中氧化反应和化合价，后续支撑电化学、金属冶炼和反应方程式分析。',
      followUpKnowledge: '后续可迁移到氧化剂还原剂判断、电子转移表示、电化学原理和陌生氧化还原方程式分析。',
      priorKnowledge: '学生已知道燃烧、金属生锈等氧化现象，也会初步计算元素化合价，但对化合价变化与电子转移关系不稳定。',
      commonMisconceptions: '容易把氧化还原反应等同于有氧参加的反应；也容易混淆“化合价升高是氧化反应”和“物质作还原剂”。',
      learningDifficulties: '建立“化合价升降-电子得失-氧化还原角色”之间的一一对应关系。',
      teachingGoals: [
        makeGoal('能从化合价升降判断氧化还原反应，理解氧化反应和还原反应同时发生。', '该目标对应高中阶段氧化还原概念的核心判断方法。'),
        makeGoal('能初步用电子转移解释化合价变化，并辨析氧化剂、还原剂。', '电子转移是概念本质，也是后续电化学学习的基础。')
      ],
      keyPoint: {
        content: '依据化合价升降判断氧化还原反应，并理解氧化与还原同时发生。',
        basis: '化合价变化是学生在片段教学中最可操作、最可评价的判断抓手。',
        highlightingStrategy: '用典型反应标出化合价变化，板书“升失氧、降得还”的对应关系。'
      },
      difficultPoint: {
        content: '电子转移方向、化合价变化和氧化剂/还原剂角色之间的对应。',
        reason: '学生容易背口诀，但不能解释谁失电子、谁得电子、谁表现氧化性或还原性。',
        breakthroughStrategy: '把一个反应拆成“元素化合价变化-电子得失-反应角色”三列表格。'
      },
      teachingSteps: [
        {
          name: '现象与旧知导入',
          duration: 3,
          teacherActivity: '呈现铁生锈、铜与氧气反应等熟悉现象，引导学生回顾初中“氧化反应”认识。',
          studentActivity: '说出现象和已有判断，发现有些反应可从得氧角度解释。',
          coreQuestion: '铁生锈和铜被加热变黑有什么共同点？',
          expectedAnswer: '都与氧气反应，发生了氧化反应。',
          followUpQuestions: ['没有氧参加的反应也可能是氧化还原反应吗？', '仅从得氧失氧判断够不够？'],
          designPurpose: '从旧知进入，制造从初中表层认识到高中本质认识的升级需求。',
          commonMistakes: '认为只要没有氧气参加就不是氧化还原反应。',
          interviewExpression: '我用初中熟悉的氧化现象导入，是为了让学生感受到概念需要进一步发展。'
        },
        {
          name: '化合价变化判断',
          duration: 7,
          teacherActivity: '选取有无氧参加的典型反应，引导学生标化合价并比较反应前后变化。',
          studentActivity: '计算并标注元素化合价，判断哪些元素化合价升高或降低。',
          coreQuestion: '化合价变化怎样帮助判断氧化还原反应？',
          expectedAnswer: '有元素化合价升降的反应属于氧化还原反应，升降同时发生。',
          followUpQuestions: ['化合价只升不降可能吗？', '升高和降低分别对应什么过程？'],
          designPurpose: '把抽象概念转化为可操作的判断方法，形成概念辨析支架。',
          commonMistakes: '只找一个元素化合价变化，忽略升降必须同时存在。',
          interviewExpression: '我让学生亲自标化合价，是为了让判断依据从记忆转向证据。'
        },
        {
          name: '电子转移与角色归纳',
          duration: 5,
          teacherActivity: '用“化合价升高-失电子-被氧化-作还原剂”和“化合价降低-得电子-被还原-作氧化剂”整理对应关系。',
          studentActivity: '根据化合价变化判断电子得失和氧化剂、还原剂角色。',
          coreQuestion: '化合价升降背后的本质是什么？',
          expectedAnswer: '本质是电子转移，失电子化合价升高，得电子化合价降低。',
          followUpQuestions: ['谁失电子，谁的化合价升高？', '为什么氧化剂自身被还原？'],
          designPurpose: '从判断方法提升到反应本质，完成概念体系建构。',
          commonMistakes: '混淆氧化剂和被氧化的物质，口诀会背但不会对应到具体元素。',
          interviewExpression: '最后我用对应关系表收束，是为了帮助学生把口诀转化为可迁移的判断方法。'
        }
      ],
      questionChain: [
        {
          question: '初中学过的氧化反应能否解释所有氧化还原反应？',
          level: '感知',
          purpose: '引出概念升级需求。',
          expectedAnswer: '不能，有些反应没有氧参加也属于氧化还原反应。',
          followUp: '那需要寻找什么新的判断依据？'
        },
        {
          question: '反应前后元素化合价发生了怎样的变化？',
          level: '分析',
          purpose: '建立化合价升降判断方法。',
          expectedAnswer: '有元素化合价升高，也有元素化合价降低。',
          followUp: '升高和降低为什么必须同时发生？'
        },
        {
          question: '化合价升降和电子得失、氧化剂还原剂怎样对应？',
          level: '概括',
          purpose: '形成概念体系。',
          expectedAnswer: '升失氧、降得还；得电子者作氧化剂，失电子者作还原剂。',
          followUp: '能否用一个具体反应说明？'
        }
      ],
      blackboardDesign: '氧化还原反应\n一、判断依据：元素化合价有升有降\n二、本质：电子转移\n三、对应关系：升高 -> 失电子 -> 被氧化 -> 还原剂\n四、降低 -> 得电子 -> 被还原 -> 氧化剂',
      teachingEvaluation: '评价学生能否基于化合价变化判断反应类型，能否说明电子得失和氧化剂、还原剂角色。',
      tenMinuteOutline: ['2分钟旧知导入', '5分钟化合价变化判断', '2分钟电子转移对应', '1分钟角色辨析'],
      fifteenMinuteOutline: ['3分钟旧知冲突', '6分钟标化合价和判断', '3分钟电子转移解释', '3分钟氧化剂还原剂辨析和迁移'],
      interviewQuestions: ['为什么氧化还原反应不能只从得氧失氧角度讲？', '学生混淆氧化剂和还原剂时如何引导？', '如何让口诀不变成机械记忆？'],
      transferIdeas: [
        '迁移到原电池时，保留“电子转移”主线，把抽象电子得失转化为外电路电子流动。',
        '迁移到陌生方程式判断时，保留“标化合价-找升降-定角色”的三步结构。',
        '必须调整反应例子，确保既有无氧反应，也有典型化合价变化。'
      ],
      designReasons: [
        '目标突出化合价和电子转移，是因为这是高中氧化还原概念的核心升级。',
        '导入从得氧失氧开始，可以降低门槛，同时自然引出原有判断的局限。',
        '重点设为化合价升降，因为它是学生最容易操作的判断依据。',
        '难点设为电子转移和角色对应，因为学生容易背口诀但不会解释。',
        '问题链按“旧知不足-新依据-本质解释”递进，符合概念形成课逻辑。'
      ]
    }
  ),
  withDetails(
    makeTemplate({
      id: 'template_primary_cell',
      title: '原电池',
      stage: '高中',
      grade: '高二',
      lessonType: '实验探究课',
      designType: '模型建构型',
      coreTask: '通过实验认识化学能转化为电能的装置条件。',
      teachingMainLine: '实验现象 -> 电子流动 -> 装置条件 -> 模型建构',
      keyPoint: '原电池工作原理和构成条件。',
      difficultPoint: '理解电子流向、离子移动与能量转化。',
      firstQuestion: '化学反应产生的能量能不能直接变成电能？',
      secondQuestion: '一个能工作的原电池需要满足哪些条件？'
    }),
    {
      textbookAnalysis: '“原电池”是学生把氧化还原反应中的电子转移与能量转化联系起来的典型模型建构课，是电化学学习的起点。',
      textbookPosition: '人教版高中化学选择性必修或必修相关电化学内容，前接氧化还原反应，后续支撑化学电源、电解池和金属腐蚀防护。',
      followUpKnowledge: '后续可迁移到常见化学电源、原电池电极反应式、金属腐蚀和电解池原理。',
      priorKnowledge: '学生已经理解氧化还原反应中存在电子转移，也知道电流与电子定向移动有关。',
      commonMisconceptions: '容易认为只要两种金属插入溶液就能形成原电池；也容易把电子流向和电流方向、离子移动方向混淆。',
      learningDifficulties: '将看不见的电子转移、离子移动和宏观电流现象整合成原电池工作模型。',
      teachingGoals: [
        makeGoal('理解原电池能将化学能转化为电能，能说出形成原电池的基本条件。', '该目标对应原电池模型的核心认识。'),
        makeGoal('能结合锌铜原电池分析电子流向、电极反应和离子移动。', '工作原理是后续电化学题目分析的基础。')
      ],
      keyPoint: {
        content: '原电池的构成条件、电子流向和能量转化关系。',
        basis: '这三点共同构成原电池模型，是学生后续分析电化学问题的基础。',
        highlightingStrategy: '用锌铜原电池示意图标出负极、正极、电子流向和离子移动。'
      },
      difficultPoint: {
        content: '电子流向、离子移动和电极反应之间的协调关系。',
        reason: '学生看不见微观粒子移动，容易把外电路、内电路和电极反应割裂理解。',
        breakthroughStrategy: '用“锌失电子-电子经导线流向铜-溶液中离子定向移动维持电荷平衡”串成完整故事线。'
      },
      teachingSteps: [
        {
          name: '实验现象导入',
          duration: 3,
          teacherActivity: '展示锌片、铜片和电解质溶液连接电流计后指针偏转的现象，提出能量转化问题。',
          studentActivity: '观察电流计偏转，思考化学反应为何能产生电流。',
          coreQuestion: '化学反应产生的能量能不能直接变成电能？',
          expectedAnswer: '可以，通过特定装置使电子定向移动形成电流。',
          followUpQuestions: ['如果没有导线连接会怎样？', '电流计偏转说明了什么？'],
          designPurpose: '用可观察现象建立“化学反应-电流”的联系。',
          commonMistakes: '只关注电流计偏转，不思考电子从哪里来、往哪里去。',
          interviewExpression: '我用电流计偏转导入，是为了让学生看到化学能转化为电能的证据。'
        },
        {
          name: '工作原理分析',
          duration: 8,
          teacherActivity: '以锌铜原电池为例，引导学生分析锌失电子、铜极得电子相关过程，标出电子流向。',
          studentActivity: '判断负极和正极，说明电子从锌经导线流向铜，并理解溶液中离子移动维持电荷平衡。',
          coreQuestion: '原电池中电子为什么会定向流动？',
          expectedAnswer: '锌发生氧化反应失电子，电子经外电路流向正极，形成电流。',
          followUpQuestions: ['电子能不能在溶液中流动？', '溶液中的离子移动有什么作用？'],
          designPurpose: '把氧化还原反应中的电子转移转化为可描述的电路模型。',
          commonMistakes: '认为电子穿过溶液移动，或把正负极判断只靠金属名称记忆。',
          interviewExpression: '我用箭头标出电子流向，是为了把看不见的微观过程可视化。'
        },
        {
          name: '条件归纳与模型建构',
          duration: 4,
          teacherActivity: '归纳形成原电池的条件：自发氧化还原反应、两个电极、电解质溶液、闭合回路，并回扣模型图。',
          studentActivity: '根据条件判断给定装置能否构成原电池，说明缺少条件会导致什么结果。',
          coreQuestion: '一个能工作的原电池需要满足哪些条件？',
          expectedAnswer: '需要能自发发生氧化还原反应的两个电极、电解质溶液和闭合回路。',
          followUpQuestions: ['没有闭合回路会发生什么？', '两极材料相同一定不能工作吗？'],
          designPurpose: '从个例提升为装置模型，训练学生迁移判断能力。',
          commonMistakes: '只背“四个条件”，不会结合具体装置解释是否能产生电流。',
          interviewExpression: '最后我归纳条件，是为了让学生从锌铜个例上升到原电池模型。'
        }
      ],
      questionChain: [
        {
          question: '电流计偏转说明装置中发生了什么？',
          level: '感知',
          purpose: '由实验现象引出能量转化。',
          expectedAnswer: '装置产生了电流，化学能可能转化为电能。',
          followUp: '电流和电子移动有什么关系？'
        },
        {
          question: '锌铜原电池中电子从哪里流向哪里？',
          level: '分析',
          purpose: '建立工作原理模型。',
          expectedAnswer: '电子从锌极经导线流向铜极。',
          followUp: '溶液中是否有电子通过？'
        },
        {
          question: '形成原电池需要哪些基本条件？',
          level: '概括',
          purpose: '从具体装置上升为模型。',
          expectedAnswer: '需要自发氧化还原反应、两个电极、电解质溶液和闭合回路。',
          followUp: '给一个装置，如何判断它能否工作？'
        }
      ],
      blackboardDesign: '原电池\n一、现象：电流计偏转\n二、本质：氧化还原反应中的电子定向转移\n三、锌铜原电池：Zn失电子 -> 导线 -> Cu极\n四、条件：两极、电解质溶液、闭合回路、自发氧化还原反应',
      teachingEvaluation: '评价学生能否画出电子流向，能否用构成条件判断装置是否为原电池。',
      tenMinuteOutline: ['2分钟电流计现象导入', '5分钟锌铜原电池原理分析', '2分钟构成条件归纳', '1分钟装置判断'],
      fifteenMinuteOutline: ['3分钟实验现象', '7分钟电子流向和离子移动分析', '3分钟条件归纳', '2分钟模型迁移判断'],
      interviewQuestions: ['为什么原电池适合用模型建构方式教学？', '学生认为电子在溶液中流动时如何纠正？', '如何区分电子流向、电流方向和离子移动？'],
      transferIdeas: [
        '迁移到化学电源时，保留“氧化还原反应-电子流动-能量转化”的模型。',
        '迁移到金属腐蚀时，可用原电池模型解释电化学腐蚀中的正负极过程。',
        '必须调整具体电极材料和电解质，不能只背锌铜原电池。'
      ],
      designReasons: [
        '目标围绕装置条件和工作原理，因为这是原电池模型的核心。',
        '导入选择电流计偏转，是因为它能直接提供化学能转化为电能的宏观证据。',
        '重点设为电子流向和构成条件，服务于后续电化学装置判断。',
        '难点设为电子、离子和电极反应的协调关系，因为学生容易把外电路和内电路割裂。',
        '问题链从现象到电子流向再到构成条件，符合模型建构课的认知路径。'
      ]
    }
  )
]
