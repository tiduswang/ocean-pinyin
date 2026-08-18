/* =========================================================
   海洋拼音乐园 — 数据 & 逻辑
   ========================================================= */

/* ---------- 拼音数据 ----------
 * 每个拼音一个“章节”：拼音、海洋动物/词汇、emoji、
 * 例词（含带声调拼音）、给小朋友的趣味说明。
 * 数据刻意只收海洋/水生主题，便于孩子联想记忆。
 */

// 声母（23个）— 海洋主题
const SHENGMU = [
  { pinyin: "b", word: "鲍鱼", img: "assets/animals/ocean/abalone.jpg", emoji: "🦪", py: "bào yú",
    desc: "鲍鱼紧紧贴在礁石上，遇到危险就吸得牢牢的。读 b 的时候，像把小嘴唇轻轻闭上再“啵”地打开。" ,
        wiki: {"分类":"软体动物门","栖息地":"海洋礁石","食物":"海藻","体型":"10-30 厘米","趣味":"鲍鱼有几十只小眼睛，长在壳的边缘上！"} },
  { pinyin: "p", word: "螃蟹", img: "assets/animals/ocean/crab.jpg", emoji: "🦀", py: "páng xiè",
    desc: "小螃蟹横着走路，举着两只大钳子。读 p 时，和 b 差不多，但要用力“噗”地吐一口气。" ,
        wiki: {"分类":"甲壳纲","栖息地":"海边礁石","食物":"小鱼、贝类","体型":"5-30 厘米","趣味":"螃蟹横着走，因为腿关节只能左右弯曲！"} },
  { pinyin: "m", word: "鳗鱼", img: "assets/animals/ocean/eel.jpg", emoji: "🐟", py: "mán yú",
    desc: "鳗鱼像长蛇一样在水里扭来扭去。读 m 时，嘴巴闭着，鼻子哼出“嗯嗯”的声音。" ,
        wiki: {"分类":"鳗鲡目","栖息地":"海洋与河流","食物":"小鱼、虾","体型":"1-2 米","趣味":"鳗鱼宝宝叫'玻璃鳗'，透明得能看穿！"} },
  { pinyin: "f", word: "飞鱼", img: "assets/animals/ocean/flying-fish.jpg", emoji: "🐠", py: "fēi yú",
    desc: "飞鱼张开像翅膀一样的鳍，能飞出海面滑翔。读 f 时，上牙咬下嘴唇，轻轻吹气“夫——”。" ,
        wiki: {"分类":"飞鱼科","栖息地":"热带海洋","食物":"浮游生物","体型":"30-45 厘米","趣味":"飞鱼能滑翔 400 米，是海上的小滑翔机！"} },
  { pinyin: "d", word: "海胆", img: "assets/animals/ocean/sea-urchin.jpg", emoji: "🦔", py: "hǎi dǎn",
    desc: "海胆圆滚滚的，身上全是刺。读 d 时，舌尖顶住上牙膛，再轻轻弹开“得”。" ,
        wiki: {"分类":"海胆纲","栖息地":"海底礁石","食物":"海藻","体型":"6-12 厘米","趣味":"海胆用管足走路，全身的刺是它的盾牌！"} },
  { pinyin: "t", word: "海豚", img: "assets/animals/ocean/dolphin.jpg", emoji: "🐬", py: "hǎi tún",
    desc: "海豚最聪明啦，会跳出水面翻跟头。读 t 时，和 d 差不多，但要用力送出一口气“特”。" ,
        wiki: {"分类":"鲸目","栖息地":"全球海域","食物":"鱼、乌贼","体型":"2-4 米","趣味":"海豚睡觉只闭一只眼，半个脑子在休息！"} },
  { pinyin: "n", word: "海牛", img: "assets/animals/ocean/manatee.jpg", emoji: "🐋", py: "hǎi niú",
    desc: "海牛慢吞吞地吃海草，被人叫“美人鱼”。读 n 时，舌尖顶住上牙膛，鼻子出气“呢”。" ,
        wiki: {"分类":"海牛目","栖息地":"温暖浅海","食物":"海草","体型":"3-4 米","趣味":"海牛是'美人鱼'传说的原型，最爱吃素！"} },
  { pinyin: "l", word: "海龙", img: "assets/animals/ocean/sea-dragon.jpg", emoji: "🐉", py: "hǎi lóng",
    desc: "海龙身上长着小叶子，藏在海藻里谁也找不到。读 l 时，舌尖顶住上牙膛，声音从两边出“勒”。" ,
        wiki: {"分类":"海龙科","栖息地":"热带浅海","食物":"小虾","体型":"15-30 厘米","趣味":"海龙爸爸负责生宝宝，是模范奶爸！"} },
  { pinyin: "g", word: "海龟", img: "assets/animals/ocean/sea-turtle.jpg", emoji: "🐢", py: "hǎi guī",
    desc: "海龟背着大硬壳，能在海里游很远很远。读 g 时，舌根顶住软腭，再放开“哥”。" ,
        wiki: {"分类":"海龟科","栖息地":"热带海域","食物":"水母、海藻","体型":"1-2 米","趣味":"海龟会流眼泪，其实是在排掉多余的盐！"} },
  { pinyin: "k", word: "贝壳", img: "assets/animals/ocean/seashell.jpg", emoji: "🐚", py: "bèi ké",
    desc: "海边能捡到漂亮的贝壳。读 k 时，和 g 差不多，但要用力送气“科”。" ,
        wiki: {"分类":"软体动物","栖息地":"海边沙滩","食物":"浮游生物","体型":"2-30 厘米","趣味":"把贝壳放耳边听到的'海声'，其实是环境回声！"} },
  { pinyin: "h", word: "海葵", img: "assets/animals/ocean/sea-anemone.jpg", emoji: "🪸", py: "hǎi kuí",
    desc: "海葵像开在水下的花，小丑鱼最喜欢躲在里面。读 h 时，舌根靠近软腭，像哈气一样“喝”。" ,
        wiki: {"分类":"珊瑚纲","栖息地":"海底礁石","食物":"小鱼","体型":"2-10 厘米","趣味":"海葵是动物！触手能放出小刺细胞抓猎物。"} },
  { pinyin: "j", word: "鲸鱼", img: "assets/animals/ocean/whale.jpg", emoji: "🐳", py: "jīng yú",
    desc: "鲸鱼是海里最大的动物，会喷出高高的水柱。读 j 时，舌面贴住硬腭，轻轻放开“机”。" ,
        wiki: {"分类":"鲸目","栖息地":"全球海域","食物":"磷虾、鱼","体型":"10-30 米","趣味":"蓝鲸是地球最大的动物，比恐龙还大！"} },
  { pinyin: "q", word: "旗鱼", img: "assets/animals/ocean/sailfish.jpg", emoji: "🐟", py: "qí yú",
    desc: "旗鱼背上竖着像旗子一样的鳍，游得飞快。读 q 时，和 j 差不多，但要用力送气“七”。" ,
        wiki: {"分类":"旗鱼科","栖息地":"热带海洋","食物":"小鱼、乌贼","体型":"2-3 米","趣味":"旗鱼是游泳冠军，能冲到 110 km/h！"} },
  { pinyin: "x", word: "海虾", img: "assets/animals/ocean/shrimp.jpg", emoji: "🦐", py: "hǎi xiā",
    desc: "小虾米一弹一弹地后退，眼睛圆溜溜。读 x 时，舌面靠近硬腭，留条缝出气“西”。" ,
        wiki: {"分类":"甲壳纲","栖息地":"海底","食物":"小虫、藻类","体型":"5-25 厘米","趣味":"虾的心脏长在头里，一共有 9 个！"} },
  { pinyin: "zh", word: "章鱼", img: "assets/animals/ocean/octopus.jpg", emoji: "🐙", py: "zhāng yú",
    desc: "章鱼有八条腿，还会喷墨汁逃跑。读 zh 时，舌尖翘起顶住硬腭“知”。" ,
        wiki: {"分类":"八腕目","栖息地":"海底礁石","食物":"蟹、贝","体型":"30-90 厘米","趣味":"章鱼有三颗心脏、九个脑子，还会开瓶盖！"} },
  { pinyin: "ch", word: "赤魟", img: "assets/animals/ocean/stingray.jpg", emoji: "🐟", py: "chì hóng",
    desc: "赤魟扁扁的，像在水里飞翔。读 ch 时，和 zh 差不多，但要送气“吃”。" ,
        wiki: {"分类":"魟科","栖息地":"近海沙底","食物":"贝类、小虾","体型":"1-2 米","趣味":"赤魟尾巴有尖刺，被踩到会自卫反击！"} },
  { pinyin: "sh", word: "鲨鱼", img: "assets/animals/ocean/shark.jpg", emoji: "🦈", py: "shā yú",
    desc: "鲨鱼牙齿尖尖的，是海里的大猎手。读 sh 时，舌尖翘起靠近硬腭“诗”。" ,
        wiki: {"分类":"鲨形总目","栖息地":"全球海域","食物":"鱼、海豹","体型":"1-12 米","趣味":"鲨鱼一生能换 3 万颗牙，永远刷不完！"} },
  { pinyin: "r", word: "热带鱼", img: "assets/animals/ocean/tropical-fish.jpg", emoji: "🐡", py: "rè dài yú",
    desc: "热带鱼穿着花花绿绿的衣服，游来游去真好看。读 r 时，和 sh 差不多，但嗓子要出声“日”。" ,
        wiki: {"分类":"鲈形目","栖息地":"热带珊瑚礁","食物":"藻类、小虾","体型":"5-30 厘米","趣味":"热带鱼五颜六色，方便在珊瑚里藏猫猫！"} },
  { pinyin: "z", word: "紫螺", img: "assets/animals/ocean/purple-snail.jpg", emoji: "🐌", py: "zǐ luó",
    desc: "紫螺的壳是紫色的，转着圈圈。读 z 时，舌尖平贴上门牙背后“资”。" ,
        wiki: {"分类":"腹足纲","栖息地":"温暖海域","食物":"浮游生物","体型":"3-5 厘米","趣味":"紫螺会分泌紫色染料，古代人用来染衣服！"} },
  { pinyin: "c", word: "刺豚", img: "assets/animals/ocean/pufferfish.jpg", emoji: "🐡", py: "cì tún",
    desc: "刺豚一生气就鼓成圆球，浑身是刺。读 c 时，和 z 差不多，但用力送气“次”。" ,
        wiki: {"分类":"四齿鲀科","栖息地":"热带珊瑚礁","食物":"贝类、海胆","体型":"30-90 厘米","趣味":"刺豚一吸水就变大刺球，连鲨鱼都不敢吃！"} },
  { pinyin: "s", word: "海笋", img: "assets/animals/ocean/sea-pen.jpg", emoji: "🦪", py: "hǎi sǔn",
    desc: "海笋是一种会钻礁石的小贝类。读 s 时，舌尖靠近上门牙背后，出气“丝”。" ,
        wiki: {"分类":"海螂科","栖息地":"礁石与木头","食物":"浮游生物","体型":"3-6 厘米","趣味":"海笋会钻进木头和石头里，是海底的钻洞高手！"} },
  { pinyin: "y", word: "海燕", img: "assets/animals/ocean/storm-petrel.jpg", emoji: "🕊️", py: "hǎi yàn",
    desc: "海燕在海面上飞来飞去找小鱼。读 y 时，嘴角向两边咧开“衣”。" ,
        wiki: {"分类":"海燕科","栖息地":"远洋海面","食物":"小鱼、浮游生物","体型":"15-25 厘米","趣味":"海燕能在暴风雨里飞行，是大海的小勇士！"} },
  { pinyin: "w", word: "乌贼", img: "assets/animals/ocean/cuttlefish.jpg", emoji: "🦑", py: "wū zéi",
    desc: "乌贼也叫墨鱼，会喷黑墨汁。读 w 时，嘴巴拢圆“乌”。" ,
        wiki: {"分类":"乌贼目","栖息地":"海域","食物":"小虾、小鱼","体型":"10-30 厘米","趣味":"乌贼有 W 形瞳孔，还能 1 秒变色隐身！"} },
];

