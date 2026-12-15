// 犬猫院前急救。来源及范围见 SOURCES.md，clues 每行对应表现、处置和可选的目标条目。
window.FIRST_AID = {
  sources: {
    grapes: {"name":"康奈尔大学 · 犬误食葡萄","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/grape-and-raisin-toxicity"},
    chocolate: {"name":"PDSA · 犬误食巧克力","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/chocolate-poisoning"},
    toxins: {"name":"康奈尔大学 · 常见毒物","url":"https://www.vet.cornell.edu/hospitals/pharmacy/consumer-clinical-care-guidelines-animals/small-animal-toxins"},
    syncope: {"name":"VCA · 犬昏厥与抽搐","url":"https://vcahospitals.com/healthy-paws/know-your-pet/seizures-and-syncope"},
    cdc: {"name":"美国 CDC · 安全接触","url":"https://www.cdc.gov/healthy-pets/emergency-preparedness/"},
    guide: {"name":"RECOVER · 犬猫急救","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13505871/"},
    cpr: {"name":"美国红十字会 · 心肺复苏","url":"https://www.redcross.org/take-a-class/cpr/performing-cpr/pet-cpr"},
    urgent: {"name":"康奈尔大学 · 犬猫急诊","url":"https://www.vet.cornell.edu/hospitals/services/emergency-and-critical-care-0"},
    dog: {"name":"康奈尔大学 · 犬呼吸困难","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/recognizing-and-responding-canine-respiratory-distress"},
    cat: {"name":"PDSA · 猫呼吸困难","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/breathing-problems-in-cats"},
    bloat: {"name":"PDSA · 犬腹胀","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/bloat-swollen-belly-in-dogs"},
    avma: {"name":"美国兽医协会 · 急救手册","url":"https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-pet-first-aid-2025.pdf"},
    xylitol: {"name":"美国 FDA · 木糖醇","url":"https://www.fda.gov/animal-veterinary/animal-health-literacy/paws-xylitol-toxic-dogs"},
    lily: {"name":"美国 FDA · 猫与百合","url":"https://www.fda.gov/animal-veterinary/animal-health-literacy/lovely-lilies-and-curious-cats-dangerous-combination"},
    toxin: {"name":"美国 FDA · 危险物品","url":"https://www.fda.gov/animal-veterinary/animal-health-literacy/potentially-dangerous-items-your-pet"},
    heat: {"name":"香港渔护署 · 犬中暑","url":"https://www.pets.gov.hk/sc_chi/publications_and_downloads/files/Take_care_of_your_dog_chi_23082024_LR.pdf#page=79"},
    cool: {"name":"PDSA · 中暑降温","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-heatstroke"},
    wound: {"name":"PDSA · 伤口异物","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-cuts-and-grazes"},
    move: {"name":"PDSA · 搬运","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/how-to-safely-move-an-injured-pet"},
    seizure: {"name":"PDSA · 抽搐","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-fitsseizures-in-pets"},
    allergy: {"name":"PDSA · 过敏","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-allergic-reactions-and-insect-stings"},
    burn: {"name":"PDSA · 烫伤","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-burns"},
    urine: {"name":"康奈尔大学 · 猫尿路阻塞","url":"https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-lower-urinary-tract-disease"},
    eye: {"name":"PDSA · 眼部护理","url":"https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/eye-problems-in-pets"},
    collapse: {"name":"PDSA · 倒地急救","url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-collapsed-pets"},
    trauma: {"name":"VCA · 眼部急症","url":"https://vcahospitals.com/urgent-care/health-concerns/eye-issues"},
    drool: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/drooling-in-dogs","name":"PDSA · 犬流涎"},
    saliva: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/drooling-in-cats","name":"PDSA · 猫流涎"},
    bitter: {"url":"https://vcahospitals.com/southwest-freeway/know-your-pet/giving-liquid-medication-to-cats","name":"VCA · 猫口服药"},
    epilepsy: {"url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/idiopathic-epilepsy-dogs","name":"康奈尔大学 · 犬癫痫"},
    rescue: {"url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/managing-seizures","name":"康奈尔大学 · 犬发作急救"},
    risk: {"url":"https://www.cdc.gov/rabies/hcp/veterinarians/","name":"美国 CDC · 狂犬病表现"},
    rabies: {"url":"https://www.ndcpa.gov.cn/jbkzzx/c100081/common/content/content_1715172596229992448.html","name":"国家疾控局 · 人暴露处置"},
    toad: {"url":"https://stories.tamu.edu/news/2025/04/03/a-toad-ally-unexpected-danger-protecting-pets-from-toxic-amphibians/","name":"得州农工大学 · 蟾蜍"},
    bufotoxin: {"url":"https://www.merckvetmanual.com/toxicology/toad-poisoning/toad-poisoning-in-dogs-and-cats","name":"默沙东兽医手册 · 蟾蜍中毒"},
    tick: {"url":"https://www.vmd.defra.gov.uk/ProductinformationDatabase/files/SPC_Documents/SPC_3131731.PDF#page=3","name":"英国兽药局 · 氯菊酯"},
    flea: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/permethrin-toxicity-in-cats","name":"PDSA · 猫误用驱虫药"},
    chemical: {"url":"https://www.merckvetmanual.com/toxicology/toxicoses-from-household-hazards/toxicoses-from-corrosive-agents-in-animals","name":"默沙东兽医手册 · 腐蚀剂"},
    wash: {"url":"https://www.merckvetmanual.com/emergency-medicine-and-critical-care/wound-management-in-small-animals/initial-wound-management-in-small-animals","name":"默沙东兽医手册 · 冲洗"},
    bite: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-bite-wounds","name":"PDSA · 咬伤"},
    stinger: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/insect-bites-and-stings-in-dogs","name":"PDSA · 犬被蜇"},
    stingcat: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/insect-bites-and-stings-in-cats","name":"PDSA · 猫被蜇"},
    sugardog: {"url":"https://www.aaha.org/resources/2026-aaha-diabetes-management-guidelines-for-dogs/section-8-client-education/","name":"美国动物医院协会 · 犬低血糖"},
    sugarcat: {"url":"https://healthtopics.vetmed.ucdavis.edu/health-topics/feline/diabetes-mellitus-cats-owner-instructions","name":"加州大学戴维斯分校 · 猫糖尿病"},
    object: {"url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/gastrointestinal-foreign-body-obstruction-dogs","name":"康奈尔大学 · 犬胃肠异物"},
    line: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/bowel-obstructionintestinal-blockage-in-cats","name":"PDSA · 猫肠梗阻"},
    care: {"url":"https://healthtopics.vetmed.ucdavis.edu/health-topics/guide-pet-emergencies","name":"加州大学戴维斯分校 · 急症"},
    stomach: {"url":"https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/gastric-dilatation-volvulus-gdv-or-bloat","name":"康奈尔大学 · 胃扩张扭转"},
    nausea: {"url":"https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/vomiting-in-dogs","name":"默沙东兽医手册 · 犬呕吐"},
    pain: {"url":"https://www.fda.gov/animal-veterinary/animal-health-literacy/get-facts-about-pain-relievers-pets","name":"美国 FDA · 止痛药"},
    poison: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-poisons-and-toxins","name":"PDSA · 误食急救"},
    rat: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/rat-poisoning-in-dogs","name":"PDSA · 灭鼠药"},
    law: {"url":"https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/202410/t20241008_3912251.html","name":"国务院 · 兽药管理条例"},
    dose: {"url":"https://www.moa.gov.cn/govpublic/xmsyj/202410/P020241009379159266683.pdf#page=1","name":"农业农村部 · 犬用咀嚼片"},
    blood: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-bleeding","name":"PDSA · 出血"},
    air: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-pets-struggling-to-breathe","name":"PDSA · 呼吸急救"},
    catvomit: {"url":"https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/vomiting-in-cats","name":"PDSA · 猫呕吐"}
  },
  cases: [
    {
      id: "foam",
      signals: [],
      menu: "口吐白沫",
      first: "先看呼吸",
      keywords: "吐白泡 白色泡沫 吐白沫 流口水 吐泡泡 嘴里冒泡 口水多 流涎 吐白色泡沫 口吐泡沫 嘴边白沫",
      title: "突然口吐白沫、口水拉丝",
      lead: "先看胸口起伏，轻声叫它。叫不醒又没有正常呼吸，立刻开始抢救。",
      jump: "faint",
      tools: "手机免提、刚接触过的物品包装、通风的外出箱",
      clues: [
        ["刚吃东西或咬玩具，抓嘴、吸不进气","可能有异物堵住气道。能用力咳就让它咳，吸不进气立刻按卡喉急救。","choke"],
        ["倒地、蹬腿、下巴抖，叫它没反应","可能在抽搐。移开硬物，别掰嘴。发作停后马上看呼吸。","seizure"],
        ["药板破了，或舔到清洁液、灭鼠饵","可能中毒或口腔被灼伤。停止接触，立即打给急诊，别催吐。","toxin"],
        ["猫刚用过犬用滴剂，或舔了刚驱虫的狗","核对有无氯菊酯。即使暂时没发抖，也要立即联系急诊。","permethrin"],
        ["刚在草丛里叼过蟾蜍，牙龈鲜红","可能受蟾蜍毒素刺激。先隔开，别往喉咙冲水。","toad"],
        ["刚暴晒或剧烈活动，喘得厉害、脚下发软","考虑中暑。马上转到阴凉处，凉水淋湿身体，避开口鼻并联系急诊。","heat"],
        ["腹部反复用力，只吐一点白泡，肚子鼓起来","这要按干呕处理。狗要警惕胃扩张扭转，即刻送医。","bloat"],
        ["猫刚吃过兽医开的苦药，仍能正常回应和呼吸","苦味也会引起泡沫。先核对药名和用量，别自行补一剂。持续流涎、精神变差或药量不对就立即就医。","medicine"],
        ["还清醒，但不停吞咽、用爪子蹭嘴或拒食","可能恶心、口腔疼痛或卡了线头。不要掰嘴探查，立即联系兽医。看见线头也别拉。","foreign"]
      ],
      steps: [
        "分清泡沫是从嘴角不断流出，还是肚子一收一收后吐出来。前者多是唾液，后者更像呕吐。泡沫的颜色不能说明病因。",
        "找不到明确诱因、泡沫不停或反复出现，马上联系宠物医院。若呼吸吃力、虚弱或怀疑中毒，直接去急诊。",
        "若还有异常攻击、吞咽困难，又可能被来历不明的动物咬过，人与宠物先远离，联系当地动物防疫部门。人被咬抓伤或破损皮肤接触唾液，立即处理暴露。"
      ],
      avoid: "不要试喂水、牛奶或药来测试能否吞咽。别把手伸进嘴里，也别根据泡沫判断是否患狂犬病。",
      next: "bite",
      refs: ["drool","saliva","bitter","epilepsy","nausea","risk","rabies","stomach","guide"]
    },
    {
      id: "resp",
      signals: ["resp","gums"],
      menu: "喘不过气",
      first: "安静送医",
      title: "呼吸费力、舌头发紫，或猫张口喘",
      tools: "车内空调、折好的小毛巾",
      steps: [
        "马上去最近能接诊的宠物医院。轻声安抚，减少搬动，开空调让车内保持凉爽。",
        "狗已经虚弱到站不住，但还有呼吸时，让它胸腹朝下趴着。用折好的毛巾轻托下巴，让脖子自然伸直。"
      ],
      avoid: "别紧抱胸口，也别用嘴套或毛巾捂住口鼻。",
      refs: ["dog","cat","move","air"],
      lead: "呼吸费力就出发，不用先数满一分钟。猫安静时张口喘、舌头或牙龈发青都要立即急诊。",
      clues: [
        ["正在吃东西，突然抓嘴、吸不进去气","先考虑气道异物。能否有效咳嗽决定下一步。","choke"],
        ["刚跑过或闷在热车里，流涎、脚下发软","有中暑可能，马上开始降温。","heat"],
        ["没在运动也伸长脖子，肚子跟着呼吸明显用力","可能是心肺或气道问题。保持它自己最容易呼吸的姿势，安静送医。"]
      ],
      priority: true
    },
    {
      id: "faint",
      signals: ["faint"],
      menu: "倒地叫不醒",
      first: "看胸口起伏",
      keywords: "心肺复苏 CPR 没有呼吸 没呼吸 呼吸停止",
      title: "突然倒地，叫它没有反应",
      tools: "手机免提、平整硬地面、搬运用的毯子",
      steps: [
        "呼救，开免提联系宠物急诊。看胸口有没有规律起伏。有正常呼吸就别按压，用毯子托住身体送医。",
        "叫不醒且没有正常呼吸，或只偶尔抽气，立即开始心肺复苏。让它侧躺在硬地面，猫和小型犬按心脏上方，多数中大型犬按胸廓最宽处。",
        "每分钟按 100～120 次，深度约为胸宽的 1/3～1/2，每次让胸廓回弹。按 30 次后，若怀疑噎住，快速查看口中，只取出清楚可见、容易取出的异物。让头颈与背部对齐，轻合嘴巴，向鼻孔吹气 2 次，胸口微微抬起即可。",
        "反复按 30 次、吹 2 次，直到恢复正常呼吸或专业人员接手。吹气有风险时只做按压。请旁人开车送医。"
      ],
      avoid: "别给失去意识的犬猫灌水。即使醒了，也要马上去急诊。",
      refs: ["guide","cpr","collapse","syncope"],
      lead: "呼救并开免提。叫不醒且没有规律呼吸，或只偶尔抽气，在 10 秒内开始按压，不要花时间猜原因。",
      clues: [
        ["胸口仍规律起伏，短暂瘫软后很快清醒","狗突然倒下又很快恢复，可能是昏厥。有正常呼吸时不要做胸外按压，保持口鼻通畅并立即送医。"],
        ["全身僵硬、四肢划动，发作后迷糊","考虑抽搐。移开硬物，停止后立即复查呼吸。","seizure"],
        ["刚打胰岛素、吃得比平时少","可能低血糖。失去意识时不要往嘴里灌糖水。","sugar"]
      ],
      priority: true
    },
    {
      id: "choke",
      signals: ["choke"],
      menu: "异物卡喉",
      first: "看能否吸气",
      title: "吃东西时突然噎住，吸不进气",
      tools: "手掌、开免提的手机",
      steps: [
        "还能吸气、有力地咳嗽时，让它自己咳，保持安静，立即送急诊。",
        "吸不进气、咳不出声但仍清醒时，先呼救。能安全靠近才用手掌拍击背部靠后、脊柱旁有肋骨的地方，最多 5 下。异物一出就停。",
        "仍堵着，马上让急诊兽医免提指导下一步。一旦失去意识且没有正常呼吸，立即开始胸外按压。即使异物已排出也要去急诊。"
      ],
      avoid: "别拍脊柱，别把手伸进清醒犬猫嘴里，也别盲掏。",
      refs: ["guide","avma","air","stomach"],
      next: "faint",
      lead: "能否吸进气比声音大小更重要。已经叫不醒且没有正常呼吸，立即转心肺复苏。",
      jump: "faint",
      clues: [
        ["能吸气，还能连续用力地咳","气流仍能通过。不要拍背或掏嘴，安静转运。"],
        ["咬着玩具突然无声、张大嘴却吸不进气","可能完全堵塞。立刻呼救，按下方清醒时的步骤处理。"],
        ["一直做呕吐动作，仍能呼吸，腹部越来越大","也可能是胃扩张扭转。不要拍背，直接送急诊。","bloat"]
      ],
      priority: true
    },
    {
      id: "seizure",
      signals: ["seizure"],
      menu: "突然抽搐",
      first: "移开硬物",
      title: "全身抽搐、四肢乱蹬",
      tools: "灯光开关、手机计时器",
      steps: [
        "移开硬物，隔开孩子和其他动物，关掉电视、调暗灯，别用毯子包住身体。",
        "已有兽医为这只动物开具的发作急救药，严格照预案使用。没有预案就别试用人药。",
        "抽搐停止后立即看胸口是否规律起伏，安静转运。若叫不醒且没有正常呼吸，立即开始心肺复苏。"
      ],
      avoid: "别按住四肢、掰嘴或往嘴里塞筷子、毛巾和手指。",
      refs: ["seizure","urgent","rescue","epilepsy"],
      lead: "马上清空周围、开始计时并联系急诊。发作持续 5 分钟，或没恢复意识又发作，立即按急诊兽医指示转运，别继续等。",
      clues: [
        ["僵硬、划腿、流涎，发作后认不出人","可能是癫痫样发作。第一次也需要就医，单次发作不能确诊癫痫。"],
        ["刚接触灭鼠药、人药，或猫接触犬用驱虫药","先按中毒急诊，带包装；正在抽搐时不要洗澡。","toxin"],
        ["打过胰岛素，先发软、走偏，再抽搐","警惕低血糖。别塞食物、糖或手指，告诉急诊它在用胰岛素。","sugar"]
      ],
      next: "faint",
      priority: true
    },
    {
      id: "bleed",
      signals: [],
      menu: "流血不止",
      first: "避开异物按压",
      keywords: "出血 止血 割伤 咬伤",
      title: "爪子割破、皮肤咬伤，血一直往外流",
      tools: "干净毛巾、纱布或折叠的干净布料",
      steps: [
        "请人联系急诊。先看伤口里有没有扎着的东西。有玻璃等异物时别拔，也别压在异物上，直接送医。",
        "没有异物时，把布盖在出血点上持续按紧。血渗透了就在上面再加一层，让同伴开车，途中继续压住。"
      ],
      avoid: "别反复揭开看，刚凝住的血块容易被带掉。",
      refs: ["avma","wound","blood"],
      lead: "大量出血先止血、同时安排送医。没有外伤却牙龈发白、发软，也可能在体内出血。",
      clues: [
        ["能看到出血点，没扎着东西","用干净布直接持续压住。布浸透就往上加一层。"],
        ["玻璃、碎木仍扎在伤处","拔出可能加重出血。不要拔或压它，尽量不碰伤处，立即转运。"],
        ["撞击后牙龈苍白、腹部变大或呼吸变快","可能有内出血。别揉按腹部，托住身体马上送医。","injury"]
      ],
      priority: true
    },
    {
      id: "heat",
      signals: ["heat"],
      menu: "疑似中暑",
      first: "移到阴凉处",
      title: "高温下喘得厉害、流口水、站不稳",
      tools: "自来水或瓶装水、风扇、车内空调",
      steps: [
        "立刻停止活动，移到阴凉通风处。用凉水缓缓淋湿身体，尤其是腹部，让水透过毛发接触皮肤，避开口鼻。",
        "开风扇帮助散热，怕水的猫要放慢动作。开始降温后立即送医，路上开空调。清醒且愿意喝水时，让它自己少量喝。"
      ],
      avoid: "别强灌水，也别用湿毛巾把全身裹住。",
      refs: ["heat","cool","guide"],
      lead: "有高温暴露又喘得厉害，先降温，同时联系急诊。哪怕很快站稳、喘得少了，也要去医院。",
      clues: [
        ["暴晒、跑步或困在车里后，流涎、摇晃","可能是热相关疾病。先离开热源，立刻开始凉水降温。"],
        ["没有热环境，安静时也伸颈用力喘","别当成热。可能是呼吸急症，避免强行淋水，安静送医。","resp"]
      ],
      priority: true
    },
    {
      id: "toxin",
      signals: ["toxin"],
      menu: "误食中毒",
      first: "移走剩余物",
      keywords: "吃错东西 误食 中毒 口香糖 误服",
      title: "误食巧克力、葡萄、木糖醇或灭鼠药",
      tools: "原包装、药板或食品配料表",
      steps: [
        "拿走残留物，阻止继续舔食。立刻打电话给宠物急诊，边联系边安排车。",
        "可以直接说“我家是犬／猫，约几公斤，多久前可能吃了什么，最多吃了多少，现在是否清醒、呼吸是否正常”。没找到包装也要出发。"
      ],
      avoid: "别等出现症状，别自行催吐或喂药。",
      refs: ["toxin","xylitol","guide","poison","rat","chemical","grapes","chocolate","toxins"],
      lead: "包装被咬破、东西少了就先联系急诊。中毒可能还没表现出来，先把宠物和剩余物分开。",
      clues: [
        ["狗吃了无糖口香糖、糖果或含糖醇的食品","找“木糖醇 / xylitol”。可能快速低血糖，立即去医院，不要在家只喂糖。"],
        ["狗吃了葡萄、葡萄干或含它们的面包","可能损伤肾脏。即使只少了几颗、现在还在玩，也马上打给急诊，别等尿量减少。"],
        ["犬猫吃了巧克力、可可粉","查包装上的可可含量和净重。对狗来说，黑巧通常比牛奶巧克力风险高。带着包装联系急诊，不要凭块数判定安全。"],
        ["犬猫吃了洋葱、大蒜或含葱蒜的剩菜","葱蒜对犬猫都可能有毒。告诉医院吃了哪些配料和大致分量，立即求助。"],
        ["灭鼠饵不见了，或狗啃过饵盒","有些灭鼠药会引起延迟出血。立即就诊，带上标有有效成分的包装，不要等到出血再处理。"],
        ["药片少了、吃错剂量或重复喂药","看药名、每片毫克数和最多缺了几片；不确定也立刻求助。","medicine"],
        ["舔到洁厕液、管道疏通剂，嘴痛流涎","可能是腐蚀伤。不要催吐或用酸碱中和，立即送急诊。","chemical"],
        ["猫碰到百合或犬用驱虫药","两种情况都不能等。百合按下方专条处理，犬用滴剂先核对氯菊酯。","permethrin"]
      ],
      next: "lily"
    },
    {
      id: "medicine",
      signals: [],
      menu: "误服药物",
      first: "核对包装",
      keywords: "吃了布洛芬 泰诺 感冒药 退烧药 人用药 止痛药 喂多了 药物过量 对乙酰氨基酚 扑热息痛 阿司匹林 漏服 吃药吐白沫",
      title: "误吃人药、重复喂药，或吃药后起泡",
      lead: "误吃人用止痛药、药名不明或可能超量，立即联系宠物急诊。猫接触对乙酰氨基酚尤其危险。",
      clues: [
        ["药板有牙印，布洛芬、对乙酰氨基酚等少了","可能中毒。即使现在能吃能玩也直接去急诊。"],
        ["两个人都喂了药，或把毫升当成毫克","可能重复或超量。停止追加，带上原药、量具和外盒，立即联系开药医院。"],
        ["猫吃了确认无误的兽用苦药后吐泡，呼吸、反应正常","可能是味道刺激。无法确定咽下多少时不要补药，联系开药兽医。伴发抖、虚弱或呼吸异常立即急诊。"]
      ],
      tools: "药盒、药板、带刻度的原量具",
      steps: [
        "找包装上的通用名和每片含量。液体找浓度和可能喝下的毫升数。把这些直接读给兽医。",
        "例如每片 200 毫克，有 2 片找不到了，就说“最多可能吃了 400 毫克”。这是误食量，不能用来判定安全。"
      ],
      avoid: "别用盐水、双氧水催吐，别自行追加药片或活性炭。",
      refs: ["pain","toxin","bitter","poison","guide","law"]
    },
    {
      id: "permethrin",
      signals: [],
      menu: "猫误用滴剂",
      species: "猫",
      first: "看氯菊酯",
      title: "猫用了犬用驱虫滴剂，或舔了刚驱虫的狗",
      keywords: "驱虫药 氯菊酯 二氯苯醚菊酯 拜宠爽 舔了驱虫药 中毒 抖动 跳蚤药",
      lead: "看成分有没有氯菊酯（permethrin）。只要可能接触就立刻联系急诊，马上分开猫和狗。",
      clues: [
        ["刚滴在猫皮肤上，还清醒、站得稳","毛上可能还有药。能安全操作时立即清洗，同时联系急诊。"],
        ["流口水、耳朵或皮肤抽动、走不稳、抽搐","可能已经出现神经症状。别强行洗澡，避免摔伤，马上急诊。","seizure"]
      ],
      tools: "手套、温水、稀释的温和手洗餐具洗涤液、干毛巾",
      steps: [
        "戴手套，防止猫舔毛。仅当猫状态稳定且配合时，用温水和稀释的洗涤液轻洗沾药处，清水冲净后擦干。",
        "已经舔进口中就不要向嘴里灌洗涤液。带滴剂外盒去医院，洗掉也不能排除中毒。"
      ],
      avoid: "别把犬用滴剂按体重减量给猫用。",
      refs: ["tick","flea","poison"]
    },
    {
      id: "lily",
      signals: ["lily"],
      menu: "猫碰百合",
      first: "阻止舔毛",
      title: "猫舔到百合花粉，或喝了插百合的花瓶水",
      tools: "猫包、花束标签或手机相机",
      steps: [
        "马上把猫和花束、花瓶隔开。毛上沾了花粉就防止它继续舔，放进通风的猫包，立即去急诊。",
        "百合或萱草的花、叶、花粉和花瓶水都有风险。顺手带上花束标签，或让同伴拍下整株花给兽医辨认。"
      ],
      avoid: "猫看起来很正常也别等，别为了查清品种耽误送医。",
      refs: ["lily","guide"],
      lead: "猫吃了真百合、萱草，舔到花粉或喝过花瓶水，都按急诊处理。不要等它开始吐。",
      clues: [
        ["花瓣有咬痕、鼻子或毛上沾了花粉","理毛时可能吃进去，立即阻止舔毛并联系急诊。"],
        ["只喝了插花水，或吐过一次又好转","仍有急性肾损伤风险。症状减轻不能排除中毒，马上送医。"]
      ],
      species: "猫"
    },
    {
      id: "toad",
      signals: [],
      menu: "舔咬蟾蜍",
      first: "先远离蟾蜍",
      title: "舔咬蟾蜍后突然流涎、甩头或吐白沫",
      keywords: "癞蛤蟆 蟾酥 咬青蛙 叼了蛤蟆",
      lead: "立即隔开并联系宠物急诊。只有清醒、配合且不会咬人时才擦嘴。",
      clues: [
        ["刚松口，牙龈很红，大量流口水","毒素可能留在口腔表面。安全时用湿布轻擦能碰到的部位。"],
        ["开始摇晃、抽搐、倒地或呼吸异常","可能已全身中毒。别继续擦嘴，马上急诊。","faint"]
      ],
      tools: "手套、打湿拧干的干净毛巾",
      steps: [
        "戴手套，用湿布轻轻向外擦嘴唇内侧和容易够到的牙龈。换干净的一面再擦，别把手伸到口腔深处。",
        "让同伴联系医院，说明何时舔咬、现在是否站得稳。不要为抓蟾蜍耽误出发。"
      ],
      avoid: "别用水管冲嘴，别灌奶、油或水。出现挣扎就停止擦拭。",
      refs: ["toad","bufotoxin"]
    },
    {
      id: "foreign",
      signals: [],
      menu: "吞线或玩具",
      first: "别拉线头",
      title: "吞了线、袜子、玩具碎片，或嘴边挂着线",
      keywords: "吞异物 吃了绳子 线头 针线 误吞 玩具 肠梗阻 吃塑料 吃了袜子",
      lead: "疑似吞异物就联系急诊，不要等它从粪便排出来。吸不进气先按卡喉处理。",
      jump: "choke",
      clues: [
        ["嘴边或肛门露出一截线","线可能固定在消化道内，牵拉会伤到肠壁。不要拉。"],
        ["物品缺了一块，又反复吐、拒食、腹痛","可能胃肠堵塞。马上送医，能排出一点便也不能自行排除。"]
      ],
      tools: "同款玩具、剩余碎片或照片、外出箱",
      steps: [
        "收走地上剩余的线团和玩具，防止继续吞咽。",
        "顺手带上剩余部分，告诉兽医缺了多大、有无针头或尖角。按医院指示决定是否禁食。"
      ],
      avoid: "不要自行催吐、喂油、喂泻药或塞食物把异物往下推。",
      refs: ["object","line","care","poison"]
    },
    {
      id: "bloat",
      signals: ["bloat","retch"],
      menu: "干呕腹胀",
      first: "立即送医",
      title: "反复想吐却吐不出，肚子突然鼓起来",
      tools: "手机导航、能托住身体的毯子",
      steps: [
        "尽量让它安静，直接去最近能接诊的宠物医院。狗出现这种情况可能是胃扩张扭转。",
        "让同伴提前电话说明“反复干呕，吐不出东西，肚子变大了”。站不住时用毯子托住全身搬上车。"
      ],
      avoid: "别等它自己吐出来，也别在家尝试催吐。",
      refs: ["bloat","urgent","move","stomach"],
      lead: "狗反复干呕、坐立不安，哪怕只吐白泡、腹部还不明显，也别等肚子胀大再出发。",
      clues: [
        ["反复挺腹要吐，没有食物吐出来，来回踱步","可能胃扩张或扭转。需要在医院区分，立刻出发。"],
        ["吃东西瞬间开始，抓嘴、吸不进气","先按气道堵塞处理。","choke"],
        ["吐出食物后还持续呕吐，玩具缺了一角","可能有胃肠异物，也需马上联系急诊。","foreign"]
      ]
    },
    {
      id: "vomit",
      signals: ["vomit","digestion"],
      menu: "剧吐或血便",
      first: "立即送医",
      keywords: "呕吐 腹泻 拉血 黑便",
      title: "持续剧烈呕吐、拉血便或柏油样黑便",
      tools: "尿垫、旧毛巾、通风的外出箱",
      steps: [
        "马上去急诊。若已经四肢发软、站不住，请人帮忙托住全身。在箱底铺一块尿垫或毛巾，途中保持口鼻露在外面。",
        "要是可能吃了药或有毒食物，把手边的包装一起带上，立即告诉兽医。"
      ],
      avoid: "呕吐时别戴嘴套，也别擅自喂人用止吐药或止泻药。",
      refs: ["urgent","avma","toxin","nausea","catvomit","pain","rat"],
      lead: "反复剧吐、吐血、柏油样黑便或大量血便，尤其伴虚弱时，立即送急诊。",
      clues: [
        ["腹部收缩后吐出食物、黄水或泡沫","这更像呕吐。看有无误食机会、是否一喝就吐，持续呕吐或精神差就急诊。"],
        ["反复吐不出，只见白泡，肚子鼓、坐立不安","可能是胃扩张扭转，不能用止吐药拖延。","bloat"],
        ["突然呕吐又不吃，绳子、玩具或袜子不见了","要排查异物堵塞，不要喂饭把东西往下推。","foreign"],
        ["吐血、黑便，刚接触过止痛药或灭鼠饵","考虑消化道出血或中毒，马上带包装送医。","medicine"]
      ]
    },
    {
      id: "urine",
      signals: ["blocked","urine","stool"],
      menu: "尿不出来",
      first: "立即送医",
      title: "反复蹲下用力，只尿几滴或完全没尿",
      tools: "通风的外出箱、垫在箱底的毛巾",
      steps: [
        "就近看一眼猫砂盆或尿垫，别留在家等下一次排尿。",
        "在外出箱底垫毛巾，轻放进去，告诉医院“反复排尿用力，尿量很少或没有”。"
      ],
      avoid: "别当成便秘等到明早，也别按肚子帮它挤尿。",
      refs: ["urine","urgent","avma"],
      lead: "反复用力却没有正常尿量，按可能尿道阻塞处理。尤其是公猫，滴出几滴也不能排除阻塞。",
      clues: [
        ["反复进出猫砂盆，只有小湿点，还叫或舔下身","可能尿路疼痛或堵塞。立即出发，不能在家判断堵得多严重。"],
        ["像便秘，但不能确定刚排过正常尿量","姿势很像。先按尿不出处理，别喂泻药或自行灌肠。"],
        ["还有血尿、呕吐、没精神或趴着不动","可能已经出现严重全身反应，电话告知急诊优先接诊。"]
      ]
    },
    {
      id: "sugar",
      signals: [],
      menu: "疑似低血糖",
      first: "看能否吞咽",
      title: "用胰岛素后发软、打晃或发抖",
      keywords: "糖尿病 胰岛素过量 糖浆 低血糖 喂糖",
      lead: "仅适用于正在用胰岛素的糖尿病犬猫。立刻联系急诊。抽搐、昏迷或不能正常吞咽时不要往嘴里塞东西。",
      clues: [
        ["刚打过胰岛素却没吃够，走路像喝醉","可能低血糖。若清醒、能正常吞咽，先给少量平常吃的食物，同时联系兽医。"],
        ["叫不醒、抽搐或没有规律呼吸","有误吸、咬伤和生命危险。不要强喂，立即急诊，叫不醒又无正常呼吸就心肺复苏。","faint"],
        ["狗可能刚吃过含木糖醇的食品","即使症状像低血糖，也要按中毒急诊处理。","toxin"]
      ],
      tools: "日常食物、兽医指定的普通玉米糖浆、棉签、宠物血糖仪",
      steps: [
        "血糖仪就在手边且会使用时可测，别为测数值耽误求助。若拒食但清醒配合，按兽医为它制定的应急方案使用糖浆。",
        "狗出现发抖，但仍清醒、能吞咽且兽医确认可以安全操作时，可用 1～2 茶匙普通玉米糖浆浸湿 3～5 根棉签，逐根轻擦脸颊内侧与牙龈之间。这里是备液量，不能整勺灌下。",
        "猫清醒配合且能吞咽时，只按兽医预案用少量糖浆薄擦牙龈，不能照搬狗的备液量。即使好转也要立即就医，下次注射前问清如何调整。"
      ],
      avoid: "手指不要伸进嘴。别用无糖糖浆，不要因发软追加胰岛素。",
      refs: ["sugardog","sugarcat","xylitol"]
    },
    {
      id: "face",
      signals: ["face"],
      menu: "突然脸肿",
      first: "立即送医",
      title: "嘴唇、眼周或脖子迅速肿起来",
      tools: "手机免提、车内空调",
      steps: [
        "立刻出发，途中请同伴通知宠物急诊，说明肿的位置，有没有呼吸费力、呕吐或倒地。",
        "让车内保持凉爽，减少碰触头脸。若开始喘不过气，告诉接诊人员准备抢救。"
      ],
      avoid: "别套嘴套，也别自行喂人的抗过敏药。",
      refs: ["allergy","toxin"],
      lead: "嘴唇、面部或颈部肿得很快，即使暂时还能喘气也立即送医，不能靠口服止痒药等待消肿。",
      clues: [
        ["被蜇或接触新物品后，脸肿、身上起一片片凸包","考虑急性过敏。若还呕吐、腹泻或发软，立即告诉医院可能是严重过敏。"],
        ["声音变粗、伸颈或呼吸有响声","可能波及气道。减少刺激，马上送急诊。","resp"],
        ["仅爪子上一个小包，精神、呼吸都正常","更像局部蜇伤，先检查有无残留蜂刺。","sting"]
      ]
    },
    {
      id: "sting",
      signals: [],
      menu: "蜜蜂蜇伤",
      first: "先看脸和呼吸",
      title: "踩到蜜蜂后突然舔爪、局部红肿",
      keywords: "虫咬 蚊虫 蜂蜇 马蜂 蜜蜂 叮咬 黄蜂 蜂刺",
      lead: "蜇在口腔、咽喉，多处被蜇或脸颈迅速肿胀、喘、呕吐、倒地，直接急诊。",
      jump: "face",
      clues: [
        ["只是一只爪子小范围红痛，呼吸和精神正常","可能是局部反应。能看到皮肤表面蜂刺时再处理。"],
        ["开始全身起包、脸肿或呼吸有响声","警惕严重过敏。别花时间找刺，立即转运。","face"]
      ],
      tools: "硬塑料卡、冷湿毛巾",
      steps: [
        "离开蜂群。看得到浅表蜂刺时，用卡片边缘轻轻刮出，不要挤压毒囊。没看见就别挖。",
        "用冷湿毛巾敷在局部，联系兽医。留意肿胀是否扩散，出现呕吐、呼吸变化或发软立刻急诊。"
      ],
      avoid: "别自行喂人用抗过敏药，尤其不要用复方感冒药。",
      refs: ["stinger","stingcat","allergy","law"]
    },
    {
      id: "bite",
      signals: [],
      menu: "被咬或抓伤",
      first: "先安全隔开",
      title: "宠物打架后有牙印，或主人也被咬抓伤",
      keywords: "犬咬伤 猫抓伤 狂犬病 破皮 咬破 被狗咬 被猫抓",
      lead: "先安全隔开，别徒手拉架。犬猫伤到眼、胸腹颈部，有大出血、呼吸异常或被甩咬，直接急诊。",
      clues: [
        ["毛里只有小孔，几乎没出血","牙齿可能把细菌带到深处。今天就联系兽医检查，别等肿起来。"],
        ["伤口流血不止或动物越来越虚弱","先止血并紧急转运，别先洗伤口。","bleed"],
        ["人也被咬抓，或唾液沾到破损皮肤、眼口","人要另行处理，尽快去狂犬病暴露预防处置门诊。"]
      ],
      tools: "宠物用干净布、流动清水；主人另备肥皂",
      steps: [
        "宠物只伤到表皮且没有持续出血，可用清水轻冲表面，防止舔咬。让兽医评估深部损伤、感染及免疫情况。",
        "人被咬抓后，尽快用肥皂水和流动清水交替冲洗伤口约 15 分钟，随后到暴露处置门诊。眼口等黏膜只用清水或生理盐水充分冲洗。大量出血先压迫止血并呼叫 120。"
      ],
      avoid: "别用胶水封住宠物的咬伤孔。人的暴露处理别等动物出现异常再开始。",
      refs: ["bite","wound","rabies","risk"]
    },
    {
      id: "injury",
      signals: ["injury","balance"],
      menu: "撞伤摔伤",
      first: "托住全身",
      title: "被车撞、从高处摔下，或突然站不起来",
      tools: "结实的毯子、硬板或通风的外出箱",
      steps: [
        "先避开车流，慢慢靠近，脸远离它的嘴。先看呼吸和出血，马上请人帮忙联系急诊。",
        "小型犬猫可放进外出箱。大型犬请人一起用毯子托起全身。怀疑伤到背部时优先用硬板，尽量让头、颈、背保持一条直线。"
      ],
      avoid: "别拉着腿把它拖起来。撞伤后即使还能走，也要立即检查。",
      refs: ["cdc","move","urgent","blood"],
      lead: "车撞、坠楼后能走也可能有内伤。先确认你能安全靠近，再看呼吸和出血。",
      clues: [
        ["喘、牙龈发白、逐渐没力气","考虑胸腹损伤或失血。立刻送医，别挤压胸腹。","bleed"],
        ["背痛、拖着后腿或完全站不起来","可能伤到脊柱或骨骼。减少弯折，用硬板整体托住。"],
        ["没有摔过却突然倒地叫不醒","先看是否有正常呼吸，不能只当扭伤。","faint"]
      ]
    },
    {
      id: "burn",
      signals: [],
      menu: "热水烫伤",
      first: "凉水冲洗",
      keywords: "烧伤 烫到",
      title: "热汤洒到身上，或爪垫踩到烫的东西",
      tools: "流动的凉自来水、干毛巾",
      steps: [
        "先让它离开热源，立即用凉自来水轻轻冲洗烫伤处至少 20 分钟，同时联系兽医。",
        "用干毛巾给没烫到的部位保暖。需要马上出发时，途中可换用浸凉水的干净布给烫伤处继续降温。"
      ],
      avoid: "别拿冰块直接敷，也别涂牙膏、油或药膏。",
      refs: ["guide","burn"],
      lead: "先移开热源。局部热烫伤立即冲凉水；如果呼吸异常或倒地，优先救呼吸。",
      clues: [
        ["刚踩热锅、被热汤溅到，局部疼痛或发红","可能热烫伤。只冲烫到的部位，其他地方保暖。"],
        ["毛上、眼里溅到强力清洁液","可能是化学灼伤。先保护自己，按接触部位持续冲洗。","chemical"]
      ],
      priority: true
    },
    {
      id: "chemical",
      signals: [],
      menu: "清洁剂灼伤",
      first: "先分接触部位",
      title: "洁厕液、疏通剂等腐蚀性液体溅到眼睛、皮肤或嘴里",
      keywords: "清洁液 84消毒液 强酸 强碱 漂白剂 化学灼伤 洗眼 消毒水 清洁剂入眼",
      lead: "先让人和宠物离开污染处。戴手套、保护眼睛，安全时立即冲洗沾到的眼或皮肤，请人同步联系急诊。",
      clues: [
        ["液体进眼，没有刺入物","可能损伤角膜。用清水或无菌 0.9% 氯化钠冲洗液轻柔持续冲至少 20 分钟。","eye"],
        ["液体沾到皮毛","阻止舔毛，用大量流动清水冲到皮肤，至少 15 分钟。避免污水溅回自己或另一处。"],
        ["舔到或吞下，流涎、嘴痛、吞咽费力","口腔和食管可能被灼伤。立即去急诊，别催吐，别把冲皮肤的方法用在嘴里。"]
      ],
      tools: "手套、护目镜、清水、无菌生理盐水、产品标签",
      steps: [
        "不要等找到盐水才开始冲。若宠物呼吸困难或无法安全控制，先保人身安全，立即联系急诊指导转运。",
        "带包装或成分照片去医院。看起来不红了也需要兽医检查。"
      ],
      avoid: "不要用醋或小苏打做酸碱中和，也别自行滴药。",
      refs: ["chemical","guide","poison"]
    },
    {
      id: "eye",
      signals: ["eye"],
      menu: "眼睛受伤",
      first: "防止揉眼",
      keywords: "眼外伤 眼球抓伤",
      title: "眼睛被抓伤、扎到，或眼球突然突出",
      tools: "合适的伊丽莎白圈、外出箱",
      steps: [
        "阻止它用爪子抓眼睛或蹭家具。能安全戴上、又不会碰到伤眼时，可以用伊丽莎白圈护住脸。",
        "放进外出箱，避免眼睛碰到箱壁，马上送急诊。没有头套也别耽误出门。"
      ],
      avoid: "别压眼球，也别试着用手或镊子取出异物。",
      refs: ["eye","trauma","chemical"],
      lead: "先区分是液体溅入还是有东西扎入。处理方法不同，眼球突出、眼外伤或突然看不见都要立即急诊。",
      clues: [
        ["刚溅入强力清洁剂，立刻眯眼流泪","只有液体溅入、没有穿刺时，立刻用清水或无菌生理盐水轻冲至少 20 分钟，同时联系急诊。","chemical"],
        ["看见刺入物、眼球突出或刚被抓伤","可能有穿透伤。别压、拔或强冲，先阻止揉眼，立即转运。"]
      ]
    }
  ],
  kit: {
    "title": "家庭药箱与剂量",
    "keywords": "用药 常备药 药量 剂量 半片 毫克 药箱 备药 急救包 人药 奥拉替尼 盐水 低血糖 消毒 止血 过敏药",
    "sections": [
      {
        "title": "家里可以常备",
        "rows": [
          [
            "无菌 0.9% 氯化钠冲洗液",
            "用来冲掉表浅擦伤的砂土，不能消毒。没有持续出血、没有嵌入物时，轻冲至看不见表面污物即可。大出血先压迫，深伤、咬伤要就诊。",
            "bleed"
          ],
          [
            "清水、手套、护目镜",
            "腐蚀性液体进眼，清水或适用于眼部的无菌生理盐水轻冲至少 20 分钟。皮肤接触至少冲 15 分钟。不要等买到盐水。眼球有穿刺伤时不能照做。",
            "chemical"
          ],
          [
            "无菌纱布、干净布、不粘敷料",
            "按住出血点，渗透就加一层。别用双氧水冲洗创面，别用细绳扎紧肢体。",
            "bleed"
          ],
          [
            "毛巾、外出箱、伊丽莎白圈",
            "毛巾可垫箱底或托住身体。眼伤时，确保头套不会碰到伤眼再戴。呼吸困难时，别用毛巾裹紧胸口或盖住脸。",
            "injury"
          ]
        ],
        "refs": [
          "wash",
          "wound",
          "chemical",
          "guide",
          "avma",
          "eye"
        ]
      },
      {
        "title": "有病史才按医嘱准备",
        "rows": [
          [
            "糖尿病犬猫",
            "准备普通玉米糖浆、棉签和兽医建议的血糖仪。犬猫处理量不同，意识不清或抽搐时不要强喂。",
            "sugar"
          ],
          [
            "有反复抽搐史的犬",
            "向主治兽医确认需不需要带回家用的发作急救药。仅按为这只犬开好的给药途径、每次用量、启动条件及重复上限操作，缺任何一项先打急诊电话。抽搐时不能口服。",
            "seizure"
          ],
          [
            "有明确过敏性皮炎诊断的犬",
            "只在原处方适用时用止痒药。若这次是突然脸肿、呼吸变费力或倒地，直接急诊，不能套用止痒处方。",
            "face"
          ]
        ],
        "refs": [
          "sugardog",
          "sugarcat",
          "rescue",
          "dose",
          "allergy"
        ]
      },
      {
        "title": "一片还是半片，先核对这三项",
        "intro": "只用于核对兽医已开的处方。下面是农业农村部公布的犬用马来酸奥拉替尼咀嚼片示例，适用于犬过敏性皮炎相关瘙痒。不能用于猫，也不能抢救急性过敏、中毒或口吐白沫。",
        "warning": "未满 12 月龄、体重低于 3 公斤、育种、妊娠、哺乳、严重感染或对成分过敏的犬禁用。有肿瘤或反复感染史，先由兽医重新评估。",
        "columns": [
          "犬体重示例",
          "每片含量",
          "单次片数",
          "单次总量"
        ],
        "examples": [
          [
            "4 公斤",
            "3.6 毫克",
            "半片",
            "1.8 毫克"
          ],
          [
            "7 公斤",
            "3.6 毫克",
            "1 片",
            "3.6 毫克"
          ],
          [
            "15 公斤",
            "16 毫克",
            "半片",
            "8 毫克"
          ]
        ],
        "note": "同样是半片，16 毫克规格的半片是 3.6 毫克规格半片的约 4.4 倍。仅限上述有刻痕、说明书允许分半的咀嚼片。表中为一次量，间隔、疗程和是否需要继续用药以兽医处方为准。规格不符、体重变化或刚吐出药，都不要自行换算补喂。",
        "refs": [
          "dose"
        ]
      },
      {
        "title": "家里的人药怎么处理",
        "rows": [
          [
            "布洛芬、对乙酰氨基酚、阿司匹林",
            "不要给犬猫退热或止痛。误食后立刻联系急诊。带上包装，别自行催吐，也别因还没症状就等待。",
            "medicine"
          ],
          [
            "复方感冒药、抗过敏药、止泻药",
            "不能把成人剂量按体重缩小给宠物。《兽药管理条例》第四十一条禁止将人用药品用于动物。即便名称相似，也要核对是否是兽用制剂。",
            "medicine"
          ]
        ],
        "refs": [
          "law",
          "pain",
          "toxin"
        ]
      }
    ]
  }
};
