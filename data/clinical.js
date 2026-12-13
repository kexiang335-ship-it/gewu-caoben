// 同一表现的犬猫资料分别列出，保持原有详情页地址。
((F)=>{
 const urls=[
  "https://www.merckvetmanual.com/multimedia/table/when-to-see-a-veterinarian",
  "https://www.vet.cornell.edu/hospitals/services/emergency-and-critical-care-0",
  "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/common-cat-hazards",
  "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/recognizing-and-responding-canine-respiratory-distress",
  "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/diarrhea",
  "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/vomiting",
  "https://www.fda.gov/animal-veterinary/animal-health-literacy/lovely-lilies-and-curious-cats-dangerous-combination"
];
 const source=(i,topic)=>({org:i===0?'默沙东兽医手册':i===6?'美国 FDA':'康奈尔大学',topic,url:urls[i]});
 const table=source(0,'何时就医'),er=source(1,'犬猫急诊信号');
 const add=(id,title,observe,alert,log,ref,species='犬猫')=>F.signals.push({id,title,observe,alert,log:log.split('|'),source:ref,species});
 const expand=(id,ref,changes={})=>{
   const s=F.signals.find(x=>x.id===id);
   s.extra={...ref,species:s.species==='犬'?'猫':'犬'};
   s.source.species=s.species;s.species='犬猫';Object.assign(s,changes);
 };
 expand('digestion',source(4,'猫腹泻'),{alert:'血便、柏油样黑便、恶臭或无法控制的腹泻，立即急诊。仅有软便，24 小时内就诊。'});
 expand('vomit',source(5,'犬呕吐'),{observe:'离上次进食多久？吐出食物、液体，还是一直干呕却吐不出来？',alert:'剧烈或持续呕吐、虚弱、腹胀或反复干呕却吐不出，立即急诊。见血或咖啡渣样物，立即联系兽医。呕吐超过一天应就诊。'});
 expand('resp',source(3,'犬呼吸困难'),{title:'呼吸费力、猫张口喘',alert:'呼吸费力或猫张口喘气，立即去最近的宠物急诊。',observe:'安静时也用力喘、伸长脖子、腹部跟着猛动，或舌头发青。'});
 expand('toxin',source(2,'猫常见中毒风险'),{alert:'疑似误食有毒物或药物，立即联系宠物急诊。不要自行催吐。'});
 expand('heat',{org:'英国 PDSA',topic:'猫中暑',url:'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/heatstroke-in-cats'});
 expand('seizure',er,{observe:'记下抽搐的开始和结束时间、是否连续发作。',alert:'发生抽搐，立即联系宠物急诊。'});
 expand('water',table,{observe:'对照平时的添水量和尿量。多只宠物共用水碗时，单只饮水量可能不清楚。',alert:'饮水明显增加，24 小时内联系兽医。排尿困难、血尿或尿不出，立即急诊。',log:['添水量与剩余量，是否共用水碗','排尿次数与尿量','体重与食欲变化']});
 expand('appetite',table,{title:'食欲下降、拒食',alert:'猫突然不吃，尽快联系兽医。犬猫单纯食欲下降也应在 24 小时内就诊。已整天不吃或不喝、明显虚弱，立即急诊。'});
 expand('eye',table,{alert:'眯眼、眼睛浑浊或有分泌物，24 小时内就诊。眼外伤、剧痛或突然看不见，立即急诊。'});
 expand('ear',table,{alert:'频繁甩头、耳朵有分泌物，24 小时内就诊。站不稳或剧痛，立即急诊。'});
 expand('skin',table,{alert:'持续抓挠、皮疹或大量脱毛，24 小时内就诊。突然脸肿或呼吸费力，立即急诊。'});
 expand('joints',table,{title:'起身慢、跛行、犹豫跳跃',alert:'突然严重跛行、腿不着地或剧痛，立即急诊。跛行超过一天，尽快就诊。'});
 add('urine','排尿困难、尿血','反复摆出排尿姿势，只有几滴、完全无尿，或尿里带血。','排尿困难、尿血或尿不出，立即急诊。','上次正常排尿时间|尿量和颜色|排尿时的动作',table);
 add('lily','猫接触百合','吃过百合或萱草的花、叶，舔过沾在毛上的花粉，或喝过花瓶里的水。','立即联系宠物急诊。即使没出现症状，也不要等。','植物照片或名称|接触部位|大致时间',source(6,'百合与萱草对猫的风险'),'猫');
 add('faint','突然倒地、叫不醒','倒地、失去意识、对呼唤没有反应。','立即前往宠物急诊。','发生时间|发作前的活动|目前反应与呼吸',er);
 add('gums','牙龈苍白、舌头发紫','牙龈突然变白、发青或发紫，或舌头变蓝紫。','立即前往宠物急诊。','何时发现|颜色变化|呼吸与意识',er);
 add('injury','车祸、坠落、咬伤','撞击、跌落、咬伤或胸腹部有穿刺伤。','外伤、疑似骨折或大量出血，立即急诊。','发生时间与经过|受伤部位|出血和呼吸情况',er);
 add('face','突然脸肿、起风团','脸部迅速肿起，或皮肤突然出现一片片凸起。','立即前往宠物急诊。','从哪里开始肿|近期用药、食物或虫叮|呼吸情况',er);
 add('balance','站不稳、拖着腿走','突然失去平衡、走路摇晃或无法站立。','立即前往宠物急诊。','何时开始|能否站立|涉及哪几条腿',er);
 add('cough','持续咳嗽、打喷嚏','发生在休息时、活动后还是进食时？','持续咳嗽或打喷嚏，24 小时内就诊。呼吸费力、窒息或舌头发紫，立即急诊。','开始时间和频率|发作前的活动|呼吸和鼻分泌物',table);
 add('stool','用力却排不出便','反复用力，没有粪便。同时留意是否有尿。','用力却排不出便或尿，立即急诊。','上次排便和排尿时间|是否有尿液|近期排泄变化',table);
 add('lump','摸到新包块','记录位置、大小和第一次发现的时间。','新发现的无痛包块，24 小时内就诊。脸部突然肿胀或剧痛，立即急诊。','位置|大小、变化速度|皮肤表面变化',table);
 add('quiet','突然没精神、嗜睡','睡得比平时多，对玩耍或呼唤的反应有变化。','精神沉郁、虚弱、倒地或叫不醒，立即急诊。仅有睡眠增多或不爱玩，24 小时内就诊。','何时开始|活动与睡眠变化|食欲和饮水',table);
 add('choke','噎住、窒息','进食或玩耍时突然出现呼吸困难。','噎住或喘不过气，立即急诊。','发生时间|可能接触的物品|当前呼吸情况',table);
 add('retch','反复干呕、腹部胀痛','反复想吐却吐不出来，或腹部明显胀大、疼痛。','立即前往宠物急诊。','开始时间|有无吐出物|腹部和精神变化',er,'猫');
 const groups={
  '吃喝与排泄':'appetite vomit digestion water weight liver dental blocked urine stool bloat retch',
  '呼吸与精神':'cough quiet senior resp choke gums faint seizure heat',
  '皮肤与五官':'skin behavior ear eye lump face',
  '活动与外伤':'energy joints balance injury',
  '误食':'toxin lily'
 };
 const urgent=new Set('blocked bloat heat seizure toxin resp urine lily faint gums injury face balance stool choke retch'.split(' '));
 const aliases={
   blocked:'猫砂盆 砂盆 蹲盆 蹲猫砂 尿闭 尿不出来 尿不出 尿不下 尿不通 没尿 尿少 频繁蹲 便秘',
   urine:'尿不出来 尿不出 没尿 无尿 血尿 尿里有血 尿痛 尿频 尿少 尿闭 尿不下 尿不通 排尿困难',
   water:'喝水多 喝水变多 老喝水 多饮多尿 尿多 喝很多水 喝水多了 一直喝水',
   resp:'喘不上气 呼吸困难 呼吸不上来 呼吸急促 呼吸费劲 喘不过气 张嘴呼吸 张口呼吸 大喘气 喘得快 呼吸很快 肚子起伏',
   bloat:'干呕 吐不出来 想吐 肚子胀 肚子鼓 腹胀 胃扭转',retch:'吐不出来 肚子胀 腹胀 想吐',
   heat:'中暑 热坏了 暴晒 喘得厉害',seizure:'抽筋 抽搐 癫痫 发作 抽风',
   toxin:'有毒 吃错 乱吃 中毒 误吞 误服 误食 药物 巧克力 老鼠药 人药 洋葱 葡萄 木糖醇',lily:'百合花 花粉 花瓶水 萱草 舔了百合 吃了百合 百合 萱草花 沾了百合',
   faint:'晕倒 昏倒 昏厥 昏迷 失去意识 没反应 不省人事',gums:'牙龈发白 舌头发青 舌头变紫 发绀',
   injury:'摔伤 高空坠落 出血 流血 骨折 被咬 撞车 摔下来 受伤',balance:'走不稳 走路不稳 后腿无力 站不起来 瘫痪 不能走',
   quiet:'不爱动 无精打采 精神差 没精神 蔫了 不爱玩 一直睡 精神不好',energy:'走不动 一走就停 不愿散步',senior:'夜里不睡 老年 夜间',
   face:'脸肿了 荨麻疹 眼皮肿',lump:'硬块 疙瘩 肿块 包块',eye:'眼睛红 眼屎 眼泪 睁不开眼 眼睛浑浊',
   skin:'掉毛 瘙痒 挠痒 秃了 皮疹 皮肤红 皮肤痒',behavior:'舔毛 舔秃 过度理毛',ear:'耳朵痒 耳朵臭 挠耳朵 耳屎',
   stool:'便秘 拉不出 屎拉不出来 排便困难',choke:'卡住 噎着了 卡喉 咔住',
   digestion:'拉稀 拉肚子 拉水 稀便 黑便 血便 便血 大便带血 拉血 便便稀',vomit:'吐了 吐黄水 吐白沫 吐毛球 吐血 吐食物 吃了就吐 吃完就吐 吐泡沫',
   weight:'瘦了 长胖 变胖 消瘦 肥胖 体重下降',joints:'腿瘸 一瘸一拐 跛脚 不敢跳 腿疼 腿不着地',appetite:'不吃饭 没胃口 不想吃 不肯吃 不吃东西 厌食 不吃粮 不吃 不爱吃',
   liver:'转氨酶 黄疸 眼白发黄 肝指标',dental:'口气 牙疼 牙龈 口腔',cough:'咳嗽 咳咳 咳嗽不停 喷嚏'
 };
 F.clinical={table,er,groups,aliases,urgent,checked:'2026-12-13'};
})(window.FIELD_NOTES);