// 韵母（24个）
const YUNMU = [
  { pinyin: "a", word: "虾米", img: "assets/animals/ocean/dried-shrimp.jpg", emoji: "🦐", py: "xiā mǐ",
    desc: "读 a 时，嘴巴大大张开，像去医院看嗓子“啊——”。" ,
        wiki: {"分类":"甲壳纲","栖息地":"浅海","食物":"藻类","体型":"2-5 厘米","趣味":"虾米是小虾晒干做的，鲜味超级浓！"} },
  { pinyin: "o", word: "鲍鱼", img: "assets/animals/ocean/abalone.jpg", emoji: "🦪", py: "bào yú",
    desc: "读 o 时，嘴巴拢圆，像公鸡打鸣“喔——”。" ,
        wiki: {"分类":"软体动物门","栖息地":"海洋礁石","食物":"海藻","体型":"10-30 厘米","趣味":"鲍鱼有几十只小眼睛，长在壳的边缘上！"} },
  { pinyin: "e", word: "海蛇", img: "assets/animals/ocean/sea-snake.jpg", emoji: "🐍", py: "hǎi shé",
    desc: "读 e 时，嘴角向两边咧，像大白鹅叫“鹅——”。" ,
        wiki: {"分类":"眼镜蛇科","栖息地":"热带海域","食物":"鱼、鱼卵","体型":"1-2 米","趣味":"海蛇毒比眼镜蛇强好几倍，但很少咬人！"} },
  { pinyin: "i", word: "鱼鳍", img: "assets/animals/ocean/fish-fin.jpg", emoji: "🐟", py: "yú qí",
    desc: "读 i 时，嘴角咧开露牙齿，像穿新衣服“衣——”。" ,
        wiki: {"分类":"鱼类器官","栖息地":"鱼类身上","食物":"—","体型":"随鱼大小","趣味":"鱼鳍帮鱼转向和平衡，鲨鱼鳍最出名！"} },
  { pinyin: "u", word: "海龟", img: "assets/animals/ocean/sea-turtle.jpg", emoji: "🐢", py: "hǎi guī",
    desc: "读 u 时，嘴巴拢圆往前突，像小火车“乌——”。" ,
        wiki: {"分类":"海龟科","栖息地":"热带海域","食物":"水母、海藻","体型":"1-2 米","趣味":"海龟会流眼泪，其实是在排掉多余的盐！"} },
  { pinyin: "ü", word: "小鱼", img: "assets/animals/ocean/small-fish.jpg", emoji: "🐠", py: "xiǎo yú",
    desc: "读 ü 时，和 u 一样圆嘴巴，但牙齿要咬紧“淤——”。" ,
        wiki: {"分类":"鱼类","栖息地":"海洋","食物":"浮游生物","体型":"1-10 厘米","趣味":"小鱼成群游叫'鱼群'，能迷惑大鱼！"} },
  { pinyin: "ai", word: "大海", img: "assets/animals/ocean/ocean.jpg", emoji: "🌊", py: "dà hǎi",
    desc: "读 ai 时，先 a 后 i 连起来，像喊人“哎——”。" ,
        wiki: {"分类":"海洋环境","栖息地":"地球表面","食物":"—","体型":"覆盖地球 71%","趣味":"大海最深有 1 万多米，比珠峰还深！"} },
  { pinyin: "ei", word: "飞鱼", img: "assets/animals/ocean/flying-fish.jpg", emoji: "🐟", py: "fēi yú",
    desc: "读 ei 时，先 e 后 i 连起来，像使劲搬东西“欸——”。" ,
        wiki: {"分类":"飞鱼科","栖息地":"热带海洋","食物":"浮游生物","体型":"30-45 厘米","趣味":"飞鱼能滑翔 400 米，是海上的小滑翔机！"} },
  { pinyin: "ui", word: "海葵", img: "assets/animals/ocean/sea-anemone.jpg", emoji: "🪸", py: "hǎi kuí",
    desc: "读 ui 时，先 u 后 i 连起来，像吹口哨“喂——”。" ,
        wiki: {"分类":"珊瑚纲","栖息地":"海底礁石","食物":"小鱼","体型":"2-10 厘米","趣味":"海葵是动物！触手能放出小刺细胞抓猎物。"} },
  { pinyin: "ao", word: "鲍鱼", img: "assets/animals/ocean/abalone.jpg", emoji: "🦪", py: "bào yú",
    desc: "读 ao 时，先 a 后 o 连起来，像比赛加油“熬——”。" ,
        wiki: {"分类":"软体动物门","栖息地":"海洋礁石","食物":"海藻","体型":"10-30 厘米","趣味":"鲍鱼有几十只小眼睛，长在壳的边缘上！"} },
  { pinyin: "ou", word: "海鸥", img: "assets/animals/ocean/seagull.jpg", emoji: "🕊️", py: "hǎi ōu",
    desc: "读 ou 时，先 o 后 u 连起来，像海鸥叫“欧——”。" ,
        wiki: {"分类":"鸥科","栖息地":"海边","食物":"小鱼","体型":"40-50 厘米","趣味":"海鸥能喝海水，眼睛上方有排盐腺！"} },
  { pinyin: "iu", word: "海鳅", img: "assets/animals/ocean/goby.jpg", emoji: "🐟", py: "hǎi qiū",
    desc: "读 iu 时，先 i 后 u 连起来，像小皮球“优——”。" ,
        wiki: {"分类":"虾虎鱼科","栖息地":"近海泥沙","食物":"小虾","体型":"10-20 厘米","趣味":"海鳅爱趴在泥巴里，只露两只眼睛！"} },
  { pinyin: "ie", word: "螃蟹", img: "assets/animals/ocean/crab.jpg", emoji: "🦀", py: "páng xiè",
    desc: "读 ie 时，先 i 后 e 连起来，像小树叶“耶——”。" ,
        wiki: {"分类":"甲壳纲","栖息地":"海边礁石","食物":"小鱼、贝类","体型":"5-30 厘米","趣味":"螃蟹横着走，因为腿关节只能左右弯曲！"} },
  { pinyin: "üe", word: "海月", img: "assets/animals/ocean/moon-jelly.jpg", emoji: "🌙", py: "hǎi yuè",
    desc: "读 üe 时，先 ü 后 e 连起来，像看月亮“约——”。" ,
        wiki: {"分类":"洋须水母科","栖息地":"海面","食物":"浮游生物","体型":"10-30 厘米","趣味":"海月就是月亮水母，像一把透明小伞！"} },
  { pinyin: "er", word: "鱼耳", img: "assets/animals/ocean/fish-ear.jpg", emoji: "👂", py: "yú ěr",
    desc: "读 er 时，舌头往中间卷，像数数“二——”。" ,
        wiki: {"分类":"鱼类器官","栖息地":"鱼头内","食物":"—","体型":"很小","趣味":"鱼没有外耳，但内耳能听声音、管平衡！"} },
  { pinyin: "an", word: "海胆", img: "assets/animals/ocean/sea-urchin.jpg", emoji: "🦔", py: "hǎi dǎn",
    desc: "读 an 时，先 a 后 n，舌尖慢慢顶上牙膛“安——”。" ,
        wiki: {"分类":"海胆纲","栖息地":"海底礁石","食物":"海藻","体型":"6-12 厘米","趣味":"海胆用管足走路，全身的刺是它的盾牌！"} },
  { pinyin: "en", word: "海参", img: "assets/animals/ocean/sea-cucumber.jpg", emoji: "🥒", py: "hǎi shēn",
    desc: "读 en 时，先 e 后 n，鼻子出气“恩——”。" ,
        wiki: {"分类":"海参纲","栖息地":"海底沙泥","食物":"海底碎屑","体型":"10-30 厘米","趣味":"海参遇险会把内脏吐出来吓跑敌人！"} },
  { pinyin: "in", word: "金鱼", img: "assets/animals/ocean/goldfish.jpg", emoji: "🐠", py: "jīn yú",
    desc: "读 in 时，先 i 后 n，像小铃铛“音——”。" ,
        wiki: {"分类":"鲤科","栖息地":"淡水","食物":"鱼食、小虫","体型":"5-30 厘米","趣味":"金鱼是中国人养了 1000 多年的观赏鱼！"} },
  { pinyin: "un", word: "海豚", img: "assets/animals/ocean/dolphin.jpg", emoji: "🐬", py: "hǎi tún",
    desc: "读 un 时，先 u 后 n，像小车轮“温——”。" ,
        wiki: {"分类":"鲸目","栖息地":"全球海域","食物":"鱼、乌贼","体型":"2-4 米","趣味":"海豚睡觉只闭一只眼，半个脑子在休息！"} },
  { pinyin: "ün", word: "海云", img: "assets/animals/ocean/sea-cloud.jpg", emoji: "☁️", py: "hǎi yún",
    desc: "读 ün 时，先 ü 后 n，像天上云“晕——”。" ,
        wiki: {"分类":"海洋天气","栖息地":"海面上空","食物":"—","体型":"变幻无穷","趣味":"海上的云又白又厚，因为水汽特别足！"} },
  { pinyin: "ang", word: "海鲂", img: "assets/animals/ocean/dory.jpg", emoji: "🐟", py: "hǎi fáng",
    desc: "读 ang 时，嘴巴张大，声音从鼻子出“昂——”。" ,
        wiki: {"分类":"海鲂科","栖息地":"深海","食物":"小鱼","体型":"30-60 厘米","趣味":"海鲂身体薄薄的，侧面看大、正面看很窄！"} },
  { pinyin: "eng", word: "海风", img: "assets/animals/ocean/sea-breeze.jpg", emoji: "🌬️", py: "hǎi fēng",
    desc: "读 eng 时，先 e 后 ng，像大风“哼——”。" ,
        wiki: {"分类":"海洋现象","栖息地":"海面","食物":"—","体型":"范围很大","趣味":"白天风从海吹向陆地叫海风，晚上反过来！"} },
  { pinyin: "ing", word: "海星", img: "assets/animals/ocean/starfish.jpg", emoji: "⭐", py: "hǎi xīng",
    desc: "读 ing 时，先 i 后 ng，像小铃铛“叮铃——”。" ,
        wiki: {"分类":"海星纲","栖息地":"海底礁石","食物":"贝类","体型":"10-40 厘米","趣味":"海星能把胃翻出来消化食物，断腿还能再生！"} },
  { pinyin: "ong", word: "海龙", img: "assets/animals/ocean/sea-dragon.jpg", emoji: "🐉", py: "hǎi lóng",
    desc: "读 ong 时，先 o 后 ng，像敲钟“咚——”。" ,
        wiki: {"分类":"海龙科","栖息地":"热带浅海","食物":"小虾","体型":"15-30 厘米","趣味":"海龙爸爸负责生宝宝，是模范奶爸！"} },
];

// 整体认读音节（16个）
const ZHENGTI = [
  { pinyin: "zhi", word: "海蛭", img: "assets/animals/ocean/sea-leech.jpg", emoji: "🪱", py: "hǎi zhì",
    desc: "整体认读音节，直接读“知”。不用拼，一口读出来。" ,
        wiki: {"分类":"吻蛭目","栖息地":"海域","食物":"鱼血","体型":"2-5 厘米","趣味":"海蛭会吸鱼的血，是海里的小吸血鬼！"} },
  { pinyin: "chi", word: "赤魟", img: "assets/animals/ocean/stingray.jpg", emoji: "🐟", py: "chì hóng",
    desc: "整体认读音节，直接读“吃”。不用拼，一口读出来。" ,
        wiki: {"分类":"魟科","栖息地":"近海沙底","食物":"贝类、小虾","体型":"1-2 米","趣味":"赤魟尾巴有尖刺，被踩到会自卫反击！"} },
  { pinyin: "shi", word: "海狮", img: "assets/animals/ocean/sea-lion.jpg", emoji: "🦭", py: "hǎi shī",
    desc: "整体认读音节，直接读“诗”。海狮会顶球表演哦。" ,
        wiki: {"分类":"海狮科","栖息地":"海边","食物":"鱼、乌贼","体型":"2-3 米","趣味":"海狮能顶球、鼓掌，是海洋馆的明星！"} },
  { pinyin: "ri", word: "海日", img: "assets/animals/ocean/sea-sunrise.jpg", emoji: "🌅", py: "hǎi rì",
    desc: "整体认读音节，直接读“日”。海上升起的太阳真暖和。" ,
        wiki: {"分类":"海洋景色","栖息地":"海面","食物":"—","体型":"—","趣味":"海上看日出，太阳像红气球从水里蹦出来！"} },
  { pinyin: "zi", word: "紫螺", img: "assets/animals/ocean/purple-snail.jpg", emoji: "🐌", py: "zǐ luó",
    desc: "整体认读音节，直接读“资”。不用拼，一口读出来。" ,
        wiki: {"分类":"腹足纲","栖息地":"温暖海域","食物":"浮游生物","体型":"3-5 厘米","趣味":"紫螺会分泌紫色染料，古代人用来染衣服！"} },
  { pinyin: "ci", word: "刺豚", img: "assets/animals/ocean/pufferfish.jpg", emoji: "🐡", py: "cì tún",
    desc: "整体认读音节，直接读“次”。不用拼，一口读出来。" ,
        wiki: {"分类":"四齿鲀科","栖息地":"热带珊瑚礁","食物":"贝类、海胆","体型":"30-90 厘米","趣味":"刺豚一吸水就变大刺球，连鲨鱼都不敢吃！"} },
  { pinyin: "si", word: "海蛳", img: "assets/animals/ocean/sea-snail-shell.jpg", emoji: "🐌", py: "hǎi sī",
    desc: "整体认读音节，直接读“丝”。海蛳是种小海螺。" ,
        wiki: {"分类":"腹足纲","栖息地":"礁石","食物":"藻类","体型":"2-4 厘米","趣味":"海蛳壳像螺旋楼梯，一层层往上爬！"} },
  { pinyin: "yi", word: "贻贝", img: "assets/animals/ocean/mussel.jpg", emoji: "🦪", py: "yí bèi",
    desc: "整体认读音节，直接读“衣”。贻贝爱抱团住在一起。" ,
        wiki: {"分类":"贻贝科","栖息地":"海边礁石","食物":"浮游生物","体型":"5-10 厘米","趣味":"贻贝用丝粘在石头上，风浪都吹不走！"} },
  { pinyin: "wu", word: "乌贼", img: "assets/animals/ocean/cuttlefish.jpg", emoji: "🦑", py: "wū zéi",
    desc: "整体认读音节，直接读“乌”。乌贼会喷墨汁。" ,
        wiki: {"分类":"乌贼目","栖息地":"海域","食物":"小虾、小鱼","体型":"10-30 厘米","趣味":"乌贼有 W 形瞳孔，还能 1 秒变色隐身！"} },
  { pinyin: "yu", word: "小鱼", img: "assets/animals/ocean/small-fish.jpg", emoji: "🐟", py: "xiǎo yú",
    desc: "整体认读音节，直接读“鱼”。水里游来游去。" ,
        wiki: {"分类":"鱼类","栖息地":"海洋","食物":"浮游生物","体型":"1-10 厘米","趣味":"小鱼成群游叫'鱼群'，能迷惑大鱼！"} },
  { pinyin: "ye", word: "海叶", img: "assets/animals/ocean/sea-dragon-leaf.jpg", emoji: "🍃", py: "hǎi yè",
    desc: "整体认读音节，直接读“耶”。海叶鳗长得像片树叶。" ,
        wiki: {"分类":"海龙科","栖息地":"海藻丛","食物":"小虾","体型":"20-30 厘米","趣味":"海叶鳗长得像片树叶，藏在海藻里隐身！"} },
  { pinyin: "yue", word: "海月水母", img: "assets/animals/ocean/moon-jellyfish.jpg", emoji: "🪼", py: "hǎi yuè shuǐ mǔ",
    desc: "整体认读音节，直接读“约”。海月水母像把透明小伞。" ,
        wiki: {"分类":"洋须水母科","栖息地":"温带海域","食物":"浮游生物","体型":"直径 10-30 厘米","趣味":"海月水母 95% 是水，没有心脏和脑子！"} },
  { pinyin: "yuan", word: "鼋鱼", img: "assets/animals/ocean/softshell-turtle.jpg", emoji: "🐢", py: "yuán yú",
    desc: "整体认读音节，直接读“冤”。鼋是一种大大的水龟。" ,
        wiki: {"分类":"鳖科","栖息地":"河流湖泊","食物":"鱼、虾","体型":"30-100 厘米","趣味":"鼋是最大的淡水龟，能长到 1 米多！"} },
  { pinyin: "yin", word: "银鱼", img: "assets/animals/ocean/silver-fish.jpg", emoji: "🐟", py: "yín yú",
    desc: "整体认读音节，直接读“音”。银鱼透明闪闪发亮。" ,
        wiki: {"分类":"银鱼科","栖息地":"近海与淡水","食物":"浮游生物","体型":"7-10 厘米","趣味":"银鱼通体透明，连骨头都是软的！"} },
  { pinyin: "yun", word: "海云贝", img: "assets/animals/ocean/cloud-shell.jpg", emoji: "☁️", py: "hǎi yún bèi",
    desc: "整体认读音节，直接读“晕”。像云朵一样软软的贝。" ,
        wiki: {"分类":"软体动物","栖息地":"温暖海域","食物":"浮游生物","体型":"3-6 厘米","趣味":"海云贝壳上花纹像云朵，每只都不同！"} },
  { pinyin: "ying", word: "海鹰", img: "assets/animals/ocean/sea-eagle.jpg", emoji: "🦅", py: "hǎi yīng",
    desc: "整体认读音节，直接读“鹰”。海鹰从天上扑下来抓鱼。" ,
        wiki: {"分类":"鹰科","栖息地":"海边","食物":"鱼、水鸟","体型":"60-90 厘米","趣味":"海鹰抓到鱼后倒着飞，防止被别的鸟抢！"} },
];

