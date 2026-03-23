/**
 * 每日练习计划数据
 * 职责：定义各阶段的练习计划结构和内容
 * 依赖：src/types/music.ts
 */
import type { PracticeItem, DailyPlan, MultiKeyRow } from '@/types/music'

/**
 * 通用每日30分钟练习结构
 */
export const DAILY_PRACTICE_BASE: PracticeItem[] = [
  {
    duration: 5,
    title: '单弦认音热身',
    method: '选一根弦，从开放弦走到12品，哼出每个C调的音的级数',
    keyPoint: '嘴必须出声，说级数不说音名',
  },
  {
    duration: 10,
    title: '扒一句旋律',
    method: '选会唱的歌，哼一句，在吉他上找音，确认每个音是几级',
    keyPoint: '不看谱，用耳朵找。每个音都要说出级数',
  },
  {
    duration: 10,
    title: '拇指低音+游走',
    method: 'C—Am—F—G循环，拇指走根音，另一只手指在地图上即兴',
    keyPoint: '慢，听，两层都要听到',
  },
  {
    duration: 5,
    title: '加花练习',
    method: '在C→Am、Am→F之间，练邻音滑进连接',
    keyPoint: '每次加花之前先哼出那两个音',
  },
]

/**
 * 各阶段练习计划
 */
export const STAGE_PLANS: DailyPlan[] = [
  {
    stages: '阶段1·2',
    focus: '认音 + 和弦推导',
    items: DAILY_PRACTICE_BASE,
    adjustments: [
      '10分钟练习改为：单弦走级数，6根弦轮流',
      '每天选一个和弦，用音程公式推导出它的三个音',
      '把和弦平移：Am → Bm → Cm → Dm 跑一遍',
      '游走练习只用1-3-5三个音，不追速度',
    ],
  },
  {
    stages: '阶段3·4',
    focus: '旋律 + 即兴加花',
    items: DAILY_PRACTICE_BASE,
    adjustments: [
      '扒歌时间加到15分钟，每天扒一首歌的副歌',
      '游走时刻意在和弦切换处加邻音连接',
      '每周选一首歌，尝试把1645改成含251的进行',
      '开始练前奏即兴：只用五声，对着和弦进行即兴',
    ],
  },
  {
    stages: '阶段5',
    focus: '三层同时 · 即兴指弹',
    items: [
      {
        duration: 5,
        title: '两层热身',
        method: '只练拇指低音 + 中指和声，不加旋律，确认两层稳定',
        keyPoint: '两层稳定是加第三层的前提',
      },
      {
        duration: 15,
        title: '三层同时',
        method: '极慢速弹C-Am-F-G，三层同时，慢到能听到三个声部',
        keyPoint: '慢到能听到三个层次，不追速度',
      },
      {
        duration: 10,
        title: '完整指弹改编',
        method: '选一首歌，做完整的指弹改编尝试',
        keyPoint: '每天录音听回放，找哪层「掉了」',
      },
    ],
    adjustments: [
      '前5分钟：只练拇指低音 + 中指和声，不加旋律，确认两层稳定',
      '中间15分钟：三层同时，极慢，慢到能听到三个声部',
      '后10分钟：选一首歌，做完整的指弹改编尝试',
      '每天录音听回放，找哪层「掉了」',
    ],
  },
  {
    stages: '阶段6',
    focus: '节奏律动 + 多调训练',
    items: [
      {
        duration: 5,
        title: '节奏律动热身',
        method: '节拍器60bpm，在1645上只弹节奏，不管音高。感受正拍和反拍的情绪差异',
        keyPoint: '在反拍弹同一个音，感受它和正拍的不同情绪',
      },
      {
        duration: 5,
        title: '切分音练习',
        method: '在1645循环上，每句旋律都从反拍开始，而不是正拍',
        keyPoint: '「提前半拍进入」是大量流行和爵士乐句的核心律动来源',
      },
      {
        duration: 15,
        title: '多调即兴',
        method: '本周选定的调（不夹变调夹），用那个调的1645做即兴，直接找位置',
        keyPoint: '不要夹变调夹，直接找那个调的位置，强迫多调思维',
      },
      {
        duration: 5,
        title: '录音自评',
        method: '录下最后5分钟演奏，听一遍，写3行笔记',
        keyPoint: '每次都记录：做到的一件事、没做到的一件事、下次重点',
      },
    ],
    adjustments: [
      '每周换一个调做即兴，两个月轮完6个调',
      '节拍器练习保持每日，逐步提高节奏的主动性',
      '练习切分音：每句旋律从反拍开始',
      '在Dm段落里意识到Dorian选项（强调B音）',
      '在G段落里尝试加入F音（Mixolydian色彩）',
    ],
  },
  {
    stages: '阶段7',
    focus: '乐句美学 + 动机发展 + 录音自评',
    items: [
      {
        duration: 5,
        title: '动机设计',
        method: '在脑子里想一个3个音的动机，然后在接下来的即兴里只用这个动机的变形',
        keyPoint: '不能随意引入其他材料，只用动机的变形',
      },
      {
        duration: 15,
        title: '弧线即兴',
        method: '对着1645循环做8-16小节即兴，有意识地设计起点/发展/高潮/落幕',
        keyPoint: '高潮在第10-12小节，落幕要有意识地收',
      },
      {
        duration: 5,
        title: 'Call & Response',
        method: '把歌曲原唱当对话的另一方，原唱唱一句，你在吉他上回一句',
        keyPoint: '不是照着唱，是「回应」他唱的，情绪要接上',
      },
      {
        duration: 5,
        title: '录音三遍听法',
        method: '录下演奏，听三遍：第一遍听节奏，第二遍听音符选择，第三遍听乐句感',
        keyPoint: '每次录音后写3行笔记，一个月后回看进步',
      },
    ],
    adjustments: [
      '每次即兴前先设计一个动机，15分钟只用这个动机的变形',
      '每月听一首你喜欢的吉他手的录音，分析他的乐句结构',
      '录音后用三遍听法分析，写笔记',
      '尝试借用和弦：在F处改用Fm，感受颜色变化',
      '在Dm段落里主动使用Dorian音阶（强调B音）',
    ],
  },
]

