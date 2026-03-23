/**
 * 音阶数据
 * 职责：提供 C 调音阶、五声音阶在指板上的完整位置映射
 * 依赖：src/types/music.ts
 */
import type { NoteName, DegreeLabel } from '@/types/music'

/**
 * 标准调弦（从6弦到1弦的开放弦音名）
 * 6弦E - 5弦A - 4弦D - 3弦G - 2弦B - 1弦E
 */
export const STANDARD_TUNING: NoteName[] = ['E', 'A', 'D', 'G', 'B', 'E']

/**
 * 12个半音的音名序列
 */
export const CHROMATIC_SCALE: NoteName[] = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
]

/**
 * C 调自然大调音阶（7个音）
 * key: 音名, value: 级数标签
 */
export const C_MAJOR_SCALE: Record<NoteName, DegreeLabel | null> = {
  C: '1',
  'C#': null,
  D: '2',
  'D#': null,
  E: '3',
  F: '4',
  'F#': null,
  G: '5',
  'G#': null,
  A: '6',
  'A#': null,
  B: '7',
}

/**
 * C 调五声音阶（5个音：1 2 3 5 6）
 */
export const C_PENTATONIC_NOTES: NoteName[] = ['C', 'D', 'E', 'G', 'A']

/**
 * C 调五声音阶级数
 */
export const C_PENTATONIC_DEGREES: DegreeLabel[] = ['1', '2', '3', '5', '6']

/**
 * 每根弦上 0-12 品的音名（标准调弦）
 * 索引 0 = 开放弦，索引 n = 第 n 品
 */
export const STRING_NOTES: NoteName[][] = STANDARD_TUNING.map((openNote) => {
  const startIndex = CHROMATIC_SCALE.indexOf(openNote)
  return Array.from({ length: 13 }, (_, fret) => {
    return CHROMATIC_SCALE[(startIndex + fret) % 12]
  })
})

/**
 * 获取指板上某个位置的音名
 * @param stringIndex - 弦索引（0=6弦低音E，5=1弦高音E）
 * @param fret - 品位（0=开放弦）
 * @returns 音名
 */
export function getNoteAtPosition(stringIndex: number, fret: number): NoteName {
  const openNote = STANDARD_TUNING[stringIndex]
  const startIndex = CHROMATIC_SCALE.indexOf(openNote)
  return CHROMATIC_SCALE[(startIndex + fret) % 12]
}

/**
 * 获取音名在 C 调中的级数
 * @param note - 音名
 * @returns 级数标签，null 表示不在 C 调音阶内
 */
export function getDegreeInCMajor(note: NoteName): DegreeLabel | null {
  return C_MAJOR_SCALE[note]
}

/**
 * 判断音名是否属于 C 调五声音阶
 * @param note - 音名
 * @returns 是否属于五声音阶
 */
export function isInCPentatonic(note: NoteName): boolean {
  return C_PENTATONIC_NOTES.includes(note)
}

/**
 * C 调各弦的 C 调音阶音符位置（用于指板图高亮）
 * 格式：[弦索引][品位] = 是否在C调音阶中
 */
export const C_MAJOR_FRETBOARD: Array<Array<{ note: NoteName; degree: DegreeLabel | null; isPentatonic: boolean }>> =
  STANDARD_TUNING.map((_, stringIndex) =>
    Array.from({ length: 13 }, (_, fret) => {
      const note = getNoteAtPosition(stringIndex, fret)
      const degree = getDegreeInCMajor(note)
      const isPentatonic = isInCPentatonic(note)
      return { note, degree, isPentatonic }
    })
  )

/**
 * 五声音阶在指板上的经典 Box 形状（C调，以3品为中心）
 * 每个元素：{ string: 弦号1-6, fret: 品位 }
 */