// 每类更多例词（用于详情页 chips）
const EXTRA_EXAMPLES = {
  shengmu: {
    b: ["贝壳 bèi", "波 bō", "冰 bīng"],
    p: ["螃蟹 páng", "皮 pí", "泡泡 pào"],
    m: ["鳗鱼 mán", "木 mù", "慢 màn"],
    f: ["飞鱼 fēi", "风 fēng", "帆 fān"],
    d: ["海胆 dǎn", "大 dà", "豆 dòu"],
    t: ["海豚 tún", "天 tiān", "兔 tù"],
    n: ["海牛 niú", "鸟 niǎo", "泥 ní"],
    l: ["海龙 lóng", "蓝 lán", "浪 làng"],
    g: ["海龟 guī", "高 gāo", "狗 gǒu"],
    k: ["贝壳 ké", "口 kǒu", "看 kàn"],
    h: ["海葵 kuí", "海 hǎi", "花 huā"],
    j: ["鲸鱼 jīng", "金 jīn", "家 jiā"],
    q: ["旗鱼 qí", "球 qiú", "七 qī"],
    x: ["海虾 xiā", "星 xīng", "雪 xuě"],
    zh: ["章鱼 zhāng", "竹 zhú", "纸 zhǐ"],
    ch: ["赤魟 chì", "春 chūn", "虫 chóng"],
    sh: ["鲨鱼 shā", "水 shuǐ", "山 shān"],
    r: ["热带 rè", "日 rì", "肉 ròu"],
    z: ["紫螺 zǐ", "走 zǒu", "早 zǎo"],
    c: ["刺豚 cì", "草 cǎo", "彩 cǎi"],
    s: ["海笋 sǔn", "三 sān", "色 sè"],
    y: ["海燕 yàn", "月 yuè", "云 yún"],
    w: ["乌贼 wū", "蛙 wā", "网 wǎng"],
  },
  yunmu: {
    a: ["虾 xiā", "大 dà", "马 mǎ"],
    o: ["鲍 bào", "墨 mò", "佛 fó"],
    e: ["蛇 shé", "鹅 é", "河 hé"],
    i: ["鳍 qí", "鱼 yú", "一 yī"],
    u: ["龟 guī", "猪 zhū", "五 wǔ"],
    ü: ["鱼 yú", "女 nǚ", "绿 lǜ"],
    ai: ["海 hǎi", "白 bái", "菜 cài"],
    ei: ["飞 fēi", "黑 hēi", "梅 méi"],
    ui: ["葵 kuí", "水 shuǐ", "回 huí"],
    ao: ["鲍 bào", "猫 māo", "草 cǎo"],
    ou: ["鸥 ōu", "狗 gǒu", "豆 dòu"],
    iu: ["鳅 qiū", "六 liù", "球 qiú"],
    ie: ["蟹 xiè", "蝶 dié", "鞋 xié"],
    üe: ["月 yuè", "雪 xuě", "雀 què"],
    er: ["耳 ěr", "二 èr", "儿 ér"],
    an: ["胆 dǎn", "船 chuán", "山 shān"],
    en: ["参 shēn", "门 mén", "盆 pén"],
    in: ["金 jīn", "林 lín", "心 xīn"],
    un: ["豚 tún", "春 chūn", "轮 lún"],
    ün: ["云 yún", "裙 qún", "群 qún"],
    ang: ["鲂 fáng", "羊 yáng", "帮 bāng"],
    eng: ["风 fēng", "灯 dēng", "城 chéng"],
    ing: ["星 xīng", "瓶 píng", "冰 bīng"],
    ong: ["龙 lóng", "红 hóng", "虫 chóng"],
  },
  zhengti: {
    zhi: ["蜘蛛 zhī", "纸 zhǐ", "直 zhí"],
    chi: ["吃 chī", "尺 chǐ", "池 chí"],
    shi: ["狮 shī", "石 shí", "十 shí"],
    ri: ["日 rì", "热 rè", "肉 ròu"],
    zi: ["紫 zǐ", "字 zì", "子 zǐ"],
    ci: ["刺 cì", "词 cí", "此 cǐ"],
    si: ["丝 sī", "四 sì", "思 sī"],
    yi: ["衣 yī", "鱼 yú", "雨 yǔ"],
    wu: ["乌 wū", "五 wǔ", "屋 wū"],
    yu: ["鱼 yú", "月 yuè", "云 yún"],
    ye: ["叶 yè", "夜 yè", "野 yě"],
    yue: ["月 yuè", "乐 lè", "越 yuè"],
    yuan: ["圆 yuán", "远 yuǎn", "院 yuàn"],
    yin: ["银 yín", "音 yīn", "印 yìn"],
    yun: ["云 yún", "运 yùn", "裙 qún"],
    ying: ["鹰 yīng", "影 yǐng", "营 yíng"],
  },
};

const CATEGORIES = {
  shengmu: { title: "声母岛", tip: "声母是拼音开头的部分，一起来认识 23 个声母吧！", data: SHENGMU },
  yunmu:   { title: "韵母湾", tip: "韵母跟在声母后面，张大嘴巴唱起来，24 个韵母！", data: YUNMU },
  zhengti: { title: "整体认读礁", tip: "这些音节不用拼，直接读出来！一共 16 个。", data: ZHENGTI },
};

/* ============================================================
   动物主题园 — 4 个地区主题（每个含 12 个特色动物）
   每个动物都关联一个拼音，便于联想学习
   ============================================================ */

// 南极北极动物（16个）
const POLAR_ANIMALS = [
  { pinyin: "q", word: "企鹅", img: "assets/animals/polar/penguin.jpg", emoji: "🐧", py: "qǐ é", desc: "企鹅穿着黑白小西装，摇摇晃晃走路，是南极的小绅士。",
    wiki: { 分类: "鸟类", 栖息地: "南极", 食物: "鱼虾磷虾", 体型: "40-120 厘米", 趣味: "企鹅不会飞，但游泳超快，能潜到 500 米深！" } },
  { pinyin: "x", word: "海象", img: "assets/animals/polar/walrus.jpg", emoji: "🦭", py: "hǎi xiàng", desc: "海象长着两根长长的牙，胡子翘翘的，住在北极冰上。",
    wiki: { 分类: "鳍足类", 栖息地: "北极", 食物: "蛤蜊", 体型: "3 米", 趣味: "海象用牙挖出冰上的贝类，一天能吃几千只！" } },
  { pinyin: "b", word: "北极熊", img: "assets/animals/polar/polar-bear.jpg", emoji: "🐻‍❄️", py: "běi jí xióng", desc: "北极熊是白色大熊，最爱在冰上抓海豹。",
    wiki: { 分类: "熊科", 栖息地: "北极", 食物: "海豹", 体型: "2.5-3 米", 趣味: "北极熊的毛其实是透明的，皮肤是黑色的！" } },
  { pinyin: "h", word: "海豹", img: "assets/animals/polar/seal.jpg", emoji: "🦭", py: "hǎi bào", desc: "海豹圆滚滚的，会在冰上滚来滚去。",
    wiki: { 分类: "鳍足类", 栖息地: "南北极", 食物: "鱼", 体型: "1.5-2 米", 趣味: "海豹宝宝毛是雪白的，2 周后换毛变深色。" } },
  { pinyin: "x", word: "雪鸮", img: "assets/animals/polar/snowy-owl.jpg", emoji: "🦉", py: "xuě xiāo", desc: "雪鸮是白色的猫头鹰，雪地里最会捉老鼠。",
    wiki: { 分类: "鸮形目", 栖息地: "北极冻原", 食物: "旅鼠", 体型: "60 厘米", 趣味: "雪鸮白天也狩猎，因为北极夏天太阳不落山！" } },
  { pinyin: "n", word: "海鹦", img: "assets/animals/polar/puffin.jpg", emoji: "🐦", py: "hǎi yīng", desc: "海鹦嘴巴又大又红，像叼着彩色小铲子。",
    wiki: { 分类: "海雀科", 栖息地: "北极海域", 食物: "小鱼", 体型: "30 厘米", 趣味: "海鹦一次能叼 60 条小鱼，太厉害了！" } },
  { pinyin: "l", word: "旅鼠", img: "assets/animals/polar/lemming.jpg", emoji: "🐭", py: "lǚ shǔ", desc: "旅鼠小小只，是雪鸮和北极狐最爱吃的点心。",
    wiki: { 分类: "仓鼠科", 栖息地: "北极冻原", 食物: "苔藓", 体型: "12 厘米", 趣味: "旅鼠数量多了会大搬家，传说会跳海（其实不会）。" } },
  { pinyin: "h", word: "北极狐", img: "assets/animals/polar/arctic-fox.jpg", emoji: "🦊", py: "běi jí hú", desc: "北极狐冬天毛白白的，藏在雪里谁也找不到。",
    wiki: { 分类: "犬科", 栖息地: "北极", 食物: "旅鼠、鸟蛋", 体型: "60 厘米", 趣味: "北极狐毛色随季节变：冬天白，夏天灰！" } },
  { pinyin: "j", word: "驯鹿", img: "assets/animals/polar/reindeer.jpg", emoji: "🦌", py: "xùn lù", desc: "驯鹿头顶大角，传说中给圣诞老人拉雪橇。",
    wiki: { 分类: "鹿科", 栖息地: "北极冻原", 食物: "地衣", 体型: "1.8 米", 趣味: "驯鹿的鼻子会自动加热吸入的冷空气！" } },
  { pinyin: "m", word: "麝牛", img: "assets/animals/polar/muskox.jpg", emoji: "🐂", py: "shè niú", desc: "麝牛毛长长的，北极风雪再大也不怕。",
    wiki: { 分类: "牛科", 栖息地: "北极冻原", 食物: "草、苔藓", 体型: "2.3 米", 趣味: "遇到狼群，麝牛会围成圆圈把小牛护中间！" } },
  { pinyin: "w", word: "威德尔海豹", img: "assets/animals/polar/weddell-seal.jpg", emoji: "🦭", py: "wēi dé ěr hǎi bào", desc: "威德尔海豹会用牙齿啃冰洞换气。",
    wiki: { 分类: "鳍足类", 栖息地: "南极", 食物: "鱼、乌贼", 体型: "3 米", 趣味: "能潜水 1 小时，是哺乳动物里的潜水冠军！" } },
  { pinyin: "x", word: "信天翁", img: "assets/animals/polar/albatross.jpg", emoji: "🕊️", py: "xìn tiān wēng", desc: "信天翁是会飞的大鸟，能张开翅膀两米多。",
    wiki: { 分类: "信天翁科", 栖息地: "南极海域", 食物: "鱼、乌贼", 体型: "翼展 3.5 米", 趣味: "信天翁可以滑翔几小时不扇一下翅膀！" } },
  { pinyin: "y", word: "北极燕鸥", img: "assets/animals/polar/arctic-tern.jpg", emoji: "🐦", py: "běi jí yàn ōu", desc: "北极燕鸥每年在南北极之间往返一次！",
    wiki: { 分类: "鸥科", 栖息地: "全球海洋", 食物: "小鱼", 体型: "35 厘米", 趣味: "一辈子飞行距离=往返月球三次！" } },
  { pinyin: "h", word: "哈氏跳鼠", img: "assets/animals/polar/jumping-mouse.jpg", emoji: "🐰", py: "hā shì tiào shǔ", desc: "哈氏跳鼠耳朵大大的，跳着走。",
    wiki: { 分类: "鼠科", 栖息地: "北极", 食物: "种子", 体型: "15 厘米", 趣味: "它的耳朵比头还大，能听到很远的声音。" } },
  { pinyin: "g", word: "格陵兰鲨", img: "assets/animals/polar/greenland-shark.jpg", emoji: "🦈", py: "gé líng lán shā", desc: "格陵兰鲨住在深海，寿命最长能活 500 岁！",
    wiki: { 分类: "鲨鱼", 栖息地: "北极深海", 食物: "鱼、海豹", 体型: "6 米", 趣味: "它是地球上最长寿的脊椎动物。" } },
  { pinyin: "d", word: "独角鲸", img: "assets/animals/polar/narwhal.jpg", emoji: "🐋", py: "dú jiǎo jīng", desc: "独角鲸头上有一根长牙，像海底独角兽。",
    wiki: { 分类: "鲸目", 栖息地: "北极", 食物: "鱼、乌贼", 体型: "4 米", 趣味: "那根'角'其实是它的左牙，最长 3 米！" } },
];

