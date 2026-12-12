# 资料来源说明

## 食物成分和换算（2026-12-12）

[中国疾控中心营养与健康所 · 食物营养成分查询平台](https://nlc.chinanutri.cn/fq/) 的各条目以每 100 g 可食部为基准。以下原页对应 `data/ingredients.js`，仅供非商业查阅。官网食品名称与整理表的带皮、去皮等限定可能不同，计算器只用官网条目。去皮鸡腿、糙米、亚麻籽油仅保留本地整理记录。两个鲜海带入口对应同一条目。

每项含量乘以实称可食克数再除以 100，分项求和后才舍入。kJ 除以 4.184 换算为 kcal。缺项不按零计算。数据不用于推算添加量、营养达标率或治疗效果。

| 网站名称 | 官网原页 | 条目号 |
| --- | --- | --- |
| 鸡胸脯肉 | [鸡胸脯肉](https://nlc.chinanutri.cn/fq/foodinfo/880.html) | 880 |
| 鸡腿 | [鸡腿](https://nlc.chinanutri.cn/fq/foodinfo/882.html) | 882 |
| 鸡肝 | [鸡肝](https://nlc.chinanutri.cn/fq/foodinfo/884.html) | 884 |
| 鸡心 | [鸡心](https://nlc.chinanutri.cn/fq/foodinfo/885.html) | 885 |
| 猪肉（瘦） | [猪肉(瘦)](https://nlc.chinanutri.cn/fq/foodinfo/788.html) | 788 |
| 牛肉（瘦） | [牛肉(瘦)](https://nlc.chinanutri.cn/fq/foodinfo/830.html) | 830 |
| 鸡翅 | [鸡翅](https://nlc.chinanutri.cn/fq/foodinfo/881.html) | 881 |
| 草鱼 | [草鱼［白鲩，草包鱼］](https://nlc.chinanutri.cn/fq/foodinfo/1003.html) | 1003 |
| 鲈鱼 | [鲈鱼［鲈花］](https://nlc.chinanutri.cn/fq/foodinfo/1050.html) | 1050 |
| 带鱼 | [带鱼［白带鱼，刀鱼］](https://nlc.chinanutri.cn/fq/foodinfo/1030.html) | 1030 |
| 鸡蛋（均值） | [蛋（鸡蛋，均值)](https://nlc.chinanutri.cn/fq/foodinfo/978.html) | 978 |
| 海带（鲜） | [海带［江白菜］(鲜)](https://nlc.chinanutri.cn/fq/foodinfo/605.html) | 605 |
| 燕麦片 | [燕麦片](https://nlc.chinanutri.cn/fq/foodinfo/1286.html) | 1286 |
| 小米 | [小米](https://nlc.chinanutri.cn/fq/foodinfo/301.html) | 301 |
| 红心甘薯 | [甘薯(红心)［山芋，红薯］](https://nlc.chinanutri.cn/fq/foodinfo/316.html) | 316 |
| 南瓜（鲜） | [南瓜［倭瓜，番瓜］(鲜)](https://nlc.chinanutri.cn/fq/foodinfo/426.html) | 426 |
| 胡萝卜（红） | [胡萝卜(红)［金笋，丁香萝卜］](https://nlc.chinanutri.cn/fq/foodinfo/380.html) | 380 |
| 西兰花 | [西兰花［绿菜花］](https://nlc.chinanutri.cn/fq/foodinfo/465.html) | 465 |
| 油菜 | [油菜](https://nlc.chinanutri.cn/fq/foodinfo/457.html) | 457 |
| 菠菜（鲜） | [菠菜［赤根菜］(鲜)](https://nlc.chinanutri.cn/fq/foodinfo/473.html) | 473 |
| 紫菜（干） | [紫菜(干)](https://nlc.chinanutri.cn/fq/foodinfo/611.html) | 611 |
| 菜籽油 | [油（菜籽油)［青油］](https://nlc.chinanutri.cn/fq/foodinfo/1495.html) | 1495 |

## 宠物主人栏目资料核查（2026-12-11）

「亚健康自查」「保健系列」的公开来源逐条展示在网站 `#/sources`，具体内容记录在 `data/wellness.js`。

| 来源层级 | 原始资料 | 用途与边界 |
| --- | --- | --- |
| 中国官方 | [农业农村部《宠物饲料标签规定》](https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475269.htm) | 核对标签项目和功能声称。第20条要求声称有证明材料，并禁止把宠物饲料宣传为预防或治疗疾病。 |
| 中国官方 | [农业农村部第916号公告](https://www.moa.gov.cn/govpublic/xmsyj/202506/t20250611_6474562.htm) | 展示兽用中药研究按动物与证候区分；该公告的15项原则面向猪、牛、鸡，不能外推为犬猫证据。 |
| 兽医指南 | [WSAVA 全球营养指南](https://wsava.org/Global-Guidelines/Global-Nutrition-Guidelines/) | 饮食史、体重和体况评估的参考框架，网站仅作简要转述。 |
| 兽医科普 | [VCA 兽医草本治疗](https://vcahospitals.com/know-your-pet/veterinary-herbal-therapy)、[补充品选择](https://vcahospitals.com/know-your-pet/supplements---selecting-supplements-for-your-pet) | 草本使用安全性与补充品标签核查；不据此宣称具体产品有效。 |
| 兽医协会 | [AVMA 宠物瘙痒教育](https://www.avma.org/resources-tools/practice-management/bring-relief-itchy-pets-veterinary-toolkit)、[急救建议](https://www.avma.org/resources-tools/pet-owners/emergencycare/first-aid-tips-pet-owners) | 需要就医的表现及急症处理原则。 |
| 品牌资料 | [PetzUp 产品目录](https://www.petzup.com/zh-hans/collections/retail)及各产品页面 | 仅证实品牌公开列有该产品和自述成分。未验证独立好评、犬猫临床疗效、中国大陆登记或可购性。 |

传统中医资料可说明理论出处，但人用理论与其他动物的研究均不能自动证明犬猫使用安全或有效。本站的产品区是资料核查示例，不构成购买、剂量或治疗建议。

## 目录

- [1. 互联网狗饭食谱](#1-互联网狗饭食谱)
- [2. 宠物生理病理库](#2-宠物生理病理库)
- [3. 药膳资料书籍库](#3-药膳资料书籍库)
- [4. 辨证食养原创导论](#4-辨证食养原创导论)
- [OCR 与数据口径提醒](#ocr-与数据口径提醒)


本站内容整理自上级目录 `E:\中药食养\` 中的四组资料。原资料不为本站所有，仅作整理与知识分享。

## 1. 互联网狗饭食谱

- 路径：`../互联网狗饭食谱/`
- 用途：犬猫鲜食方案与食材营养数据的主体来源。
- 结构：按「狗/猫 → 幼/成/老年 → 品种」组织，共 17 份配方；`各食物营养成分表/` 含 4 类食材数据与总说明。
- 站点使用方式：全文嵌入 `data/content.js`，在「鲜食食谱」「食材营养」栏目中呈现。
- 当前版食谱来源：`../食谱/` 下的 17 份 DOCX 与 `00-总说明.docx`。DOCX 总说明称内容逐字整理自上面的 Markdown 原文；站点从 DOCX 提取文本和表格，生成 `content/recipes/` 下可下载的 Markdown，并嵌入 `data/content.js` 供在线阅读。`旧版/` 不参与导入。

## 2. 宠物生理病理库

- 路径：`../宠物生理病理库/宠物生理病理库.markdown格式资料库/`
- 用途：基础生理学、临床诊断学、专项疾病学、营养学等兽医教材的 OCR 文本。
- 站点使用方式：仅登记书籍标题、类别与文本大小，作为「典籍库」目录条目。原书配图与全文保留在原目录中。

## 3. 药膳资料书籍库

- 路径：`../药膳资料书籍库/药膳资料书籍库.markdown格式资料库/`
- 用途：《中医药膳学》《本草纲目》《滋补药膳大全》《药膳养生全书》《黄帝内经》等 7 部典籍。
- 站点使用方式：仅登记目录元数据。

## 4. 辨证食养原创导论

- 路径：`content/articles/`
- 中兽医学课堂参考：刘钟杰、许剑琴主编《中兽医学》第四版的本地 OCR 及用户本地讲义。公开课程仅提供重新编写的 7 张教学卡、42 道原创客观题与 3 套原创试卷，不含教材全文、扫描图或原题库；题目来源统一标记为原创，并保留审校状态字段。OCR 整理稿位于 `D:\projects\zhongshouyi-course-source\data\markdown`，供本地备课核对。
- 用途：基于上述资料撰写的 5 篇导论，构成本站的「中兽医宠物食养」主线。
- 站点使用方式：全文嵌入 `data/content.js`。

## OCR 与数据口径提醒

- 生理病理与药膳典籍的文本来自扫描件 OCR，可能存在识别误差；涉及具体诊疗与数值时请回归原始文献。
- 营养数据主要出自《中国食物成分表（第 6 版）》，原平台声明不得用于商业目的。
- 不同来源的营养素数值不可混用；制定配方时须以同一来源的同一条目为准。

## 2026-12-12 症状、日常饮食与媒体

症状与参考物种逐条见 [data/fieldnotes.js](data/fieldnotes.js)。每个对象保存原页、机构、题目和编辑整理的记录问题。急诊另对照[默沙东兽医手册](https://www.merckvetmanual.com/multimedia/table/when-to-see-a-veterinarian)。按原文物种展示，不从个别症状推断疾病。饮食记录按本地《互联网狗饭食谱》总说明和 WSAVA 饮食史资料设计，示例由本站编写。

图表依据 [Stockman 等 2013 年研究](https://pubmed.ncbi.nlm.nih.gov/23683013/) 与[加州大学戴维斯分校摘要](https://ccah.vetmed.ucdavis.edu/sites/g/files/dgvnsk4586/files/local_resources/pdfs/Homemade_dog_food_recipes_July-15-2013_UCD-News.pdf)。统计对象为 200 份成犬维持期食谱。日常卫生参照[美国 FDA](https://www.fda.gov/animal-veterinary/animal-health-literacy/tips-safe-handling-pet-food-and-treats)。



实拍图片取自 [Unsplash 免费许可](https://unsplash.com/license) 下的单张作品，按下载页记录作者。保存宽 1050 像素的 JPEG，页面按版心裁切。仅作日常情景配图，不代表病例或推荐关系。

- `assets/art/meal.jpg`　[饭碗旁 · Ayla Verschueren](https://unsplash.com/photos/a-brown-and-white-dog-eating-food-out-of-a-bowl-Qvbr5Uxgz_Q)
- `assets/art/water.jpg`　[水碗边 · Carolien van Oijen](https://unsplash.com/photos/cat-drinking-water-from-bowl-E5HmmWbknoQ)
- `assets/art/run.jpg`　[草地奔跑 · Marian Florinel Condruz](https://unsplash.com/photos/a-golden-retriever-dog-running-in-a-grassy-field-ZWP0VKqgupw)
- `assets/art/walk.jpg`　[户外活动 · Michelle Huber](https://unsplash.com/photos/golden-retriever-running-on-green-grass-field-during-daytime-b7MWU185w3s)
- `assets/art/coat.jpg`　[理毛 · C](https://unsplash.com/photos/an-orange-tabby-cat-grooming-its-paw-ubg-07k3VOc)

## 栏目导图与养宠专栏

[栏目导图](map.svg)以杜老师建议为依据。亚健康自查与保健系列为独立一级入口。五个系列名仅作选题分类，不能用于推断商品疗效。

### 专栏依据

- [上海市农业农村委 · 饲养宠物猫](https://nyncw.sh.gov.cn/bwbdcwl/20230926/e76d3ba8229b45cba3c7b6f0a489112d.html)
- [上海市政府 · 虹口区养犬办事指南（当地示例）](https://www.shanghai.gov.cn/nw17239/20260708/e44b5502609740328edd4176e96dfd72.html)
- [康奈尔大学 · 猫到家前的准备](https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/choosing-and-caring-your-new-cat)
- [英国 PDSA · 接幼犬用品清单](https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/new-puppy-checklist)
- [英国 PDSA · 幼犬到家第一天](https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/first-day-and-night-with-puppy)
- [英国 PDSA · 犬分娩与急诊](https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/whelping-a-guide-to-your-dog-giving-birth)
- [英国 PDSA · 猫分娩与急诊](https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/other-veterinary-advice/cat-labour-a-guide-to-your-cat-giving-birth)
- [默沙东兽医手册 · 犬猫分娩与产后护理](https://www.msdvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/labor-delivery-and-postpartum-care-in-bitches-and-queens)
- [默沙东兽医手册 · 新生幼犬幼猫照护](https://www.msdvetmanual.com/management-and-nutrition/management-of-the-neonate/management-of-the-neonate-in-dogs-and-cats)
- [康奈尔大学 · 母犬正常产程](https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/normal-whelping-process)
- [VCA 动物医院 · 母猫妊娠与分娩](https://vcahospitals.com/know-your-pet/pregnancy-and-parturition-in-cats)

### 国内视频

以下均为哔哩哔哩创作者原页，标题为站内简写。2026-12-12 核对原页、发布者和时长。仅作延伸观看，未下载视频或使用封面，不作为临床指导。

- [新手养猫的日常准备 · 桃鱼七夕大脸萌](https://www.bilibili.com/video/BV1Bc411w7UJ/)
- [幼犬到家的第一周 · 艾老师-宠物行为训练](https://www.bilibili.com/video/BV1Tu411x7hn/)
- [给猫刷牙 · 羊羊在养猫](https://www.bilibili.com/video/BV1reHrzoEsa/)
- [猫咪剪指甲与日常护理 · 李多猫UMAO](https://www.bilibili.com/video/BV1LG4y1i7Fw/)
- [犬难产就医案例（含医疗画面） · 兽医侠脑哥](https://www.bilibili.com/video/BV1LPx3z6E45/)
- [医生与兽医谈养宠习惯 · 大物是也](https://www.bilibili.com/video/BV1UV4y1L7Sv/)

### 摄影

沿用上文 Unsplash 免费许可。按页面比例裁切，非病例照片。

- assets/art/family.jpg　[母猫和幼猫 · Maximus Beaumont](https://unsplash.com/photos/a-mother-cat-nurses-her-kittens-k6i1NKpSKW0)
- assets/art/puppy.jpg　[毯子旁的小狗 · Viktoria Lavrynenko](https://unsplash.com/photos/a-puppy-laying-on-the-floor-next-to-a-blanket-ZvspET7SMhw)
- assets/art/nursing.jpg　[母犬和幼犬 · Rafael Hoyos Weht](https://unsplash.com/photos/a-mother-dog-nurses-her-puppies-in-the-grass-F7hRhBlR11c)
- assets/art/kitten.jpg　[睡梦中的幼猫 · Zetong Li](https://unsplash.com/photos/a-small-kitten-sleeping-on-top-of-a-blanket-yP9RVhXbC60)

### 教师备课文献

- [犬的淀粉消化与驯化 · Axelsson 等，Nature，2013](https://www.nature.com/articles/nature11837)
- [伴侣犬衰老的长期随访 · Creevy 等，Nature，2022](https://www.nature.com/articles/s41586-021-04282-9)
- [肥胖程度与犬猫减重结局 · Broome 等，Scientific Reports，2023](https://www.nature.com/articles/s41598-023-50197-y)

## 互动课堂 · 2026-12-12

七节随课推演沿用各课标注的教材与本地讲义。病例、样签和读数为本站虚构练习。教师提问与判读反馈为教学设计，不属于临床结论。

标本图、过程示意图与关系图由本站用 SVG 绘制。性状特征参考西湖大学神农知识库收录的 2020 年版《中国药典》资料，未复制原图。干燥仅借用湿基质量守恒关系，色谱只模拟读板，不提供实验工艺参数。两所中医院校的教学案例仅供交互设计参考。

- [上海中医药大学 · 生药学实验室](https://jxsyzx.shutcm.edu.cn/ggjzyyxsy/2024/0423/c3943a159697/page.htm)
- [南京中医药大学 · 临床思维训练](https://xnfzsyjx.njucm.edu.cn/ResourceDetail.aspx?rid=CDD4C37101AC8525)
- [西湖大学神农知识库 · 陈皮](https://shennongalpha.westlake.edu.cn/knowledge/nmm-00jg)
- [西湖大学神农知识库 · 甘草](https://shennongalpha.westlake.edu.cn/knowledge/nmm-00ma)
- [西湖大学神农知识库 · 山药](https://shennongalpha.westlake.edu.cn/knowledge/nmm-009e)
- [得州农工大学 · 干燥质量守恒（第 5 章）](https://pheed.tamu.edu/wp-content/uploads/sites/102/2026/01/Chapter-5-Drying-and-Storage-of-Cereal-Crops.pdf#page=7)
- [威斯康星大学麦迪逊分校 · 薄层色谱判读](https://www2.chem.wisc.edu/deptfiles/genchem/lab/labdocs/modules/tlc/tlcinterp.htm)
- [华东师范大学 · 五行生克关系（第 40 页）](https://faculty.ecnu.edu.cn/picture/article/581/4c/13/70698a88404ba500daaabf610ca7/05207aa1-ebf0-45e8-892e-d362823c4ab7.pdf.x#page=40)
- [农业农村部 · 宠物饲料标签规定](https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475269.htm)
