/**
 * 和弦数据
 * 职责：提供 C 调常用和弦的完整数据，包含指法、组成音、MIDI 音符
 * 依赖：src/types/music.ts
 */
import type { Chord, ChordQuickRef } from '@/types/music'

/**
 * C 调常用和弦数据
 * fingering: [6弦, 5弦, 4弦, 3弦, 2弦, 1弦]，-1=不弹，0=开放弦
 */
export const CHORDS: Record<string, Chord> = {
  C: {
    name: 'C',
    root: 'C',
    type: 'major',
    degrees: ['1', '3', '5'],
    notes: ['C', 'E', 'G'],
    fingering: [-1, 3, 2, 0, 1, 0],
    midiNotes: ['C3', 'E3', 'G3', 'C4', 'E4'],
    function: '主和弦（I级），最稳定，旋律落点：1级或3级',
    romanNumeral: 'I',
  },
  Am: {
    name: 'Am',
    root: 'A',
    type: 'minor',
    degrees: ['6', '1', '3'],
    notes: ['A', 'C', 'E'],
    fingering: [-1, 0, 2, 2, 1, 0],
    midiNotes: ['A2', 'E3', 'A3', 'C4', 'E4'],
    function: '关系小调（vi级），忧郁感，旋律落点：6级或1级',
    romanNumeral: 'vi',
  },
  F: {
    name: 'F',
    root: 'F',
    type: 'major',
    degrees: ['4', '6', '1'],
    notes: ['F', 'A', 'C'],
    fingering: [1, 1, 2, 3, 3, 1],
    midiNotes: ['F2', 'C3', 'F3', 'A3', 'C4', 'F4'],
    function: '下属和弦（IV级），流动感，旋律落点：1级或6级',
    romanNumeral: 'IV',
  },
  G: {
    name: 'G',
    root: 'G',
    type: 'major',
    degrees: ['5', '7', '2'],
    notes: ['G', 'B', 'D'],
    fingering: [3, 2, 0, 0, 0, 3],
    midiNotes: ['G2', 'B2', 'D3', 'G3', 'B3', 'G4'],
    function: '属和弦（V级），张力最强，旋律落点：5级',
    romanNumeral: 'V',
  },
  Dm: {
    name: 'Dm',
    root: 'D',
    type: 'minor',
    degrees: ['2', '4', '6'],
    notes: ['D', 'F', 'A'],
    fingering: [-1, -1, 0, 2, 3, 1],
    midiNotes: ['D3', 'A3', 'D4', 'F4'],
    function: '上主和弦（ii级），251进行的起点',
    romanNumeral: 'ii',
  },
  Em: {
    name: 'Em',
    root: 'E',
    type: 'minor',
    degrees: ['3', '5', '7'],
    notes: ['E', 'G', 'B'],
    fingering: [0, 2, 2, 0, 0, 0],
    midiNotes: ['E2', 'B2', 'E3', 'G3', 'B3', 'E4'],
    function: '中和弦（iii级）',
    romanNumeral: 'iii',
  },
  G7: {
    name: 'G7',
    root: 'G',
    type: 'dominant7',
    degrees: ['5', '7', '2', '4'],
    notes: ['G', 'B', 'D', 'F'],
    fingering: [3, 2, 0, 0, 0, 1],
    midiNotes: ['G2', 'B2', 'D3', 'F3', 'B3'],
    function: '属七和弦，张力比G更强，解决到C最有力',
    romanNumeral: 'V7',
  },
  Cmaj7: {
    name: 'Cmaj7',
    root: 'C',
    type: 'major7',
    degrees: ['1', '3', '5', '7'],
    notes: ['C', 'E', 'G', 'B'],
    fingering: [-1, 3, 2, 0, 0, 0],
    midiNotes: ['C3', 'E3', 'G3', 'B3', 'E4'],
    function: '大七和弦，比C更柔和梦幻',
    romanNumeral: 'Imaj7',
  },
  Am7: {
    name: 'Am7',
    root: 'A',
    type: 'minor7',
    degrees: ['6', '1', '3', '5'],
    notes: ['A', 'C', 'E', 'G'],
    fingering: [-1, 0, 2, 0, 1, 0],
    midiNotes: ['A2', 'E3', 'G3', 'C4', 'E4'],
    function: '小七和弦，比Am更流动',
    romanNumeral: 'vim7',
  },
  Fmaj7: {
    name: 'Fmaj7',
    root: 'F',
    type: 'major7',
    degrees: ['4', '6', '1', '3'],
    notes: ['F', 'A', 'C', 'E'],
    fingering: [-1, -1, 3, 2, 1, 0],
    midiNotes: ['F3', 'A3', 'C4', 'E4'],
    function: '大七和弦，F的柔和版本',
    romanNumeral: 'IVmaj7',
  },
  Dm7: {
    name: 'Dm7',
    root: 'D',
    type: 'minor7',
    degrees: ['2', '4', '6', '1'],
    notes: ['D', 'F', 'A', 'C'],
    fingering: [-1, -1, 0, 2, 1, 1],
    midiNotes: ['D3', 'A3', 'C4', 'F4'],
    function: '小七和弦，251进行的起点（更流动）',
    romanNumeral: 'iim7',
  },
  Gsus4: {
    name: 'Gsus4',
    root: 'G',
    type: 'sus4',
    degrees: ['5', '1', '2'],
    notes: ['G', 'C', 'D'],
    fingering: [3, 3, 0, 0, 1, 3],
    midiNotes: ['G2', 'C3', 'D3', 'G3', 'C4'],
    function: '挂留四和弦，悬浮感，常接G解决',
    romanNumeral: 'Vsus4',
  },
}