// 非洲动物（16个）
const AFRICA_ANIMALS = [
  { pinyin: "sh", word: "狮子", img: "assets/animals/africa/lion.jpg", emoji: "🦁", py: "shī zi", desc: "狮子是非洲大草原的百兽之王，公狮子有金色大鬃毛。",
    wiki: { 分类: "猫科", 栖息地: "非洲草原", 食物: "斑马、羚羊", 体型: "2.5 米", 趣味: "狮子一天要睡 20 小时，是真正的大懒虫！" } },
  { pinyin: "d", word: "大象", img: "assets/animals/africa/elephant.jpg", emoji: "🐘", py: "dà xiàng", desc: "大象长鼻子甩来甩去，能喝水能摘树叶。",
    wiki: { 分类: "长鼻目", 栖息地: "非洲草原", 食物: "树叶、果实", 体型: "3.3 米", 趣味: "大象鼻子有 4 万块肌肉，比人全身肌肉还多！" } },
  { pinyin: "ch", word: "长颈鹿", img: "assets/animals/africa/giraffe.jpg", emoji: "🦒", py: "cháng jǐng lù", desc: "长颈鹿脖子高高的，能吃到最高的树叶。",
    wiki: { 分类: "长颈鹿科", 栖息地: "非洲草原", 食物: "金合欢树叶", 体型: "5.5 米", 趣味: "长颈鹿舌头是紫色的，长达 50 厘米！" } },
  { pinyin: "b", word: "斑马", img: "assets/animals/africa/zebra.jpg", emoji: "🦓", py: "bān mǎ", desc: "斑马穿着黑白条纹衣，每只花纹都不同。",
    wiki: { 分类: "马科", 栖息地: "非洲草原", 食物: "草", 体型: "2.3 米", 趣味: "斑马条纹像指纹，没有两只完全相同！" } },
  { pinyin: "h", word: "河马", img: "assets/animals/africa/hippo.jpg", emoji: "🦛", py: "hé mǎ", desc: "河马嘴巴超大，泡在水里凉快。",
    wiki: { 分类: "河马科", 栖息地: "非洲河流", 食物: "草", 体型: "4 米", 趣味: "河马汗是粉红色的，像天然防晒霜！" } },
  { pinyin: "x", word: "犀牛", img: "assets/animals/africa/rhino.jpg", emoji: "🦏", py: "xī niú", desc: "犀牛头顶尖角，皮厚得像穿了铠甲。",
    wiki: { 分类: "犀科", 栖息地: "非洲草原", 食物: "草、树叶", 体型: "3.7 米", 趣味: "犀牛角其实是毛发结成的，不是骨头！" } },
  { pinyin: "c", word: "猎豹", img: "assets/animals/africa/cheetah.jpg", emoji: "🐆", py: "liè bào", desc: "猎豹是陆地上跑得最快的动物，比车还快！",
    wiki: { 分类: "猫科", 栖息地: "非洲草原", 食物: "羚羊", 体型: "1.5 米", 趣味: "猎豹能跑到 120 km/h，但只能跑 30 秒！" } },
  { pinyin: "h", word: "鬣狗", img: "assets/animals/africa/hyena.jpg", emoji: "🐶", py: "liè gǒu", desc: "鬣狗爱成群结队，笑起来咯咯咯。",
    wiki: { 分类: "鬣狗科", 栖息地: "非洲草原", 食物: "腐肉", 体型: "1.3 米", 趣味: "鬣狗'笑声'是和同伴说话的方式！" } },
  { pinyin: "h", word: "火烈鸟", img: "assets/animals/africa/flamingo.jpg", emoji: "🦩", py: "huǒ liè niǎo", desc: "火烈鸟全身粉红色，单脚站着睡觉。",
    wiki: { 分类: "红鹳科", 栖息地: "非洲盐湖", 食物: "虾、藻类", 体型: "1.2 米", 趣味: "火烈鸟粉红色来自它吃的虾红素！" } },
  { pinyin: "y", word: "鸵鸟", img: "assets/animals/africa/ostrich.jpg", emoji: "🦤", py: "tuó niǎo", desc: "鸵鸟是最大的鸟，不会飞但跑得飞快。",
    wiki: { 分类: "鸵鸟科", 栖息地: "非洲草原", 食物: "植物、昆虫", 体型: "2.5 米", 趣味: "鸵鸟蛋是最大的蛋，一颗有 1.5 公斤！" } },
  { pinyin: "c", word: "鳄鱼", img: "assets/animals/africa/crocodile.jpg", emoji: "🐊", py: "è yú", desc: "鳄鱼藏在河里，张着大嘴等猎物。",
    wiki: { 分类: "鳄目", 栖息地: "非洲河流", 食物: "鱼、斑马", 体型: "5 米", 趣味: "鳄鱼妈妈会温柔地含着宝宝过河！" } },
  { pinyin: "h", word: "狐獴", img: "assets/animals/africa/meerkat.jpg", emoji: "🦡", py: "hú měng", desc: "狐獴站得直直的，像小哨兵一样放哨。",
    wiki: { 分类: "獴科", 栖息地: "非洲沙漠", 食物: "虫子、蝎子", 体型: "30 厘米", 趣味: "狐獴能吃蝎子，对蝎毒免疫！" } },
  { pinyin: "h", word: "黑猩猩", img: "assets/animals/africa/chimpanzee.jpg", emoji: "🐵", py: "hēi xīng xīng", desc: "黑猩猩最聪明，会用树枝钓白蚁吃。",
    wiki: { 分类: "人猿科", 栖息地: "非洲森林", 食物: "果实、白蚁", 体型: "1.5 米", 趣味: "黑猩猩会做工具，和我们人类是近亲！" } },
  { pinyin: "d", word: "大猩猩", img: "assets/animals/africa/gorilla.jpg", emoji: "🦍", py: "dà xīng xīng", desc: "大猩猩是最大的猿，银背大哥最威风。",
    wiki: { 分类: "人猿科", 栖息地: "非洲森林", 食物: "树叶", 体型: "1.8 米", 趣味: "大猩猩看起来凶，其实很温柔！" } },
  { pinyin: "m", word: "蜜獾", img: "assets/animals/africa/honey-badger.jpg", emoji: "🦡", py: "mì huān", desc: "蜜獾胆子超大，连毒蛇都不怕！",
    wiki: { 分类: "鼬科", 栖息地: "非洲草原", 食物: "蛇、蜂蜜", 体型: "70 厘米", 趣味: "蜜獾被蛇咬睡一觉就好，太神奇了！" } },
  { pinyin: "w", word: "疣猪", img: "assets/animals/africa/warthog.jpg", emoji: "🐗", py: "yóu zhū", desc: "疣猪跑起来尾巴翘得像天线。",
    wiki: { 分类: "猪科", 栖息地: "非洲草原", 食物: "草、根茎", 体型: "1.5 米", 趣味: "疣猪宝宝跑步尾巴竖起来，妈妈好跟踪！" } },
];

// 中国动物（16个）
const CHINA_ANIMALS = [
  { pinyin: "x", word: "熊猫", img: "assets/animals/china/panda.jpg", emoji: "🐼", py: "xióng māo", desc: "大熊猫黑白相间，爱吃竹子，是国宝！",
    wiki: { 分类: "熊科", 栖息地: "中国四川", 食物: "竹子", 体型: "1.8 米", 趣味: "熊猫一天要吃 12 公斤竹子，拉粑粑 40 次！" } },
  { pinyin: "j", word: "金丝猴", img: "assets/animals/china/golden-monkey.jpg", emoji: "🐒", py: "jīn sī hóu", desc: "金丝猴一身金毛，住在高山森林里。",
    wiki: { 分类: "猴科", 栖息地: "中国西南", 食物: "树叶、果实", 体型: "70 厘米", 趣味: "金丝猴一家互相帮忙带宝宝，超有爱！" } },
  { pinyin: "h", word: "东北虎", img: "assets/animals/china/siberian-tiger.jpg", emoji: "🐯", py: "dōng běi hǔ", desc: "东北虎是最大的猫科动物，住在东北森林。",
    wiki: { 分类: "猫科", 栖息地: "东北森林", 食物: "野猪、鹿", 体型: "3 米", 趣味: "东北虎一跃能跳 10 米远！" } },
  { pinyin: "d", word: "丹顶鹤", img: "assets/animals/china/red-crowned-crane.jpg", emoji: "🦩", py: "dān dǐng hè", desc: "丹顶鹤头顶一点红，跳起舞来真好看。",
    wiki: { 分类: "鹤科", 栖息地: "中国湿地", 食物: "鱼、昆虫", 体型: "1.5 米", 趣味: "丹顶鹤是一夫一妻，一辈子不分开！" } },
  { pinyin: "z", word: "朱鹮", img: "assets/animals/china/crested-ibis.jpg", emoji: "🐦", py: "zhū huán", desc: "朱鹮粉红如霞，差点消失又被救回来。",
    wiki: { 分类: "鹮科", 栖息地: "陕西", 食物: "鱼、螺", 体型: "80 厘米", 趣味: "1981 年只剩 7 只，现在有 5000 多只！" } },
  { pinyin: "y", word: "扬子鳄", img: "assets/animals/china/chinese-alligator.jpg", emoji: "🐊", py: "yáng zǐ è", desc: "扬子鳄是中国特有，比恐龙还古老。",
    wiki: { 分类: "鳄目", 栖息地: "长江流域", 食物: "鱼、螺", 体型: "2 米", 趣味: "扬子鳄会打洞冬眠 6 个月！" } },
  { pinyin: "l", word: "羚牛", img: "assets/animals/china/takin.jpg", emoji: "🐂", py: "líng niú", desc: "羚牛角弯弯的，住在秦岭大山里。",
    wiki: { 分类: "牛科", 栖息地: "秦岭", 食物: "草", 体型: "2 米", 趣味: "羚牛看起来胖，其实在悬崖上跑得飞快！" } },
  { pinyin: "z", word: "藏羚羊", img: "assets/animals/china/tibetan-antelope.jpg", emoji: "🐐", py: "zàng líng yáng", desc: "藏羚羊跑得飞快，住青藏高原。",
    wiki: { 分类: "牛科", 栖息地: "青藏高原", 食物: "草", 体型: "1.3 米", 趣味: "藏羚羊迁徙几百公里生宝宝！" } },
  { pinyin: "b", word: "白鳍豚", img: "assets/animals/china/baiji.jpg", emoji: "🐬", py: "bái qí tún", desc: "白鳍豚住在长江，被称为水中大熊猫。",
    wiki: { 分类: "淡水豚", 栖息地: "长江", 食物: "鱼", 体型: "2.5 米", 趣味: "白鳍豚眼睛几乎看不见，靠回声定位！" } },
  { pinyin: "h", word: "红腹锦鸡", img: "assets/animals/china/golden-pheasant.jpg", emoji: "🐔", py: "hóng fù jǐn jī", desc: "红腹锦鸡七彩羽毛，像小凤凰。",
    wiki: { 分类: "雉科", 栖息地: "中国山林", 食物: "种子、昆虫", 体型: "1 米", 趣味: "红腹锦鸡被认为是凤凰的原型！" } },
  { pinyin: "m", word: "麋鹿", img: "assets/animals/china/milu.jpg", emoji: "🦌", py: "mí lù", desc: "麋鹿叫四不像，角像鹿又不是鹿。",
    wiki: { 分类: "鹿科", 栖息地: "中国湿地", 食物: "草", 体型: "1.5 米", 趣味: "麋鹿在中国消失又回归，是传奇动物！" } },
  { pinyin: "y", word: "岩羊", img: "assets/animals/china/blue-sheep.jpg", emoji: "🐏", py: "yán yáng", desc: "岩羊能在悬崖上跳来跳去，超厉害。",
    wiki: { 分类: "牛科", 栖息地: "青藏高原", 食物: "草", 体型: "1.3 米", 趣味: "岩羊能在 60 度的陡坡上稳稳走！" } },
  { pinyin: "h", word: "华南虎", img: "assets/animals/china/south-china-tiger.jpg", emoji: "🐅", py: "huá nán hǔ", desc: "华南虎是中国特有的虎，野外很难见到了。",
    wiki: { 分类: "猫科", 栖息地: "华南森林", 食物: "野猪、鹿", 体型: "2.5 米", 趣味: "现在野外可能已经没有华南虎了！" } },
  { pinyin: "z", word: "藏狐", img: "assets/animals/china/tibetan-fox.jpg", emoji: "🦊", py: "zàng hú", desc: "藏狐方方的脸，表情总是一脸严肃。",
    wiki: { 分类: "犬科", 栖息地: "青藏高原", 食物: "鼠兔", 体型: "60 厘米", 趣味: "藏狐的方脸成了网络表情包明星！" } },
  { pinyin: "x", word: "雪豹", img: "assets/animals/china/snow-leopard.jpg", emoji: "🐆", py: "xuě bào", desc: "雪豹是雪山之王，毛色灰白带斑点。",
    wiki: { 分类: "猫科", 栖息地: "青藏高原", 食物: "岩羊", 体型: "1.3 米", 趣味: "雪豹尾巴超长，能当围巾保暖！" } },
  { pinyin: "d", word: "大鲵", img: "assets/animals/china/giant-salamander.jpg", emoji: "🦎", py: "dà ní", desc: "大鲵叫娃娃鱼，叫声像小婴儿哭。",
    wiki: { 分类: "两栖类", 栖息地: "中国山溪", 食物: "鱼、虫", 体型: "1 米", 趣味: "大鲵是从恐龙时代活下来的活化石！" } },
];

