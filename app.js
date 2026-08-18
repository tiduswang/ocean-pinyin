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
  { pinyin: "b", word: "鲍鱼", emoji: "🦪", py: "bào yú",
    desc: "鲍鱼紧紧贴在礁石上，遇到危险就吸得牢牢的。读 b 的时候，像把小嘴唇轻轻闭上再“啵”地打开。" },
  { pinyin: "p", word: "螃蟹", emoji: "🦀", py: "páng xiè",
    desc: "小螃蟹横着走路，举着两只大钳子。读 p 时，和 b 差不多，但要用力“噗”地吐一口气。" },
  { pinyin: "m", word: "鳗鱼", emoji: "🐟", py: "mán yú",
    desc: "鳗鱼像长蛇一样在水里扭来扭去。读 m 时，嘴巴闭着，鼻子哼出“嗯嗯”的声音。" },
  { pinyin: "f", word: "飞鱼", emoji: "🐠", py: "fēi yú",
    desc: "飞鱼张开像翅膀一样的鳍，能飞出海面滑翔。读 f 时，上牙咬下嘴唇，轻轻吹气“夫——”。" },
  { pinyin: "d", word: "海胆", emoji: "🦔", py: "hǎi dǎn",
    desc: "海胆圆滚滚的，身上全是刺。读 d 时，舌尖顶住上牙膛，再轻轻弹开“得”。" },
  { pinyin: "t", word: "海豚", emoji: "🐬", py: "hǎi tún",
    desc: "海豚最聪明啦，会跳出水面翻跟头。读 t 时，和 d 差不多，但要用力送出一口气“特”。" },
  { pinyin: "n", word: "海牛", emoji: "🐋", py: "hǎi niú",
    desc: "海牛慢吞吞地吃海草，被人叫“美人鱼”。读 n 时，舌尖顶住上牙膛，鼻子出气“呢”。" },
  { pinyin: "l", word: "海龙", emoji: "🐉", py: "hǎi lóng",
    desc: "海龙身上长着小叶子，藏在海藻里谁也找不到。读 l 时，舌尖顶住上牙膛，声音从两边出“勒”。" },
  { pinyin: "g", word: "海龟", emoji: "🐢", py: "hǎi guī",
    desc: "海龟背着大硬壳，能在海里游很远很远。读 g 时，舌根顶住软腭，再放开“哥”。" },
  { pinyin: "k", word: "贝壳", emoji: "🐚", py: "bèi ké",
    desc: "海边能捡到漂亮的贝壳。读 k 时，和 g 差不多，但要用力送气“科”。" },
  { pinyin: "h", word: "海葵", emoji: "🪸", py: "hǎi kuí",
    desc: "海葵像开在水下的花，小丑鱼最喜欢躲在里面。读 h 时，舌根靠近软腭，像哈气一样“喝”。" },
  { pinyin: "j", word: "鲸鱼", emoji: "🐳", py: "jīng yú",
    desc: "鲸鱼是海里最大的动物，会喷出高高的水柱。读 j 时，舌面贴住硬腭，轻轻放开“机”。" },
  { pinyin: "q", word: "旗鱼", emoji: "🐟", py: "qí yú",
    desc: "旗鱼背上竖着像旗子一样的鳍，游得飞快。读 q 时，和 j 差不多，但要用力送气“七”。" },
  { pinyin: "x", word: "海虾", emoji: "🦐", py: "hǎi xiā",
    desc: "小虾米一弹一弹地后退，眼睛圆溜溜。读 x 时，舌面靠近硬腭，留条缝出气“西”。" },
  { pinyin: "zh", word: "章鱼", emoji: "🐙", py: "zhāng yú",
    desc: "章鱼有八条腿，还会喷墨汁逃跑。读 zh 时，舌尖翘起顶住硬腭“知”。" },
  { pinyin: "ch", word: "赤魟", emoji: "🐟", py: "chì hóng",
    desc: "赤魟扁扁的，像在水里飞翔。读 ch 时，和 zh 差不多，但要送气“吃”。" },
  { pinyin: "sh", word: "鲨鱼", emoji: "🦈", py: "shā yú",
    desc: "鲨鱼牙齿尖尖的，是海里的大猎手。读 sh 时，舌尖翘起靠近硬腭“诗”。" },
  { pinyin: "r", word: "热带鱼", emoji: "🐡", py: "rè dài yú",
    desc: "热带鱼穿着花花绿绿的衣服，游来游去真好看。读 r 时，和 sh 差不多，但嗓子要出声“日”。" },
  { pinyin: "z", word: "紫螺", emoji: "🐌", py: "zǐ luó",
    desc: "紫螺的壳是紫色的，转着圈圈。读 z 时，舌尖平贴上门牙背后“资”。" },
  { pinyin: "c", word: "刺豚", emoji: "🐡", py: "cì tún",
    desc: "刺豚一生气就鼓成圆球，浑身是刺。读 c 时，和 z 差不多，但用力送气“次”。" },
  { pinyin: "s", word: "海笋", emoji: "🦪", py: "hǎi sǔn",
    desc: "海笋是一种会钻礁石的小贝类。读 s 时，舌尖靠近上门牙背后，出气“丝”。" },
  { pinyin: "y", word: "海燕", emoji: "🕊️", py: "hǎi yàn",
    desc: "海燕在海面上飞来飞去找小鱼。读 y 时，嘴角向两边咧开“衣”。" },
  { pinyin: "w", word: "乌贼", emoji: "🦑", py: "wū zéi",
    desc: "乌贼也叫墨鱼，会喷黑墨汁。读 w 时，嘴巴拢圆“乌”。" },
];

