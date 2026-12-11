window.WELLNESS_DATA = {
  reviewed: '2026-12-11',
  urgent: '呼吸困难、昏倒、持续抽搐、明显疼痛、无法站立，或反复呕吐腹泻并精神沉郁时，直接联系急诊兽医。',
  observations: {
    energy: { log: ['与平时相比，散步或玩耍少了多少', '食量、饮水、体重是否同时变化', '变化从哪天开始，有无新药或换粮'], first: '先记录变化并安排兽医评估；疫苗、驱虫和完整饮食比“增强免疫”口号更基础。', sources: ['wsava', 'vca-herb'] },
    digestion: { log: ['每天排便次数、形状及是否带血', '呕吐次数与时间、能否喝水', '最近一周换粮、零食和误食情况'], first: '先保留饮食记录；不要用草本产品掩盖持续的胃肠症状。', sources: ['avma-firstaid', 'vca-herb'] },
    liver: { log: ['体检报告项目、数值和检查日期', '正在用的药、补充品与剂量', '食欲、体重、尿色和眼白变化'], first: '肝脏问题需结合检查结果，先让兽医解释异常指标，再讨论产品。', sources: ['vca-herb'] },
    joints: { log: ['起身、上下楼、跳跃的变化', '是否跛行或碰触时疼痛', '体重、体况和活动后反应'], first: '记录活动视频供兽医判断；关节草本产品不能代替补钙或疼痛诊疗。', sources: ['wsava'] },
    skin: { log: ['瘙痒发生的部位和频率', '红斑、皮屑、渗液及掉毛范围', '寄生虫预防、洗护与食物变化'], first: '持续瘙痒应检查病因；先不要把它当成单纯“毛发缺营养”。', sources: ['avma-itch'] }
  },
  seriesGuide: {
    immunity: { baseline: '先核对完整饮食、疫苗与驱虫计划；活力下降本身需要寻找原因。', question: '这只犬猫是否有基础病或正在服药？补充草本的具体目标和监测指标是什么？', sources: ['vca-herb', 'wsava'] },
    digestion: { baseline: '先记录饮食与排便；出现持续软便、呕吐或体重下降应由兽医评估。', question: '需要先排除寄生虫、感染或食物不耐受吗？怎样判断产品没有延误诊疗？', sources: ['vca-herb', 'avma-firstaid'] },
    liver: { baseline: '不凭“肝脏负担”选品；依据检查结果和兽医意见安排复查。', question: '目前的肝脏指标和用药是什么？草本成分可能与现用药相互作用吗？', sources: ['vca-herb'] },
    joints: { baseline: '先看体重、体况和疼痛表现。关节养护与补钙是两件事。', question: '主粮是否完整均衡？需要疼痛评估、体重管理，还是确实需要钙补充？', sources: ['wsava', 'vca-herb'] },
    skin: { baseline: '先排查寄生虫和皮肤问题；持续瘙痒属于需要诊察的表现。', question: '是否需要皮肤检查？这款产品是否适用于已诊断的病因？', sources: ['avma-itch', 'vca-herb'] }
  },
  selection: [
    '先看产品类别：全价饲料、营养补充剂、零食与兽药不是一回事。',
    '核对犬/猫适用性、生命阶段、全部成分、用法、生产者与有效期；进口产品留意中文标签。',
    '“预防或治疗疾病”的宠物饲料宣传和缺乏依据的功能声称，应谨慎对待。',
    '带上现用药和体检结果问兽医；不要把人用中药直接给犬猫。'
  ],
  sources: [
    { id: 'moa-label', kind: '中国官方', title: '宠物饲料标签规定', note: '核对标签信息与功能声称；第20条要求声称有证明材料，禁止把宠物饲料宣传为预防或治疗疾病。', url: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475269.htm' },
    { id: 'moa-herb', kind: '中国官方', title: '兽用中药临床研究技术指导原则公告', note: '农业农村部按动物和证候发布研究原则；该公告的15项原则面向猪、牛、鸡，不能当作犬猫疗效证据。', url: 'https://www.moa.gov.cn/govpublic/xmsyj/202506/t20250611_6474562.htm' },
    { id: 'wsava', kind: '兽医指南', title: 'WSAVA 全球营养指南与工具', note: '提供饮食史、体重与体况评分等营养评估工具；有中文版资源。', url: 'https://wsava.org/Global-Guidelines/Global-Nutrition-Guidelines/' },
    { id: 'vca-herb', kind: '兽医科普', title: 'VCA 兽医草本治疗说明', note: '提醒人和动物、犬和猫之间的代谢差异；草本使用应先有准确诊断和兽医指导。', url: 'https://vcahospitals.com/know-your-pet/veterinary-herbal-therapy' },
    { id: 'vca-supplement', kind: '兽医科普', title: 'VCA 如何选择宠物补充品', note: '说明补充品证据与质量控制的限制，并提供查看成分标签的要点。', url: 'https://vcahospitals.com/know-your-pet/supplements---selecting-supplements-for-your-pet' },
    { id: 'avma-itch', kind: '兽医协会', title: 'AVMA 宠物瘙痒教育资料', note: '将持续瘙痒作为需要关注的医学问题，而非单纯美容问题。', url: 'https://www.avma.org/resources-tools/practice-management/bring-relief-itchy-pets-veterinary-toolkit' },
    { id: 'avma-firstaid', kind: '兽医协会', title: 'AVMA 宠物急救建议', note: '发生急症时先联系兽医或急诊医院，避免自行处理延误。', url: 'https://www.avma.org/resources-tools/pet-owners/emergencycare/first-aid-tips-pet-owners' },
    { id: 'petzup', kind: '品牌页面', title: 'PetzUp 产品目录与配方页面', note: '仅用于核对市场上存在的产品及其自述成分；不是独立疗效或好评证据。', url: 'https://www.petzup.com/zh-hans/collections/retail' }
  ],
  symptoms: [
    { id: 'energy', title: '最近没以前爱动', observe: '记录活动量、食欲、体重和睡眠变化；先看看天气、作息与年龄是否变化。', series: 'immunity', alert: '突然明显虚弱、拒食或伴随呼吸异常，应尽快就医。' },
    { id: 'digestion', title: '便便时好时坏', observe: '记录便便形状、次数、换粮和零食；留意饮水与精神状态。', series: 'digestion', alert: '反复呕吐、持续腹泻、便血或精神差，应就医。' },
    { id: 'liver', title: '想了解肝脏日常养护', observe: '肝脏问题不能凭外观判断。若已有体检报告，先与兽医核对指标和用药。', series: 'liver', alert: '眼白或牙龈发黄、尿色明显变深、反复呕吐，应及时就医。' },
    { id: 'joints', title: '起身慢、跳跃少了', observe: '留意上下楼、跳上沙发、散步后的变化，并记录体重。', series: 'joints', alert: '跛行、疼痛或突然不愿站立，需要兽医检查。' },
    { id: 'skin', title: '掉毛多、常抓痒', observe: '观察是否有局部红斑、皮屑、跳蚤，以及洗护和食物变化。', series: 'skin', alert: '抓破皮、渗液、大片脱毛或持续瘙痒，应就医。' }
  ],
  series: [
    { id: 'immunity', title: '强化免疫', icon: '护', need: '日常活力与免疫支持', intro: '“抵抗力差”不是诊断。先确认营养、疫苗、驱虫、睡眠与基础疾病，再讨论补充品。', herb: '黄芪、人参、白术等见于传统补气配方；不能据此推断能延寿或预防疾病。', product: { name: 'PetzUp 补气活力配方', scene: '希望了解传统补气类产品的主人；实际适用性需兽医判断。', sign: '活动量下降等表现，须先排查疾病。', ingredients: '红人参、黄芪、白术、当归等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/bu-zhong-yi-qi-tang' } },
    { id: 'digestion', title: '肠胃调理', icon: '胃', need: '消化与排便日常管理', intro: '先记录换粮、零食和排便；持续腹泻或呕吐不能当作“脾胃虚弱”自行处理。', herb: '白术、茯苓、陈皮等见于传统健脾和胃配方；犬猫使用需核对具体配方。', product: { name: 'PetzUp 肠胃调理配方', scene: '关注排便与食欲日常管理时，可了解其配方信息。', sign: '软便、食欲变化；持续或加重应就医。', ingredients: '白术、茯苓、陈皮、甘草等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/liu-jun-zhi-tang' } },
    { id: 'liver', title: '保肝护肝', icon: '肝', need: '体检后的肝脏健康管理', intro: '肝脏养护应从兽医解读的检查结果出发，不能靠“肝脏负担重”等模糊说法选产品。', herb: '枸杞子、当归等见于传统滋养肝肾配方；不等于能改善肝功能指标。', product: { name: 'PetzUp 肝肾双补配方', scene: '已有兽医评估、希望了解草本配方时。', sign: '不用于凭外观判断肝病；异常指标应复诊。', ingredients: '生地黄、枸杞子、当归、麦门冬等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/yi-guan-jian' } },
    { id: 'joints', title: '健骨补钙', icon: '骨', need: '关节活动与骨骼营养', intro: '起身慢可能与疼痛、体重或年龄有关。完整主粮之外是否需要补钙，要按饮食结构判断。', herb: '独活、杜仲、桑寄生等见于传统关节养护配方；草本配方不等于补钙。', product: { name: 'PetzUp 关节骨骼配方', scene: '关注关节活动的主人，可了解其草本配方。', sign: '起身变慢、活动减少；跛行和疼痛须就医。', ingredients: '独活、杜仲、桑寄生等；该产品并非钙补充剂。', url: 'https://www.petzup.com/zh-hans/products/du-huo-ji-sheng-tang' } },
    { id: 'skin', title: '护肤美发', icon: '毛', need: '皮肤与被毛养护', intro: '掉毛和瘙痒常有不同原因，先排查寄生虫、皮肤病、过敏及营养问题。', herb: '地肤子、白鲜皮等见于传统皮肤配方；不能替代病因检查。', product: { name: 'PetzUp 皮肤舒缓配方', scene: '了解草本皮肤产品时，先核对兽医诊断与配方。', sign: '抓痒、皮屑或掉毛；红肿渗液应就医。', ingredients: '地肤子、白鲜皮、黄芩等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/long-dan-er-miao-san' } }
  ]
};
