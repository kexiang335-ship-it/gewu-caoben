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
    digestion: { baseline: '先记录饮食与排便；出现持续软便、呕吐或体重下降应由兽医评估。', question: '需要先排除寄生虫、感染或食物不耐受吗？这几天的排便记录还缺什么？', sources: ['vca-herb', 'avma-firstaid'] },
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
    {id:'fediaf',kind:'行业指南',title:'FEDIAF · 犬猫营养指南',note:'按生命阶段查阅原版营养标准。',url:'https://www.fediaf.org/self-regulation/nutritional-guidelines/'},
    {id:'aafco',kind:'标准机构',title:'AAFCO · 宠物食品问答',note:'核对营养声明和“认证”的区别。',url:'https://www.aafco.org/consumers/understanding-pet-food/frequently-asked-questions/'},
    {id:'flavours',kind:'西藏自治区药品监督管理局',title:'中药的药性只有寒和热的区别吗？',note:'四气五味的传统含义，仅用于解释术语。',url:'https://mpa.xizang.gov.cn/yp/ypkp/202008/t20200826_171324.html'},
    {id:'moss',kind:'诊所原文',title:'Mossflower · 犬用配方原文（英文）',note:'用于比对原配料，不能直接套用替换后的克数。',url:'https://mossflowervet.com/homemade-dog-food-recipe/'},
    {id:'judy',kind:'作者原文',title:'Judy Morgan · 猫用鸡肉配方（英文）',note:'知识库中成猫和老年猫配方的参照版本。',url:'https://drjudymorgan.com/blogs/recipes/dr-judys-complete-chicken-recipe-for-cats'},
    {id:'balance',kind:'配方工具',title:'Balance IT · 配方工具',note:'工具页面不提供本地食谱的认证。',url:'https://balance.it/recipes'},
    {id:'cdc',kind:'中国疾控中心营养与健康所',title:'食物营养成分查询平台',note:'按品种和加工状态查每 100 克可食部。未经许可不得商用。',url:'https://nlc.chinanutri.cn/fq/' },
    {id:'triage', kind:'兽医手册', title:'默沙东兽医手册 · 犬猫急诊', note:'哪些情况需要立刻就医，就诊时医生会询问什么。', url:'https://www.merckvetmanual.com/special-pet-topics/emergencies/evaluation-and-initial-treatment-of-dog-and-cat-emergencies'},
    {id:'season-dog',kind:'上海市农业农村委员会',title:'犬一年四季管理的重点是什么？',note:'按季节查犬的日常照护。',url:'https://nyncw.sh.gov.cn/bwbdcwl/20260123/3f192ea5b6e143eb94695fc76f71884b.html'},
    {id:'season-cat',kind:'上海市农业农村委员会',title:'猫的四季管理要点是什么？',note:'梳毛、活动与冬季保暖。',url:'https://nyncw.sh.gov.cn/bwbdcwl/20240913/4a972e244e9e4c5ba485fa35683ba22d.html'},
    {id:'bones',kind:'上海市农业农村委员会',title:'宠物犬不能吃的食物有哪些？',note:'骨头及其他误食风险。',url:'https://nyncw.sh.gov.cn/bwbdcwl/20230410/d8cc8887c9f04f57aca25439c44731ec.html'},
    {id:'home-diet',kind:'兽医指南',title:'AAHA · 自制饮食',note:'与兽医营养专业人员核对配方。',url:'https://www.aaha.org/resources/2021-aaha-nutrition-and-weight-management-guidelines/home-prepared-diets/'},
    { id: 'allium', kind: '兽医手册', title: '默沙东兽医手册 · 葱属植物中毒', note: '犬猫摄入葱蒜的风险，含生、熟及浓缩制品。', url: 'https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals' },
    { id: 'senior-care', kind: '兽医指南', title: 'AAHA · 老年犬猫照护指南', note: '按物种、品种、健康状况和生活阶段评估老年照护需求。', url: 'https://www.aaha.org/wp-content/uploads/2022/12/2023-aaha-senior-care-guidelines-for-dogs-and-cats.pdf' },
    { id: 'moa-label', kind: '农业农村部', title: '宠物饲料标签规定', note: '核对标签信息与功能声称；第20条要求声称有证明材料，禁止把宠物饲料宣传为预防或治疗疾病。', url: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475269.htm' },
    { id: 'moa-herb', kind: '农业农村部', title: '兽用中药临床研究技术指导原则公告', note: '农业农村部按动物和证候发布研究原则；该公告的15项原则面向猪、牛、鸡，不能当作犬猫疗效证据。', url: 'https://www.moa.gov.cn/govpublic/xmsyj/202506/t20250611_6474562.htm' },
    { id: 'wsava', kind: '兽医指南', title: 'WSAVA 全球营养指南与工具', note: '提供饮食史、体重与体况评分等营养评估工具；有中文版资源。', url: 'https://wsava.org/Global-Guidelines/Global-Nutrition-Guidelines/' },
    { id: 'vca-herb', kind: '兽医科普', title: 'VCA 兽医草本治疗说明', note: '提醒人和动物、犬和猫之间的代谢差异；草本使用应先有准确诊断和兽医指导。', url: 'https://vcahospitals.com/know-your-pet/veterinary-herbal-therapy' },
    { id: 'vca-supplement', kind: '兽医科普', title: 'VCA 如何选择宠物补充品', note: '说明补充品证据与质量控制的限制，并提供查看成分标签的要点。', url: 'https://vcahospitals.com/know-your-pet/supplements---selecting-supplements-for-your-pet' },
    { id: 'avma-itch', kind: '兽医协会', title: 'AVMA 宠物瘙痒教育资料', note: '将持续瘙痒作为需要关注的医学问题，而非单纯美容问题。', url: 'https://www.avma.org/resources-tools/practice-management/bring-relief-itchy-pets-veterinary-toolkit' },
    { id: 'avma-firstaid', kind: '兽医协会', title: 'AVMA 宠物急救建议', note: '发生急症时先联系兽医或急诊医院，避免自行处理延误。', url: 'https://www.avma.org/resources-tools/pet-owners/emergencycare/first-aid-tips-pet-owners' },
    { id: 'petzup', kind: '品牌页面', title: 'PetzUp 产品目录与配方页面', note: '仅用于核对市场上存在的产品及其自述成分；不是独立疗效或好评证据。', url: 'https://www.petzup.com/zh-hans/collections/retail' }
  ],
  symptoms: [
    { id: 'energy', title: '散步总在半路停下', observe: '平时能走到哪儿？今天走到哪里就想回家？', series: 'immunity', alert: '呼吸费力、昏倒或无法站立，请立即就医。突然虚弱或拒食也要尽快联系兽医。' },
    { id: 'digestion', title: '大便时干时软', observe: '最近换过粮吗？除了正餐，还吃了什么？', series: 'digestion', alert: '反复呕吐、持续腹泻、便血或精神差，应就医。' },
    { id: 'liver', title: '肝脏指标异常', observe: '把这次和上次报告放在一起，标出用药日期。', series: 'liver', alert: '眼白或牙龈发黄、尿色明显变深、反复呕吐，应及时就医。' },
    { id: 'joints', title: '起身慢，不爱跳了', observe: '它在楼梯口犹豫，还是睡醒后站起来费劲？', series: 'joints', alert: '跛行、疼痛或突然不愿站立，需要兽医检查。' },
    { id: 'skin', title: '掉毛、抓痒或舔毛', observe: '翻开毛看一眼，皮肤有没有发红、结痂或皮屑？', series: 'skin', alert: '抓破皮、渗液、大片脱毛或持续瘙痒，应就医。' }
  ],
  series: [
    { id: 'immunity', title: '活力与免疫', icon: '护', need: '活动减少要查什么？', intro: '它平时一听见拿牵引绳就跑过来，最近却趴着不动。把变化从哪天开始、胃口有没有变一起记下来。', herb: '黄芪、人参、白术等见于传统补气配方；不能据此推断能延寿或预防疾病。', product: { name: 'PetzUp 补气活力配方', scene: '希望了解传统补气类产品的主人；实际适用性需兽医判断。', sign: '活动量下降等表现，须先排查疾病。', ingredients: '红人参、黄芪、白术、当归等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/bu-zhong-yi-qi-tang' } },
    { id: 'digestion', title: '消化与排便', icon: '胃', need: '换粮后怎样记录排便？', intro: '先记录换粮、零食和排便；持续腹泻或呕吐不能当作“脾胃虚弱”自行处理。', herb: '白术、茯苓、陈皮等见于传统健脾和胃配方；犬猫使用需核对具体配方。', product: { name: 'PetzUp 消化与排便配方', scene: '关注排便与食欲日常管理时，可了解其配方信息。', sign: '软便、食欲变化；持续或加重应就医。', ingredients: '白术、茯苓、陈皮、甘草等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/liu-jun-zhi-tang' } },
    { id: 'liver', title: '肝脏检查', icon: '肝', need: '复查要带哪些报告？', intro: '把两次检查的日期、指标、单位和参考范围放在一起。告诉兽医期间换过哪些药、主粮或补充品。', herb: '枸杞子、当归等见于传统滋养肝肾配方；不等于能改善肝功能指标。', product: { name: 'PetzUp 肝肾双补配方', scene: '已有兽医评估、希望了解草本配方时。', sign: '不用于凭外观判断肝病；异常指标应复诊。', ingredients: '生地黄、枸杞子、当归、麦门冬等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/yi-guan-jian' } },
    { id: 'joints', title: '关节与骨骼', icon: '骨', need: '走路慢就要补钙吗？', intro: '起身慢可能与疼痛、体重或年龄有关。完整主粮之外是否需要补钙，要按饮食结构判断。', herb: '独活、杜仲、桑寄生等见于传统关节养护配方；草本配方不等于补钙。', product: { name: 'PetzUp 关节骨骼配方', scene: '关注关节活动的主人，可了解其草本配方。', sign: '起身变慢、活动减少；跛行和疼痛须就医。', ingredients: '独活、杜仲、桑寄生等；该产品并非钙补充剂。', url: 'https://www.petzup.com/zh-hans/products/du-huo-ji-sheng-tang' } },
    { id: 'skin', title: '皮肤与被毛', icon: '毛', need: '换毛还是皮肤痒？', intro: '梳子上留下的毛多了，还是总在舔同一个地方？拍一张局部照片，再记下最近洗澡和驱虫的时间。', herb: '地肤子、白鲜皮等见于传统皮肤配方；不能替代病因检查。', product: { name: 'PetzUp 皮肤舒缓配方', scene: '了解草本皮肤产品时，先核对兽医诊断与配方。', sign: '抓痒、皮屑或掉毛；红肿渗液应就医。', ingredients: '地肤子、白鲜皮、黄芩等（以片剂标签为准）。', url: 'https://www.petzup.com/zh-hans/products/long-dan-er-miao-san' } }
  ],
  seriesExtra: {
    immunity: { daily: ['按时疫苗与驱虫，记录体重与体况', '保证完整均衡饮食，不靠单一补充品', '规律作息与适量运动；活力下降先查原因'], myths: ['「吃补品就不生病」——疫苗、驱虫与营养才是基础', '「越贵越补」——成分、剂量要对着标签看'] },
    digestion: { daily: ['换粮时写下新旧粮的比例和每天排便的次数', '固定喂食时间，避免频繁换零食', '持续软便请联系兽医，询问是否需要留样'], myths: ['「软便就是脾胃虚」——先排除寄生虫、感染、食物不耐受', '「益生菌万能」——菌株与剂量要对应具体问题'] },
    liver: { daily: ['按兽医安排复查肝指标', '核对正在用的药与补充品，防相互作用', '控制体重，避免霉变食物'], myths: ['「护肝片能降指标」——不能替代病因治疗', '「眼白发黄才要紧」——异常指标可能毫无外观表现'] },
    joints: { daily: ['定期称重，和兽医一起看体况', '做低冲击运动，避免滑地跳跃', '记录起身、上下楼变化并拍视频'], myths: ['「关节不好就补钙」——多数是软骨与炎症问题', '「老了就该慢」——疼痛可管理，应先评估'] },
    skin: { daily: ['按兽医确认的计划做体外驱虫，勤查耳根与趾间', '洗澡后彻底吹干，选温和洗护', '记录瘙痒部位与季节性变化'], myths: ['「掉毛就是缺营养」——先排查寄生虫、过敏与内分泌', '「草本止痒更安全」——不能替代病因检查'] }
  },
  extraSignals: [
    { id: 'water', tag: '饮水排尿', title: '喝得多、尿得多', observe: '突然饮水、排尿明显增多，或尿色变深；记录每日饮水量与排尿次数。', alert: '反复蹲下却尿不出来，请立即联系急诊兽医。饮水增多或尿色异常也要尽快就诊。' },
    { id: 'dental', tag: '口腔', title: '口臭、牙结石', observe: '口气变重、牙龈红肿、进食偏一侧或咀嚼变慢。', alert: '牙龈出血、牙齿松动或无法进食，应做口腔检查。' },
    { id: 'ear', tag: '耳道', title: '甩头、抓耳', observe: '频繁甩头抓耳，耳道有异味或分泌物，耳廓发红。', alert: '耳道流脓、明显疼痛或头歪，需排查耳道感染。' },
    { id: 'eye', tag: '眼睛', title: '眼屎多、流泪', observe: '眼分泌物增多、流泪、畏光，眼白或结膜发红。', alert: '眼睑肿胀、角膜发白或突然睁不开眼，尽快就医。' },
    { id: 'resp', tag: '呼吸', title: '咳嗽、呼吸变快', observe: '运动后或夜间咳嗽，呼吸变快、张口呼吸。', alert: '呼吸急促费力、舌色发紫或持续咳嗽，立即就医。' },
    { id: 'weight', tag: '体况', title: '体重明显变化', observe: '短期内明显变胖或变瘦；每月固定时间称重并做体况评分。', alert: '无原因持续消瘦或暴增，需排查内分泌、消化或肿瘤等。' },
    { id: 'vomit', tag: '呕吐', title: '偶尔或反复呕吐', observe: '偶发一次且精神食欲正常可先观察；记录频率、时间与内容物。', alert: '反复呕吐、呕吐物带血、伴精神沉郁或腹痛，应就医。' },
    { id: 'behavior', tag: '行为', title: '应激与行为改变', observe: '搬家、换粮、来客后出现躲藏、乱排泄或过度舔舐。', alert: '持续不吃不喝、攻击或自伤，需行为与医学评估。' },
    { id: 'senior', tag: '老年', title: '老年日常养护', observe: '和兽医商定复查间隔，关注体重、饮水、活动与认知变化。', alert: '突然虚弱、站不稳或夜间嚎叫，需及时评估。' }
  ],
  redFlags: [
    '呼吸困难、舌色发紫或猫张口喘气',
    '持续抽搐、昏倒或意识不清',
    '无法站立、明显疼痛或后肢瘫痪',
    '反复呕吐腹泻并精神沉郁、脱水',
    '尿不出、尿血或排尿困难',
    '眼睑肿胀、角膜发白或突然失明',
    '误食洋葱、葡萄、巧克力、木糖醇等',
    '外伤出血不止或疑似骨折',
    '体温异常（过高或过低）',
    '中毒或误服药物'
  ],
  observeFirst: [
    '偶发一次呕吐，之后精神食欲正常',
    '换粮后短暂软便，无血、无脱水',
    '季节交替轻微掉毛，皮肤无红肿',
    '运动后短暂喘，休息即恢复',
    '单次轻微抓挠，皮肤无破损渗液',
    '新环境短时躲藏，仍能进食饮水'
  ],
  seasons: [
    { name: '春', dog: '换毛与体外寄生虫活跃，按计划驱虫、勤梳毛；花粉季留意皮肤瘙痒。', cat: '换毛期勤梳毛防毛球；开窗注意坠落与走失。', tip: '外出回家后检查被毛，留意蜱虫。' },
    { name: '夏', dog: '避开正午高温遛狗，备足饮水；短鼻犬重点防中暑。', cat: '保持通风阴凉，饮水要新鲜；注意空调温差。', tip: '中暑表现为急喘、流涎、站不稳，需立即降温就医。' },
    { name: '秋', dog: '食欲回升，注意控制体重；换季皮肤与关节易波动。', cat: '增加饮水，预防泌尿问题；注意保暖过渡。', tip: '秋季进补要适量，先保证主粮完整均衡。' },
    { name: '冬', dog: '老年与短毛犬注意保暖；减少湿冷地面久卧。', cat: '提供温暖窝点，饮水勿过冷；警惕取暖设备烫伤。', tip: '冬季也要和兽医确认驱虫计划。' }
  ],
  faqs: [
    { q: '狗狗软便是不是脾胃虚弱？', a: '不一定。先排查换粮、零食、寄生虫、感染或食物不耐受；持续、带血或伴精神差应就医，不能只当「脾胃虚」自行调理。' },
    { q: '人用中药可以给犬猫吃吗？', a: '不建议。人和犬猫的代谢、剂量与靶器官差异很大，人用中成药可能含对宠物有毒成分。任何药材使用前先咨询执业兽医。' },
    { q: '「草本」「天然」就一定安全吗？', a: '不是。天然不等于安全，剂量、品种与个体差异都会影响；犬猫对许多植物成分代谢能力差，尤其是猫。' },
    { q: '保健产品能替代处方粮吗？', a: '不能。已确诊疾病（如慢性肾病）须按兽医处方饮食管理，草本或补充品只能作为辅助讨论，不能替代。' },
    { q: '自制鲜食要注意什么？', a: '把整份食谱、食材生熟状态和补充剂标签交给兽医营养专业人员核对。只算热量看不出营养是否齐全。' },
    { q: '猫可以吃素吗？', a: '不可以。猫是严格肉食动物，需要从饮食中获得牛磺酸等营养素。请让兽医评估整份饮食。' },
    { q: '多久做一次体检？', a: '犬猫进入老年期的时间有差异。结合物种、品种、既往病史和最近的检查结果，向兽医确认复查时间。' },
    { q: '驱虫要全年做吗？', a: '请兽医根据当地寄生虫流行情况、外出习惯和所用产品安排频率。' },
    { q: '换粮需要多久？', a: '逐步减少旧粮，记录食欲和排便。正在吃处方粮或有不适时，先问兽医怎么换。' },
    { q: '出现异常先观察还是先就医？', a: '急症（呼吸费力、抽搐、尿不出、误食毒物等）立即就医；轻微且精神食欲正常可短期记录观察，但持续不缓解应就诊。' }
  ],
  glossary: [
    { term: '辨证论治', def: '中兽医根据个体证候确定治则，同病可能异治、异病可能同治。' },
    { term: '四气', def: '寒、热、温、凉四种药性趋向，描述作用倾向，不是入口温度。' },
    { term: '五味', def: '酸、苦、甘、辛、咸，代表不同功能归类，不是味觉评分。' },
    { term: '治未病', def: '在疾病发生前调养预防，食养是其温和手段之一。' },
    { term: '脾胃', def: '中兽医功能系统，主运化，即消化吸收与水液代谢。' },
    { term: '肝肾', def: '肝主疏泄藏血，肾藏精主水；不等同解剖学器官。' },
    { term: '药食同源', def: '某些材料既可作食物又有药用价值；不等于对犬猫安全。' },
    { term: 'AAFCO', def: '美国饲料管理协会，制定犬猫营养标准，不认证具体食谱。' },
    { term: 'FEDIAF', def: '欧洲宠物食品行业的营养标准。' },
    { term: 'RER', def: '静息能量需求，常用 70 × 体重(kg)^0.75 估算。' },
    { term: '体况评分 BCS', def: '用手触摸肋骨与腰线评估胖瘦，常用 1–9 分。' },
    { term: '牛磺酸', def: '猫必需氨基酸，缺乏可致心肌与视力问题。' },
    { term: '钙磷比 Ca:P', def: '把同一份食物里的钙、磷换成相同单位，再用钙量除以磷量。单一食材的比值不能代表全天饮食。' },
    { term: '处方粮', def: '针对特定疾病、需兽医指导使用的全价食品。' }
  ]
};
