/**
 * 音乐理论工具函数
 * 核心：级数思维，Do-Re-Mi... 永远不变
 */

// 唱名到级数的映射
export const SOLFEGE_TO_DEGREE: Record<string, number> = {
  'Do': 1, 'Re': 2, 'Mi': 3, 'Fa': 4, 'Sol': 5, 'La': 6, 'Ti': 7,
  'do': 1, 're': 2, 'mi': 3, 'fa': 4, 'sol': 5, 'la': 6, 'ti': 7,
}

// 级数到唱名的映射
export const DEGREE_TO_SOLFEGE: Record<number, string> = {
  1: 'Do', 2: 'Re', 3: 'Mi', 4: 'Fa', 5: 'Sol', 6: 'La', 7: 'Ti',
}

// C大调音阶的音名（开放弦基准）
export const C_MAJOR_SCALE_PITCHES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// 获取某调某级的音名
export function getPitchForDegree(key: string, degree: number): string {
  const keyIndex = C_MAJOR_SCALE_PITCHES.indexOf(key)
  if (keyIndex === -1) throw new Error(`Invalid key: ${key}`)
  const actualDegree = ((keyIndex + degree - 1) % 7)
  return C_MAJOR_SCALE_PITCHES[actualDegree]
}

// 判断一个音是否在某和弦内
export function isPitchInChord(pitch: string, chordRoot: string, chordType: 'major' | 'minor'): boolean {
  const rootIndex = C_MAJOR_SCALE_PITCHES.indexOf(chordRoot)
  const pitchIndex = C_MAJOR_SCALE_PITCHES.indexOf(pitch)

  if (rootIndex === -1 || pitchIndex === -1) return false

  const intervals = chordType === 'major'
    ? [0, 4, 7]  // 根音、大三度、纯五度
    : [0, 3, 7]   // 根音、小三度、纯五度

  const pitchInterval = (pitchIndex - rootIndex + 7) % 7
  return intervals.some(interval => interval % 7 === pitchInterval)
}

// 获取两个音之间的音程（半音数）
export function getSemitoneDistance(from: string, to: string): number {
  const PITCH_TO_SEMITONE: Record<string, number> = {
    'C': 0, 'C#': 1, 'Db': 1,
    'D': 2, 'D#': 3, 'Eb': 3,
    'E': 4, 'Fb': 4, 'E#': 5,
    'F': 5, 'F#': 6, 'Gb': 6,
    'G': 7, 'G#': 8, 'Ab': 8,
    'A': 9, 'A#': 10, 'Bb': 10,
    'B': 11, 'Cb': 11, 'B#': 0,
  }
  return (PITCH_TO_SEMITONE[to] - PITCH_TO_SEMITONE[from] + 12) % 12
}