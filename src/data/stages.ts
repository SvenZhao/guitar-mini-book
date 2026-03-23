/**
 * 教程阶段数据
 * 职责：定义七个学习阶段的元信息，供导航和页面使用
 * 依赖：src/types/music.ts
 */
import type { Stage, Cell, MotifVariation, BorrowedChord, ModeApplication, ProxyChord } from '@/types/music'

/**
 * 七个学习阶段定义
 */
export const STAGES: Stage[] = [
  {
    id: 1,
    title: '认音',
    subtitle: '建立地图',
    color: 'blue',
    goal: '在任意一根弦上，能说出任意品格的音名和级数',
    principle: '吉他不是形状乐器，是音程乐器。你需要的不是记住指型，而是建立一张音高地图。',
    milestone: '闭上眼睛，随机拨一根弦的任意品格，能在3秒内说出它是几级。',
  },
  {
    id: 2,
    title: '和弦',
    subtitle: '音程推导',
    color: 'purple',
    goal: '用音程公式推导出任意大三和弦和小三和弦，不靠记形状',
    principle: '和弦是音程的叠加，不是形状的记忆。大三和弦 = 根音 + 大三度(4品) + 纯五度(7品)。',
    milestone: '给你一个根音，能在30秒内推导出对应的大三和弦和小三和弦，并在指板上找到这三个音。',
  },
  {
    id: 3,
    title: '旋律',
    subtitle: '扒歌听音',
    color: 'teal',
    goal: '听到一段旋律，能在吉他上找出来，并说出每个音是几级',
    principle: '五声音阶是旋律的安全地带。C调五声：1 2 3 5 6，这五个音在任何1645和弦上都好听。',
    milestone: '能扒出一首熟悉歌曲的副歌旋律，每个音都能说出级数。',
  },
  {
    id: 4,
    title: '即兴',
    subtitle: '加花变化',
    color: 'amber',
    goal: '在1645和弦进行上，能即兴加花，让旋律有起伏和情绪',
    principle: '加花的本质是张力音→目标音。用非和弦音制造紧张，再解决到和弦内音，就是加花。',
    milestone: '对着C-Am-F-G循环，能即兴弹出有加花的旋律，不重复，有情绪。',
  },
  {
    id: 5,
    title: '指弹',
    subtitle: '三层合一',
    color: 'green',
    goal: '一把吉他同时弹出低音、和声、旋律三个层次',
    principle: '指弹不是技巧，是分工。拇指走低音，中指按和声，食指走旋律。三层分工，各司其职。',
    milestone: '闭上眼睛弹C-Am-F-G，能同时听到低音、和声、旋律三条线。',
  },
  {
    id: 6,
    title: '节奏',
    subtitle: '多调自由',
    color: 'purple',
    goal: '在至少3个调里自由即兴，有意识地控制乐句的开始和停止',
    principle: '节奏不是「对的时间弹音符」，是「用时间本身创造情绪」。多调不是学新东西，是把已知的整个平移。',
    milestone: '能在至少3个调里自由即兴，即兴时有意识地控制乐句的开始和停止，能区分正拍和反拍的情绪差异。',
  },
  {
    id: 7,
    title: '乐句',
    subtitle: '美学自评',
    color: 'teal',
    goal: '即兴有弧线、有乐句感，能解释自己为什么用某个音',
    principle: '技术是门槛，美学才是分水岭。好的即兴不是音符多，是每个音都有理由，每段都有故事。',
    milestone: '弹8小节即兴，能听出它有没有弧线、有没有乐句感。有人放和弦背景，你能融入其中演奏，而不是在上面弹音符。',
  },
]

/**
 * 导航项目（含核心原则和参考资料）
 */
export const NAV_ITEMS = [
  {
    section: '核心原则',
    items: [
      { id: 'principle', label: '一张地图，七个层次', icon: '✦', path: '/principle' },
    ],
  },
  {
    section: '七个阶段',
    items: STAGES.map((stage) => ({
      id: `stage${stage.id}`,
      label: `${stage.title} · ${stage.subtitle}`,
      icon: String(stage.id),
      path: `/stage/${stage.id}`,
      color: stage.color,
    })),
  },
  {
    section: '参考资料',
    items: [
      { id: 'practice-plan', label: '每日练习计划', icon: '▸', path: '/practice-plan' },
      { id: 'quick-ref', label: '快速参考表', icon: '▸', path: '/quick-ref' },
    ],
  },
]

/**
 * 加花技巧数据（阶段4）
 */
