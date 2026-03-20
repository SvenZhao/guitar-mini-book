/**
 * 和弦生成器
 * 给定根音和类型，生成和弦内所有音
 */

export type ChordType = 'major' | 'minor' | 'sus2' | 'sus4' | 'dom7' | 'maj7' | 'min7'

// 和弦音程（半音）
const CHORD_INTERVALLS: Record<ChordType, number[]> = {
  'major': [0, 4, 7],
  'minor': [0, 3, 7],
  'sus2': [0, 2, 7],
  'sus4': [0, 5, 7],
  'dom7': [0, 4, 7, 10],
  'maj7': [0, 4, 7, 11],
  'min7': [0, 3, 7, 10],
}

// 音名到半音
const PITCH_TO_SEMITONE: Record<string, number> = {
  'C': 0, 'C#': 1, 'Db': 1,
  'D': 2, 'D#': 3, 'Eb': 3,
  'E': 4, 'F': 5,
  'F#': 6, 'Gb': 6,
  'G': 7, 'G#': 8, 'Ab': 8,
  'A': 9, 'A#': 10, 'Bb': 10,
  'B': 11
}

const SEMITONE_TO_PITCH: Record<number, string> = {
  0: 'C', 1: 'C#', 2: 'D', 3: 'Eb', 4: 'E', 5: 'F',
  6: 'F#', 7: 'G', 8: 'Ab', 9: 'A', 10: 'Bb', 11: 'B'
}

/**
 * 获取和弦的所有组成音
 * @param root 根音，如 'C'
 * @param type 和弦类型
 * @returns 音名数组，如 ['C', 'E', 'G']
 */
export function getChordPitches(root: string, type: ChordType): string[] {
  const rootSemitone = PITCH_TO_SEMITONE[root]
  if (rootSemitone === undefined) return []

  const intervals = CHORD_INTERVALLS[type]
  return intervals.map(interval => {
    const semitone = (rootSemitone + interval) % 12
    return SEMITONE_TO_PITCH[semitone]
  })
}

/**
 * 获取和弦级数（基于C大调）
 * @param root 根音
 * @returns 级数（1-7）
 */
export function getChordDegree(root: string): number {
  const DEGREE_MAP: Record<string, number> = {
    'C': 1, 'D': 2, 'E': 3, 'F': 4, 'G': 5, 'A': 6, 'B': 7
  }
  return DEGREE_MAP[root] || 1
}

/**
 * 生成常见和弦进行的所有和弦
 * @param progression 和弦进行，如 [1, 4, 5, 1]
 * @param key 调，如 'C'
 * @returns 和弦数组
 */
export function generateChordProgression(
  progression: number[],
  key: string = 'C'
): Array<{root: string, type: ChordType, degree: number}> {
  const KEY_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  const CHORD_TYPES: Record<number, ChordType> = {
    1: 'major', 2: 'minor', 3: 'minor', 4: 'major', 5: 'major', 6: 'minor', 7: 'minor' // 7级用m7代替
  }

  return progression.map(degree => {
    const keyIndex = KEY_NOTES.indexOf(key)
    const rootIndex = ((keyIndex + degree - 1) % 7)
    const root = KEY_NOTES[rootIndex]
    const chordType = CHORD_TYPES[degree] || 'major'
    return { root, type: chordType, degree }
  })
}