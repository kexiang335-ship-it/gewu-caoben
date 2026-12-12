// 逐项原文仅支持对应物种与观察主题。记录问题由本站编辑。
window.FIELD_NOTES = {
  checked: '2026-12-12',
  signals: [
    {"id":"energy","series":"immunity","species":"犬","title":"散步时频频停下","observe":"和平时走同一段路，在哪儿开始落后？","alert":"呼吸费力、昏倒或站不起来，立即急诊。","source":{"org":"康奈尔大学","topic":"犬的疼痛表现","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/recognizing-pain-dogs"},"log":["散步时长与平时的差别","有无跛行或喘气","休息后的状态"]},
    {"id":"digestion","series":"digestion","species":"犬","title":"软便或腹泻","observe":"记下换粮、加餐和排便的先后顺序。","alert":"黑便、血便或腹泻不止，立即联系急诊。","source":{"org":"康奈尔大学","topic":"犬腹泻","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/diarrhea"},"log":["每天次数、颜色和形状","吃过什么新食物","有无呕吐或精神差"]},
    {"id":"liver","series":"liver","species":"犬","title":"肝脏检查异常","observe":"对照两次报告上的日期、单位和参考范围。","alert":"眼白或牙龈发黄要尽快就医。出现抽搐或意识异常，立即急诊。","source":{"org":"默沙东兽医手册","topic":"犬肝胆疾病","url":"https://www.msdvetmanual.com/dog-owners/digestive-disorders-of-dogs/disorders-of-the-liver-and-gallbladder-in-dogs"},"log":["报告日期、指标与单位","近期药物与补充剂","眼白颜色、食欲和体重"]},
    {"id":"joints","series":"joints","species":"犬","title":"起身慢，犹豫上楼","observe":"留意刚睡醒和走动一会儿后的差别。","alert":"突然严重跛行、无法站立或剧痛，立即急诊。","source":{"org":"康奈尔大学","topic":"犬骨关节炎","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/osteoarthritis"},"log":["哪条腿不敢用力","什么动作最费劲","最近有无受伤"]},
    {"id":"skin","series":"skin","species":"犬","title":"抓痒、掉毛","observe":"看它反复舔咬的部位，拍下皮肤和被毛。","alert":"抓破皮、渗液或反复发作，尽快就诊。","source":{"org":"康奈尔大学","topic":"犬皮肤瘙痒","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/atopic-dermatitis-atopy"},"log":["总在抓哪里","有无红斑或破皮","近期洗护、驱虫和饮食变化"]},
    {"id":"water","species":"猫","title":"多喝水，多排尿","observe":"水碗添了几次？猫砂里的尿团有没有变大？","alert":"饮水排尿明显增加请尽快就诊。蹲盆却尿不出，立即急诊。","source":{"org":"康奈尔大学","topic":"猫的饮水与排尿","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-diabetes"},"log":["水碗是否共用","尿团数量和大小","体重与食欲变化"]},
    {"id":"dental","species":"犬猫","title":"口臭、牙结石","observe":"留意口气、牙面沉积物和牙龈的变化。","alert":"牙龈出血、松牙或进食疼痛，尽快检查口腔。","source":{"org":"上海市农业农村委","topic":"口腔护理","url":"https://nyncw.sh.gov.cn/bwbdcwl/20260916/698a55017b0542dcb7e8a75dea388030.html"},"log":["口气变化","牙龈颜色与出血","咀嚼与吞咽变化"]},
    {"id":"ear","species":"犬","title":"反复甩头、抓耳","observe":"单侧还是两侧？有无异味或分泌物？","alert":"耳痛、持续甩头或头歪，尽快联系兽医。","source":{"org":"康奈尔大学","topic":"犬耳部瘙痒","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/itchy-ear-problems"},"log":["哪侧耳朵","分泌物的颜色、气味","洗澡、游泳和用药记录"]},
    {"id":"eye","species":"猫","title":"眯眼、流泪","observe":"分清单眼和双眼，留意眼红与分泌物。","alert":"睁不开眼、明显眼痛或突然看不见，立即就医。","source":{"org":"康奈尔大学","topic":"猫眼部异常","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/conjunctivitis"},"log":["哪只眼睛","分泌物颜色","有无眼红、畏光或外伤"]},
    {"id":"resp","species":"猫","title":"张口喘气、呼吸费力","observe":"胸腹起伏明显，可能伴伸颈或张口呼吸。","alert":"呼吸费力请立即急诊，不要等待记录完成。","source":{"org":"康奈尔大学","topic":"猫呼吸困难","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/dyspnea-difficulty-breathing"},"log":["何时开始","发作前在做什么","近期病史与用药"]},
    {"id":"weight","species":"犬猫","title":"体重或腰线变化","observe":"用同一台秤称重，摸一摸肋骨，俯看腰线。","alert":"体重持续变化却找不到原因，预约兽医评估。","source":{"org":"WSAVA","topic":"犬猫体况评分图","url":"https://wsava.org/wp-content/uploads/2025/06/WSAVA_BCSCat_BCSDog_Nutrition_250612.pdf"},"log":["历次称重日期和读数","腰线与肋骨触感","零食和正餐的变化"]},
    {"id":"vomit","species":"猫","title":"呕吐","observe":"留意离上次进食多久，吐出的是食物、液体还是毛团。","alert":"呕吐带血、反复呕吐或伴虚弱，立即联系兽医。","source":{"org":"康奈尔大学","topic":"猫呕吐","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/vomiting"},"log":["发生时间与次数","呕吐物的样子","有无误食和食欲变化"]},
    {"id":"behavior","species":"猫","title":"总舔同一处","observe":"分开被毛，看看有没有短毛、秃斑或皮肤发红。","alert":"反复舔到脱毛或破皮，请先就医排查疼痛和皮肤问题。","source":{"org":"康奈尔大学","topic":"猫过度理毛","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/cats-lick-too-much"},"log":["反复舔哪里","出现的时间和频率","皮肤及家庭环境变化"]},
    {"id":"senior","species":"犬猫","title":"老年犬猫作息改变","observe":"记录夜间走动、进食和上下台阶的变化。","alert":"突然虚弱、倒地或站不起来，立即急诊。","source":{"org":"AAHA","topic":"老年犬猫评估","url":"https://www.aaha.org/wp-content/uploads/2022/12/2023-aaha-senior-care-guidelines-for-dogs-and-cats.pdf"},"log":["从哪天开始","睡眠与活动习惯","近期检查和在用药物"]},
    {"id":"blocked","species":"猫","title":"频繁蹲盆却尿不出","observe":"反复进出猫砂盆，用力却只排几滴或没有尿。","alert":"可能发生尿路阻塞，立即急诊。","source":{"org":"康奈尔大学","topic":"猫下尿路疾病","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-lower-urinary-tract-disease"},"log":["最后一次正常排尿时间","有无叫声、血尿或呕吐","既往泌尿病史"]},
    {"id":"bloat","species":"犬","title":"反复干呕、腹部胀大","observe":"想吐却吐不出来，可能伴流涎、来回踱步。","alert":"疑似胃扩张或扭转，立即急诊。","source":{"org":"康奈尔大学","topic":"犬胃扩张扭转","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/gastric-dilatation-volvulus-gdv-or-bloat"},"log":["何时开始干呕","腹部外观的变化","最近一次进食时间"]},
    {"id":"heat","species":"犬","title":"受热后喘气不停","observe":"剧烈喘气、流涎，走路不稳或反应迟钝。","alert":"疑似中暑，移到阴凉处并立即联系急诊。","source":{"org":"康奈尔大学","topic":"犬中暑","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/heatstroke-medical-emergency"},"log":["受热时间与环境","精神与步态","已经做过哪些处理"]},
    {"id":"seizure","species":"犬","title":"突然抽搐","observe":"记下起止时间。不要把手伸进犬嘴里。","alert":"抽搐时立即联系急诊，尤其是持续或接连发作。","source":{"org":"康奈尔大学","topic":"犬癫痫发作","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/managing-seizures"},"log":["每次发作多久","总共几次","发作间是否恢复意识"]},
    {"id":"appetite","species":"猫","title":"突然不吃东西","observe":"闻一闻就走，还是想吃却嚼不动？","alert":"猫突然拒食应尽快联系兽医，不要等几天再看。","source":{"org":"康奈尔大学","topic":"猫食欲不振","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/anorexia"},"log":["最后一次正常进食","实际吃进去多少","是否流涎、呕吐或躲藏"]},
    {"id":"toxin","species":"犬","title":"疑似误食有毒物","observe":"保留原包装，尽量估计误食时间与数量。","alert":"即使没有症状也应立即联系急诊，勿自行催吐。","source":{"org":"康奈尔大学","topic":"犬误食急救","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/first-aid-poisonous-substances"},"log":["原包装和成分","误食时间及大致数量","体重与现有表现"]}
  ],
  films: [
  [
    "BV1Bc411w7UJ",
    "新手养猫的日常准备",
    "桃鱼七夕大脸萌"
  ],
  [
    "BV1Tu411x7hn",
    "幼犬到家的第一周",
    "艾老师-宠物行为训练"
  ],
  [
    "BV1reHrzoEsa",
    "给猫刷牙",
    "羊羊在养猫"
  ],
  [
    "BV1LG4y1i7Fw",
    "猫咪剪指甲与日常护理",
    "李多猫UMAO"
  ],
  [
    "BV1LPx3z6E45",
    "犬难产就医案例（含医疗画面）",
    "兽医侠脑哥"
  ],
  [
    "BV1UV4y1L7Sv",
    "医生与兽医谈养宠习惯",
    "大物是也"
  ]
],
  photos: [
    {"id":"family","caption":"母猫和幼猫","author":"Maximus Beaumont","url":"https://unsplash.com/photos/a-mother-cat-nurses-her-kittens-k6i1NKpSKW0"},
    {"id":"puppy","caption":"毯子旁的小狗","author":"Viktoria Lavrynenko","url":"https://unsplash.com/photos/a-puppy-laying-on-the-floor-next-to-a-blanket-ZvspET7SMhw"},
    {"id":"nursing","caption":"母犬和幼犬","author":"Rafael Hoyos Weht","url":"https://unsplash.com/photos/a-mother-dog-nurses-her-puppies-in-the-grass-F7hRhBlR11c"},
    {"id":"kitten","caption":"睡梦中的幼猫","author":"Zetong Li","url":"https://unsplash.com/photos/a-small-kitten-sleeping-on-top-of-a-blanket-yP9RVhXbC60"},
  {
    "id": "meal",
    "caption": "饭碗旁",
    "author": "Ayla Verschueren",
    "url": "https://unsplash.com/photos/a-brown-and-white-dog-eating-food-out-of-a-bowl-Qvbr5Uxgz_Q"
  },
  {
    "id": "water",
    "caption": "水碗边",
    "author": "Carolien van Oijen",
    "url": "https://unsplash.com/photos/cat-drinking-water-from-bowl-E5HmmWbknoQ"
  },
  {
    "id": "run",
    "caption": "草地奔跑",
    "author": "Marian Florinel Condruz",
    "url": "https://unsplash.com/photos/a-golden-retriever-dog-running-in-a-grassy-field-ZWP0VKqgupw"
  },
  {
    "id": "walk",
    "caption": "户外活动",
    "author": "Michelle Huber",
    "url": "https://unsplash.com/photos/golden-retriever-running-on-green-grass-field-during-daytime-b7MWU185w3s"
  },
  {
    "id": "coat",
    "caption": "理毛",
    "author": "C",
    "url": "https://unsplash.com/photos/an-orange-tabby-cat-grooming-its-paw-ubg-07k3VOc"
  }
],
  references: [
    {"id":"cncat","title":"上海市农业农村委 · 饲养宠物猫","url":"https://nyncw.sh.gov.cn/bwbdcwl/20230926/e76d3ba8229b45cba3c7b6f0a489112d.html","kind":"专栏资料","note":"饲养宠物猫"},
    {"id":"cndog","title":"上海市政府 · 虹口区养犬办事指南（当地示例）","url":"https://www.shanghai.gov.cn/nw17239/20260708/e44b5502609740328edd4176e96dfd72.html","kind":"专栏资料","note":"虹口区养犬办事指南（当地示例）"},
    {"id":"newcat","title":"康奈尔大学 · 猫到家前的准备","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/choosing-and-caring-your-new-cat","kind":"专栏资料","note":"猫到家前的准备"},
    {"id":"newdog","title":"英国 PDSA · 接幼犬用品清单","url":"https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/new-puppy-checklist","kind":"专栏资料","note":"接幼犬用品清单"},
    {"id":"dogday","title":"英国 PDSA · 幼犬到家第一天","url":"https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/first-day-and-night-with-puppy","kind":"专栏资料","note":"幼犬到家第一天"},
    {"id":"whelp","title":"英国 PDSA · 犬分娩与急诊","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/whelping-a-guide-to-your-dog-giving-birth","kind":"专栏资料","note":"犬分娩与急诊"},
    {"id":"queen","title":"英国 PDSA · 猫分娩与急诊","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/cat-labour-a-guide-to-your-cat-giving-birth","kind":"专栏资料","note":"猫分娩与急诊"},
    {"id":"labor","title":"默沙东兽医手册 · 犬猫分娩与产后护理","url":"https://www.msdvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/labor-delivery-and-postpartum-care-in-bitches-and-queens","kind":"专栏资料","note":"犬猫分娩与产后护理"},
    {"id":"neonate","title":"默沙东兽医手册 · 新生幼犬幼猫照护","url":"https://www.msdvetmanual.com/management-and-nutrition/management-of-the-neonate/management-of-the-neonate-in-dogs-and-cats","kind":"专栏资料","note":"新生幼犬幼猫照护"},
    {"id":"dogbirth","title":"康奈尔大学 · 母犬正常产程","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/normal-whelping-process","kind":"专栏资料","note":"母犬正常产程"},
    {"id":"catbirth","title":"VCA 动物医院 · 母猫妊娠与分娩","url":"https://vcahospitals.com/know-your-pet/pregnancy-and-parturition-in-cats","kind":"专栏资料","note":"母猫妊娠与分娩"},
  {"id":"urgent-table","title":"默沙东兽医手册 · 何时就医","url":"https://www.merckvetmanual.com/multimedia/table/when-to-see-a-veterinarian","kind":"兽医手册","note":"急诊与尽快就诊的区别"},
  {
    "id": "foodplan",
    "title": "康奈尔大学 · 犬的饮食评估",
    "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/re-evaluating-your-dogs-diet",
    "kind": "原始资料",
    "note": "犬的饮食评估"
  },
  {
    "id": "foodsafe",
    "title": "美国 FDA · 宠物食品卫生",
    "url": "https://www.fda.gov/animal-veterinary/animal-health-literacy/tips-safe-handling-pet-food-and-treats",
    "kind": "原始资料",
    "note": "宠物食品卫生"
  },
  {
    "id": "weight-cn",
    "title": "上海市农业农村委 · 犬猫肥胖",
    "url": "https://nyncw.sh.gov.cn/bwbdcwl/20230210/6b69af0b715948e08a66fe79fedd5ac1.html",
    "kind": "原始资料",
    "note": "犬猫肥胖"
  },
  {
    "id": "oral-cn",
    "title": "上海市农业农村委 · 犬猫口腔护理",
    "url": "https://nyncw.sh.gov.cn/bwbdcwl/20260916/698a55017b0542dcb7e8a75dea388030.html",
    "kind": "原始资料",
    "note": "犬猫口腔护理"
  },
  {
    "id": "care-cn",
    "title": "上海市农业农村委 · 耳、齿、眼护理",
    "url": "https://nyncw.sh.gov.cn/bwbdcwl/20240321/9a53cbbe3ae04b69a4f2883daaf8857b.html",
    "kind": "原始资料",
    "note": "耳、齿、眼护理"
  },
  {
    "id": "bcs",
    "title": "WSAVA · 犬猫体况评分图",
    "url": "https://wsava.org/wp-content/uploads/2025/06/WSAVA_BCSCat_BCSDog_Nutrition_250612.pdf",
    "kind": "原始资料",
    "note": "犬猫体况评分图"
  }
]
};