export const ORNAMENTS = [
  {
    name: '导音解决',
    tensionDegree: '7' as const,
    targetDegree: '1' as const,
    tensionNote: 'B' as const,
    targetNote: 'C' as const,
    usage: '任何回C的地方',
    direction: 'up' as const,
    description: '7级是最强的张力音，解决到1级是最自然的收尾。弹B然后滑到C，或者直接跳进。',
  },
  {
    name: '上方邻音',
    tensionDegree: '2' as const,
    targetDegree: '1' as const,
    tensionNote: 'D' as const,
    targetNote: 'C' as const,
    usage: '旋律句收尾',
    direction: 'down' as const,
    description: '从上方邻音D下行到C，制造轻柔的收尾感。常用在乐句的最后一拍。',
  },
  {
    name: '三度下行',
    tensionDegree: '4' as const,
    targetDegree: '3' as const,
    tensionNote: 'F' as const,
    targetNote: 'E' as const,
    usage: '旋律中段，流行感',
    direction: 'down' as const,
    description: '4级到3级的下行，是流行音乐最常见的旋律动机之一。F→E，带有轻微的忧郁感。',
  },
  {
    name: '下行连接',
    tensionDegree: '6' as const,
    targetDegree: '5' as const,
    tensionNote: 'A' as const,
    targetNote: 'G' as const,
    usage: 'Am → G 过渡',
    direction: 'down' as const,
    description: '在Am和弦上弹A，然后下行到G，自然过渡到G和弦。是和弦连接的经典手法。',
  },
  {
    name: '上行经过',
    tensionDegree: '5' as const,
    targetDegree: '6' as const,
    tensionNote: 'G' as const,
    targetNote: 'A' as const,
    usage: 'C → Am 上行',
    direction: 'up' as const,
    description: '从G上行到A，在C和弦结束时预示Am的到来。上行经过音制造期待感。',
  },
]

/**
 * 三层指弹分工说明（阶段5）
 */
export const FINGERPICKING_LAYERS = [
  {
    finger: '拇指',
    layer: '低音层',
    role: '节奏锚点\n拨根音\n固定节拍',
    example: 'C时拨A弦3品\nAm时拨A弦开放\n节奏要稳',
    color: 'blue' as const,
    description: '拇指是整个指弹的节拍器。每拍拨一次根音，不管上面发生什么，拇指的节奏不能乱。',
  },
  {
    finger: '中指/无名指',
    layer: '和声层',
    role: '按和弦内音\n可动可固定',
    example: '按住E音(3级)\n做持续和声\n换和弦时跟着动',
    color: 'purple' as const,
    description: '中指负责和声，按住和弦内音让它持续响。初期可以固定按一个音，进阶后随和弦变化。',
  },
  {
    finger: '食指',
    layer: '旋律层',
    role: '即兴走动\n自由度最高',
    example: '在五声地图上\n即兴游走\n听着弹',
    color: 'teal' as const,
    description: '食指是旋律的声部，在五声音阶地图上自由游走。这是三层中最有表现力的部分。',
  },
]

/**
 * 核心 Cell（最小旋律单元）数据（阶段3）
 */
export const CELLS: Cell[] = [
  {
    name: 'Cell A · 稳定下行',
    degrees: ['3', '2', '1'],
    notes: ['E', 'D', 'C'],
    description: '最经典的收尾动作，从3级下行到1级，有强烈的「回家」感。',
    usage: '乐句结尾，和弦回到C时',
  },
  {
    name: 'Cell B · 导音解决',
    degrees: ['7', '1'],
    notes: ['B', 'C'],
    description: '7级是最强张力音，解决到1级是最自然的收尾。半音上行，极具方向感。',
    usage: '任何回C之前，G和弦末尾',
  },
  {
    name: 'Cell C · 上行开放',
    degrees: ['1', '2', '3'],
    notes: ['C', 'D', 'E'],
    description: '上行三度，有开放感和期待感，常用在乐句开头制造能量。',
    usage: '乐句开头，C和弦上起句',
  },
  {
    name: 'Cell D · 四度跳跃',
    degrees: ['1', '5'],
    notes: ['C', 'G'],
    description: '纯四度跳跃，开阔有力，常见在旋律开头制造宣告感。',
    usage: '旋律开头，强调主音',
  },
  {
    name: 'Cell E · 下属解决',
    degrees: ['4', '3'],
    notes: ['F', 'E'],
    description: '4级到3级的半音下行，是流行音乐最常见的甜味动机。F→E，轻柔收尾。',
    usage: 'F和弦到C和弦的过渡',
  },
  {
    name: 'Cell F · 六度跳跃',
    degrees: ['3', '1'],
    notes: ['E', 'C'],
    description: '从3级跳到高八度1级，大六度跳跃，有旋律高潮感，情绪饱满。',
    usage: '旋律高潮处，制造张力',
  },
]