// 韵母（24个）
const YUNMU = [
  { pinyin: "a", word: "虾米", emoji: "🦐", py: "xiā mǐ",
    desc: "读 a 时，嘴巴大大张开，像去医院看嗓子“啊——”。" },
  { pinyin: "o", word: "鲍鱼", emoji: "🦪", py: "bào yú",
    desc: "读 o 时，嘴巴拢圆，像公鸡打鸣“喔——”。" },
  { pinyin: "e", word: "海蛇", emoji: "🐍", py: "hǎi shé",
    desc: "读 e 时，嘴角向两边咧，像大白鹅叫“鹅——”。" },
  { pinyin: "i", word: "鱼鳍", emoji: "🐟", py: "yú qí",
    desc: "读 i 时，嘴角咧开露牙齿，像穿新衣服“衣——”。" },
  { pinyin: "u", word: "海龟", emoji: "🐢", py: "hǎi guī",
    desc: "读 u 时，嘴巴拢圆往前突，像小火车“乌——”。" },
  { pinyin: "ü", word: "小鱼", emoji: "🐠", py: "xiǎo yú",
    desc: "读 ü 时，和 u 一样圆嘴巴，但牙齿要咬紧“淤——”。" },
  { pinyin: "ai", word: "大海", emoji: "🌊", py: "dà hǎi",
    desc: "读 ai 时，先 a 后 i 连起来，像喊人“哎——”。" },
  { pinyin: "ei", word: "飞鱼", emoji: "🐟", py: "fēi yú",
    desc: "读 ei 时，先 e 后 i 连起来，像使劲搬东西“欸——”。" },
  { pinyin: "ui", word: "海葵", emoji: "🪸", py: "hǎi kuí",
    desc: "读 ui 时，先 u 后 i 连起来，像吹口哨“喂——”。" },
  { pinyin: "ao", word: "鲍鱼", emoji: "🦪", py: "bào yú",
    desc: "读 ao 时，先 a 后 o 连起来，像比赛加油“熬——”。" },
  { pinyin: "ou", word: "海鸥", emoji: "🕊️", py: "hǎi ōu",
    desc: "读 ou 时，先 o 后 u 连起来，像海鸥叫“欧——”。" },
  { pinyin: "iu", word: "海鳅", emoji: "🐟", py: "hǎi qiū",
    desc: "读 iu 时，先 i 后 u 连起来，像小皮球“优——”。" },
  { pinyin: "ie", word: "螃蟹", emoji: "🦀", py: "páng xiè",
    desc: "读 ie 时，先 i 后 e 连起来，像小树叶“耶——”。" },
  { pinyin: "üe", word: "海月", emoji: "🌙", py: "hǎi yuè",
    desc: "读 üe 时，先 ü 后 e 连起来，像看月亮“约——”。" },
  { pinyin: "er", word: "鱼耳", emoji: "👂", py: "yú ěr",
    desc: "读 er 时，舌头往中间卷，像数数“二——”。" },
  { pinyin: "an", word: "海胆", emoji: "🦔", py: "hǎi dǎn",
    desc: "读 an 时，先 a 后 n，舌尖慢慢顶上牙膛“安——”。" },
  { pinyin: "en", word: "海参", emoji: "🥒", py: "hǎi shēn",
    desc: "读 en 时，先 e 后 n，鼻子出气“恩——”。" },
  { pinyin: "in", word: "金鱼", emoji: "🐠", py: "jīn yú",
    desc: "读 in 时，先 i 后 n，像小铃铛“音——”。" },
  { pinyin: "un", word: "海豚", emoji: "🐬", py: "hǎi tún",
    desc: "读 un 时，先 u 后 n，像小车轮“温——”。" },
  { pinyin: "ün", word: "海云", emoji: "☁️", py: "hǎi yún",
    desc: "读 ün 时，先 ü 后 n，像天上云“晕——”。" },
  { pinyin: "ang", word: "海鲂", emoji: "🐟", py: "hǎi fáng",
    desc: "读 ang 时，嘴巴张大，声音从鼻子出“昂——”。" },
  { pinyin: "eng", word: "海风", emoji: "🌬️", py: "hǎi fēng",
    desc: "读 eng 时，先 e 后 ng，像大风“哼——”。" },
  { pinyin: "ing", word: "海星", emoji: "⭐", py: "hǎi xīng",
    desc: "读 ing 时，先 i 后 ng，像小铃铛“叮铃——”。" },
  { pinyin: "ong", word: "海龙", emoji: "🐉", py: "hǎi lóng",
    desc: "读 ong 时，先 o 后 ng，像敲钟“咚——”。" },
];

