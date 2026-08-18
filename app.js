/* =========================================================
   海洋拼音乐园 — 数据 & 逻辑
   ========================================================= */

/* ---------- 拼音数据 ----------
 * 每个拼音一个“章节”：拼音、海洋动物/词汇、emoji、
 * 例词（含带声调拼音）、给小朋友的趣味说明。
 * 数据刻意只收海洋/水生主题，便于孩子联想记忆。
 */

// 声母（23个）
const SHENGMU = [
  { pinyin: "b", word: "鲍鱼", emoji: "🦪", py: "bào yú",
    desc: "鲍鱼紧紧贴在礁石上，遇到危险就吸得牢牢的。读 b 的时候，像把小嘴唇轻轻闭上再“啵”地打开。" },
  { pinyin: "p", word: "螃蟹", emoji: "🦀", py: "páng xiè",
    desc: "小螃蟹横着走路，举着两只大钳子。读 p 时，和 b 差不多，但要用力“噗”地吐一口气。" },
  { pinyin: "m", word: "鳗鱼", emoji: "🐍", py: "mán yú",
    desc: "鳗鱼像长蛇一样在水里扭来扭去。读 m 时，嘴巴闭着，鼻子哼出“嗯嗯”的声音。" },
  { pinyin: "f", word: "飞鱼", emoji: "🐟", py: "fēi yú",
    desc: "飞鱼张开像翅膀一样的鳍，能飞出海面滑翔。读 f 时，上牙咬下嘴唇，轻轻吹气“夫——”。" },
  { pinyin: "d", word: "海胆", emoji: "🦔", py: "hǎi dǎn",
    desc: "海胆圆滚滚的，身上全是刺。读 d 时，舌尖顶住上牙膛，再轻轻弹开“得”。" },
  { pinyin: "t", word: "海豚", emoji: "🐬", py: "hǎi tún",
    desc: "海豚最聪明啦，会跳出水面翻跟头。读 t 时，和 d 差不多，但要用力送出一口气“特”。" },
  { pinyin: "n", word: "海牛", emoji: "🐮", py: "hǎi niú",
    desc: "海牛慢吞吞地吃海草，被人叫“美人鱼”。读 n 时，舌尖顶住上牙膛，鼻子出气“呢”。" },
  { pinyin: "l", word: "海龙", emoji: "🐉", py: "hǎi lóng",
    desc: "海龙身上长着小叶子，藏在海藻里谁也找不到。读 l 时，舌尖顶住上牙膛，声音从两边出“勒”。" },
  { pinyin: "g", word: "海龟", emoji: "🐢", py: "hǎi guī",
    desc: "海龟背着大硬壳，能在海里游很远很远。读 g 时，舌根顶住软腭，再放开“哥”。" },
  { pinyin: "k", word: "贝壳", emoji: "🐚", py: "bèi ké",
    desc: "海边能捡到漂亮的贝壳。读 k 时，和 g 差不多，但要用力送气“科”。" },
  { pinyin: "h", word: "海葵", emoji: "🌸", py: "hǎi kuí",
    desc: "海葵像开在水下的花，小丑鱼最喜欢躲在里面。读 h 时，舌根靠近软腭，像哈气一样“喝”。" },
  { pinyin: "j", word: "鲸鱼", emoji: "🐳", py: "jīng yú",
    desc: "鲸鱼是海里最大的动物，会喷出高高的水柱。读 j 时，舌面贴住硬腭，轻轻放开“机”。" },
  { pinyin: "q", word: "旗鱼", emoji: "🗡️", py: "qí yú",
    desc: "旗鱼背上竖着像旗子一样的鳍，游得飞快。读 q 时，和 j 差不多，但要用力送气“七”。" },
  { pinyin: "x", word: "海虾", emoji: "🦐", py: "hǎi xiā",
    desc: "小虾米一弹一弹地后退，眼睛圆溜溜。读 x 时，舌面靠近硬腭，留条缝出气“西”。" },
  { pinyin: "zh", word: "章鱼", emoji: "🐙", py: "zhāng yú",
    desc: "章鱼有八条腿，还会喷墨汁逃跑。读 zh 时，舌尖翘起顶住硬腭“知”。" },
  { pinyin: "ch", word: "赤魟", emoji: "🪁", py: "chì hóng",
    desc: "赤魟扁扁的，像在水里飞翔。读 ch 时，和 zh 差不多，但要送气“吃”。" },
  { pinyin: "sh", word: "鲨鱼", emoji: "🦈", py: "shā yú",
    desc: "鲨鱼牙齿尖尖的，是海里的大猎手。读 sh 时，舌尖翘起靠近硬腭“诗”。" },
  { pinyin: "r", word: "热带鱼", emoji: "🐠", py: "rè dài yú",
    desc: "热带鱼穿着花花绿绿的衣服，游来游去真好看。读 r 时，和 sh 差不多，但嗓子要出声“日”。" },
  { pinyin: "z", word: "紫螺", emoji: "🐚", py: "zǐ luó",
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
  { pinyin: "ui", word: "海葵", emoji: "🌸", py: "hǎi kuí",
    desc: "读 ui 时，先 u 后 i 连起来，像吹口哨“喂——”。" },
  { pinyin: "ao", word: "鲍鱼", emoji: "🦪", py: "bào yú",
    desc: "读 ao 时，先 a 后 o 连起来，像比赛加油“熬——”。" },
  { pinyin: "ou", word: "海鸥", emoji: "🕊️", py: "hǎi ōu",
    desc: "读 ou 时，先 o 后 u 连起来，像海鸥叫“欧——”。" },
  { pinyin: "iu", word: "海鳅", emoji: "🐍", py: "hǎi qiū",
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
  { pinyin: "in", word: "金鱼", emoji: "🐡", py: "jīn yú",
    desc: "读 in 时，先 i 后 n，像小铃铛“音——”。" },
  { pinyin: "un", word: "海豚", emoji: "🐬", py: "hǎi tún",
    desc: "读 un 时，先 u 后 n，像小车轮“温——”。" },
  { pinyin: "ün", word: "海云", emoji: "☁️", py: "hǎi yún",
    desc: "读 ün 时，先 ü 后 n，像天上云“晕——”。" },
  { pinyin: "ang", word: "海鲂", emoji: "🐟", py: "hǎi fáng",
    desc: "读 ang 时，嘴巴张大，声音从鼻子出“昂——”。" },
  { pinyin: "eng", word: "海风", emoji: "🌬️", py: "hǎi fēng",
    desc: "读 eng 时，先 e 后 ng，像大风“哼——”。" },
  { pinyin: "ing", word: "海星", emoji: "🌟", py: "hǎi xīng",
    desc: "读 ing 时，先 i 后 ng，像小铃铛“叮铃——”。" },
  { pinyin: "ong", word: "海龙", emoji: "🐉", py: "hǎi lóng",
    desc: "读 ong 时，先 o 后 ng，像敲钟“咚——”。" },
];

// 整体认读音节（16个）
const ZHENGTI = [
  { pinyin: "zhi", word: "海蛭", emoji: "🪱", py: "hǎi zhì",
    desc: "整体认读音节，直接读“知”。不用拼，一口读出来。" },
  { pinyin: "chi", word: "赤魟", emoji: "🪁", py: "chì hóng",
    desc: "整体认读音节，直接读“吃”。不用拼，一口读出来。" },
  { pinyin: "shi", word: "海狮", emoji: "🦭", py: "hǎi shī",
    desc: "整体认读音节，直接读“诗”。海狮会顶球表演哦。" },
  { pinyin: "ri", word: "海日", emoji: "🌅", py: "hǎi rì",
    desc: "整体认读音节，直接读“日”。海上升起的太阳真暖和。" },
  { pinyin: "zi", word: "紫螺", emoji: "🐚", py: "zǐ luó",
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

/* ---------- 语音播放 ---------- */
const synth = window.speechSynthesis;
let zhVoice = null;

function pickVoice() {
  const voices = synth.getVoices();
  zhVoice = voices.find(v => /zh|cmn|Chinese/i.test(v.lang)) || voices.find(v => /zh/i.test(v.name)) || null;
}
if (synth) {
  pickVoice();
  synth.onvoiceschanged = pickVoice;
}

function speak(text, rate = 0.85) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  if (zhVoice) u.voice = zhVoice;
  u.rate = rate;
  u.pitch = 1.15;
  synth.speak(u);
}

// 用 ASCII 方式读单个拼音字母（避免被合成器读成英文）
const PINYIN_READ = {
  a: "啊", o: "喔", e: "鹅", i: "衣", u: "乌", ü: "淤",
  ai: "哎", ei: "欸", ui: "威", ao: "熬", ou: "欧", iu: "优",
  ie: "耶", üe: "约", er: "耳", an: "安", en: "恩", in: "音",
  un: "温", ün: "晕", ang: "昂", eng: "哼", ing: "英", ong: "东",
  b: "波", p: "坡", m: "摸", f: "佛", d: "得", t: "特", n: "讷",
  l: "勒", g: "哥", k: "科", h: "喝", j: "机", q: "七", x: "西",
  zh: "知", ch: "吃", sh: "诗", r: "日", z: "资", c: "次", s: "丝",
  y: "衣", w: "乌",
  zhi: "知", chi: "吃", shi: "诗", ri: "日", zi: "资", ci: "次",
  si: "丝", yi: "衣", wu: "乌", yu: "鱼", ye: "耶", yue: "约",
  yuan: "冤", yin: "音", yun: "晕", ying: "鹰",
};

function speakPinyin(pinyin) {
  speak(PINYIN_READ[pinyin] || pinyin, 0.7);
}

/* ---------- 视图切换 ---------- */
const views = {
  home: document.getElementById("homeView"),
  list: document.getElementById("listView"),
  detail: document.getElementById("detailView"),
  game: document.getElementById("gameView"),
};
const navBack = document.getElementById("navBack");
const topTitle = document.getElementById("topTitle");

const historyStack = [];

function showView(name, push = true) {
  Object.entries(views).forEach(([k, el]) => {
    el.hidden = (k !== name);
    if (k === name) el.classList.add("view");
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
  const meta = CATEGORIES[cat];
  topTitle.textContent = `🌊 ${meta.title}`;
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
  const meta = CATEGORIES[cat];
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
        speak(item.py, 0.8);
        setLeleGuideBubble(`「${item.word}」你记住了吗？`);
      }
      if (act === "next") {
        const next = (idx + 1) % meta.data.length;
        renderDetail(cat, next);
      }
      if (act === "prev") {
        const prev = (idx - 1 + meta.data.length) % meta.data.length;
        renderDetail(cat, prev);
      }
    });
  });
  document.querySelectorAll("#detailCard .ex-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      speak(chip.dataset.text, 0.8);
      setLeleGuideBubble("多读多练，就会越来越棒！🌟");
    });
  });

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