// 澳洲动物（16个）
const OCEANIA_ANIMALS = [
  { pinyin: "d", word: "袋鼠", img: "assets/animals/oceania/kangaroo.jpg", emoji: "🦘", py: "dài shǔ", desc: "袋鼠后腿超有力，宝宝在妈妈袋子里长大。",
    wiki: { 分类: "袋鼠科", 栖息地: "澳洲草原", 食物: "草", 体型: "2 米", 趣味: "袋鼠宝宝出生只有花生米大！" } },
  { pinyin: "k", word: "考拉", img: "assets/animals/oceania/koala.jpg", emoji: "🐨", py: "kǎo lā", desc: "考拉爱抱树睡大觉，只吃桉树叶。",
    wiki: { 分类: "树袋熊科", 栖息地: "澳洲森林", 食物: "桉树叶", 体型: "80 厘米", 趣味: "考拉一天睡 22 小时，比狮子还懒！" } },
  { pinyin: "e", word: "鸸鹋", img: "assets/animals/oceania/emu.jpg", emoji: "🦤", py: "ér miáo", desc: "鸸鹋是大鸟不会飞，跑得飞快。",
    wiki: { 分类: "鸸鹋科", 栖息地: "澳洲草原", 食物: "种子、昆虫", 体型: "1.9 米", 趣味: "鸸鹋和鸵鸟比赛跑，能跑 50 km/h！" } },
  { pinyin: "y", word: "鸭嘴兽", img: "assets/animals/oceania/platypus.jpg", emoji: "🦦", py: "yā zuǐ shòu", desc: "鸭嘴兽嘴巴像鸭子，会生蛋却是哺乳动物。",
    wiki: { 分类: "单孔目", 栖息地: "澳洲河流", 食物: "虫、虾", 体型: "50 厘米", 趣味: "鸭嘴兽是少数会下蛋的哺乳动物！" } },
  { pinyin: "q", word: "袋熊", img: "assets/animals/oceania/wombat.jpg", emoji: "🐻", py: "dài xióng", desc: "袋熊拉的便便是方块形，超神奇！",
    wiki: { 分类: "袋熊科", 栖息地: "澳洲森林", 食物: "草、根", 体型: "1 米", 趣味: "袋熊便便是方的，不会滚走，用来标记地盘！" } },
  { pinyin: "w", word: "袋鼬", img: "assets/animals/oceania/quoll.jpg", emoji: "🐭", py: "dài qú", desc: "袋鼬小小只，是澳洲的小猎手。",
    wiki: { 分类: "袋鼬科", 栖息地: "澳洲森林", 食物: "虫、小动物", 体型: "30 厘米", 趣味: "袋鼬宝宝比米粒还小！" } },
  { pinyin: "w", word: "袋狼", img: "assets/animals/oceania/thylacine.jpg", emoji: "🐺", py: "dài láng", desc: "袋狼背上有条纹，可惜已经灭绝了。",
    wiki: { 分类: "袋狼科", 栖息地: "塔斯马尼亚", 食物: "小动物", 体型: "1.5 米", 趣味: "袋狼育儿袋朝后开，宝宝从屁股钻进去！" } },
  { pinyin: "n", word: "南乔木鸟", img: "assets/animals/oceania/bowerbird.jpg", emoji: "🦜", py: "nán qiáo mù niǎo", desc: "南乔木鸟色彩鲜艳，会学人说话。",
    wiki: { 分类: "鹦鹉科", 栖息地: "澳洲森林", 食物: "种子、果实", 体型: "40 厘米", 趣味: "鹦鹉会学人话，但不懂意思！" } },
  { pinyin: "j", word: "几维鸟", img: "assets/animals/oceania/kiwi-bird.jpg", emoji: "🐦", py: "jǐ wéi niǎo", desc: "几维鸟不会飞，蛋比身体还大！",
    wiki: { 分类: "无翼鸟科", 栖息地: "新西兰", 食物: "虫", 体型: "40 厘米", 趣味: "几维鸟蛋占身体 1/5，相当于人生 4 岁小孩！" } },
  { pinyin: "d", word: "丁哥犬", img: "assets/animals/oceania/dingo.jpg", emoji: "🐕", py: "dīng gē quǎn", desc: "丁哥犬是野生狗，会嗷嗷叫。",
    wiki: { 分类: "犬科", 栖息地: "澳洲荒野", 食物: "小动物", 体型: "1 米", 趣味: "丁哥犬不会汪汪叫，只会嚎叫！" } },
  { pinyin: "x", word: "笑翠鸟", img: "assets/animals/oceania/kookaburra.jpg", emoji: "🐦", py: "xiào cuì niǎo", desc: "笑翠鸟叫声像人的笑声，哈哈哈。",
    wiki: { 分类: "翠鸟科", 栖息地: "澳洲森林", 食物: "虫、蜥蜴", 体型: "45 厘米", 趣味: "笑翠鸟叫声像在哈哈大笑，是澳洲代表声音！" } },
  { pinyin: "p", word: "袋貂", img: "assets/animals/oceania/possum.jpg", emoji: "🐿️", py: "dài diāo", desc: "袋貂大眼睛，夜里最精神。",
    wiki: { 分类: "袋貂科", 栖息地: "澳洲森林", 食物: "树叶", 体型: "40 厘米", 趣味: "袋貂宝宝要在妈妈袋子里待 6 个月！" } },
  { pinyin: "j", word: "棘蜥", img: "assets/animals/oceania/thorny-devil.jpg", emoji: "🦎", py: "jí yì", desc: "棘蜥浑身是刺，专门吃蚂蚁。",
    wiki: { 分类: "蜥蜴", 栖息地: "澳洲沙漠", 食物: "蚂蚁", 体型: "20 厘米", 趣味: "棘蜥皮肤能吸水，露水会自动流到嘴里！" } },
  { pinyin: "q", word: "琴鸟", img: "assets/animals/oceania/lyrebird.jpg", emoji: "🐦", py: "qín niǎo", desc: "琴鸟尾巴像古琴，是模仿大师。",
    wiki: { 分类: "琴鸟科", 栖息地: "澳洲森林", 食物: "虫", 体型: "1 米", 趣味: "琴鸟能模仿电锯、相机快门、汽车喇叭声！" } },
  { pinyin: "y", word: "针鼹", img: "assets/animals/oceania/echidna.jpg", emoji: "🦔", py: "zhēn yǐ", desc: "针鼹像刺猬，也是会生蛋的哺乳动物。",
    wiki: { 分类: "单孔目", 栖息地: "澳洲森林", 食物: "蚂蚁、白蚁", 体型: "40 厘米", 趣味: "针鼹和鸭嘴兽是亲戚，都会下蛋！" } },
  { pinyin: "m", word: "蜜袋鼯", img: "assets/animals/oceania/sugar-glider.jpg", emoji: "🐿️", py: "mì dài wú", desc: "蜜袋鼯会滑翔，喜欢甜食。",
    wiki: { 分类: "袋鼯科", 栖息地: "澳洲森林", 食物: "花蜜、果实", 体型: "30 厘米", 趣味: "蜜袋鼯能滑翔 50 米，是空中小精灵！" } },
];

// 主题元数据
const THEMES = {
  ocean:    { title: "海洋动物", tip: "海豚、海龟、鲸鱼…一起来海底世界！", data: [...SHENGMU, ...YUNMU, ...ZHENGTI] },
  polar:    { title: "南极北极", tip: "企鹅、北极熊、海豹…冰雪世界！", data: POLAR_ANIMALS },
  africa:   { title: "非洲动物", tip: "狮子、大象、长颈鹿…大草原！", data: AFRICA_ANIMALS },
  china:    { title: "中国动物", tip: "熊猫、金丝猴、东北虎…国宝！", data: CHINA_ANIMALS },
  oceania:  { title: "澳洲动物", tip: "袋鼠、考拉、鸭嘴兽…神奇的澳洲！", data: OCEANIA_ANIMALS },
};

/* ============================================================
   主题 BGM 系统（Web Audio API 实时合成环境音）
   - 5 个主题各有循环环境音
   - 进入主题列表页自动播放，离开停止
   ============================================================ */
let bgmCtx = null;
let bgmNodes = [];     // 当前 BGM 的所有活跃节点
let bgmRunning = false;
let currentTheme = null;

function getBgmCtx() {
  if (!bgmCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) bgmCtx = new AC();
  }
  if (bgmCtx && bgmCtx.state === "suspended") bgmCtx.resume();
  return bgmCtx;
}

function stopBgm() {
  bgmNodes.forEach(n => {
    try { n.stop?.(); } catch {}
    try { n.disconnect?.(); } catch {}
  });
  bgmNodes = [];
  bgmRunning = false;
  currentTheme = null;
  const btn = document.getElementById("bgmBtn");
  if (btn) {
    btn.textContent = "🎵 播放主题音乐";
    btn.classList.remove("playing");
  }
}

/* 通用：创建白噪声节点（用于海浪、风声） */
function makeNoiseBuffer(ctx, duration = 2) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

/* —— 海洋 BGM：柔和海浪 + 海豚音 ——
 * 优化：多层低通滤波 + 低音量，避免纯噪音感
 */
function startOceanBgm() {
  const ctx = getBgmCtx();
  if (!ctx) return;
  stopBgm();
  currentTheme = "ocean";

  // 粉红噪声（比白噪声更柔和）→ 双层低通滤波 → 慢速音量调制（海浪起伏）
  const noise = ctx.createBufferSource();
  const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    // 粉红噪声滤波
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  noise.buffer = buf;
  noise.loop = true;
  // 第一层低通：截止更低，去除高频刺耳
  const filter1 = ctx.createBiquadFilter();
  filter1.type = "lowpass";
  filter1.frequency.value = 350;
  filter1.Q.value = 0.5;
  // 第二层低通：进一步柔化
  const filter2 = ctx.createBiquadFilter();
  filter2.type = "lowpass";
  filter2.frequency.value = 600;
  const gain = ctx.createGain();
  gain.gain.value = 0.06;  // 降音量
  // LFO 调制音量，模拟海浪起伏
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.12;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.04;
  lfo.connect(lfoGain).connect(gain.gain);
  noise.connect(filter1).connect(filter2).connect(gain).connect(ctx.destination);
  noise.start(); lfo.start();
  bgmNodes.push(noise, filter1, filter2, gain, lfo, lfoGain);

  // 柔和的背景音：低频正弦波（模拟海深处的回响）
  const bg = ctx.createOscillator();
  const bgGain = ctx.createGain();
  bg.type = "sine";
  bg.frequency.value = 80;
  bgGain.gain.value = 0.02;
  bg.connect(bgGain).connect(ctx.destination);
  bg.start();
  bgmNodes.push(bg, bgGain);

  // 偶尔的海豚音
  const scheduleDolphin = () => {
    if (!bgmRunning || currentTheme !== "ocean") return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    const startFreq = 800 + Math.random() * 400;
    osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.8, ctx.currentTime + 0.3);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 0.9, ctx.currentTime + 0.6);
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
    osc.connect(g).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.7);
    setTimeout(scheduleDolphin, 4000 + Math.random() * 6000);
  };
  setTimeout(scheduleDolphin, 2500);
}

/* —— 极地 BGM：柔和风雪 ——
 * 优化：粉红噪声 + 更低截止频率 + 更低音量，避免刺耳
 */
function startPolarBgm() {
  const ctx = getBgmCtx();
  if (!ctx) return;
  stopBgm();
  currentTheme = "polar";

  // 粉红噪声 → 低通滤波 → 慢速频率漂移（风声）
  const noise = ctx.createBufferSource();
  const buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  noise.buffer = buf;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";  // 改为低通，比 bandpass 更柔和
  filter.frequency.value = 500;
  filter.Q.value = 0.3;
  const gain = ctx.createGain();
  gain.gain.value = 0.04;  // 降音量
  // 风的呼啸感：频率缓慢漂移
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 200;
  lfo.connect(lfoGain).connect(filter.frequency);
  // 音量也有缓慢起伏
  const volLfo = ctx.createOscillator();
  volLfo.frequency.value = 0.05;
  const volLfoGain = ctx.createGain();
  volLfoGain.gain.value = 0.02;
  volLfo.connect(volLfoGain).connect(gain.gain);
  noise.connect(filter).connect(gain).connect(ctx.destination);
  noise.start(); lfo.start(); volLfo.start();
  bgmNodes.push(noise, filter, gain, lfo, lfoGain, volLfo, volLfoGain);

  // 柔和的背景音：低频正弦波（模拟冰原的空旷感）
  const bg = ctx.createOscillator();
  const bgGain = ctx.createGain();
  bg.type = "sine";
  bg.frequency.value = 65;
  bgGain.gain.value = 0.025;
  bg.connect(bgGain).connect(ctx.destination);
  bg.start();
  bgmNodes.push(bg, bgGain);

  // 偶尔的冰裂声（更轻柔）
  const scheduleCrack = () => {
    if (!bgmRunning || currentTheme !== "polar") return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(150 + Math.random() * 80, ctx.currentTime);
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.connect(g).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
    setTimeout(scheduleCrack, 5000 + Math.random() * 7000);
  };
  setTimeout(scheduleCrack, 3500);
}

/* —— 非洲 BGM：低音鼓节奏 —— */
function startAfricaBgm() {
  const ctx = getBgmCtx();
  if (!ctx) return;
  stopBgm();
  currentTheme = "africa";

  // 节拍：120 BPM，每拍 0.5 秒
  const playDrum = (time, freq = 100, vol = 0.3) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, time + 0.1);
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
    osc.connect(g).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.2);
  };
  // 高音鼓
  const playHighDrum = (time) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, time);
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(0.15, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
    osc.connect(g).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.15);
  };

  let beat = 0;
  const loop = () => {
    if (!bgmRunning || currentTheme !== "africa") return;
    const t = ctx.currentTime + 0.05;
    // 经典非洲节奏：低-低-高-低-高
    playDrum(t, 100, 0.3);           // 1
    playDrum(t + 0.25, 100, 0.2);    // 1.5
    playHighDrum(t + 0.5);            // 2
    playDrum(t + 0.75, 120, 0.25);   // 2.5
    playHighDrum(t + 1.0);            // 3
    playDrum(t + 1.25, 100, 0.3);    // 3.5
    playDrum(t + 1.5, 100, 0.2);      // 4
    playHighDrum(t + 1.75);           // 4.5
    setTimeout(loop, 2000);
  };
  loop();
}

/* —— 中国 BGM：五声音阶古琴音 —— */
function startChinaBgm() {
  const ctx = getBgmCtx();
  if (!ctx) return;
  stopBgm();
  currentTheme = "china";

  // 五声音阶：宫商角徵羽
  const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33];
  const playNote = (freq, time, dur = 1.2) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(0.12, time + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + dur);
  };

  let i = 0;
  const loop = () => {
    if (!bgmRunning || currentTheme !== "china") return;
    const t = ctx.currentTime + 0.05;
    // 随机播放五声音阶的几个音
    const notes = 2 + Math.floor(Math.random() * 3);
    for (let k = 0; k < notes; k++) {
      playNote(scale[Math.floor(Math.random() * scale.length)], t + k * 0.6, 1.5);
    }
    setTimeout(loop, 1800 + notes * 600);
  };
  loop();
}

/* —— 澳洲 BGM：迪吉里杜管低音 + 鸟叫 —— */
function startOceaniaBgm() {
  const ctx = getBgmCtx();
  if (!ctx) return;
  stopBgm();
  currentTheme = "oceania";

  // 迪吉里杜管：低频持续音 + 轻微调制
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.value = 70;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 400;
  g.gain.value = 0.04;
  // 缓慢频率漂移
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.3;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 5;
  lfo.connect(lfoGain).connect(osc.frequency);
  osc.connect(filter).connect(g).connect(ctx.destination);
  osc.start(); lfo.start();
  bgmNodes.push(osc, g, filter, lfo, lfoGain);

  // 偶尔的笑翠鸟笑声
  const scheduleKookaburra = () => {
    if (!bgmRunning || currentTheme !== "oceania") return;
    for (let k = 0; k < 4; k++) {
      setTimeout(() => {
        if (!bgmRunning) return;
        const o = ctx.createOscillator();
        const gg = ctx.createGain();
        o.type = "square";
        o.frequency.setValueAtTime(600 + Math.random() * 300, ctx.currentTime);
        o.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
        gg.gain.setValueAtTime(0, ctx.currentTime);
        gg.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.02);
        gg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        o.connect(gg).connect(ctx.destination);
        o.start();
        o.stop(ctx.currentTime + 0.15);
      }, k * 200);
    }
    setTimeout(scheduleKookaburra, 5000 + Math.random() * 5000);
  };
  setTimeout(scheduleKookaburra, 2500);
}

