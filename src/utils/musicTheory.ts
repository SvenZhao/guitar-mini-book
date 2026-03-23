/**
 * 音乐理论工具函数
 * 职责：音程计算、和弦推导、调式转换等核心音乐逻辑
 * 依赖：src/types/music.ts, src/data/scales.ts
 */
import type { NoteName, DegreeLabel, ChordType } from '@/types/music'
import { CHROMATIC_SCALE, C_MAJOR_SCALE } from '@/data/scales'

/**
 * 计算两个音之间的半音数（向上方向）
 * @param from - 起始音名
 * @param to - 目标音名
 * @returns 半音数（0-11）
 */
export function getSemitones(from: NoteName, to: NoteName): number {
  const fromIndex = CHROMATIC_SCALE.indexOf(from)
  const toIndex = CHROMATIC_SCALE.indexOf(to)
  return (toIndex - fromIndex + 12) % 12
}

/**
 * 从根音向上移动指定半音数，得到目标音名
 * @param root - 根音
 * @param semitones - 半音数
 * @returns 目标音名
 */
export function transposeNote(root: NoteName, semitones: number): NoteName {
  const rootIndex = CHROMATIC_SCALE.indexOf(root)
  return CHROMATIC_SCALE[(rootIndex + semitones) % 12]
}

/**
 * 推导大三和弦的三个音
 * 公式：根音 + 大三度(4半音) + 纯五度(7半音)
 * @param root - 根音
 * @returns [根音, 三音, 五音]
 */
export function getMajorChordNotes(root: NoteName): [NoteName, NoteName, NoteName] {
  return [
    root,
    transposeNote(root, 4), // 大三度
    transposeNote(root, 7), // 纯五度
  ]
}

/**
 * 推导小三和弦的三个音
 * 公式：根音 + 小三度(3半音) + 纯五度(7半音)
 * @param root - 根音
 * @returns [根音, 三音, 五音]
 */
export function getMinorChordNotes(root: NoteName): [NoteName, NoteName, NoteName] {
  return [
    root,
    transposeNote(root, 3), // 小三度
    transposeNote(root, 7), // 纯五度
  ]
}

/**
 * 推导属七和弦的四个音
 * 公式：根音 + 大三度(4) + 纯五度(7) + 小七度(10)
 * @param root - 根音
 * @returns [根音, 三音, 五音, 七音]
 */
export function getDominant7ChordNotes(root: NoteName): [NoteName, NoteName, NoteName, NoteName] {
  return [
    root,
    transposeNote(root, 4),
    transposeNote(root, 7),
    transposeNote(root, 10),
  ]
}

/**
 * 根据和弦类型推导组成音
 * @param root - 根音
 * @param type - 和弦类型
 * @returns 组成音数组
 */
export function getChordNotes(root: NoteName, type: ChordType): NoteName[] {
  switch (type) {
    case 'major':
      return getMajorChordNotes(root)
    case 'minor':
      return getMinorChordNotes(root)
    case 'dominant7':
      return getDominant7ChordNotes(root)
    case 'major7':
      return [root, transposeNote(root, 4), transposeNote(root, 7), transposeNote(root, 11)]
    case 'minor7':
      return [root, transposeNote(root, 3), transposeNote(root, 7), transposeNote(root, 10)]
    case 'sus2':
      return [root, transposeNote(root, 2), transposeNote(root, 7)]
    case 'sus4':
      return [root, transposeNote(root, 5), transposeNote(root, 7)]
    case 'dim':
      return [root, transposeNote(root, 3), transposeNote(root, 6)]
    case 'aug':
      return [root, transposeNote(root, 4), transposeNote(root, 8)]
    default:
      return getMajorChordNotes(root)
  }
}

/**
 * 获取音名在 C 调中的级数标签
 * @param note - 音名
 * @returns 级数标签，null 表示不在 C 调音阶内（半音）
 */
export function getCDegree(note: NoteName): DegreeLabel | null {
  return C_MAJOR_SCALE[note]
}

/**
 * 将音名转换为 Tone.js MIDI 格式（带八度）
 * @param note - 音名
 * @param octave - 八度（默认4）
 * @returns Tone.js 格式，如 'C4', 'A3'
 */
export function toMidiNote(note: NoteName, octave = 4): string {
  return `${note}${octave}`
}

/**
 * 根据弦号和品位计算 Tone.js MIDI 音符
 * 标准调弦：6弦E2, 5弦A2, 4弦D3, 3弦G3, 2弦B3, 1弦E4
 * @param stringIndex - 弦索引（0=6弦，5=1弦）
 * @param fret - 品位
 * @returns Tone.js MIDI 格式
 */
export function fretToMidi(stringIndex: number, fret: number): string {
  // 标准调弦的开放弦 MIDI 音符
  const openStringMidi = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4']
  const openNote = openStringMidi[stringIndex]
  const noteName = openNote.slice(0, -1) as NoteName
  const octave = parseInt(openNote.slice(-1))

  const noteIndex = CHROMATIC_SCALE.indexOf(noteName)
  const newNoteIndex = (noteIndex + fret) % 12
  const octaveOffset = Math.floor((noteIndex + fret) / 12)

  return `${CHROMATIC_SCALE[newNoteIndex]}${octave + octaveOffset}`
}

/**
 * 计算下方三度音（用于双音和声）
 * @param note - 旋律音
 * @returns 下方小三度或大三度音（取决于调内音程）
 */
export function getLowerThird(note: NoteName): NoteName {
  // 在 C 调内，向下找三度（3或4个半音）
  const cMajorNotes: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
  const noteIndex = cMajorNotes.indexOf(note)
  if (noteIndex === -1) {
    // 非 C 调音，向下4个半音（大三度）
    return transposeNote(note, 12 - 4)
  }
  // 在 C 调内，向下两个级数
  const lowerIndex = (noteIndex - 2 + 7) % 7
  return cMajorNotes[lowerIndex]
}

/**
 * 格式化级数显示（带颜色标识）
 * @param degree - 级数标签
 * @returns 对应的颜色类名
 */
export function getDegreeColor(degree: DegreeLabel | null): string {
  const colorMap: Record<string, string> = {
    '1': 'blue',
    '2': 'purple',
    '3': 'teal',
    '4': 'amber',
    '5': 'blue',
    '6': 'purple',
    '7': 'coral',
  }
  return degree ? (colorMap[degree] ?? 'ink') : 'ink4'
}

/**
 * 判断音名是否为和弦内音
 * @param note - 音名
 * @param chordNotes - 和弦组成音
 * @returns 是否为和弦内音
 */
export function isChordTone(note: NoteName, chordNotes: NoteName[]): boolean {
  return chordNotes.includes(note)
}