// 整体认读音节（16个）
const ZHENGTI = [
  { pinyin: "zhi", word: "海蛭", emoji: "🪱", py: "hǎi zhì",
    desc: "整体认读音节，直接读“知”。不用拼，一口读出来。" },
  { pinyin: "chi", word: "赤魟", emoji: "🐟", py: "chì hóng",
    desc: "整体认读音节，直接读“吃”。不用拼，一口读出来。" },
  { pinyin: "shi", word: "海狮", emoji: "🦭", py: "hǎi shī",
    desc: "整体认读音节，直接读“诗”。海狮会顶球表演哦。" },
  { pinyin: "ri", word: "海日", emoji: "🌅", py: "hǎi rì",
    desc: "整体认读音节，直接读“日”。海上升起的太阳真暖和。" },
  { pinyin: "zi", word: "紫螺", emoji: "🐌", py: "zǐ luó",
    desc: "整体认读音节，直接读“资”。不用拼，一口读出来。" },
  { pinyin: "ci", word: "刺豚", emoji: "🐡", py: "cì tún",
    desc: "整体认读音节，直接读“次”。不用拼，一口读出来。" },
  { pinyin: "si", word: "海蛳", emoji: "🐌", py: "hǎi sī",
    desc: "整体认读音节，直接读“丝”。海蛳是种小海螺。" },
  { pinyin: "yi", word: "贻贝", emoji: "🦪", py: "yí bèi",
    desc: "整体认读音节，直接读“衣”。贻贝爱抱团住在一起。" },
  { pinyin: "wu", word: "乌贼", emoji: "🦑", py: "wū zéi",
    desc: "整体认读音节，直接读“乌”。乌贼会喷墨汁。" },
  { pinyin: "yu", word: "小鱼", emoji: "🐟", py: "xiǎo yú",
    desc: "整体认读音节，直接读“鱼”。水里游来游去。" },
  { pinyin: "ye", word: "海叶", emoji: "🍃", py: "hǎi yè",
    desc: "整体认读音节，直接读“耶”。海叶鳗长得像片树叶。" },
  { pinyin: "yue", word: "海月水母", emoji: "🪼", py: "hǎi yuè shuǐ mǔ",
    desc: "整体认读音节，直接读“约”。海月水母像把透明小伞。" },
  { pinyin: "yuan", word: "鼋鱼", emoji: "🐢", py: "yuán yú",
    desc: "整体认读音节，直接读“冤”。鼋是一种大大的水龟。" },
  { pinyin: "yin", word: "银鱼", emoji: "🐟", py: "yín yú",
    desc: "整体认读音节，直接读“音”。银鱼透明闪闪发亮。" },
  { pinyin: "yun", word: "海云贝", emoji: "☁️", py: "hǎi yún bèi",
    desc: "整体认读音节，直接读“晕”。像云朵一样软软的贝。" },
  { pinyin: "ying", word: "海鹰", emoji: "🦅", py: "hǎi yīng",
    desc: "整体认读音节，直接读“鹰”。海鹰从天上扑下来抓鱼。" },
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

// 南极北极动物（12个）
const POLAR_ANIMALS = [
  { pinyin: "q", word: "企鹅", emoji: "🐧", py: "qǐ é", desc: "企鹅穿着黑白小西装，摇摇晃晃走路，是南极的小绅士。" },
  { pinyin: "x", word: "海象", emoji: "🦭", py: "hǎi xiàng", desc: "海象长着两根长长的牙，胡子翘翘的，住在北极冰上。" },
  { pinyin: "b", word: "北极熊", emoji: "🐻‍❄️", py: "běi jí xióng", desc: "北极熊是白色大熊，最爱在冰上抓海豹。" },
  { pinyin: "h", word: "海豹", emoji: "🦭", py: "hǎi bào", desc: "海豹圆滚滚的，会在冰上滚来滚去。" },
  { pinyin: "x", word: "雪鸮", emoji: "🦉", py: "xuě xiāo", desc: "雪鸮是白色的猫头鹰，雪地里最会捉老鼠。" },
  { pinyin: "n", word: "海鹦", emoji: "🐦", py: "hǎi yīng", desc: "海鹦嘴巴又大又红，像叼着彩色小铲子。" },
  { pinyin: "l", word: "旅鼠", emoji: "🐭", py: "lǚ shǔ", desc: "旅鼠小小只，是雪鸮和北极狐最爱吃的点心。" },
  { pinyin: "h", word: "北极狐", emoji: "🦊", py: "běi jí hú", desc: "北极狐冬天毛白白的，藏在雪里谁也找不到。" },
  { pinyin: "j", word: "驯鹿", emoji: "🦌", py: "xùn lù", desc: "驯鹿头顶大角，传说中给圣诞老人拉雪橇。" },
  { pinyin: "m", word: "麝牛", emoji: "🐂", py: "shè niú", desc: "麝牛毛长长的，北极风雪再大也不怕。" },
  { pinyin: "w", word: "威德尔海豹", emoji: "🦭", py: "wēi dé ěr hǎi bào", desc: "威德尔海豹会用牙齿啃冰洞换气。" },
  { pinyin: "x", word: "信天翁", emoji: "🕊️", py: "xìn tiān wēng", desc: "信天翁是会飞的大鸟，能张开翅膀两米多。" },
];

// 非洲动物（12个）
const AFRICA_ANIMALS = [
  { pinyin: "sh", word: "狮子", emoji: "🦁", py: "shī zi", desc: "狮子是非洲大草原的百兽之王，公狮子有金色大鬃毛。" },
  { pinyin: "d", word: "大象", emoji: "🐘", py: "dà xiàng", desc: "大象长鼻子甩来甩去，能喝水能摘树叶。" },
  { pinyin: "ch", word: "长颈鹿", emoji: "🦒", py: "cháng jǐng lù", desc: "长颈鹿脖子高高的，能吃到最高的树叶。" },
  { pinyin: "b", word: "斑马", emoji: "🦓", py: "bān mǎ", desc: "斑马穿着黑白条纹衣，每只花纹都不同。" },
  { pinyin: "h", word: "河马", emoji: "🦛", py: "hé mǎ", desc: "河马嘴巴超大，泡在水里凉快。" },
  { pinyin: "x", word: "犀牛", emoji: "🦏", py: "xī niú", desc: "犀牛头顶尖角，皮厚得像穿了铠甲。" },
  { pinyin: "c", word: "猎豹", emoji: "🐆", py: "liè bào", desc: "猎豹是陆地上跑得最快的动物，比车还快！" },
  { pinyin: "h", word: "鬣狗", emoji: "🐶", py: "liè gǒu", desc: "鬣狗爱成群结队，笑起来咯咯咯。" },
  { pinyin: "h", word: "火烈鸟", emoji: "🦩", py: "huǒ liè niǎo", desc: "火烈鸟全身粉红色，单脚站着睡觉。" },
  { pinyin: "y", word: "鸵鸟", emoji: "🦤", py: "tuó niǎo", desc: "鸵鸟是最大的鸟，不会飞但跑得飞快。" },
  { pinyin: "c", word: "鳄鱼", emoji: "🐊", py: "è yú", desc: "鳄鱼藏在河里，张着大嘴等猎物。" },
  { pinyin: "h", word: "狐獴", emoji: "🦡", py: "hú měng", desc: "狐獴站得直直的，像小哨兵一样放哨。" },
];

// 中国动物（12个）
const CHINA_ANIMALS = [
  { pinyin: "x", word: "熊猫", emoji: "🐼", py: "xióng māo", desc: "大熊猫黑白相间，爱吃竹子，是国宝！" },
  { pinyin: "j", word: "金丝猴", emoji: "🐒", py: "jīn sī hóu", desc: "金丝猴一身金毛，住在高山森林里。" },
  { pinyin: "h", word: "东北虎", emoji: "🐯", py: "dōng běi hǔ", desc: "东北虎是最大的猫科动物，住在东北森林。" },
  { pinyin: "d", word: "丹顶鹤", emoji: "🦩", py: "dān dǐng hè", desc: "丹顶鹤头顶一点红，跳起舞来真好看。" },
  { pinyin: "z", word: "朱鹮", emoji: "🐦", py: "zhū huán", desc: "朱鹮粉红如霞，差点消失又被救回来。" },
  { pinyin: "y", word: "扬子鳄", emoji: "🐊", py: "yáng zǐ è", desc: "扬子鳄是中国特有，比恐龙还古老。" },
  { pinyin: "l", word: "羚牛", emoji: "🐂", py: "líng niú", desc: "羚牛角弯弯的，住在秦岭大山里。" },
  { pinyin: "z", word: "藏羚羊", emoji: "🐐", py: "zàng líng yáng", desc: "藏羚羊跑得飞快，住青藏高原。" },
  { pinyin: "b", word: "白鳍豚", emoji: "🐬", py: "bái qí tún", desc: "白鳍豚住在长江，被称为水中大熊猫。" },
  { pinyin: "h", word: "红腹锦鸡", emoji: "🐔", py: "hóng fù jǐn jī", desc: "红腹锦鸡七彩羽毛，像小凤凰。" },
  { pinyin: "m", word: "麋鹿", emoji: "🦌", py: "mí lù", desc: "麋鹿叫四不像，角像鹿又不是鹿。" },
  { pinyin: "y", word: "岩羊", emoji: "🐏", py: "yán yáng", desc: "岩羊能在悬崖上跳来跳去，超厉害。" },
];

// 澳洲动物（12个）
const OCEANIA_ANIMALS = [
  { pinyin: "d", word: "袋鼠", emoji: "🦘", py: "dài shǔ", desc: "袋鼠后腿超有力，宝宝在妈妈袋子里长大。" },
  { pinyin: "k", word: "考拉", emoji: "🐨", py: "kǎo lā", desc: "考拉爱抱树睡大觉，只吃桉树叶。" },
  { pinyin: "e", word: "鸸鹋", emoji: "🦤", py: "ér miáo", desc: "鸸鹋是大鸟不会飞，跑得飞快。" },
  { pinyin: "y", word: "鸭嘴兽", emoji: "🦦", py: "yā zuǐ shòu", desc: "鸭嘴兽嘴巴像鸭子，会生蛋却是哺乳动物。" },
  { pinyin: "q", word: "袋熊", emoji: "🐻", py: "dài xióng", desc: "袋熊拉的便便是方块形，超神奇！" },
  { pinyin: "w", word: "袋鼬", emoji: "🐭", py: "dài qú", desc: "袋鼬小小只，是澳洲的小猎手。" },
  { pinyin: "w", word: "袋狼", emoji: "🐺", py: "dài láng", desc: "袋狼背上有条纹，可惜已经灭绝了。" },
  { pinyin: "n", word: "南乔木鸟", emoji: "🦜", py: "nán qiáo mù niǎo", desc: "南乔木鸟色彩鲜艳，会学人说话。" },
  { pinyin: "j", word: "几维鸟", emoji: "🐦", py: "jǐ wéi niǎo", desc: "几维鸟不会飞，蛋比身体还大！" },
  { pinyin: "d", word: "丁哥犬", emoji: "🐕", py: "dīng gē quǎn", desc: "丁哥犬是野生狗，会嗷嗷叫。" },
  { pinyin: "x", word: "笑翠鸟", emoji: "🐦", py: "xiào cuì niǎo", desc: "笑翠鸟叫声像人的笑声，哈哈哈。" },
  { pinyin: "p", word: "袋貂", emoji: "🐿️", py: "dài diāo", desc: "袋貂大眼睛，夜里最精神。" },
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
   乐乐唱歌系统 — Web Audio API 合成世界名曲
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

  // 唱歌时让乐乐嘴巴动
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
  { id: "song_1", icon: "🎵", title: "乐乐歌友", desc: "听乐乐唱第 1 首歌", check: s => s.songsHeard >= 1 },
  { id: "song_3", icon: "🎶", title: "小小音乐家", desc: "听乐乐唱 3 首歌", check: s => s.songsHeard >= 3 },
  { id: "song_all", icon: "🎤", title: "金曲全收藏", desc: `听乐乐唱完所有 ${SONGS.length} 首歌`, check: s => s.songsHeard >= SONGS.length },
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

/* ---------- 渲染列表页 ---------- */
function renderList(cat) {
  currentCat = cat;
  // 兼容拼音分类（CATEGORIES）和动物主题（THEMES）
  let meta = CATEGORIES[cat];
  if (!meta && cat.startsWith("theme-")) {
    const key = cat.slice(6);
    meta = THEMES[key];
  }
  if (!meta) return;
  topTitle.textContent = `${meta.title}`;
  document.getElementById("listTitle").textContent = meta.title;
  document.getElementById("listTip").textContent = meta.tip;
  const grid = document.getElementById("pinyinGrid");
  grid.innerHTML = "";
  meta.data.forEach((item, idx) => {
    const tile = document.createElement("button");
    tile.className = "pinyin-tile";
    tile.innerHTML = `
      <span class="tile-pinyin">${item.pinyin}</span>
      <span class="tile-emoji">${item.emoji}</span>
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

/* ---------- 乐乐向导台词库 ---------- */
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

  document.getElementById("detailCard").innerHTML = `
    <span class="dc-badge">${meta.title} · 第 ${idx + 1} / ${meta.data.length} 个</span>
    <div class="dc-pinyin">${item.pinyin}</div>
    <div class="dc-emoji">${item.emoji}</div>
    <div class="dc-word">${item.word} <span class="py">(${item.py})</span></div>
    <p class="dc-desc">${item.desc}</p>
    <div class="dc-actions">
      <button class="btn btn-prev" data-act="prev">⬅ 上一个</button>
      <button class="btn btn-play" data-act="play">🔊 读拼音</button>
      <button class="btn btn-word" data-act="word">📖 读词</button>
      <button class="btn btn-next" data-act="next">下一个 ➡</button>
    </div>
    <div class="dc-examples">${exHtml}</div>
  `;

  // 切换时随机换一句乐乐台词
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

/* ---------- 游戏页乐乐气泡 ---------- */
const LELE_GAME_PROMPTS = [
  "选一个拼音吧，加油！🌟",
  "仔细听，答案就在里面哦～",
  "我相信你一定可以的！💪",
  "大胆选，没关系哒～",
  "选对了有星星奖励哦！",
];
const LELE_CELEBRATIONS = [
  "哇！答对啦，太厉害啦！🎉",
  "乐乐和你击个掌！🙌",
  "小天才！又是你答对～",
  "奖励一颗大星星！⭐",
  "你怎么这么聪明呀～",
];
const LELE_ENCOURAGEMENTS = [
  "没关系，再试一次就对啦～",
  "下次我们一定可以的！",
  "乐乐陪你再听一遍～",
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

/* —— 关卡1：听音选拼音 —— */
function makeListenRound() {
  const target = pick(allItems);
  gameCurrent = { correct: target, kind: "pinyin" };
  const opts = pick4(target, allItems, "pinyin");
  renderQuestion(`
    <div class="gq-prompt">🔊 听一听，这是哪个拼音？</div>
    <div class="gq-emoji">${target.emoji}</div>
    <button class="btn btn-play" id="replayBtn">🔊 再听一次</button>
  `);
  document.getElementById("replayBtn").addEventListener("click", () => {
    speakPinyin(target.pinyin);
    setGameLeleBubble("我们再听一次，仔细听哦～");
  });
  renderOptions(opts.map(o => ({ text: o.pinyin, value: o.pinyin })), target.pinyin);
  setTimeout(() => speakPinyin(target.pinyin), 250);
}

/* —— 关卡2：看图选拼音 —— */
function makePictureRound() {
  const target = pick(allItems);
  gameCurrent = { correct: target, kind: "pinyin" };
  const opts = pick4(target, allItems, "pinyin");
  renderQuestion(`
    <div class="gq-prompt">👀 这是什么动物？选它的拼音</div>
    <div class="gq-emoji big">${target.emoji}</div>
    <div class="gq-hint">${target.word}</div>
  `);
  renderOptions(opts.map(o => ({ text: o.pinyin, value: o.pinyin })), target.pinyin);
  setTimeout(() => speakWord(target.word), 250);
}

/* —— 关卡3：找同类（相同声母）—— */
function makeSameShengmuRound() {
  // 选一个声母作为目标，找出 4 个动物里有几个是这个声母
  const sm = pick(SHENGMU);
  // 选 1 个匹配的动物（声母开头匹配）
  const matching = allItems.filter(it => {
    if (it._cat !== "shengmu") return false;
    // 找对应声母的海洋词汇
    return EXTRA_EXAMPLES.shengmu[sm.pinyin] && EXTRA_EXAMPLES.shengmu[sm.pinyin].some(ex => ex.includes(it.word));
  });
  // 改用更简单方式：4 个动物，2 个声母 X 开头，2 个不是
  // 用海洋动物词汇表筛选 — 这里直接用 SHENGMU 数组
  const correct = sm;
  const wrongs = SHENGMU.filter(s => s.pinyin !== sm.pinyin);
  const opts = [correct, ...sample(wrongs, 3)];
  shuffle(opts);
  gameCurrent = { correct: sm.pinyin, kind: "shengmu", targetItem: sm };

  renderQuestion(`
    <div class="gq-prompt">🔍 这些动物里，哪个的<b>声母是「${sm.pinyin}」</b>？</div>
    <div class="gq-emoji big">${sm.emoji}</div>
    <div class="gq-hint">提示：${sm.word}（${sm.py}）</div>
  `);
  // 选项是声母
  renderOptions(opts.map(o => ({ text: o.pinyin, value: o.pinyin })), sm.pinyin);
  setTimeout(() => speakPinyin(sm.pinyin), 250);
}

/* —— 关卡4：押韵大冒险 —— */
function makeRhymeRound() {
  // 选一个韵母，找押韵的海洋动物
  const ym = pick(YUNMU);
  // 押韵：以这个韵母结尾的拼音（用海洋动物的拼音）
  const rhyming = allItems.filter(it => {
    if (!it.py) return false;
    return it.py.split(" ").some(p => p.includes(ym.pinyin.replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, c => {
      const map = { ā:"a",á:"a",ǎ:"a",à:"a",ē:"e",é:"e",ě:"e",è:"e",ī:"i",í:"i",ǐ:"i",ì:"i",ō:"o",ó:"o",ǒ:"o",ò:"o",ū:"u",ú:"u",ǔ:"u",ù:"u",ǖ:"ü",ǘ:"ü",ǚ:"ü",ǜ:"ü" };
      return map[c] || c;
    })));
  });
  // 找一个真正押韵的动物
  let correctItem = null;
  for (const it of rhyming) {
    if (it.py.includes(ym.pinyin) || it._cat === "yunmu") {
      correctItem = it;
      break;
    }
  }
  if (!correctItem) correctItem = pick(allItems);
  const opts = pick4(correctItem, allItems, "pinyin");
  gameCurrent = { correct: correctItem.pinyin, kind: "rhyme", ym };
  renderQuestion(`
    <div class="gq-prompt">🎵 哪个动物和「${ym.pinyin}」押韵？</div>
    <div class="gq-emoji big">${correctItem.emoji}</div>
    <div class="gq-hint">提示：它的拼音是「${correctItem.pinyin}」</div>
  `);
  renderOptions(opts.map(o => ({ text: o.pinyin, value: o.pinyin })), correctItem.pinyin);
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
    // 答对 3 题触发乐乐唱歌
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

/* —— 乐乐唱歌触发 —— */
async function triggerLeleSing() {
  // 选一首还没听过的歌（如果都听过，随机选）
  const unheard = SONGS.filter(s => !stats.songsList.includes(s.title));
  const song = unheard.length ? pick(unheard) : pick(SONGS);
  if (!stats.songsList.includes(song.title)) {
    stats.songsList.push(song.title);
    stats.songsHeard = stats.songsList.length;
    saveStats();
  }
  setGameLeleBubble(`🎵 乐乐给你唱一首「${song.title}」！`, "correct");
  document.getElementById("gameFeedback").innerHTML = `🎵 乐乐正在唱：<b>${song.title}</b> ${song.emoji}<br/><small>${song.desc}</small>`;
  // 唱歌期间禁用选项
  document.querySelectorAll("#gameOptions .opt-btn").forEach(b => b.disabled = true);
  await playSong(song, { mouthSelector: ".game-lele" });
  document.querySelectorAll("#gameOptions .opt-btn").forEach(b => b.disabled = false);
  checkAchievements();
  setGameLeleBubble("乐乐唱完啦！继续加油～🌟");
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
