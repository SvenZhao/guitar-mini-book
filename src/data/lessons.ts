/**
 * 第一阶段三音课程数据（L1-01 到 L1-05）
 * 三音 = Do-Mi-Sol（1-3-5）三和弦音
 */

export interface Lesson {
  id: string
  stage: number      // 阶段（1-4）
  lesson: number       // 课号（1-5）
  noteCount: number   // 音数（3/5/7）
  title: string       // 标题
  description: string // 描述
  notes: string[]     // 本课音符
  melody: number[]    // 旋律（级数）
  chords: number[]    // 和弦进行（级数）
  tempo: number       // 起始BPM
  steps: Step[]
}

export interface Step {
  type: 'listen' | 'find' | 'degree' | 'play' | 'transform'
  instruction: string
  targetNotes?: number[]    // 目标音符（级数）
  highlightPositions?: Array<{string: number, fret: number}>
  expectedAction?: string
}

export const lessons: Lesson[] = [
  // L1-01: 旋律练习 - Do-Mi-Sol 上下行
  {
    id: 'L1-01',
    stage: 1,
    lesson: 1,
    noteCount: 3,
    title: '三音旋律练习',
    description: 'Do-Mi-Sol 上下行，建立最基本的音程关系直觉',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 3, 5, 3, 1],
    chords: [1],
    tempo: 60,
    steps: [
      {
        type: 'listen',
        instruction: '听下面的旋律：Do → Mi → Sol → Mi → Do',
      },
      {
        type: 'find',
        instruction: '在指板图上找到 Do 的所有位置（6根弦都找）',
        highlightPositions: [
          {string: 6, fret: 8}, {string: 5, fret: 7}, {string: 4, fret: 5},
          {string: 3, fret: 4}, {string: 2, fret: 3}, {string: 1, fret: 1}
        ],
      },
      {
        type: 'find',
        instruction: '在指板图上找到 Mi 的所有位置',
        highlightPositions: [
          {string: 6, fret: 12}, {string: 5, fret: 10}, {string: 4, fret: 7},
          {string: 3, fret: 5}, {string: 2, fret: 0}
        ],
      },
      {
        type: 'find',
        instruction: '在指板图上找到 Sol 的所有位置',
        highlightPositions: [
          {string: 5, fret: 12}, {string: 4, fret: 9}, {string: 3, fret: 7},
          {string: 2, fret: 5}, {string: 1, fret: 3}
        ],
      },
      {
        type: 'degree',
        instruction: '确认三个音的级数：Do=1级, Mi=3级, Sol=5级',
        targetNotes: [1, 3, 5],
      },
      {
        type: 'play',
        instruction: '用混合拨弦弹奏：拇指弹6弦Do，食指弹2弦Mi，中指弹1弦Sol',
      },
      {
        type: 'transform',
        instruction: '换把位弹同样的旋律，从6弦8品移到5弦7品开始',
      },
    ],
  },

  // L1-02: 纵向跨度练习
  {
    id: 'L1-02',
    stage: 1,
    lesson: 2,
    noteCount: 3,
    title: '纵向跨度练习',
    description: '练习旋律在高音和低音之间的跨度感知',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 5, 3, 5, 1],
    chords: [1],
    tempo: 55,
    steps: [
      {
        type: 'listen',
        instruction: '听旋律：Do → Sol → Mi → Sol → Do（跨八度跳动）',
      },
      {
        type: 'play',
        instruction: '高音Do在1弦1品，低音Do在6弦8品——记住这个八度关系',
      },
      {
        type: 'find',
        instruction: '弹高音Do时，同时找低音Sol（4弦9品）的位置',
      },
      {
        type: 'find',
        instruction: '弹低音Do时，同时找高音Mi（2弦0品）的位置',
      },
      {
        type: 'play',
        instruction: '完成练习：从低音Do(6弦8品)跳到高音Do(1弦1品)，再回到低音',
      },
    ],
  },

  // L1-03: 横向跨把位练习
  {
    id: 'L1-03',
    stage: 1,
    lesson: 3,
    noteCount: 3,
    title: '横向跨把位练习',
    description: '同一个音在不同把位切换，建立指板地图连通感',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 1, 3, 3, 5, 5, 1, 1],
    chords: [1],
    tempo: 50,
    steps: [
      {
        type: 'listen',
        instruction: '听旋律：Do Do Mi Mi Sol Sol Do Do（在相邻把位跑动）',
      },
      {
        type: 'play',
        instruction: '从6弦8品Do开始，逐弦向下移动到1弦1品Do',
      },
      {
        type: 'find',
        instruction: '找到Mi在6弦12品和3弦5品——练习在不同弦上弹同一音',
      },
      {
        type: 'transform',
        instruction: '用不同的把位弹同样的旋律：6弦8品 → 5弦7品 → 4弦5品',
      },
      {
        type: 'play',
        instruction: '完成：指板地图连通练习——任意位置开始能弹完整旋律',
      },
    ],
  },

  // L1-04: 综合和声练习
  {
    id: 'L1-04',
    stage: 1,
    lesson: 4,
    noteCount: 3,
    title: '综合和声练习',
    description: '在C大调1645和弦走向下弹奏旋律，整合旋律与和声',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 3, 5, 3, 1, 3, 2, 1],
    chords: [1, 6, 4, 5],
    tempo: 55,
    steps: [
      {
        type: 'listen',
        instruction: '听和弦走向：I → VI → IV → V（C → Am → F → G）',
      },
      {
        type: 'degree',
        instruction: '在1645进行中，Do是1级，Mi是3级，Sol是5级',
        targetNotes: [1, 3, 5],
      },
      {
        type: 'play',
        instruction: '弹C和弦(6弦8品Barre)时，弹旋律音Do(1弦1品)',
      },
      {
        type: 'play',
        instruction: '弹Am和弦时，Mi是和弦的3音——找到Am把位(5弦0品)',
      },
      {
        type: 'play',
        instruction: '弹F和弦时，Sol是和弦的5音——找到F把位(6弦1品Barre)',
      },
      {
        type: 'play',
        instruction: '弹G和弦时，Do是和弦的7音——找到G把位(6弦3品)',
      },
      {
        type: 'transform',
        instruction: '完成：在1645进行中弹完整旋律，旋律+和声整合',
      },
    ],
  },

  // L1-05: 转调练习
  {
    id: 'L1-05',
    stage: 1,
    lesson: 5,
    noteCount: 3,
    title: '转调练习',
    description: '把同一旋律迁移到G大调，验证地图迁移能力',
    notes: ['Do', 'Mi', 'Sol'],
    melody: [1, 3, 5, 3, 1],
    chords: [1, 4, 5, 1],
    tempo: 55,
    steps: [
      {
        type: 'listen',
        instruction: '同样的旋律，现在转到G大调：G → C → D → G',
      },
      {
        type: 'find',
        instruction: 'G大调的Do在6弦3品——记住这个位置',
      },
      {
        type: 'find',
        instruction: 'G大调的Mi在6弦7品，Sol在6弦10品',
      },
      {
        type: 'play',
        instruction: '在G大调把位弹：Do(G) → Mi(B) → Sol(D) → Mi(B) → Do(G)',
      },
      {
        type: 'transform',
        instruction: '自由探索：把同一旋律转到A大调或D大调',
      },
    ],
  },
]

// 默认导出课程数据
export default lessons