/* ---------- 游戏：听声音找拼音 ---------- */
const allItems = [...SHENGMU, ...YUNMU, ...ZHENGTI].map((it, i) => ({ ...it, _cat: i < SHENGMU.length ? "shengmu" : i < SHENGMU.length + YUNMU.length ? "yunmu" : "zhengti" }));

let gameScore = 0;
let gameRound = 0;
let gameCurrent = null;
let gameLocked = false;

function startGame() {
  gameScore = 0;
  gameRound = 0;
  nextRound();
}

function nextRound() {
  gameLocked = false;
  gameRound += 1;
  document.getElementById("gameScore").textContent = gameScore;
  document.getElementById("gameRound").textContent = gameRound;
  document.getElementById("gameFeedback").textContent = "";

  // 乐乐随机鼓励
  setGameLeleBubble(LELE_GAME_PROMPTS[Math.floor(Math.random() * LELE_GAME_PROMPTS.length)]);

  // 随机出一道题
  const target = allItems[Math.floor(Math.random() * allItems.length)];
  gameCurrent = target;

  // 出 4 个选项，包含正确答案
  const opts = [target];
  while (opts.length < 4) {
    const cand = allItems[Math.floor(Math.random() * allItems.length)];
    if (!opts.some(o => o.pinyin === cand.pinyin)) opts.push(cand);
  }
  opts.sort(() => Math.random() - 0.5);

  document.getElementById("gameQuestion").innerHTML = `
    <div class="gq-prompt">🔊 听一听，这是哪个拼音？点 🔊 再选答案</div>
    <div class="gq-emoji">${target.emoji}</div>
    <button class="btn btn-play" id="replayBtn">🔊 再听一次</button>
  `;
  document.getElementById("replayBtn").addEventListener("click", () => {
    speakPinyin(target.pinyin);
    setGameLeleBubble("我们再听一次，仔细听哦～");
  });

  const optWrap = document.getElementById("gameOptions");
  optWrap.innerHTML = "";
  opts.forEach(o => {
    const b = document.createElement("button");
    b.className = "opt-btn";
    b.textContent = o.pinyin;
    b.addEventListener("click", () => handleAnswer(o, b));
    optWrap.appendChild(b);
  });

  // 自动播放一次
  setTimeout(() => speakPinyin(target.pinyin), 250);
}

