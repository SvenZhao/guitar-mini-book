/**
 * ScalePlayer 组件
 * 职责：音阶播放器，高亮指板位置并支持逐音播放
 * 依赖：react, src/data/scales.ts, src/hooks/useAudio.ts
 */
import { useState } from 'react'
import { SINGLE_STRING_C_MAJOR, C_PENTATONIC_NOTES } from '@/data/scales'
import { useAudio } from '@/hooks/useAudio'
import { fretToMidi } from '@/utils/musicTheory'
import type { NoteName } from '@/types/music'
import styles from './ScalePlayer.module.css'

interface ScalePlayerProps {
  /** 显示模式：单弦 or 全指板五声音阶 */
  mode?: 'single-string' | 'pentatonic-box'
  /** 单弦模式时，选择哪根弦（0-5，0=6弦）*/
  defaultStringIndex?: number
}

/** 级数颜色 */
const DEGREE_COLORS: Record<string, { bg: string; text: string }> = {
  '1': { bg: 'var(--blue)', text: '#fff' },
  '2': { bg: 'var(--purple)', text: '#fff' },
  '3': { bg: 'var(--teal)', text: '#fff' },
  '4': { bg: 'var(--amber)', text: '#fff' },
  '5': { bg: 'var(--blue-m)', text: '#fff' },
  '6': { bg: 'var(--purple-m)', text: '#fff' },
  '7': { bg: 'var(--coral)', text: '#fff' },
}

/**
 * ScalePlayer 组件
 * 单弦认音练习：展示某根弦上的 C 调音阶位置，点击播放
 */
export function ScalePlayer({ mode: _mode = 'single-string', defaultStringIndex = 4 }: ScalePlayerProps) {
  const { playNote, playScale } = useAudio()
  const [selectedString, setSelectedString] = useState(defaultStringIndex)
  const [activeNote, setActiveNote] = useState<number | null>(null)
  const [isPlayingAll, setIsPlayingAll] = useState(false)

  const currentString = SINGLE_STRING_C_MAJOR[selectedString]

  /**
   * 播放单个音符
   */
  async function handleNoteClick(fret: number, stringIndex: number) {
    setActiveNote(fret)
    const midi = fretToMidi(stringIndex, fret)
    await playNote(midi, '4n')
    setTimeout(() => setActiveNote(null), 500)
  }

  /**
   * 顺序播放整根弦的音阶
   */
  async function handlePlayAll() {
    if (isPlayingAll) return
    setIsPlayingAll(true)
    const midiNotes = currentString.scalePositions.map((pos) =>
      fretToMidi(selectedString, pos.fret)
    )
    await playScale(midiNotes, 450)
    // 动画高亮逐音
    currentString.scalePositions.forEach((pos, index) => {
      setTimeout(() => {
        setActiveNote(pos.fret)
        if (index === currentString.scalePositions.length - 1) {
          setTimeout(() => {
            setActiveNote(null)
            setIsPlayingAll(false)
          }, 500)
        }
      }, index * 450)
    })
  }

  return (
    <div className={styles.wrapper}>
      {/* 弦选择器 */}
      <div className={styles.stringSelector}>
        {SINGLE_STRING_C_MAJOR.map((s, index) => (
          <button
            key={index}
            className={`${styles.stringBtn} ${selectedString === index ? styles.stringBtnActive : ''}`}
            onClick={() => {
              setSelectedString(index)
              setActiveNote(null)
            }}
          >
            {s.stringName}
          </button>
        ))}
      </div>

      {/* 弦信息 */}
      <div className={styles.stringInfo}>
        <span className={styles.stringName}>{currentString.stringName}</span>
        <span className={styles.openNote}>开放弦：{currentString.openNote}</span>
        <button
          className={`${styles.playAllBtn} ${isPlayingAll ? styles.playAllBtnActive : ''}`}
          onClick={handlePlayAll}
          disabled={isPlayingAll}
        >
          {isPlayingAll ? '播放中...' : '▶ 顺序播放音阶'}
        </button>
      </div>

      {/* 单弦指板 */}
      <div className={styles.singleFretboard}>
        {/* 品位标签 */}
        <div className={styles.fretLabels}>
          <div className={styles.labelSpacer} />
          {Array.from({ length: 13 }, (_, i) => (
            <div key={i} className={styles.fretLabel}>
              {i === 0 ? '开放' : i}
            </div>
          ))}
        </div>

        {/* 弦行 */}
        <div className={styles.stringRow}>
          <div className={styles.stringNameCell}>{currentString.openNote}</div>
          <div className={styles.nutBar} />
          {Array.from({ length: 13 }, (_, fret) => {
            const scalePos = currentString.scalePositions.find((p) => p.fret === fret)
            const isActive = activeNote === fret
            const isPentatonic = scalePos ? C_PENTATONIC_NOTES.includes(scalePos.note as NoteName) : false
            const degreeColors = scalePos ? DEGREE_COLORS[scalePos.degree] : null

            return (
              <div
                key={fret}
                className={styles.fretCell}
                onClick={() => scalePos && handleNoteClick(fret, selectedString)}
              >
                <div className={styles.stringLine} />
                {scalePos && degreeColors && (
                  <div
                    className={`${styles.dot} ${isActive ? styles.dotActive : ''} ${isPentatonic ? styles.dotPentatonic : ''}`}
                    style={{ background: degreeColors.bg, color: degreeColors.text }}
                    title={`${scalePos.note} (${scalePos.degree}级)${isPentatonic ? ' ★五声' : ''}`}
                  >
                    {scalePos.degree}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 提示 */}
      <div className={styles.hint}>
        点击音符播放 · ★ 标记为五声音阶音符 · 练习时大声说出级数
      </div>
    </div>
  )
}