/**
 * 代理和弦关系（阶段4）
 */
export const PROXY_CHORDS: ProxyChord[] = [
  {
    original: 'C',
    proxy: 'Am',
    sharedDegrees: ['1', '3'],
    description: '共享1级和3级两个音，情感最近，互换最自然。C→Am是最常见的代理。',
  },
  {
    original: 'C',
    proxy: 'Em',
    sharedDegrees: ['3', '5'],
    description: '共享3级和5级，Em比Am更内敛，情绪更收敛。',
  },
  {
    original: 'F',
    proxy: 'Dm',
    sharedDegrees: ['4', '6'],
    description: '共享4级和6级，Dm比F更暗，有小调色彩。',
  },
  {
    original: 'G',
    proxy: 'Em',
    sharedDegrees: ['5', '7'],
    description: '共享5级和7级，Em可以替代G，但张力弱一些。',
  },
]

/**
 * 动机变形方式（阶段7）
 */
export const MOTIF_VARIATIONS: MotifVariation[] = [
  {
    name: '重复',
    description: '原样再弹一次，加深听者印象，建立主题感。',
    example: 'C→D→E / C→D→E（原样重复）',
  },
  {
    name: '音程拉伸',
    description: '把各音之间的距离放大，同样的方向感，更宽阔的音程。',
    example: 'C→D→E → C→E→G（跳进版本，1→3→5）',
  },
  {
    name: '倒置',
    description: '上行变下行，方向反转，制造对比和回应感。',
    example: 'C→D→E（上行）→ E→D→C（下行倒置）',
  },
  {
    name: '节奏变形',
    description: '同样的音，用不同时值，改变律动感而不改变音高内容。',
    example: 'C(长)→D(短)→E(短) → C(短)→D(短)→E(长)',
  },
  {
    name: '移位',
    description: '整体平移到不同音高，保持音程关系，出现在新的位置。',
    example: 'C→D→E（1→2→3）→ G→A→B（5→6→7）',
  },
  {
    name: '截断与延伸',
    description: '只用前两个音（截断），或在后面接新内容（延伸），灵活控制长度。',
    example: 'C→D（截断）或 C→D→E→F→E（延伸）',
  },
]

/**
 * 借用和弦数据（阶段7）
 */
export const BORROWED_CHORDS: BorrowedChord[] = [
  {
    chord: 'Fm',
    degree: 'iv',
    source: 'C小调',
    effect: '颜色突然变暗，情感转折',
    typicalUsage: 'C — Am — F — Fm — C（F换成Fm，Ab音出现）',
  },
  {
    chord: 'Bb',
    degree: 'bVII',
    source: 'C小调',
    effect: '摇滚/民谣粗糙感，开阔',
    typicalUsage: 'C — G — Bb — F — C',
  },
  {
    chord: 'Ab',
    degree: 'bVI',
    source: 'C小调',
    effect: '情感浓度增加，戏剧性',
    typicalUsage: 'C — Ab — Bb — C',
  },
  {
    chord: 'Eb',
    degree: 'bIII',
    source: 'C小调',
    effect: '过渡色彩，意外感',
    typicalUsage: '在大调进行中偶尔插入，制造色彩变化',
  },
]

/**
 * 调式应用数据（阶段6）
 */
export const MODE_APPLICATIONS: ModeApplication[] = [
  {
    mode: 'Dorian',
    characteristicDegree: '大6度（6级）',
    correspondingChord: 'ii级（Dm）段落',
    sound: '忧郁但甜，有蓝调的圆润感',
    usage: '经过Dm时强调B音（大6度），感受与正常C调经过Dm的颜色差异',
  },
  {
    mode: 'Mixolydian',
    characteristicDegree: '小7度（b7级）',
    correspondingChord: 'V级（G）段落',
    sound: '摇滚感，开阔，快乐但不稳定',
    usage: '经过G时加入F音（b7），给G和弦更多摇滚色彩',
  },
  {
    mode: 'Phrygian',
    characteristicDegree: '小2度（b2级）',
    correspondingChord: '弗拉门戈、金属风格',
    sound: '西班牙感、紧张、异域',
    usage: 'E→F的半音进行，在E和弦上强调F音',
  },
  {
    mode: 'Lydian',
    characteristicDegree: '升4度（#4级）',
    correspondingChord: 'I级的梦幻版本',
    sound: '浮空感、幻想、明亮',
    usage: '在I级停留时用升4探色，制造梦幻感',
  },
]