const THEME_BGM = {
  ocean: startOceanBgm,
  polar: startPolarBgm,
  africa: startAfricaBgm,
  china: startChinaBgm,
  oceania: startOceaniaBgm,
};

function startThemeBgm(themeKey) {
  const fn = THEME_BGM[themeKey];
  if (!fn) return;
  bgmRunning = true;
  fn();
  const btn = document.getElementById("bgmBtn");
  if (btn) {
    btn.textContent = "⏸ 停止主题音乐";
    btn.classList.add("playing");
  }
}

function toggleBgm() {
  if (bgmRunning) {
    stopBgm();
  } else if (currentTheme) {
    startThemeBgm(currentTheme);
  }
}

/* ============================================================
   语音播放（修复版）
   - 优先选中文女声（更儿童友好）
   - "读词"读汉字而非拼音
   - 拼音朗读用"呼读音"+短促节奏
   ============================================================ */
const synth = window.speechSynthesis;
let zhVoice = null;
let voicesReady = false;

function pickVoice() {
  if (!synth) return;
  const voices = synth.getVoices();
  if (!voices.length) return;
  voicesReady = true;

  // 中文 voice 优先级（高→低）
  const score = v => {
    const lang = (v.lang || "").toLowerCase();
    const name = (v.name || "").toLowerCase();
    let s = 0;
    if (lang === "zh-cn" || lang === "zh_CN".toLowerCase()) s += 100;
    else if (lang.startsWith("zh")) s += 80;
    else if (lang.includes("cmn")) s += 70;
    if (/yaoyao|tingting|huihui|xiaoxiao|mei|female|女|yun/.test(name)) s += 30; // 偏女声
    if (/google/.test(name)) s += 20;
    if (/male|男|david|george/.test(name)) s -= 20;
    if (lang && !/zh|cmn/.test(lang)) s -= 50;
    return s;
  };

  let best = null;
  let bestScore = -Infinity;
  voices.forEach(v => {
    const s = score(v);
    if (s > bestScore) { best = v; bestScore = s; }
  });
  zhVoice = bestScore > 0 ? best : null;
}

if (synth) {
  pickVoice();
  synth.onvoiceschanged = pickVoice;
  // 某些浏览器需要异步等待
  setTimeout(pickVoice, 300);
  setTimeout(pickVoice, 1000);
}

function speak(text, rate = 0.85) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  if (zhVoice) u.voice = zhVoice;
  u.rate = rate;
  u.pitch = 1.25; // 提高音调让童声感更强
  u.volume = 1;
  synth.speak(u);
}

// 拼音到中文读音的映射（避免被 TTS 当英文读）
const PINYIN_READ = {
  a: "啊", o: "喔", e: "鹅", i: "衣", u: "乌", "ü": "淤",
  ai: "哎", ei: "欸", ui: "威", ao: "熬", ou: "欧", iu: "优",
  ie: "耶", üe: "约", er: "耳", an: "安", en: "恩", in: "音",
  un: "温", ün: "晕", ang: "昂", eng: "哼", ing: "英", ong: "东",
  b: "波", p: "坡", m: "摸", f: "佛", d: "得", t: "特", n: "讷",
  l: "勒", g: "哥", k: "科", h: "喝", j: "鸡", q: "七", x: "西",
  zh: "知", ch: "吃", sh: "诗", r: "日", z: "资", c: "次", s: "丝",
  y: "衣", w: "乌",
  zhi: "知", chi: "吃", shi: "诗", ri: "日", zi: "资", ci: "次",
  si: "丝", yi: "衣", wu: "乌", yu: "鱼", ye: "耶", yue: "约",
  yuan: "冤", yin: "音", yun: "晕", ying: "鹰",
};

// 朗读单个拼音（带重复，便于小孩学）
function speakPinyin(pinyin) {
  const txt = PINYIN_READ[pinyin] || pinyin;
  if (!synth) return;
  synth.cancel();
  // 读两遍，第二遍放慢，强化记忆
  const u1 = new SpeechSynthesisUtterance(txt);
  u1.lang = "zh-CN";
  if (zhVoice) u1.voice = zhVoice;
  u1.rate = 0.75;
  u1.pitch = 1.3;
  const u2 = new SpeechSynthesisUtterance(txt);
  u2.lang = "zh-CN";
  if (zhVoice) u2.voice = zhVoice;
  u2.rate = 0.6;
  u2.pitch = 1.3;
  synth.speak(u1);
  synth.speak(u2);
}

// 朗读汉字词（修复：之前读的是拼音 "bào yú"，TTS会读错）
function speakWord(word) {
  speak(word, 0.8);
}

// 朗读例词 chip —— 只读汉字部分（去除拼音）
function speakExample(text) {
  // text 形如 "贝壳 bèi"，只保留汉字
  const han = text.replace(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜǖ́ǘ́ǚ́ǜ́\s]+/g, "").trim();
  speak(han || text, 0.85);
}

/* ============================================================
   甜甜唱歌系统 — Web Audio API 合成世界名曲
   ============================================================ */
let audioCtx = null;
function getAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// 音名 → 频率（4-5八度）
const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
  G3: 196.00, A3: 220.00, B3: 246.94, F3: 174.61, E3: 164.81, D3: 146.83, C3: 130.81,
  Rest: 0,
};

// 世界名曲库（每个音符 [音名, 节拍]）
const SONGS = [
  {
    title: "小星星",
    emoji: "⭐",
    desc: "英国传统儿歌",
    notes: [
      ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
      ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2],
      ["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2],
      ["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2],
      ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
      ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2],
    ],
  },
  {
    title: "欢乐颂",
    emoji: "🎼",
    desc: "贝多芬 第九交响曲",
    notes: [
      ["E4",1],["E4",1],["F4",1],["G4",1],["G4",1],["F4",1],["E4",1],["D4",1],
      ["C4",1],["C4",1],["D4",1],["E4",1],["E4",1.5],["D4",0.5],["D4",2],
      ["E4",1],["E4",1],["F4",1],["G4",1],["G4",1],["F4",1],["E4",1],["D4",1],
      ["C4",1],["C4",1],["D4",1],["E4",1],["D4",1.5],["C4",0.5],["C4",2],
    ],
  },
  {
    title: "铃儿响叮当",
    emoji: "🔔",
    desc: "美国圣诞歌",
    notes: [
      ["E4",1],["E4",1],["E4",2],["E4",1],["E4",1],["E4",2],
      ["E4",1],["G4",1],["C4",1.5],["D4",0.5],["E4",4],
      ["F4",1],["F4",1],["F4",1],["F4",1],["F4",1],["E4",1],["E4",1],["E4",0.5],["E4",0.5],
      ["E4",1],["D4",1],["D4",1],["E4",1],["D4",2],["G4",2],
    ],
  },
  {
    title: "玛丽有只小羊羔",
    emoji: "🐑",
    desc: "美国传统儿歌",
    notes: [
      ["E4",1],["D4",1],["C4",1],["D4",1],["E4",1],["E4",1],["E4",2],
      ["D4",1],["D4",1],["D4",2],["E4",1],["G4",1],["G4",2],
      ["E4",1],["D4",1],["C4",1],["D4",1],["E4",1],["E4",1],["E4",1],["E4",1],
      ["D4",1],["D4",1],["E4",1],["D4",1],["C4",4],
    ],
  },
  {
    title: "伦敦桥",
    emoji: "🌉",
    desc: "英国传统儿歌",
    notes: [
      ["G4",1],["A4",1],["G4",1],["F4",1],["E4",1],["F4",1],["G4",2],
      ["D4",1],["E4",1],["F4",2],["E4",1],["F4",1],["G4",2],
      ["G4",1],["A4",1],["G4",1],["F4",1],["E4",1],["F4",1],["G4",2],
      ["D4",2],["G4",1],["E4",1],["C4",2],
    ],
  },
  {
    title: "生日快乐",
    emoji: "🎂",
    desc: "美国经典歌曲",
    notes: [
      ["C4",0.75],["C4",0.25],["D4",1],["C4",1],["F4",1],["E4",2],
      ["C4",0.75],["C4",0.25],["D4",1],["C4",1],["G4",1],["F4",2],
      ["C4",0.75],["C4",0.25],["C5",1],["A4",1],["F4",1],["E4",1],["D4",2],
      ["A4",0.75],["A4",0.25],["G4",1],["F4",1],["G4",1],["C4",2],
    ],
  },
  {
    title: "两只老虎",
    emoji: "🐯",
    desc: "法国传统儿歌",
    notes: [
      ["C4",1],["D4",1],["E4",1],["C4",1],["C4",1],["D4",1],["E4",1],["C4",1],
      ["E4",1],["F4",1],["G4",2],["E4",1],["F4",1],["G4",2],
      ["G4",0.5],["F4",0.5],["E4",1],["C4",1],["G4",0.5],["F4",0.5],["E4",1],["C4",1],
      ["C4",1],["G3",1],["C4",2],["C4",1],["G3",1],["C4",2],
    ],
  },
];

let singingNow = false;
let singingStop = false;

function playNote(freq, startTime, duration) {
  const ctx = getAudio();
  if (!ctx || !freq) return startTime + duration;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  // ADSR 包络让音色更柔和
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(0.3, startTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.2, startTime + duration * 0.5);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.95);
  osc.connect(gain).connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
  return startTime + duration;
}

async function playSong(song, opts = {}) {
  if (singingNow) return;
  singingNow = true;
  singingStop = false;
  const ctx = getAudio();
  if (!ctx) { singingNow = false; return; }
  let t = ctx.currentTime + 0.05;
  const tempo = opts.tempo || 0.42;

  // 唱歌时让甜甜嘴巴动
  const leleMouth = document.querySelector(opts.mouthSelector || ".game-lele");
  if (leleMouth) leleMouth.classList.add("singing");

  for (const [note, beat] of song.notes) {
    if (singingStop) break;
    const freq = NOTE_FREQ[note] || 0;
    const dur = beat * tempo;
    t = playNote(freq, t, dur);
  }
  // 等待结束
  await new Promise(r => setTimeout(r, (t - ctx.currentTime) * 1000 + 100));
  if (leleMouth) leleMouth.classList.remove("singing");
  singingNow = false;
}

function stopSong() {
  singingStop = true;
  if (audioCtx) audioCtx.suspend?.();
}

/* ============================================================
   成就系统（localStorage 持久化）
   ============================================================ */
const ACHIEVEMENTS = [
  { id: "first_correct", icon: "🌱", title: "初露锋芒", desc: "第一次答对题目", check: s => s.totalCorrect >= 1 },
  { id: "ten_correct", icon: "⭐", title: "小试牛刀", desc: "累计答对 10 题", check: s => s.totalCorrect >= 10 },
  { id: "fifty_correct", icon: "🏆", title: "拼音小能手", desc: "累计答对 50 题", check: s => s.totalCorrect >= 50 },
  { id: "hundred_correct", icon: "👑", title: "拼音大师", desc: "累计答对 100 题", check: s => s.totalCorrect >= 100 },
  { id: "perfect_5", icon: "💎", title: "完美连击", desc: "连续 5 题全对", check: s => s.maxStreak >= 5 },
  { id: "perfect_10", icon: "🔥", title: "全连胜", desc: "连续 10 题全对", check: s => s.maxStreak >= 10 },
  { id: "play_5_rounds", icon: "🎮", title: "乐此不疲", desc: "玩了 5 关游戏", check: s => s.gameRoundsPlayed >= 5 },
  { id: "play_20_rounds", icon: "🎯", title: "闯关达人", desc: "玩了 20 关游戏", check: s => s.gameRoundsPlayed >= 20 },
  { id: "song_1", icon: "🎵", title: "甜甜歌友", desc: "听甜甜唱第 1 首歌", check: s => s.songsHeard >= 1 },
  { id: "song_3", icon: "🎶", title: "小小音乐家", desc: "听甜甜唱 3 首歌", check: s => s.songsHeard >= 3 },
  { id: "song_all", icon: "🎤", title: "金曲全收藏", desc: `听甜甜唱完所有 ${SONGS.length} 首歌`, check: s => s.songsHeard >= SONGS.length },
  { id: "explore_shengmu", icon: "🦈", title: "声母探险家", desc: "看完所有声母", check: s => s.explored.shengmu >= SHENGMU.length },
  { id: "explore_yunmu", icon: "🐡", title: "韵母航海家", desc: "看完所有韵母", check: s => s.explored.yunmu >= YUNMU.length },
  { id: "explore_zhengti", icon: "🐢", title: "整体认读大师", desc: "看完所有整体认读", check: s => s.explored.zhengti >= ZHENGTI.length },
  { id: "explore_polar", icon: "🐧", title: "极地探险家", desc: "看完南极北极动物", check: s => (s.explored["theme-polar"] || 0) >= POLAR_ANIMALS.length },
  { id: "explore_africa", icon: "🦁", title: "草原冒险王", desc: "看完非洲动物", check: s => (s.explored["theme-africa"] || 0) >= AFRICA_ANIMALS.length },
  { id: "explore_china", icon: "🐼", title: "国宝守护者", desc: "看完中国动物", check: s => (s.explored["theme-china"] || 0) >= CHINA_ANIMALS.length },
  { id: "explore_oceania", icon: "🦘", title: "澳洲发现者", desc: "看完澳洲动物", check: s => (s.explored["theme-oceania"] || 0) >= OCEANIA_ANIMALS.length },
  { id: "explore_all_themes", icon: "🌏", title: "环球旅行家", desc: "看完所有 5 个动物主题", check: s =>
      (s.explored["theme-ocean"] || 0) >= (SHENGMU.length + YUNMU.length + ZHENGTI.length) &&
      (s.explored["theme-polar"] || 0) >= POLAR_ANIMALS.length &&
      (s.explored["theme-africa"] || 0) >= AFRICA_ANIMALS.length &&
      (s.explored["theme-china"] || 0) >= CHINA_ANIMALS.length &&
      (s.explored["theme-oceania"] || 0) >= OCEANIA_ANIMALS.length },
  { id: "level_2", icon: "🧩", title: "多面手", desc: "通过 2 种不同关卡", check: s => Object.values(s.levelWins).filter(x => x > 0).length >= 2 },
  { id: "level_all", icon: "🌟", title: "全能冠军", desc: "通过所有 5 种关卡", check: s => Object.values(s.levelWins).filter(x => x > 0).length >= 5 },
];