export const PENTATONIC_BOX_POSITIONS = [
  // 6弦（低音E）
  { string: 6, fret: 3, note: 'G' as NoteName, degree: '5' as DegreeLabel },
  { string: 6, fret: 5, note: 'A' as NoteName, degree: '6' as DegreeLabel },
  // 5弦（A）
  { string: 5, fret: 3, note: 'C' as NoteName, degree: '1' as DegreeLabel },
  { string: 5, fret: 5, note: 'D' as NoteName, degree: '2' as DegreeLabel },
  // 4弦（D）
  { string: 4, fret: 2, note: 'E' as NoteName, degree: '3' as DegreeLabel },
  { string: 4, fret: 5, note: 'G' as NoteName, degree: '5' as DegreeLabel },
  // 3弦（G）
  { string: 3, fret: 2, note: 'A' as NoteName, degree: '6' as DegreeLabel },
  { string: 3, fret: 5, note: 'C' as NoteName, degree: '1' as DegreeLabel },
  // 2弦（B）
  { string: 2, fret: 3, note: 'D' as NoteName, degree: '2' as DegreeLabel },
  { string: 2, fret: 5, note: 'E' as NoteName, degree: '3' as DegreeLabel },
  // 1弦（高音E）
  { string: 1, fret: 3, note: 'G' as NoteName, degree: '5' as DegreeLabel },
  { string: 1, fret: 5, note: 'A' as NoteName, degree: '6' as DegreeLabel },
]

/**
 * 单弦 C 调音阶位置（用于阶段1认音练习）
 * 每根弦上 C 调音阶音符的品位
 */
export const SINGLE_STRING_C_MAJOR: Array<{
  stringName: string
  openNote: NoteName
  scalePositions: Array<{ fret: number; note: NoteName; degree: DegreeLabel }>
}> = [
  {
    stringName: '6弦（低音E）',
    openNote: 'E',
    scalePositions: [
      { fret: 0, note: 'E', degree: '3' },
      { fret: 1, note: 'F', degree: '4' },
      { fret: 3, note: 'G', degree: '5' },
      { fret: 5, note: 'A', degree: '6' },
      { fret: 7, note: 'B', degree: '7' },
      { fret: 8, note: 'C', degree: '1' },
      { fret: 10, note: 'D', degree: '2' },
      { fret: 12, note: 'E', degree: '3' },
    ],
  },
  {
    stringName: '5弦（A）',
    openNote: 'A',
    scalePositions: [
      { fret: 0, note: 'A', degree: '6' },
      { fret: 2, note: 'B', degree: '7' },
      { fret: 3, note: 'C', degree: '1' },
      { fret: 5, note: 'D', degree: '2' },
      { fret: 7, note: 'E', degree: '3' },
      { fret: 8, note: 'F', degree: '4' },
      { fret: 10, note: 'G', degree: '5' },
      { fret: 12, note: 'A', degree: '6' },
    ],
  },
  {
    stringName: '4弦（D）',
    openNote: 'D',
    scalePositions: [
      { fret: 0, note: 'D', degree: '2' },
      { fret: 2, note: 'E', degree: '3' },
      { fret: 3, note: 'F', degree: '4' },
      { fret: 5, note: 'G', degree: '5' },
      { fret: 7, note: 'A', degree: '6' },
      { fret: 9, note: 'B', degree: '7' },
      { fret: 10, note: 'C', degree: '1' },
      { fret: 12, note: 'D', degree: '2' },
    ],
  },
  {
    stringName: '3弦（G）',
    openNote: 'G',
    scalePositions: [
      { fret: 0, note: 'G', degree: '5' },
      { fret: 2, note: 'A', degree: '6' },
      { fret: 4, note: 'B', degree: '7' },
      { fret: 5, note: 'C', degree: '1' },
      { fret: 7, note: 'D', degree: '2' },
      { fret: 9, note: 'E', degree: '3' },
      { fret: 10, note: 'F', degree: '4' },
      { fret: 12, note: 'G', degree: '5' },
    ],
  },
  {
    stringName: '2弦（B）',
    openNote: 'B',
    scalePositions: [
      { fret: 0, note: 'B', degree: '7' },
      { fret: 1, note: 'C', degree: '1' },
      { fret: 3, note: 'D', degree: '2' },
      { fret: 5, note: 'E', degree: '3' },
      { fret: 6, note: 'F', degree: '4' },
      { fret: 8, note: 'G', degree: '5' },
      { fret: 10, note: 'A', degree: '6' },
      { fret: 12, note: 'B', degree: '7' },
    ],
  },
  {
    stringName: '1弦（高音E）',
    openNote: 'E',
    scalePositions: [
      { fret: 0, note: 'E', degree: '3' },
      { fret: 1, note: 'F', degree: '4' },
      { fret: 3, note: 'G', degree: '5' },
      { fret: 5, note: 'A', degree: '6' },
      { fret: 7, note: 'B', degree: '7' },
      { fret: 8, note: 'C', degree: '1' },
      { fret: 10, note: 'D', degree: '2' },
      { fret: 12, note: 'E', degree: '3' },
    ],
  },
]
