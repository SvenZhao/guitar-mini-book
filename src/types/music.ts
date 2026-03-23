/**
 * 音乐相关 TypeScript 类型定义
 * 职责：统一定义音符、和弦、音阶、指板等核心数据结构
 */

// ── 音名 ──
export type NoteName = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B'

// ── 级数（C 调）──
export type Degree = 1 | 2 | 3 | 4 | 5 | 6 | 7

// ── 级数标签（含升降号）──
export type DegreeLabel = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '♭2' | '♭3' | '♭5' | '♭6' | '♭7' | '#4'

// ── 和弦类型 ──
export type ChordType = 'major' | 'minor' | 'dominant7' | 'major7' | 'minor7' | 'sus2' | 'sus4' | 'dim' | 'aug'

// ── 单个音符 ──
export interface Note {
  /** 音名，如 C、D、E */
  name: NoteName
  /** 在 C 调中的级数 */
  degree: DegreeLabel
  /** MIDI 音高（用于 Tone.js 播放），如 'C4' */
  midi: string
  /** 是否属于五声音阶 */
  isPentatonic: boolean
}

// ── 指板上的音符位置 ──
export interface FretPosition {
  /** 弦号（1=最细高音弦，6=最粗低音弦）*/
  string: number
  /** 品位（0=开放弦）*/
  fret: number
  /** 该位置的音符信息 */
  note: Note
}

// ── 和弦 ──
export interface Chord {
  /** 和弦名称，如 C、Am、G7 */
  name: string
  /** 根音 */
  root: NoteName
  /** 和弦类型 */
  type: ChordType
  /** 组成音（级数标签） */
  degrees: DegreeLabel[]
  /** 组成音（音名） */
  notes: NoteName[]
  /** 标准指法（6根弦，-1=不弹，0=开放弦，n=第n品）*/
  fingering: number[]
  /** 用于 Tone.js 播放的 MIDI 音符列表 */
  midiNotes: string[]
  /** 在 1645 进行中的功能描述 */
  function?: string
  /** 罗马数字级数 */
  romanNumeral?: string
}

// ── 音阶 ──
export interface Scale {
  /** 音阶名称 */
  name: string
  /** 根音 */
  root: NoteName
  /** 音阶类型 */
  type: 'major' | 'minor' | 'pentatonic_major' | 'pentatonic_minor' | 'blues'
  /** 组成音（音名） */
  notes: NoteName[]
  /** 组成音（级数） */
  degrees: DegreeLabel[]
  /** 在指板上的所有位置（按弦分组）*/
  positions: FretPosition[][]
}

// ── 指板音符映射（每根弦的开放弦音名）──
export type StringTuning = [NoteName, NoteName, NoteName, NoteName, NoteName, NoteName]

// ── 加花技巧 ──
export interface Ornament {
  /** 技巧名称 */
  name: string
  /** 张力音（级数） */
  tensionDegree: DegreeLabel
  /** 目标音（级数） */
  targetDegree: DegreeLabel
  /** 张力音（音名） */
  tensionNote: NoteName
  /** 目标音（音名） */
  targetNote: NoteName
  /** 适用场景描述 */
  usage: string
  /** 运动方向 */
  direction: 'up' | 'down'
}

// ── 练习计划条目 ──
export interface PracticeItem {
  /** 时间（分钟）*/
  duration: number
  /** 练习名称 */
  title: string
  /** 具体做法 */
  method: string
  /** 关键点 */
  keyPoint: string
}

// ── 每日练习计划 ──
export interface DailyPlan {
  /** 适用阶段 */
  stages: string
  /** 阶段重点描述 */
  focus: string
  /** 练习条目 */
  items: PracticeItem[]
  /** 阶段特殊调整 */
  adjustments: string[]
}

// ── 旋律 Cell（最小旋律单元）──
export interface Cell {
  /** Cell 名称 */
  name: string
  /** 级数序列，如 ['3','2','1'] */
  degrees: DegreeLabel[]
  /** 音名序列，如 ['E','D','C'] */
  notes: NoteName[]
  /** 描述 */
  description: string
  /** 适用场景 */
  usage: string
}

// ── 动机变形方式 ──
export interface MotifVariation {
  /** 变形名称 */
  name: string
  /** 变形说明 */
  description: string
  /** 示例（原始→变形后） */
  example: string
}

// ── 借用和弦 ──
export interface BorrowedChord {
  /** 和弦名 */
  chord: string
  /** 级数（如 bVII、iv） */
  degree: string
  /** 来源调式 */
  source: string
  /** 听感效果 */
  effect: string
  /** 典型用法 */
  typicalUsage: string
}

// ── 调式应用 ──
export interface ModeApplication {
  /** 调式名称 */
  mode: string
  /** 特征音（级数） */
  characteristicDegree: string
  /** 对应和弦 */
  correspondingChord: string
  /** 听感描述 */
  sound: string
  /** 实战用法 */
  usage: string
}

// ── 多调速查行 ──
export interface MultiKeyRow {
  /** 调名 */
  key: string
  /** 1级音名 */
  root: string
  /** 1645 和弦名 */
  progression1645: string
  /** 251 和弦名 */
  progression251: string
  /** A弦1级品位 */
  aStringFret: string
}

// ── 代理和弦关系 ──
export interface ProxyChord {
  /** 原和弦 */
  original: string
  /** 代理和弦 */
  proxy: string
  /** 共享音（级数） */
  sharedDegrees: DegreeLabel[]
  /** 关系说明 */
  description: string
}

// ── 教程阶段 ──
export interface Stage {
  /** 阶段编号（1-7）*/
  id: number
  /** 阶段标题 */
  title: string
  /** 阶段副标题 */
  subtitle: string
  /** 颜色主题 */
  color: 'blue' | 'purple' | 'teal' | 'amber' | 'green'
  /** 核心目标 */
  goal: string
  /** 核心原则 */
  principle: string
  /** 判断标准（达到什么程度算过关）*/
  milestone: string
}

// ── 换调信息 ──
export interface KeyTransposition {
  /** 调名 */
  key: string
  /** 1级音名 */
  root: NoteName
  /** 1级在A弦的品位 */
  aStringFret: string
  /** 1645 和弦名称 */
  progression: string
}

// ── 和弦内音速查 ──
export interface ChordQuickRef {
  /** 和弦名 */
  chord: string
  /** 罗马数字 */
  roman: string
  /** 内音（级数） */
  innerNotes: DegreeLabel[]
  /** 旋律最稳落点 */
  stableLanding: string
  /** 下一和弦连接音 */
  nextChordLink: string
}
