// 本地助手只做资料匹配，不从档案推断本次症状，不生成药物剂量。
(function () {
  'use strict';
  const emergency = [
    ['faint',/叫不醒|意识丧失|失去反应|没(有)?(正常)?呼吸|呼吸停|没有正常的呼吸|不呼吸|无呼吸|失去意识|意识不清|昏迷|不省人事|晕倒|昏倒|倒地|昏厥|无反应|没反应/],
    ['choke',/噎|卡喉|卡住喉|卡(在)?嗓子|窒息|吸不进气|咳不出声/],
    ['resp',/呼吸(很|特别|非常|有点|越来越|变得|好)?(困难|费力|急促|不畅|吃力|急|快|异常|很快)|喘(得|的)?(很|厉害|特别|非常)?(急|快|厉害|费劲)|大口喘|喘(不上|不过|不动)|张(嘴|口)(呼吸|喘)|舌头.{0,3}(蓝|紫|青)|牙龈.{0,3}(白|紫|青)/],
    ['seizure',/抽搐|抽筋|抽风|抽了起来|癫痫|四肢(乱)?蹬/],
    ['bleed',/出血不止|流血不止|血止不住|大出血|喷血|流了很多血|血流不止/],
    ['bloat',/干呕|吐不出|腹胀|肚子.{0,4}(胀|鼓)/],
    ['urine',/尿不(出|下|了)|排不出尿|没(有)?尿(?!血)|无尿|尿闭|尿血|血尿|尿(了|出)?几滴|频繁蹲|反复蹲|一直蹲|老(跑|去)猫砂盆|排尿困难/],
    ['heat',/中暑|暴晒|热车|闷.{0,3}车里|高温|晒.{0,6}喘/],
    ['face',/脸.{0,4}肿|嘴唇.{0,3}肿|眼皮肿|脖子肿|风团|荨麻疹/],
    ['chemical',/清洁(剂|液)|洁厕|漂白|疏通剂|消毒水|消毒液|强酸|强碱/],
    ['permethrin',/氯菊酯|permethrin|犬用.{0,4}(滴剂|驱虫)|狗(的|用).{0,4}(滴剂|驱虫)|舔.{0,5}驱虫/],
    ['lily',/百合|萱草/],
    ['toad',/蟾蜍|癞蛤蟆/],
    ['medicine',/人药|人用药|误服|多喂.{0,4}药|药.{0,3}(过量|多了)|重复喂|吃错药|布洛芬|阿司匹林|对乙酰氨基酚|扑热息痛|感冒药|止痛药|退烧药/],
    ['foreign',/(吃|吞|咬).{0,6}(线|绳|针|塑料|玩具|袜|异物|电池|骨头)|肠梗阻|嘴.{0,4}线头|吞线|吞了线/],
    ['toxin',/中毒|老鼠药|灭鼠|杀虫|巧克力|木糖醇|葡萄|可可粉|洋葱|大蒜|误食|误吞|有毒|无糖口香糖/],
    ['injury',/被车撞|车祸|摔(伤|下)|撞伤|坠(落|楼)|骨折|后腿瘫|突然瘫|站不起|不能站|站不稳|走不稳|拖着腿/],
    ['eye',/眼.{0,5}(抓伤|扎|外伤|突出|刺伤)|突然看不见|失明/],
    ['vomit',/吐血|血便|便血|拉血|黑便|剧吐|剧烈呕吐|反复(呕)?吐|一直(在)?(呕)?吐|吐个不停|不停(地)?吐|吐了很多次/],
    ['burn',/烫伤|烧伤|烫到|烫了/],
    ['bite',/被.{0,5}(咬|抓伤)|咬伤|抓破|打架/],
    ['bleed',/割伤|流血|伤口|出血/],
    ['sting',/蜂|蜇|虫咬/],
    ['foam',/白沫|白泡|吐泡|口水|流涎|泡沫|冒泡|吐沫/]
  ];
  const normal = [
    ['vomit',/呕吐|吐了|吐黄|吐食|吐毛/],['digestion',/拉稀|腹泻|软便|拉肚子/],
    ['appetite',/不吃|食欲|拒食|挑食/],['water',/喝水多|喝水变多|喝很多水|多饮|饮水|尿多/],
    ['skin',/痒|抓挠|掉毛|皮疹/],['ear',/耳朵|甩头|抓耳/],['eye',/流泪|眯眼|眼屎|眼睛红/],
    ['cough',/咳嗽|打喷嚏/],['joints',/跛|瘸|起身慢|不敢跳/],['weight',/变瘦|长胖|体重|消瘦/],
    ['quiet',/没精神|不爱动|无精打采|嗜睡/],['dental',/牙结石|口臭/]
  ];
  // 只消去明确否定的表现。“没呼吸”和“没有尿”本身是急症。
  function clean(text) {
    return text.toLowerCase().replace(/\s/g,'')
      .replace(/(?:没有|并未|未见|没|无|不再)(?:出现|发生|明显|在)?(?:尿血|抽搐|抽筋|呼吸困难|呼吸费力|呕吐|咳嗽|腹泻|误食|流血|吐白沫|吐血|便血|尿血|出血|发抖|腹胀|昏迷|倒地|发烧|接触毒物)/g,'')
      .replace(/(?:没吃|没有吃|没碰过|没接触过)(?:巧克力|葡萄|百合|老鼠药)/g,'');
  }
  function assess(pet,description,flags=[]) {
    const text=clean(description);
    const onInsulin=/胰岛素/.test((pet.meds||'').replace(/(?:不用|没用|未使用|停用|没有)胰岛素/g,'')) || /打了?胰岛素|注射胰岛素/.test(text);
    const weak=/发软|发抖|打晃|无力|不稳|抽搐|虚弱|没精神|低血糖/.test(text);
    const ids=new Set();
    const add=id=>ids.add(id);
    for(const [id,pattern] of emergency) {
      if(!flags.includes(id)&&!pattern.test(text))continue;
      if(onInsulin && weak && ['injury','foam'].includes(id) && !/撞|车祸|摔|坠|骨折/.test(text))add('sugar');
      if(pet.species==='犬' && (id==='permethrin'||id==='lily')) {add('toxin');continue;}
      add(id);
    }

    if(onInsulin && weak)add('sugar');
    if(/低血糖/.test(text)&&!onInsulin) add('sugar');
    const symptom=normal.find(([,re])=>re.test(text))?.[0];
    const hints=[];
    if(ids.has('sugar')&&!onInsulin)hints.push('没有确认胰岛素用药。不要套用糖尿病犬猫的处理量，立刻请兽医判断。');
    if(pet.species==='猫'&&pet.sex==='公'&&ids.has('urine'))
      hints.push('它是公猫，发生尿道阻塞的风险更高。哪怕还滴出几滴尿，也要马上就医。');
    if(onInsulin&&weak)hints.push('它有胰岛素用药线索。请向急诊说明最近一次注射和进食情况，别自行追加胰岛素。');
    if(pet.allergy&&!/^(无|无已知过敏|不详|未知|不清楚|没有)$/.test(pet.allergy))
      hints.push('把档案中的过敏信息告诉兽医，避免再次接触可疑物。');
    if(pet.weight && ['medicine','toxin','permethrin','lily'].some(id=>ids.has(id)))
      hints.push('档案体重为 '+pet.weight+' 公斤。确认是否仍准确，再和药盒或食品包装一起报给急诊。');
    return {ids:[...ids],symptom,hints,onInsulin};
  }
  if(typeof module!=='undefined') module.exports=assess;
  else window.assessPet=assess;
})();
