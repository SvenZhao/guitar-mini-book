/**
 * ChordPlayer 组件
 * 职责：和弦播放器，展示和弦名称/组成音，点击播放 Tone.js 音频
 * 依赖：react, src/data/chords.ts, src/hooks/useAudio.ts
 */
import { useState } from 'react'
import { CHORDS } from '@/data/chords'
import { useAudio } from '@/hooks/useAudio'
import type { Chord } from '@/types/music'
import styles from './ChordPlayer.module.css'

interface ChordPlayerProps {
  /** 要展示的和弦名称列表，如 ['C', 'Am', 'F', 'G'] */
  chordNames: string[]
  /** 标题 */
  title?: string
  /** 是否显示和弦功能说明 */
  showFunction?: boolean
}

/** 级数颜色 */
const DEGREE_PILL_COLORS: Record<string, { bg: string; color: string }> = {
  '1': { bg: 'var(--blue-l)', color: 'var(--blue)' },
  '2': { bg: 'var(--purple-l)', color: 'var(--purple)' },
  '3': { bg: 'var(--teal-l)', color: 'var(--teal)' },
  '4': { bg: 'var(--amber-l)', color: 'var(--amber)' },
  '5': { bg: 'var(--blue-l)', color: 'var(--blue)' },
  '6': { bg: 'var(--purple-l)', color: 'var(--purple)' },
  '7': { bg: 'var(--coral-l)', color: 'var(--coral)' },
}

/**
 * 单个和弦卡片
 */
function ChordCard({ chord, onPlay, isPlaying }: { chord: Chord; onPlay: () => void; isPlaying: boolean }) {
  return (
    <div
      className={`${styles.card} ${isPlaying ? styles.cardPlaying : ''}`}
      onClick={onPlay}
      title={`点击播放 ${chord.name}`}
    >
      {/* 和弦名 */}
      <div className={styles.chordName}>{chord.name}</div>

      {/* 罗马数字 */}
      {chord.romanNumeral && (
        <div className={styles.roman}>{chord.romanNumeral}</div>
      )}

      {/* 组成音（级数标签）*/}
      <div className={styles.degrees}>
        {chord.degrees.map((degree, i) => {
          const pillStyle = DEGREE_PILL_COLORS[degree] ?? { bg: 'var(--paper2)', color: 'var(--ink3)' }
          return (
            <span
              key={i}
              className={styles.degreePill}
              style={{ background: pillStyle.bg, color: pillStyle.color }}
            >
              {degree}
            </span>
          )
        })}
      </div>

      {/* 组成音（音名）*/}
      <div className={styles.notes}>
        {chord.notes.join(' · ')}
      </div>

      {/* 播放按钮 */}
      <div className={`${styles.playBtn} ${isPlaying ? styles.playBtnActive : ''}`}>
        {isPlaying ? '♪' : '▶'}
      </div>
    </div>
  )
}

/**
 * ChordPlayer 组件
 * 展示多个和弦卡片，点击播放对应和弦音频
 */
export function ChordPlayer({ chordNames, title, showFunction = false }: ChordPlayerProps) {
  const { playChord } = useAudio()
  const [playingChord, setPlayingChord] = useState<string | null>(null)

  /**
   * 播放指定和弦
   * @param chordName - 和弦名称
   */
  async function handlePlayChord(chordName: string) {
    const chord = CHORDS[chordName]
    if (!chord) return

    setPlayingChord(chordName)
    await playChord(chord.midiNotes, '2n')
    setTimeout(() => setPlayingChord(null), 1500)
  }

  const validChords = chordNames.map((name) => CHORDS[name]).filter(Boolean) as Chord[]

  return (
    <div className={styles.wrapper}>
      {title && <div className={styles.title}>{title}</div>}

      <div className={styles.grid}>
        {validChords.map((chord) => (
          <ChordCard
            key={chord.name}
            chord={chord}
            onPlay={() => handlePlayChord(chord.name)}
            isPlaying={playingChord === chord.name}
          />
        ))}
      </div>

      {showFunction && (
        <div className={styles.functionList}>
          {validChords.map((chord) => chord.function && (
            <div key={chord.name} className={styles.functionItem}>
              <span className={styles.functionChord}>{chord.name}</span>
              <span className={styles.functionDesc}>{chord.function}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