function handleAnswer(chosen, btn) {
  if (gameLocked) return;
  gameLocked = true;
  const correct = chosen.pinyin === gameCurrent.pinyin;
  const fb = document.getElementById("gameFeedback");
  if (correct) {
    btn.classList.add("correct");
    gameScore += 1;
    fb.innerHTML = `🎉 真棒！“${gameCurrent.pinyin}”就是 <b>${gameCurrent.word}</b> ${gameCurrent.emoji}`;
    celebrateLele();
    setGameLeleBubble(LELE_CELEBRATIONS[Math.floor(Math.random() * LELE_CELEBRATIONS.length)], "correct");
    speakPinyin(gameCurrent.pinyin);
  } else {
    btn.classList.add("wrong");
    document.querySelectorAll("#gameOptions .opt-btn").forEach(b => {
      if (b.textContent === gameCurrent.pinyin) b.classList.add("correct");
    });
    fb.innerHTML = `🐠 没关系！正确答案是 <b>${gameCurrent.pinyin}</b>（${gameCurrent.word}）`;
    setGameLeleBubble(LELE_ENCOURAGEMENTS[Math.floor(Math.random() * LELE_ENCOURAGEMENTS.length)], "wrong");
    speakPinyin(gameCurrent.pinyin);
  }
  document.getElementById("gameScore").textContent = gameScore;
  setTimeout(nextRound, 1900);
}

/* ---------- 首页交互 ---------- */
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const cat = card.dataset.cat;
    if (cat === "game") {
      topTitle.textContent = "🎮 拼音小游戏";
      startGame();
      showView("game");
    } else {
      renderList(cat);
      showView("list");
    }
  });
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
