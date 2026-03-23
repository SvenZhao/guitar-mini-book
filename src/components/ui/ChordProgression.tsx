/**
 * ChordProgression 组件
 * 职责：展示和弦进行（如 C — Am — F — G），支持高亮特定和弦
 * 依赖：react
 */
import styles from './ChordProgression.module.css'

interface ChordItem {
  name: string
  degree: string
  notes?: string
  highlighted?: boolean
}

interface ChordProgressionProps {
  /** 和弦列表 */
  chords: ChordItem[]
  /** 点击和弦时的回调（用于播放音频）*/
  onChordClick?: (chordName: string) => void
}

/**
 * ChordProgression 组件
 * 水平展示和弦进行，支持点击播放
 */
export function ChordProgression({ chords, onChordClick }: ChordProgressionProps) {
  return (
    <div className={styles.progression}>
      {chords.map((chord, index) => (
        <div key={index} className={styles.chordGroup}>
          <div
            className={`${styles.chord} ${chord.highlighted ? styles.highlighted : ''} ${onChordClick ? styles.clickable : ''}`}
            onClick={() => onChordClick?.(chord.name)}
            title={onChordClick ? `点击播放 ${chord.name}` : undefined}
          >
            <div className={styles.chordName}>{chord.name}</div>
            <div className={styles.chordDegree}>{chord.degree}</div>
            {chord.notes && <div className={styles.chordNotes}>{chord.notes}</div>}
          </div>
          {index < chords.length - 1 && (
            <div className={styles.arrow}>→</div>
          )}
        </div>
      ))}
    </div>
  )
}