/**
 * 1645 和弦进行（C调标准）
 */
export const PROGRESSION_1645: string[] = ['C', 'Am', 'F', 'G']

/**
 * 251 和弦进行（C调）
 */
export const PROGRESSION_251: string[] = ['Dm', 'G', 'C']

/**
 * 和弦内音速查表
 */
export const CHORD_QUICK_REF: ChordQuickRef[] = [
  {
    chord: 'C',
    roman: 'I',
    innerNotes: ['1', '3', '5'],
    stableLanding: '1级或3级',
    nextChordLink: '走7级(B)→接Am根音6级(A)',
  },
  {
    chord: 'Am',
    roman: 'vi',
    innerNotes: ['6', '1', '3'],
    stableLanding: '6级或1级',
    nextChordLink: '走5级(G)→接F根音4级(F)',
  },
  {
    chord: 'F',
    roman: 'IV',
    innerNotes: ['4', '6', '1'],
    stableLanding: '1级或6级',
    nextChordLink: '走3级(E)→接G根音5级(G)',
  },
  {
    chord: 'G',
    roman: 'V',
    innerNotes: ['5', '7', '2'],
    stableLanding: '5级',
    nextChordLink: '走7级(B)→回C根音1级(C)，最强解决',
  },
  {
    chord: 'Dm',
    roman: 'ii',
    innerNotes: ['2', '4', '6'],
    stableLanding: '2级或6级',
    nextChordLink: '走5级(G)→接G，完成251',
  },
]

/**
 * 换调速查表
 */
export const KEY_TRANSPOSITIONS = [
  { key: 'C调', root: 'C', aStringFret: '3品', progression: 'C — Am — F — G' },
  { key: 'G调', root: 'G', aStringFret: '10品 或 6弦3品', progression: 'G — Em — C — D' },
  { key: 'D调', root: 'D', aStringFret: '5品', progression: 'D — Bm — G — A' },
  { key: 'A调', root: 'A', aStringFret: '开放弦', progression: 'A — F#m — D — E' },
  { key: 'E调', root: 'E', aStringFret: '7品', progression: 'E — C#m — A — B' },
  { key: 'F调', root: 'F', aStringFret: '8品', progression: 'F — Dm — Bb — C' },
]

/**
 * 借用和弦数据（供 ChordPlayer 播放）
 * 来自 C 小调，用于 C 大调进行中的色彩变化
 */
export const BORROWED_CHORD_DATA: Record<string, { name: string; midiNotes: string[]; fingering: number[] }> = {
  Fm: {
    name: 'Fm',
    midiNotes: ['F2', 'C3', 'F3', 'Ab3', 'C4'],
    fingering: [1, 1, 3, 3, 4, 1],
  },
  Bb: {
    name: 'Bb',
    midiNotes: ['Bb2', 'F3', 'Bb3', 'D4'],
    fingering: [-1, 1, 3, 3, 3, 1],
  },
  Ab: {
    name: 'Ab',
    midiNotes: ['Ab2', 'Eb3', 'Ab3', 'C4', 'Eb4'],
    fingering: [4, 6, 6, 5, 4, 4],
  },
  Eb: {
    name: 'Eb',
    midiNotes: ['Eb3', 'G3', 'Bb3', 'Eb4'],
    fingering: [-1, -1, 1, 3, 4, 3],
  },
}
