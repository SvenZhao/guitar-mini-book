/**
 * 音高映射表
 * 将吉他指板位置映射到音名/唱名/级数
 */

// 标准吉他调弦（从6弦到1弦）
export const STANDARD_TUNING = ['E', 'A', 'D', 'G', 'B', 'E']

// 吉他6根弦的音高（标准调弦，0品）
const STRING_PITCHES: Record<number, string> = {
  6: 'E', 5: 'A', 4: 'D', 3: 'G', 2: 'B', 1: 'E'
}

// 半音表（用于计算品位）
const SEMITONE_TABLE: Record<string, number> = {
  'C': 0, 'C#': 1, 'Db': 1,
  'D': 2, 'D#': 3, 'Eb': 3,
  'E': 4, 'F': 5,
  'F#': 6, 'Gb': 6,
  'G': 7, 'G#': 8, 'Ab': 8,
  'A': 9, 'A#': 10, 'Bb': 10,
  'B': 11
}

const PITCH_FROM_SEMITONE: Record<number, string> = {
  0: 'C', 1: 'C#', 2: 'D', 3: 'Eb', 4: 'E', 5: 'F',
  6: 'F#', 7: 'G', 8: 'Ab', 9: 'A', 10: 'Bb', 11: 'B'
}

/**
 * 获取某根弦某品位的音名
 * @param stringNum 弦号（6-1）
 * @param fret 品位（0-24）
 * @returns 音名，如 'C', 'G#', 'Eb'
 */
export function getPitchAtPosition(stringNum: number, fret: number): string {
  const openPitch = STRING_PITCHES[stringNum]
  const openSemitone = SEMITONE_TABLE[openPitch]
  const targetSemitone = (openSemitone + fret) % 12
  return PITCH_FROM_SEMITONE[targetSemitone]
}

/**
 * 获取某根弦某品位对应的级数（基于C大调）
 * @param stringNum 弦号（6-1）
 * @param fret 品位（0-24）
 * @returns 级数（1-7）
 */
export function getDegreeAtPosition(stringNum: number, fret: number): number {
  const pitch = getPitchAtPosition(stringNum, fret)
  const C_MAJOR_DEGREES: Record<string, number> = {
    'C': 1, 'D': 2, 'E': 3, 'F': 4, 'G': 5, 'A': 6, 'B': 7
  }
  return C_MAJOR_DEGREES[pitch] || 1
}

/**
 * 获取某音在吉他指板上的所有位置
 * @param pitch 音名
 * @returns 位置数组，如 [{string: 6, fret: 8}, {string: 5, fret: 7}, ...]
 */
export function getAllPositionsForPitch(pitch: string): Array<{string: number, fret: number}> {
  const positions: Array<{string: number, fret: number}> = []

  for (let stringNum = 6; stringNum >= 1; stringNum--) {
    for (let fret = 0; fret <= 12; fret++) {
      if (getPitchAtPosition(stringNum, fret) === pitch) {
        positions.push({ string: stringNum, fret })
      }
    }
  }

  return positions
}

/**
 * 判断某位置是否是和弦音
 */
export function isChordTone(stringNum: number, fret: number, chordRoot: string, chordType: 'major' | 'minor'): boolean {
  const pitch = getPitchAtPosition(stringNum, fret)
  // C大调音级映射：音名 -> 级数(0-6)
  const C_MAJOR_DEGREES: Record<string, number> = {
    'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6
  }
  const rootIndex = C_MAJOR_DEGREES[chordRoot]
  const pitchIndex = C_MAJOR_DEGREES[pitch]

  if (rootIndex === undefined || pitchIndex === undefined) return false

  // 大三和弦音程：[0(根), 4(大3度), 7(纯5度)] 转为相对于根音的度数
  // 根=0, 大3度=2(第3音), 纯5度=4(第5音) - 用7音阶度数表示
  const intervals = chordType === 'major' ? [0, 2, 4] : [0, 3, 4] // major: 根-3-5, minor: 根-b3-5
  const pitchInterval = (pitchIndex - rootIndex + 7) % 7

  return intervals.includes(pitchInterval)
}