/**
 * 多调速查表（阶段6）
 */
export const MULTI_KEY_TABLE: MultiKeyRow[] = [
  { key: 'C调', root: 'C', progression1645: 'C — Am — F — G', progression251: 'Dm — G — C', aStringFret: '3品' },
  { key: 'G调', root: 'G', progression1645: 'G — Em — C — D', progression251: 'Am — D — G', aStringFret: '10品' },
  { key: 'D调', root: 'D', progression1645: 'D — Bm — G — A', progression251: 'Em — A — D', aStringFret: '5品' },
  { key: 'A调', root: 'A', progression1645: 'A — F#m — D — E', progression251: 'Bm — E — A', aStringFret: '开放弦' },
  { key: 'E调', root: 'E', progression1645: 'E — C#m — A — B', progression251: 'F#m — B — E', aStringFret: '7品' },
  { key: 'F调', root: 'F', progression1645: 'F — Dm — Bb — C', progression251: 'Gm — C — F', aStringFret: '8品' },
]

/**
 * 核心练习原则
 */
export const PRACTICE_PRINCIPLES = [
  {
    title: '出声音 > 手指操',
    content: '30分钟出声音 > 2小时手指操。关键是每次都要有声音进耳朵。',
  },
  {
    title: '慢 > 快',
    content: '宁愿3个音弹出情绪，也不要7个音弹成练习曲。速度不是目标，情绪才是。',
  },
  {
    title: '听 > 看',
    content: '每次练习追求的不是「弹了多少音」，而是「听进去了多少」。',
  },
  {
    title: 'Miles Davis 原则',
    content: 'Miles Davis 的 solo 里有大量只用2-3个音反复的乐句——音少不是问题，无情绪才是问题。',
  },
]

/**
 * 推荐扒歌曲目（适合初学者）
 */
export const RECOMMENDED_SONGS = [
  {
    title: '小情歌',
    artist: '苏打绿',
    key: 'C调',
    progression: 'C - Am - F - G',
    difficulty: '入门',
    description: '旋律简单，级数清晰，1645进行的经典示范',
    melodyHint: '副歌"这是一首简单的小情歌"：3-3-2-1-6-5-6-1',
  },
  {
    title: '晴天',
    artist: '周杰伦',
    key: 'C调',
    progression: 'C - G - Am - F',
    difficulty: '入门',
    description: '旋律跳跃感强，练习音程跨度',
    melodyHint: '前奏旋律以1-3-5为核心，五声音阶范围内',
  },
  {
    title: '夜空中最亮的星',
    artist: '逃跑计划',
    key: 'C调',
    progression: 'C - G - Am - F',
    difficulty: '入门',
    description: '旋律线条流畅，适合练习连音',
    melodyHint: '主旋律大量使用1-2-3-5，五声音阶的完美示范',
  },
  {
    title: '平凡之路',
    artist: '朴树',
    key: 'C调',
    progression: 'Am - F - C - G',
    difficulty: '初级',
    description: '从Am开始，练习小调感的旋律',
    melodyHint: '副歌"我曾经跨过山和大海"：6-6-5-3-2-1-2-3',
  },
  {
    title: '成都',
    artist: '赵雷',
    key: 'G调',
    progression: 'G - D - Em - C',
    difficulty: '初级',
    description: '换调练习，G调1645，旋律优美',
    melodyHint: '主旋律以5-6-1为核心，适合练习换调后的音阶感',
  },
]
