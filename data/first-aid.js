// 犬猫院前急救，逐条出处及核对日期见 SOURCES.md。
window.FIRST_AID = {
  sources: {
    cdc: { name:'美国 CDC · 安全接触', url:'https://www.cdc.gov/healthy-pets/emergency-preparedness/' },
    guide: { name:'RECOVER · 犬猫急救', url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13505871/' },
    cpr: { name:'美国红十字会 · 心肺复苏', url:'https://www.redcross.org/take-a-class/cpr/performing-cpr/pet-cpr' },
    urgent: { name:'康奈尔大学 · 犬猫急诊', url:'https://www.vet.cornell.edu/hospitals/services/emergency-and-critical-care-0' },
    dog: { name:'康奈尔大学 · 犬呼吸困难', url:'https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/recognizing-and-responding-canine-respiratory-distress' },
    cat: { name:'PDSA · 猫呼吸困难', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/breathing-problems-in-cats' },
    bloat: { name:'PDSA · 犬腹胀', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/symptoms/bloat-swollen-belly-in-dogs' },
    avma: { name:'美国兽医协会 · 急救手册', url:'https://ebusiness.avma.org/files/productdownloads/mcm-client-brochures-pet-first-aid-2025.pdf' },
    xylitol: { name:'美国 FDA · 木糖醇', url:'https://www.fda.gov/animal-veterinary/animal-health-literacy/paws-xylitol-toxic-dogs' },
    lily: { name:'美国 FDA · 猫与百合', url:'https://www.fda.gov/animal-veterinary/animal-health-literacy/lovely-lilies-and-curious-cats-dangerous-combination' },
    toxin: { name:'美国 FDA · 危险物品', url:'https://www.fda.gov/animal-veterinary/animal-health-literacy/potentially-dangerous-items-your-pet' },
    heat: { name:'香港渔护署 · 犬中暑', url:'https://www.pets.gov.hk/sc_chi/publications_and_downloads/files/Take_care_of_your_dog_chi_23082024_LR.pdf#page=79' },
    cool: { name:'PDSA · 中暑降温', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-heatstroke' },
    wound: { name:'PDSA · 伤口异物', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-cuts-and-grazes' },
    move: { name:'PDSA · 搬运', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/how-to-safely-move-an-injured-pet' },
    seizure: { name:'PDSA · 抽搐', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-fitsseizures-in-pets' },
    allergy: { name:'PDSA · 过敏', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-allergic-reactions-and-insect-stings' },
    burn: { name:'PDSA · 烫伤', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/medications/first-aid-for-burns' },
    urine: { name:'康奈尔大学 · 猫尿路阻塞', url:'https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-lower-urinary-tract-disease' },
    eye: { name:'PDSA · 眼部护理', url:'https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/all-pets/eye-problems-in-pets' },
    collapse: { name:'PDSA · 倒地急救', url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/first-aid-for-collapsed-pets' },
    trauma: { name:'VCA · 眼部急症', url:'https://vcahospitals.com/urgent-care/health-concerns/eye-issues' },
  },
  cases: [
    {
      id:'resp', menu:'喘不过气', first:'安静送医', signals:['resp','gums'],
      title:'呼吸费力、舌头发紫，或猫张口喘',
      tools:'车内空调、折好的小毛巾',
      steps:['马上去最近能接诊的宠物医院。轻声安抚，减少搬动，开空调让车内保持凉爽。','狗已经虚弱到站不住，但还有呼吸时，让它胸腹朝下趴着。用折好的毛巾轻托下巴，让脖子自然伸直。'],
      avoid:'别紧抱胸口，也别用嘴套或毛巾捂住口鼻。', refs:['dog','cat','move']
    },
    {
      id:'choke', menu:'异物卡喉', first:'看能否吸气', signals:['choke'],
      title:'吃东西时突然噎住，吸不进气',
      tools:'手掌、开免提的手机',
      steps:['还能吸气、有力地咳嗽时，让它自己咳，保持安静，立即送急诊。','吸不进气、咳不出声但仍清醒时，先呼救。能安全靠近才用手掌拍击背部靠后、脊柱旁有肋骨的地方，最多 5 下。异物一出就停。','仍堵着，马上让急诊兽医免提指导下一步。一旦失去意识且没有正常呼吸，立即开始胸外按压。即使异物已排出也要去急诊。'],
      avoid:'别拍脊柱，别把手伸进清醒犬猫嘴里，也别盲掏。', refs:['guide','avma'], next:'faint'
    },
    {
      id:'faint', menu:'倒地叫不醒', first:'看胸口起伏', signals:['faint'], keywords:'心肺复苏 CPR 没有呼吸 没呼吸 呼吸停止',
      title:'突然倒地，叫它没有反应',
      tools:'手机免提、平整硬地面、搬运用的毯子',
      steps:['呼救，开免提联系宠物急诊。看胸口有没有规律起伏。有正常呼吸就别按压，用毯子托住身体送医。','叫不醒且没有正常呼吸，或只偶尔抽气，立即开始心肺复苏。让它侧躺在硬地面，猫和小型犬按心脏上方，多数中大型犬按胸廓最宽处。','每分钟按 100～120 次，深度约为胸宽的 1/3～1/2，每次让胸廓回弹。按 30 次后，若怀疑噎住，快速查看口中，只取出清楚可见、容易取出的异物。让头颈与背部对齐，轻合嘴巴，向鼻孔吹气 2 次，胸口微微抬起即可。','反复按 30 次、吹 2 次，直到恢复正常呼吸或专业人员接手。吹气有风险时只做按压。请旁人开车送医。'],
      avoid:'别给失去意识的犬猫灌水。即使醒了，也要马上去急诊。', refs:['guide','cpr','collapse']
    },
    {
      id:'bleed', menu:'流血不止', first:'避开异物按压', signals:[], keywords:'出血 止血 割伤 咬伤',
      title:'爪子割破、皮肤咬伤，血一直往外流',
      tools:'干净毛巾、纱布或折叠的干净布料',
      steps:['请人联系急诊。先看伤口里有没有扎着的东西。有玻璃等异物时别拔，也别压在异物上，直接送医。','没有异物时，把布盖在出血点上持续按紧。血渗透了就在上面再加一层，让同伴开车，途中继续压住。'],
      avoid:'别反复揭开看，刚凝住的血块容易被带掉。', refs:['avma','wound']
    },
    {
      id:'seizure', menu:'突然抽搐', first:'移开硬物', signals:['seizure'],
      title:'全身抽搐、四肢乱蹬',
      tools:'灯光开关、手机计时器',
      steps:['移开椅子和硬物，让孩子和其他宠物离开。关掉电视，调暗灯光，保持房间凉爽。','按一下手机计时器，同时联系急诊。持续抽搐或接连发作时，立即请兽医指导转运。通常等抽搐停止再搬动。'],
      avoid:'别按住四肢、掰嘴或往嘴里塞筷子、毛巾和手指。', refs:['seizure','urgent']
    },
    {
      id:'heat', menu:'疑似中暑', first:'移到阴凉处', signals:['heat'],
      title:'高温下喘得厉害、流口水、站不稳',
      tools:'自来水或瓶装水、风扇、车内空调',
      steps:['立刻停止活动，移到阴凉通风处。用凉水缓缓淋湿身体，尤其是腹部，让水透过毛发接触皮肤，避开口鼻。','开风扇帮助散热，怕水的猫要放慢动作。开始降温后立即送医，路上开空调。清醒且愿意喝水时，让它自己少量喝。'],
      avoid:'别强灌水，也别用湿毛巾把全身裹住。', refs:['heat','cool','guide']
    },
    {
      id:'toxin', menu:'误食中毒', first:'移走剩余物', signals:['toxin'], keywords:'吃错东西 误食 中毒 口香糖 误服',
      title:'误食人用药、巧克力、葡萄或木糖醇',
      tools:'原包装、药板或食品配料表',
      steps:['拿走剩下的东西，让其他宠物也离开。马上打给宠物急诊，说明吃了什么、大约吃了多少、多久以前吃的。','狗吃了无糖口香糖，要看配料里有没有木糖醇。把手边的包装带上，找不到也别耽误出发。'],
      avoid:'别等出现症状，别自行催吐或喂药。', refs:['toxin','xylitol','guide']
    },
    {
      id:'lily', menu:'猫碰百合', first:'阻止舔毛', signals:['lily'],
      title:'猫舔到百合花粉，或喝了花瓶里的水',
      tools:'猫包、花束标签或手机相机',
      steps:['马上把猫和花束、花瓶隔开。毛上沾了花粉就防止它继续舔，放进通风的猫包，立即去急诊。','百合或萱草的花、叶、花粉和花瓶水都有风险。顺手带上花束标签，或让同伴拍下整株花给兽医辨认。'],
      avoid:'猫看起来很正常也别等，别为了查清品种耽误送医。', refs:['lily','guide']
    },
    {
      id:'urine', menu:'尿不出来', first:'立即送医', signals:['blocked','urine','stool'],
      title:'反复蹲下用力，只尿几滴或完全没尿',
      tools:'通风的外出箱、垫在箱底的毛巾',
      steps:['反复用力却排不出、只滴几滴或尿里有血，立即去急诊。','把毛巾铺在外出箱底，轻轻放进去。告诉接诊人员“它一直用力，可能尿不出来”。公猫尤其容易发生尿道阻塞。'],
      avoid:'别当成便秘等到明早，也别按肚子帮它挤尿。', refs:['urine','urgent','avma']
    },
    {
      id:'injury', menu:'撞伤摔伤', first:'托住全身', signals:['injury','balance'],
      title:'被车撞、从高处摔下，或突然站不起来',
      tools:'结实的毯子、硬板或通风的外出箱',
      steps:['先避开车流，慢慢靠近，脸远离它的嘴。先看呼吸和出血，马上请人帮忙联系急诊。','小型犬猫可放进外出箱。大型犬请人一起用毯子托起全身。怀疑伤到背部时优先用硬板，尽量让头、颈、背保持一条直线。'],
      avoid:'别拉着腿把它拖起来。撞伤后即使还能走，也要立即检查。', refs:['cdc','move','urgent']
    },
    {
      id:'burn', menu:'热水烫伤', first:'凉水冲洗', signals:[], keywords:'烧伤 烫到',
      title:'热汤洒到身上，或爪垫踩到烫的东西',
      tools:'流动的凉自来水、干毛巾',
      steps:['先让它离开热源，立即用凉自来水轻轻冲洗烫伤处至少 20 分钟，同时联系兽医。','用干毛巾给没烫到的部位保暖。需要马上出发时，途中可换用浸凉水的干净布给烫伤处继续降温。'],
      avoid:'别拿冰块直接敷，也别涂牙膏、油或药膏。', refs:['guide','burn']
    },
    {
      id:'face', menu:'突然脸肿', first:'立即送医', signals:['face'],
      title:'嘴唇、眼周或脖子迅速肿起来',
      tools:'手机免提、车内空调',
      steps:['立刻出发，途中请同伴通知宠物急诊，说明肿的位置，有没有呼吸费力、呕吐或倒地。','让车内保持凉爽，减少碰触头脸。若开始喘不过气，告诉接诊人员准备抢救。'],
      avoid:'别套嘴套，也别自行喂人的抗过敏药。', refs:['allergy','toxin']
    },
    {
      id:'bloat', menu:'干呕腹胀', first:'立即送医', signals:['bloat','retch'],
      title:'反复想吐却吐不出，肚子突然鼓起来',
      tools:'手机导航、能托住身体的毯子',
      steps:['尽量让它安静，直接去最近能接诊的宠物医院。狗出现这种情况可能是胃扩张扭转。','让同伴提前电话说明“反复干呕，吐不出东西，肚子变大了”。站不住时用毯子托住全身搬上车。'],
      avoid:'别等它自己吐出来，也别在家尝试催吐。', refs:['bloat','urgent','move']
    },
    {
      id:'vomit', menu:'剧吐或血便', first:'立即送医', signals:['vomit','digestion'], keywords:'呕吐 腹泻 拉血 黑便',
      title:'持续剧烈呕吐、拉血便或柏油样黑便',
      tools:'尿垫、旧毛巾、通风的外出箱',
      steps:['马上去急诊。若已经四肢发软、站不住，请人帮忙托住全身。在箱底铺一块尿垫或毛巾，途中保持口鼻露在外面。','要是可能吃了药或有毒食物，把手边的包装一起带上，立即告诉兽医。'],
      avoid:'呕吐时别戴嘴套，也别擅自喂人用止吐药或止泻药。', refs:['urgent','avma','toxin']
    },
    {
      id:'eye', menu:'眼睛受伤', first:'防止揉眼', signals:['eye'], keywords:'眼外伤 眼球抓伤',
      title:'眼睛被抓伤、扎到，或眼球突然突出',
      tools:'合适的伊丽莎白圈、外出箱',
      steps:['阻止它用爪子抓眼睛或蹭家具。能安全戴上、又不会碰到伤眼时，可以用伊丽莎白圈护住脸。','放进外出箱，避免眼睛碰到箱壁，马上送急诊。没有头套也别耽误出门。'],
      avoid:'别压眼球，也别试着用手或镊子取出异物。', refs:['eye','trauma']
    }
  ]
};
