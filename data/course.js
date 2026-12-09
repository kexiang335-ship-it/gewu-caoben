/* 中兽医学课堂内容模型：知识点教学卡 + 原创客观题库 + 试卷蓝图。
   题目均为原创教学题，参考章节仅作教师核对线索；不含教材 OCR 全文与临床处方。 */
window.COURSE_DATA = {
  schema: 2,
  title: '中兽医学课堂',
  subtitle: '从整体观到辨证推理的入门课',
  intro: '七个知识点，一条完整学习闭环：先诊断先修，再读教学卡，跟做例题，完成独立练习，最后用整卷考试检验。做错的题会自动进入错题本，并按知识点累计掌握度。',
  sourceNote: '课程结构参考刘钟杰、许剑琴主编《中兽医学》第四版及本地讲义。教学文字、例题与练习均为重新编写；教材 OCR 仅供本地备课核对。',
  masteryRule: '掌握度采用透明规则：最近 5 次独立作答正确率不低于 80%，其中至少 1 道中高难度题答对，且提示不超过 1 次。数据不足时显示“观察中”，不做黑箱推断。',
  modules: [
    { id: 'm1', title: '一、认识中兽医学', lessons: ['intro', 'yinyang'] },
    { id: 'm2', title: '二、建立理论框架', lessons: ['zangfu', 'qixue'] },
    { id: 'm3', title: '三、从观察到辨证', lessons: ['sizhen', 'bagang'] },
    { id: 'm4', title: '四、应用与边界', lessons: ['safety'] }
  ],
  lessons: [
    {
      id: 'intro',
      title: '整体观与辨证论治',
      short: '先分清症状、证与疾病，再谈判断。',
      minutes: 25,
      source: '教材绪论；本地讲义第 1–2 页',
      goals: [
        '区分“症状”“证”和“疾病”三个层次',
        '说明整体观为什么要求同时记录动物、环境与时间',
        '在信息不足时明确说出还缺什么'
      ],
      prerequisites: { lessonId: null, questionIds: [] },
      concepts: [
        {
          heading: '先看整体，再看局部',
          text: '中兽医学把动物的状态放在生活环境、季节、饲养管理和身体各系统的联系中理解。课堂讨论时，先收集观察资料，再尝试组织解释；观察和解释要分开放。',
          misconception: '常见误解：把“整体观”理解成只看整体、不看局部。它要求的是把局部放回整体背景，而不是跳过局部检查。'
        },
        {
          heading: '证是阶段性的判断',
          text: '同一疾病在不同阶段可能表现不同；相似的症状也可能来自不同原因。辨证是对某一阶段线索的归纳，不等于仅凭一个表现给出诊断，更不是给动物贴一个终身标签。',
          misconception: '常见误解：把“证”当成疾病名称，或认为一次辨证结果永远不变。'
        }
      ],
      example: {
        title: '三步分类：症状、证、疾病',
        stem: '课堂给出三张卡片：“咳嗽”“肺热证”“呼吸道疾病”。请把它们分别放入症状、证、疾病三栏，并说明理由。',
        steps: [
          { label: '第一步', text: '先找可以直接观察或由饲主描述的表现。“咳嗽”是表现，放入症状栏。' },
          { label: '第二步', text: '再看哪一项是对一组线索的阶段归纳。“肺热证”需要多个表现支持，放入证栏。' },
          { label: '第三步', text: '最后找疾病名称。“呼吸道疾病”是疾病大类，放入疾病栏。' },
          { label: '第四步', text: '追问：只知道咳嗽，还缺哪些信息？至少补充持续时间、伴随表现、环境与饲养变化。' }
        ],
        takeaway: '分类不是终点。能说清“还缺什么”，比抢先把卡片放进证栏更重要。'
      },
      variant: {
        stem: '把卡片换成“夜间干咳、白天减轻”“肺阴虚证”“犬窝咳”。分类会变吗？',
        prompt: '先独立分类，再说明哪一张卡片最需要补充信息才能判断。',
        note: '变式只改表面材料，不改变“症状—证—疾病”的三层结构。'
      },
      practice: ['q_intro_3', 'q_intro_4', 'q_intro_5'],
      commonErrors: [
        { sign: '看到“咳嗽”就写“肺热证”', cause: '把单一症状直接当成证', fix: '补问持续时间、伴随表现、环境与饲养变化，再讨论证。' },
        { sign: '把证型写成终身标签', cause: '忽略证的阶段性', fix: '在记录中写明观察日期与本次判断依据。' },
        { sign: '只记录动物，不记录环境', cause: '整体观只停留在口号', fix: '四栏记录：动物、环境、饲养、时间。' }
      ],
      masteryStandard: '能连续区分症状、证、疾病三类信息，并在案例题中列出至少两项待补充资料。',
      next: 'yinyang',
      teacherNote: '先让学生独立分类，再追问：如果只知道咳嗽，还缺哪些信息？强调课堂分类不代替临床诊断。'
    },
    {
      id: 'yinyang',
      title: '阴阳与五行：分类工具',
      short: '把阴阳当动态比较，把五行当关系模型。',
      minutes: 30,
      source: '教材第一章；本地讲义第 2–6 页',
      goals: [
        '用相对、动态的方式解释阴阳',
        '把五行理解为关系模型而非固定器官清单',
        '说明传统模型不能替代现代检查'
      ],
      prerequisites: { lessonId: 'intro', questionIds: ['q_intro_1'] },
      concepts: [
        {
          heading: '阴阳是相对的',
          text: '寒与热、动与静等可以作为比较线索。阴阳不是给动物贴一次就不变的标签，判断必须说明比较对象和观察情境：和什么比、在什么时间比、依据哪些表现。',
          misconception: '常见误解：把阴阳当成两个固定属性，忽略参照物与时间。'
        },
        {
          heading: '五行用于整理关系',
          text: '木、火、土、金、水是传统理论中的分类与关系框架。学习时先掌握相生、相克的方向，再讨论这一框架如何帮助提出问题，同时承认它不能替代现代生理检测。',
          misconception: '常见误解：把五行当成五个器官的固定清单，或把关系模型直接当诊断结论。'
        }
      ],
      example: {
        title: '一次相对比较：白天与夜间',
        stem: '观察记录写着：“白天活动增加，夜间休息增多。”请说明哪些部分可以作相对比较，哪些不能直接推出疾病。',
        steps: [
          { label: '第一步', text: '把“白天活动多、夜间休息多”写成可核对的事实，不先写“阳气足”。' },
          { label: '第二步', text: '指出这是与自身作息比较，参照物是同一只动物的不同时段。' },
          { label: '第三步', text: '列出不能直接推出的内容：不能仅凭作息变化判断疾病，也不能替代体检。' },
          { label: '第四步', text: '补充还需要的信息：年龄、品种、环境温度、近期饮食与精神变化。' }
        ],
        takeaway: '阴阳比较必须带参照物；传统模型可以帮助提问，不能单独完成诊断。'
      },
      variant: {
        stem: '若记录改成“比上周更怕冷、活动减少”，比较对象和需要补充的信息有什么变化？',
        prompt: '写出新的参照物，并列出两项仍缺失的资料。',
        note: '一次只改一个条件：把“昼夜”换成“周与周”，练习重新确定参照。'
      },
      practice: ['q_yinyang_3', 'q_yinyang_4', 'q_yinyang_5'],
      commonErrors: [
        { sign: '把动物直接标成“阴虚体质”', cause: '忽略比较对象与时间', fix: '补写参照物、观察时段和依据。' },
        { sign: '用五行直接推药方', cause: '把关系模型当成治疗规则', fix: '把五行结论降级为“待验证的提问方向”。' },
        { sign: '相生相克方向记反', cause: '只背名词，没有画关系图', fix: '手绘相生环，再用一个具体例子复述方向。' }
      ],
      masteryStandard: '能在新情境中写出阴阳比较的参照物，并正确指出五行模型的适用边界。',
      next: 'zangfu',
      teacherNote: '在板书画出五行相生环；请学生先描述关系方向，再讨论从模型到真实动物还需要哪些证据。'
    },
    {
      id: 'zangfu',
      title: '脏腑：功能系统的语言',
      short: '同名不等于同义，脏腑用来提问而不是替代检查。',
      minutes: 30,
      source: '教材第二章；本地讲义第 7–10 页',
      goals: [
        '区分传统脏腑概念与解剖器官',
        '说明脏腑关系为何需要结合症状群理解',
        '用“提示进一步观察”的措辞替代直接定性'
      ],
      prerequisites: { lessonId: 'yinyang', questionIds: ['q_yinyang_1'] },
      concepts: [
        {
          heading: '同名不等于同义',
          text: '传统脏腑描述的是一组功能和联系，不能简单等同于现代解剖学中同名的器官。教学中应把两套术语并列说明，避免互相替代。',
          misconception: '常见误解：看到“脾”就只想到解剖学脾脏，或认为传统脏腑可以替代器官检查。'
        },
        {
          heading: '从联系提出问题',
          text: '讨论一个表现时，脏腑框架帮助学生寻找可能相关的其他观察点；后续仍要靠兽医检查排除感染、器质性损伤等原因。',
          misconception: '常见误解：把脏腑关系图直接当成病因链，跳过病史与检查。'
        }
      ],
      example: {
        title: '食欲下降：只列问题，不下结论',
        stem: '一只成年犬连续两天食欲下降。请分别列出需要问的饲养史、伴随表现和现代检查，不进行病证判断。',
        steps: [
          { label: '第一步', text: '饲养史：换粮、零食、进食环境、饮水与排便变化。' },
          { label: '第二步', text: '伴随表现：精神、体温、呕吐、腹泻、口腔与牙齿情况。' },
          { label: '第三步', text: '现代检查：由兽医决定是否需要血检、影像或口腔检查。' },
          { label: '第四步', text: '措辞检查：把“脾虚”改成“提示还需观察消化与全身状态”。' }
        ],
        takeaway: '脏腑框架的价值在于扩展观察面，不在于跳过检查。'
      },
      variant: {
        stem: '把“食欲下降”换成“饮水量突然增加”，需要追加哪些观察点？',
        prompt: '沿用“饲养史—伴随表现—检查”三栏，至少各写一项。',
        note: '结构不变，只换主诉，训练迁移。'
      },
      practice: ['q_zangfu_3', 'q_zangfu_4', 'q_zangfu_5'],
      commonErrors: [
        { sign: '把传统“心”直接当解剖心脏', cause: '两套术语混用', fix: '并列写“传统功能系统”与“现代器官”，注明语境。' },
        { sign: '一个症状就归到某脏', cause: '跳过症状群与检查', fix: '至少收集三个维度资料后再讨论。' },
        { sign: '用“某脏有病”下结论', cause: '把提问工具当诊断', fix: '改为“提示进一步观察……”。' }
      ],
      masteryStandard: '能解释同名脏腑的语境差异，并在案例中列出三类待补充信息。',
      next: 'qixue',
      teacherNote: '鼓励学生用“提示进一步观察”而不是“证明某脏有病”的措辞。'
    },
    {
      id: 'qixue',
      title: '气、血、津液的关系',
      short: '三个概念、三类观察，联系需要证据。',
      minutes: 25,
      source: '教材第三章；本地讲义第 10–12 页',
      goals: [
        '描述气、血、津液在传统理论中的不同角色',
        '练习用关系图说明概念间的联系',
        '在出现脱水、贫血等可能时优先现代检查'
      ],
      prerequisites: { lessonId: 'zangfu', questionIds: ['q_zangfu_1'] },
      concepts: [
        {
          heading: '三个概念，三类观察',
          text: '气、血、津液是传统理论组织生理与病理现象的概念。学习时重在理解它们的相互关联，避免把“气”直接当成某一个现代物质指标。',
          misconception: '常见误解：给“气”找一个化验项目，或把“津液”直接等同于脱水诊断。'
        },
        {
          heading: '联系需要证据',
          text: '课堂推理可以先提出解释，再列出支持和反对证据。若动物有脱水、贫血等可能，现代检查与及时治疗优先。',
          misconception: '常见误解：只收集支持自己判断的线索，忽略反证与急症信号。'
        }
      ],
      example: {
        title: '皮肤弹性下降与尿量减少',
        stem: '记录显示皮肤弹性下降、尿量减少。课堂上应如何组织观察与建议？',
        steps: [
          { label: '第一步', text: '先把事实写清楚：皮肤弹性、尿量、饮水量、精神状态与持续时间。' },
          { label: '第二步', text: '把“津液不足”作为传统理论的解释假设，而不是最终诊断。' },
          { label: '第三步', text: '列出反证与危险信号：呕吐、腹泻、发热、黏膜颜色、能否饮水。' },
          { label: '第四步', text: '建议尽快由执业兽医评估，不自行补液或灌药。' }
        ],
        takeaway: '传统概念可以帮助组织观察，但不能延误现代评估与处理。'
      },
      variant: {
        stem: '若记录改为“牙龈苍白、活动后气喘”，课堂讨论的重点应如何调整？',
        prompt: '写出至少一项需要优先排除的现代医学问题。',
        note: '换主诉，不换“先记录、再假设、后验证”的流程。'
      },
      practice: ['q_qixue_3', 'q_qixue_4', 'q_qixue_5'],
      commonErrors: [
        { sign: '把“气”说成某个化验指标', cause: '两套概念强行对应', fix: '注明这是传统理论概念，不提供现代指标换算。' },
        { sign: '看到脱水线索只谈补气', cause: '忽略急症与补液风险', fix: '先列危险信号，再建议兽医评估。' },
        { sign: '只写支持证据', cause: '确认偏误', fix: '每提出一个解释，至少写一条反证线索。' }
      ],
      masteryStandard: '能区分三类观察，并在案例中同时写出支持证据、反证与就医建议。',
      next: 'sizhen',
      teacherNote: '展示一个“观察—假设—验证”三栏表，要求学生至少写出一个反证线索。'
    },
    {
      id: 'sizhen',
      title: '四诊：把观察变成记录',
      short: '望闻问切是资料采集，事实与解释要分栏。',
      minutes: 35,
      source: '教材第六章；本地讲义第 14–18 页',
      goals: [
        '列出望、闻、问、切四诊的信息来源',
        '练习记录可复核的客观观察',
        '把事实描述与解释推测分开'
      ],
      prerequisites: { lessonId: 'qixue', questionIds: ['q_qixue_1'] },
      concepts: [
        {
          heading: '四诊是资料采集',
          text: '望诊关注外观与行为；闻诊包含听声音、辨气味；问诊向饲主收集病史；切诊涉及触诊等检查。课堂练习以规范记录为目标，避免单一线索定性。',
          misconception: '常见误解：把闻诊只理解成听声音，忽略气味；或把切诊等同于随意摸一摸。'
        },
        {
          heading: '记录事实与解释分开',
          text: '例如先写“过去两天食量减少、饮水量变化”，再写可能解释。把事实和推测分栏，便于老师检查推理是否跳步。',
          misconception: '常见误解：记录里直接写“脾虚”“上火”，却没有任何可核对的事实。'
        }
      ],
      example: {
        title: '把一段饲主叙述写成四诊记录',
        stem: '饲主说：“这两天不太吃饭，晚上好像有点咳嗽，精神还行，便便有点软。”请填写四诊记录表，并标出还需追问的信息。',
        steps: [
          { label: '问诊', text: '记录食量变化、持续时间、咳嗽出现时段、排便次数与性状。' },
          { label: '望诊', text: '记录精神、体态、被毛与可视黏膜；未观察到的写“未查”。' },
          { label: '闻诊', text: '记录是否听到咳嗽、呼吸音变化；气味未闻及则写“未查”。' },
          { label: '切诊', text: '课堂不代替临床触诊；注明需由兽医完成，并记录已获得的信息。' },
          { label: '分栏', text: '事实栏写“食量约减半”；解释栏写“可能与呼吸道或消化不适有关，待查”。' }
        ],
        takeaway: '可复核的记录，是后续讨论与复核的基础。'
      },
      variant: {
        stem: '如果饲主只说“它今天怪怪的”，四诊记录首先缺什么？',
        prompt: '列出三项必须追问的具体信息，并说明为什么。',
        note: '训练从模糊叙述中提取可核对事实。'
      },
      practice: ['q_sizhen_3', 'q_sizhen_4', 'q_sizhen_5'],
      commonErrors: [
        { sign: '写“精神不好”就结束', cause: '描述不可核对', fix: '补充时间、程度、与平时对比。' },
        { sign: '闻诊只写听声音', cause: '遗漏气味信息', fix: '把闻诊拆成“听”和“嗅”两项。' },
        { sign: '把推测写进事实栏', cause: '事实与解释混写', fix: '两栏记录，解释必须能追溯到事实。' }
      ],
      masteryStandard: '能把一段口语叙述改写成至少四项可核对记录，并标出两项待追问信息。',
      next: 'bagang',
      teacherNote: '让两组互换记录，检查同一段叙述是否被写成不同的“事实”；指出需要量化和核对之处。'
    },
    {
      id: 'bagang',
      title: '八纲辨证：组织线索',
      short: '四组维度逐项写依据，不确定也是合格答案。',
      minutes: 35,
      source: '教材第七章；本地讲义第 19–22 页',
      goals: [
        '识别表里、寒热、虚实、阴阳四组分类维度',
        '区分线索归纳与临床确诊',
        '在信息不足时标注不确定并说明缺什么'
      ],
      prerequisites: { lessonId: 'sizhen', questionIds: ['q_sizhen_1'] },
      concepts: [
        {
          heading: '四组维度',
          text: '八纲把观察资料整理为表里、寒热、虚实和阴阳四组维度。每一组回答的问题不同；课堂上应逐项写明依据及不确定之处。',
          misconception: '常见误解：把四组维度混成一个总分，或只用其中一组就下结论。'
        },
        {
          heading: '不确定也是合格答案',
          text: '信息不够时，写“暂不能判断”并指出还缺什么，比依据一个症状强行归类更符合教学目标。',
          misconception: '常见误解：认为留空或写不确定就是没学会。'
        }
      ],
      example: {
        title: '三条不完整观察的八纲练习',
        stem: '观察 A：怕冷、喜卧暖处；观察 B：突然呕吐一次，精神尚可；观察 C：长期食欲差、消瘦。请对四组维度分别写“已有线索 / 缺失线索 / 暂定判断”。',
        steps: [
          { label: '观察 A', text: '寒热维度有“怕冷、喜暖”线索；表里、虚实、阴阳仍缺信息，暂不能完成判断。' },
          { label: '观察 B', text: '先记录呕吐次数、性状与伴随表现；一次呕吐不足以完成八纲归纳。' },
          { label: '观察 C', text: '虚实维度可能有线索，但需体重趋势、饮食与检查；不能只凭“消瘦”定性。' },
          { label: '共同要求', text: '每一组都写依据来源；没有依据就写“暂不能判断”，并列出待补资料。' }
        ],
        takeaway: '八纲是整理线索的表格，不是自动诊断机。'
      },
      variant: {
        stem: '若观察 A 追加“饮水增多、尿量增多”，寒热与虚实判断会如何变化？',
        prompt: '写出新增线索，并说明仍不能确定的原因。',
        note: '一次只加一组线索，观察判断如何被证据推动。'
      },
      practice: ['q_bagang_3', 'q_bagang_4', 'q_bagang_5'],
      commonErrors: [
        { sign: '四组维度只填一组', cause: '把八纲当单选', fix: '四组逐项填写，缺依据就标注。' },
        { sign: '把“暂不能判断”改成猜测', cause: '误以为必须给结论', fix: '保留不确定，并写出待补信息。' },
        { sign: '把八纲结论当成确诊', cause: '混淆教学归纳与临床诊断', fix: '结论后加“需兽医检查确认”。' }
      ],
      masteryStandard: '能在信息不足的案例中逐组标注依据与缺失项，不强行给出确定结论。',
      next: 'safety',
      teacherNote: '评分重在信息质量和推理过程，不把学生引向真实动物的远程诊断。'
    },
    {
      id: 'safety',
      title: '方药、针灸与食养的边界',
      short: '知识不等于处方，食养也要守住现代营养底线。',
      minutes: 30,
      source: '教材第九至十五章；格物草本网食养导论',
      goals: [
        '区分课堂知识、临床操作与日常食养',
        '说明为什么剂量和穴位操作不能从网页直接套用',
        '识别“万能药膳”宣传中缺失的关键信息'
      ],
      prerequisites: { lessonId: 'bagang', questionIds: ['q_bagang_1'] },
      concepts: [
        {
          heading: '知识不等于处方',
          text: '药材、方剂和穴位都涉及物种差异、个体状态与操作风险。网站课程只讲结构、术语和证据判断，不给动物用药剂量或针刺操作指导。',
          misconception: '常见误解：看到方剂名称就认为可以直接给宠物使用，忽略物种、剂量与禁忌。'
        },
        {
          heading: '食养也需要现代营养底线',
          text: '犬猫日常饮食必须满足物种和生命阶段的营养需求。药食同源的传统认识可以作为讨论题，但不能替代完整配方评估或兽医诊疗。',
          misconception: '常见误解：认为“药食同源”等于天然安全，或认为传统食养可以替代营养完整性评估。'
        }
      ],
      example: {
        title: '审阅一段“万能药膳”宣传',
        stem: '宣传语：“本配方适合所有犬猫，调理脾胃、增强免疫，无需咨询兽医。”请圈出缺失信息并改写为谨慎表述。',
        steps: [
          { label: '找物种', text: '犬与猫营养需求不同，不能写“所有犬猫”。' },
          { label: '找剂量', text: '没有剂量、体重与饲喂频率，无法评估风险。' },
          { label: '找适应证与禁忌', text: '未说明适用条件、疾病状态、妊娠哺乳与生长期限制。' },
          { label: '找证据', text: '未提供配方营养完整性与安全性依据。' },
          { label: '改写', text: '改为“可作为课堂讨论的传统食养思路，实际饮食需由兽医或宠物营养专业人员评估”。' }
        ],
        takeaway: '公开科普可以讲思路，不能越过个案评估给出处方。'
      },
      variant: {
        stem: '若宣传语加上“兽医推荐”，是否就足够安全？',
        prompt: '写出仍需核对的三项信息。',
        note: '训练对权威标签的警惕，不把“推荐”当证据。'
      },
      practice: ['q_safety_2', 'q_safety_3', 'q_safety_5'],
      commonErrors: [
        { sign: '照搬网页方剂给宠物', cause: '忽略物种与剂量差异', fix: '停止自行用药，转由执业兽医评估。' },
        { sign: '用传统食养替代完整配方', cause: '忽略营养完整性', fix: '先满足物种与生命阶段营养需求。' },
        { sign: '把“天然”当“安全”', cause: '缺少风险意识', fix: '核对剂量、禁忌、来源与证据。' }
      ],
      masteryStandard: '能从一段宣传中找出物种、剂量、适应证、禁忌与证据五类缺失，并改写为边界清晰的表述。',
      next: null,
      teacherNote: '可作为结课讨论：哪些内容适合公开科普，哪些必须留在执业兽医的个案判断中？'
    }
  ],
  questions: [
    {
      id: 'q_intro_1', version: 1, lessonId: 'intro', kind: 'single', difficulty: 1,
      stem: '“咳嗽”首先属于哪一层信息？',
      options: [
        { id: 'A', text: '症状' }, { id: 'B', text: '证' }, { id: 'C', text: '疾病' }, { id: 'D', text: '体质' }
      ],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '咳嗽是观察到的表现；需要更多资料才能形成证或疾病判断。', steps: [] },
      hints: ['先问：这是可以直接观察或描述的表现，还是对一组线索的归纳？'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_intro_2', version: 1, lessonId: 'intro', kind: 'single', difficulty: 1,
      stem: '整体观收集资料时，哪一项最合适？',
      options: [
        { id: 'A', text: '只看单个器官' }, { id: 'B', text: '同时关注动物状态、环境与时间' },
        { id: 'C', text: '只按品种推断' }, { id: 'D', text: '只看一次化验结果' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '整体观强调身体内部及其与外部环境的联系，并要求记录时间背景。', steps: [] },
      hints: ['整体观不是“只看整体”，而是把局部放回环境与时间中。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_intro_3', version: 1, lessonId: 'intro', kind: 'single', difficulty: 1,
      stem: '关于“证”的说法，哪一项更准确？',
      options: [
        { id: 'A', text: '证等同于疾病名称' }, { id: 'B', text: '证一旦确定就终身不变' },
        { id: 'C', text: '证是对某一阶段线索的归纳' }, { id: 'D', text: '凭一个症状就能确定证' }
      ],
      answerKey: { correctOptionIds: ['C'] },
      explanation: { summary: '证具有阶段性，需要多个线索支持，也会随病情变化。', steps: [] },
      hints: ['注意“阶段”这个词。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_intro_4', version: 1, lessonId: 'intro', kind: 'truefalse', difficulty: 1,
      stem: '判断：同一疾病在不同阶段可能表现出不同的证。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '证是阶段性的归纳，同一疾病在不同阶段可以出现不同证。', steps: [] },
      hints: ['回想“证是阶段性的判断”。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_intro_5', version: 1, lessonId: 'intro', kind: 'multiple', difficulty: 2,
      stem: '辨证之前，通常应收集哪些资料？',
      options: [
        { id: 'A', text: '饲养与饮食变化' }, { id: 'B', text: '环境与季节信息' },
        { id: 'C', text: '伴随表现与持续时间' }, { id: 'D', text: '只记录一个最明显的症状' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '整体观要求多维度资料；单一症状不足以支持辨证。', steps: [] },
      hints: ['想一想整体观要求记录哪些背景。'],
      errorTag: '条件漏读', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_intro_6', version: 1, lessonId: 'intro', kind: 'single', difficulty: 2,
      stem: '幼犬腹泻两天，按课堂要求，下一步最合适的是？',
      options: [
        { id: 'A', text: '直接使用止泻药' }, { id: 'B', text: '记录饮食、精神与排便情况，并建议就医' },
        { id: 'C', text: '按网络方剂调理' }, { id: 'D', text: '先判断为脾虚证' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '幼犬腹泻存在脱水与感染风险，应先记录关键信息并由兽医评估。', steps: [] },
      hints: ['幼龄动物腹泻需要优先考虑哪些风险？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_yinyang_1', version: 1, lessonId: 'yinyang', kind: 'single', difficulty: 1,
      stem: '阴阳判断更适合被理解为？',
      options: [
        { id: 'A', text: '固定不变的标签' }, { id: 'B', text: '带有参照物的动态比较' },
        { id: 'C', text: '单一实验室指标' }, { id: 'D', text: '品种的固有属性' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '阴阳用于比较与归纳，情境和参照物不可省略。', steps: [] },
      hints: ['判断阴阳时，是否需要一个比较对象？'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_yinyang_2', version: 1, lessonId: 'yinyang', kind: 'single', difficulty: 2,
      stem: '五行在本课中的主要用途是？',
      options: [
        { id: 'A', text: '替代化验' }, { id: 'B', text: '整理传统理论中的联系' },
        { id: 'C', text: '直接确定药物剂量' }, { id: 'D', text: '预测疾病必然的转归' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '五行是传统关系模型，不直接提供检验结果、剂量或必然转归。', steps: [] },
      hints: ['它是“模型”还是“检查”？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_yinyang_3', version: 1, lessonId: 'yinyang', kind: 'multiple', difficulty: 2,
      stem: '下列哪些可以作为阴阳的相对比较线索？',
      options: [
        { id: 'A', text: '寒与热' }, { id: 'B', text: '动与静' },
        { id: 'C', text: '表与里' }, { id: 'D', text: '血常规中的白细胞数值' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '前三项是传统理论中的相对分类；白细胞数值属于现代检验指标，不能直接对应阴阳。', steps: [] },
      hints: ['区分传统分类词与现代检验数值。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_yinyang_4', version: 1, lessonId: 'yinyang', kind: 'truefalse', difficulty: 1,
      stem: '判断：一只动物的阴或阳属性一旦判定，就不会随时间和状态变化。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '阴阳是动态比较，会随参照物、时间和状态变化。', steps: [] },
      hints: ['“动态”与“固定”是相反的方向。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_yinyang_5', version: 1, lessonId: 'yinyang', kind: 'single', difficulty: 2,
      stem: '观察到“白天活动增加、夜间休息增多”，能否直接推出疾病？',
      options: [
        { id: 'A', text: '可以，说明阳气过盛' }, { id: 'B', text: '不能，只能作为观察线索' },
        { id: 'C', text: '可以，说明阴虚' }, { id: 'D', text: '可以，说明必须用药' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '作息变化只是观察线索，需要结合年龄、环境、饮食与检查。', steps: [] },
      hints: ['单一观察能否支持诊断？'],
      errorTag: '推理跳步', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_yinyang_6', version: 1, lessonId: 'yinyang', kind: 'single', difficulty: 2,
      stem: '五行相生的方向是？',
      options: [
        { id: 'A', text: '木 → 火 → 土 → 金 → 水 → 木' },
        { id: 'B', text: '木 → 土 → 水 → 火 → 金 → 木' },
        { id: 'C', text: '水 → 木 → 金 → 火 → 土 → 水' },
        { id: 'D', text: '金 → 木 → 水 → 火 → 土 → 金' }
      ],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '相生顺序为木生火、火生土、土生金、金生水、水生木。', steps: [] },
      hints: ['先记住“木生火”，再顺推。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_zangfu_1', version: 1, lessonId: 'zangfu', kind: 'single', difficulty: 1,
      stem: '传统“脾”与现代解剖学脾脏的关系，哪种说法更准确？',
      options: [
        { id: 'A', text: '完全相同' }, { id: 'B', text: '属于不同理论语境，需要区分' },
        { id: 'C', text: '传统概念可以替代器官检查' }, { id: 'D', text: '传统“脾”就是胰腺' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '传统脏腑是功能系统语言，不可直接当作解剖诊断。', steps: [] },
      hints: ['关键词是“理论语境”。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_zangfu_2', version: 1, lessonId: 'zangfu', kind: 'single', difficulty: 1,
      stem: '出现食欲下降时，课堂上应首先？',
      options: [
        { id: 'A', text: '直接给方剂' }, { id: 'B', text: '补充病史与伴随信息' },
        { id: 'C', text: '只看舌色' }, { id: 'D', text: '直接断为脾虚' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '单一表现不足以支持诊断，需系统收集资料。', steps: [] },
      hints: ['先收集资料还是先下结论？'],
      errorTag: '推理跳步', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_zangfu_3', version: 1, lessonId: 'zangfu', kind: 'single', difficulty: 2,
      stem: '脏腑框架在课堂推理中的合理作用是？',
      options: [
        { id: 'A', text: '替代兽医检查' }, { id: 'B', text: '提示还需要观察哪些方面' },
        { id: 'C', text: '直接确定穴位' }, { id: 'D', text: '计算药物剂量' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '脏腑框架帮助扩展观察面，检查与诊断仍由兽医完成。', steps: [] },
      hints: ['“提示观察”与“替代检查”有什么区别？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_zangfu_4', version: 1, lessonId: 'zangfu', kind: 'truefalse', difficulty: 1,
      stem: '判断：传统脏腑概念可以直接等同于现代解剖学中的同名器官。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '同名不等于同义，两套术语需要并列说明。', steps: [] },
      hints: ['回想“同名不等于同义”。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_zangfu_5', version: 1, lessonId: 'zangfu', kind: 'multiple', difficulty: 2,
      stem: '讨论“食欲下降”时，哪些信息需要收集？',
      options: [
        { id: 'A', text: '饲养与换粮史' }, { id: 'B', text: '伴随表现与持续时间' },
        { id: 'C', text: '兽医检查结果' }, { id: 'D', text: '直接写一个证型' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '病史、伴随表现与检查都属于资料；先写证型是跳步。', steps: [] },
      hints: ['哪些是资料，哪些是结论？'],
      errorTag: '条件漏读', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_zangfu_6', version: 1, lessonId: 'zangfu', kind: 'single', difficulty: 2,
      stem: '传统“心主血脉”与现代心血管系统的关系，哪种表述更合适？',
      options: [
        { id: 'A', text: '完全等同' }, { id: 'B', text: '相关但概念范围不同' },
        { id: 'C', text: '毫无关系' }, { id: 'D', text: '可以互相替代' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '两者有交叉，但传统功能系统的范围与现代表述不同。', steps: [] },
      hints: ['避免“完全等同”和“毫无关系”两个极端。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_qixue_1', version: 1, lessonId: 'qixue', kind: 'single', difficulty: 1,
      stem: '把“气”直接等同于一个化验指标，是否合适？',
      options: [{ id: 'A', text: '合适' }, { id: 'B', text: '不合适' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '两套理论的概念范围不同，不能一一替换。', steps: [] },
      hints: ['传统概念能否直接对应一个现代指标？'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_qixue_2', version: 1, lessonId: 'qixue', kind: 'single', difficulty: 1,
      stem: '提出一个解释之后，下一步更合理的是？',
      options: [
        { id: 'A', text: '寻找支持与反对线索' }, { id: 'B', text: '立即确定处方' },
        { id: 'C', text: '忽略现代检查' }, { id: 'D', text: '停止记录' }
      ],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '教学推理需要验证与排除，而不是从一个假设直接跳到处方。', steps: [] },
      hints: ['假设之后需要验证。'],
      errorTag: '推理跳步', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_qixue_3', version: 1, lessonId: 'qixue', kind: 'multiple', difficulty: 2,
      stem: '学习气、血、津液时，哪些做法是合适的？',
      options: [
        { id: 'A', text: '理解概念之间的关联' }, { id: 'B', text: '列出可观察的线索' },
        { id: 'C', text: '说明现代检查的边界' }, { id: 'D', text: '直接背一个固定剂量' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '课堂重点是概念关联、观察线索与边界；固定剂量不属于公开教学内容。', steps: [] },
      hints: ['哪些属于理解与观察，哪些属于处方？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_qixue_4', version: 1, lessonId: 'qixue', kind: 'truefalse', difficulty: 2,
      stem: '判断：“津液不足”可以直接等同于现代医学的脱水诊断。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '脱水需要临床评估；传统概念不能直接替代诊断。', steps: [] },
      hints: ['传统概念与现代诊断能否直接画等号？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_qixue_5', version: 1, lessonId: 'qixue', kind: 'single', difficulty: 2,
      stem: '发现皮肤弹性下降、尿量减少时，课堂讨论应先？',
      options: [
        { id: 'A', text: '推荐补气方' }, { id: 'B', text: '记录线索并建议兽医评估' },
        { id: 'C', text: '让饲主多喂水即可' }, { id: 'D', text: '直接断为气虚' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '这些可能是脱水信号，应尽快由兽医评估，不自行处理。', steps: [] },
      hints: ['先考虑安全风险，再讨论理论解释。'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_qixue_6', version: 1, lessonId: 'qixue', kind: 'single', difficulty: 1,
      stem: '气、血、津液在传统理论中主要是什么？',
      options: [
        { id: 'A', text: '单一化验指标' }, { id: 'B', text: '组织生理与病理现象的概念' },
        { id: 'C', text: '解剖器官名称' }, { id: 'D', text: '药物分类' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '它们用于组织传统理论中的生理与病理认识。', steps: [] },
      hints: ['注意“概念”与“指标”的区别。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_sizhen_1', version: 1, lessonId: 'sizhen', kind: 'single', difficulty: 1,
      stem: '询问饲主近期饮食变化，属于四诊中的？',
      options: [{ id: 'A', text: '望诊' }, { id: 'B', text: '闻诊' }, { id: 'C', text: '问诊' }, { id: 'D', text: '切诊' }],
      answerKey: { correctOptionIds: ['C'] },
      explanation: { summary: '病史和饲养管理信息主要通过问诊获得。', steps: [] },
      hints: ['“问”对应哪一种诊法？'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_sizhen_2', version: 1, lessonId: 'sizhen', kind: 'single', difficulty: 1,
      stem: '哪种记录更便于复核？',
      options: [
        { id: 'A', text: '“肯定是脾虚”' }, { id: 'B', text: '“近两日食量约减半”' },
        { id: 'C', text: '“精神不好”' }, { id: 'D', text: '“上火了”' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '先写可核对的观察，再讨论解释。', steps: [] },
      hints: ['哪一句包含时间与可比较的数量？'],
      errorTag: '记录不规范', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_sizhen_3', version: 1, lessonId: 'sizhen', kind: 'single', difficulty: 1,
      stem: '四诊包括哪一组？',
      options: [
        { id: 'A', text: '望、闻、问、切' }, { id: 'B', text: '望、闻、问、摸' },
        { id: 'C', text: '视、触、叩、听' }, { id: 'D', text: '气、血、津、液' }
      ],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '四诊为望诊、闻诊、问诊、切诊；视触叩听是现代体格检查方法。', steps: [] },
      hints: ['不要与现代体格检查法混淆。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_sizhen_4', version: 1, lessonId: 'sizhen', kind: 'truefalse', difficulty: 1,
      stem: '判断：闻诊只包括听声音，不包括辨别气味。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '闻诊包含听声音与辨气味两方面。', steps: [] },
      hints: ['“闻”在中文里只有听的意思吗？'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_sizhen_5', version: 1, lessonId: 'sizhen', kind: 'multiple', difficulty: 2,
      stem: '规范的四诊记录应当包含哪些做法？',
      options: [
        { id: 'A', text: '区分事实与解释' }, { id: 'B', text: '尽量量化变化' },
        { id: 'C', text: '记录观察时间' }, { id: 'D', text: '直接写最终证型' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '可复核记录需要事实、数量、时间；证型属于后续归纳。', steps: [] },
      hints: ['记录阶段先写什么？'],
      errorTag: '记录不规范', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_sizhen_6', version: 1, lessonId: 'sizhen', kind: 'single', difficulty: 2,
      stem: '两组学生记录同一段饲主叙述，结论不一致。教师最应先检查？',
      options: [
        { id: 'A', text: '字迹是否工整' }, { id: 'B', text: '事实描述是否可核对' },
        { id: 'C', text: '结论是否一致' }, { id: 'D', text: '字数是否相同' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '先核对事实记录，才能判断后续推理差异。', steps: [] },
      hints: ['结论不同，先看输入是否相同。'],
      errorTag: '记录不规范', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_bagang_1', version: 1, lessonId: 'bagang', kind: 'single', difficulty: 1,
      stem: '八纲辨证的四组维度是？',
      options: [
        { id: 'A', text: '表里、寒热、虚实、阴阳' }, { id: 'B', text: '气、血、津、液' },
        { id: 'C', text: '望、闻、问、切' }, { id: 'D', text: '君、臣、佐、使' }
      ],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '八纲即表里、寒热、虚实、阴阳四组维度。', steps: [] },
      hints: ['“八纲”是四组、八个方向。'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_bagang_2', version: 1, lessonId: 'bagang', kind: 'single', difficulty: 1,
      stem: '线索不足时，最佳做法是？',
      options: [
        { id: 'A', text: '强行归类' }, { id: 'B', text: '标注不确定并补充信息' },
        { id: 'C', text: '忽略矛盾' }, { id: 'D', text: '照抄同学答案' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '辨证练习需要展示证据和边界，不确定本身也是有效信息。', steps: [] },
      hints: ['不确定是否等于失败？'],
      errorTag: '推理跳步', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_bagang_3', version: 1, lessonId: 'bagang', kind: 'truefalse', difficulty: 2,
      stem: '判断：八纲辨证可以直接替代临床确诊。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '八纲是整理线索的框架，确诊仍需兽医检查。', steps: [] },
      hints: ['课堂归纳与临床确诊是同义词吗？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_bagang_4', version: 1, lessonId: 'bagang', kind: 'multiple', difficulty: 2,
      stem: '做八纲练习时，应当写明哪些内容？',
      options: [
        { id: 'A', text: '每组维度的判断依据' }, { id: 'B', text: '不确定之处' },
        { id: 'C', text: '还需补充的信息' }, { id: 'D', text: '具体药物剂量' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '依据、不确定性与待补信息是练习的核心；剂量不属于本课内容。', steps: [] },
      hints: ['哪些内容能帮助老师检查推理？'],
      errorTag: '推理跳步', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_bagang_5', version: 1, lessonId: 'bagang', kind: 'single', difficulty: 1,
      stem: '在课堂练习中写“暂不能判断”，意味着？',
      options: [
        { id: 'A', text: '不合格，必须猜一个' }, { id: 'B', text: '是合格答案，但要说明缺什么' },
        { id: 'C', text: '说明没有学习' }, { id: 'D', text: '可以不再补充信息' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '允许保留不确定，但必须指出缺失信息，才便于下一步学习。', steps: [] },
      hints: ['“不确定”要不要附带理由？'],
      errorTag: '推理跳步', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_bagang_6', version: 1, lessonId: 'bagang', kind: 'single', difficulty: 2,
      stem: '八纲中的“表里”主要回答什么问题？',
      options: [
        { id: 'A', text: '病位的深浅' }, { id: 'B', text: '寒热性质' },
        { id: 'C', text: '正邪虚实' }, { id: 'D', text: '阴阳归属' }
      ],
      answerKey: { correctOptionIds: ['A'] },
      explanation: { summary: '表里用于归纳病位深浅；寒热、虚实、阴阳各回答不同问题。', steps: [] },
      hints: ['“表”和“里”描述的是位置还是性质？'],
      errorTag: '概念混淆', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_safety_1', version: 1, lessonId: 'safety', kind: 'single', difficulty: 1,
      stem: '在公开教学网站上看到方剂名称后，能否直接给宠物使用？',
      options: [
        { id: 'A', text: '可以，网站已经审核' }, { id: 'B', text: '不能，需兽医个案评估' },
        { id: 'C', text: '可以，按人的剂量减半' }, { id: 'D', text: '可以，天然药材没有风险' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '物种、剂量、禁忌与疾病状态都会影响安全性。', steps: [] },
      hints: ['网站教学内容能代替个案诊疗吗？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_safety_2', version: 1, lessonId: 'safety', kind: 'single', difficulty: 1,
      stem: '犬猫食养讨论的基础是？',
      options: [
        { id: 'A', text: '只看传统性味' }, { id: 'B', text: '先满足现代营养需求与安全要求' },
        { id: 'C', text: '只看网络评价' }, { id: 'D', text: '只按古方比例' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '完整营养与安全要求是日常饮食的基础。', steps: [] },
      hints: ['日常饮食首先要满足什么？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_safety_3', version: 1, lessonId: 'safety', kind: 'multiple', difficulty: 2,
      stem: '方药与针灸教学的合理边界包括哪些？',
      options: [
        { id: 'A', text: '不提供动物用药剂量' }, { id: 'B', text: '不提供针刺操作指导' },
        { id: 'C', text: '说明物种与个体差异' }, { id: 'D', text: '鼓励学生自行尝试' }
      ],
      answerKey: { correctOptionIds: ['A', 'B', 'C'] },
      explanation: { summary: '公开课程讲结构与边界，不给剂量和操作指导；自行尝试有风险。', steps: [] },
      hints: ['哪些做法会越过教学边界？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_safety_4', version: 1, lessonId: 'safety', kind: 'truefalse', difficulty: 2,
      stem: '判断：药食同源的传统认识可以替代完整配方评估。',
      options: [{ id: 'A', text: '正确' }, { id: 'B', text: '错误' }],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '传统认识不能替代营养完整性、安全性评估与兽医诊疗。', steps: [] },
      hints: ['“药食同源”是否等于营养完整？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_safety_5', version: 1, lessonId: 'safety', kind: 'single', difficulty: 2,
      stem: '审阅“万能药膳”宣传时，应重点圈出哪些缺失？',
      options: [
        { id: 'A', text: '物种与剂量' }, { id: 'B', text: '适应证与禁忌' },
        { id: 'C', text: '证据与监测' }, { id: 'D', text: '以上都是' }
      ],
      answerKey: { correctOptionIds: ['D'] },
      explanation: { summary: '物种、剂量、适应证、禁忌、证据与监测都决定食养方案是否可用。', steps: [] },
      hints: ['一段宣传要安全，需要交代几类信息？'],
      errorTag: '条件漏读', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    },
    {
      id: 'q_safety_6', version: 1, lessonId: 'safety', kind: 'single', difficulty: 2,
      stem: '课堂知识、临床操作与日常食养三者的关系，哪种更合适？',
      options: [
        { id: 'A', text: '完全相同，可以互相替代' }, { id: 'B', text: '需区分场景与责任边界' },
        { id: 'C', text: '课堂知识可直接用于临床' }, { id: 'D', text: '食养不需要营养学' }
      ],
      answerKey: { correctOptionIds: ['B'] },
      explanation: { summary: '三者目标与风险不同，需要明确场景、资质与责任边界。', steps: [] },
      hints: ['教学、诊疗与日常喂养是否承担同样的责任？'],
      errorTag: '边界不清', source: { type: 'original', license: 'owned' }, reviewStatus: 'approved'
    }
  ],
  papers: [
    {
      id: 'diagnostic',
      title: '入门诊断卷',
      subtitle: '先修诊断 · 覆盖前四课基础概念',
      description: '用于开课前的先修诊断，题目偏基础。完成后系统会按知识点给出正确率，并推荐从哪一课开始。',
      durationMin: 15,
      passScore: 70,
      partialCredit: 'all_or_nothing',
      items: [
        { questionId: 'q_intro_1', points: 2 }, { questionId: 'q_intro_2', points: 2 },
        { questionId: 'q_intro_3', points: 2 }, { questionId: 'q_intro_5', points: 2 },
        { questionId: 'q_yinyang_1', points: 2 }, { questionId: 'q_yinyang_3', points: 2 },
        { questionId: 'q_zangfu_1', points: 2 }, { questionId: 'q_zangfu_4', points: 2 },
        { questionId: 'q_qixue_1', points: 2 }, { questionId: 'q_qixue_4', points: 2 },
        { questionId: 'q_sizhen_1', points: 2 }, { questionId: 'q_sizhen_2', points: 2 },
        { questionId: 'q_bagang_1', points: 2 }, { questionId: 'q_bagang_2', points: 2 },
        { questionId: 'q_safety_4', points: 2 }
      ]
    },
    {
      id: 'unit',
      title: '理论框架单元卷',
      subtitle: '阴阳、脏腑、气血津液与四诊',
      description: '学完前五个知识点后的阶段测验，含多选题，重点检查概念边界与记录规范。',
      durationMin: 20,
      passScore: 70,
      partialCredit: 'all_or_nothing',
      items: [
        { questionId: 'q_intro_4', points: 2 }, { questionId: 'q_intro_6', points: 2 },
        { questionId: 'q_yinyang_2', points: 2 }, { questionId: 'q_yinyang_4', points: 2 },
        { questionId: 'q_yinyang_5', points: 2 }, { questionId: 'q_yinyang_6', points: 2 },
        { questionId: 'q_zangfu_2', points: 2 }, { questionId: 'q_zangfu_3', points: 2 },
        { questionId: 'q_zangfu_5', points: 2 }, { questionId: 'q_zangfu_6', points: 2 },
        { questionId: 'q_qixue_2', points: 2 }, { questionId: 'q_qixue_3', points: 2 },
        { questionId: 'q_qixue_5', points: 2 }, { questionId: 'q_qixue_6', points: 2 },
        { questionId: 'q_sizhen_3', points: 2 }, { questionId: 'q_sizhen_5', points: 2 },
        { questionId: 'q_bagang_3', points: 2 }, { questionId: 'q_safety_1', points: 2 }
      ]
    },
    {
      id: 'final',
      title: '结课综合卷',
      subtitle: '七个知识点 · 限时闭卷',
      description: '结课考试，覆盖全部知识点。多选题采用全对得分、错选或漏选不得分；交卷后才显示答案与解析。',
      durationMin: 30,
      passScore: 70,
      partialCredit: 'all_or_nothing',
      items: [
        { questionId: 'q_intro_1', points: 2 }, { questionId: 'q_intro_2', points: 2 },
        { questionId: 'q_intro_3', points: 2 }, { questionId: 'q_intro_4', points: 2 },
        { questionId: 'q_intro_5', points: 2 }, { questionId: 'q_intro_6', points: 2 },
        { questionId: 'q_yinyang_1', points: 2 }, { questionId: 'q_yinyang_2', points: 2 },
        { questionId: 'q_yinyang_4', points: 2 }, { questionId: 'q_yinyang_6', points: 2 },
        { questionId: 'q_zangfu_1', points: 2 }, { questionId: 'q_zangfu_2', points: 2 },
        { questionId: 'q_zangfu_4', points: 2 }, { questionId: 'q_zangfu_5', points: 2 },
        { questionId: 'q_qixue_1', points: 2 }, { questionId: 'q_qixue_2', points: 2 },
        { questionId: 'q_qixue_4', points: 2 }, { questionId: 'q_qixue_6', points: 2 },
        { questionId: 'q_sizhen_1', points: 2 }, { questionId: 'q_sizhen_2', points: 2 },
        { questionId: 'q_sizhen_5', points: 2 }, { questionId: 'q_bagang_1', points: 2 },
        { questionId: 'q_bagang_2', points: 2 }, { questionId: 'q_safety_1', points: 2 }
      ]
    }
  ]
};