const STORAGE_KEY = "ocean_pinyin_v2";
let stats = loadStats();
let unlockedSet = new Set(stats.unlocked || []);

function defaultStats() {
  return {
    totalCorrect: 0,
    maxStreak: 0,
    currentStreak: 0,
    gameRoundsPlayed: 0,
    songsHeard: 0,
    songsList: [],
    explored: { shengmu: 0, yunmu: 0, zhengti: 0 },
    levelWins: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    unlocked: [],
  };
}
function loadStats() {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return Object.assign(defaultStats(), s || {});
  } catch { return defaultStats(); }
}
function saveStats() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stats)); } catch {}
}

function checkAchievements() {
  const newlyUnlocked = [];
  ACHIEVEMENTS.forEach(a => {
    if (!unlockedSet.has(a.id) && a.check(stats)) {
      unlockedSet.add(a.id);
      stats.unlocked = Array.from(unlockedSet);
      newlyUnlocked.push(a);
    }
  });
  if (newlyUnlocked.length) {
    saveStats();
    newlyUnlocked.forEach((a, i) => {
      setTimeout(() => showAchievementToast(a), i * 1200);
    });
  }
}

function showAchievementToast(a) {
  let wrap = document.getElementById("toastWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "toastWrap";
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `
    <span class="toast-icon">${a.icon}</span>
    <div class="toast-text">
      <div class="toast-title">解锁成就！</div>
      <div class="toast-name">${a.title}</div>
      <div class="toast-desc">${a.desc}</div>
    </div>
  `;
  wrap.appendChild(t);
  setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 400);
  }, 3500);
}

function renderAchievementsPanel() {
  const panel = document.getElementById("achievementsGrid");
  if (!panel) return;
  const total = ACHIEVEMENTS.length;
  const got = unlockedSet.size;
  document.getElementById("achievementsCount").textContent = `${got} / ${total}`;
  panel.innerHTML = ACHIEVEMENTS.map(a => {
    const has = unlockedSet.has(a.id);
    return `<div class="ach-card ${has ? "unlocked" : "locked"}">
      <span class="ach-icon">${has ? a.icon : "🔒"}</span>
      <div class="ach-info">
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
      </div>
    </div>`;
  }).join("");
}

/* ---------- 视图切换 ---------- */
const views = {
  home: document.getElementById("homeView"),
  list: document.getElementById("listView"),
  detail: document.getElementById("detailView"),
  game: document.getElementById("gameView"),
  achievements: document.getElementById("achievementsView"),
};
const navBack = document.getElementById("navBack");
const topTitle = document.getElementById("topTitle");

const historyStack = [];

function showView(name, push = true) {
  Object.entries(views).forEach(([k, el]) => {
    el.hidden = (k !== name);
  });
  if (push && currentView) historyStack.push(currentView);
  currentView = name;
  navBack.classList.toggle("show", name !== "home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

let currentView = "home";
let currentCat = null;
let currentIndex = 0;

function goBack() {
  if (historyStack.length) {
    const prev = historyStack.pop();
    currentView = prev;
    Object.entries(views).forEach(([k, el]) => {
      el.hidden = (k !== prev);
    });
    navBack.classList.toggle("show", prev !== "home");
    topTitle.textContent = "🌊 海洋拼音乐园";
  } else {
    showView("home", false);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
navBack.addEventListener("click", goBack);

/* ---------- 动物图片渲染辅助 ----------
 * 如果 item 有 img 字段，用卡通画图片替代 emoji
 * 没有图片的项（如拼音主题）仍用 emoji
 */
function animalImgHtml(item, emojiClass, imgClass) {
  if (item.img) {
    return `<img class="${imgClass}" src="${item.img}" alt="${item.word}" loading="lazy" />`;
  }
  return `<span class="${emojiClass}">${item.emoji}</span>`;
}

/* ---------- 渲染列表页 ---------- */
function renderList(cat) {
  currentCat = cat;
  // 兼容拼音分类（CATEGORIES）和动物主题（THEMES）
  let meta = CATEGORIES[cat];
  let isTheme = false;
  let themeKey = null;
  if (!meta && cat.startsWith("theme-")) {
    themeKey = cat.slice(6);
    meta = THEMES[themeKey];
    isTheme = true;
  }
  if (!meta) return;
  topTitle.textContent = `${meta.title}`;
  document.getElementById("listTitle").textContent = meta.title;
  document.getElementById("listTip").textContent = meta.tip;

  // 主题页：显示 BGM 控件并启动
  const bgmBar = document.getElementById("bgmBar");
  if (bgmBar) {
    if (isTheme) {
      bgmBar.hidden = false;
      // 启动主题 BGM
      setTimeout(() => startThemeBgm(themeKey), 200);
    } else {
      bgmBar.hidden = true;
      stopBgm();
    }
  }

  const grid = document.getElementById("pinyinGrid");
  grid.innerHTML = "";
  meta.data.forEach((item, idx) => {
    const tile = document.createElement("button");
    tile.className = "pinyin-tile";
    tile.innerHTML = `
      <span class="tile-pinyin">${item.pinyin}</span>
      ${animalImgHtml(item, "tile-emoji", "tile-animal-img")}
      <span class="tile-word">${item.word}</span>
    `;
    tile.addEventListener("click", () => {
      speakPinyin(item.pinyin);
      renderDetail(cat, idx);
      showView("detail");
    });
    grid.appendChild(tile);
  });
}

/* ---------- 甜甜向导台词库 ---------- */
const LELE_GUIDE_LINES = [
  "跟我读，你也会！✨",
  "嘴巴张开，大声念～",
  "这个拼音超简单！",
  "我已经学会啦，你呢？🐟",
  "读三遍，记得更快哦！",
  "小朋友真棒，一起加油！",
  "海洋里也有这个拼音哦～",
  "听我再读一遍？",
];

function setLeleGuideBubble(text) {
  const el = document.getElementById("leleGuideBubble");
  if (!el) return;
  el.textContent = text;
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "bubblePop .4s ease both";
}

/* ---------- 渲染详情页 ---------- */
function renderDetail(cat, idx) {
  currentCat = cat;
  currentIndex = idx;
  let meta = CATEGORIES[cat];
  if (!meta && cat.startsWith("theme-")) {
    const key = cat.slice(6);
    meta = THEMES[key];
  }
  if (!meta) return;
  const item = meta.data[idx];
  topTitle.textContent = `${item.pinyin} · ${item.word}`;

  const examples = (EXTRA_EXAMPLES[cat] && EXTRA_EXAMPLES[cat][item.pinyin]) || [];
  const exHtml = examples.map(e =>
    `<span class="ex-chip" data-text="${e}">${e}</span>`
  ).join("");

  // 动物小百科（如果该动物有 wiki 字段）
  let wikiHtml = "";
  if (item.wiki) {
    wikiHtml = `
      <div class="dc-wiki">
        <div class="wiki-title">📚 动物小百科</div>
        <div class="wiki-grid">
          <div class="wiki-item"><span class="wiki-label">🏷️ 分类</span><span class="wiki-value">${item.wiki.分类}</span></div>
          <div class="wiki-item"><span class="wiki-label">📍 栖息地</span><span class="wiki-value">${item.wiki.栖息地}</span></div>
          <div class="wiki-item"><span class="wiki-label">🍴 食物</span><span class="wiki-value">${item.wiki.食物}</span></div>
          <div class="wiki-item"><span class="wiki-label">📏 体型</span><span class="wiki-value">${item.wiki.体型}</span></div>
        </div>
        <div class="wiki-fun">💡 ${item.wiki.趣味}</div>
      </div>
    `;
  }

  document.getElementById("detailCard").innerHTML = `
    <span class="dc-badge">${meta.title} · 第 ${idx + 1} / ${meta.data.length} 个</span>
    <div class="dc-pinyin">${item.pinyin}</div>
    <div class="dc-emoji-wrap">${animalImgHtml(item, "dc-emoji", "dc-animal-img")}</div>
    <div class="dc-word">${item.word} <span class="py">(${item.py})</span></div>
    <p class="dc-desc">${item.desc}</p>
    <div class="dc-actions">
      <button class="btn btn-prev" data-act="prev">⬅ 上一个</button>
      <button class="btn btn-play" data-act="play">🔊 读拼音</button>
      <button class="btn btn-word" data-act="word">📖 读词</button>
      <button class="btn btn-next" data-act="next">下一个 ➡</button>
    </div>
    <div class="dc-examples">${exHtml}</div>
    ${wikiHtml}
  `;

  // 切换时随机换一句甜甜台词
  setLeleGuideBubble(LELE_GUIDE_LINES[Math.floor(Math.random() * LELE_GUIDE_LINES.length)]);

  // 绑定按钮
  document.querySelectorAll("#detailCard .btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.act;
      if (act === "play") {
        speakPinyin(item.pinyin);
        setLeleGuideBubble("听清楚了吗？我们再读一次～");
      }
      if (act === "word") {
        speakWord(item.word); // 修复：读汉字而非拼音
        setLeleGuideBubble(`「${item.word}」你记住了吗？`);
      }
      if (act === "next") {
        const next = (idx + 1) % meta.data.length;
        // 记录探索进度
        stats.explored[cat] = Math.max(stats.explored[cat] || 0, next + 1);
        saveStats();
        checkAchievements();
        renderDetail(cat, next);
      }
      if (act === "prev") {
        const prev = (idx - 1 + meta.data.length) % meta.data.length;
        stats.explored[cat] = Math.max(stats.explored[cat] || 0, prev + 1);
        saveStats();
        checkAchievements();
        renderDetail(cat, prev);
      }
    });
  });
  document.querySelectorAll("#detailCard .ex-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      speakExample(chip.dataset.text); // 修复：只读汉字
      setLeleGuideBubble("多读多练，就会越来越棒！🌟");
    });
  });

  // 记录探索进度
  stats.explored[cat] = Math.max(stats.explored[cat] || 0, idx + 1);
  saveStats();
  checkAchievements();

  // 进入详情时先读一次
  setTimeout(() => speakPinyin(item.pinyin), 150);
}

/* ---------- 游戏页甜甜气泡 ---------- */
const LELE_GAME_PROMPTS = [
  "选一个拼音吧，加油！🌟",
  "仔细听，答案就在里面哦～",
  "我相信你一定可以的！💪",
  "大胆选，没关系哒～",
  "选对了有星星奖励哦！",
];
const LELE_CELEBRATIONS = [
  "哇！答对啦，太厉害啦！🎉",
  "甜甜和你击个掌！🙌",
  "小天才！又是你答对～",
  "奖励一颗大星星！⭐",
  "你怎么这么聪明呀～",
];
const LELE_ENCOURAGEMENTS = [
  "没关系，再试一次就对啦～",
  "下次我们一定可以的！",
  "甜甜陪你再听一遍～",
  "答错也很厉害，你很勇敢！",
];

function setGameLeleBubble(text, kind) {
  const el = document.getElementById("gameLeleBubble");
  if (!el) return;
  el.textContent = text;
  el.classList.remove("correct", "wrong");
  if (kind) el.classList.add(kind);
  el.style.animation = "none";
  void el.offsetWidth;
  el.style.animation = "bubblePop .35s ease both" + (kind === "correct" ? ", sparkle 1s ease infinite" : "");
}

function celebrateLele() {
  const el = document.querySelector(".game-lele");
  if (!el) return;
  el.classList.remove("celebrate");
  void el.offsetWidth;
  el.classList.add("celebrate");
  setTimeout(() => el.classList.remove("celebrate"), 1600);
}

/* ============================================================
   游戏系统 — 5 种关卡 + 唱歌奖励 + 成就统计
   ============================================================ */
const allItems = [...SHENGMU, ...YUNMU, ...ZHENGTI].map((it, i) => ({
  ...it,
  _cat: i < SHENGMU.length ? "shengmu" : i < SHENGMU.length + YUNMU.length ? "yunmu" : "zhengti",
}));

const LEVELS = [
  { id: 1, name: "听音选拼", emoji: "🎧", desc: "听声音，选对拼音", color: "#ff8a65" },
  { id: 2, name: "看图选拼", emoji: "👀", desc: "看动物，选拼音", color: "#4dd0e1" },
  { id: 3, name: "找同类", emoji: "🔍", desc: "找出相同声母的动物", color: "#81c784" },
  { id: 4, name: "押韵大冒险", emoji: "🎵", desc: "找出和目标押韵的拼音", color: "#ffb74d" },
  { id: 5, name: "拼读小能手", emoji: "🧩", desc: "看图，把声母韵母拼起来", color: "#ba68c8" },
];

let gameScore = 0;          // 当前关卡的星数
let gameRound = 0;          // 当前关卡第几题
let gameStreak = 0;          // 当前连击
let currentLevelId = null;
let gameCurrent = null;
let gameLocked = false;
let starsThisSession = 0;   // 本局累计星星（用于触发唱歌）

function showLevelSelect() {
  topTitle.textContent = "🎮 拼音闯关";
  document.getElementById("gameStage").hidden = true;
  document.getElementById("levelSelect").hidden = false;
  // 渲染关卡卡片
  const grid = document.getElementById("levelCards");
  grid.innerHTML = LEVELS.map(l => {
    const wins = stats.levelWins[l.id] || 0;
    return `<button class="level-card" data-level="${l.id}" style="--lv-color:${l.color}">
      <span class="lv-emoji">${l.emoji}</span>
      <span class="lv-name">${l.name}</span>
      <span class="lv-desc">${l.desc}</span>
      <span class="lv-wins">胜场 ${wins}</span>
    </button>`;
  }).join("");
  grid.querySelectorAll(".level-card").forEach(c => {
    c.addEventListener("click", () => startLevel(parseInt(c.dataset.level)));
  });
  // 渲染成就面板
  renderAchievementsPanel();
  showView("game");
}

function startLevel(levelId) {
  currentLevelId = levelId;
  gameScore = 0;
  gameRound = 0;
  gameStreak = 0;
  starsThisSession = 0;
  document.getElementById("levelSelect").hidden = true;
  document.getElementById("gameStage").hidden = false;
  document.getElementById("gameLevelTitle").textContent = `${LEVELS[levelId-1].emoji} ${LEVELS[levelId-1].name}`;
  nextRound();
}

function quitToLevelSelect() {
  stopSong();
  if (synth) synth.cancel();
  gameScore = 0;
  gameRound = 0;
  document.getElementById("gameStage").hidden = true;
  document.getElementById("levelSelect").hidden = false;
}

function nextRound() {
  gameLocked = false;
  gameRound += 1;
  document.getElementById("gameScore").textContent = gameScore;
  document.getElementById("gameRound").textContent = gameRound;
  document.getElementById("gameFeedback").textContent = "";
  setGameLeleBubble(LELE_GAME_PROMPTS[Math.floor(Math.random() * LELE_GAME_PROMPTS.length)]);

  // 不同关卡走不同出题逻辑
  if (currentLevelId === 1) makeListenRound();
  else if (currentLevelId === 2) makePictureRound();
  else if (currentLevelId === 3) makeSameShengmuRound();
  else if (currentLevelId === 4) makeRhymeRound();
  else if (currentLevelId === 5) makeSpellRound();
}

/* —— 关卡1：听音选拼音 ——
 * 题目：只播放拼音声音，不显示任何图片/文字（避免暴露答案）
 * 选项：4 个拼音，选听到的那个
 */
function makeListenRound() {
  const target = pick(allItems);
  gameCurrent = { correct: target, kind: "pinyin" };
  const opts = pick4(target, allItems, "pinyin");
  renderQuestion(`
    <div class="gq-prompt">🔊 仔细听，这是哪个拼音？</div>
    <div class="gq-emoji">👂</div>
    <button class="btn btn-play" id="replayBtn">🔊 再听一次</button>
  `);
  document.getElementById("replayBtn").addEventListener("click", () => {
    speakPinyin(target.pinyin);
    setGameLeleBubble("我们再听一次，仔细听哦～");
  });
  renderOptions(opts.map(o => ({ text: o.pinyin, value: o.pinyin })), target.pinyin);
  setTimeout(() => speakPinyin(target.pinyin), 250);
}

/* —— 关卡2：看图选拼音 ——
 * 题目：只显示动物图片，不显示汉字（汉字会直接暴露拼音）
 * 选项：4 个拼音，选图片动物的拼音
 */
function makePictureRound() {
  const target = pick(allItems);
  gameCurrent = { correct: target, kind: "pinyin" };
  const opts = pick4(target, allItems, "pinyin");
  const imgHtml = target.img
    ? `<img class="gq-animal-img" src="${target.img}" alt="动物图片" />`
    : `<div class="gq-emoji big">${target.emoji}</div>`;
  renderQuestion(`
    <div class="gq-prompt">👀 看图片，这个动物的拼音是？</div>
    ${imgHtml}
  `);
  renderOptions(opts.map(o => ({ text: o.pinyin, value: o.pinyin })), target.pinyin);
}

/* —— 关卡3：找同类（相同声母）——
 * 题目：显示一个声母，问"哪个动物的拼音以这个声母开头"
 * 选项：4 个动物名（汉字），选拼音以该声母开头的那个
 */
function makeSameShengmuRound() {
  const sm = pick(SHENGMU);
  // 找一个拼音以该声母开头的动物（正确选项）
  const pool = allItems.filter(it => it.py && it.py.split(" ")[0].startsWith(sm.pinyin));
  // 若拼音池不足，用声母数组本身（声母项的 word 就是海洋动物）
  const candidates = pool.length >= 2 ? pool : SHENGMU.filter(s => s.pinyin === sm.pinyin);
  const correct = pick(candidates.length ? candidates : allItems);
  // 干扰项：不以该声母开头的动物
  const wrongPool = allItems.filter(it => it !== correct && !(it.py && it.py.split(" ")[0].startsWith(sm.pinyin)));
  const wrongs = sample(wrongPool.length ? wrongPool : allItems.filter(it => it !== correct), 3);
  const opts = shuffle([correct, ...wrongs]);
  gameCurrent = { correct: correct.word, kind: "shengmu", sm };

  renderQuestion(`
    <div class="gq-prompt">🔍 哪个动物的拼音以「<b>${sm.pinyin}</b>」开头？</div>
    <div class="gq-emoji big">${sm.emoji}</div>
    <button class="btn btn-play" id="replayBtn">🔊 听声母</button>
  `);
  document.getElementById("replayBtn").addEventListener("click", () => speakPinyin(sm.pinyin));
  // 选项是动物名（汉字），值为 word
  renderOptions(opts.map(o => ({ text: o.word, value: o.word })), correct.word);
  setTimeout(() => speakPinyin(sm.pinyin), 250);
}

/* —— 关卡4：押韵大冒险 ——
 * 题目：显示一个韵母，问"哪个动物的拼音以这个韵母结尾"
 * 选项：4 个动物名（汉字），选拼音以该韵母结尾的
 */
function makeRhymeRound() {
  // 去声调函数
  const stripTone = s => s.replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, c => {
    const m = { ā:"a",á:"a",ǎ:"a",à:"a",ē:"e",é:"e",ě:"e",è:"e",ī:"i",í:"i",ǐ:"i",ì:"i",ō:"o",ó:"o",ǒ:"o",ò:"o",ū:"u",ú:"u",ǔ:"u",ù:"u",ǖ:"ü",ǘ:"ü",ǚ:"ü",ǜ:"ü" };
    return m[c] || c;
  });
  const ym = pick(YUNMU);
  const ymBase = stripTone(ym.pinyin);
  // 正确项：拼音以该韵母结尾
  const correctPool = allItems.filter(it => {
    if (!it.py) return false;
    return it.py.split(" ").some(p => stripTone(p).endsWith(ymBase));
  });
  const fallback = allItems.filter(it => it.py && it.py.includes(ym.pinyin));
  const correct = pick(correctPool.length ? correctPool : (fallback.length ? fallback : allItems));
  // 干扰项：不以该韵母结尾
  const wrongPool = allItems.filter(it => it !== correct && it.py && !it.py.split(" ").some(p => stripTone(p).endsWith(ymBase)));
  const wrongs = sample(wrongPool.length >= 3 ? wrongPool : allItems.filter(it => it !== correct), 3);
  const opts = shuffle([correct, ...wrongs]);
  gameCurrent = { correct: correct.word, kind: "rhyme", ym };

  renderQuestion(`
    <div class="gq-prompt">🎵 哪个动物和「<b>${ym.pinyin}</b>」押韵？</div>
    <div class="gq-emoji big">${ym.emoji}</div>
    <button class="btn btn-play" id="replayBtn">🔊 听韵母</button>
  `);
  document.getElementById("replayBtn").addEventListener("click", () => speakPinyin(ym.pinyin));
  renderOptions(opts.map(o => ({ text: o.word, value: o.word })), correct.word);
  setTimeout(() => speakPinyin(ym.pinyin), 250);
}

/* —— 关卡5：拼读小能手（声母+韵母=拼音）—— */
function makeSpellRound() {
  // 从声母韵母组合里出题
  const sm = pick(SHENGMU);
  const ym = pick(YUNMU);
  const correctSyllable = sm.pinyin + ym.pinyin;
  gameCurrent = { correct: correctSyllable, kind: "spell", sm, ym };
  // 干扰选项
  const otherSms = SHENGMU.filter(s => s.pinyin !== sm.pinyin);
  const wrongs = [
    pick(otherSms).pinyin + ym.pinyin,
    sm.pinyin + pick(YUNMU.filter(y => y.pinyin !== ym.pinyin)).pinyin,
    pick(otherSms).pinyin + pick(YUNMU.filter(y => y.pinyin !== ym.pinyin)).pinyin,
  ];
  const opts = shuffle([{ text: correctSyllable, value: correctSyllable }, ...wrongs.map(w => ({ text: w, value: w }))]);
  renderQuestion(`
    <div class="gq-prompt">🧩 把声母「${sm.pinyin}」和韵母「${ym.pinyin}」拼起来，是哪个？</div>
    <div class="gq-emoji">${sm.emoji}${ym.emoji}</div>
    <button class="btn btn-play" id="replayBtn">🔊 听提示</button>
  `);
  document.getElementById("replayBtn").addEventListener("click", () => {
    speakPinyin(sm.pinyin);
    setTimeout(() => speakPinyin(ym.pinyin), 800);
  });
  renderOptions(opts, correctSyllable);
  setTimeout(() => speakPinyin(sm.pinyin), 250);
}

/* —— 通用辅助：渲染题目、选项、判分 —— */
function renderQuestion(html) {
  document.getElementById("gameQuestion").innerHTML = html;
}

function renderOptions(opts, correctValue) {
  const wrap = document.getElementById("gameOptions");
  wrap.innerHTML = "";
  opts.forEach(o => {
    const b = document.createElement("button");
    b.className = "opt-btn";
    b.textContent = o.text;
    b.addEventListener("click", () => handleAnswer(o.value === correctValue, b, correctValue));
    wrap.appendChild(b);
  });
}

function handleAnswer(correct, btn, correctValue) {
  if (gameLocked) return;
  gameLocked = true;
  const fb = document.getElementById("gameFeedback");

  if (correct) {
    btn.classList.add("correct");
    gameScore += 1;
    starsThisSession += 1;
    gameStreak += 1;
    stats.totalCorrect += 1;
    stats.currentStreak = gameStreak;
    stats.maxStreak = Math.max(stats.maxStreak, gameStreak);
    // 记一次胜场到当前关卡
    if (currentLevelId) {
      stats.levelWins[currentLevelId] = (stats.levelWins[currentLevelId] || 0) + 1;
      stats.gameRoundsPlayed = (stats.gameRoundsPlayed || 0) + 1;
    }
    fb.innerHTML = `🎉 真棒！答对啦～`;
    celebrateLele();
    setGameLeleBubble(LELE_CELEBRATIONS[Math.floor(Math.random() * LELE_CELEBRATIONS.length)], "correct");
    // 答对 3 题触发甜甜唱歌
    if (starsThisSession >= 3 && starsThisSession % 3 === 0) {
      setTimeout(() => triggerLeleSing(), 800);
    } else {
      if (gameCurrent && gameCurrent.kind === "pinyin" && gameCurrent.correct) {
        speakPinyin(gameCurrent.correct.pinyin);
      }
    }
  } else {
    btn.classList.add("wrong");
    document.querySelectorAll("#gameOptions .opt-btn").forEach(b => {
      if (b.textContent === correctValue) b.classList.add("correct");
    });
    gameStreak = 0;
    stats.currentStreak = 0;
    fb.innerHTML = `🐠 没关系！正确答案是 <b>${correctValue}</b>`;
    setGameLeleBubble(LELE_ENCOURAGEMENTS[Math.floor(Math.random() * LELE_ENCOURAGEMENTS.length)], "wrong");
  }

  document.getElementById("gameScore").textContent = gameScore;
  saveStats();
  checkAchievements();

  if (!singingNow) {
    setTimeout(nextRound, 1600);
  }
}

/* —— 甜甜唱歌触发 —— */
async function triggerLeleSing() {
  // 选一首还没听过的歌（如果都听过，随机选）
  const unheard = SONGS.filter(s => !stats.songsList.includes(s.title));
  const song = unheard.length ? pick(unheard) : pick(SONGS);
  if (!stats.songsList.includes(song.title)) {
    stats.songsList.push(song.title);
    stats.songsHeard = stats.songsList.length;
    saveStats();
  }
  setGameLeleBubble(`🎵 甜甜给你唱一首「${song.title}」！`, "correct");
  document.getElementById("gameFeedback").innerHTML = `🎵 甜甜正在唱：<b>${song.title}</b> ${song.emoji}<br/><small>${song.desc}</small>`;
  // 唱歌期间禁用选项
  document.querySelectorAll("#gameOptions .opt-btn").forEach(b => b.disabled = true);
  await playSong(song, { mouthSelector: ".game-lele" });
  document.querySelectorAll("#gameOptions .opt-btn").forEach(b => b.disabled = false);
  checkAchievements();
  setGameLeleBubble("甜甜唱完啦！继续加油～🌟");
  setTimeout(nextRound, 800);
}

/* —— 通用工具 —— */
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function sample(arr, n) {
  const c = [...arr]; const r = [];
  for (let i = 0; i < n && c.length; i++) {
    r.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]);
  }
  return r;
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function pick4(target, arr, key) {
  const opts = [target];
  while (opts.length < 4) {
    const c = pick(arr);
    if (!opts.some(o => o[key] === c[key])) opts.push(c);
  }
  return shuffle(opts);
}

/* ---------- 首页交互 ---------- */
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const cat = card.dataset.cat;
    if (cat === "game") {
      showLevelSelect();
    } else if (cat === "achievements") {
      renderAchievementsPage();
      showView("achievements");
    } else {
      renderList(cat);
      showView("list");
    }
  });
});

/* ---------- 成就独立页 ---------- */
function renderAchievementsPage() {
  topTitle.textContent = "🏅 我的成就";
  const total = ACHIEVEMENTS.length;
  const got = unlockedSet.size;
  document.getElementById("achPageCount").textContent = got;
  document.getElementById("achPageTotal").textContent = total;
  document.getElementById("achPageGrid").innerHTML = ACHIEVEMENTS.map(a => {
    const has = unlockedSet.has(a.id);
    return `<div class="ach-card ${has ? "unlocked" : "locked"}">
      <span class="ach-icon">${has ? a.icon : "🔒"}</span>
      <div class="ach-info">
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
      </div>
    </div>`;
  }).join("");
}

/* ---------- 退出按钮 ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const q = document.getElementById("quitBtn");
  if (q) q.addEventListener("click", quitToLevelSelect);
});

/* ---------- 装饰：气泡 & 游动生物 ---------- */
function makeBubbles() {
  const wrap = document.getElementById("bubbles");
  const count = 18;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.className = "bubble";
    const size = 6 + Math.random() * 26;
    b.style.width = size + "px";
    b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = (6 + Math.random() * 10) + "s";
    b.style.animationDelay = (-Math.random() * 10) + "s";
    wrap.appendChild(b);
  }
}

function makeFloatingCreatures() {
  const wrap = document.getElementById("floatCreatures");
  const emojis = ["🐠", "🐟", "🐡", "🦀", "🐙", "🦑", "🦐", "🐬"];
  emojis.forEach((e, i) => {
    const c = document.createElement("div");
    c.className = "creature";
    c.textContent = e;
    c.style.top = (i % 2 === 0 ? 0 : 30) + "px";
    c.style.animationDuration = (10 + Math.random() * 12) + "s";
    c.style.animationDelay = (-Math.random() * 12) + "s";
    c.style.fontSize = (1.8 + Math.random() * 1.2) + "rem";
    wrap.appendChild(c);
  });
}

makeBubbles();
makeFloatingCreatures();
